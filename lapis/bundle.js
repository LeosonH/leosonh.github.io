(()=>{var Fc=0,nl=1,Dc=2;var tr=1,Oc=2,ss=3,si=0,Ae=1,wn=2,bi=0,rs=1,il=2,sl=3,rl=4,Bc=5;var Ti=100,zc=101,Vc=102,Hc=103,Gc=104,kc=200,Wc=201,qc=202,Xc=203,al=204,ol=205,Zc=206,Jc=207,jc=208,Yc=209,$c=210,Qc=211,Kc=212,th=213,eh=214,Jr=0,jr=1,Yr=2,Zi=3,$r=4,Qr=5,Kr=6,ta=7,Sa=0,nh=1,ih=2,Rn=0,ll=1,cl=2,hl=3,ul=4,dl=5,fl=6,pl=7;var ml=300,kn=301,ri=302,er=303,nr=304,ea=1e3,vn=1001,na=1002,se=1003,ba=1004;var gl=1005;var Te=1006,sh=1007;var Ei=1008;var De=1009,_l=1010,xl=1011,as=1012,Ta=1013,dn=1014,qe=1015,fn=1016,Ea=1017,Aa=1018,Ai=1020,vl=35902,yl=35899,Ml=1021,Sl=1022,pn=1023,Mn=1026,Cn=1027,wa=1028,Ra=1029,ai=1030,Ca=1031;var Ia=1033,ir=33776,sr=33777,rr=33778,ar=33779,Pa=35840,La=35841,Ua=35842,Na=35843,Fa=36196,Da=37492,Oa=37496,Ba=37488,za=37489,or=37490,Va=37491,Ha=37808,Ga=37809,ka=37810,Wa=37811,qa=37812,Xa=37813,Za=37814,Ja=37815,ja=37816,Ya=37817,$a=37818,Qa=37819,Ka=37820,to=37821,eo=36492,no=36494,io=36495,so=36283,ro=36284,lr=36285,ao=36286;var Rs=2300,ia=2301,qr=2302,Zo=2303,Jo=2400,jo=2401,Yo=2402;var rh=3200;var cr=0,ah=1,Wn="",Ve="srgb",Cs="srgb-linear",Is="linear",Yt="srgb";var Xr=7680;var oh=519,lh=512,ch=513,hh=514,bl=515,uh=516,dh=517,Tl=518,El=519,fh=35044;var Al="300 es",tn=2e3,Ji=2001;function Tu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Eu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Eu.Float16Array=Float16Array);function Au(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ph(){let i=ji("canvas");return i.style.display="block",i}var ic={},Yi=null;function wl(...i){let t="THREE."+i.shift();Yi?Yi("log",t,...i):console.log(t,...i)}function mh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=mh(i);let t="THREE."+i.shift();if(Yi)Yi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function At(...i){i=mh(i);let t="THREE."+i.shift();if(Yi)Yi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function yn(...i){let t=i.join(" ");t in ic||(ic[t]=!0,It(...i))}function gh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _h={[Jr]:Jr,[Yr]:Kr,[$r]:$r,[Zi]:Qr,[jr]:jr,[Kr]:Yr,[ta]:ta,[Qr]:Zi},Sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sc=1234567,As=Math.PI/180,$i=180/Math.PI;function os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Ht(i,t,e){return Math.max(t,Math.min(e,i))}function Rl(i,t){return(i%t+t)%t}function wu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ru(i,t,e){return i!==t?(e-i)/(t-i):0}function ws(i,t,e){return(1-e)*i+e*t}function Cu(i,t,e,n){return ws(i,t,1-Math.exp(-e*n))}function Iu(i,t=1){return t-Math.abs(Rl(i,t*2)-t)}function Pu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Uu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nu(i,t){return i+Math.random()*(t-i)}function Fu(i){return i*(.5-Math.random())}function Du(i){i!==void 0&&(sc=i);let t=sc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ou(i){return i*As}function Bu(i){return i*$i}function zu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vu(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function hr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hu(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),m=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*m,o*h,o*c);break;default:It("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function vh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ur={DEG2RAD:As,RAD2DEG:$i,generateUUID:os,clamp:Ht,euclideanModulo:Rl,mapLinear:wu,inverseLerp:Ru,lerp:ws,damp:Cu,pingpong:Iu,smoothstep:Pu,smootherstep:Lu,randInt:Uu,randFloat:Nu,randFloatSpread:Fu,seededRandom:Du,degToRad:Ou,radToDeg:Bu,isPowerOfTwo:zu,ceilPowerOfTwo:Vu,floorPowerOfTwo:hr,setQuaternionFromProperEuler:Hu,normalize:vh,denormalize:xh},Lt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],_=r[a+2],b=r[a+3];if(f!==b||l!==u||c!==m||h!==_){let g=l*u+c*m+h*_+f*b;g<0&&(u=-u,m=-m,_=-_,b=-b,g=-g);let p=1-o;if(g<.9995){let S=Math.acos(g),C=Math.sin(S);p=Math.sin(p*S)/C,o=Math.sin(o*S)/C,l=l*p+u*o,c=c*p+m*o,h=h*p+_*o,f=f*p+b*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+_*o,f=f*p+b*o;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*f+l*m-c*u,t[e+1]=l*_+h*u+c*f-o*m,t[e+2]=c*_+h*m+o*u-l*f,t[e+3]=h*_-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*_,this._y=c*m*f-u*h*_,this._z=c*h*_+u*m*f,this._w=c*h*f-u*m*_;break;case"YXZ":this._x=u*h*f+c*m*_,this._y=c*m*f-u*h*_,this._z=c*h*_-u*m*f,this._w=c*h*f+u*m*_;break;case"ZXY":this._x=u*h*f-c*m*_,this._y=c*m*f+u*h*_,this._z=c*h*_+u*m*f,this._w=c*h*f-u*m*_;break;case"ZYX":this._x=u*h*f-c*m*_,this._y=c*m*f+u*h*_,this._z=c*h*_-u*m*f,this._w=c*h*f+u*m*_;break;case"YZX":this._x=u*h*f+c*m*_,this._y=c*m*f+u*h*_,this._z=c*h*_-u*m*f,this._w=c*h*f-u*m*_;break;case"XZY":this._x=u*h*f-c*m*_,this._y=c*m*f-u*h*_,this._z=c*h*_+u*m*f,this._w=c*h*f+u*m*_;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Eo.copy(this).projectOnVector(t),this.sub(Eo)}reflect(t){return this.sub(Eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eo=new B,rc=new bn,Ut=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],_=n[8],b=s[0],g=s[3],p=s[6],S=s[1],C=s[4],E=s[7],A=s[2],M=s[5],d=s[8];return r[0]=a*b+o*S+l*A,r[3]=a*g+o*C+l*M,r[6]=a*p+o*E+l*d,r[1]=c*b+h*S+f*A,r[4]=c*g+h*C+f*M,r[7]=c*p+h*E+f*d,r[2]=u*b+m*S+_*A,r[5]=u*g+m*C+_*M,r[8]=u*p+m*E+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,_=e*f+n*u+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=f*b,t[1]=(s*c-h*n)*b,t[2]=(o*n-s*a)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=m*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ao.makeScale(t,e)),this}rotate(t){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ao.makeRotation(-t)),this}translate(t,e){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ao=new Ut,ac=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gu(){let i={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?Is:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cs]:{primaries:t,whitePoint:n,transfer:Is,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:Yt,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var qt=Gu();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pi,sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Pi===void 0&&(Pi=ji("canvas")),Pi.width=t.width,Pi.height=t.height;let s=Pi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Pi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ji("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ku=0,yi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wo(s[a].image)):r.push(wo(s[a]))}else r=wo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Wu=0,Ro=new B,Ee=class i extends Sn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vn,s=vn,r=Te,a=Ei,o=pn,l=De,c=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=os(),this.name="",this.source=new yi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ea:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ea:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ee.DEFAULT_IMAGE=null;Ee.DEFAULT_MAPPING=ml;Ee.DEFAULT_ANISOTROPY=1;var jt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ht(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],_=l[9],b=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,E=(m+1)/2,A=(p+1)/2,M=(h+u)/4,d=(f+b)/4,y=(_+g)/4;return C>E&&C>A?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=M/n,r=d/n):E>A?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=M/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=d/r,s=y/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-_)*(g-_)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-_)/S,this.y=(f-b)/S,this.z=(u-h)/S,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends Sn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ee({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new yi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ke=class extends ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ps=class extends Ee{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=se,this.minFilter=se,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends Ee{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=se,this.minFilter=se,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,m,_,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,m,_,b,g)}set(t,e,n,s,r,a,o,l,c,h,f,u,m,_,b,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=_,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),a=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,_=o*h,b=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+_*c,e[5]=u-b*c,e[9]=-o*l,e[2]=b-u*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,_=c*h,b=c*f;e[0]=u+b*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=b+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,_=c*h,b=c*f;e[0]=u-b*o,e[4]=-a*f,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*f,_=o*h,b=o*f;e[0]=l*h,e[4]=_*c-m,e[8]=u*c+b,e[1]=l*f,e[5]=b*c+u,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,_=o*l,b=o*c;e[0]=l*h,e[4]=b-u*f,e[8]=_*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+_,e[10]=u-b*f}else if(t.order==="XZY"){let u=a*l,m=a*c,_=o*l,b=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+b,e[5]=a*h,e[9]=m*f-_,e[2]=_*f-m,e[6]=o*h,e[10]=b*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qu,t,Xu)}lookAt(t,e,n){let s=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),jn.crossVectors(n,Be),jn.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),jn.crossVectors(n,Be)),jn.normalize(),vr.crossVectors(Be,jn),s[0]=jn.x,s[4]=vr.x,s[8]=Be.x,s[1]=jn.y,s[5]=vr.y,s[9]=Be.y,s[2]=jn.z,s[6]=vr.z,s[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],_=n[2],b=n[6],g=n[10],p=n[14],S=n[3],C=n[7],E=n[11],A=n[15],M=s[0],d=s[4],y=s[8],U=s[12],R=s[1],N=s[5],H=s[9],L=s[13],z=s[2],k=s[6],j=s[10],V=s[14],$=s[3],W=s[7],Q=s[11],gt=s[15];return r[0]=a*M+o*R+l*z+c*$,r[4]=a*d+o*N+l*k+c*W,r[8]=a*y+o*H+l*j+c*Q,r[12]=a*U+o*L+l*V+c*gt,r[1]=h*M+f*R+u*z+m*$,r[5]=h*d+f*N+u*k+m*W,r[9]=h*y+f*H+u*j+m*Q,r[13]=h*U+f*L+u*V+m*gt,r[2]=_*M+b*R+g*z+p*$,r[6]=_*d+b*N+g*k+p*W,r[10]=_*y+b*H+g*j+p*Q,r[14]=_*U+b*L+g*V+p*gt,r[3]=S*M+C*R+E*z+A*$,r[7]=S*d+C*N+E*k+A*W,r[11]=S*y+C*H+E*j+A*Q,r[15]=S*U+C*L+E*V+A*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],_=t[3],b=t[7],g=t[11],p=t[15],S=l*m-c*u,C=o*m-c*f,E=o*u-l*f,A=a*m-c*h,M=a*u-l*h,d=a*f-o*h;return e*(b*S-g*C+p*E)-n*(_*S-g*A+p*M)+s*(_*C-b*A+p*d)-r*(_*E-b*M+g*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],_=t[12],b=t[13],g=t[14],p=t[15],S=e*o-n*a,C=e*l-s*a,E=e*c-r*a,A=n*l-s*o,M=n*c-r*o,d=s*c-r*l,y=h*b-f*_,U=h*g-u*_,R=h*p-m*_,N=f*g-u*b,H=f*p-m*b,L=u*p-m*g,z=S*L-C*H+E*N+A*R-M*U+d*y;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return t[0]=(o*L-l*H+c*N)*k,t[1]=(s*H-n*L-r*N)*k,t[2]=(b*d-g*M+p*A)*k,t[3]=(u*M-f*d-m*A)*k,t[4]=(l*R-a*L-c*U)*k,t[5]=(e*L-s*R+r*U)*k,t[6]=(g*E-_*d-p*C)*k,t[7]=(h*d-u*E+m*C)*k,t[8]=(a*H-o*R+c*y)*k,t[9]=(n*R-e*H-r*y)*k,t[10]=(_*M-b*E+p*S)*k,t[11]=(f*E-h*M-m*S)*k,t[12]=(o*U-a*N-l*y)*k,t[13]=(e*N-n*U+s*y)*k,t[14]=(b*C-_*A-g*S)*k,t[15]=(h*A-f*C+u*S)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,_=r*f,b=a*h,g=a*f,p=o*f,S=l*c,C=l*h,E=l*f,A=n.x,M=n.y,d=n.z;return s[0]=(1-(b+p))*A,s[1]=(m+E)*A,s[2]=(_-C)*A,s[3]=0,s[4]=(m-E)*M,s[5]=(1-(u+p))*M,s[6]=(g+S)*M,s[7]=0,s[8]=(_+C)*d,s[9]=(g-S)*d,s[10]=(1-(u+b))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Li.set(s[0],s[1],s[2]).length(),o=Li.set(s[4],s[5],s[6]).length(),l=Li.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ln.copy(this);let c=1/a,h=1/o,f=1/l;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=f,ln.elements[9]*=f,ln.elements[10]*=f,e.setFromRotationMatrix(ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=tn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===tn)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Ji)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=tn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===tn)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===Ji)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Li=new B,ln=new Kt,qu=new B(0,0,0),Xu=new B(1,1,1),jn=new B,vr=new B,Be=new B,lc=new Kt,cc=new bn,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cc.setFromEuler(this),this.setFromQuaternion(cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Qi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zu=0,hc=new B,Ui=new bn,Un=new Kt,yr=new B,ys=new B,Ju=new B,ju=new bn,uc=new B(1,0,0),dc=new B(0,1,0),fc=new B(0,0,1),pc={type:"added"},Yu={type:"removed"},Ni={type:"childadded",child:null},Co={type:"childremoved",child:null},Io=!0,Po=!0,Fe=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Tn,n=new bn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Ut}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Io,this.matrixWorldAutoUpdate=Po,this.matrixWorldNeedsUpdate=!1,this.layers=new Qi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(uc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(fc,t)}translateOnAxis(t,e){return hc.copy(t).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(fc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(ys,yr,this.up):Un.lookAt(yr,ys,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(Un),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(At("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pc),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yu),Co.child=t,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pc),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,Ju),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io}static set DEFAULT_MATRIX_AUTO_UPDATE(t){yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Po}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Po=t}};Fe.DEFAULT_UP=new B(0,1,0);var vi=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},$u={type:"move"},Ki=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,n),p=this._getHandJoint(c,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&u>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($u)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cn={h:0,s:0,l:0},pi={h:0,s:0,l:0};function Lo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=Rl(t,1),e=Ht(e,0,1),n=Ht(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Lo(a,r,t+1/3),this.g=Lo(a,r,t),this.b=Lo(a,r,t-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=yh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return qt.workingToColorSpace(Pe.copy(this),t),Math.round(Ht(Pe.r*255,0,255))*65536+Math.round(Ht(Pe.g*255,0,255))*256+Math.round(Ht(Pe.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Pe.copy(this),e);let n=Pe.r,s=Pe.g,r=Pe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Ve){qt.workingToColorSpace(Pe.copy(this),t);let e=Pe.r,n=Pe.g,s=Pe.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(cn),this.setHSL(cn.h+t,cn.s+e,cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cn),t.getHSL(pi),cn.s===0&&(cn.h=pi.h),pi.s===0&&(pi.h=cn.h);let n=ws(cn.h,pi.h,e),s=ws(cn.s,pi.s,e),r=ws(cn.l,pi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pe=new Bt;Bt.NAMES=yh;var Mi=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hn=new B,Nn=new B,Uo=new B,Fn=new B,Fi=new B,Di=new B,mc=new B,No=new B,Fo=new B,Do=new B,Oo=new jt,Bo=new jt,zo=new jt,Ls=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),Nn.subVectors(n,e),Uo.subVectors(t,e);let a=hn.dot(hn),o=hn.dot(Nn),l=hn.dot(Uo),c=Nn.dot(Nn),h=Nn.dot(Uo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Oo.setScalar(0),Bo.setScalar(0),zo.setScalar(0),Oo.fromBufferAttribute(t,e),Bo.fromBufferAttribute(t,n),zo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Oo,r.x),a.addScaledVector(Bo,r.y),a.addScaledVector(zo,r.z),a}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),Nn.subVectors(t,e),hn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),hn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Fi.subVectors(s,n),Di.subVectors(r,n),No.subVectors(t,n);let l=Fi.dot(No),c=Di.dot(No);if(l<=0&&c<=0)return e.copy(n);Fo.subVectors(t,s);let h=Fi.dot(Fo),f=Di.dot(Fo);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Fi,a);Do.subVectors(t,r);let m=Fi.dot(Do),_=Di.dot(Do);if(_>=0&&m<=_)return e.copy(r);let b=m*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Di,o);let g=h*_-m*f;if(g<=0&&f-h>=0&&m-_>=0)return mc.subVectors(r,s),o=(f-h)/(f-h+(m-_)),e.copy(s).addScaledVector(mc,o);let p=1/(g+b+u);return a=b*p,o=u*p,e.copy(n).addScaledVector(Fi,a).addScaledVector(Di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},En=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ms),Sr.subVectors(this.max,Ms),Oi.subVectors(t.a,Ms),Bi.subVectors(t.b,Ms),zi.subVectors(t.c,Ms),!Vo(Qu,Oi,Bi,zi,Sr)))return!1;Yn.subVectors(Bi,Oi),$n.subVectors(zi,Bi),mi.subVectors(Oi,zi);let e=[0,-Yn.z,Yn.y,0,-$n.z,$n.y,0,-mi.z,mi.y,Yn.z,0,-Yn.x,$n.z,0,-$n.x,mi.z,0,-mi.x,-Yn.y,Yn.x,0,-$n.y,$n.x,0,-mi.y,mi.x,0];return Vo(e,Oi,Bi,zi,Sr)?(br.crossVectors(Yn,$n),e=[br.x,br.y,br.z],Vo(e,Oi,Bi,zi,Sr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Dn=[new B,new B,new B,new B,new B,new B,new B,new B],un=new B,Mr=new En,Oi=new B,Bi=new B,zi=new B,Yn=new B,$n=new B,mi=new B,Ms=new B,Sr=new B,br=new B,gi=new B,Qu=[1,0,0,0,1,0,0,0,1];function Vo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);let o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=t.dot(gi),c=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pe=new B,Tr=new Lt,Ku=0,Ge=class extends Sn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ku++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=qe,this.version=0,this._normalizationScale=t!==void 0?Cl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vh(t,this.array)}};var Us=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ns=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},td=new En,Ss=new B,Ho=new B,Kn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):td.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);let e=Ss.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ss,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(Ho)),this.expandByPoint(Ss.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ed=0,Ke=new Kt,Go=new Fe,Vi=new B,ze=new En,bs=new En,_n=new B,Er=new B,Ar=new B,zn=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tu(t)?Ns:Us)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return Go.lookAt(t),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Er.addVectors(this.boundingBox.min,ze.min),Ar.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(Er),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Er.addVectors(ze.min,bs.min),Ar.addVectors(ze.max,bs.max),ze.expandByPoint(Er),ze.expandByPoint(Ar)):(ze.expandByPoint(bs.min),ze.expandByPoint(bs.max))}ze.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_n.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(t,c),_n.add(Vi)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new B,l[U]=new B;let h=new B,f=new B,u=new B,m=new Lt,_=new Lt,b=new Lt,g=new B,p=new B;function S(U,R,N){c[U]=c[R]=c[N]=1,h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),m.fromBufferAttribute(r,U),_.fromBufferAttribute(r,R),b.fromBufferAttribute(r,N),f.sub(h),u.sub(h),_.sub(m),b.sub(m);let H=1/(_.x*b.y-b.x*_.y);isFinite(H)&&(g.copy(f).multiplyScalar(b.y).addScaledVector(u,-_.y).multiplyScalar(H),p.copy(u).multiplyScalar(_.x).addScaledVector(f,-b.x).multiplyScalar(H),o[U].add(g),o[R].add(g),o[N].add(g),l[U].add(p),l[R].add(p),l[N].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let U=0,R=C.length;U<R;++U){let N=C[U],H=N.start,L=N.count;for(let z=H,k=Math.min(t.count,H+L);z<k;z+=3)S(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let E=new B,A=new B,M=new B,d=new B;function y(U){M.fromBufferAttribute(s,U),d.copy(M);let R=o[U];E.copy(R),E.sub(M.multiplyScalar(M.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(d.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(d,E).normalize()),A.crossVectors(d,R);let H=A.dot(l[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,H)}for(let U=0,R=n.count;U<R;++U)c[U]&&y(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let u=0,m=t.count;u<m;u+=3){let _=t.getX(u+0),b=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,_=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?m=l[b]*o.data.stride+o.offset:m=l[b]*h;for(let p=0;p<h;p++)u[_++]=c[m++]}return new Ge(u,h,f)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ko=new B,nd=new B,id=new Ut,He=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ko.subVectors(n,e).cross(nd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ko),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||id.getNormalMatrix(t),s=this.coplanarPoint(ko).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sd=0,Vn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=os(),this.name="",this.type="Material",this.blending=rs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ol,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new He().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var On=new B,Wo=new B,wr=new B,Rr=new B,Fs=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wo.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),Rr.copy(this.origin).sub(Wo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wr),o=Rr.dot(this.direction),l=-Rr.dot(wr),c=Rr.lengthSq(),h=Math.abs(1-a*a),f,u,m,_;if(h>0)if(f=a*l-o,u=a*o-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let b=1/h;f*=b,u*=b,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wo).addScaledVector(wr,u),m}intersectSphere(t,e){if(t.radius<0)return null;On.subVectors(t.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,_=e.x-a.x,b=e.y-a.y,g=e.z-a.z,p=n.x-a.x,S=n.y-a.y,C=n.z-a.z,E=Math.abs(l),A=Math.abs(c),M=Math.abs(h),d,y,U,R,N,H,L,z,k,j,V,$;if(E>=A&&E>=M?(U=l,H=f,k=_,$=p,l>=0?(d=c,y=h,R=u,N=m,L=b,z=g,j=S,V=C):(d=h,y=c,R=m,N=u,L=g,z=b,j=C,V=S)):A>=M?(U=c,H=u,k=b,$=S,c>=0?(d=h,y=l,R=m,N=f,L=g,z=_,j=C,V=p):(d=l,y=h,R=f,N=m,L=_,z=g,j=p,V=C)):(U=h,H=m,k=g,$=C,h>=0?(d=l,y=c,R=f,N=u,L=_,z=b,j=p,V=S):(d=c,y=l,R=u,N=f,L=b,z=_,j=S,V=p)),U===0)return null;let W=d/U,Q=y/U,gt=1/U,_t=R-W*H,Gt=N-Q*H,J=L-W*k,ft=z-Q*k,vt=j-W*$,Et=V-Q*$,pt=vt*ft-Et*J,Ft=_t*Et-Gt*vt,de=J*Gt-ft*_t;if(s){if(pt<0||Ft<0||de<0)return null}else if((pt<0||Ft<0||de<0)&&(pt>0||Ft>0||de>0))return null;let wt=pt+Ft+de;if(wt===0)return null;let Qt=gt*(pt*H+Ft*k+de*$);return(wt>0?Qt<0:Qt>0)?null:this.at(Qt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gc=new Kt,_i=new Fs,Cr=new Kn,_c=new B,Ir=new B,Pr=new B,Lr=new B,xc=new B,vc=new B,yc=new B,Ur=new Lt,Nr=new Lt,Fr=new Lt,qo=new jt,Dr=new jt,Mc=new B,Or=new B,ce=class extends Fe{constructor(t=new zn,e=new ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Dr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(qo.fromBufferAttribute(a[c],e),o?Dr.addScaledVector(qo,f):Dr.addScaledVector(qo.sub(n),f))}n.add(Dr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(Cr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Cr,_c)===null||_i.origin.distanceToSquared(_c)>(t.far-t.near)**2))&&(gc.copy(r).invert(),_i.copy(t.ray).applyMatrix4(gc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let g=u[_],p=a[g.materialIndex],S=Math.max(g.start,m.start),C=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let E=S,A=C;E<A;E+=3){let M=o.getX(E),d=o.getX(E+1),y=o.getX(E+2);s=Br(this,p,t,n,c,h,f,M,d,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let g=_,p=b;g<p;g+=3){let S=o.getX(g),C=o.getX(g+1),E=o.getX(g+2);s=Br(this,a,t,n,c,h,f,S,C,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=u.length;_<b;_++){let g=u[_],p=a[g.materialIndex],S=Math.max(g.start,m.start),C=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let E=S,A=C;E<A;E+=3){let M=E,d=E+1,y=E+2;s=Br(this,p,t,n,c,h,f,M,d,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let g=_,p=b;g<p;g+=3){let S=g,C=g+1,E=g+2;s=Br(this,a,t,n,c,h,f,S,C,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function rd(i,t,e,n,s,r,a,o){let l;if(t.side===Ae?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===si,o),l===null)return null;Or.copy(o),Or.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Or);return c<e.near||c>e.far?null:{distance:c,point:Or.clone(),object:i}}function Br(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ir),i.getVertexAttribute("position",l,Pr),i.getVertexAttribute("position",c,Lr);let h=rd(i,t,e,n,Ir,Pr,Lr,Mc);if(h){let f=new B;Ls.getBarycoord(Mc,Ir,Pr,Lr,f),s&&(i.getVertexAttribute("uv",o,Ur),i.getVertexAttribute("uv",l,Nr),i.getVertexAttribute("uv",c,Fr),h.uv=new Lt().addScaledVector(Ur,f.x).addScaledVector(Nr,f.y).addScaledVector(Fr,f.z)),r&&(i.getVertexAttribute("uv1",o,Ur),i.getVertexAttribute("uv1",l,Nr),i.getVertexAttribute("uv1",c,Fr),h.uv1=new Lt().addScaledVector(Ur,f.x).addScaledVector(Nr,f.y).addScaledVector(Fr,f.z)),a&&(i.getVertexAttribute("normal",o,xc),i.getVertexAttribute("normal",l,vc),i.getVertexAttribute("normal",c,yc),h.normal=new B().addScaledVector(xc,f.x).addScaledVector(vc,f.y).addScaledVector(yc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Ls.getNormal(Ir,Pr,Lr,u.normal),h.face=u,h.barycoord=f}return h}var Ds=class extends Ee{constructor(t=null,e=1,n=1,s,r,a,o,l,c=se,h=se,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Os=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hi=new Kt,Sc=new Kt,zr=[],bc=new En,ad=new Kt,Ts=new ce,Es=new Kn,Bs=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ad)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),bc.copy(t.boundingBox).applyMatrix4(Hi),this.boundingBox.union(bc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),Es.copy(t.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hi),Sc.multiplyMatrices(n,Hi),Ts.matrixWorld=Sc,Ts.raycast(t,zr);for(let a=0,o=zr.length;a<o;a++){let l=zr[a];l.instanceId=r,l.object=this,e.push(l)}zr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,wa,qe));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xi=new Kn,od=new Lt(.5,.5),Vr=new B,ti=class{constructor(t=new He,e=new He,n=new He,s=new He,r=new He,a=new He){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],_=r[8],b=r[9],g=r[10],p=r[11],S=r[12],C=r[13],E=r[14],A=r[15];if(s[0].setComponents(c-a,m-h,p-_,A-S).normalize(),s[1].setComponents(c+a,m+h,p+_,A+S).normalize(),s[2].setComponents(c+o,m+f,p+b,A+C).normalize(),s[3].setComponents(c-o,m-f,p-b,A-C).normalize(),n)s[4].setComponents(l,u,g,E).normalize(),s[5].setComponents(c-l,m-u,p-g,A-E).normalize();else if(s[4].setComponents(c-l,m-u,p-g,A-E).normalize(),e===tn)s[5].setComponents(c+l,m+u,p+g,A+E).normalize();else if(e===Ji)s[5].setComponents(l,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){xi.center.set(0,0,0);let e=od.distanceTo(t.center);return xi.radius=.7071067811865476+e,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vr.x=s.normal.x>0?t.max.x:t.min.x,Vr.y=s.normal.y>0?t.max.y:t.min.y,Vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tc=new Kt,oa=class i{constructor(){this.coordinateSystem=tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ti),n[s].setFromProjectionMatrix(Tc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ti),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zs=class extends Ee{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=se,this.minFilter=se,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new yi(Object.assign({},t.image)),this}};var Vs=class extends Ee{constructor(t=[],e=kn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hs=class extends Ee{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hn=class extends Ee{constructor(t,e,n=dn,s,r,a,o=se,l=se,c,h=Mn,f=1){if(h!==Mn&&h!==Cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gs=class extends Hn{constructor(t,e=dn,n=kn,s,r,a=se,o=se,l,c=Mn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ks=class extends Ee{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},An=class i extends zn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(f,2));function _(b,g,p,S,C,E,A,M,d,y,U){let R=E/d,N=A/y,H=E/2,L=A/2,z=M/2,k=d+1,j=y+1,V=0,$=0,W=new B;for(let Q=0;Q<j;Q++){let gt=Q*N-L;for(let _t=0;_t<k;_t++){let Gt=_t*R-H;W[b]=Gt*S,W[g]=gt*C,W[p]=z,c.push(W.x,W.y,W.z),W[b]=0,W[g]=0,W[p]=M>0?1:-1,h.push(W.x,W.y,W.z),f.push(_t/d),f.push(1-Q/y),V+=1}}for(let Q=0;Q<y;Q++)for(let gt=0;gt<d;gt++){let _t=u+gt+k*Q,Gt=u+gt+k*(Q+1),J=u+(gt+1)+k*(Q+1),ft=u+(gt+1)+k*Q;l.push(_t,Gt,ft),l.push(Gt,J,ft),$+=6}o.addGroup(m,$,U),m+=$,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ws=class i extends zn{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ht(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new B,u=new Lt,m=new B,_=new B,b=new B,g=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,m.x=p*1,m.y=-g,m.z=p*0,b.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,m.x=p*1,m.y=-g,m.z=p*0,_.copy(m),m.x+=b.x,m.y+=b.y,m.z+=b.z,m.normalize(),l.push(m.x,m.y,m.z),b.copy(_)}for(let S=0;S<=e;S++){let C=n+S*h*s,E=Math.sin(C),A=Math.cos(C);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*E,f.y=t[M].y,f.z=t[M].x*A,a.push(f.x,f.y,f.z),u.x=S/e,u.y=M/(t.length-1),o.push(u.x,u.y);let d=l[3*M+0]*E,y=l[3*M+1],U=l[3*M+0]*A;c.push(d,y,U)}}for(let S=0;S<e;S++)for(let C=0;C<t.length-1;C++){let E=C+S*t.length,A=E,M=E+t.length,d=E+t.length+1,y=E+1;r.push(A,M,y),r.push(d,y,M)}this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("uv",new be(o,2)),this.setAttribute("normal",new be(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Si=class i extends zn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,m=[],_=[],b=[],g=[];for(let p=0;p<h;p++){let S=p*u-a;for(let C=0;C<c;C++){let E=C*f-r;_.push(E,-S,0),b.push(0,0,1),g.push(C/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let C=S+c*p,E=S+c*(p+1),A=S+1+c*(p+1),M=S+1+c*p;m.push(C,E,M),m.push(E,A,M)}this.setIndex(m),this.setAttribute("position",new be(_,3)),this.setAttribute("normal",new be(b,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ec(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ec(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ue(i){let t={};for(let e=0;e<i.length;e++){let n=wi(i[e]);for(let s in n)t[s]=n[s]}return t}function Ec(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ld(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Il(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var Mh={clone:wi,merge:Ue},cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wi(t.uniforms),this.uniformsGroups=ld(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},la=class extends en{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gn=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cr,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qs=class extends Vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cr,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Sa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ca=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ha=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Hr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ei=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ua=class extends ei{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jo,endingEnd:Jo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jo:r=t,o=2*e-n;break;case Yo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jo:a=t,l=2*n-e;break;case Yo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),b=_*_,g=b*_,p=-u*g+2*u*b-u*_,S=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*_+1,C=(-1-m)*g+(1.5+m)*b+.5*_,E=m*g-m*b;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+S*a[c+A]+C*a[l+A]+E*a[f+A];return r}},da=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},fa=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pa=class extends ei{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-e)/(s-e),b=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*_;return r}let u=o*2,m=t-1;for(let _=0;_!==o;++_){let b=a[c+_],g=a[l+_],p=m*u+_*2,S=f[p],C=f[p+1],E=t*u+_*2,A=h[E],M=h[E+1],d=dd(n,e,S,A,s);r[_]=Sh(d,b,C,M,g)}return r}};function Sh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ud(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function dd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Sh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ud(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var We=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gi(e,this.TimeBufferType),this.values=Gi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gi(t.times,Array),values:Gi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Hr(t.settings)&&(n.settings={inTangents:Gi(t.settings.inTangents,Array),outTangents:Gi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Rs:e=this.InterpolantFactoryMethodDiscrete;break;case ia:e=this.InterpolantFactoryMethodLinear;break;case qr:e=this.InterpolantFactoryMethodSmooth;break;case Zo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return qr;case this.InterpolantFactoryMethodBezier:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Hr(this.settings)&&(Ac(this.settings.inTangents,t),Ac(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Hr(this.settings)&&(wc(this.settings.inTangents,t),wc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(At("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(At("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){At("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){At("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Au(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){At("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,m=f+n;for(let _=0;_!==n;++_){let b=e[f+_];if(b!==e[u+_]||b!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Hr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ac(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}We.prototype.ValueTypeName="";We.prototype.TimeBufferType=Float32Array;We.prototype.ValueBufferType=Float32Array;We.prototype.DefaultInterpolation=ia;var ni=class extends We{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Rs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends We{constructor(t,e,n,s){super(t,e,n,s)}};ma.prototype.ValueTypeName="color";var ga=class extends We{constructor(t,e,n,s){super(t,e,n,s)}};ga.prototype.ValueTypeName="number";var _a=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xs=class extends We{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends We{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Rs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends We{constructor(t,e,n,s){super(t,e,n,s)}};xa.prototype.ValueTypeName="vector";var Zr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Rc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Rc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Rc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var va=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bh=new va,es=class{constructor(t){this.manager=t!==void 0?t:bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};es.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki=new WeakMap,ya=class extends es{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Zr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=ki.get(a);f===void 0&&(f=[],ki.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=ji("img");function l(){h(),e&&e(this);let f=ki.get(this)||[];for(let u=0;u<f.length;u++){let m=f[u];m.onLoad&&m.onLoad(this)}ki.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Zr.remove(`image:${t}`);let u=ki.get(this)||[];for(let m=0;m<u.length;m++){let _=u[m];_.onError&&_.onError(f)}ki.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Zs=class extends es{constructor(t){super(t)}load(t,e,n,s){let r=new Ee,a=new ya(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Js=class extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Xo=new Kt,Cc=new B,Ic=new B,js=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=De,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ti,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cc),Ic.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ic),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Xo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ji||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Gr=new B,kr=new bn,xn=new B,Ys=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gr,kr,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,kr,xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Gr,kr,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,kr,xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qn=new B,Pc=new Lt,Lc=new Lt,Le=class extends Ys{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$i*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $i*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Pc,Lc),e.subVectors(Lc,Pc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(As*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $o=class extends js{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0}},$s=class extends Js{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $o}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qs=class extends Ys{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qo=class extends js{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Qo}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wi=-90,qi=1,is=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(Wi,qi,t,e);s.layers=this.layers,this.add(s);let r=new Le(Wi,qi,t,e);r.layers=this.layers,this.add(r);let a=new Le(Wi,qi,t,e);a.layers=this.layers,this.add(a);let o=new Le(Wi,qi,t,e);o.layers=this.layers,this.add(o);let l=new Le(Wi,qi,t,e);l.layers=this.layers,this.add(l);let c=new Le(Wi,qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ji)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ma=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pl="\\[\\]\\.:\\/",fd=new RegExp("["+Pl+"]","g"),Ll="[^"+Pl+"]",pd="[^"+Pl.replace("\\.","")+"]",md=/((?:WC+[\/:])*)/.source.replace("WC",Ll),gd=/(WCOD+)?/.source.replace("WCOD",pd),_d=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ll),xd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ll),vd=new RegExp("^"+md+gd+_d+xd+"$"),yd=["material","materials","bones","map"],Wr=["__proto__","constructor","prototype"],Ko=class{constructor(t,e,n){let s=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fd,"")}static parseTrackName(t){let e=vd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wr.includes(n)||Wr.includes(e.objectIndex)||Wr.includes(s)||Wr.includes(r)){At("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){At("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){At("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){At("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){At("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){At("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;At("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){At("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=Ko;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A0=new Float32Array(1);var Uc=new Kt,Ks=class{constructor(t,e,n=0,s=1/0){this.ray=new Fs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Qi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):At("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Uc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uc),this}intersectObject(t,e=!0,n=[]){return tl(t,this,n,e),n.sort(Nc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tl(t[s],this,n,e);return n.sort(Nc),n}};function Nc(i,t){return i.distance-t.distance}function tl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)tl(r[a],t,e,!0)}}var el=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ul(i,t,e,n){let s=Md(n);switch(e){case Ml:return i*t;case wa:return i*t/s.components*s.byteLength;case Ra:return i*t/s.components*s.byteLength;case ai:return i*t*2/s.components*s.byteLength;case Ca:return i*t*2/s.components*s.byteLength;case Sl:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case Ia:return i*t*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:case Na:return Math.max(i,16)*Math.max(t,8)/4;case Pa:case Ua:return Math.max(i,8)*Math.max(t,8)/2;case Fa:case Da:case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:case or:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case eo:case no:case io:return Math.ceil(i/4)*Math.ceil(t/4)*16;case so:case ro:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lr:case ao:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Md(i){switch(i){case De:case _l:return{byteLength:1,components:1};case as:case xl:case fn:return{byteLength:2,components:1};case Ea:case Aa:return{byteLength:2,components:4};case dn:case Ta:case qe:return{byteLength:4,components:1};case vl:case yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function bd(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let _=1;_<u.length;_++){let b=u[m],g=u[_];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++m,u[m]=g)}u.length=m+1;for(let _=0,b=u.length;_<b;_++){let g=u[_];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ed=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ld=`#ifdef USE_BATCHING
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
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Od=`#ifdef USE_IRIDESCENCE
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
#endif`,Bd=`#ifdef USE_BUMPMAP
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zd=`#define PI 3.141592653589793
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
} // validated`,Jd=`vec3 transformedNormal = objectNormal;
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
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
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
}`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gf=`#ifdef USE_ANISOTROPY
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
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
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
#endif`,Sf=`uniform sampler2D dfgLUT;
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
}`,bf=`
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Af=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nf=`#if defined( USE_POINTS_UV )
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
#endif`,Ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Df=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bf=`#if defined( USE_MORPHCOLORS )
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
#endif`,zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cp=`float getShadowMask() {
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
}`,hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`uniform float backgroundBlurriness;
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`#include <common>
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
}`,Pp=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Up=`#define DISTANCE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`uniform float scale;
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,zp=`uniform vec3 diffuse;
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
}`,Vp=`#define LAMBERT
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
}`,Hp=`#define LAMBERT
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
}`,Gp=`#define MATCAP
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
}`,kp=`#define MATCAP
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
}`,Wp=`#define NORMAL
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
}`,qp=`#define NORMAL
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
}`,Xp=`#define PHONG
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
}`,Zp=`#define PHONG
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
}`,Jp=`#define STANDARD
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
}`,jp=`#define STANDARD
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
}`,Yp=`#define TOON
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
}`,$p=`#define TOON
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
}`,Qp=`uniform float size;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,em=`uniform vec3 color;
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
}`,nm=`uniform float rotation;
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
}`,im=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Td,alphahash_pars_fragment:Ed,alphamap_fragment:Ad,alphamap_pars_fragment:wd,alphatest_fragment:Rd,alphatest_pars_fragment:Cd,aomap_fragment:Id,aomap_pars_fragment:Pd,batching_pars_vertex:Ld,batching_vertex:Ud,begin_vertex:Nd,beginnormal_vertex:Fd,bsdfs:Dd,iridescence_fragment:Od,bumpmap_pars_fragment:Bd,clipping_planes_fragment:zd,clipping_planes_pars_fragment:Vd,clipping_planes_pars_vertex:Hd,clipping_planes_vertex:Gd,color_fragment:kd,color_pars_fragment:Wd,color_pars_vertex:qd,color_vertex:Xd,common:Zd,defaultnormal_vertex:Jd,displacementmap_pars_vertex:jd,displacementmap_vertex:Yd,emissivemap_fragment:$d,emissivemap_pars_fragment:Qd,colorspace_fragment:Kd,colorspace_pars_fragment:tf,envmap_fragment:ef,envmap_common_pars_fragment:nf,envmap_pars_fragment:sf,envmap_pars_vertex:rf,envmap_physical_pars_fragment:gf,envmap_vertex:af,fog_vertex:of,fog_pars_vertex:lf,fog_fragment:cf,fog_pars_fragment:hf,gradientmap_pars_fragment:uf,lightmap_pars_fragment:df,lights_lambert_fragment:ff,lights_lambert_pars_fragment:pf,lights_pars_begin:mf,lights_toon_fragment:_f,lights_toon_pars_fragment:xf,lights_phong_fragment:vf,lights_phong_pars_fragment:yf,lights_physical_fragment:Mf,lights_physical_pars_fragment:Sf,lights_fragment_begin:bf,lights_fragment_maps:Tf,lights_fragment_end:Ef,lightprobes_pars_fragment:Af,logdepthbuf_fragment:wf,logdepthbuf_pars_fragment:Rf,logdepthbuf_pars_vertex:Cf,logdepthbuf_vertex:If,map_fragment:Pf,map_pars_fragment:Lf,map_particle_fragment:Uf,map_particle_pars_fragment:Nf,metalnessmap_fragment:Ff,metalnessmap_pars_fragment:Df,morphinstance_vertex:Of,morphcolor_vertex:Bf,morphnormal_vertex:zf,morphtarget_pars_vertex:Vf,morphtarget_vertex:Hf,normal_fragment_begin:Gf,normal_fragment_maps:kf,normal_pars_fragment:Wf,normal_pars_vertex:qf,normal_vertex:Xf,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:jf,clearcoat_pars_fragment:Yf,iridescence_pars_fragment:$f,opaque_fragment:Qf,packing:Kf,premultiplied_alpha_fragment:tp,project_vertex:ep,dithering_fragment:np,dithering_pars_fragment:ip,roughnessmap_fragment:sp,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:ap,shadowmap_pars_vertex:op,shadowmap_vertex:lp,shadowmask_pars_fragment:cp,skinbase_vertex:hp,skinning_pars_vertex:up,skinning_vertex:dp,skinnormal_vertex:fp,specularmap_fragment:pp,specularmap_pars_fragment:mp,tonemapping_fragment:gp,tonemapping_pars_fragment:_p,transmission_fragment:xp,transmission_pars_fragment:vp,uv_pars_fragment:yp,uv_pars_vertex:Mp,uv_vertex:Sp,worldpos_vertex:bp,background_vert:Tp,background_frag:Ep,backgroundCube_vert:Ap,backgroundCube_frag:wp,cube_vert:Rp,cube_frag:Cp,depth_vert:Ip,depth_frag:Pp,distance_vert:Lp,distance_frag:Up,equirect_vert:Np,equirect_frag:Fp,linedashed_vert:Dp,linedashed_frag:Op,meshbasic_vert:Bp,meshbasic_frag:zp,meshlambert_vert:Vp,meshlambert_frag:Hp,meshmatcap_vert:Gp,meshmatcap_frag:kp,meshnormal_vert:Wp,meshnormal_frag:qp,meshphong_vert:Xp,meshphong_frag:Zp,meshphysical_vert:Jp,meshphysical_frag:jp,meshtoon_vert:Yp,meshtoon_frag:$p,points_vert:Qp,points_frag:Kp,shadow_vert:tm,shadow_frag:em,sprite_vert:nm,sprite_frag:im},pr=class extends ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ae,blending:bi});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=Te),new is(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},co=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new is(1,10,null),this._boxMesh=new ce(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===kn||t.mapping===ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Th(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ho(i,t,e){return new pr(i,{minFilter:Ei,generateMipmaps:t,type:fn,colorSpace:Cs,depthBuffer:e})}function hs(i,t,e){return new en({name:i,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:Ae,blending:bi,depthTest:!1,depthWrite:!1})}function Th(i){return hs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eh(i){return hs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sm=256,Ah=256,rm=512,Dl=class{constructor(t){this._cubeMapGenerator=new co(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(hr(6/r),16),sm),o=Math.min(2*a,Ah),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ho(a,!1,!1),n.texture.minFilter=Te);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=am());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===kn||t.mapping===ri?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(hr(s),Ah),rm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ho(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function am(){return hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var dt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Pn={basic:{uniforms:Ue([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ue([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ue([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ue([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ue([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ue([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ue([dt.points,dt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ue([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ue([dt.common,dt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ue([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ue([dt.sprite,dt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Ue([dt.common,dt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Ue([dt.lights,dt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Pn.physical={uniforms:Ue([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var oo={r:0,b:0,g:0},om=new Kt,Xh=new Ut;Xh.set(-1,0,0,0,1,0,0,0,1);function lm(i,t,e,n,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,_=null;function b(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let d=M.mapping;(d===kn||d===ri||d===er||d===nr)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=t.get(M)}return M}function g(A){let M=A.background,d=m.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(A,d));let y=A.backgroundBlurriness;if(d.texture!==M||d.version!==M.pmremVersion||d.blurriness!==y){let U=M.image;if(!(U&&(M.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;_===null&&(_=new Dl(i)),d.renderTarget=_.fromTexture(M,y,d.renderTarget),d.texture!==M&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),M.addEventListener("dispose",d.onTextureDispose),d.texture=M),d.version=M.pmremVersion,d.blurriness=y}return d.renderTarget.texture}function p(A){let M=!1,d=b(A);d===null?C(a,o):d&&d.isColor&&(C(d,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(A,M){let d=b(M);d&&d.isCubeTexture?(c===void 0&&(c=new ce(new An(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:wi(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,U,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(M.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xh),c.material.toneMapped=qt.getTransfer(d.colorSpace)!==Yt,(h!==d||f!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new ce(new Si(2,2),new en({name:"BackgroundMaterial",uniforms:wi(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=qt.getTransfer(d.colorSpace)!==Yt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||f!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function C(A,M){A.getRGB(oo,Il(i)),e.buffers.color.setClear(oo.r,oo.g,oo.b,M,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),o=M,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,C(a,o)},render:p,addToRenderList:S,dispose:E}}function cm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,H,L,z,k){let j=!1,V=f(N,z,L,H);r!==V&&(r=V,c(r.object)),j=m(N,z,L,k),j&&_(N,z,L,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,E(N,H,L,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,H,L,z){let k=z.wireframe===!0,j=n[H.id];j===void 0&&(j={},n[H.id]=j);let V=N.isInstancedMesh===!0?N.id:0,$=j[V];$===void 0&&($={},j[V]=$);let W=$[L.id];W===void 0&&(W={},$[L.id]=W);let Q=W[k];return Q===void 0&&(Q=u(l()),W[k]=Q),Q}function u(N){let H=[],L=[],z=[];for(let k=0;k<e;k++)H[k]=0,L[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:L,attributeDivisors:z,object:N,attributes:{},index:null}}function m(N,H,L,z){let k=r.attributes,j=H.attributes,V=0,$=L.getAttributes();for(let W in $)if($[W].location>=0){let gt=k[W],_t=j[W];if(_t===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(_t=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(_t=N.instanceColor)),gt===void 0||gt.attribute!==_t||_t&&gt.data!==_t.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function _(N,H,L,z){let k={},j=H.attributes,V=0,$=L.getAttributes();for(let W in $)if($[W].location>=0){let gt=j[W];gt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor));let _t={};_t.attribute=gt,gt&&gt.data&&(_t.data=gt.data),k[W]=_t,V++}r.attributes=k,r.attributesNum=V,r.index=z}function b(){let N=r.newAttributes;for(let H=0,L=N.length;H<L;H++)N[H]=0}function g(N){p(N,0)}function p(N,H){let L=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;L[N]=1,z[N]===0&&(i.enableVertexAttribArray(N),z[N]=1),k[N]!==H&&(i.vertexAttribDivisor(N,H),k[N]=H)}function S(){let N=r.newAttributes,H=r.enabledAttributes;for(let L=0,z=H.length;L<z;L++)H[L]!==N[L]&&(i.disableVertexAttribArray(L),H[L]=0)}function C(N,H,L,z,k,j,V){V===!0?i.vertexAttribIPointer(N,H,L,k,j):i.vertexAttribPointer(N,H,L,z,k,j)}function E(N,H,L,z){b();let k=z.attributes,j=L.getAttributes(),V=H.defaultAttributeValues;for(let $ in j){let W=j[$];if(W.location>=0){let Q=k[$];if(Q===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let gt=Q.normalized,_t=Q.itemSize,Gt=t.get(Q);if(Gt===void 0)continue;let J=Gt.buffer,ft=Gt.type,vt=Gt.bytesPerElement,Et=ft===i.INT||ft===i.UNSIGNED_INT||Q.gpuType===Ta;if(Q.isInterleavedBufferAttribute){let pt=Q.data,Ft=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,de=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let wt=0;wt<W.locationSize;wt++)p(W.location+wt,pt.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let wt=0;wt<W.locationSize;wt++)g(W.location+wt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let wt=0;wt<W.locationSize;wt++)C(W.location+wt,_t/W.locationSize,ft,gt,Ft*vt,(de+_t/W.locationSize*wt)*vt,Et)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)p(W.location+pt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<W.locationSize;pt++)g(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let pt=0;pt<W.locationSize;pt++)C(W.location+pt,_t/W.locationSize,ft,gt,_t*vt,_t/W.locationSize*pt*vt,Et)}}else if(V!==void 0){let gt=V[$];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(W.location,gt);break;case 3:i.vertexAttrib3fv(W.location,gt);break;case 4:i.vertexAttrib4fv(W.location,gt);break;default:i.vertexAttrib1fv(W.location,gt)}}}}S()}function A(){U();for(let N in n){let H=n[N];for(let L in H){let z=H[L];for(let k in z){let j=z[k];for(let V in j)h(j[V].object),delete j[V];delete z[k]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let H=n[N.id];for(let L in H){let z=H[L];for(let k in z){let j=z[k];for(let V in j)h(j[V].object),delete j[V];delete z[k]}}delete n[N.id]}function d(N){for(let H in n){let L=n[H];for(let z in L){let k=L[z];if(k[N.id]===void 0)continue;let j=k[N.id];for(let V in j)h(j[V].object),delete j[V];delete k[N.id]}}}function y(N){for(let H in n){let L=n[H],z=N.isInstancedMesh===!0?N.id:0,k=L[z];if(k!==void 0){for(let j in k){let V=k[j];for(let $ in V)h(V[$].object),delete V[$];delete k[j]}delete L[z],Object.keys(L).length===0&&delete n[H]}}}function U(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:g,disableUnusedAttributes:S}}function hm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function um(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==pn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let y=d===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==De&&d!==qe&&!y&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:E,maxSamples:A,samples:M}}function dm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new He,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let _=f.clippingPlanes,b=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,C=S*4,E=p.clippingState||null;l.value=E,E=h(_,u,C,m);for(let A=0;A!==C;++A)E[A]=e[A];p.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,_){let b=f!==null?f.length:0,g=null;if(b!==0){if(g=l.value,_!==!0||g===null){let p=m+b*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let C=0,E=m;C!==b;++C,E+=4)a.copy(f[C]).applyMatrix4(S,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}var wh=256,fm=3,pm=20,Zh=256,Jh=16,mm=3,gm=new B,_m=new Bt,cs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new co(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=gm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(_m));let g=new is(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=_,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wh,hr(t))}_fromTexture(t,e){t.mapping===kn||t.mapping===ri?this._setSize(t.image.length===0?wh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ho(t,!1,!1),n=Math.log2(t)-fm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ho(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xm(),this._integrationMaterial=vm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-mm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Zh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ym());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function xm(){return hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zh}u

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
	`)}function vm(){return hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jh}},`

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
	`)}function ym(){return hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pm}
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
	`)}function Mm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===er||m===nr)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new pr(_.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,_=m===er||m===nr,b=m===kn||m===ri;if(_||b){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new cs(i)),g=_?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let S=u.image;return _&&S&&S.height>0||b&&S&&l(S)?(n===null&&(n=new cs(i)),g=_?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,m){return m===er?u.mapping=kn:m===nr&&(u.mapping=ri),u}function l(u){let m=0,_=6;for(let b=0;b<_;b++)u[b]!==void 0&&m++;return m===_}function c(u){let m=u.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Sm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&yn("WebGLRenderer: "+n+" extension not supported."),s}}}function bm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(t.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(_){let b=_.attributes;for(let g in b)t.update(b[g],i.ARRAY_BUFFER)}function f(_){let b=_.index,g=_.attributes.position,p=0;if(g===void 0)return;let S=b!==null?b.count:g.count-1,C=g.count>=65535?Ns:Us,E=new C(Math.ceil(S/3)*6,1),A=E.array;if(b!==null){let d=b.array;p=b.version;for(let y=0,U=0;y<S;y+=3){let R=d[y+0],N=d[y+1],H=d[y+2];A[U++]=R,A[U++]=N,A[U++]=N,A[U++]=H,A[U++]=H,A[U++]=R}}else{p=g.version;for(let d=0,y=0;d<S;d+=3){let U=d+0,R=d+1,N=d+2;A[y++]=U,A[y++]=R,A[y++]=R,A[y++]=N,A[y++]=N,A[y++]=U}}E.version=p;let M=r.get(_);M&&t.remove(M),r.set(_,E)}function u(_){let b=r.get(_);if(b){let g=_.index;g!==null&&b.version<g.version&&f(_)}else f(_);return r.get(_)}function m(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Tm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let b=0;for(let g=0;g<m;g++)b+=u[g];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Em(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:At("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Am(i,t,e){let n=new WeakMap,s=new jt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let U=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;m===!0&&(C=1),_===!0&&(C=2),b===!0&&(C=3);let E=o.attributes.position.count*C,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let M=new Float32Array(E*A*4*f),d=new Ps(M,E,A,f);d.type=qe,d.needsUpdate=!0;let y=C*4;for(let R=0;R<f;R++){let N=g[R],H=p[R],L=S[R],z=E*A*4*R;for(let k=0;k<N.count;k++){let j=k*y;m===!0&&(s.fromBufferAttribute(N,k),M[z+j+0]=s.x,M[z+j+1]=s.y,M[z+j+2]=s.z,M[z+j+3]=0),_===!0&&(s.fromBufferAttribute(H,k),M[z+j+4]=s.x,M[z+j+5]=s.y,M[z+j+6]=s.z,M[z+j+7]=0),b===!0&&(s.fromBufferAttribute(L,k),M[z+j+8]=s.x,M[z+j+9]=s.y,M[z+j+10]=s.z,M[z+j+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:d,size:new Lt(E,A)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function wm(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Rm={[ll]:"LINEAR_TONE_MAPPING",[cl]:"REINHARD_TONE_MAPPING",[hl]:"CINEON_TONE_MAPPING",[ul]:"ACES_FILMIC_TONE_MAPPING",[fl]:"AGX_TONE_MAPPING",[pl]:"NEUTRAL_TONE_MAPPING",[dl]:"CUSTOM_TONE_MAPPING"};function Cm(i,t,e,n,s,r){let a=new ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new zn;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let f=new la({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ce(h,f),m=new Qs(-1,1,1,-1,0,1),_=null,b=null,g=!1,p,S=null,C=[],E=!1,A=performance.now();this.setSize=function(M,d){a.setSize(M,d),o!==null&&o.setSize(M,d),l!==null&&l.setSize(M,d);for(let y=0;y<C.length;y++){let U=C[y];U.setSize&&U.setSize(M,d)}},this.setEffects=function(M){C=M,E=C.length>0&&C[0].isRenderPass===!0;let d=a.width,y=a.height;C.length>0&&o===null&&(o=new ke(d,y,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new ke(d,y,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&C.some(R=>R.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Hn(d,y),r===!0&&(c.format=Cn,c.type=Ai)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let R=0;R<C.length;R++){let N=C[R];N.setSize&&N.setSize(d,y),U&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,d){if(g||M.toneMapping===Rn&&C.length===0)return!1;if(S=d,d!==null){let y=d.width,U=d.height;(a.width!==y||a.height!==U)&&this.setSize(y,U)}return E===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=Rn,!0},this.hasRenderPass=function(){return E},this.end=function(M){M.toneMapping=p,g=!0;let d=performance.now(),y=(d-A)/1e3;A=d;let U=a,R=o;for(let N=0;N<C.length;N++){let H=C[N];H.enabled!==!1&&(H.render(M,R,U,y),H.needsSwap!==!1&&(U=R,R=R===o?l:o))}if(_!==M.outputColorSpace||b!==M.toneMapping){_=M.outputColorSpace,b=M.toneMapping,f.defines={},qt.getTransfer(_)===Yt&&(f.defines.SRGB_TRANSFER="");let N=Rm[b];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=U.texture,M.setRenderTarget(S),M.render(u,m),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var jh=new Ee,Yh=new Hn(1,1),$h=new Gs(1),Qh=new Ps,Kh=new aa,tu=new Vs,Rh=[],Ch=[],Ih=new Float32Array(16),Ph=new Float32Array(9),Lh=new Float32Array(4);function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function _e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fo(i,t){let e=Ch[t];e===void 0&&(e=new Int32Array(t),Ch[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Im(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2fv(this.addr,t),xe(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;i.uniform3fv(this.addr,t),xe(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4fv(this.addr,t),xe(e,t)}}function Nm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),xe(e,n)}}function Fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;Ph.set(n),i.uniformMatrix3fv(this.addr,!1,Ph),xe(e,n)}}function Dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),xe(e,n)}}function Om(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2iv(this.addr,t),xe(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3iv(this.addr,t),xe(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4iv(this.addr,t),xe(e,t)}}function Hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2uiv(this.addr,t),xe(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3uiv(this.addr,t),xe(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4uiv(this.addr,t),xe(e,t)}}function po(i){return i.version===0&&(i.compareFunction=El,i.needsUpdate=!0),i}function qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=po(Yh):r=jh,e.setTexture2D(t||r,s)}function Xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kh,s)}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=po($h):r=tu,e.setTextureCube(t||r,s)}function Jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qh,s)}function jm(i){switch(i){case 5126:return Im;case 35664:return Pm;case 35665:return Lm;case 35666:return Um;case 35674:return Nm;case 35675:return Fm;case 35676:return Dm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return Vm;case 5125:return Hm;case 36294:return Gm;case 36295:return km;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Jm}}function Ym(i,t){i.uniform1fv(this.addr,t)}function $m(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function Qm(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function Km(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function tg(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function eg(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ng(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ig(i,t){i.uniform1iv(this.addr,t)}function sg(i,t){i.uniform2iv(this.addr,t)}function rg(i,t){i.uniform3iv(this.addr,t)}function ag(i,t){i.uniform4iv(this.addr,t)}function og(i,t){i.uniform1uiv(this.addr,t)}function lg(i,t){i.uniform2uiv(this.addr,t)}function cg(i,t){i.uniform3uiv(this.addr,t)}function hg(i,t){i.uniform4uiv(this.addr,t)}function ug(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=po(Yh):a=jh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function dg(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kh,r[a])}function fg(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=po($h):a=tu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function pg(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qh,r[a])}function mg(i){switch(i){case 5126:return Ym;case 35664:return $m;case 35665:return Qm;case 35666:return Km;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}var Ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jm(e.type)}},Bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mg(e.type)}},zl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Nl=/(\w+)(\])?(\[|\.)?/g;function Uh(i,t){i.seq.push(t),i.map[t.id]=t}function gg(i,t,e){let n=i.name,s=n.length;for(Nl.lastIndex=0;;){let r=Nl.exec(n),a=Nl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uh(e,c===void 0?new Ol(o,i,t):new Bl(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new zl(o),Uh(e,f)),e=f}}}var ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);gg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Nh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _g=37297,xg=0;function vg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Fh=new Ut;function yg(i){qt._getMatrix(Fh,qt.workingColorSpace,i);let t=`mat3( ${Fh.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case Is:return[t,"LinearTransferOETF"];case Yt:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vg(i.getShaderSource(t),o)}else return r}function Mg(i,t){let e=yg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sg={[ll]:"Linear",[cl]:"Reinhard",[hl]:"Cineon",[ul]:"ACESFilmic",[fl]:"AgX",[pl]:"Neutral",[dl]:"Custom"};function bg(i,t){let e=Sg[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lo=new B;function Tg(){qt.getLuminanceCoefficients(lo);let i=lo.x.toFixed(4),t=lo.y.toFixed(4),e=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function Ag(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function fr(i){return i!==""}function Oh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(Rg,Cg)}function Cg(i,t){let e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vl(e)}var Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(i){return i.replace(Ig,Pg)}function Pg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Lg={[tr]:"SHADOWMAP_TYPE_PCF",[ss]:"SHADOWMAP_TYPE_VSM"};function Ug(i){return Lg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ng={[ri]:"ENVMAP_MODE_REFRACTION"};function Fg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ng[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dg={[Sa]:"ENVMAP_BLENDING_MULTIPLY",[nh]:"ENVMAP_BLENDING_MIX",[ih]:"ENVMAP_BLENDING_ADD"};function Og(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dg[i.combine]||"ENVMAP_BLENDING_NONE"}function Bg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ug(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fg(e),f=Og(e),u=Eg(e),m=Ag(r),_=s.createProgram(),b,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fr).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fr).join(`
`),g.length>0&&(g+=`
`)):(b=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),g=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?zt.tonemapping_pars_fragment:"",e.toneMapping!==Rn?bg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Mg("linearToOutputTexel",e.outputColorSpace),Tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),a=Vl(a),a=Oh(a,e),a=Bh(a,e),o=Vl(o),o=Oh(o,e),o=Bh(o,e),a=zh(a),o=zh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",e.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=p+b+a,C=p+g+o,E=Nh(s,s.VERTEX_SHADER,S),A=Nh(s,s.FRAGMENT_SHADER,C);s.attachShader(_,E),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(E)||"",L=s.getShaderInfoLog(A)||"",z=N.trim(),k=H.trim(),j=L.trim(),V=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,A);else{let W=Dh(s,E,"vertex"),Q=Dh(s,A,"fragment");At("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+W+`
`+Q)}else z!==""?It("WebGLProgram: Program Info Log:",z):(k===""||j==="")&&($=!1);$&&(R.diagnostics={runnable:V,programLog:z,vertexShader:{log:k,prefix:b},fragmentShader:{log:j,prefix:g}})}s.deleteShader(E),s.deleteShader(A),d=new ls(s,_),y=wg(s,_)}let d;this.getUniforms=function(){return d===void 0&&M(this),d};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,_g)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=A,this}var zg=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gl(t),e.set(t,n)),n}},Gl=class{constructor(t){this.id=zg++,this.code=t,this.usedTimes=0}};function Vg(i){return i===ai||i===or||i===lr}function Hg(i,t,e,n,s,r){let a=new Qi,o=new Hl,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,y,U,R,N,H){let L=R.fog,z=N.geometry,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,j=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,V=t.get(d.envMap||k,j),$=u[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&It("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,gt=Q!==void 0?Q.length:0,_t=0;z.morphAttributes.position!==void 0&&(_t=1),z.morphAttributes.normal!==void 0&&(_t=2),z.morphAttributes.color!==void 0&&(_t=3);let Gt,J,ft,vt;if($){let ut=Pn[$];Gt=ut.vertexShader,J=ut.fragmentShader}else{Gt=d.vertexShader,J=d.fragmentShader;let ut=o.getVertexShaderStage(d),Ot=o.getFragmentShaderStage(d);o.update(d,ut,Ot),ft=ut.id,vt=Ot.id}let Et=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Ft=N.isInstancedMesh===!0,de=N.isBatchedMesh===!0,wt=!!d.map,Qt=!!d.matcap,re=!!V,kt=re&&V.isPMREMTexture===!0,Me=!!d.aoMap,he=!!d.lightMap,je=!!d.bumpMap&&d.wireframe===!1,ae=!!d.normalMap,rn=!!d.displacementMap,Se=!!d.emissiveMap,Oe=!!d.metalnessMap,Ye=!!d.roughnessMap,$e=d.anisotropy>0,P=d.clearcoat>0,Qe=d.diffuseRoughness>0,oe=d.dispersion>0,le=d.retroreflectivity>0,rt=d.iridescence>0,me=d.sheen>0,Rt=d.transmission>0,Nt=$e&&!!d.anisotropyMap,T=P&&!!d.clearcoatMap,x=P&&!!d.clearcoatNormalMap,F=P&&!!d.clearcoatRoughnessMap,K=Qe&&!!d.diffuseRoughnessMap,Y=rt&&!!d.iridescenceMap,it=rt&&!!d.iridescenceThicknessMap,at=me&&!!d.sheenColorMap,X=me&&!!d.sheenRoughnessMap,Z=!!d.specularMap,st=!!d.specularColorMap,xt=!!d.specularIntensityMap,w=Rt&&!!d.transmissionMap,q=Rt&&!!d.thicknessMap,tt=!!d.gradientMap,nt=!!d.alphaMap,ct=d.alphaTest>0,ht=!!d.alphaHash,Ct=!!d.extensions,et=Rn;d.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(et=i.toneMapping);let Dt=kt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,bt={shaderID:$,shaderType:d.type,shaderName:d.name,vertexShader:Gt,fragmentShader:J,defines:d.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:de,batchingColor:de&&N._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&N.instanceColor!==null,instancingMorph:Ft&&N.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:wt,matcap:Qt,envMap:re,envMapMode:re&&V.mapping,envMapPMREM:kt,envMapMaxLod:kt?Dt.length-1:null,envMapSize:kt?Dt[0].width:null,aoMap:Me,lightMap:he,bumpMap:je,normalMap:ae,displacementMap:rn,emissiveMap:Se,normalMapObjectSpace:ae&&d.normalMapType===ah,normalMapTangentSpace:ae&&d.normalMapType===cr,packedNormalMap:ae&&d.normalMapType===cr&&Vg(d.normalMap.format),metalnessMap:Oe,roughnessMap:Ye,anisotropy:$e,anisotropyMap:Nt,clearcoat:P,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:Qe,diffuseRoughnessMap:K,dispersion:oe,retroreflection:le,iridescence:rt,iridescenceMap:Y,iridescenceThicknessMap:it,sheen:me,sheenColorMap:at,sheenRoughnessMap:X,specularMap:Z,specularColorMap:st,specularIntensityMap:xt,transmission:Rt,transmissionMap:w,thicknessMap:q,gradientMap:tt,opaque:d.transparent===!1&&d.blending===rs&&d.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:d.combine,mapUv:wt&&m(d.map.channel),aoMapUv:Me&&m(d.aoMap.channel),lightMapUv:he&&m(d.lightMap.channel),bumpMapUv:je&&m(d.bumpMap.channel),normalMapUv:ae&&m(d.normalMap.channel),displacementMapUv:rn&&m(d.displacementMap.channel),emissiveMapUv:Se&&m(d.emissiveMap.channel),metalnessMapUv:Oe&&m(d.metalnessMap.channel),roughnessMapUv:Ye&&m(d.roughnessMap.channel),anisotropyMapUv:Nt&&m(d.anisotropyMap.channel),clearcoatMapUv:T&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:it&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:at&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:X&&m(d.sheenRoughnessMap.channel),specularMapUv:Z&&m(d.specularMap.channel),specularColorMapUv:st&&m(d.specularColorMap.channel),specularIntensityMapUv:xt&&m(d.specularIntensityMap.channel),transmissionMapUv:w&&m(d.transmissionMap.channel),thicknessMapUv:q&&m(d.thicknessMap.channel),alphaMapUv:nt&&m(d.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ae||$e),vertexNormals:!!z.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(wt||nt),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||z.attributes.normal===void 0&&ae===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:_t,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:wt&&d.map.isVideoTexture===!0&&qt.getTransfer(d.map.colorSpace)===Yt,decodeVideoTextureEmissive:Se&&d.emissiveMap.isVideoTexture===!0&&qt.getTransfer(d.emissiveMap.colorSpace)===Yt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===wn,flipSided:d.side===Ae,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ct&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&d.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function b(d){let y=[];if(d.shaderID?y.push(d.shaderID):(y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID)),d.defines!==void 0)for(let U in d.defines)y.push(U),y.push(d.defines[U]);return d.isRawShaderMaterial===!1&&(g(y,d),p(y,d)),y.push(d.customProgramCacheKey),y.join()}function g(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function p(d,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function S(d){let y=u[d.type],U;if(y){let R=Pn[y];U=Mh.clone(R.uniforms)}else U=d.uniforms;return U}function C(d,y){let U=h.get(y);return U!==void 0?++U.usedTimes:(U=new Bg(i,y,d,s),c.push(U),h.set(y,U)),U}function E(d){if(--d.usedTimes===0){let y=c.indexOf(d);c[y]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function A(d){o.remove(d)}function M(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:S,acquireProgram:C,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:M}}function Gg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,_,b,g,p){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:m,material:_,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:p},i[t]=S):(S.id=u.id,S.object=u,S.geometry=m,S.material=_,S.materialVariant=a(u),S.groupOrder=b,S.renderOrder=u.renderOrder,S.z=g,S.group=p),t++,S}function l(u,m,_,b,g,p,S){S.reversedDepth===!0&&(g=-g);let C=o(u,m,_,b,g,p);_.transmission>0?n.push(C):_.transparent===!0?s.push(C):e.push(C)}function c(u,m,_,b,g,p){let S=o(u,m,_,b,g,p);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,m){e.length>1&&e.sort(u||kg),n.length>1&&n.sort(m||Hh),s.length>1&&s.sort(m||Hh)}function f(){for(let u=t,m=i.length;u<m;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Wg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gh,i.set(n,[a])):s>=r.length?(a=new Gh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Bt};break;case"SpotLight":e={position:new B,direction:new B,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Xg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zg=0;function Jg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jg(i){let t=new qg,e=Xg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Kt,a=new Kt;function o(c){let h=0,f=0,u=0,m=0,_=0,b=0,g=0,p=0,S=0,C=0,E=0,A=0,M=0,d=0,y=0,U=0;c.sort(Jg);for(let N=0,H=c.length;N<H;N++){let L=c[N],z=L.color,k=L.intensity,j=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ai?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*k,f+=z.g*k,u+=z.b*k;else if(L.isSunLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=V;let gt=W.getViewportCount();for(let _t=0;_t<gt;_t++)n.sunShadowMatrix[b+_t]=W.getMatrix(_t),n.sunShadowCascade[b+_t]=W._cascadeData[_t];b+=gt,_++}n.sun[m]=$,m++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=L.shadow.matrix,A++}n.directional[g]=$,g++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(z).multiplyScalar(k),$.distance=j,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[S]=$;let W=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,W.updateMatrices(L),L.castShadow&&U++),n.spotLightMatrix[S]=W.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[S]=Q,n.spotShadowMap[S]=V,d++}S++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(z).multiplyScalar(k),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[C]=$,C++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=L.shadow.matrix,M++}n.point[p]=$,p++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(k),$.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[E]=$,E++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==m||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==S||R.rectAreaLength!==C||R.hemiLength!==E||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==d||R.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=g,n.spot.length=S,n.rectArea.length=C,n.point.length=p,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+y-U,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=U,R.sunLength=m,R.directionalLength=g,R.pointLength=p,R.spotLength=S,R.rectAreaLength=C,R.hemiLength=E,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=d,R.numSpotMaps=y,n.version=Zg++)}function l(c,h){let f=0,u=0,m=0,_=0,b=0,g=0,p=h.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let E=c[S];if(E.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(p),f++}else if(E.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(E.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),_++}else if(E.isRectAreaLight){let A=n.rectArea[b];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(E.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(p),m++}else if(E.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function kh(i){let t=new jg(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Yg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kh(i),t.set(s,[o])):r>=a.length?(o=new kh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var $g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qg=`uniform sampler2D shadow_pass;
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
}`,Kg=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],t0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Wh=new Kt,dr=new B,Fl=new B;function e0(i,t,e){let n=new ti,s=new Lt,r=new Lt,a=new jt,o=new ca,l=new ha,c={},h=e.maxTextureSize,f={[si]:Ae,[Ae]:si,[wn]:wn},u=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:$g,fragmentShader:Qg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new zn;_.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ce(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let p=this.type;this.render=function(M,d,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Oc&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let U=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),H=i.state;H.setBlending(bi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let L=p!==this.type;L&&d.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=M.length;z<k;z++){let j=M[z],V=j.shadow;if(V===void 0){It("WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let $=V.getFrameExtents();s.multiply($),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ss){if(j.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ke(s.x,s.y,{format:ai,type:fn,minFilter:Te,magFilter:Te,generateMipmaps:!1}),V.map.texture.name=j.name+".shadowMap",V.map.depthTexture=new Hn(s.x,s.y,qe),V.map.depthTexture.name=j.name+".shadowMapDepth",V.map.depthTexture.format=Mn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=se,V.map.depthTexture.magFilter=se}else j.isPointLight?(V.map=new pr(s.x),V.map.depthTexture=new Gs(s.x,dn)):(V.map=new ke(s.x,s.y),V.map.depthTexture=new Hn(s.x,s.y,dn)),V.map.depthTexture.name=j.name+".shadowMap",V.map.depthTexture.format=Mn,this.type===tr?(V.map.depthTexture.compareFunction=W?Tl:bl,V.map.depthTexture.minFilter=Te,V.map.depthTexture.magFilter=Te):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=se,V.map.depthTexture.magFilter=se);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();j.isPointLight!==!0&&V.updateMatrices(j,y);let gt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:y.layers;for(let _t=0;_t<Q;_t++){let Gt=V.getCamera(_t);if(j.isPointLight){let J=V.camera,ft=V.matrix,vt=j.distance||J.far;vt!==J.far&&(J.far=vt,J.updateProjectionMatrix()),dr.setFromMatrixPosition(j.matrixWorld),J.position.copy(dr),Fl.copy(J.position),Fl.add(Kg[_t]),J.up.copy(t0[_t]),J.lookAt(Fl),J.updateMatrixWorld(),ft.makeTranslation(-dr.x,-dr.y,-dr.z),Wh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Wh,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(V.map),i.clear());let J=V.getViewport(_t);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),H.viewport(a)}n=V.getFrustum(_t),E(d,y,Gt,j,gt,this.type)}V.isPointLightShadow!==!0&&this.type===ss&&S(V,y),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(U,R,N)};function S(M,d){let y=t.update(b);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new ke(s.x,s.y,{format:ai,type:fn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(d,null,y,u,b,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(d,null,y,m,b,null)}function C(M,d,y,U){let R=null,N=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)R=N;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let H=R.uuid,L=d.uuid,z=c[H];z===void 0&&(z={},c[H]=z);let k=z[L];k===void 0&&(k=R.clone(),z[L]=k,d.addEventListener("dispose",A)),R=k}if(R.visible=d.visible,R.wireframe=d.wireframe,U===ss?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:f[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let H=i.properties.get(R);H.light=y}return R}function E(M,d,y,U,R,N){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===ss)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let z=t.update(M),k=M.material;if(Array.isArray(k)){let j=z.groups;for(let V=0,$=j.length;V<$;V++){let W=j[V],Q=k[W.materialIndex];if(Q&&Q.visible){let gt=C(M,Q,U,N);M.onBeforeShadow(i,M,d,y,z,gt,W),i.renderBufferDirect(y,null,z,gt,M,W),M.onAfterShadow(i,M,d,y,z,gt,W)}}}else if(k.visible){let j=C(M,k,U,N);M.onBeforeShadow(i,M,d,y,z,j,null),i.renderBufferDirect(y,null,z,j,M,null),M.onAfterShadow(i,M,d,y,z,j,null)}}let L=M.children;for(let z=0,k=L.length;z<k;z++)E(L[z],d,y,U,R,N)}function A(M){M.target.removeEventListener("dispose",A);for(let y in c){let U=c[y],R=M.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function n0(i,t){function e(){let w=!1,q=new jt,tt=null,nt=new jt(0,0,0,0);return{setMask:function(ct){tt!==ct&&!w&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){w=ct},setClear:function(ct,ht,Ct,et,Dt){Dt===!0&&(ct*=et,ht*=et,Ct*=et),q.set(ct,ht,Ct,et),nt.equals(q)===!1&&(i.clearColor(ct,ht,Ct,et),nt.copy(q))},reset:function(){w=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let w=!1,q=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if(q!==ht){let Ct=t.get("EXT_clip_control");ht?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),q=ht;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return q},setTest:function(ht){ht?pt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!w&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if(q&&(ht=_h[ht]),nt!==ht){switch(ht){case Jr:i.depthFunc(i.NEVER);break;case jr:i.depthFunc(i.ALWAYS);break;case Yr:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case $r:i.depthFunc(i.EQUAL);break;case Qr:i.depthFunc(i.GEQUAL);break;case Kr:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){w=ht},setClear:function(ht){ct!==ht&&(ct=ht,q&&(ht=1-ht),i.clearDepth(ht))},reset:function(){w=!1,tt=null,nt=null,ct=null,q=!1}}}function s(){let w=!1,q=null,tt=null,nt=null,ct=null,ht=null,Ct=null,et=null,Dt=null;return{setTest:function(bt){w||(bt?pt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(bt){q!==bt&&!w&&(i.stencilMask(bt),q=bt)},setFunc:function(bt,ut,Ot){(tt!==bt||nt!==ut||ct!==Ot)&&(i.stencilFunc(bt,ut,Ot),tt=bt,nt=ut,ct=Ot)},setOp:function(bt,ut,Ot){(ht!==bt||Ct!==ut||et!==Ot)&&(i.stencilOp(bt,ut,Ot),ht=bt,Ct=ut,et=Ot)},setLocked:function(bt){w=bt},setClear:function(bt){Dt!==bt&&(i.clearStencil(bt),Dt=bt)},reset:function(){w=!1,q=null,tt=null,nt=null,ct=null,ht=null,Ct=null,et=null,Dt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,_=[],b=null,g=!1,p=null,S=null,C=null,E=null,A=null,M=null,d=null,y=new Bt(0,0,0),U=0,R=!1,N=null,H=null,L=null,z=null,k=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,$=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=$>=2);let Q=null,gt={},_t=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),J=new jt().fromArray(_t),ft=new jt().fromArray(Gt);function vt(w,q,tt,nt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(w,ht),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<tt;Ct++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(q+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let Et={};Et[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Zi),ae(!1),rn(nl),pt(i.CULL_FACE),he(bi);function pt(w){h[w]!==!0&&(i.enable(w),h[w]=!0)}function Ft(w){h[w]!==!1&&(i.disable(w),h[w]=!1)}function de(w,q){return w===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[w]===q?!1:(i.bindFramebuffer(w,q),u[w]=q,!0)}function wt(w){return w===i.FRAMEBUFFER&&(w=i.DRAW_FRAMEBUFFER),u[w]||null}function Qt(w,q){let tt=_,nt=!1;if(w){tt=m.get(q),tt===void 0&&(tt=[],m.set(q,tt));let ct=w.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Ct=ct.length;ht<Ct;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function re(w){return b!==w?(i.useProgram(w),b=w,!0):!1}let kt={[Ti]:i.FUNC_ADD,[zc]:i.FUNC_SUBTRACT,[Vc]:i.FUNC_REVERSE_SUBTRACT};kt[Hc]=i.MIN,kt[Gc]=i.MAX;let Me={[kc]:i.ZERO,[Wc]:i.ONE,[qc]:i.SRC_COLOR,[al]:i.SRC_ALPHA,[$c]:i.SRC_ALPHA_SATURATE,[jc]:i.DST_COLOR,[Zc]:i.DST_ALPHA,[Xc]:i.ONE_MINUS_SRC_COLOR,[ol]:i.ONE_MINUS_SRC_ALPHA,[Yc]:i.ONE_MINUS_DST_COLOR,[Jc]:i.ONE_MINUS_DST_ALPHA,[Qc]:i.CONSTANT_COLOR,[Kc]:i.ONE_MINUS_CONSTANT_COLOR,[th]:i.CONSTANT_ALPHA,[eh]:i.ONE_MINUS_CONSTANT_ALPHA};function he(w,q,tt,nt,ct,ht,Ct,et,Dt,bt){if(w===bi){g===!0&&(Ft(i.BLEND),g=!1);return}if(g===!1&&(pt(i.BLEND),g=!0),w!==Bc){if(w!==p||bt!==R){if((S!==Ti||A!==Ti)&&(i.blendEquation(i.FUNC_ADD),S=Ti,A=Ti),bt)switch(w){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:At("WebGLState: Invalid blending: ",w);break}else switch(w){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sl:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",w);break}C=null,E=null,M=null,d=null,y.set(0,0,0),U=0,p=w,R=bt}return}ct=ct||q,ht=ht||tt,Ct=Ct||nt,(q!==S||ct!==A)&&(i.blendEquationSeparate(kt[q],kt[ct]),S=q,A=ct),(tt!==C||nt!==E||ht!==M||Ct!==d)&&(i.blendFuncSeparate(Me[tt],Me[nt],Me[ht],Me[Ct]),C=tt,E=nt,M=ht,d=Ct),(et.equals(y)===!1||Dt!==U)&&(i.blendColor(et.r,et.g,et.b,Dt),y.copy(et),U=Dt),p=w,R=!1}function je(w,q){w.side===wn?Ft(i.CULL_FACE):pt(i.CULL_FACE);let tt=w.side===Ae;q&&(tt=!tt),ae(tt),w.blending===rs&&w.transparent===!1?he(bi):he(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let nt=w.stencilWrite;o.setTest(nt),nt&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Oe(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(w){N!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),N=w)}function rn(w){w!==Fc?(pt(i.CULL_FACE),w!==H&&(w===nl?i.cullFace(i.BACK):w===Dc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),H=w}function Se(w){w!==L&&(V&&i.lineWidth(w),L=w)}function Oe(w,q,tt){w?(pt(i.POLYGON_OFFSET_FILL),(z!==q||k!==tt)&&(z=q,k=tt,a.getReversed()&&(q=-q,tt=-tt),i.polygonOffset(q,tt))):Ft(i.POLYGON_OFFSET_FILL)}function Ye(w){w?pt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function $e(w){w===void 0&&(w=i.TEXTURE0+j-1),Q!==w&&(i.activeTexture(w),Q=w)}function P(w,q,tt){tt===void 0&&(Q===null?tt=i.TEXTURE0+j-1:tt=Q);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==w||nt.texture!==q)&&(Q!==tt&&(i.activeTexture(tt),Q=tt),i.bindTexture(w,q||Et[w]),nt.type=w,nt.texture=q)}function Qe(){let w=gt[Q];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(w){At("WebGLState:",w)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(w){At("WebGLState:",w)}}function rt(){try{i.texSubImage2D(...arguments)}catch(w){At("WebGLState:",w)}}function me(){try{i.texSubImage3D(...arguments)}catch(w){At("WebGLState:",w)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(w){At("WebGLState:",w)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(w){At("WebGLState:",w)}}function T(){try{i.texStorage2D(...arguments)}catch(w){At("WebGLState:",w)}}function x(){try{i.texStorage3D(...arguments)}catch(w){At("WebGLState:",w)}}function F(){try{i.texImage2D(...arguments)}catch(w){At("WebGLState:",w)}}function K(){try{i.texImage3D(...arguments)}catch(w){At("WebGLState:",w)}}function Y(w){return f[w]!==void 0?f[w]:i.getParameter(w)}function it(w,q){f[w]!==q&&(i.pixelStorei(w,q),f[w]=q)}function at(w){J.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),J.copy(w))}function X(w){ft.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),ft.copy(w))}function Z(w,q){let tt=c.get(q);tt===void 0&&(tt=new WeakMap,c.set(q,tt));let nt=tt.get(w);nt===void 0&&(nt=i.getUniformBlockIndex(q,w.name),i.uniformBlockBinding(q,nt,nt),tt.set(w,nt))}function st(w,q,tt){let ct=c.get(q).get(w);l[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,gt={},u={},l={},m=new WeakMap,_=[],b=null,g=!1,p=null,S=null,C=null,E=null,A=null,M=null,d=null,y=new Bt(0,0,0),U=0,R=!1,N=null,H=null,L=null,z=null,k=null,J.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Ft,bindFramebuffer:de,getBoundFramebuffer:wt,drawBuffers:Qt,useProgram:re,setBlending:he,setMaterial:je,setFlipSided:ae,setCullFace:rn,setLineWidth:Se,setPolygonOffset:Oe,setScissorTest:Ye,activeTexture:$e,bindTexture:P,unbindTexture:Qe,compressedTexImage2D:oe,compressedTexImage3D:le,texImage2D:F,texImage3D:K,pixelStorei:it,getParameter:Y,updateUBOMapping:Z,uniformBlockBinding:st,texStorage2D:T,texStorage3D:x,texSubImage2D:rt,texSubImage3D:me,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Nt,scissor:at,viewport:X,reset:xt}}function i0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,h=new WeakMap,f=new Set,u,m=new WeakMap,_=new Set,b=new FinalizationRegistry(T=>_.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,x){return g?new OffscreenCanvas(T,x):ji("canvas")}function S(T,x,F){let K=1,Y=Nt(T);if((Y.width>F||Y.height>F)&&(K=F/Math.max(Y.width,Y.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let it=Math.floor(K*Y.width),at=Math.floor(K*Y.height);u===void 0&&(u=p(it,at));let X=x?p(it,at):u;return X.width=it,X.height=at,X.getContext("2d").drawImage(T,0,0,it,at),It("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+it+"x"+at+")."),X}else return"data"in T&&It("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),T;return T}function C(T){return T.type===qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function E(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,x,F,K,Y,it=!1){if(T!==null){if(i[T]!==void 0)return i[T];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let at;K&&(at=t.get("EXT_texture_norm16"),at||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=x;if(x===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8),F===i.UNSIGNED_SHORT&&at&&(X=at.R16_EXT),F===i.SHORT&&at&&(X=at.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),x===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8),F===i.UNSIGNED_SHORT&&at&&(X=at.RG16_EXT),F===i.SHORT&&at&&(X=at.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&at&&(X=at.RGB16_EXT),F===i.SHORT&&at&&(X=at.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),x===i.RGBA){let Z=it?Is:qt.getTransfer(Y);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=Z===Yt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&at&&(X=at.RGBA16_EXT),F===i.SHORT&&at&&(X=at.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function d(T,x){let F;return T?x===null||x===dn||x===Ai?F=i.DEPTH24_STENCIL8:x===qe?F=i.DEPTH32F_STENCIL8:x===as&&(F=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===dn||x===Ai?F=i.DEPTH_COMPONENT24:x===qe?F=i.DEPTH_COMPONENT32F:x===as&&(F=i.DEPTH_COMPONENT16),F}function y(T,x){return C(T)===!0||T.isFramebufferTexture&&T.minFilter!==se&&T.minFilter!==Te?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function U(T){let x=new WeakRef(T);n.get(T).__ref=x,_.add(x),b.register(T,x,x)}function R(T){let x=n.get(T).__ref;x!==void 0&&(_.delete(x),b.unregister(x))}function N(T){L(T.target)}function H(T){z(T.target)}function L(T){T.removeEventListener("dispose",N),R(T),j(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function z(T){T.removeEventListener("dispose",H),R(T),$(T)}function k(){for(let T of _){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?z(x):L(x))}_.clear(),f.clear()}function j(T){let x=n.get(T);if(x.__webglInit===void 0)return;let F=T.source,K=m.get(F);if(K){let Y=K[x.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&V(T),Object.keys(K).length===0&&m.delete(F)}n.remove(T)}function V(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let F=T.source,K=m.get(F);delete K[x.__cacheKey],a.memory.textures--}function $(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T&&L(F),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let it=0;it<x.__webglFramebuffer[Y].length;it++)i.deleteFramebuffer(x.__webglFramebuffer[Y][it]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let K=T.textures;for(let Y=0,it=K.length;Y<it;Y++){let at=n.get(K[Y]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(K[Y])}n.remove(T)}let W=0;function Q(){W=0}function gt(){return W}function _t(T){W=T}function Gt(){let T=W;return T>=s.maxTextures&&It("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function J(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function ft(T,x){let F=n.get(T);if(T.isVideoTexture&&me(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let K=T.image;if(K===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{he(F,T,x);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function vt(T,x){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){he(F,T,x);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function Et(T,x){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){he(F,T,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function pt(T,x){let F=n.get(T);if(T.version>0&&F.__version!==T.version){je(F,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let Ft={[ea]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},de={[se]:i.NEAREST,[ba]:i.NEAREST_MIPMAP_NEAREST,[gl]:i.NEAREST_MIPMAP_LINEAR,[Te]:i.LINEAR,[sh]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},wt={[lh]:i.NEVER,[El]:i.ALWAYS,[ch]:i.LESS,[bl]:i.LEQUAL,[hh]:i.EQUAL,[Tl]:i.GEQUAL,[uh]:i.GREATER,[dh]:i.NOTEQUAL};function Qt(T,x){let F=x.magFilter,K=x.minFilter;if(x.type===qe&&x.format!==Mn&&x.format!==Cn&&t.has("OES_texture_float_linear")===!1&&((F!==se||K!==se&&K!==ba)&&yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=se,K=K!==se&&K!==Te&&x.mipmaps.length>0?ba:se),i.texParameteri(T,i.TEXTURE_WRAP_S,Ft[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ft[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ft[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,de[F]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,de[K]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,wt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===se||x.minFilter!==gl&&x.minFilter!==Ei||x.type===qe&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function re(T,x){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",N),U(x));let K=x.source,Y=m.get(K);Y===void 0&&(Y={},m.set(K,Y));let it=J(x);if(it!==T.__cacheKey){Y[it]===void 0&&(Y[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Y[it].usedTimes++;let at=Y[T.__cacheKey];at!==void 0&&(Y[T.__cacheKey].usedTimes--,at.usedTimes===0&&V(x)),T.__cacheKey=it,T.__webglTexture=Y[it].texture}return F}function kt(T,x,F){return Math.floor(Math.floor(T/F)/x)}function Me(T,x,F,K){let it=T.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,K,x.data);else{it.sort((xt,w)=>xt.start-w.start);let at=0;for(let xt=1;xt<it.length;xt++){let w=it[at],q=it[xt],tt=w.start+w.count,nt=kt(q.start,x.width,4),ct=kt(w.start,x.width,4);q.start<=tt+1&&nt===ct&&kt(q.start+q.count-1,x.width,4)===nt?w.count=Math.max(w.count,q.start+q.count-w.start):(++at,it[at]=q)}it.length=at+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let xt=0,w=it.length;xt<w;xt++){let q=it[xt],tt=Math.floor(q.start/4),nt=Math.ceil(q.count/4),ct=tt%x.width,ht=Math.floor(tt/x.width),Ct=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,ct,ht,Ct,et,F,K,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function he(T,x,F){let K=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=i.TEXTURE_3D);let Y=re(T,x),it=x.source;e.bindTexture(K,T.__webglTexture,i.TEXTURE0+F);let at=n.get(it);if(it.version!==at.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=qt.getPrimaries(qt.workingColorSpace),Dt=x.colorSpace===Wn?null:qt.getPrimaries(x.colorSpace),bt=x.colorSpace===Wn||et===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=S(x.image,!1,s.maxTextureSize);Z=Rt(x,Z);let st=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),w=M(x.internalFormat,st,xt,x.normalized,x.colorSpace,x.isVideoTexture);Qt(K,x);let q,tt=x.mipmaps,nt=x.isVideoTexture!==!0,ct=at.__version===void 0||Y===!0,ht=it.dataReady,Ct=y(x,Z);if(x.isDepthTexture)w=d(x.format===Cn,x.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,w,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,w,Z.width,Z.height,0,st,xt,null));else if(x.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ct,w,tt[0].width,tt[0].height);for(let et=0,Dt=tt.length;et<Dt;et++)q=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,q.width,q.height,st,xt,q.data):e.texImage2D(i.TEXTURE_2D,et,w,q.width,q.height,0,st,xt,q.data);x.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,Ct,w,Z.width,Z.height),ht&&Me(x,Z,st,xt)):e.texImage2D(i.TEXTURE_2D,0,w,Z.width,Z.height,0,st,xt,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,w,tt[0].width,tt[0].height,Z.depth);for(let et=0,Dt=tt.length;et<Dt;et++)if(q=tt[et],x.format!==pn)if(st!==null)if(nt){if(ht)if(x.layerUpdates.size>0){let bt=Ul(q.width,q.height,x.format,x.type);for(let ut of x.layerUpdates){let Ot=q.data.subarray(ut*bt/q.data.BYTES_PER_ELEMENT,(ut+1)*bt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,q.width,q.height,1,st,Ot)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,Z.depth,st,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,w,q.width,q.height,Z.depth,0,q.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,Z.depth,st,xt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,w,q.width,q.height,Z.depth,0,st,xt,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ct,w,tt[0].width,tt[0].height);for(let et=0,Dt=tt.length;et<Dt;et++)q=tt[et],x.format!==pn?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,q.width,q.height,st,q.data):e.compressedTexImage2D(i.TEXTURE_2D,et,w,q.width,q.height,0,q.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,q.width,q.height,st,xt,q.data):e.texImage2D(i.TEXTURE_2D,et,w,q.width,q.height,0,st,xt,q.data)}else if(x.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,w,Z.width,Z.height,Z.depth),ht)if(x.layerUpdates.size>0){let et=Ul(Z.width,Z.height,x.format,x.type);for(let Dt of x.layerUpdates){let bt=Z.data.subarray(Dt*et/Z.data.BYTES_PER_ELEMENT,(Dt+1)*et/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,Z.width,Z.height,1,st,xt,bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,st,xt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,w,Z.width,Z.height,Z.depth,0,st,xt,Z.data);else if(x.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,Ct,w,Z.width,Z.height,Z.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,st,xt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,w,Z.width,Z.height,Z.depth,0,st,xt,Z.data);else if(x.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,Ct,w,Z.width,Z.height);else{let et=Z.width,Dt=Z.height;for(let bt=0;bt<Ct;bt++)e.texImage2D(i.TEXTURE_2D,bt,w,et,Dt,0,st,xt,null),et>>=1,Dt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==et){et.appendChild(Z),f.add(x),et.onpaint=Ot=>{let fe=Ot.changedElements;for(let an of f)fe.includes(an.image)&&(an.needsUpdate=!0)},et.requestPaint();return}let Dt;try{Dt=et.getElementImageDefaultSize(Z)}catch(Ot){if(Ot.name!=="InvalidStateError")throw Ot;et.requestPaint();return}let bt=Math.ceil(Dt.width),ut=Math.ceil(Dt.height);if(bt===0||ut===0)return;(ct||T.__width!==bt||T.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=bt,T.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:bt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=Nt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,w,et.width,et.height)}for(let et=0,Dt=tt.length;et<Dt;et++)q=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,xt,q):e.texImage2D(i.TEXTURE_2D,et,w,st,xt,q);x.generateMipmaps=!1}else if(nt){if(ct){let et=Nt(Z);e.texStorage2D(i.TEXTURE_2D,Ct,w,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,xt,Z)}else e.texImage2D(i.TEXTURE_2D,0,w,st,xt,Z);C(x)&&x.mipmapsAutoUpdate===!0&&E(K),at.__version=it.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function je(T,x,F){if(x.image.length!==6)return;let K=re(T,x),Y=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);let it=n.get(Y);if(Y.version!==it.__version||K===!0){e.activeTexture(i.TEXTURE0+F);let at=qt.getPrimaries(qt.workingColorSpace),X=x.colorSpace===Wn?null:qt.getPrimaries(x.colorSpace),Z=x.colorSpace===Wn||at===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,xt=x.image[0]&&x.image[0].isDataTexture,w=[];for(let ut=0;ut<6;ut++)!st&&!xt?w[ut]=S(x.image[ut],!0,s.maxCubemapSize):w[ut]=xt?x.image[ut].image:x.image[ut],w[ut]=Rt(x,w[ut]);let q=w[0],tt=r.convert(x.format,x.colorSpace),nt=r.convert(x.type),ct=M(x.internalFormat,tt,nt,x.normalized,x.colorSpace),ht=x.isVideoTexture!==!0,Ct=it.__version===void 0||K===!0,et=Y.dataReady,Dt=y(x,q);Qt(i.TEXTURE_CUBE_MAP,x);let bt;if(x.isDepthTexture){if(ct=d(x.format===Cn,x.type),Ct)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,q.width,q.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,q.width,q.height,0,tt,nt,null)}else if(st){ht&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,ct,q.width,q.height);for(let ut=0;ut<6;ut++){bt=w[ut].mipmaps;for(let Ot=0;Ot<bt.length;Ot++){let fe=bt[Ot];x.format!==pn?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,0,0,fe.width,fe.height,tt,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,ct,fe.width,fe.height,0,fe.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,0,0,fe.width,fe.height,tt,nt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,ct,fe.width,fe.height,0,tt,nt,fe.data)}}}else{if(bt=x.mipmaps,ht&&Ct){bt.length>0&&Dt++;let ut=Nt(w[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,w[ut].width,w[ut].height,tt,nt,w[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,w[ut].width,w[ut].height,0,tt,nt,w[ut].data);for(let Ot=0;Ot<bt.length;Ot++){let an=bt[Ot].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,0,0,an.width,an.height,tt,nt,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,ct,an.width,an.height,0,tt,nt,an.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,w[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,tt,nt,w[ut]);for(let Ot=0;Ot<bt.length;Ot++){let fe=bt[Ot];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,0,0,tt,nt,fe.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,ct,tt,nt,fe.image[ut])}}}C(x)&&x.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),it.__version=Y.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ae(T,x,F,K,Y,it){let at=r.convert(F.format,F.colorSpace),X=r.convert(F.type),Z=M(F.internalFormat,at,X,F.normalized,F.colorSpace),st=n.get(x),xt=n.get(F);if(xt.__renderTarget=x,!st.__hasExternalTextures){let w=Math.max(1,x.width>>it),q=Math.max(1,x.height>>it);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,it,Z,w,q,x.depth,0,at,X,null):e.texImage2D(Y,it,Z,w,q,0,at,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Y,xt.__webglTexture,0,le(x)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Y,xt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(T,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let K=x.depthTexture,Y=K&&K.isDepthTexture?K.type:null,it=d(x.stencilBuffer,Y),at=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(x),it,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,T)}else{let K=x.textures;for(let Y=0;Y<K.length;Y++){let it=K[Y],at=r.convert(it.format,it.colorSpace),X=r.convert(it.type),Z=M(it.internalFormat,at,X,it.normalized,it.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(x),Z,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(x),Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(T,x,F){let K=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(x.depthTexture);Y.__renderTarget=x;let it=K?x.depthTexture.image[0]:x.depthTexture.image;(!Y.__webglTexture||it.width!==x.width||it.height!==x.height)&&(it.width=x.width,it.height=x.height,x.depthTexture.needsUpdate=!0),K?pt(x.depthTexture,0):ft(x.depthTexture,0);let at=Y.__webglTexture,X=le(x),Z=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,st=x.depthTexture.format===Cn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Mn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Z,at,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,st,Z,at,0);else if(x.depthTexture.format===Cn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Z,at,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,st,Z,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(T){let x=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){let Y=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",Y)};K.addEventListener("dispose",Y),x.__depthDisposeCallback=Y}x.__boundDepthTexture=K}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let K=0;K<6;K++)Se(x.__webglFramebuffer[K],T,K);else T.texture.mipmaps.length>0?Se(x.__webglFramebuffer[0],T,0):Se(x.__webglFramebuffer,T,0);else if(F){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=i.createRenderbuffer(),rn(x.__webglDepthbuffer[K],T,!1);else{let Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,it)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),rn(x.__webglDepthbuffer,T,!1);else{let Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(T,x,F){let K=n.get(T);x!==void 0&&ae(K.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Oe(T)}function $e(T){let x=T.texture,F=n.get(T),K=n.get(x);T.addEventListener("dispose",H),U(T);let Y=T.textures,it=T.isWebGLCubeRenderTarget===!0,at=Y.length>1;if(at||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=x.version,a.memory.textures++),it){F.__webglFramebuffer=[];for(let X=0;X<6;X++)if(x.mipmaps.length>0){F.__webglFramebuffer[X]=[];for(let Z=0;Z<x.mipmaps.length;Z++)F.__webglFramebuffer[X][Z]=i.createFramebuffer()}else F.__webglFramebuffer[X]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let X=0;X<x.mipmaps.length;X++)F.__webglFramebuffer[X]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(at)for(let X=0,Z=Y.length;X<Z;X++){let st=n.get(Y[X]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&rt(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let X=0;X<Y.length;X++){let Z=Y[X];F.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[X]);let st=r.convert(Z.format,Z.colorSpace),xt=r.convert(Z.type),w=M(Z.internalFormat,st,xt,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),q=le(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,w,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,F.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),rn(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,x);for(let X=0;X<6;X++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)ae(F.__webglFramebuffer[X][Z],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Z);else ae(F.__webglFramebuffer[X],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);C(x)?E(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(at){for(let X=0,Z=Y.length;X<Z;X++){let st=Y[X],xt=n.get(st),w=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(w=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(w,xt.__webglTexture),Qt(w,st),ae(F.__webglFramebuffer,T,st,i.COLOR_ATTACHMENT0+X,w,0),C(st)&&E(w)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(X=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,K.__webglTexture),Qt(X,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)ae(F.__webglFramebuffer[Z],T,x,i.COLOR_ATTACHMENT0,X,Z);else ae(F.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,X,0);C(x)?E(X):x.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Oe(T)}function P(T){let x=T.textures;for(let F=0,K=x.length;F<K;F++){let Y=x[F];if(C(Y)&&Y.mipmapsAutoUpdate===!0){let it=A(T),at=n.get(Y).__webglTexture;e.bindTexture(it,at),E(it),e.unbindTexture()}}}let Qe=[];function oe(T){if(T.samples>0){if(rt(T)===!1){let x=T.textures,F=T.width,K=T.height,Y=i.COLOR_BUFFER_BIT,it=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(T),X=x.length>1;if(X)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<x.length;st++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,F,K,0,0,F,K,Y,i.NEAREST),l===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+st),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Qe.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function le(T){return Math.min(s.maxSamples,T.samples)}function rt(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function me(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Rt(T,x){let F=T.colorSpace,K=T.format,Y=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==Cs&&F!==Wn&&(qt.getTransfer(F)===Yt?(K!==pn||Y!==De)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",F)),x}function Nt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=Q,this.getTextureUnits=gt,this.setTextureUnits=_t,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=Et,this.setTextureCube=pt,this.rebindTextures=Ye,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=rt,this.dispose=k}function s0(i,t){function e(n,s=Wn){let r,a=qt.getTransfer(s);if(n===De)return i.UNSIGNED_BYTE;if(n===Ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===xl)return i.SHORT;if(n===as)return i.UNSIGNED_SHORT;if(n===Ta)return i.INT;if(n===dn)return i.UNSIGNED_INT;if(n===qe)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===Ml)return i.ALPHA;if(n===Sl)return i.RGB;if(n===pn)return i.RGBA;if(n===Mn)return i.DEPTH_COMPONENT;if(n===Cn)return i.DEPTH_STENCIL;if(n===wa)return i.RED;if(n===Ra)return i.RED_INTEGER;if(n===ai)return i.RG;if(n===Ca)return i.RG_INTEGER;if(n===Ia)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===ar)if(a===Yt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===La||n===Ua||n===Na)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Da||n===Oa||n===Ba||n===za||n===or||n===Va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===Da)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ba)return r.COMPRESSED_R11_EAC;if(n===za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===or)return r.COMPRESSED_RG11_EAC;if(n===Va)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ha||n===Ga||n===ka||n===Wa||n===qa||n===Xa||n===Za||n===Ja||n===ja||n===Ya||n===$a||n===Qa||n===Ka||n===to)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ha)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ka)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===to)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eo||n===no||n===io)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===eo)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===so||n===ro||n===lr||n===ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===so)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var r0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a0=`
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

}`,kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ks(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new en({vertexShader:r0,fragmentShader:a0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wl=class extends Sn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,_=null,b=typeof XRWebGLBinding<"u",g=new kl,p={},S=e.getContextAttributes(),C=null,E=null,A=[],M=[],d=new Lt,y=null,U=null,R=new Le;R.viewport=new jt;let N=new Le;N.viewport=new jt;let H=[R,N],L=new Ma,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ft=A[J];return ft===void 0&&(ft=new Ki,A[J]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(J){let ft=A[J];return ft===void 0&&(ft=new Ki,A[J]=ft),ft.getGripSpace()},this.getHand=function(J){let ft=A[J];return ft===void 0&&(ft=new Ki,A[J]=ft),ft.getHandSpace()};function j(J){let ft=M.indexOf(J.inputSource);if(ft===-1)return;let vt=A[ft];vt!==void 0&&(vt.update(J.inputSource,J.frame,c||a),vt.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let J=0;J<A.length;J++){let ft=M[J];ft!==null&&(M[J]=null,A[J].disconnect(ft))}z=null,k=null,g.reset();for(let J in p)delete p[J];if(t.setRenderTarget(C),m=null,u=null,f=null,s=null,E=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(d.width,d.height,!1),U!==null){let J=U.camera;J.fov=U.fov,J.zoom=U.zoom,J.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Et=null,pt=null;S.depth&&(pt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=S.stencil?Cn:Mn,Et=S.stencil?Ai:dn);let Ft={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new ke(u.textureWidth,u.textureHeight,{format:pn,type:De,depthTexture:new Hn(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new ke(m.framebufferWidth,m.framebufferHeight,{format:pn,type:De,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(J){for(let ft=0;ft<J.removed.length;ft++){let vt=J.removed[ft],Et=M.indexOf(vt);Et>=0&&(M[Et]=null,A[Et].disconnect(vt))}for(let ft=0;ft<J.added.length;ft++){let vt=J.added[ft],Et=M.indexOf(vt);if(Et===-1){for(let Ft=0;Ft<A.length;Ft++)if(Ft>=M.length){M.push(vt),Et=Ft;break}else if(M[Ft]===null){M[Ft]=vt,Et=Ft;break}if(Et===-1)break}let pt=A[Et];pt&&pt.connect(vt)}}function W(J,ft){ft===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ft.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ft=J.near,vt=J.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),L.near=N.near=R.near=ft,L.far=N.far=R.far=vt,(z!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,k=L.far),L.layers.mask=J.layers.mask|6,R.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Et=J.parent,pt=L.cameras;W(L,Et);for(let Ft=0;Ft<pt.length;Ft++)W(pt[Ft],Et);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&J.isPerspectiveCamera&&(U={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,L,Et)};function Q(J,ft,vt){vt===null?J.matrix.copy(ft.matrixWorld):(J.matrix.copy(vt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ft.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ft.projectionMatrix),J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=$i*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return p[J]};let gt=null;function _t(J,ft){if(h=ft.getViewerPose(c||a),_=ft,h!==null){let vt=h.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let Et=!1;vt.length!==L.cameras.length&&(L.cameras.length=0,Et=!0);for(let wt=0;wt<vt.length;wt++){let Qt=vt[wt],re=null;if(m!==null)re=m.getViewport(Qt);else{let Me=f.getViewSubImage(u,Qt);re=Me.viewport,wt===0&&(t.setRenderTargetTextures(E,Me.colorTexture,Me.depthStencilTexture),t.setRenderTarget(E))}let kt=H[wt];kt===void 0&&(kt=new Le,kt.layers.enable(wt),kt.viewport=new jt,H[wt]=kt),kt.matrix.fromArray(Qt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Qt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(re.x,re.y,re.width,re.height),wt===0&&(L.matrix.copy(kt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Et===!0&&L.cameras.push(kt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let wt=f.getDepthInformation(vt[0]);wt&&wt.isValid&&wt.texture&&g.init(wt,s.renderState)}if(pt&&pt.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let wt=0;wt<vt.length;wt++){let Qt=vt[wt].camera;if(Qt){let re=p[Qt];re||(re=new ks,p[Qt]=re);let kt=f.getCameraImage(Qt);re.sourceTexture=kt}}}}for(let vt=0;vt<A.length;vt++){let Et=M[vt],pt=A[vt];Et!==null&&pt!==void 0&&pt.update(Et,ft,c||a)}gt&&gt(J,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}let Gt=new qh;Gt.setAnimationLoop(_t),this.setAnimationLoop=function(J){gt=J},this.dispose=function(){}}},o0=new Kt,eu=new Ut;eu.set(-1,0,0,0,1,0,0,0,1);function l0(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Il(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,C,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&m(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,S,C):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ae&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ae&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),C=S.envMap,E=S.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(eu),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,C){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=C*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,S){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ae&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c0(i,t,e,n){let s={},r={};function a(S,C){let E=C.program;n.uniformBlockBinding(S,E,s[S.id])}function o(S,C){let E=s[S.id];E===void 0&&(_(S),E=l(S),s[S.id]=E,S.addEventListener("dispose",g));let A=C.program;n.updateUBOMapping(S,A);let M=t.render.frame;r[S.id]!==M&&(c(S),r[S.id]=M)}function l(S){let C=i.createBuffer(),E=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(S){let C=s[S.id],E=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let M=0,d=E.length;M<d;M++){let y=E[M];if(Array.isArray(y))for(let U=0,R=y.length;U<R;U++)h(y[U],M,U,A);else h(y,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,C,E,A){if(u(S,C,E,A)===!0){let M=S.__offset,d=S.value;if(Array.isArray(d)){let y=0;for(let U=0;U<d.length;U++){let R=d[U],N=b(R,!0);f(R,S.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,S.__data)}}function f(S,C,E){typeof S=="number"||typeof S=="boolean"?C[E]=S:S.isMatrix3?(C[E]=S.elements[0],C[E+1]=S.elements[1],C[E+2]=S.elements[2],C[E+3]=0,C[E+4]=S.elements[3],C[E+5]=S.elements[4],C[E+6]=S.elements[5],C[E+7]=0,C[E+8]=S.elements[6],C[E+9]=S.elements[7],C[E+10]=S.elements[8],C[E+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-E),E):S.toArray(C,E)}function u(S,C,E,A){let M=S.value,d=C+"_"+E;if(Array.isArray(M)){A[d]===void 0&&(A[d]=[]);let y=A[d],U=!1;for(let R=0;R<M.length;R++)m(M[R],y,R)===!0&&(U=!0);return U}return m(M,A,d)}function m(S,C,E){if(C[E]===void 0)return typeof S=="number"||typeof S=="boolean"?C[E]=S:ArrayBuffer.isView(S)?C[E]=S.slice():C[E]=S.clone(),!0;{let A=C[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return C[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function _(S){let C=S.uniforms,E=0,A=16;for(let d=0,y=C.length;d<y;d++){let U=Array.isArray(C[d])?C[d]:[C[d]];for(let R=0,N=U.length;R<N;R++){let H=U[R],L=Array.isArray(H.value)?H.value:[H.value],z=Array.isArray(C[d])||Array.isArray(H.value),k=E;for(let V=0,$=L.length;V<$;V++){let W=L[V],Q=b(W,z),gt=E%A,_t=gt%Q.boundary,Gt=gt+_t;E+=_t,Gt!==0&&A-Gt<Q.storage&&(E+=A-Gt),V===0&&(k=E),E+=Q.storage}let j=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new j((E-k)/Float32Array.BYTES_PER_ELEMENT),H.__offset=k}}let M=E%A;return M>0&&(E+=A-M),S.__size=E,S.__cache={},this}function b(S,C){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):It("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(S){let C=S.target;C.removeEventListener("dispose",g),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var h0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),In=null;function u0(){return In===null&&(In=new Ds(h0,16,16,ai,fn),In.name="DFG_LUT",In.minFilter=Te,In.magFilter=Te,In.wrapS=vn,In.wrapT=vn,In.generateMipmaps=!1,In.needsUpdate=!0),In}var uo=class{constructor(t={}){let{canvas:e=ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=De}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let b=m,g=new Set([Ia,Ca,Ra]),p=new Set([De,dn,as,Ai,Ea,Aa]),S=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,d=[],y=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,H=null,L=null,z=null,k=null;this._outputColorSpace=Ve;let j=0,V=0,$=null,W=-1,Q=null,gt=new jt,_t=new jt,Gt=null,J=new Bt(0),ft=0,vt=e.width,Et=e.height,pt=1,Ft=null,de=null,wt=new jt(0,0,vt,Et),Qt=new jt(0,0,vt,Et),re=!1,kt=new ti,Me=new oa,he=!1,je=!1,ae=new Kt,rn=new B,Se=new jt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function $e(){return $===null?pt:1}let P=n;function Qe(v,I){return e.getContext(v,I)}let oe,le,rt,me,Rt,Nt,T,x,F,K,Y,it,at,X,Z,st,xt,w,q,tt,nt,ct,ht;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),P===null){let I="webgl2";if(P=Qe(I,v),P===null)throw Qe(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(v){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),At("WebGLRenderer: "+v.message),v}function Ct(){oe=new Sm(P),oe.init(),nt=new s0(P,oe),le=new um(P,oe,t,nt),rt=new n0(P,oe),le.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),L=P.createFramebuffer(),z=P.createFramebuffer(),k=P.createFramebuffer(),me=new Em(P),Rt=new Gg,Nt=new i0(P,oe,rt,Rt,le,nt,me),T=new Mm(R),x=new bd(P),ct=new cm(P,x),F=new bm(P,x,me,ct),K=new wm(P,F,x,ct,me),w=new Am(P,le,Nt),Z=new dm(Rt),Y=new Hg(R,T,oe,le,ct,Z),it=new l0(R,Rt),at=new Wg,X=new Yg(oe),xt=new lm(R,T,rt,K,_,l),st=new e0(R,K,le),ht=new c0(P,me,le,rt),q=new hm(P,oe,me),tt=new Tm(P,oe,me),me.programs=Y.programs,R.capabilities=le,R.extensions=oe,R.properties=Rt,R.renderLists=at,R.shadowMap=st,R.state=rt,R.info=me}b!==De&&(U=new Cm(b,e.width,e.height,o,s,r));let et=new Wl(R,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=oe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=oe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(v){v===void 0||v===pt||(pt=v,this.setSize(vt,Et,!1))},this.getSize=function(v){return v.set(vt,Et)},this.setSize=function(v,I,G=!0){if(et.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=v,Et=I,e.width=Math.floor(v*pt),e.height=Math.floor(I*pt),G===!0&&(e.style.width=v+"px",e.style.height=I+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(vt*pt,Et*pt).floor()},this.setDrawingBufferSize=function(v,I,G){vt=v,Et=I,pt=G,e.width=Math.floor(v*G),e.height=Math.floor(I*G),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(b===De){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(gt)},this.getViewport=function(v){return v.copy(wt)},this.setViewport=function(v,I,G,D){v.isVector4?wt.set(v.x,v.y,v.z,v.w):wt.set(v,I,G,D),rt.viewport(gt.copy(wt).multiplyScalar($e()).round())},this.getScissor=function(v){return v.copy(Qt)},this.setScissor=function(v,I,G,D){v.isVector4?Qt.set(v.x,v.y,v.z,v.w):Qt.set(v,I,G,D),rt.scissor(_t.copy(Qt).multiplyScalar($e()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(v){rt.setScissorTest(re=v)},this.setOpaqueSort=function(v){Ft=v},this.setTransparentSort=function(v){de=v},this.getClearColor=function(v){return v.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,G=!0){let D=0;if(v){let O=!1;if($!==null){let ot=$.texture.format;O=g.has(ot)}if(O){let ot=$.texture.type,yt=p.has(ot),lt=xt.getClearColor(),mt=xt.getClearAlpha(),Tt=lt.r,Pt=lt.g,Wt=lt.b;yt?(S[0]=Tt,S[1]=Pt,S[2]=Wt,S[3]=mt,P.clearBufferuiv(P.COLOR,0,S)):(C[0]=Tt,C[1]=Pt,C[2]=Wt,C[3]=mt,P.clearBufferiv(P.COLOR,0,C))}else D|=P.COLOR_BUFFER_BIT}I&&(D|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(D|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&P.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),H=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),U!==null&&U.dispose(),xt.dispose(),at.dispose(),X.dispose(),Nt.dispose(),Rt.dispose(),T.dispose(),K.dispose(),F.dispose(),ct.dispose(),ht.dispose(),Y.dispose(),et.dispose(),et.removeEventListener("sessionstart",Zl),et.removeEventListener("sessionend",Jl),ui.stop()};function Dt(v){v.preventDefault(),wl("WebGLRenderer: Context Lost."),N=!0}function bt(){wl("WebGLRenderer: Context Restored."),N=!1;let v=me.autoReset,I=st.enabled,G=st.autoUpdate,D=st.needsUpdate,O=st.type;Ct(),me.autoReset=v,st.enabled=I,st.autoUpdate=G,st.needsUpdate=D,st.type=O}function ut(v){At("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ot(v){let I=v.target;I.removeEventListener("dispose",Ot),fe(I)}function fe(v){an(v),Rt.remove(v)}function an(v){let I=Rt.get(v).programs;I!==void 0&&(I.forEach(function(G){Y.releaseProgram(G)}),(v.isShaderMaterial||v.isNodeMaterial)&&Y.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,G,D,O,ot){I===null&&(I=Oe);let yt=O.isMesh&&O.matrixWorld.determinantAffine()<0,lt=Mu(v,I,G,D,O);rt.setMaterial(D,yt);let mt=G.index,Tt=1;if(D.wireframe===!0){if(mt=F.getWireframeAttribute(G),mt===void 0)return;Tt=2}let Pt=G.drawRange,Wt=G.attributes.position,St=Pt.start*Tt,Vt=(Pt.start+Pt.count)*Tt;ot!==null&&(St=Math.max(St,ot.start*Tt),Vt=Math.min(Vt,(ot.start+ot.count)*Tt)),mt!==null?(St=Math.max(St,0),Vt=Math.min(Vt,mt.count)):Wt!=null&&(St=Math.max(St,0),Vt=Math.min(Vt,Wt.count));let ue=Vt-St;if(ue<0||ue===1/0)return;ct.setup(O,D,lt,G,mt);let ee,te=q;if(mt!==null&&(ee=x.get(mt),te=tt,te.setIndex(ee)),O.isMesh)D.wireframe===!0?(rt.setLineWidth(D.wireframeLinewidth*$e()),te.setMode(P.LINES)):te.setMode(P.TRIANGLES);else if(O.isLine){let Re=D.linewidth;Re===void 0&&(Re=1),rt.setLineWidth(Re*$e()),O.isLineSegments?te.setMode(P.LINES):O.isLineLoop?te.setMode(P.LINE_LOOP):te.setMode(P.LINE_STRIP)}else O.isPoints?te.setMode(P.POINTS):O.isSprite&&te.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))te.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Re=O._multiDrawStarts,Mt=O._multiDrawCounts,Ne=O._multiDrawCount,Jt=mt?x.get(mt).bytesPerElement:1,di=Rt.get(D).currentProgram.getUniforms();for(let Ce=0;Ce<Ne;Ce++)di.setValue(P,"_gl_DrawID",Ce),te.render(Re[Ce]/Jt,Mt[Ce])}else if(O.isInstancedMesh)te.renderInstances(St,ue,O.count);else if(G.isInstancedBufferGeometry){let Re=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Mt=Math.min(G.instanceCount,Re);te.renderInstances(St,ue,Mt)}else te.render(St,ue)};function Xl(v,I,G,D){H!==null&&v.isNodeMaterial&&H.setObject(D,v),he===!0&&Z.setState(v,G,!1),v.transparent===!0&&v.side===wn&&v.forceSinglePass===!1?(v.side=Ae,v.needsUpdate=!0,vs(v,I,D),v.side=si,v.needsUpdate=!0,vs(v,I,D),v.side=wn):vs(v,I,D)}this.compile=function(v,I,G=null){G===null&&(G=v),H!==null&&H.renderStart(v,I,G),M=X.get(G),M.init(I),y.push(M),G.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(M.pushLight(O),O.castShadow&&M.pushShadow(O))}),v!==G&&v.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(M.pushLight(O),O.castShadow&&M.pushShadow(O))}),M.setupLights(),H!==null&&H.updateLights(M.state.lightsArray),je=this.localClippingEnabled,he=Z.init(this.clippingPlanes,je),he===!0&&Z.setGlobalState(this.clippingPlanes,I),H!==null&&st.render(M.state.shadowsArray,G,I);let D=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ot=O.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){let lt=ot[yt];Xl(lt,G,I,O),D.add(lt)}else Xl(ot,G,I,O),D.add(ot)}),M=y.pop(),H!==null&&H.renderEnd(),D},this.compileAsync=function(v,I,G=null){let D=this.compile(v,I,G);return new Promise(O=>{function ot(){if(D.forEach(function(yt){let mt=Rt.get(yt).currentProgram;(mt===void 0||mt.isReady())&&D.delete(yt)}),D.size===0){O(v);return}setTimeout(ot,10)}oe.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let bo=null;function vu(v){bo&&bo(v)}function Zl(){ui.stop()}function Jl(){ui.start()}let ui=new qh;ui.setAnimationLoop(vu),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(v){bo=v,et.setAnimationLoop(v),v===null?ui.stop():ui.start()},et.addEventListener("sessionstart",Zl),et.addEventListener("sessionend",Jl),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;H!==null&&H.renderStart(v,I);let G=et.enabled===!0&&et.isPresenting===!0,D=U!==null&&($===null||G)&&U.begin(R,$);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(I),I=et.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,I,$),M=X.get(v,y.length),M.init(I),M.state.textureUnits=Nt.getTextureUnits(),y.push(M),ae.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Me.setFromArrayCamera(I):kt.setFromProjectionMatrix(ae,tn,I.reversedDepth),je=this.localClippingEnabled,he=Z.init(this.clippingPlanes,je),A=at.get(v,d.length),A.init(),d.push(A),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let yt=R.xr.getDepthSensingMesh();yt!==null&&To(yt,I,-1/0,R.sortObjects)}To(v,I,0,R.sortObjects),A.finish(),H!==null&&H.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(Ft,de),Ye=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ye&&xt.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),he===!0&&Z.beginShadows();let O=M.state.shadowsArray;if(st.render(O,v,I),he===!0&&Z.endShadows(),(D&&U.hasRenderPass())===!1){let yt=A.opaque,lt=A.transmissive;if(M.setupLights(),I.isArrayCamera){let mt=I.cameras;if(lt.length>0)for(let Tt=0,Pt=mt.length;Tt<Pt;Tt++){let Wt=mt[Tt];Yl(yt,lt,v,Wt)}Ye&&xt.render(v);for(let Tt=0,Pt=mt.length;Tt<Pt;Tt++){let Wt=mt[Tt];jl(A,v,Wt,Wt.viewport)}}else lt.length>0&&Yl(yt,lt,v,I),Ye&&xt.render(v),jl(A,v,I)}$!==null&&V===0&&(Nt.updateMultisampleRenderTarget($),Nt.updateRenderTargetMipmap($)),D&&U.end(R),v.isScene===!0&&v.onAfterRender(R,v,I),ct.resetDefaultState(),W=-1,Q=null,y.pop(),y.length>0?(M=y[y.length-1],Nt.setTextureUnits(M.state.textureUnits),he===!0&&Z.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,H!==null&&H.renderEnd()};function To(v,I,G,D){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)M.pushLight(v),v.castShadow&&M.pushShadow(v);else if(v.isSprite){let yt=I.isArrayCamera?Me:kt;if(!v.frustumCulled||v.intersectsFrustum(yt)){D&&Se.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ae);let lt=K.update(v),mt=v.material;mt.visible&&A.push(v,lt,mt,G,Se.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let yt=I.isArrayCamera?Me:kt;if(!v.frustumCulled||v.intersectsFrustum(yt)){let lt=K.update(v),mt=v.material;if(D&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Se.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Se.copy(lt.boundingSphere.center)),Se.applyMatrix4(v.matrixWorld).applyMatrix4(ae)),Array.isArray(mt)){let Tt=lt.groups;for(let Pt=0,Wt=Tt.length;Pt<Wt;Pt++){let St=Tt[Pt],Vt=mt[St.materialIndex];Vt&&Vt.visible&&A.push(v,lt,Vt,G,Se.z,St,I)}}else mt.visible&&A.push(v,lt,mt,G,Se.z,null,I)}}}let ot=v.children;for(let yt=0,lt=ot.length;yt<lt;yt++)To(ot[yt],I,G,D)}function jl(v,I,G,D){let{opaque:O,transmissive:ot,transparent:yt}=v;M.setupLightsView(G),he===!0&&Z.setGlobalState(R.clippingPlanes,G),D&&rt.viewport(gt.copy(D)),O.length>0&&_r(O,I,G),ot.length>0&&_r(ot,I,G),yt.length>0&&_r(yt,I,G),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Yl(v,I,G,D){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[D.id]===void 0){let St=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[D.id]=new ke(1,1,{generateMipmaps:!0,type:St?fn:De,minFilter:Ei,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let ot=M.state.transmissionRenderTarget[D.id],yt=D.viewport||gt;ot.setSize(yt.z*R.transmissionResolutionScale,yt.w*R.transmissionResolutionScale);let lt=R.getRenderTarget(),mt=R.getActiveCubeFace(),Tt=R.getActiveMipmapLevel();R.setRenderTarget(ot),R.getClearColor(J),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),Ye&&xt.render(G);let Pt=R.toneMapping;R.toneMapping=Rn;let Wt=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),M.setupLightsView(D),he===!0&&Z.setGlobalState(R.clippingPlanes,D),_r(v,G,D),Nt.updateMultisampleRenderTarget(ot),Nt.updateRenderTargetMipmap(ot),oe.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Vt=0,ue=I.length;Vt<ue;Vt++){let ee=I[Vt],{object:te,geometry:Re,material:Mt,group:Ne}=ee;if(Mt.side===wn&&te.layers.test(D.layers)){let Jt=Mt.side;Mt.side=Ae,Mt.needsUpdate=!0,$l(te,G,D,Re,Mt,Ne),Mt.side=Jt,Mt.needsUpdate=!0,St=!0}}St===!0&&(Nt.updateMultisampleRenderTarget(ot),Nt.updateRenderTargetMipmap(ot))}R.setRenderTarget(lt,mt,Tt),R.setClearColor(J,ft),Wt!==void 0&&(D.viewport=Wt),R.toneMapping=Pt}function _r(v,I,G){let D=I.isScene===!0?I.overrideMaterial:null;for(let O=0,ot=v.length;O<ot;O++){let yt=v[O],{object:lt,geometry:mt,group:Tt}=yt,Pt=yt.material;Pt.allowOverride===!0&&D!==null&&(Pt=D),lt.layers.test(G.layers)&&$l(lt,I,G,mt,Pt,Tt)}}function $l(v,I,G,D,O,ot){H!==null&&O.isNodeMaterial&&H.setObject(v,O),v.onBeforeRender(R,I,G,D,O,ot),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(R,I,G,D,v,ot),O.transparent===!0&&O.side===wn&&O.forceSinglePass===!1?(O.side=Ae,O.needsUpdate=!0,R.renderBufferDirect(G,I,D,O,v,ot),O.side=si,O.needsUpdate=!0,R.renderBufferDirect(G,I,D,O,v,ot),O.side=wn):R.renderBufferDirect(G,I,D,O,v,ot),v.onAfterRender(R,I,G,D,O,ot)}function Ql(v){let I=0;for(let G of v)G.texture!==null&&I++;return I}function vs(v,I,G){I.isScene!==!0&&(I=Oe);let D=Rt.get(v),O=M.state.lights,ot=M.state.shadowsArray,yt=O.state.version,lt=Y.getParameters(v,O.state,ot,I,G,M.state.lightProbeGridArray),mt=Y.getProgramCacheKey(lt),Tt=D.programs;D.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,D.fog=I.fog;let Pt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;D.envMap=T.get(v.envMap||D.environment,Pt),D.envMapRotation=D.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Tt===void 0&&(v.addEventListener("dispose",Ot),Tt=new Map,D.programs=Tt,D.programVariants=new Map);let Wt=Tt.get(mt);if(Wt!==void 0){if(D.currentProgram===Wt&&D.lightsStateVersion===yt)return tc(v,lt),Wt}else lt.uniforms=Y.getUniforms(v),H!==null&&v.isNodeMaterial&&H.build(v,G,lt),v.onBeforeCompile(lt,R),Wt=Y.acquireProgram(lt,mt),Tt.set(mt,Wt),D.uniforms=lt.uniforms;let St=D.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(St.clippingPlanes=Z.uniform),tc(v,lt),D.needsLights=bu(v),D.lightsStateVersion=yt,D.needsLights&&(St.ambientLightColor.value=O.state.ambient,St.sunLights.value=O.state.sun,St.sunLightShadows.value=O.state.sunShadow,St.directionalLights.value=O.state.directional,St.directionalLightShadows.value=O.state.directionalShadow,St.spotLights.value=O.state.spot,St.spotLightShadows.value=O.state.spotShadow,St.rectAreaLights.value=O.state.rectArea,St.ltc_1.value=O.state.rectAreaLTC1,St.ltc_2.value=O.state.rectAreaLTC2,St.pointLights.value=O.state.point,St.pointLightShadows.value=O.state.pointShadow,St.hemisphereLights.value=O.state.hemi,St.sunShadowMatrix.value=O.state.sunShadowMatrix,St.sunShadowCascade.value=O.state.sunShadowCascade,St.directionalShadowMatrix.value=O.state.directionalShadowMatrix,St.spotLightMatrix.value=O.state.spotLightMatrix,St.spotLightMap.value=O.state.spotLightMap,St.pointShadowMatrix.value=O.state.pointShadowMatrix),D.numLightProbeGrids=Ql(M.state.lightProbeGridArray),D.currentProgram=Wt,D.uniformsList=null,Wt}function yu(v,I,G,D,O){let ot=Rt.get(v),yt=ot.currentProgram.id+","+D+","+O,lt=ot.programVariants.get(yt);return lt===void 0?(lt=vs(v,I,G),ot.programVariants.set(yt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=D,ot.toneMapping=O),lt}function Kl(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=ls.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function tc(v,I){let G=Rt.get(v);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function Mu(v,I,G,D,O){I.isScene!==!0&&(I=Oe),Nt.resetTextureUnits();let ot=I.fog,yt=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?I.environment:null,lt=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:qt.workingColorSpace,mt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,Tt=T.get(D.envMap||yt,mt),Pt=D.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Wt=!!G.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),St=!!G.morphAttributes.position,Vt=!!G.morphAttributes.normal,ue=!!G.morphAttributes.color,ee=Rn;D.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ee=R.toneMapping);let te=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Re=te!==void 0?te.length:0,Mt=Rt.get(D),Ne=M.state.lights;if(he===!0&&(je===!0||v!==Q)){let ne=v===Q&&D.id===W;Z.setState(D,v,ne)}let Jt=!1,di=!1;D.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==Ne.state.version||O.isBatchedMesh&&Mt.batching===!1||!O.isBatchedMesh&&Mt.batching===!0||O.isBatchedMesh&&Mt.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Mt.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Mt.instancing===!1||!O.isInstancedMesh&&Mt.instancing===!0||O.isSkinnedMesh&&Mt.skinning===!1||!O.isSkinnedMesh&&Mt.skinning===!0||O.isInstancedMesh&&Mt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Mt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Mt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Mt.instancingMorph===!1&&O.morphTexture!==null||Mt.envMap!==Tt||D.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Z.numPlanes||Mt.numIntersection!==Z.numIntersection)||Mt.vertexAlphas!==Pt||Mt.vertexTangents!==Wt||Mt.morphTargets!==St||Mt.morphNormals!==Vt||Mt.morphColors!==ue||Mt.morphTargetsCount!==Re||Mt.numLightProbeGrids!==Ql(M.state.lightProbeGridArray)?Jt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==ee)&&(di=!0):(Jt=!0,Mt.__version=D.version);let Ce=Mt.currentProgram;(Jt===!0||di===!0)&&(Ce=di===!0?yu(D,I,O,lt,ee):vs(D,I,O),H&&D.isNodeMaterial&&H.onUpdateProgram(D,Ce,Mt));let xr=!1,Jn=!1,fi=!1,Xt=Ce.getUniforms(),ye=Mt.uniforms;if(rt.useProgram(Ce.program)&&(xr=!0,Jn=!0,fi=!0),D.id!==W&&(W=D.id,Jn=!0),xr||Q!==v){rt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Xt.setValue(P,"projectionMatrix",v.projectionMatrix),Xt.setValue(P,"viewMatrix",v.matrixWorldInverse);let ge=Xt.map.cameraPosition;ge!==void 0&&ge.setValue(P,rn.setFromMatrixPosition(v.matrixWorld)),le.logarithmicDepthBuffer&&Xt.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&Xt.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Jn=!0,fi=!0)}if(Mt.needsLights&&(Ne.state.sunShadowMap.length>0&&Xt.setValue(P,"sunShadowMap",Ne.state.sunShadowMap,Nt),Ne.state.directionalShadowMap.length>0&&Xt.setValue(P,"directionalShadowMap",Ne.state.directionalShadowMap,Nt),Ne.state.spotShadowMap.length>0&&Xt.setValue(P,"spotShadowMap",Ne.state.spotShadowMap,Nt),Ne.state.pointShadowMap.length>0&&Xt.setValue(P,"pointShadowMap",Ne.state.pointShadowMap,Nt)),O.isSkinnedMesh){Xt.setOptional(P,O,"bindMatrix"),Xt.setOptional(P,O,"bindMatrixInverse");let ne=O.skeleton;ne&&(ne.boneTexture===null&&ne.computeBoneTexture(),Xt.setValue(P,"boneTexture",ne.boneTexture,Nt))}O.isBatchedMesh&&(Xt.setOptional(P,O,"batchingTexture"),Xt.setValue(P,"batchingTexture",O._matricesTexture,Nt),Xt.setOptional(P,O,"batchingIdTexture"),Xt.setValue(P,"batchingIdTexture",O._indirectTexture,Nt),Xt.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&Xt.setValue(P,"batchingColorTexture",O._colorsTexture,Nt));let on=G.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&w.update(O,G,Ce),(Jn||Mt.receiveShadow!==O.receiveShadow)&&(Mt.receiveShadow=O.receiveShadow,Xt.setValue(P,"receiveShadow",O.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&I.environment!==null&&(ye.envMapIntensity.value=I.environmentIntensity),ye.dfgLUT!==void 0&&(ye.dfgLUT.value=u0()),Jn){if(Xt.setValue(P,"toneMappingExposure",R.toneMappingExposure),Mt.needsLights&&Su(ye,fi),ot&&D.fog===!0&&it.refreshFogUniforms(ye,ot),it.refreshMaterialUniforms(ye,D,pt,Et,M.state.transmissionRenderTarget[v.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let ne=E,ge=0;for(let gn of M.state.lightProbeGridArray)gn.texture!==null&&(ne.textures[ge]=gn.texture,ne.min[ge]=gn.boundingBox.min,ne.max[ge]=gn.boundingBox.max,ne.resolution[ge]=gn.resolution,ne.intensity[ge]=gn.intensity,ge++);for(let gn in ne)ne[gn].length=ge;ye.probesSH.value=ne.textures,ye.probesMin.value=ne.min,ye.probesMax.value=ne.max,ye.probesResolution.value=ne.resolution,ye.probesIntensity.value=ne.intensity}ls.upload(P,Kl(Mt),ye,Nt)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(ls.upload(P,Kl(Mt),ye,Nt),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&Xt.setValue(P,"center",O.center),Xt.setValue(P,"modelViewMatrix",O.modelViewMatrix),Xt.setValue(P,"normalMatrix",O.normalMatrix),Xt.setValue(P,"modelMatrix",O.matrixWorld),D.uniformsGroups!==void 0){let ne=D.uniformsGroups;for(let ge=0,gn=ne.length;ge<gn;ge++){let nc=ne[ge];ht.update(nc,Ce),ht.bind(nc,Ce)}}return Ce}function Su(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function bu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(v,I,G){let D=Rt.get(v);D.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),Rt.get(v.texture).__webglTexture=I,Rt.get(v.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:G,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let G=Rt.get(v);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,G=0){$=v,j=I,V=G;let D=null,O=!1,ot=!1;if(v){let lt=Rt.get(v);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(P.FRAMEBUFFER,lt.__webglFramebuffer),gt.copy(v.viewport),_t.copy(v.scissor),Gt=v.scissorTest,rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Gt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Nt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Nt.rebindTextures(v,Rt.get(v.texture).__webglTexture,Rt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Pt=v.depthTexture;if(lt.__boundDepthTexture!==Pt){if(Pt!==null&&Rt.has(Pt)&&(v.width!==Pt.image.width||v.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(v)}}let mt=v.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);let Tt=Rt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Tt[I])?D=Tt[I][G]:D=Tt[I],O=!0):v.samples>0&&Nt.useMultisampledRTT(v)===!1?D=Rt.get(v).__webglMultisampledFramebuffer:Array.isArray(Tt)?D=Tt[G]:D=Tt,gt.copy(v.viewport),_t.copy(v.scissor),Gt=v.scissorTest}else gt.copy(wt).multiplyScalar(pt).round(),_t.copy(Qt).multiplyScalar(pt).round(),Gt=re;if(G!==0&&(D=L),rt.bindFramebuffer(P.FRAMEBUFFER,D)&&rt.drawBuffers(v,D),rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Gt),O){let lt=Rt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,lt.__webglTexture,G)}else if(ot){let lt=I;for(let mt=0;mt<v.textures.length;mt++){let Tt=Rt.get(v.textures[mt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+mt,Tt.__webglTexture,G,lt)}}else if(v!==null&&G!==0){let lt=Rt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,lt.__webglTexture,G)}W=-1};function ec(v){let I=Rt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=le.textureFormatReadable(v.format),I.__typeReadable=le.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,G,D,O,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Rt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt){let Tt=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,mt);try{let Pt=v.textures[lt],Wt=Pt.format,St=Pt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let Vt=ec(Pt);if(Vt.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-D&&G>=0&&G<=v.height-O&&P.readPixels(I,G,D,O,nt.convert(Wt),nt.convert(St),ot)}finally{rt.bindFramebuffer(P.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(v,I,G,D,O,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Rt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt)if(I>=0&&I<=v.width-D&&G>=0&&G<=v.height-O){let Tt=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,mt);let Pt=v.textures[lt],Wt=Pt.format,St=Pt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let Vt=ec(Pt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ue),P.bufferData(P.PIXEL_PACK_BUFFER,ot.byteLength,P.STREAM_READ),P.readPixels(I,G,D,O,nt.convert(Wt),nt.convert(St),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(P.READ_FRAMEBUFFER,Tt);let ee=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gh(P,ee,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ue),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ot),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ue),P.deleteSync(ee),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,G=0){let D=Math.pow(2,-G),O=Math.floor(v.image.width*D),ot=Math.floor(v.image.height*D),yt=I!==null?I.x:0,lt=I!==null?I.y:0;Nt.setTexture2D(v,0),rt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,yt,lt,O,ot),rt.unbindTexture()},this.copyTextureToTexture=function(v,I,G=null,D=null,O=0,ot=0){let yt,lt,mt,Tt,Pt,Wt,St,Vt,ue,ee=v.isCompressedTexture?v.mipmaps[ot]:v.image;if(G!==null)yt=G.max.x-G.min.x,lt=G.max.y-G.min.y,mt=G.isBox3?G.max.z-G.min.z:1,Tt=G.min.x,Pt=G.min.y,Wt=G.isBox3?G.min.z:0;else{let Xt=Math.pow(2,-O);yt=Math.floor(v.width*Xt),lt=Math.floor(v.height*Xt),v.isDataArrayTexture?mt=ee.depth:v.isData3DTexture?mt=Math.floor(ee.depth*Xt):mt=1,Tt=0,Pt=0,Wt=0}D!==null?(St=D.x,Vt=D.y,ue=D.z):(St=0,Vt=0,ue=0);let te=nt.convert(I.format),Re=nt.convert(I.type),Mt;I.isData3DTexture?(Nt.setTexture3D(I,0),Mt=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Nt.setTexture2DArray(I,0),Mt=P.TEXTURE_2D_ARRAY):(Nt.setTexture2D(I,0),Mt=P.TEXTURE_2D),rt.activeTexture(P.TEXTURE0),rt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),rt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),rt.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let Ne=rt.getParameter(P.UNPACK_ROW_LENGTH),Jt=rt.getParameter(P.UNPACK_IMAGE_HEIGHT),di=rt.getParameter(P.UNPACK_SKIP_PIXELS),Ce=rt.getParameter(P.UNPACK_SKIP_ROWS),xr=rt.getParameter(P.UNPACK_SKIP_IMAGES);rt.pixelStorei(P.UNPACK_ROW_LENGTH,ee.width),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ee.height),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,Tt),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Pt),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,Wt);let Jn=v.isDataArrayTexture||v.isData3DTexture,fi=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let Xt=Rt.get(v),ye=Rt.get(I),on=Rt.get(Xt.__renderTarget),ne=Rt.get(ye.__renderTarget);rt.bindFramebuffer(P.READ_FRAMEBUFFER,on.__webglFramebuffer),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let ge=0;ge<mt;ge++)Jn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(v).__webglTexture,O,Wt+ge),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(I).__webglTexture,ot,ue+ge)),P.blitFramebuffer(Tt,Pt,Tt+yt,Pt+lt,St,Vt,St+yt,Vt+lt,P.DEPTH_BUFFER_BIT,P.NEAREST);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||v.isRenderTargetTexture||Rt.has(v)){let Xt=Rt.get(v),ye=Rt.get(I);rt.bindFramebuffer(P.READ_FRAMEBUFFER,z),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,k);for(let on=0;on<mt;on++)Jn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Xt.__webglTexture,O,Wt+on):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Xt.__webglTexture,O),fi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.__webglTexture,ot,ue+on):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ye.__webglTexture,ot),O!==0?P.blitFramebuffer(Tt,Pt,Tt+yt,Pt+lt,St,Vt,St+yt,Vt+lt,P.COLOR_BUFFER_BIT,P.NEAREST):fi?P.copyTexSubImage3D(Mt,ot,St,Vt,ue+on,Tt,Pt,yt,lt):P.copyTexSubImage2D(Mt,ot,St,Vt,Tt,Pt,yt,lt);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else fi?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(Mt,ot,St,Vt,ue,yt,lt,mt,te,Re,ee.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(Mt,ot,St,Vt,ue,ee.width,ee.height,mt,te,ee.data):P.texSubImage3D(Mt,ot,St,Vt,ue,yt,lt,mt,te,Re,ee):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ot,St,Vt,yt,lt,te,Re,ee.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ot,St,Vt,ee.width,ee.height,te,ee.data):P.texSubImage2D(P.TEXTURE_2D,ot,St,Vt,yt,lt,te,Re,ee);rt.pixelStorei(P.UNPACK_ROW_LENGTH,Ne),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Jt),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,di),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Ce),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,xr),ot===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(v){Rt.get(v).__webglFramebuffer===void 0&&Nt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Nt.setTextureCube(v,0):v.isData3DTexture?Nt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Nt.setTexture2DArray(v,0):Nt.setTexture2D(v,0),rt.unbindTexture()},this.resetState=function(){j=0,V=0,$=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var iu="data:image/webp;base64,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";var su="data:image/jpeg;base64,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";var p0=new Zs,m0=Array.from({length:9},(i,t)=>t===2||t===6?"fff6df":t%2?"149951":"d71932"),ql=i=>new Bt("#"+m0[Math.max(0,Math.min(8,i))]).convertLinearToSRGB(),Ln={value:new jt},mo={value:new Float32Array(17)},ru=`
 uniform float fronts[17];
 float contact(float z){
   float t=clamp((z+1.14)*16./2.28,0.,16.);
   int i=min(15,int(t));
   return mix(fronts[i],fronts[i+1],t-float(i));
 }
`,go={value:new B(-3,1,0)};function au(i){return[iu,su].map(t=>p0.load(t,e=>{e.anisotropy=4,i()}))}function ou(i,t,e,n){let s=new An(4.4,n,2.28,80,8,42),r=s.attributes.position,a=s.attributes.normal,o=r.clone();s.setAttribute("faceAxis",a.clone());let l=t?.061:.096,c=new B,h=c.clone(),f=c.clone(),u=new B(2.2,n/2,1.14),m=new B(2.2-l,n/2,1.14-l),_=m.clone().negate();function b(E,A,M){return(t?.012:.006)*Math.min(1,M)*(Math.sin(1.8*E+A+M*.54)+.22*Math.cos(4*A-3*E+M*.7))}for(let E=0;E<r.count;E++){c.fromBufferAttribute(r,E);let{x:A,y:M,z:d}=c,y=M/n+.5,U=e+y;o.setXYZ(E,A,y,d),h.copy(c).clamp(_,m),f.subVectors(c,h),f.y=0,f.length()>l&&(f.normalize(),c.copy(h).addScaledVector(f,l)),Math.abs(a.getY(E))<.5&&a.setXYZ(E,f.x,0,f.z),c.y+=(y-.5)*.011+b(A,d,U),r.setXYZ(E,c.x,c.y,c.z)}s.setAttribute("rest",o);let g=new Ge(new Float32Array(r.array.length),3),p=a.clone(),S=t?.025:.043;for(let E=0;E<r.count;E++){c.fromBufferAttribute(r,E),h.copy(c).clamp(_,m),f.subVectors(c,h),f.y=0;let A=f.length(),M=(o.getY(E)-1)*n+S,d=A-l+S;if(d<=0||M<=0)continue;let y=Math.hypot(d,M),U=d*(1-S/y);f.normalize(),g.setXYZ(E,-U*f.x,-M*(1-S/y),-U*f.z),p.setXYZ(E,f.x*d/y,M/y,f.z*d/y)}for(let E=0;E<r.count;E++){let A=o.getX(E),M=o.getZ(E),d=e+o.getY(E),y=d/(t?15:9),U=A/2.2,R=M/1.14,N=t?-.032:.043,H=y*(t?.019:.028),L=N*R+(.025-H)*U+.017*Math.sin(2.2*M+U+y*2),z=.029*U-.019*U*R+.016*Math.cos(2.45*A-R+y)-H*R,k=.005*Math.sin(d*1.81+A*.85-M),j=y*(.025*U-.016*R+.011*Math.sin(1.3*A+M));r.setXYZ(E,r.getX(E)+L+k,r.getY(E)+j,r.getZ(E)+z+k*R)}s.setAttribute("lipNormal",p),s.setAttribute("bevel",g);let C=new en({uniforms:{backdrop:{value:null},pic:{value:i},tone:{value:ql(e)},above:{value:ql(e+1)},below:{value:ql(e-1)},layer:{value:e},fold:go,fronts:mo,body:Ln},defines:t?{BAKED:1}:{},vertexShader:`
 ${ru}
 uniform vec4 body; attribute vec3 bevel,lipNormal; attribute vec3 faceAxis; attribute vec3 rest; uniform vec3 fold; uniform float layer;
 varying vec3 st,N,P,face;
 void main(){
 face=abs(faceAxis);st=rest;N=normal;
 vec3 local=position;
 float gap=contact(rest.z)-fold.y*rest.x;
 if(abs(layer-fold.z+1.)<.1){
   float openEdge=smoothstep(.0,.22,gap);
   local+=bevel*openEdge;
   N=mix(N,lipNormal,openEdge);
 }
 #ifndef BAKED
 if(abs(layer-fold.z+1.)<.1){
   float pull=smoothstep(0.,.19,gap)*(1.-smoothstep(.19,.55,gap));
   local.y+=.054*pull*rest.y;
   N.x+=fold.y*.16*pull*rest.y;
 }
 #endif
 P=(modelMatrix*vec4(local,1.)).xyz;
 // A shared height-dependent displacement pins the base to the plate.
 float altitude=clamp((layer+rest.y)/(fold.z+1.),0.,1.);
 float influence=altitude*(.62+.38*altitude);
 float twist=body.w*influence;
 P.xz+=body.xz*influence+vec2(rest.z,-rest.x)*twist;
 P.y+=influence*(body.y-.29*body.x*rest.x-.34*body.z*rest.z);
 N.y-=altitude*dot(N.xz,body.xz)*.55;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,fragmentShader:`
 ${ru}
 uniform sampler2D pic,backdrop;
 vec3 transmitted(vec2 uv){
   vec4 sampleColor=texture2D(backdrop,uv);
   return sampleColor.rgb+(1.-sampleColor.a)*vec3(1.,.91,.88);
 }
 uniform vec3 tone,above,below,fold;
 uniform float layer;
 varying vec3 st,N,P,face;
 float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){
 vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
 }
 void main(){
 vec3 n=normalize(mix(normalize(N),normalize(cross(dFdx(P),dFdy(P))),.12));
 vec2 uv=st.xz/vec2(4.4,2.28)+.5;
 float y=st.y;
 float side=face.x;
 float u=mix(uv.x,1.-uv.y,side);
 float cap=face.y;
 vec2 coord=mix(vec2(u*4.4,(layer+y)*.18),st.xz,cap);
 float grain=hash(coord*389.)-.5;
 float mottling=noise(coord*5.)-.5;
 float pits=noise(coord*88.);
 vec3 col;
 #ifdef BAKED
 vec2 a=mix(vec2(289,257),vec2(1018,459),uv.x);
 vec2 b=mix(vec2(140,322),vec2(853,526),uv.x);
 vec2 px=mix(a,b,uv.y);
 vec3 crust=texture2D(pic,vec2(px.x,1200.-px.y)/1200.).rgb;
 float sx=mod(layer,2.)<1.?u:1.-u;
 float sy=1.-y;
 float row=mod(layer,4.);
 float left=400.+row*45.+sy*41.;
 float right=639.+row*46.+sy*42.;
 vec3 crumb=texture2D(pic,vec2(145.+sx*694.,1200.-mix(left,right,sx))/1200.).rgb;
 float toast=smoothstep(.71,.96,y+.12*mottling+.08*grain);
 col=mix(crumb*vec3(1.09,1.07,1.06),vec3(.53,.225,.069),toast*(.46+.22*mottling));
 col=mix(col,mix(crust,vec3(.97,.75,.45),.19*(1.-y)),cap);
 col+=.03*grain+.04*mottling-.07*smoothstep(.79,1.,pits);
 #else
 vec2 a=mix(vec2(188,215),vec2(432,174),uv.x);
 vec2 b=mix(vec2(202,263),vec2(465,220),uv.x);
 vec2 px=mix(a,b,uv.y);
 vec2 sampleUV=vec2(px.x,510.-px.y)/vec2(765,510);
 vec3 glaze=mix(textureLod(pic,sampleUV,2.35).rgb,texture2D(pic,sampleUV).rgb,.16);
 float shine=max(0.,glaze.g-.11);
 // Sample the cut face separately from the glazed skin.
 float depth=clamp((8.-layer-y)/8.,0.,1.);
 vec2 cut=mix(mix(vec2(373,358),vec2(637,318),u),
              mix(vec2(377,473),vec2(636,435),u),depth);
 vec3 flesh=texture2D(pic,vec2(cut.x,510.-cut.y)/vec2(765,510)).rgb;
 float exposed=step(fold.z-.5,layer);
 float thin=smoothstep(.0,.85,y)*exposed;
 col=mix(tone,below,.42*(1.-smoothstep(0.,.34,y)));
 col=mix(col,above,.42*smoothstep(.66,1.,y)*step(layer+.5,fold.z));
 float scatter=.49*(1.-smoothstep(7.4,8.,layer))*(1.-.6*thin);
 col*=1.+scatter*(dot(flesh,vec3(.299,.587,.114))-.63);
 col*=.93+.12*smoothstep(.0,.38,u)+.09*smoothstep(.76,1.,u);
 // The inner gel has a satin finish. Only the original skin carries the full gloss.
 float skin=step(7.9,layer)*y;
 vec3 wet=mix(tone*.92+below*.067,glaze,skin*.39);
 wet+=shine*.08*(1.-skin);
 col=mix(col,wet,cap);
 col+=.006*grain+.014*mottling+.006*(pits-.5);
 vec3 eye=normalize(cameraPosition-P);
 vec3 micro=normalize(n+vec3(noise(coord*18.)-.5,0.,noise(coord*27.)-.5)*.023);
 vec3 ray=reflect(-eye,micro);
 float fresnel=pow(1.-clamp(dot(eye,n),0.,1.),3.);
 float panel=smoothstep(.79,.995,dot(ray,normalize(vec3(-.59,.55,-.8))));
 float strip=cap*smoothstep(.96,.999,dot(ray,normalize(vec3(-.34,.64,.72))));
 col+=panel*(.068+.22*fresnel)+strip*.23+.055*fresnel*cap;
 // Light scatters laterally at the cut edges and across neighbouring layers.
 float edge=exp(-max(0.,min(2.2-abs(st.x),1.14-abs(st.z)))*7.);
 float lift=smoothstep(.01,.67,P.y-(layer+y)*.225);
 float facing=clamp(dot(eye,n),0.,1.);
 float backLight=max(0.,dot(-n,normalize(vec3(-.55,.68,-.62))));
 vec3 tint=pow(tone,vec3(.65));
 col+=tint*(.085*edge*cap+.16*backLight*lift+.05*exposed*(1.-cap));
 col=mix(col,below*.84+tone*.16,cap*(1.-lift)*.105*(1.-skin*.6));
 #endif
 
 float height=clamp(P.y/2.,0.,1.);
 float light=.73+.18*n.y+.09*n.z-.105*n.x+.15*height;
 light+=.04*(1.-uv.x)+.065*sin(uv.x*4.2+height*2.);
 float dist=fold.y*st.x-contact(st.z);
 if(abs(layer-fold.z+1.)<.1)light*=1.-.56*exp(-abs(dist)*1.8)*cap;
 if(abs(layer-fold.z)<.1){
  light*=1.-.47*exp(-abs(dist)*1.5);
  light*=1.-.26*smoothstep(-2.4,-.3,fold.x)*smoothstep(0.,.38,dist)*exp(-max(0.,dist)*.48);
 }
 col*=max(.38,light)*(1.-.39*exp(-max(0.,P.y)*7.));
 #ifndef BAKED
 if(exposed>.5){
   // Approximate absorption along the refracted path through a milky sheet.
   vec2 size=vec2(textureSize(backdrop,0));
   vec2 offset=(mat3(viewMatrix)*micro).xy*.009*size.y;
   vec2 center=(gl_FragCoord.xy-offset)/size;
   vec2 spread=(.005+.014*lift)*size.y/size;
   vec3 lightBehind=transmitted(center)*.2;
   for(int i=0;i<8;i++){
     float a=float(i)*2.39996;
     lightBehind+=.1*transmitted(center+vec2(cos(a),sin(a))*spread*sqrt(float(i+1)*.125));
   }
   float path=mix(1.8,1.,facing)*(1.-.28*edge);
   vec3 filterColor=exp(-path*(1.-tone)*(1.48-.53*lift));
   float amount=mix(.155,.59,lift)*(.22+.78*cap)*(1.-.55*fresnel);
   vec3 glow=lightBehind*filterColor;
   col=mix(col,glow,amount)+amount*.23*tint+lift*edge*cap*.085*tint;
 }
 #endif
 gl_FragColor=vec4(col,1.);
 }`});return new ce(s,C)}var _o=class extends Mi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new An;t.deleteAttribute("uv");let e=new Gn({side:Ae}),n=new Gn,s=new $s(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ce(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Bs(t,n,6),o=new Fe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ce(t,ds(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ce(t,ds(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ce(t,ds(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ce(t,ds(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new ce(t,ds(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let m=new ce(t,ds(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ds(i){return new qs({color:0,emissive:16777215,emissiveIntensity:i})}var nn=i=>document.querySelector(i),ve=nn("canvas"),qn=new uo({canvas:ve,alpha:!0,antialias:!0}),mn=new Mi,Ze=new Le(34,1,.1,80);mn.environment=new cs(qn).fromScene(new _o,.06).texture;mn.environmentIntensity=.38;Ze.position.set(5.3,7.8,12.6);Ze.lookAt(0,.59,0);var uu=new ns(16774637,1.05);uu.position.set(-5,8,2);mn.add(uu);var du=new ns(16775930,.09);du.position.set(-3,8,-12);mn.add(du);function fu(i,t){let e=new ce(i,t);return mn.add(e),e}function g0(i,t=512){let e=document.createElement("canvas");return e.width=e.height=t,i(e.getContext("2d"),t),new Hs(e)}function Mo(i,t,e,n,s,r,a,o=!1){let l=g0(h=>{h.filter="blur("+a+"px)",h.beginPath(),o?h.arc(256,256,169,0,7):h.roundRect(86,86,340,340,15),h.fill()}),c=fu(new Si(i*1.5,t*1.5),new ts({map:l,color:4787464,opacity:r,transparent:!0,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.set(n,e,s),c}Mo(8,8,-.36,.3,-.2,.26,24,!0);Mo(6.9,6.9,-.35,.15,0,.23,11,!0);var _0=[[0,-.29],[3,-.29],[3.5,-.15],[4.06,.16],[4.12,.25],[4.09,.3],[4.04,.32],[3.99,.31],[3.94,.29],[3.9,.27],[3.85,.25],[3.79,.22],[3.74,.2],[3.4,.065],[3.15,.003],[3,0],[0,0]],So=new Ws(_0.map(i=>new Lt(...i)),512),fs=So.attributes.position;for(let i=0;i<fs.count;i++){let t=fs.getX(i),e=fs.getZ(i),n=1+.012*Math.cos(24*Math.atan2(t,e))*Math.max(0,Math.hypot(t,e)-3);fs.setXYZ(i,t*n,fs.getY(i),e*n)}So.computeVertexNormals();var ci=new Gn({color:16775403,roughness:.35}),x0=new Gn({color:14386563}),v0=Mo(4.65,2.55,.009,.2,-.11,.35,30),lu=Mo(4.43,2.28,.009,0,0,.55,9),pu=[];for(let i=0;i<fs.count;i++)pu.push(...([6,10].includes(i%17)?x0:ci).color.toArray());So.setAttribute("color",new be(pu,3));ci.color.set(16777215);ci.vertexColors=!0;ci.onBeforeCompile=i=>{i.uniforms.cakeHeight={value:1},ci.userData.height=i.uniforms.cakeHeight,i.vertexShader=`varying vec3 dish;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 dish=position;`),i.fragmentShader=`varying vec3 dish; uniform float cakeHeight;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
 vec2 offset=abs(dish.xz-vec2(.46,.18)*cakeHeight)-vec2(2.18,1.12);
 float d=length(max(offset,0.))+min(max(offset.x,offset.y),0.);
 float shade=(1.-smoothstep(-.55,.8,d))*cakeHeight;
 outgoingLight*=1.-shade*vec3(.49,.54,.56);
 outgoingLight*=.79+.19*smoothstep(-3.8,2.8,-dish.x-dish.z*.6);
 #include <opaque_fragment>`)};fu(So,ci);var y0=au(()=>hi=!0),Je=[],$t=!1,li,sn=null,Zt=0,Xe=0,mr=!1,Ci,hi=!0,cu=4.4,vo=2.28,gr=new jt(0,0,0,0),Ri=new jt,ms=!1;function M0(i){let t=($t?.42:1)*Math.min(1,Je.length*li/1.8),e=t*Math.min(1,Zt*6)*ur.smoothstep(.89-Zt,0,.33),n=sn?Math.max(0,1-Zt*12):0;Ri.set(Zn*.19*e,.085*e-.085*n*t,-.078*_s*e,Zn*_s*.053*e);let s=$t?280:165,r=$t?27:16.5;for(let a=0;a<4;a++){let o=Ln.value.getComponent(a),l=gr.getComponent(a),c=l+i*(s*(Ri.getComponent(a)-o)-r*l);gr.setComponent(a,c),Ln.value.setComponent(a,o+c*i)}ms=gr.lengthSq()>1e-5,ms||(ms=Math.abs(Ri.x-Ln.value.x)+Math.abs(Ri.y-Ln.value.y)+Math.abs(Ri.z-Ln.value.z)+Math.abs(Ri.w-Ln.value.w)>5e-4,ms||(Ln.value.copy(Ri),gr.set(0,0,0,0)))}function xs(i){Ln.value.set(0,0,0,0),gr.set(0,0,0,0),ms=!1,$t=i,sn=null,Zt=Xe=0;for(let t of Je)mn.remove(t),t.geometry.dispose(),t.material.dispose();Je=[],li=$t?.131:.225;for(let t=0;t<($t?15:9);t++){let e=ou(y0[+$t],$t,t,li);mn.add(e),e.position.y=li*(t+.5),Je.push(e)}nn("#a").setAttribute("aria-pressed",!$t),nn("#b").setAttribute("aria-pressed",$t),gu()}var oi,we,Xn=Array.from({length:17},(i,t)=>({z:vo*(t/16-.5)})),_s=1.14,xo=!1,yo=!1;function mu(){yo=!1,mo.value.fill(-cu/2-.02);for(let i of Xn)Object.assign(i,{x:-cu/2-.02,v:0,sag:0,vy:0})}function S0(i){if(!Zt){mu();return}yo=!1;let t=$t?1350:850;for(let[e,n]of Xn.entries()){let s=Math.abs(n.z-_s),r=($t?.29:.55)*s*Math.min(1,Zt*7,(1-Zt)*4),a=-2.22+5.35*Zt-r,o=(Xn[e-1]||n).x+(Xn[e+1]||n).x-2*n.x,l=(a-n.x)*t+o*1900;n.v+=(l-($t?68:49)*n.v)*i;let h=Math.min(1,Math.max(0,n.x+2.2)*.65)*($t?18:44)*(1-Math.exp(-s*s*1.6)),f=(Xn[e-1]||n).sag+(Xn[e+1]||n).sag-2*n.sag;n.vy+=(h+470*f-($t?190:112)*n.sag-14.2*n.vy)*i,(Math.abs(l)>.12||Math.abs(n.v)>.002||Math.abs(n.vy)>.002)&&(yo=!0)}Xn.forEach((e,n)=>{e.x+=i*e.v,e.sag+=i*e.vy,mo.value[n]=e.x})}var Ii=0,ps=0,hu=0;function gu(){if(Ii=ps=0,mu(),we=Je.at(-1),hi=!0,go.value.set(-20,1,Je.length-1),nn("em").textContent=we?"Drag to peel":"Another slice?",!we)return;let i=we.geometry;oi=i.attributes.position.array.slice();for(let t=0;t<oi.length;t++)oi[t]+=i.attributes.bevel.array[t];i.attributes.normal.copy(i.attributes.lipNormal),we.frustumCulled=!1}var Zn=1;function b0(){let i=we.geometry,t=i.attributes.position,e=i.attributes.normal;i.userData.norm||(i.userData.norm=e.array.slice());let n=i.userData.norm,s=$t?.21:.34,r=-2.48+Zt*5.9;go.value.set(Zt?r:-20,Zn,Je.length-1);for(let a=0;a<oi.length;a+=3){let o=oi[a],l=oi[a+1],c=oi[a+2],h=ur.clamp((c/vo+.5)*16,0,16),f=Math.min(15,Math.floor(h)),u=Xn[f],m=Xn[f+1],_=h-f,b=u.x+(m.x-u.x)*_-o*Zn;if(b<=0){for(let W=a;W<a+3;W++)t.array[W]=oi[W],e.array[W]=n[W];continue}let g=$t?2.59:2.19+.14*c+.06*Math.sin(5*Zt+c),p=Math.min(b/s,g),S=Math.max(0,b-s*p),C=$t?1:1+(.07+.12*Math.exp(-2*(c-_s)**2))*Math.sin(Math.PI*Zt),E=($t?.19:.66+.055*c)+Math.tanh((Ii-Zt)*5)*($t?.045:.18),A=Math.min(S*C,(3.48-p)/E),M=p+A*E,d=Math.cos(M),y=Math.sin(M),U=S*C-A,R=b-s*Math.sin(p)-(y-Math.sin(p))/E-U*d+l*y,N=s*(1-Math.cos(p))+(Math.cos(p)-d)/E+U*y+l*d,H=$t?0:.055*Math.sin(1.65*c+5*Zt)*Math.min(1,S*S),L=1-Math.exp(-S*S),z=(u.sag+(m.sag-u.sag)*_)*L,k=(_s-c)*L*($t?.03:.095);t.setXYZ(a/3,o+R*Zn,N+H-z,c+k);let j=n[a]*Zn,V=n[a+1],$=j*(d-1)+V*y;e.setXYZ(a/3,n[a]+$*Zn,V*d-j*y,n[a+2])}t.needsUpdate=e.needsUpdate=!0}var gs;function _u(){let i=ve.clientWidth/ve.clientHeight,t=Math.max(9.25,(i<.75?7.35:8.55)/i);Ze.aspect=i,Ze.fov=2*Math.atan(t/30.9)*180/Math.PI,Ze.updateProjectionMatrix(),Ze.updateMatrixWorld(),qn.setPixelRatio(Math.min(2,devicePixelRatio)),qn.setSize(ve.clientWidth,ve.clientHeight,!1),gs?.dispose(),gs=new zs(ve.width,ve.height),gs.magFilter=gs.minFilter=Te,hi=!0}function T0(i,t,e){let n=new B(i,t,e).project(Ze);return[(1+n.x)*ve.clientWidth/2,(1-n.y)*ve.clientHeight/2]}function E0(){if(mr||!Ci)return;let i=Ci.createOscillator(),t=Ci.createGain(),e=Ci.currentTime;i.frequency.setValueAtTime($t?320:480,e),i.frequency.exponentialRampToValueAtTime(960,e+.085),t.gain.setValueAtTime(.066,e),t.gain.exponentialRampToValueAtTime(1e-4,e+.14),i.connect(t).connect(Ci.destination),i.start(),i.stop(e+.15)}ve.onpointerdown=i=>{if(!we)return xs($t);if(Xe===1||sn)return;Ci??=new AudioContext,Ci.resume();let t=new Ks;t.setFromCamera(new Lt(2*i.clientX/ve.clientWidth-1,1-2*i.clientY/ve.clientHeight),Ze);let e=t.ray.intersectPlane(new He(new B(0,1,0),-Je.length*li),new B);Zn=e?.x>0?-1:1,_s=ur.clamp(e?.z??1.14,-vo/2,vo/2),xo=!1,hi=!0,sn=[i.clientX,i.clientY],ve.setPointerCapture(i.pointerId)};ve.onpointermove=i=>{if(!sn)return;let t=Math.hypot(i.clientX-sn[0],i.clientY-sn[1])/Math.min(ve.clientWidth*.62,ve.clientHeight*.49);t>($t?.065:.095)&&(xo=!0),t<.015&&(xo=!1),Xe=Math.min(.69,xo?t:t*.37)};ve.onpointercancel=()=>{hi=!0,sn=null,Xe=0};ve.onpointerup=()=>{sn&&(hi=!0,sn=null,Xe=Xe>.44?1:0)};ve.onkeydown=i=>{i.code==="Space"&&!i.repeat&&(i.preventDefault(),we?Xe=1:xs($t))};nn("#a").onclick=()=>xs(!1);nn("#b").onclick=()=>xs(!0);nn("#reset").onclick=()=>xs($t);nn("#sound").onclick=()=>{mr=!mr,nn("#waves").setAttribute("d",mr?"M16 10l5 5m0-5-5 5":"M16 9q3 3 0 6m3-9q6 6 0 12"),nn("#sound").ariaLabel=mr?"Enable sound":"Mute sound"};function xu(i=0){requestAnimationFrame(xu);let t=Math.min(.05,(i-hu)/1e3);if(hu=i,!hi&&Zt===Xe&&Ii===Zt&&!yo&&!ms)return;hi=!1,Zt+=(Xe-Zt)*(1-Math.exp(-t*(sn?25:Xe===0?13:9))),Math.abs(Xe-Zt)<.002&&(Zt=Xe);let e=$t?31:21,n=Math.ceil(t*120);for(let a=0;a<n;a++){M0(t/n),S0(t/n);let o=e*e*(Zt-Ii)-e*($t?1.82:1.2)*ps;ps+=o*t/n,Ii+=ps*t/n}(Zt===0||Math.abs(Ii-Zt)<5e-4&&Math.abs(ps)<.01)&&(Ii=Zt,ps=0),we&&(b0(),we.position.x=Zn*3*Math.pow(Math.max(0,(Zt-.78)/.22),2),Zt===1&&!sn&&(mn.remove(Je.pop()),we.geometry.dispose(),we.material.dispose(),E0(),Zt=Xe=0,gu())),v0.material.opacity=.12*(Je.length-Zt)*li/2,lu.visible=!!we,lu.material.opacity=.65*Math.min(1,Je.length-Zt),nn("section").style.opacity=Zt?0:1;let[s,r]=T0(-2.2,Je.length*li,1.14);if(Object.assign(nn("#arrow").style,{left:s+"px",top:r+"px",opacity:we&&!Zt?1:0}),ci.userData.height&&(ci.userData.height.value=(Je.length-Zt)*li/2),!we||$t){qn.render(mn,Ze);return}we.layers.set(1),qn.render(mn,Ze),qn.copyFramebufferToTexture(gs),we.material.uniforms.backdrop.value=gs,Ze.layers.set(1),qn.autoClear=!1,qn.render(mn,Ze),qn.autoClear=!0,Ze.layers.set(0)}window.onresize=_u;_u();xs(!1);xu();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
