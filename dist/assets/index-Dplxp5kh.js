(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Rl="180",of=0,lc=1,af=2,Nh=1,Fh=2,Kn=3,Si=0,en=1,jt=2,ti=0,Ms=1,Gi=2,cc=3,hc=4,lf=5,Fi=100,cf=101,hf=102,uf=103,ff=104,df=200,pf=201,mf=202,gf=203,wa=204,Aa=205,vf=206,xf=207,_f=208,Mf=209,yf=210,Sf=211,bf=212,Ef=213,Tf=214,Ra=0,Ca=1,Pa=2,Es=3,La=4,Da=5,Ia=6,Ua=7,zh=0,wf=1,Af=2,Mi=0,Oh=1,Bh=2,kh=3,Cl=4,Hh=5,Gh=6,Vh=7,Wh=300,Ts=301,ws=302,Na=303,Fa=304,Ao=306,As=1e3,ki=1001,za=1002,pn=1003,Rf=1004,Er=1005,zn=1006,Fo=1007,Hi=1008,Gn=1009,Xh=1010,qh=1011,cr=1012,Pl=1013,Wi=1014,On=1015,ni=1016,Ll=1017,Dl=1018,hr=1020,Yh=35902,$h=35899,Zh=1021,Kh=1022,Cn=1023,ur=1026,fr=1027,Il=1028,Ul=1029,Jh=1030,Nl=1031,Fl=1033,lo=33776,co=33777,ho=33778,uo=33779,Oa=35840,Ba=35841,ka=35842,Ha=35843,Ga=36196,Va=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,$a=37811,Za=37812,Ka=37813,Ja=37814,ja=37815,Qa=37816,el=37817,tl=37818,nl=37819,il=37820,sl=37821,rl=36492,ol=36494,al=36495,ll=36283,cl=36284,hl=36285,ul=36286,Cf=3200,Pf=3201,jh=0,Lf=1,vi="",rn="srgb",Rs="srgb-linear",go="linear",vt="srgb",Ji=7680,uc=519,Df=512,If=513,Uf=514,Qh=515,Nf=516,Ff=517,zf=518,Of=519,fl=35044,Bf=35048,fc="300 es",Bn=2e3,vo=2001;class Fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zo=Math.PI/180,dl=180/Math.PI;function ii(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function kf(n,e){return(n%e+e)%e}function Oo(n,e,t){return(1-t)*n+t*e}function Fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class ce{constructor(e=0,t=0){ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ri{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),A=Math.atan2(T,p*M);m=Math.sin(m*A)/T,a=Math.sin(a*A)/T}const x=a*M;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bo.copy(this).projectOnVector(e),this.sub(Bo)}reflect(e){return this.sub(Bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bo=new U,dc=new ri;class rt{constructor(e,t,i,s,r,o,a,l,c){rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],M=s[1],y=s[4],x=s[7],T=s[2],A=s[5],P=s[8];return r[0]=o*v+a*M+l*T,r[3]=o*m+a*y+l*A,r[6]=o*p+a*x+l*P,r[1]=c*v+h*M+u*T,r[4]=c*m+h*y+u*A,r[7]=c*p+h*x+u*P,r[2]=d*v+f*M+g*T,r[5]=d*m+f*y+g*A,r[8]=d*p+f*x+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ko.makeScale(e,t)),this}rotate(e){return this.premultiply(ko.makeRotation(-e)),this}translate(e,t){return this.premultiply(ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ko=new rt;function eu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hf(){const n=xo("canvas");return n.style.display="block",n}const pc={};function dr(n){n in pc||(pc[n]=!0,console.warn(n))}function Gf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const mc=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vf(){const n={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rs]:{primaries:e,whitePoint:i,transfer:go,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}const ft=Vf();function si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ji;class Wf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ji===void 0&&(ji=xo("canvas")),ji.width=e.width,ji.height=e.height;const s=ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ji}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=xo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(si(t[i]/255)*255):t[i]=si(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Xf=0;class zl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ho(s[o].image)):r.push(Ho(s[o]))}else r=Ho(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ho(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qf=0;const Go=new U;class $t extends Fs{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,i=ki,s=ki,r=zn,o=Hi,a=Cn,l=Gn,c=$t.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=ii(),this.name="",this.source=new zl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case As:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case As:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Wh;$t.DEFAULT_ANISOTROPY=1;class It{constructor(e=0,t=0,i=0,s=1){It.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(f+1)/2,T=(p+1)/2,A=(h+d)/4,P=(u+v)/4,C=(g+m)/4;return y>x&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=P/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=C/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=P/r,s=C/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yf extends Fs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new $t(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new zl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Yf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class tu extends $t{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $f extends $t{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $i{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(e.matrixWorld),this.union(Tr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),wr.subVectors(this.max,Hs),Qi.subVectors(e.a,Hs),es.subVectors(e.b,Hs),ts.subVectors(e.c,Hs),ci.subVectors(es,Qi),hi.subVectors(ts,es),Ti.subVectors(Qi,ts);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ti.z,Ti.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ti.z,0,-Ti.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ti.y,Ti.x,0];return!Vo(t,Qi,es,ts,wr)||(t=[1,0,0,0,1,0,0,0,1],!Vo(t,Qi,es,ts,wr))?!1:(Ar.crossVectors(ci,hi),t=[Ar.x,Ar.y,Ar.z],Vo(t,Qi,es,ts,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Xn=[new U,new U,new U,new U,new U,new U,new U,new U],bn=new U,Tr=new $i,Qi=new U,es=new U,ts=new U,ci=new U,hi=new U,Ti=new U,Hs=new U,wr=new U,Ar=new U,wi=new U;function Vo(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){wi.fromArray(n,r);const a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=e.dot(wi),c=t.dot(wi),h=i.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Zf=new $i,Gs=new U,Wo=new U;class zs{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Zf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);const t=Gs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Gs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(Wo)),this.expandByPoint(Gs.copy(e.center).sub(Wo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const qn=new U,Xo=new U,Rr=new U,ui=new U,qo=new U,Cr=new U,Yo=new U;class nu{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Xo.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(Xo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Rr),a=ui.dot(this.direction),l=-ui.dot(Rr),c=ui.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xo).addScaledVector(Rr,d),f}intersectSphere(e,t){qn.subVectors(e.center,this.origin);const i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,i,s,r){qo.subVectors(t,e),Cr.subVectors(i,e),Yo.crossVectors(qo,Cr);let o=this.direction.dot(Yo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,e);const l=a*this.direction.dot(Cr.crossVectors(ui,Cr));if(l<0)return null;const c=a*this.direction.dot(qo.cross(ui));if(c<0||l+c>o)return null;const h=-a*ui.dot(Yo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,g,v,m){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,v,m)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kf,e,Jf)}lookAt(e,t,i){const s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),fi.crossVectors(i,cn),fi.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),fi.crossVectors(i,cn)),fi.normalize(),Pr.crossVectors(cn,fi),s[0]=fi.x,s[4]=Pr.x,s[8]=cn.x,s[1]=fi.y,s[5]=Pr.y,s[9]=cn.y,s[2]=fi.z,s[6]=Pr.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],y=i[7],x=i[11],T=i[15],A=s[0],P=s[4],C=s[8],_=s[12],S=s[1],w=s[5],I=s[9],N=s[13],O=s[2],V=s[6],W=s[10],J=s[14],D=s[3],ne=s[7],ee=s[11],pe=s[15];return r[0]=o*A+a*S+l*O+c*D,r[4]=o*P+a*w+l*V+c*ne,r[8]=o*C+a*I+l*W+c*ee,r[12]=o*_+a*N+l*J+c*pe,r[1]=h*A+u*S+d*O+f*D,r[5]=h*P+u*w+d*V+f*ne,r[9]=h*C+u*I+d*W+f*ee,r[13]=h*_+u*N+d*J+f*pe,r[2]=g*A+v*S+m*O+p*D,r[6]=g*P+v*w+m*V+p*ne,r[10]=g*C+v*I+m*W+p*ee,r[14]=g*_+v*N+m*J+p*pe,r[3]=M*A+y*S+x*O+T*D,r[7]=M*P+y*w+x*V+T*ne,r[11]=M*C+y*I+x*W+T*ee,r[15]=M*_+y*N+x*J+T*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+v*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,y=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,x=h*v*c-g*u*c+g*a*f-o*v*f-h*a*p+o*u*p,T=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,A=t*M+i*y+s*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return e[0]=M*P,e[1]=(v*d*r-u*m*r-v*s*f+i*m*f+u*s*p-i*d*p)*P,e[2]=(a*m*r-v*l*r+v*s*c-i*m*c-a*s*p+i*l*p)*P,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*P,e[4]=y*P,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*P,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*P,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*P,e[8]=x*P,e[9]=(g*u*r-h*v*r-g*i*f+t*v*f+h*i*p-t*u*p)*P,e[10]=(o*v*r-g*a*r+g*i*c-t*v*c-o*i*p+t*a*p)*P,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*P,e[12]=T*P,e[13]=(h*v*s-g*u*s+g*i*d-t*v*d-h*i*m+t*u*m)*P,e[14]=(g*a*s-o*v*s-g*i*l+t*v*l+o*i*m-t*a*m)*P,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*P,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,M=l*c,y=l*h,x=l*u,T=i.x,A=i.y,P=i.z;return s[0]=(1-(v+p))*T,s[1]=(f+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(d+p))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+y)*P,s[9]=(m-M)*P,s[10]=(1-(d+v))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=ns.set(s[0],s[1],s[2]).length();const o=ns.set(s[4],s[5],s[6]).length(),a=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],En.copy(this);const c=1/r,h=1/o,u=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,t.setFromRotationMatrix(En),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Bn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Bn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===vo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Bn,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Bn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===vo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ns=new U,En=new pt,Kf=new U(0,0,0),Jf=new U(1,1,1),fi=new U,Pr=new U,cn=new U,vc=new pt,xc=new ri;class on{constructor(e=0,t=0,i=0,s=on.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xc.setFromEuler(this),this.setFromQuaternion(xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class iu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jf=0;const _c=new U,is=new ri,Yn=new pt,Lr=new U,Vs=new U,Qf=new U,ed=new ri,Mc=new U(1,0,0),yc=new U(0,1,0),Sc=new U(0,0,1),bc={type:"added"},td={type:"removed"},ss={type:"childadded",child:null},$o={type:"childremoved",child:null};class Ot extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new U,t=new on,i=new ri,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new rt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new iu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Mc,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(Sc,e)}translateOnAxis(e,t){return _c.copy(e).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mc,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(Sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Lr.copy(e):Lr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Vs,Lr,this.up):Yn.lookAt(Lr,Vs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Yn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bc),ss.child=e,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(td),$o.child=e,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bc),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,Qf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ot.DEFAULT_UP=new U(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new U,$n=new U,Zo=new U,Zn=new U,rs=new U,os=new U,Ec=new U,Ko=new U,Jo=new U,jo=new U,Qo=new It,ea=new It,ta=new It;class Sn{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Tn.subVectors(e,t),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Tn.subVectors(s,t),$n.subVectors(i,t),Zo.subVectors(e,t);const o=Tn.dot(Tn),a=Tn.dot($n),l=Tn.dot(Zo),c=$n.dot($n),h=$n.dot(Zo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(o,Zn.y),l.addScaledVector(a,Zn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Qo.setScalar(0),ea.setScalar(0),ta.setScalar(0),Qo.fromBufferAttribute(e,t),ea.fromBufferAttribute(e,i),ta.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Qo,r.x),o.addScaledVector(ea,r.y),o.addScaledVector(ta,r.z),o}static isFrontFacing(e,t,i,s){return Tn.subVectors(i,t),$n.subVectors(e,t),Tn.cross($n).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Tn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Sn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;rs.subVectors(s,i),os.subVectors(r,i),Ko.subVectors(e,i);const l=rs.dot(Ko),c=os.dot(Ko);if(l<=0&&c<=0)return t.copy(i);Jo.subVectors(e,s);const h=rs.dot(Jo),u=os.dot(Jo);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(rs,o);jo.subVectors(e,r);const f=rs.dot(jo),g=os.dot(jo);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(os,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ec.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Ec,a);const p=1/(m+v+d);return o=v*p,a=d*p,t.copy(i).addScaledVector(rs,o).addScaledVector(os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function na(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=kf(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=na(o,r,e+1/3),this.g=na(o,r,e),this.b=na(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){const i=su[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return ft.workingToColorSpace(Xt.copy(this),e),Math.round(ct(Xt.r*255,0,255))*65536+Math.round(ct(Xt.g*255,0,255))*256+Math.round(ct(Xt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Xt.copy(this),t);const i=Xt.r,s=Xt.g,r=Xt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=rn){ft.workingToColorSpace(Xt.copy(this),e);const t=Xt.r,i=Xt.g,s=Xt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Dr);const i=Oo(di.h,Dr.h,t),s=Oo(di.s,Dr.s,t),r=Oo(di.l,Dr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new xe;xe.NAMES=su;let nd=0;class Zi extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Ms,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Aa,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==Si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wa&&(i.blendSrc=this.blendSrc),this.blendDst!==Aa&&(i.blendDst=this.blendDst),this.blendEquation!==Fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class kn extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new U,Ir=new ce;let id=0;class Ut{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:id++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fl,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXY(t,Ir.x,Ir.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Fn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fl&&(e.usage=this.usage),e}}class ru extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ou extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class _t extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}}let sd=0;const _n=new pt,ia=new Ot,as=new U,hn=new $i,Ws=new $i,Ht=new U;class Ft extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eu(e)?ou:ru)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,i){return _n.makeTranslation(e,t,i),this.applyMatrix4(_n),this}scale(e,t,i){return _n.makeScale(e,t,i),this.applyMatrix4(_n),this}lookAt(e){return ia.lookAt(e),ia.updateMatrix(),this.applyMatrix4(ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(hn.min,Ws.min),hn.expandByPoint(Ht),Ht.addVectors(hn.max,Ws.max),hn.expandByPoint(Ht)):(hn.expandByPoint(Ws.min),hn.expandByPoint(Ws.max))}hn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ht.fromBufferAttribute(a,c),l&&(as.fromBufferAttribute(e,c),Ht.add(as)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new U,l[C]=new U;const c=new U,h=new U,u=new U,d=new ce,f=new ce,g=new ce,v=new U,m=new U;function p(C,_,S){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,_),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(w),a[C].add(v),a[_].add(v),a[S].add(v),l[C].add(m),l[_].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,_=M.length;C<_;++C){const S=M[C],w=S.start,I=S.count;for(let N=w,O=w+I;N<O;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new U,x=new U,T=new U,A=new U;function P(C){T.fromBufferAttribute(s,C),A.copy(T);const _=a[C];y.copy(_),y.sub(T.multiplyScalar(T.dot(_))).normalize(),x.crossVectors(A,_);const w=x.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,w)}for(let C=0,_=M.length;C<_;++C){const S=M[C],w=S.start,I=S.count;for(let N=w,O=w+I;N<O;N+=3)P(e.getX(N+0)),P(e.getX(N+1)),P(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ut(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tc=new pt,Ai=new nu,Ur=new zs,wc=new U,Nr=new U,Fr=new U,zr=new U,sa=new U,Or=new U,Ac=new U,Br=new U;class He extends Ot{constructor(e=new Ft,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(sa.fromBufferAttribute(u,e),o?Or.addScaledVector(sa,h):Or.addScaledVector(sa.sub(t),h))}t.add(Or)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(Ur.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Ur,wc)===null||Ai.origin.distanceToSquared(wc)>(e.far-e.near)**2))&&(Tc.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(Tc),!(i.boundingBox!==null&&Ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,T=y;x<T;x+=3){const A=a.getX(x),P=a.getX(x+1),C=a.getX(x+2);s=kr(this,p,e,i,c,h,u,A,P,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=kr(this,o,e,i,c,h,u,M,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,T=y;x<T;x+=3){const A=x,P=x+1,C=x+2;s=kr(this,p,e,i,c,h,u,A,P,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,y=m+1,x=m+2;s=kr(this,o,e,i,c,h,u,M,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function rd(n,e,t,i,s,r,o,a){let l;if(e.side===en?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Si,a),l===null)return null;Br.copy(a),Br.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Br);return c<t.near||c>t.far?null:{distance:c,point:Br.clone(),object:n}}function kr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Nr),n.getVertexPosition(l,Fr),n.getVertexPosition(c,zr);const h=rd(n,e,t,i,Nr,Fr,zr,Ac);if(h){const u=new U;Sn.getBarycoord(Ac,Nr,Fr,zr,u),s&&(h.uv=Sn.getInterpolatedAttribute(s,a,l,c,u,new ce)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,a,l,c,u,new ce)),o&&(h.normal=Sn.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new U,materialIndex:0};Sn.getNormal(Nr,Fr,zr,d.normal),h.face=d,h.barycoord=u}return h}class li extends Ft{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function g(v,m,p,M,y,x,T,A,P,C,_){const S=x/P,w=T/C,I=x/2,N=T/2,O=A/2,V=P+1,W=C+1;let J=0,D=0;const ne=new U;for(let ee=0;ee<W;ee++){const pe=ee*w-N;for(let Pe=0;Pe<V;Pe++){const Oe=Pe*S-I;ne[v]=Oe*M,ne[m]=pe*y,ne[p]=O,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[m]=0,ne[p]=A>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(Pe/P),u.push(1-ee/C),J+=1}}for(let ee=0;ee<C;ee++)for(let pe=0;pe<P;pe++){const Pe=d+pe+V*ee,Oe=d+pe+V*(ee+1),Xe=d+(pe+1)+V*(ee+1),qe=d+(pe+1)+V*ee;l.push(Pe,Oe,qe),l.push(Oe,Xe,qe),D+=6}a.addGroup(f,D,_),f+=D,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Cs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Jt(n){const e={};for(let t=0;t<n.length;t++){const i=Cs(n[t]);for(const s in i)e[s]=i[s]}return e}function od(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function au(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const pr={clone:Cs,merge:Jt};var ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yt extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class lu extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new U,Rc=new ce,Cc=new ce;class yn extends lu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=dl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dl*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Rc,Cc),t.subVectors(Cc,Rc)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ls=-90,cs=1;class cd extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(ls,cs,e,t);s.layers=this.layers,this.add(s);const r=new yn(ls,cs,e,t);r.layers=this.layers,this.add(r);const o=new yn(ls,cs,e,t);o.layers=this.layers,this.add(o);const a=new yn(ls,cs,e,t);a.layers=this.layers,this.add(a);const l=new yn(ls,cs,e,t);l.layers=this.layers,this.add(l);const c=new yn(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class cu extends $t{constructor(e=[],t=Ts,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hd extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new cu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:ti});r.uniforms.tEquirect.value=t;const o=new He(s,r),a=t.minFilter;return t.minFilter===Hi&&(t.minFilter=zn),new cd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class dn extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ud={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ud)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new dn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Ol{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new Ol(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hu extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class fd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fl,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Kt=new U;class _o{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Fn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _o(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ro extends Zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let hs;const Xs=new U,us=new U,fs=new U,ds=new ce,qs=new ce,uu=new pt,Hr=new U,Ys=new U,Gr=new U,Pc=new ce,oa=new ce,Lc=new ce;class Bl extends Ot{constructor(e=new Ro){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new Ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fd(t,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new _o(i,3,0,!1)),hs.setAttribute("uv",new _o(i,2,3,!1))}this.geometry=hs,this.material=e,this.center=new ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),uu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-fs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Vr(Hr.set(-.5,-.5,0),fs,o,us,s,r),Vr(Ys.set(.5,-.5,0),fs,o,us,s,r),Vr(Gr.set(.5,.5,0),fs,o,us,s,r),Pc.set(0,0),oa.set(1,0),Lc.set(1,1);let a=e.ray.intersectTriangle(Hr,Ys,Gr,!1,Xs);if(a===null&&(Vr(Ys.set(-.5,.5,0),fs,o,us,s,r),oa.set(0,1),a=e.ray.intersectTriangle(Hr,Gr,Ys,!1,Xs),a===null))return;const l=e.ray.origin.distanceTo(Xs);l<e.near||l>e.far||t.push({distance:l,point:Xs.clone(),uv:Sn.getInterpolation(Xs,Hr,Ys,Gr,Pc,oa,Lc,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Vr(n,e,t,i,s,r){ds.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(qs.x=r*ds.x-s*ds.y,qs.y=s*ds.x+r*ds.y):qs.copy(ds),n.copy(e),n.x+=qs.x,n.y+=qs.y,n.applyMatrix4(uu)}class dd extends $t{constructor(e=null,t=1,i=1,s,r,o,a,l,c=pn,h=pn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dc extends Ut{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ps=new pt,Ic=new pt,Wr=[],Uc=new $i,pd=new pt,$s=new He,Zs=new zs;class fu extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,pd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ps),Uc.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(Uc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ps),Zs.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(Zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(i),e.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),Ic.multiplyMatrices(i,ps),$s.matrixWorld=Ic,$s.raycast(e,Wr);for(let o=0,a=Wr.length;o<a;o++){const l=Wr[o];l.instanceId=r,l.object=this,t.push(l)}Wr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new dd(new Float32Array(s*this.count),s,this.count,Il,On));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const aa=new U,md=new U,gd=new rt;class Ii{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=aa.subVectors(i,t).cross(md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(aa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||gd.getNormalMatrix(e),s=this.coplanarPoint(aa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new zs,vd=new ce(.5,.5),Xr=new U;class kl{constructor(e=new Ii,t=new Ii,i=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bn,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,p-g,T-M).normalize(),s[1].setComponents(c+o,f+h,p+g,T+M).normalize(),s[2].setComponents(c+a,f+u,p+v,T+y).normalize(),s[3].setComponents(c-a,f-u,p-v,T-y).normalize(),i)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,T-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,T-x).normalize(),t===Bn)s[5].setComponents(c+l,f+d,p+m,T+x).normalize();else if(t===vo)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);const t=vd.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Xr.x=s.normal.x>0?e.max.x:e.min.x,Xr.y=s.normal.y>0?e.max.y:e.min.y,Xr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hl extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Mo=new U,yo=new U,Nc=new pt,Ks=new nu,qr=new zs,la=new U,Fc=new U;class xd extends Ot{constructor(e=new Ft,t=new Hl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Mo.fromBufferAttribute(t,s-1),yo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Mo.distanceTo(yo);e.setAttribute("lineDistance",new _t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qr.copy(i.boundingSphere),qr.applyMatrix4(s),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;Nc.copy(s).invert(),Ks.copy(e.ray).applyMatrix4(Nc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),M=h.getX(v+1),y=Yr(this,e,Ks,l,p,M,v);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Yr(this,e,Ks,l,v,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=Yr(this,e,Ks,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Yr(this,e,Ks,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yr(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(Mo.fromBufferAttribute(a,s),yo.fromBufferAttribute(a,r),t.distanceSqToSegment(Mo,yo,la,Fc)>i)return;la.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(la);if(!(c<e.near||c>e.far))return{distance:c,point:Fc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const zc=new U,Oc=new U;class du extends xd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)zc.fromBufferAttribute(t,s),Oc.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zc.distanceTo(Oc);e.setAttribute("lineDistance",new _t(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _d extends $t{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pu extends $t{constructor(e,t,i=Wi,s,r,o,a=pn,l=pn,c,h=ur,u=1){if(h!==ur&&h!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class mu extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ps extends Ft{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new U,h=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class St extends Ft{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=i/2;let p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function M(){const x=new U,T=new U;let A=0;const P=(t-e)/i;for(let C=0;C<=r;C++){const _=[],S=C/r,w=S*(t-e)+e;for(let I=0;I<=s;I++){const N=I/s,O=N*l+a,V=Math.sin(O),W=Math.cos(O);T.x=w*V,T.y=-S*i+m,T.z=w*W,u.push(T.x,T.y,T.z),x.set(V,P,W).normalize(),d.push(x.x,x.y,x.z),f.push(N,1-S),_.push(g++)}v.push(_)}for(let C=0;C<s;C++)for(let _=0;_<r;_++){const S=v[_][C],w=v[_+1][C],I=v[_+1][C+1],N=v[_][C+1];(e>0||_!==0)&&(h.push(S,w,N),A+=3),(t>0||_!==r-1)&&(h.push(w,I,N),A+=3)}c.addGroup(p,A,0),p+=A}function y(x){const T=g,A=new ce,P=new U;let C=0;const _=x===!0?e:t,S=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const w=g;for(let I=0;I<=s;I++){const O=I/s*l+a,V=Math.cos(O),W=Math.sin(O);P.x=_*W,P.y=m*S,P.z=_*V,u.push(P.x,P.y,P.z),d.push(0,S,0),A.x=V*.5+.5,A.y=W*.5*S+.5,f.push(A.x,A.y),g++}for(let I=0;I<s;I++){const N=T+I,O=w+I;x===!0?h.push(O,O+1,N):h.push(O+1,O,N),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dn extends St{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Dn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gl extends Ft{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new U,x=new U,T=new U;for(let A=0;A<t.length;A+=3)f(t[A+0],y),f(t[A+1],x),f(t[A+2],T),l(y,x,T,M)}function l(M,y,x,T){const A=T+1,P=[];for(let C=0;C<=A;C++){P[C]=[];const _=M.clone().lerp(x,C/A),S=y.clone().lerp(x,C/A),w=A-C;for(let I=0;I<=w;I++)I===0&&C===A?P[C][I]=_:P[C][I]=_.clone().lerp(S,I/w)}for(let C=0;C<A;C++)for(let _=0;_<2*(A-C)-1;_++){const S=Math.floor(_/2);_%2===0?(d(P[C][S+1]),d(P[C+1][S]),d(P[C][S])):(d(P[C][S+1]),d(P[C+1][S+1]),d(P[C+1][S]))}}function c(M){const y=new U;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const M=new U;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const x=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;o.push(x,1-T)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const y=o[M+0],x=o[M+2],T=o[M+4],A=Math.max(y,x,T),P=Math.min(y,x,T);A>.9&&P<.1&&(y<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){const x=M*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const M=new U,y=new U,x=new U,T=new U,A=new ce,P=new ce,C=new ce;for(let _=0,S=0;_<r.length;_+=9,S+=6){M.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),x.set(r[_+6],r[_+7],r[_+8]),A.set(o[S+0],o[S+1]),P.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),T.copy(M).add(y).add(x).divideScalar(3);const w=m(T);v(A,S+0,M,w),v(P,S+2,y,w),v(C,S+4,x,w)}}function v(M,y,x,T){T<0&&M.x===1&&(o[y]=M.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.vertices,e.indices,e.radius,e.details)}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ce:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,s=[],r=[],o=[],a=new U,l=new pt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Vl extends Vn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Md extends Vl{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wl(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const $r=new U,ca=new Wl,ha=new Wl,ua=new Wl;class gu extends Vn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),c=$r);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ca.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),ha.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),ua.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ca.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ha.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ua.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ca.calc(l),ha.calc(l),ua.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bc(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function yd(n,e){const t=1-n;return t*t*e}function Sd(n,e){return 2*(1-n)*n*e}function bd(n,e){return n*n*e}function rr(n,e,t,i){return yd(n,e)+Sd(n,t)+bd(n,i)}function Ed(n,e){const t=1-n;return t*t*t*e}function Td(n,e){const t=1-n;return 3*t*t*n*e}function wd(n,e){return 3*(1-n)*n*n*e}function Ad(n,e){return n*n*n*e}function or(n,e,t,i,s){return Ed(n,e)+Td(n,t)+wd(n,i)+Ad(n,s)}class vu extends Vn{constructor(e=new ce,t=new ce,i=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ce){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(or(e,s.x,r.x,o.x,a.x),or(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Rd extends Vn{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(or(e,s.x,r.x,o.x,a.x),or(e,s.y,r.y,o.y,a.y),or(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xu extends Vn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cd extends Vn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _u extends Vn{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(rr(e,s.x,r.x,o.x),rr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pd extends Vn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(rr(e,s.x,r.x,o.x),rr(e,s.y,r.y,o.y),rr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mu extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Bc(a,l.x,c.x,h.x,u.x),Bc(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ce().fromArray(s))}return this}}var pl=Object.freeze({__proto__:null,ArcCurve:Md,CatmullRomCurve3:gu,CubicBezierCurve:vu,CubicBezierCurve3:Rd,EllipseCurve:Vl,LineCurve:xu,LineCurve3:Cd,QuadraticBezierCurve:_u,QuadraticBezierCurve3:Pd,SplineCurve:Mu});class Ld extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new pl[s.type]().fromJSON(s))}return this}}class kc extends Ld{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new xu(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new _u(this.currentPoint.clone(),new ce(e,t),new ce(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new vu(this.currentPoint.clone(),new ce(e,t),new ce(i,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Mu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){const c=new Vl(e,t,i,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Xl extends kc{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new kc().fromJSON(s))}return this}}function Dd(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=yu(n,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=zd(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){const f=n[d],g=n[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return mr(r,o,t,a,l,c,0),o}function yu(n,e,t,i,s){let r;if(s===$d(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Hc(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Hc(o/i|0,n[o],n[o+1],r);return r&&Ls(r,r.next)&&(vr(r),r=r.next),r}function Xi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ls(t,t.next)||Lt(t.prev,t,t.next)===0)){if(vr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function mr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Gd(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Ud(n,i,s,r):Id(n)){e.push(l.i,n.i,c.i),vr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Nd(Xi(n),e),mr(n,e,t,i,s,r,2)):o===2&&Fd(n,e,t,i,s,r):mr(Xi(n),e,t,i,s,r,1);break}}}function Id(n){const e=n.prev,t=n,i=n.next;if(Lt(e,t,i)>=0)return!1;const s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c);let g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ir(s,a,r,l,o,c,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ud(n,e,t,i){const s=n.prev,r=n,o=n.next;if(Lt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),v=Math.max(a,l,c),m=Math.max(h,u,d),p=ml(f,g,e,t,i),M=ml(v,m,e,t,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ir(a,h,l,u,c,d,y.x,y.y)&&Lt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ir(a,h,l,u,c,d,x.x,x.y)&&Lt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ir(a,h,l,u,c,d,y.x,y.y)&&Lt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ir(a,h,l,u,c,d,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Nd(n,e){let t=n;do{const i=t.prev,s=t.next.next;!Ls(i,s)&&bu(i,t,t.next,s)&&gr(i,s)&&gr(s,i)&&(e.push(i.i,t.i,s.i),vr(t),vr(t.next),t=n=s),t=t.next}while(t!==n);return Xi(t)}function Fd(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xd(o,a)){let l=Eu(o,a);o=Xi(o,o.next),l=Xi(l,l.next),mr(o,e,t,i,s,r,0),mr(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function zd(n,e,t,i){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=yu(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Wd(c))}s.sort(Od);for(let r=0;r<s.length;r++)t=Bd(s[r],t);return t}function Od(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Bd(n,e){const t=kd(n,e);if(!t)return e;const i=Eu(t,n);return Xi(i,i.next),Xi(t,t.next)}function kd(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,o;if(Ls(n,t))return t;do{if(Ls(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Su(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);gr(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Hd(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Hd(n,e){return Lt(n.prev,n,e.prev)<0&&Lt(e.next,n,n.next)<0}function Gd(n,e,t,i){let s=n;do s.z===0&&(s.z=ml(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Vd(s)}function Vd(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function ml(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Wd(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Su(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function ir(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Su(n,e,t,i,s,r,o,a)}function Xd(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!qd(n,e)&&(gr(n,e)&&gr(e,n)&&Yd(n,e)&&(Lt(n.prev,n,e.prev)||Lt(n,e.prev,e))||Ls(n,e)&&Lt(n.prev,n,n.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ls(n,e){return n.x===e.x&&n.y===e.y}function bu(n,e,t,i){const s=Kr(Lt(n,e,t)),r=Kr(Lt(n,e,i)),o=Kr(Lt(t,i,n)),a=Kr(Lt(t,i,e));return!!(s!==r&&o!==a||s===0&&Zr(n,t,e)||r===0&&Zr(n,i,e)||o===0&&Zr(t,n,i)||a===0&&Zr(t,e,i))}function Zr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Kr(n){return n>0?1:n<0?-1:0}function qd(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&bu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function gr(n,e){return Lt(n.prev,n,n.next)<0?Lt(n,e,n.next)>=0&&Lt(n,n.prev,e)>=0:Lt(n,e,n.prev)<0||Lt(n,n.next,e)<0}function Yd(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Eu(n,e){const t=gl(n.i,n.x,n.y),i=gl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Hc(n,e,t,i){const s=gl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $d(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Zd{static triangulate(e,t,i=2){return Dd(e,t,i)}}class xs{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return xs.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Gc(e),Vc(i,e);let o=e.length;t.forEach(Gc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Vc(i,t[l]);const a=Zd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Gc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Vc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Co extends Ft{constructor(e=new Xl([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Kd;let y,x=!1,T,A,P,C;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,T=p.computeFrenetFrames(h,!1),A=new U,P=new U,C=new U),d||(m=0,f=0,g=0,v=0);const _=a.extractPoints(c);let S=_.shape;const w=_.holes;if(!xs.isClockWise(S)){S=S.reverse();for(let Q=0,se=w.length;Q<se;Q++){const $=w[Q];xs.isClockWise($)&&(w[Q]=$.reverse())}}function N(Q){const $=10000000000000001e-36;let te=Q[0];for(let fe=1;fe<=Q.length;fe++){const ae=fe%Q.length,me=Q[ae],Qe=me.x-te.x,Je=me.y-te.y,R=Qe*Qe+Je*Je,b=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(te.x),Math.abs(te.y)),G=$*b*b;if(R<=G){Q.splice(ae,1),fe--;continue}te=me}}N(S),w.forEach(N);const O=w.length,V=S;for(let Q=0;Q<O;Q++){const se=w[Q];S=S.concat(se)}function W(Q,se,$){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(se,$)}const J=S.length;function D(Q,se,$){let te,fe,ae;const me=Q.x-se.x,Qe=Q.y-se.y,Je=$.x-Q.x,R=$.y-Q.y,b=me*me+Qe*Qe,G=me*R-Qe*Je;if(Math.abs(G)>Number.EPSILON){const Y=Math.sqrt(b),oe=Math.sqrt(Je*Je+R*R),Z=se.x-Qe/Y,we=se.y+me/Y,ge=$.x-R/oe,Fe=$.y+Je/oe,De=((ge-Z)*R-(Fe-we)*Je)/(me*R-Qe*Je);te=Z+me*De-Q.x,fe=we+Qe*De-Q.y;const he=te*te+fe*fe;if(he<=2)return new ce(te,fe);ae=Math.sqrt(he/2)}else{let Y=!1;me>Number.EPSILON?Je>Number.EPSILON&&(Y=!0):me<-Number.EPSILON?Je<-Number.EPSILON&&(Y=!0):Math.sign(Qe)===Math.sign(R)&&(Y=!0),Y?(te=-Qe,fe=me,ae=Math.sqrt(b)):(te=me,fe=Qe,ae=Math.sqrt(b/2))}return new ce(te/ae,fe/ae)}const ne=[];for(let Q=0,se=V.length,$=se-1,te=Q+1;Q<se;Q++,$++,te++)$===se&&($=0),te===se&&(te=0),ne[Q]=D(V[Q],V[$],V[te]);const ee=[];let pe,Pe=ne.concat();for(let Q=0,se=O;Q<se;Q++){const $=w[Q];pe=[];for(let te=0,fe=$.length,ae=fe-1,me=te+1;te<fe;te++,ae++,me++)ae===fe&&(ae=0),me===fe&&(me=0),pe[te]=D($[te],$[ae],$[me]);ee.push(pe),Pe=Pe.concat(pe)}let Oe;if(m===0)Oe=xs.triangulateShape(V,w);else{const Q=[],se=[];for(let $=0;$<m;$++){const te=$/m,fe=f*Math.cos(te*Math.PI/2),ae=g*Math.sin(te*Math.PI/2)+v;for(let me=0,Qe=V.length;me<Qe;me++){const Je=W(V[me],ne[me],ae);Ee(Je.x,Je.y,-fe),te===0&&Q.push(Je)}for(let me=0,Qe=O;me<Qe;me++){const Je=w[me];pe=ee[me];const R=[];for(let b=0,G=Je.length;b<G;b++){const Y=W(Je[b],pe[b],ae);Ee(Y.x,Y.y,-fe),te===0&&R.push(Y)}te===0&&se.push(R)}}Oe=xs.triangulateShape(Q,se)}const Xe=Oe.length,qe=g+v;for(let Q=0;Q<J;Q++){const se=d?W(S[Q],Pe[Q],qe):S[Q];x?(P.copy(T.normals[0]).multiplyScalar(se.x),A.copy(T.binormals[0]).multiplyScalar(se.y),C.copy(y[0]).add(P).add(A),Ee(C.x,C.y,C.z)):Ee(se.x,se.y,0)}for(let Q=1;Q<=h;Q++)for(let se=0;se<J;se++){const $=d?W(S[se],Pe[se],qe):S[se];x?(P.copy(T.normals[Q]).multiplyScalar($.x),A.copy(T.binormals[Q]).multiplyScalar($.y),C.copy(y[Q]).add(P).add(A),Ee(C.x,C.y,C.z)):Ee($.x,$.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){const se=Q/m,$=f*Math.cos(se*Math.PI/2),te=g*Math.sin(se*Math.PI/2)+v;for(let fe=0,ae=V.length;fe<ae;fe++){const me=W(V[fe],ne[fe],te);Ee(me.x,me.y,u+$)}for(let fe=0,ae=w.length;fe<ae;fe++){const me=w[fe];pe=ee[fe];for(let Qe=0,Je=me.length;Qe<Je;Qe++){const R=W(me[Qe],pe[Qe],te);x?Ee(R.x,R.y+y[h-1].y,y[h-1].x+$):Ee(R.x,R.y,u+$)}}}K(),ie();function K(){const Q=s.length/3;if(d){let se=0,$=J*se;for(let te=0;te<Xe;te++){const fe=Oe[te];ye(fe[2]+$,fe[1]+$,fe[0]+$)}se=h+m*2,$=J*se;for(let te=0;te<Xe;te++){const fe=Oe[te];ye(fe[0]+$,fe[1]+$,fe[2]+$)}}else{for(let se=0;se<Xe;se++){const $=Oe[se];ye($[2],$[1],$[0])}for(let se=0;se<Xe;se++){const $=Oe[se];ye($[0]+J*h,$[1]+J*h,$[2]+J*h)}}i.addGroup(Q,s.length/3-Q,0)}function ie(){const Q=s.length/3;let se=0;_e(V,se),se+=V.length;for(let $=0,te=w.length;$<te;$++){const fe=w[$];_e(fe,se),se+=fe.length}i.addGroup(Q,s.length/3-Q,1)}function _e(Q,se){let $=Q.length;for(;--$>=0;){const te=$;let fe=$-1;fe<0&&(fe=Q.length-1);for(let ae=0,me=h+m*2;ae<me;ae++){const Qe=J*ae,Je=J*(ae+1),R=se+te+Qe,b=se+fe+Qe,G=se+fe+Je,Y=se+te+Je;Ye(R,b,G,Y)}}}function Ee(Q,se,$){l.push(Q),l.push(se),l.push($)}function ye(Q,se,$){j(Q),j(se),j($);const te=s.length/3,fe=M.generateTopUV(i,s,te-3,te-2,te-1);L(fe[0]),L(fe[1]),L(fe[2])}function Ye(Q,se,$,te){j(Q),j(se),j(te),j(se),j($),j(te);const fe=s.length/3,ae=M.generateSideWallUV(i,s,fe-6,fe-3,fe-2,fe-1);L(ae[0]),L(ae[1]),L(ae[3]),L(ae[1]),L(ae[2]),L(ae[3])}function j(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function L(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Jd(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];i.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pl[s.type]().fromJSON(s)),new Co(i,e.options)}}const Kd={generateTopUV:function(n,e,t,i,s){const r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,o),new ce(a,l),new ce(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ce(o,1-l),new ce(c,1-u),new ce(d,1-g),new ce(v,1-p)]:[new ce(a,1-l),new ce(h,1-u),new ce(f,1-g),new ce(m,1-p)]}};function Jd(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class zi extends Gl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zi(e.radius,e.detail)}}class Gt extends Ft{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*d-o;for(let y=0;y<c;y++){const x=y*u-r;g.push(x,-M,0),v.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const y=M+c*p,x=M+c*(p+1),T=M+1+c*(p+1),A=M+1+c*p;f.push(y,x,A),f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ds extends Ft{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new U,d=new U,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const M=[],y=p/i;let x=0;p===0&&o===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){const A=T/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+x,1-y),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){const y=h[p][M+1],x=h[p][M],T=h[p+1][M],A=h[p+1][M+1];(p!==0||o>0)&&f.push(y,x,A),(p!==i-1||l<Math.PI)&&f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class jn extends Ft{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class jd extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mt extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vs extends mt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Qd extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ep extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Tu extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class tp extends Tu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const fa=new pt,Wc=new U,Xc=new U;class np{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kl,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wc),Xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xc),t.updateMatrixWorld(),fa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ql extends lu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ip extends np{constructor(){super(new ql(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qc extends Tu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new ip}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class sp extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class rp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Yc(n,e,t,i){const s=op(i);switch(t){case Zh:return n*e;case Il:return n*e/s.components*s.byteLength;case Ul:return n*e/s.components*s.byteLength;case Jh:return n*e*2/s.components*s.byteLength;case Nl:return n*e*2/s.components*s.byteLength;case Kh:return n*e*3/s.components*s.byteLength;case Cn:return n*e*4/s.components*s.byteLength;case Fl:return n*e*4/s.components*s.byteLength;case lo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ho:case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ba:case Ha:return Math.max(n,16)*Math.max(e,8)/4;case Oa:case ka:return Math.max(n,8)*Math.max(e,8)/2;case Ga:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $a:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Za:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ja:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case rl:case ol:case al:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ll:case cl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hl:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function op(n){switch(n){case Gn:case Xh:return{byteLength:1,components:1};case cr:case qh:case ni:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Wi:case Pl:case On:return{byteLength:4,components:1};case Yh:case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);function wu(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ap(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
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
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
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
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Sp=`#ifdef USE_BUMPMAP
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Lp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Dp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ip=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Op="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zp=`#ifdef USE_GRADIENTMAP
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
}`,Kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,e0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,o0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,a0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,x0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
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
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,q0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,Z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,gm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#define LAMBERT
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
}`,Em=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Tm=`#define MATCAP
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
}`,wm=`#define MATCAP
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
}`,Am=`#define NORMAL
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
}`,Rm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cm=`#define PHONG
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
}`,Pm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Lm=`#define STANDARD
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
}`,Dm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Im=`#define TOON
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
}`,Um=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Nm=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Om=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Bm=`uniform float rotation;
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
}`,km=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:lp,alphahash_pars_fragment:cp,alphamap_fragment:hp,alphamap_pars_fragment:up,alphatest_fragment:fp,alphatest_pars_fragment:dp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:gp,batching_vertex:vp,begin_vertex:xp,beginnormal_vertex:_p,bsdfs:Mp,iridescence_fragment:yp,bumpmap_pars_fragment:Sp,clipping_planes_fragment:bp,clipping_planes_pars_fragment:Ep,clipping_planes_pars_vertex:Tp,clipping_planes_vertex:wp,color_fragment:Ap,color_pars_fragment:Rp,color_pars_vertex:Cp,color_vertex:Pp,common:Lp,cube_uv_reflection_fragment:Dp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Up,displacementmap_vertex:Np,emissivemap_fragment:Fp,emissivemap_pars_fragment:zp,colorspace_fragment:Op,colorspace_pars_fragment:Bp,envmap_fragment:kp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Gp,envmap_pars_vertex:Vp,envmap_physical_pars_fragment:e0,envmap_vertex:Wp,fog_vertex:Xp,fog_pars_vertex:qp,fog_fragment:Yp,fog_pars_fragment:$p,gradientmap_pars_fragment:Zp,lightmap_pars_fragment:Kp,lights_lambert_fragment:Jp,lights_lambert_pars_fragment:jp,lights_pars_begin:Qp,lights_toon_fragment:t0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:s0,lights_physical_fragment:r0,lights_physical_pars_fragment:o0,lights_fragment_begin:a0,lights_fragment_maps:l0,lights_fragment_end:c0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:d0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:v0,metalnessmap_fragment:x0,metalnessmap_pars_fragment:_0,morphinstance_vertex:M0,morphcolor_vertex:y0,morphnormal_vertex:S0,morphtarget_pars_vertex:b0,morphtarget_vertex:E0,normal_fragment_begin:T0,normal_fragment_maps:w0,normal_pars_fragment:A0,normal_pars_vertex:R0,normal_vertex:C0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:U0,opaque_fragment:N0,packing:F0,premultiplied_alpha_fragment:z0,project_vertex:O0,dithering_fragment:B0,dithering_pars_fragment:k0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:V0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:$0,skinning_vertex:Z0,skinnormal_vertex:K0,specularmap_fragment:J0,specularmap_pars_fragment:j0,tonemapping_fragment:Q0,tonemapping_pars_fragment:em,transmission_fragment:tm,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:om,background_vert:am,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:hm,cube_vert:um,cube_frag:fm,depth_vert:dm,depth_frag:pm,distanceRGBA_vert:mm,distanceRGBA_frag:gm,equirect_vert:vm,equirect_frag:xm,linedashed_vert:_m,linedashed_frag:Mm,meshbasic_vert:ym,meshbasic_frag:Sm,meshlambert_vert:bm,meshlambert_frag:Em,meshmatcap_vert:Tm,meshmatcap_frag:wm,meshnormal_vert:Am,meshnormal_frag:Rm,meshphong_vert:Cm,meshphong_frag:Pm,meshphysical_vert:Lm,meshphysical_frag:Dm,meshtoon_vert:Im,meshtoon_frag:Um,points_vert:Nm,points_frag:Fm,shadow_vert:zm,shadow_frag:Om,sprite_vert:Bm,sprite_frag:km},be={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Un={basic:{uniforms:Jt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Jt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new xe(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Jt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Jt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Jt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new xe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Jt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Jt([be.points,be.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Jt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Jt([be.common,be.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Jt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Jt([be.sprite,be.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:Jt([be.common,be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:Jt([be.lights,be.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Un.physical={uniforms:Jt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Jr={r:0,b:0,g:0},Ci=new on,Hm=new pt;function Gm(n,e,t,i,s,r,o){const a=new xe(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1;const T=g(y);T===null?p(a,l):T&&T.isColor&&(p(T,1),x=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Ao)?(h===void 0&&(h=new He(new li(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Cs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(x.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(Ci)),h.material.toneMapped=ft.getTransfer(T.colorSpace)!==vt,(u!==T||d!==T.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new He(new Gt(2,2),new Yt({name:"BackgroundMaterial",uniforms:Cs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ft.getTransfer(T.colorSpace)!==vt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Jr,au(n)),i.buffers.color.setClear(Jr.r,Jr.g,Jr.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:m,dispose:M}}function Vm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(S,w,I,N,O){let V=!1;const W=u(N,I,w);r!==W&&(r=W,c(r.object)),V=f(S,N,I,O),V&&g(S,N,I,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(S,w,I,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,w,I){const N=I.wireframe===!0;let O=i[S.id];O===void 0&&(O={},i[S.id]=O);let V=O[w.id];V===void 0&&(V={},O[w.id]=V);let W=V[N];return W===void 0&&(W=d(l()),V[N]=W),W}function d(S){const w=[],I=[],N=[];for(let O=0;O<t;O++)w[O]=0,I[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,w,I,N){const O=r.attributes,V=w.attributes;let W=0;const J=I.getAttributes();for(const D in J)if(J[D].location>=0){const ee=O[D];let pe=V[D];if(pe===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor)),ee===void 0||ee.attribute!==pe||pe&&ee.data!==pe.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function g(S,w,I,N){const O={},V=w.attributes;let W=0;const J=I.getAttributes();for(const D in J)if(J[D].location>=0){let ee=V[D];ee===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor));const pe={};pe.attribute=ee,ee&&ee.data&&(pe.data=ee.data),O[D]=pe,W++}r.attributes=O,r.attributesNum=W,r.index=N}function v(){const S=r.newAttributes;for(let w=0,I=S.length;w<I;w++)S[w]=0}function m(S){p(S,0)}function p(S,w){const I=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;I[S]=1,N[S]===0&&(n.enableVertexAttribArray(S),N[S]=1),O[S]!==w&&(n.vertexAttribDivisor(S,w),O[S]=w)}function M(){const S=r.newAttributes,w=r.enabledAttributes;for(let I=0,N=w.length;I<N;I++)w[I]!==S[I]&&(n.disableVertexAttribArray(I),w[I]=0)}function y(S,w,I,N,O,V,W){W===!0?n.vertexAttribIPointer(S,w,I,O,V):n.vertexAttribPointer(S,w,I,N,O,V)}function x(S,w,I,N){v();const O=N.attributes,V=I.getAttributes(),W=w.defaultAttributeValues;for(const J in V){const D=V[J];if(D.location>=0){let ne=O[J];if(ne===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(ne=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(ne=S.instanceColor)),ne!==void 0){const ee=ne.normalized,pe=ne.itemSize,Pe=e.get(ne);if(Pe===void 0)continue;const Oe=Pe.buffer,Xe=Pe.type,qe=Pe.bytesPerElement,K=Xe===n.INT||Xe===n.UNSIGNED_INT||ne.gpuType===Pl;if(ne.isInterleavedBufferAttribute){const ie=ne.data,_e=ie.stride,Ee=ne.offset;if(ie.isInstancedInterleavedBuffer){for(let ye=0;ye<D.locationSize;ye++)p(D.location+ye,ie.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ye=0;ye<D.locationSize;ye++)m(D.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let ye=0;ye<D.locationSize;ye++)y(D.location+ye,pe/D.locationSize,Xe,ee,_e*qe,(Ee+pe/D.locationSize*ye)*qe,K)}else{if(ne.isInstancedBufferAttribute){for(let ie=0;ie<D.locationSize;ie++)p(D.location+ie,ne.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ie=0;ie<D.locationSize;ie++)m(D.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let ie=0;ie<D.locationSize;ie++)y(D.location+ie,pe/D.locationSize,Xe,ee,pe*qe,pe/D.locationSize*ie*qe,K)}}else if(W!==void 0){const ee=W[J];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(D.location,ee);break;case 3:n.vertexAttrib3fv(D.location,ee);break;case 4:n.vertexAttrib4fv(D.location,ee);break;default:n.vertexAttrib1fv(D.location,ee)}}}}M()}function T(){C();for(const S in i){const w=i[S];for(const I in w){const N=w[I];for(const O in N)h(N[O].object),delete N[O];delete w[I]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const w=i[S.id];for(const I in w){const N=w[I];for(const O in N)h(N[O].object),delete N[O];delete w[I]}delete i[S.id]}function P(S){for(const w in i){const I=i[w];if(I[S.id]===void 0)continue;const N=I[S.id];for(const O in N)h(N[O].object),delete N[O];delete I[S.id]}}function C(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Wm(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Cn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const C=P===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Gn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==On&&!C)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function qm(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Ii,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:i,y=M*4;let x=p.clippingState||null;l.value=x,x=h(g,d,y,f);for(let T=0;T!==y;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Ym(n){let e=new WeakMap;function t(o,a){return a===Na?o.mapping=Ts:a===Fa&&(o.mapping=ws),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Na||a===Fa)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new hd(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const _s=4,$c=[.125,.215,.35,.446,.526,.582],Oi=20,da=new ql,Zc=new xe;let pa=null,ma=0,ga=0,va=!1;const Ui=(1+Math.sqrt(5))/2,ms=1/Ui,Kc=[new U(-Ui,ms,0),new U(Ui,ms,0),new U(-ms,0,Ui),new U(ms,0,Ui),new U(0,Ui,-ms),new U(0,Ui,ms),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],$m=new U;class vl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=$m}=r;pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pa,ma,ga),this._renderer.xr.enabled=va,e.scissorTest=!1,jr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:ni,format:Cn,colorSpace:Rs,depthBuffer:!1},s=Jc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zm(r)),this._blurMaterial=Km(r,e,t)}return s}_compileMaterial(e){const t=new He(this._lodPlanes[0],e);this._renderer.compile(t,da)}_sceneToCubeUV(e,t,i,s,r){const l=new yn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Zc),u.toneMapping=Mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new kn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new He(new li,v);let p=!1;const M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,p=!0):(v.color.copy(Zc),p=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const T=this._cubeSize;jr(s,x*T,y>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ts||e.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;jr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,da)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kc[(s-r-1)%Kc.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new He(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Oi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Oi;m>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);const p=[];let M=0;for(let P=0;P<Oi;++P){const C=P/v,_=Math.exp(-C*C/2);p.push(_),P===0?M+=_:P<m&&(M+=2*_)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const x=this._sizeLods[s],T=3*x*(s>y-_s?s-y+_s:0),A=4*(this._cubeSize-x);jr(t,T,A,3*x,2*x),l.setRenderTarget(t),l.render(u,da)}}function Zm(n){const e=[],t=[],i=[];let s=n;const r=n-_s+1+$c.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-_s?l=$c[o-n+_s-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){const P=A%3*2/3-1,C=A>2?0:-1,_=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];M.set(_,v*g*A),y.set(d,m*g*A);const S=[A,A,A,A,A,A];x.set(S,p*g*A)}const T=new Ft;T.setAttribute("position",new Ut(M,v)),T.setAttribute("uv",new Ut(y,m)),T.setAttribute("faceIndex",new Ut(x,p)),e.push(T),s>_s&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jc(n,e,t){const i=new Ln(n,e,t);return i.texture.mapping=Ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Km(n,e,t){const i=new Float32Array(Oi),s=new U(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function jc(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Qc(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Yl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jm(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Na||l===Fa,h=l===Ts||l===ws;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new vl(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new vl(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function jm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&dr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Qm(n,e,t,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let y=0,x=M.length;y<x;y+=3){const T=M[y+0],A=M[y+1],P=M[y+2];d.push(T,A,A,P,P,T)}}else if(g!==void 0){const M=g.array;v=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const T=y+0,A=y+1,P=y+2;d.push(T,A,A,P,P,T)}}else return;const m=new(eu(d)?ou:ru)(d,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function eg(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ng(n,e,t){const i=new WeakMap,s=new It;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let S=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const P=new Float32Array(T*A*4*u),C=new tu(P,T,A,u);C.type=On,C.needsUpdate=!0;const _=x*4;for(let w=0;w<u;w++){const I=p[w],N=M[w],O=y[w],V=T*A*4*w;for(let W=0;W<I.count;W++){const J=W*_;g===!0&&(s.fromBufferAttribute(I,W),P[V+J+0]=s.x,P[V+J+1]=s.y,P[V+J+2]=s.z,P[V+J+3]=0),v===!0&&(s.fromBufferAttribute(N,W),P[V+J+4]=s.x,P[V+J+5]=s.y,P[V+J+6]=s.z,P[V+J+7]=0),m===!0&&(s.fromBufferAttribute(O,W),P[V+J+8]=s.x,P[V+J+9]=s.y,P[V+J+10]=s.z,P[V+J+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new ce(T,A)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ig(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Au=new $t,eh=new pu(1,1),Ru=new tu,Cu=new $f,Pu=new cu,th=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function Os(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Po(n,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function rg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function og(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function ag(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function lg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;rh.set(i),n.uniformMatrix2fv(this.addr,!1,rh),kt(t,i)}}function cg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;sh.set(i),n.uniformMatrix3fv(this.addr,!1,sh),kt(t,i)}}function hg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;ih.set(i),n.uniformMatrix4fv(this.addr,!1,ih),kt(t,i)}}function ug(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function pg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function mg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function gg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function vg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function _g(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(eh.compareFunction=Qh,r=eh):r=Au,t.setTexture2D(e||r,s)}function Mg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Cu,s)}function yg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Pu,s)}function Sg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ru,s)}function bg(n){switch(n){case 5126:return sg;case 35664:return rg;case 35665:return og;case 35666:return ag;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return fg;case 35668:case 35672:return dg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return vg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Sg}}function Eg(n,e){n.uniform1fv(this.addr,e)}function Tg(n,e){const t=Os(e,this.size,2);n.uniform2fv(this.addr,t)}function wg(n,e){const t=Os(e,this.size,3);n.uniform3fv(this.addr,t)}function Ag(n,e){const t=Os(e,this.size,4);n.uniform4fv(this.addr,t)}function Rg(n,e){const t=Os(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Cg(n,e){const t=Os(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Pg(n,e){const t=Os(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lg(n,e){n.uniform1iv(this.addr,e)}function Dg(n,e){n.uniform2iv(this.addr,e)}function Ig(n,e){n.uniform3iv(this.addr,e)}function Ug(n,e){n.uniform4iv(this.addr,e)}function Ng(n,e){n.uniform1uiv(this.addr,e)}function Fg(n,e){n.uniform2uiv(this.addr,e)}function zg(n,e){n.uniform3uiv(this.addr,e)}function Og(n,e){n.uniform4uiv(this.addr,e)}function Bg(n,e,t){const i=this.cache,s=e.length,r=Po(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Au,r[o])}function kg(n,e,t){const i=this.cache,s=e.length,r=Po(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cu,r[o])}function Hg(n,e,t){const i=this.cache,s=e.length,r=Po(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Pu,r[o])}function Gg(n,e,t){const i=this.cache,s=e.length,r=Po(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ru,r[o])}function Vg(n){switch(n){case 5126:return Eg;case 35664:return Tg;case 35665:return wg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ig;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return zg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}class Wg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bg(t.type)}}class Xg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vg(t.type)}}class qg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const xa=/(\w+)(\])?(\[|\.)?/g;function oh(n,e){n.seq.push(e),n.map[e.id]=e}function Yg(n,e,t){const i=n.name,s=i.length;for(xa.lastIndex=0;;){const r=xa.exec(i),o=xa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){oh(t,c===void 0?new Wg(a,n,e):new Xg(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new qg(a),oh(t,u)),t=u}}}class fo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Yg(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function ah(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $g=37297;let Zg=0;function Kg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const lh=new rt;function Jg(n){ft._getMatrix(lh,ft.workingColorSpace,n);const e=`mat3( ${lh.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case go:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ch(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Kg(n.getShaderSource(e),a)}else return r}function jg(n,e){const t=Jg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qg(n,e){let t;switch(e){case Oh:t="Linear";break;case Bh:t="Reinhard";break;case kh:t="Cineon";break;case Cl:t="ACESFilmic";break;case Gh:t="AgX";break;case Vh:t="Neutral";break;case Hh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Qr=new U;function ev(){ft.getLuminanceCoefficients(Qr);const n=Qr.x.toFixed(4),e=Qr.y.toFixed(4),t=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function nv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function iv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function sr(n){return n!==""}function hh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(n){return n.replace(sv,ov)}const rv=new Map;function ov(n,e){let t=at[e];if(t===void 0){const i=rv.get(e);if(i!==void 0)t=at[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return xl(t)}const av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(n){return n.replace(av,lv)}function lv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function cv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function hv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ts:case ws:e="ENVMAP_TYPE_CUBE";break;case Ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function uv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ws&&(e="ENVMAP_MODE_REFRACTION"),e}function fv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zh:e="ENVMAP_BLENDING_MULTIPLY";break;case wf:e="ENVMAP_BLENDING_MIX";break;case Af:e="ENVMAP_BLENDING_ADD";break}return e}function dv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function pv(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=cv(t),c=hv(t),h=uv(t),u=fv(t),d=dv(t),f=tv(t),g=nv(r),v=s.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sr).join(`
`),p.length>0&&(p+=`
`)):(m=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),p=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?at.tonemapping_pars_fragment:"",t.toneMapping!==Mi?Qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sr).join(`
`)),o=xl(o),o=hh(o,t),o=uh(o,t),a=xl(a),a=hh(a,t),a=uh(a,t),o=fh(o),a=fh(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+o,x=M+p+a,T=ah(s,s.VERTEX_SHADER,y),A=ah(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(w){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(T)||"",O=s.getShaderInfoLog(A)||"",V=I.trim(),W=N.trim(),J=O.trim();let D=!0,ne=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,A);else{const ee=ch(s,T,"vertex"),pe=ch(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+V+`
`+ee+`
`+pe)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(W===""||J==="")&&(ne=!1);ne&&(w.diagnostics={runnable:D,programLog:V,vertexShader:{log:W,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(T),s.deleteShader(A),C=new fo(s,v),_=iv(s,v)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let _;this.getAttributes=function(){return _===void 0&&P(this),_};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,$g)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}let mv=0;class gv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new vv(e),t.set(e,i)),i}}class vv{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}}function xv(n,e,t,i,s,r,o){const a=new iu,l=new gv,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,S,w,I,N){const O=I.fog,V=N.geometry,W=_.isMeshStandardMaterial?I.environment:null,J=(_.isMeshStandardMaterial?t:e).get(_.envMap||W),D=J&&J.mapping===Ao?J.image.height:null,ne=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const ee=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pe=ee!==void 0?ee.length:0;let Pe=0;V.morphAttributes.position!==void 0&&(Pe=1),V.morphAttributes.normal!==void 0&&(Pe=2),V.morphAttributes.color!==void 0&&(Pe=3);let Oe,Xe,qe,K;if(ne){const gt=Un[ne];Oe=gt.vertexShader,Xe=gt.fragmentShader}else Oe=_.vertexShader,Xe=_.fragmentShader,l.update(_),qe=l.getVertexShaderID(_),K=l.getFragmentShaderID(_);const ie=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Ee=N.isInstancedMesh===!0,ye=N.isBatchedMesh===!0,Ye=!!_.map,j=!!_.matcap,L=!!J,Q=!!_.aoMap,se=!!_.lightMap,$=!!_.bumpMap,te=!!_.normalMap,fe=!!_.displacementMap,ae=!!_.emissiveMap,me=!!_.metalnessMap,Qe=!!_.roughnessMap,Je=_.anisotropy>0,R=_.clearcoat>0,b=_.dispersion>0,G=_.iridescence>0,Y=_.sheen>0,oe=_.transmission>0,Z=Je&&!!_.anisotropyMap,we=R&&!!_.clearcoatMap,ge=R&&!!_.clearcoatNormalMap,Fe=R&&!!_.clearcoatRoughnessMap,De=G&&!!_.iridescenceMap,he=G&&!!_.iridescenceThicknessMap,Re=Y&&!!_.sheenColorMap,et=Y&&!!_.sheenRoughnessMap,ke=!!_.specularMap,Te=!!_.specularColorMap,st=!!_.specularIntensityMap,F=oe&&!!_.transmissionMap,ve=oe&&!!_.thicknessMap,Me=!!_.gradientMap,Ue=!!_.alphaMap,ue=_.alphaTest>0,re=!!_.alphaHash,Be=!!_.extensions;let it=Mi;_.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(it=n.toneMapping);const Et={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:Oe,fragmentShader:Xe,defines:_.defines,customVertexShaderID:qe,customFragmentShaderID:K,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:ye,batchingColor:ye&&N._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&N.instanceColor!==null,instancingMorph:Ee&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Rs,alphaToCoverage:!!_.alphaToCoverage,map:Ye,matcap:j,envMap:L,envMapMode:L&&J.mapping,envMapCubeUVHeight:D,aoMap:Q,lightMap:se,bumpMap:$,normalMap:te,displacementMap:d&&fe,emissiveMap:ae,normalMapObjectSpace:te&&_.normalMapType===Lf,normalMapTangentSpace:te&&_.normalMapType===jh,metalnessMap:me,roughnessMap:Qe,anisotropy:Je,anisotropyMap:Z,clearcoat:R,clearcoatMap:we,clearcoatNormalMap:ge,clearcoatRoughnessMap:Fe,dispersion:b,iridescence:G,iridescenceMap:De,iridescenceThicknessMap:he,sheen:Y,sheenColorMap:Re,sheenRoughnessMap:et,specularMap:ke,specularColorMap:Te,specularIntensityMap:st,transmission:oe,transmissionMap:F,thicknessMap:ve,gradientMap:Me,opaque:_.transparent===!1&&_.blending===Ms&&_.alphaToCoverage===!1,alphaMap:Ue,alphaTest:ue,alphaHash:re,combine:_.combine,mapUv:Ye&&v(_.map.channel),aoMapUv:Q&&v(_.aoMap.channel),lightMapUv:se&&v(_.lightMap.channel),bumpMapUv:$&&v(_.bumpMap.channel),normalMapUv:te&&v(_.normalMap.channel),displacementMapUv:fe&&v(_.displacementMap.channel),emissiveMapUv:ae&&v(_.emissiveMap.channel),metalnessMapUv:me&&v(_.metalnessMap.channel),roughnessMapUv:Qe&&v(_.roughnessMap.channel),anisotropyMapUv:Z&&v(_.anisotropyMap.channel),clearcoatMapUv:we&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:ge&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:et&&v(_.sheenRoughnessMap.channel),specularMapUv:ke&&v(_.specularMap.channel),specularColorMapUv:Te&&v(_.specularColorMap.channel),specularIntensityMapUv:st&&v(_.specularIntensityMap.channel),transmissionMapUv:F&&v(_.transmissionMap.channel),thicknessMapUv:ve&&v(_.thicknessMap.channel),alphaMapUv:Ue&&v(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(te||Je),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Ye||Ue),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Pe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:Ye&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:ae&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===jt,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Be&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&_.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const w in _.defines)S.push(w),S.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(M(S,_),y(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function M(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function y(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){const S=g[_.type];let w;if(S){const I=Un[S];w=pr.clone(I.uniforms)}else w=_.uniforms;return w}function T(_,S){let w;for(let I=0,N=h.length;I<N;I++){const O=h[I];if(O.cacheKey===S){w=O,++w.usedTimes;break}}return w===void 0&&(w=new pv(n,S,_,r),h.push(w)),w}function A(_){if(--_.usedTimes===0){const S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),_.destroy()}}function P(_){l.remove(_)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:C}}function _v(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Mv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ph(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Mv),i.length>1&&i.sort(d||ph),s.length>1&&s.sort(d||ph)}function h(){for(let u=e,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function yv(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new mh,n.set(i,[o])):s>=r.length?(o=new mh,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Sv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new xe};break;case"SpotLight":t={position:new U,direction:new U,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function bv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ev=0;function Tv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wv(n){const e=new Sv,t=bv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new pt,o=new pt;function a(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,y=0,x=0,T=0,A=0,P=0;c.sort(Tv);for(let _=0,S=c.length;_<S;_++){const w=c[_],I=w.color,N=w.intensity,O=w.distance,V=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=I.r*N,u+=I.g*N,d+=I.b*N;else if(w.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(w.sh.coefficients[W],N);P++}else if(w.isDirectionalLight){const W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const J=w.shadow,D=t.get(w);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,i.directionalShadow[f]=D,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=w.shadow.matrix,M++}i.directional[f]=W,f++}else if(w.isSpotLight){const W=e.get(w);W.position.setFromMatrixPosition(w.matrixWorld),W.color.copy(I).multiplyScalar(N),W.distance=O,W.coneCos=Math.cos(w.angle),W.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),W.decay=w.decay,i.spot[v]=W;const J=w.shadow;if(w.map&&(i.spotLightMap[T]=w.map,T++,J.updateMatrices(w),w.castShadow&&A++),i.spotLightMatrix[v]=J.matrix,w.castShadow){const D=t.get(w);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,i.spotShadow[v]=D,i.spotShadowMap[v]=V,x++}v++}else if(w.isRectAreaLight){const W=e.get(w);W.color.copy(I).multiplyScalar(N),W.halfWidth.set(w.width*.5,0,0),W.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=W,m++}else if(w.isPointLight){const W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),W.distance=w.distance,W.decay=w.decay,w.castShadow){const J=w.shadow,D=t.get(w);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,D.shadowCameraNear=J.camera.near,D.shadowCameraFar=J.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=w.shadow.matrix,y++}i.point[g]=W,g++}else if(w.isHemisphereLight){const W=e.get(w);W.skyColor.copy(w.color).multiplyScalar(N),W.groundColor.copy(w.groundColor).multiplyScalar(N),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==T||C.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=T,C.numLightProbes=P,i.version=Ev++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function gh(n){const e=new wv(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Av(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new gh(n),e.set(s,[a])):r>=o.length?(a=new gh(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Pv(n,e,t){let i=new kl;const s=new ce,r=new ce,o=new It,a=new Qd({depthPacking:Pf}),l=new ep,c={},h=t.maxTextureSize,u={[Si]:en,[en]:Si,[jt]:jt},d=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Rv,fragmentShader:Cv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ft;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new He(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nh;let p=this.type;this.render=function(A,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const _=n.getRenderTarget(),S=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ti),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=p!==Kn&&this.type===Kn,O=p===Kn&&this.type!==Kn;for(let V=0,W=A.length;V<W;V++){const J=A[V],D=J.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const ne=D.getFrameExtents();if(s.multiply(ne),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,D.mapSize.y=r.y)),D.map===null||N===!0||O===!0){const pe=this.type!==Kn?{minFilter:pn,magFilter:pn}:{};D.map!==null&&D.map.dispose(),D.map=new Ln(s.x,s.y,pe),D.map.texture.name=J.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();const ee=D.getViewportCount();for(let pe=0;pe<ee;pe++){const Pe=D.getViewport(pe);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),I.viewport(o),D.updateMatrices(J,pe),i=D.getFrustum(),x(P,C,D.camera,J,this.type)}D.isPointLightShadow!==!0&&this.type===Kn&&M(D,C),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,S,w)};function M(A,P){const C=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ln(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,C,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,C,f,v,null)}function y(A,P,C,_){let S=null;const w=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)S=w;else if(S=C.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const I=S.uuid,N=P.uuid;let O=c[I];O===void 0&&(O={},c[I]=O);let V=O[N];V===void 0&&(V=S.clone(),O[N]=V,P.addEventListener("dispose",T)),S=V}if(S.visible=P.visible,S.wireframe=P.wireframe,_===Kn?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=n.properties.get(S);I.light=C}return S}function x(A,P,C,_,S){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Kn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const N=e.update(A),O=A.material;if(Array.isArray(O)){const V=N.groups;for(let W=0,J=V.length;W<J;W++){const D=V[W],ne=O[D.materialIndex];if(ne&&ne.visible){const ee=y(A,ne,_,S);A.onBeforeShadow(n,A,P,C,N,ee,D),n.renderBufferDirect(C,null,N,ee,A,D),A.onAfterShadow(n,A,P,C,N,ee,D)}}}else if(O.visible){const V=y(A,O,_,S);A.onBeforeShadow(n,A,P,C,N,V,null),n.renderBufferDirect(C,null,N,V,A,null),A.onAfterShadow(n,A,P,C,N,V,null)}}const I=A.children;for(let N=0,O=I.length;N<O;N++)x(I[N],P,C,_,S)}function T(A){A.target.removeEventListener("dispose",T);for(const C in c){const _=c[C],S=A.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}const Lv={[Ra]:Ca,[Pa]:Ia,[La]:Ua,[Es]:Da,[Ca]:Ra,[Ia]:Pa,[Ua]:La,[Da]:Es};function Dv(n,e){function t(){let F=!1;const ve=new It;let Me=null;const Ue=new It(0,0,0,0);return{setMask:function(ue){Me!==ue&&!F&&(n.colorMask(ue,ue,ue,ue),Me=ue)},setLocked:function(ue){F=ue},setClear:function(ue,re,Be,it,Et){Et===!0&&(ue*=it,re*=it,Be*=it),ve.set(ue,re,Be,it),Ue.equals(ve)===!1&&(n.clearColor(ue,re,Be,it),Ue.copy(ve))},reset:function(){F=!1,Me=null,Ue.set(-1,0,0,0)}}}function i(){let F=!1,ve=!1,Me=null,Ue=null,ue=null;return{setReversed:function(re){if(ve!==re){const Be=e.get("EXT_clip_control");re?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ve=re;const it=ue;ue=null,this.setClear(it)}},getReversed:function(){return ve},setTest:function(re){re?ie(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(re){Me!==re&&!F&&(n.depthMask(re),Me=re)},setFunc:function(re){if(ve&&(re=Lv[re]),Ue!==re){switch(re){case Ra:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Pa:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case La:n.depthFunc(n.EQUAL);break;case Da:n.depthFunc(n.GEQUAL);break;case Ia:n.depthFunc(n.GREATER);break;case Ua:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=re}},setLocked:function(re){F=re},setClear:function(re){ue!==re&&(ve&&(re=1-re),n.clearDepth(re),ue=re)},reset:function(){F=!1,Me=null,Ue=null,ue=null,ve=!1}}}function s(){let F=!1,ve=null,Me=null,Ue=null,ue=null,re=null,Be=null,it=null,Et=null;return{setTest:function(gt){F||(gt?ie(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(gt){ve!==gt&&!F&&(n.stencilMask(gt),ve=gt)},setFunc:function(gt,Wn,In){(Me!==gt||Ue!==Wn||ue!==In)&&(n.stencilFunc(gt,Wn,In),Me=gt,Ue=Wn,ue=In)},setOp:function(gt,Wn,In){(re!==gt||Be!==Wn||it!==In)&&(n.stencilOp(gt,Wn,In),re=gt,Be=Wn,it=In)},setLocked:function(gt){F=gt},setClear:function(gt){Et!==gt&&(n.clearStencil(gt),Et=gt)},reset:function(){F=!1,ve=null,Me=null,Ue=null,ue=null,re=null,Be=null,it=null,Et=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,y=null,x=null,T=null,A=null,P=new xe(0,0,0),C=0,_=!1,S=null,w=null,I=null,N=null,O=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(D)[1]),W=J>=1):D.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),W=J>=2);let ne=null,ee={};const pe=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),Oe=new It().fromArray(pe),Xe=new It().fromArray(Pe);function qe(F,ve,Me,Ue){const ue=new Uint8Array(4),re=n.createTexture();n.bindTexture(F,re),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<Me;Be++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ve,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(ve+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return re}const K={};K[n.TEXTURE_2D]=qe(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(Es),$(!1),te(lc),ie(n.CULL_FACE),Q(ti);function ie(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function _e(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Ee(F,ve){return u[F]!==ve?(n.bindFramebuffer(F,ve),u[F]=ve,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ve),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ve),!0):!1}function ye(F,ve){let Me=f,Ue=!1;if(F){Me=d.get(ve),Me===void 0&&(Me=[],d.set(ve,Me));const ue=F.textures;if(Me.length!==ue.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Be=ue.length;re<Be;re++)Me[re]=n.COLOR_ATTACHMENT0+re;Me.length=ue.length,Ue=!0}}else Me[0]!==n.BACK&&(Me[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(Me)}function Ye(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const j={[Fi]:n.FUNC_ADD,[cf]:n.FUNC_SUBTRACT,[hf]:n.FUNC_REVERSE_SUBTRACT};j[uf]=n.MIN,j[ff]=n.MAX;const L={[df]:n.ZERO,[pf]:n.ONE,[mf]:n.SRC_COLOR,[wa]:n.SRC_ALPHA,[yf]:n.SRC_ALPHA_SATURATE,[_f]:n.DST_COLOR,[vf]:n.DST_ALPHA,[gf]:n.ONE_MINUS_SRC_COLOR,[Aa]:n.ONE_MINUS_SRC_ALPHA,[Mf]:n.ONE_MINUS_DST_COLOR,[xf]:n.ONE_MINUS_DST_ALPHA,[Sf]:n.CONSTANT_COLOR,[bf]:n.ONE_MINUS_CONSTANT_COLOR,[Ef]:n.CONSTANT_ALPHA,[Tf]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(F,ve,Me,Ue,ue,re,Be,it,Et,gt){if(F===ti){v===!0&&(_e(n.BLEND),v=!1);return}if(v===!1&&(ie(n.BLEND),v=!0),F!==lf){if(F!==m||gt!==_){if((p!==Fi||x!==Fi)&&(n.blendEquation(n.FUNC_ADD),p=Fi,x=Fi),gt)switch(F){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gi:n.blendFunc(n.ONE,n.ONE);break;case cc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,y=null,T=null,A=null,P.set(0,0,0),C=0,m=F,_=gt}return}ue=ue||ve,re=re||Me,Be=Be||Ue,(ve!==p||ue!==x)&&(n.blendEquationSeparate(j[ve],j[ue]),p=ve,x=ue),(Me!==M||Ue!==y||re!==T||Be!==A)&&(n.blendFuncSeparate(L[Me],L[Ue],L[re],L[Be]),M=Me,y=Ue,T=re,A=Be),(it.equals(P)===!1||Et!==C)&&(n.blendColor(it.r,it.g,it.b,Et),P.copy(it),C=Et),m=F,_=!1}function se(F,ve){F.side===jt?_e(n.CULL_FACE):ie(n.CULL_FACE);let Me=F.side===en;ve&&(Me=!Me),$(Me),F.blending===Ms&&F.transparent===!1?Q(ti):Q(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Ue=F.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ae(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(F){S!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),S=F)}function te(F){F!==of?(ie(n.CULL_FACE),F!==w&&(F===lc?n.cullFace(n.BACK):F===af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),w=F}function fe(F){F!==I&&(W&&n.lineWidth(F),I=F)}function ae(F,ve,Me){F?(ie(n.POLYGON_OFFSET_FILL),(N!==ve||O!==Me)&&(n.polygonOffset(ve,Me),N=ve,O=Me)):_e(n.POLYGON_OFFSET_FILL)}function me(F){F?ie(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function Qe(F){F===void 0&&(F=n.TEXTURE0+V-1),ne!==F&&(n.activeTexture(F),ne=F)}function Je(F,ve,Me){Me===void 0&&(ne===null?Me=n.TEXTURE0+V-1:Me=ne);let Ue=ee[Me];Ue===void 0&&(Ue={type:void 0,texture:void 0},ee[Me]=Ue),(Ue.type!==F||Ue.texture!==ve)&&(ne!==Me&&(n.activeTexture(Me),ne=Me),n.bindTexture(F,ve||K[F]),Ue.type=F,Ue.texture=ve)}function R(){const F=ee[ne];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(F){Oe.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Oe.copy(F))}function et(F){Xe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Xe.copy(F))}function ke(F,ve){let Me=c.get(ve);Me===void 0&&(Me=new WeakMap,c.set(ve,Me));let Ue=Me.get(F);Ue===void 0&&(Ue=n.getUniformBlockIndex(ve,F.name),Me.set(F,Ue))}function Te(F,ve){const Ue=c.get(ve).get(F);l.get(ve)!==Ue&&(n.uniformBlockBinding(ve,Ue,F.__bindingPointIndex),l.set(ve,Ue))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ne=null,ee={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,y=null,x=null,T=null,A=null,P=new xe(0,0,0),C=0,_=!1,S=null,w=null,I=null,N=null,O=null,Oe.set(0,0,n.canvas.width,n.canvas.height),Xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:_e,bindFramebuffer:Ee,drawBuffers:ye,useProgram:Ye,setBlending:Q,setMaterial:se,setFlipSided:$,setCullFace:te,setLineWidth:fe,setPolygonOffset:ae,setScissorTest:me,activeTexture:Qe,bindTexture:Je,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:De,texImage3D:he,updateUBOMapping:ke,uniformBlockBinding:Te,texStorage2D:ge,texStorage3D:Fe,texSubImage2D:Y,texSubImage3D:oe,compressedTexSubImage2D:Z,compressedTexSubImage3D:we,scissor:Re,viewport:et,reset:st}}function Iv(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):xo("canvas")}function v(R,b,G){let Y=1;const oe=Je(R);if((oe.width>G||oe.height>G)&&(Y=G/Math.max(oe.width,oe.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(Y*oe.width),we=Math.floor(Y*oe.height);u===void 0&&(u=g(Z,we));const ge=b?g(Z,we):u;return ge.width=Z,ge.height=we,ge.getContext("2d").drawImage(R,0,0,Z,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Z+"x"+we+")."),ge}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,b,G,Y,oe=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=b;if(b===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),b===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),b===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),b===n.RGBA){const we=oe?go:ft.getTransfer(Y);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=we===vt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(R,b){let G;return R?b===null||b===Wi||b===hr?G=n.DEPTH24_STENCIL8:b===On?G=n.DEPTH32F_STENCIL8:b===cr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Wi||b===hr?G=n.DEPTH_COMPONENT24:b===On?G=n.DEPTH_COMPONENT32F:b===cr&&(G=n.DEPTH_COMPONENT16),G}function T(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==zn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){const b=R.target;b.removeEventListener("dispose",A),C(b),b.isVideoTexture&&h.delete(b)}function P(R){const b=R.target;b.removeEventListener("dispose",P),S(b)}function C(R){const b=i.get(R);if(b.__webglInit===void 0)return;const G=R.source,Y=d.get(G);if(Y){const oe=Y[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&_(R),Object.keys(Y).length===0&&d.delete(G)}i.remove(R)}function _(R){const b=i.get(R);n.deleteTexture(b.__webglTexture);const G=R.source,Y=d.get(G);delete Y[b.__cacheKey],o.memory.textures--}function S(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let oe=0;oe<b.__webglFramebuffer[Y].length;oe++)n.deleteFramebuffer(b.__webglFramebuffer[Y][oe]);else n.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)n.deleteFramebuffer(b.__webglFramebuffer[Y]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=R.textures;for(let Y=0,oe=G.length;Y<oe;Y++){const Z=i.get(G[Y]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(G[Y])}i.remove(R)}let w=0;function I(){w=0}function N(){const R=w;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),w+=1,R}function O(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function V(R,b){const G=i.get(R);if(R.isVideoTexture&&me(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,R,b);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function W(R,b){const G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){K(G,R,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function J(R,b){const G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){K(G,R,b);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function D(R,b){const G=i.get(R);if(R.version>0&&G.__version!==R.version){ie(G,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}const ne={[As]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[za]:n.MIRRORED_REPEAT},ee={[pn]:n.NEAREST,[Rf]:n.NEAREST_MIPMAP_NEAREST,[Er]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[Fo]:n.LINEAR_MIPMAP_NEAREST,[Hi]:n.LINEAR_MIPMAP_LINEAR},pe={[Df]:n.NEVER,[Of]:n.ALWAYS,[If]:n.LESS,[Qh]:n.LEQUAL,[Uf]:n.EQUAL,[zf]:n.GEQUAL,[Nf]:n.GREATER,[Ff]:n.NOTEQUAL};function Pe(R,b){if(b.type===On&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===zn||b.magFilter===Fo||b.magFilter===Er||b.magFilter===Hi||b.minFilter===zn||b.minFilter===Fo||b.minFilter===Er||b.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ne[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ne[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ne[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ee[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ee[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,pe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==Er&&b.minFilter!==Hi||b.type===On&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Oe(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));const Y=b.source;let oe=d.get(Y);oe===void 0&&(oe={},d.set(Y,oe));const Z=O(b);if(Z!==R.__cacheKey){oe[Z]===void 0&&(oe[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),oe[Z].usedTimes++;const we=oe[R.__cacheKey];we!==void 0&&(oe[R.__cacheKey].usedTimes--,we.usedTimes===0&&_(b)),R.__cacheKey=Z,R.__webglTexture=oe[Z].texture}return G}function Xe(R,b,G){return Math.floor(Math.floor(R/G)/b)}function qe(R,b,G,Y){const Z=R.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,G,Y,b.data);else{Z.sort((he,Re)=>he.start-Re.start);let we=0;for(let he=1;he<Z.length;he++){const Re=Z[we],et=Z[he],ke=Re.start+Re.count,Te=Xe(et.start,b.width,4),st=Xe(Re.start,b.width,4);et.start<=ke+1&&Te===st&&Xe(et.start+et.count-1,b.width,4)===Te?Re.count=Math.max(Re.count,et.start+et.count-Re.start):(++we,Z[we]=et)}Z.length=we+1;const ge=n.getParameter(n.UNPACK_ROW_LENGTH),Fe=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let he=0,Re=Z.length;he<Re;he++){const et=Z[he],ke=Math.floor(et.start/4),Te=Math.ceil(et.count/4),st=ke%b.width,F=Math.floor(ke/b.width),ve=Te,Me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,st),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,st,F,ve,Me,G,Y,b.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function K(R,b,G){let Y=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=n.TEXTURE_3D);const oe=Oe(R,b),Z=b.source;t.bindTexture(Y,R.__webglTexture,n.TEXTURE0+G);const we=i.get(Z);if(Z.version!==we.__version||oe===!0){t.activeTexture(n.TEXTURE0+G);const ge=ft.getPrimaries(ft.workingColorSpace),Fe=b.colorSpace===vi?null:ft.getPrimaries(b.colorSpace),De=b.colorSpace===vi||ge===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let he=v(b.image,!1,s.maxTextureSize);he=Qe(b,he);const Re=r.convert(b.format,b.colorSpace),et=r.convert(b.type);let ke=y(b.internalFormat,Re,et,b.colorSpace,b.isVideoTexture);Pe(Y,b);let Te;const st=b.mipmaps,F=b.isVideoTexture!==!0,ve=we.__version===void 0||oe===!0,Me=Z.dataReady,Ue=T(b,he);if(b.isDepthTexture)ke=x(b.format===fr,b.type),ve&&(F?t.texStorage2D(n.TEXTURE_2D,1,ke,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,ke,he.width,he.height,0,Re,et,null));else if(b.isDataTexture)if(st.length>0){F&&ve&&t.texStorage2D(n.TEXTURE_2D,Ue,ke,st[0].width,st[0].height);for(let ue=0,re=st.length;ue<re;ue++)Te=st[ue],F?Me&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Te.width,Te.height,Re,et,Te.data):t.texImage2D(n.TEXTURE_2D,ue,ke,Te.width,Te.height,0,Re,et,Te.data);b.generateMipmaps=!1}else F?(ve&&t.texStorage2D(n.TEXTURE_2D,Ue,ke,he.width,he.height),Me&&qe(b,he,Re,et)):t.texImage2D(n.TEXTURE_2D,0,ke,he.width,he.height,0,Re,et,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,ke,st[0].width,st[0].height,he.depth);for(let ue=0,re=st.length;ue<re;ue++)if(Te=st[ue],b.format!==Cn)if(Re!==null)if(F){if(Me)if(b.layerUpdates.size>0){const Be=Yc(Te.width,Te.height,b.format,b.type);for(const it of b.layerUpdates){const Et=Te.data.subarray(it*Be/Te.data.BYTES_PER_ELEMENT,(it+1)*Be/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,it,Te.width,Te.height,1,Re,Et)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Te.width,Te.height,he.depth,Re,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,ke,Te.width,Te.height,he.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Te.width,Te.height,he.depth,Re,et,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,ke,Te.width,Te.height,he.depth,0,Re,et,Te.data)}else{F&&ve&&t.texStorage2D(n.TEXTURE_2D,Ue,ke,st[0].width,st[0].height);for(let ue=0,re=st.length;ue<re;ue++)Te=st[ue],b.format!==Cn?Re!==null?F?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Te.width,Te.height,Re,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,ke,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Me&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Te.width,Te.height,Re,et,Te.data):t.texImage2D(n.TEXTURE_2D,ue,ke,Te.width,Te.height,0,Re,et,Te.data)}else if(b.isDataArrayTexture)if(F){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,ke,he.width,he.height,he.depth),Me)if(b.layerUpdates.size>0){const ue=Yc(he.width,he.height,b.format,b.type);for(const re of b.layerUpdates){const Be=he.data.subarray(re*ue/he.data.BYTES_PER_ELEMENT,(re+1)*ue/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,he.width,he.height,1,Re,et,Be)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Re,et,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,he.width,he.height,he.depth,0,Re,et,he.data);else if(b.isData3DTexture)F?(ve&&t.texStorage3D(n.TEXTURE_3D,Ue,ke,he.width,he.height,he.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Re,et,he.data)):t.texImage3D(n.TEXTURE_3D,0,ke,he.width,he.height,he.depth,0,Re,et,he.data);else if(b.isFramebufferTexture){if(ve)if(F)t.texStorage2D(n.TEXTURE_2D,Ue,ke,he.width,he.height);else{let ue=he.width,re=he.height;for(let Be=0;Be<Ue;Be++)t.texImage2D(n.TEXTURE_2D,Be,ke,ue,re,0,Re,et,null),ue>>=1,re>>=1}}else if(st.length>0){if(F&&ve){const ue=Je(st[0]);t.texStorage2D(n.TEXTURE_2D,Ue,ke,ue.width,ue.height)}for(let ue=0,re=st.length;ue<re;ue++)Te=st[ue],F?Me&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Re,et,Te):t.texImage2D(n.TEXTURE_2D,ue,ke,Re,et,Te);b.generateMipmaps=!1}else if(F){if(ve){const ue=Je(he);t.texStorage2D(n.TEXTURE_2D,Ue,ke,ue.width,ue.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,et,he)}else t.texImage2D(n.TEXTURE_2D,0,ke,Re,et,he);m(b)&&p(Y),we.__version=Z.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ie(R,b,G){if(b.image.length!==6)return;const Y=Oe(R,b),oe=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);const Z=i.get(oe);if(oe.version!==Z.__version||Y===!0){t.activeTexture(n.TEXTURE0+G);const we=ft.getPrimaries(ft.workingColorSpace),ge=b.colorSpace===vi?null:ft.getPrimaries(b.colorSpace),Fe=b.colorSpace===vi||we===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const De=b.isCompressedTexture||b.image[0].isCompressedTexture,he=b.image[0]&&b.image[0].isDataTexture,Re=[];for(let re=0;re<6;re++)!De&&!he?Re[re]=v(b.image[re],!0,s.maxCubemapSize):Re[re]=he?b.image[re].image:b.image[re],Re[re]=Qe(b,Re[re]);const et=Re[0],ke=r.convert(b.format,b.colorSpace),Te=r.convert(b.type),st=y(b.internalFormat,ke,Te,b.colorSpace),F=b.isVideoTexture!==!0,ve=Z.__version===void 0||Y===!0,Me=oe.dataReady;let Ue=T(b,et);Pe(n.TEXTURE_CUBE_MAP,b);let ue;if(De){F&&ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,st,et.width,et.height);for(let re=0;re<6;re++){ue=Re[re].mipmaps;for(let Be=0;Be<ue.length;Be++){const it=ue[Be];b.format!==Cn?ke!==null?F?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,0,0,it.width,it.height,ke,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,st,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,0,0,it.width,it.height,ke,Te,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,st,it.width,it.height,0,ke,Te,it.data)}}}else{if(ue=b.mipmaps,F&&ve){ue.length>0&&Ue++;const re=Je(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,st,re.width,re.height)}for(let re=0;re<6;re++)if(he){F?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Re[re].width,Re[re].height,ke,Te,Re[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,st,Re[re].width,Re[re].height,0,ke,Te,Re[re].data);for(let Be=0;Be<ue.length;Be++){const Et=ue[Be].image[re].image;F?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,0,0,Et.width,Et.height,ke,Te,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,st,Et.width,Et.height,0,ke,Te,Et.data)}}else{F?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ke,Te,Re[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,st,ke,Te,Re[re]);for(let Be=0;Be<ue.length;Be++){const it=ue[Be];F?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,0,0,ke,Te,it.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,st,ke,Te,it.image[re])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),Z.__version=oe.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function _e(R,b,G,Y,oe,Z){const we=r.convert(G.format,G.colorSpace),ge=r.convert(G.type),Fe=y(G.internalFormat,we,ge,G.colorSpace),De=i.get(b),he=i.get(G);if(he.__renderTarget=b,!De.__hasExternalTextures){const Re=Math.max(1,b.width>>Z),et=Math.max(1,b.height>>Z);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,Z,Fe,Re,et,b.depth,0,we,ge,null):t.texImage2D(oe,Z,Fe,Re,et,0,we,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ae(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,oe,he.__webglTexture,0,fe(b)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,oe,he.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(R,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){const Y=b.depthTexture,oe=Y&&Y.isDepthTexture?Y.type:null,Z=x(b.stencilBuffer,oe),we=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=fe(b);ae(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,Z,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,Z,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Z,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,R)}else{const Y=b.textures;for(let oe=0;oe<Y.length;oe++){const Z=Y[oe],we=r.convert(Z.format,Z.colorSpace),ge=r.convert(Z.type),Fe=y(Z.internalFormat,we,ge,Z.colorSpace),De=fe(b);G&&ae(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Fe,b.width,b.height):ae(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Fe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);const oe=Y.__webglTexture,Z=fe(b);if(b.depthTexture.format===ur)ae(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(b.depthTexture.format===fr)ae(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ye(R){const b=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const Y=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",oe)};Y.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=Y}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Y=R.texture.mipmaps;Y&&Y.length>0?ye(b.__webglFramebuffer[0],R):ye(b.__webglFramebuffer,R)}else if(G){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=n.createRenderbuffer(),Ee(b.__webglDepthbuffer[Y],R,!1);else{const oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Z)}}else{const Y=R.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ee(b.__webglDepthbuffer,R,!1);else{const oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function j(R,b,G){const Y=i.get(R);b!==void 0&&_e(Y.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ye(R)}function L(R){const b=R.texture,G=i.get(R),Y=i.get(b);R.addEventListener("dispose",P);const oe=R.textures,Z=R.isWebGLCubeRenderTarget===!0,we=oe.length>1;if(we||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=b.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[ge]=[];for(let Fe=0;Fe<b.mipmaps.length;Fe++)G.__webglFramebuffer[ge][Fe]=n.createFramebuffer()}else G.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ge=0;ge<b.mipmaps.length;ge++)G.__webglFramebuffer[ge]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(we)for(let ge=0,Fe=oe.length;ge<Fe;ge++){const De=i.get(oe[ge]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ae(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ge=0;ge<oe.length;ge++){const Fe=oe[ge];G.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ge]);const De=r.convert(Fe.format,Fe.colorSpace),he=r.convert(Fe.type),Re=y(Fe.internalFormat,De,he,Fe.colorSpace,R.isXRRenderTarget===!0),et=fe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,Re,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,G.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,b);for(let ge=0;ge<6;ge++)if(b.mipmaps&&b.mipmaps.length>0)for(let Fe=0;Fe<b.mipmaps.length;Fe++)_e(G.__webglFramebuffer[ge][Fe],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe);else _e(G.__webglFramebuffer[ge],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ge=0,Fe=oe.length;ge<Fe;ge++){const De=oe[ge],he=i.get(De);let Re=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Re=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Re,he.__webglTexture),Pe(Re,De),_e(G.__webglFramebuffer,R,De,n.COLOR_ATTACHMENT0+ge,Re,0),m(De)&&p(Re)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,Y.__webglTexture),Pe(ge,b),b.mipmaps&&b.mipmaps.length>0)for(let Fe=0;Fe<b.mipmaps.length;Fe++)_e(G.__webglFramebuffer[Fe],R,b,n.COLOR_ATTACHMENT0,ge,Fe);else _e(G.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,ge,0);m(b)&&p(ge),t.unbindTexture()}R.depthBuffer&&Ye(R)}function Q(R){const b=R.textures;for(let G=0,Y=b.length;G<Y;G++){const oe=b[G];if(m(oe)){const Z=M(R),we=i.get(oe).__webglTexture;t.bindTexture(Z,we),p(Z),t.unbindTexture()}}}const se=[],$=[];function te(R){if(R.samples>0){if(ae(R)===!1){const b=R.textures,G=R.width,Y=R.height;let oe=n.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(R),ge=b.length>1;if(ge)for(let De=0;De<b.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);const Fe=R.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let De=0;De<b.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[De]);const he=i.get(b[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,G,Y,0,0,G,Y,oe,n.NEAREST),l===!0&&(se.length=0,$.length=0,se.push(n.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(se.push(Z),$.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let De=0;De<b.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,we.__webglColorRenderbuffer[De]);const he=i.get(b[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function fe(R){return Math.min(s.maxSamples,R.samples)}function ae(R){const b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function me(R){const b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Qe(R,b){const G=R.colorSpace,Y=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Rs&&G!==vi&&(ft.getTransfer(G)===vt?(Y!==Cn||oe!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=D,this.rebindTextures=j,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ae}function Uv(n,e){function t(i,s=vi){let r;const o=ft.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Ll)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$h)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xh)return n.BYTE;if(i===qh)return n.SHORT;if(i===cr)return n.UNSIGNED_SHORT;if(i===Pl)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===ni)return n.HALF_FLOAT;if(i===Zh)return n.ALPHA;if(i===Kh)return n.RGB;if(i===Cn)return n.RGBA;if(i===ur)return n.DEPTH_COMPONENT;if(i===fr)return n.DEPTH_STENCIL;if(i===Il)return n.RED;if(i===Ul)return n.RED_INTEGER;if(i===Jh)return n.RG;if(i===Nl)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===lo||i===co||i===ho||i===uo)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oa||i===Ba||i===ka||i===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ga||i===Va||i===Wa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ga||i===Va)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wa)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xa||i===qa||i===Ya||i===$a||i===Za||i===Ka||i===Ja||i===ja||i===Qa||i===el||i===tl||i===nl||i===il||i===sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xa)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qa)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ya)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$a)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Za)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ka)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ja)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ja)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qa)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===el)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===il)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rl||i===ol||i===al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===rl)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ll||i===cl||i===hl||i===ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`;class zv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new mu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yt({vertexShader:Nv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ov extends Fs{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new zv,p={},M=t.getContextAttributes();let y=null,x=null;const T=[],A=[],P=new ce;let C=null;const _=new yn;_.viewport=new It;const S=new yn;S.viewport=new It;const w=[_,S],I=new sp;let N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=T[K];return ie===void 0&&(ie=new ra,T[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=T[K];return ie===void 0&&(ie=new ra,T[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=T[K];return ie===void 0&&(ie=new ra,T[K]=ie),ie.getHandSpace()};function V(K){const ie=A.indexOf(K.inputSource);if(ie===-1)return;const _e=T[ie];_e!==void 0&&(_e.update(K.inputSource,K.frame,c||o),_e.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",J);for(let K=0;K<T.length;K++){const ie=A[K];ie!==null&&(A[K]=null,T[K].disconnect(ie))}N=null,O=null,m.reset();for(const K in p)delete p[K];e.setRenderTarget(y),f=null,d=null,u=null,s=null,x=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",W),s.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ee=null,ye=null;M.depth&&(ye=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?fr:ur,Ee=M.stencil?hr:Wi);const Ye={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Ln(d.textureWidth,d.textureHeight,{format:Cn,type:Gn,depthTexture:new pu(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ln(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(K){for(let ie=0;ie<K.removed.length;ie++){const _e=K.removed[ie],Ee=A.indexOf(_e);Ee>=0&&(A[Ee]=null,T[Ee].disconnect(_e))}for(let ie=0;ie<K.added.length;ie++){const _e=K.added[ie];let Ee=A.indexOf(_e);if(Ee===-1){for(let Ye=0;Ye<T.length;Ye++)if(Ye>=A.length){A.push(_e),Ee=Ye;break}else if(A[Ye]===null){A[Ye]=_e,Ee=Ye;break}if(Ee===-1)break}const ye=T[Ee];ye&&ye.connect(_e)}}const D=new U,ne=new U;function ee(K,ie,_e){D.setFromMatrixPosition(ie.matrixWorld),ne.setFromMatrixPosition(_e.matrixWorld);const Ee=D.distanceTo(ne),ye=ie.projectionMatrix.elements,Ye=_e.projectionMatrix.elements,j=ye[14]/(ye[10]-1),L=ye[14]/(ye[10]+1),Q=(ye[9]+1)/ye[5],se=(ye[9]-1)/ye[5],$=(ye[8]-1)/ye[0],te=(Ye[8]+1)/Ye[0],fe=j*$,ae=j*te,me=Ee/(-$+te),Qe=me*-$;if(ie.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Qe),K.translateZ(me),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ye[10]===-1)K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Je=j+me,R=L+me,b=fe-Qe,G=ae+(Ee-Qe),Y=Q*L/R*Je,oe=se*L/R*Je;K.projectionMatrix.makePerspective(b,G,Y,oe,Je,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function pe(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ie=K.near,_e=K.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),I.near=S.near=_.near=ie,I.far=S.far=_.far=_e,(N!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,O=I.far),I.layers.mask=K.layers.mask|6,_.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const Ee=K.parent,ye=I.cameras;pe(I,Ee);for(let Ye=0;Ye<ye.length;Ye++)pe(ye[Ye],Ee);ye.length===2?ee(I,_,S):I.projectionMatrix.copy(_.projectionMatrix),Pe(K,I,Ee)};function Pe(K,ie,_e){_e===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(_e.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=dl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return p[K]};let Oe=null;function Xe(K,ie){if(h=ie.getViewerPose(c||o),g=ie,h!==null){const _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ee=!1;_e.length!==I.cameras.length&&(I.cameras.length=0,Ee=!0);for(let L=0;L<_e.length;L++){const Q=_e[L];let se=null;if(f!==null)se=f.getViewport(Q);else{const te=u.getViewSubImage(d,Q);se=te.viewport,L===0&&(e.setRenderTargetTextures(x,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(x))}let $=w[L];$===void 0&&($=new yn,$.layers.enable(L),$.viewport=new It,w[L]=$),$.matrix.fromArray(Q.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Q.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(se.x,se.y,se.width,se.height),L===0&&(I.matrix.copy($.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ee===!0&&I.cameras.push($)}const ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const L=u.getDepthInformation(_e[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let L=0;L<_e.length;L++){const Q=_e[L].camera;if(Q){let se=p[Q];se||(se=new mu,p[Q]=se);const $=u.getCameraImage(Q);se.sourceTexture=$}}}}for(let _e=0;_e<T.length;_e++){const Ee=A[_e],ye=T[_e];Ee!==null&&ye!==void 0&&ye.update(Ee,ie,c||o)}Oe&&Oe(K,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}const qe=new wu;qe.setAnimationLoop(Xe),this.setAnimationLoop=function(K){Oe=K},this.dispose=function(){}}}const Pi=new on,Bv=new pt;function kv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,au(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),y=M.envMap,x=M.envMapRotation;y&&(m.envMap.value=y,Pi.copy(x),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(Pi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hv(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const x=y.program;i.uniformBlockBinding(M,x)}function c(M,y){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));const T=y.program;i.updateUBOMapping(M,T);const A=e.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){const y=u();M.__bindingPointIndex=y;const x=n.createBuffer(),T=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=s[M.id],x=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,P=x.length;A<P;A++){const C=Array.isArray(x[A])?x[A]:[x[A]];for(let _=0,S=C.length;_<S;_++){const w=C[_];if(f(w,A,_,T)===!0){const I=w.__offset,N=Array.isArray(w.value)?w.value:[w.value];let O=0;for(let V=0;V<N.length;V++){const W=N[V],J=v(W);typeof W=="number"||typeof W=="boolean"?(w.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,I+O,w.__data)):W.isMatrix3?(w.__data[0]=W.elements[0],w.__data[1]=W.elements[1],w.__data[2]=W.elements[2],w.__data[3]=0,w.__data[4]=W.elements[3],w.__data[5]=W.elements[4],w.__data[6]=W.elements[5],w.__data[7]=0,w.__data[8]=W.elements[6],w.__data[9]=W.elements[7],w.__data[10]=W.elements[8],w.__data[11]=0):(W.toArray(w.__data,O),O+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,y,x,T){const A=M.value,P=y+"_"+x;if(T[P]===void 0)return typeof A=="number"||typeof A=="boolean"?T[P]=A:T[P]=A.clone(),!0;{const C=T[P];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return T[P]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(M){const y=M.uniforms;let x=0;const T=16;for(let P=0,C=y.length;P<C;P++){const _=Array.isArray(y[P])?y[P]:[y[P]];for(let S=0,w=_.length;S<w;S++){const I=_[S],N=Array.isArray(I.value)?I.value:[I.value];for(let O=0,V=N.length;O<V;O++){const W=N[O],J=v(W),D=x%T,ne=D%J.boundary,ee=D+ne;x+=ne,ee!==0&&T-ee<J.storage&&(x+=T-ee),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=J.storage}}}const A=x%T;return A>0&&(x+=T-A),M.__size=x,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Gv{constructor(e={}){const{canvas:t=Hf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=rn;let A=0,P=0,C=null,_=-1,S=null;const w=new It,I=new It;let N=null;const O=new xe(0);let V=0,W=t.width,J=t.height,D=1,ne=null,ee=null;const pe=new It(0,0,W,J),Pe=new It(0,0,W,J);let Oe=!1;const Xe=new kl;let qe=!1,K=!1;const ie=new pt,_e=new U,Ee=new It,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function j(){return C===null?D:1}let L=i;function Q(E,B){return t.getContext(E,B)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Rl}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ue,!1),L===null){const B="webgl2";if(L=Q(B,E),L===null)throw Q(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let se,$,te,fe,ae,me,Qe,Je,R,b,G,Y,oe,Z,we,ge,Fe,De,he,Re,et,ke,Te,st;function F(){se=new jm(L),se.init(),ke=new Uv(L,se),$=new Xm(L,se,e,ke),te=new Dv(L,se),$.reversedDepthBuffer&&d&&te.buffers.depth.setReversed(!0),fe=new tg(L),ae=new _v,me=new Iv(L,se,te,ae,$,ke,fe),Qe=new Ym(x),Je=new Jm(x),R=new ap(L),Te=new Vm(L,R),b=new Qm(L,R,fe,Te),G=new ig(L,b,R,fe),he=new ng(L,$,me),ge=new qm(ae),Y=new xv(x,Qe,Je,se,$,Te,ge),oe=new kv(x,ae),Z=new yv,we=new Av(se),De=new Gm(x,Qe,Je,te,G,f,l),Fe=new Pv(x,G,$),st=new Hv(L,fe,$,te),Re=new Wm(L,se,fe),et=new eg(L,se,fe),fe.programs=Y.programs,x.capabilities=$,x.extensions=se,x.properties=ae,x.renderLists=Z,x.shadowMap=Fe,x.state=te,x.info=fe}F();const ve=new Ov(x,L);this.xr=ve,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(E){E!==void 0&&(D=E,this.setSize(W,J,!1))},this.getSize=function(E){return E.set(W,J)},this.setSize=function(E,B,X=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,J=B,t.width=Math.floor(E*D),t.height=Math.floor(B*D),X===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(W*D,J*D).floor()},this.setDrawingBufferSize=function(E,B,X){W=E,J=B,D=X,t.width=Math.floor(E*X),t.height=Math.floor(B*X),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(pe)},this.setViewport=function(E,B,X,q){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,B,X,q),te.viewport(w.copy(pe).multiplyScalar(D).round())},this.getScissor=function(E){return E.copy(Pe)},this.setScissor=function(E,B,X,q){E.isVector4?Pe.set(E.x,E.y,E.z,E.w):Pe.set(E,B,X,q),te.scissor(I.copy(Pe).multiplyScalar(D).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(E){te.setScissorTest(Oe=E)},this.setOpaqueSort=function(E){ne=E},this.setTransparentSort=function(E){ee=E},this.getClearColor=function(E){return E.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,X=!0){let q=0;if(E){let H=!1;if(C!==null){const de=C.texture.format;H=de===Fl||de===Nl||de===Ul}if(H){const de=C.texture.type,Ae=de===Gn||de===Wi||de===cr||de===hr||de===Ll||de===Dl,ze=De.getClearColor(),Ie=De.getClearAlpha(),je=ze.r,tt=ze.g,Ve=ze.b;Ae?(g[0]=je,g[1]=tt,g[2]=Ve,g[3]=Ie,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=je,v[1]=tt,v[2]=Ve,v[3]=Ie,L.clearBufferiv(L.COLOR,0,v))}else q|=L.COLOR_BUFFER_BIT}B&&(q|=L.DEPTH_BUFFER_BIT),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),De.dispose(),Z.dispose(),we.dispose(),ae.dispose(),Qe.dispose(),Je.dispose(),G.dispose(),Te.dispose(),st.dispose(),Y.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",In),ve.removeEventListener("sessionend",nc),bi.stop()};function Me(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=fe.autoReset,B=Fe.enabled,X=Fe.autoUpdate,q=Fe.needsUpdate,H=Fe.type;F(),fe.autoReset=E,Fe.enabled=B,Fe.autoUpdate=X,Fe.needsUpdate=q,Fe.type=H}function ue(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function re(E){const B=E.target;B.removeEventListener("dispose",re),Be(B)}function Be(E){it(E),ae.remove(E)}function it(E){const B=ae.get(E).programs;B!==void 0&&(B.forEach(function(X){Y.releaseProgram(X)}),E.isShaderMaterial&&Y.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,X,q,H,de){B===null&&(B=ye);const Ae=H.isMesh&&H.matrixWorld.determinant()<0,ze=Qu(E,B,X,q,H);te.setMaterial(q,Ae);let Ie=X.index,je=1;if(q.wireframe===!0){if(Ie=b.getWireframeAttribute(X),Ie===void 0)return;je=2}const tt=X.drawRange,Ve=X.attributes.position;let ht=tt.start*je,Mt=(tt.start+tt.count)*je;de!==null&&(ht=Math.max(ht,de.start*je),Mt=Math.min(Mt,(de.start+de.count)*je)),Ie!==null?(ht=Math.max(ht,0),Mt=Math.min(Mt,Ie.count)):Ve!=null&&(ht=Math.max(ht,0),Mt=Math.min(Mt,Ve.count));const Dt=Mt-ht;if(Dt<0||Dt===1/0)return;Te.setup(H,q,ze,X,Ie);let wt,bt=Re;if(Ie!==null&&(wt=R.get(Ie),bt=et,bt.setIndex(wt)),H.isMesh)q.wireframe===!0?(te.setLineWidth(q.wireframeLinewidth*j()),bt.setMode(L.LINES)):bt.setMode(L.TRIANGLES);else if(H.isLine){let Ze=q.linewidth;Ze===void 0&&(Ze=1),te.setLineWidth(Ze*j()),H.isLineSegments?bt.setMode(L.LINES):H.isLineLoop?bt.setMode(L.LINE_LOOP):bt.setMode(L.LINE_STRIP)}else H.isPoints?bt.setMode(L.POINTS):H.isSprite&&bt.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))bt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ze=H._multiDrawStarts,Ct=H._multiDrawCounts,dt=H._multiDrawCount,an=Ie?R.get(Ie).bytesPerElement:1,Ki=ae.get(q).currentProgram.getUniforms();for(let ln=0;ln<dt;ln++)Ki.setValue(L,"_gl_DrawID",ln),bt.render(Ze[ln]/an,Ct[ln])}else if(H.isInstancedMesh)bt.renderInstances(ht,Dt,H.count);else if(X.isInstancedBufferGeometry){const Ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ct=Math.min(X.instanceCount,Ze);bt.renderInstances(ht,Dt,Ct)}else bt.render(ht,Dt)};function Et(E,B,X){E.transparent===!0&&E.side===jt&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,br(E,B,X),E.side=Si,E.needsUpdate=!0,br(E,B,X),E.side=jt):br(E,B,X)}this.compile=function(E,B,X=null){X===null&&(X=E),p=we.get(X),p.init(B),y.push(p),X.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==X&&E.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const q=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const de=H.material;if(de)if(Array.isArray(de))for(let Ae=0;Ae<de.length;Ae++){const ze=de[Ae];Et(ze,X,H),q.add(ze)}else Et(de,X,H),q.add(de)}),p=y.pop(),q},this.compileAsync=function(E,B,X=null){const q=this.compile(E,B,X);return new Promise(H=>{function de(){if(q.forEach(function(Ae){ae.get(Ae).currentProgram.isReady()&&q.delete(Ae)}),q.size===0){H(E);return}setTimeout(de,10)}se.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let gt=null;function Wn(E){gt&&gt(E)}function In(){bi.stop()}function nc(){bi.start()}const bi=new wu;bi.setAnimationLoop(Wn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(E){gt=E,ve.setAnimationLoop(E),E===null?bi.stop():bi.start()},ve.addEventListener("sessionstart",In),ve.addEventListener("sessionend",nc),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(B),B=ve.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,B,C),p=we.get(E,y.length),p.init(B),y.push(p),ie.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Xe.setFromProjectionMatrix(ie,Bn,B.reversedDepth),K=this.localClippingEnabled,qe=ge.init(this.clippingPlanes,K),m=Z.get(E,M.length),m.init(),M.push(m),ve.enabled===!0&&ve.isPresenting===!0){const de=x.xr.getDepthSensingMesh();de!==null&&Uo(de,B,-1/0,x.sortObjects)}Uo(E,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ne,ee),Ye=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Ye&&De.addToRenderList(m,E),this.info.render.frame++,qe===!0&&ge.beginShadows();const X=p.state.shadowsArray;Fe.render(X,E,B),qe===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,H=m.transmissive;if(p.setupLights(),B.isArrayCamera){const de=B.cameras;if(H.length>0)for(let Ae=0,ze=de.length;Ae<ze;Ae++){const Ie=de[Ae];sc(q,H,E,Ie)}Ye&&De.render(E);for(let Ae=0,ze=de.length;Ae<ze;Ae++){const Ie=de[Ae];ic(m,E,Ie,Ie.viewport)}}else H.length>0&&sc(q,H,E,B),Ye&&De.render(E),ic(m,E,B);C!==null&&P===0&&(me.updateMultisampleRenderTarget(C),me.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(x,E,B),Te.resetDefaultState(),_=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],qe===!0&&ge.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Uo(E,B,X,q){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Xe.intersectsSprite(E)){q&&Ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ie);const Ae=G.update(E),ze=E.material;ze.visible&&m.push(E,Ae,ze,X,Ee.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Xe.intersectsObject(E))){const Ae=G.update(E),ze=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ee.copy(E.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Ee.copy(Ae.boundingSphere.center)),Ee.applyMatrix4(E.matrixWorld).applyMatrix4(ie)),Array.isArray(ze)){const Ie=Ae.groups;for(let je=0,tt=Ie.length;je<tt;je++){const Ve=Ie[je],ht=ze[Ve.materialIndex];ht&&ht.visible&&m.push(E,Ae,ht,X,Ee.z,Ve)}}else ze.visible&&m.push(E,Ae,ze,X,Ee.z,null)}}const de=E.children;for(let Ae=0,ze=de.length;Ae<ze;Ae++)Uo(de[Ae],B,X,q)}function ic(E,B,X,q){const H=E.opaque,de=E.transmissive,Ae=E.transparent;p.setupLightsView(X),qe===!0&&ge.setGlobalState(x.clippingPlanes,X),q&&te.viewport(w.copy(q)),H.length>0&&Sr(H,B,X),de.length>0&&Sr(de,B,X),Ae.length>0&&Sr(Ae,B,X),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function sc(E,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Ln(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ni:Gn,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const de=p.state.transmissionRenderTarget[q.id],Ae=q.viewport||w;de.setSize(Ae.z*x.transmissionResolutionScale,Ae.w*x.transmissionResolutionScale);const ze=x.getRenderTarget(),Ie=x.getActiveCubeFace(),je=x.getActiveMipmapLevel();x.setRenderTarget(de),x.getClearColor(O),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Ye&&De.render(X);const tt=x.toneMapping;x.toneMapping=Mi;const Ve=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),qe===!0&&ge.setGlobalState(x.clippingPlanes,q),Sr(E,X,q),me.updateMultisampleRenderTarget(de),me.updateRenderTargetMipmap(de),se.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Mt=0,Dt=B.length;Mt<Dt;Mt++){const wt=B[Mt],bt=wt.object,Ze=wt.geometry,Ct=wt.material,dt=wt.group;if(Ct.side===jt&&bt.layers.test(q.layers)){const an=Ct.side;Ct.side=en,Ct.needsUpdate=!0,rc(bt,X,q,Ze,Ct,dt),Ct.side=an,Ct.needsUpdate=!0,ht=!0}}ht===!0&&(me.updateMultisampleRenderTarget(de),me.updateRenderTargetMipmap(de))}x.setRenderTarget(ze,Ie,je),x.setClearColor(O,V),Ve!==void 0&&(q.viewport=Ve),x.toneMapping=tt}function Sr(E,B,X){const q=B.isScene===!0?B.overrideMaterial:null;for(let H=0,de=E.length;H<de;H++){const Ae=E[H],ze=Ae.object,Ie=Ae.geometry,je=Ae.group;let tt=Ae.material;tt.allowOverride===!0&&q!==null&&(tt=q),ze.layers.test(X.layers)&&rc(ze,B,X,Ie,tt,je)}}function rc(E,B,X,q,H,de){E.onBeforeRender(x,B,X,q,H,de),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(x,B,X,q,E,de),H.transparent===!0&&H.side===jt&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,x.renderBufferDirect(X,B,q,H,E,de),H.side=Si,H.needsUpdate=!0,x.renderBufferDirect(X,B,q,H,E,de),H.side=jt):x.renderBufferDirect(X,B,q,H,E,de),E.onAfterRender(x,B,X,q,H,de)}function br(E,B,X){B.isScene!==!0&&(B=ye);const q=ae.get(E),H=p.state.lights,de=p.state.shadowsArray,Ae=H.state.version,ze=Y.getParameters(E,H.state,de,B,X),Ie=Y.getProgramCacheKey(ze);let je=q.programs;q.environment=E.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(E.isMeshStandardMaterial?Je:Qe).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,je===void 0&&(E.addEventListener("dispose",re),je=new Map,q.programs=je);let tt=je.get(Ie);if(tt!==void 0){if(q.currentProgram===tt&&q.lightsStateVersion===Ae)return ac(E,ze),tt}else ze.uniforms=Y.getUniforms(E),E.onBeforeCompile(ze,x),tt=Y.acquireProgram(ze,Ie),je.set(Ie,tt),q.uniforms=ze.uniforms;const Ve=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ge.uniform),ac(E,ze),q.needsLights=tf(E),q.lightsStateVersion=Ae,q.needsLights&&(Ve.ambientLightColor.value=H.state.ambient,Ve.lightProbe.value=H.state.probe,Ve.directionalLights.value=H.state.directional,Ve.directionalLightShadows.value=H.state.directionalShadow,Ve.spotLights.value=H.state.spot,Ve.spotLightShadows.value=H.state.spotShadow,Ve.rectAreaLights.value=H.state.rectArea,Ve.ltc_1.value=H.state.rectAreaLTC1,Ve.ltc_2.value=H.state.rectAreaLTC2,Ve.pointLights.value=H.state.point,Ve.pointLightShadows.value=H.state.pointShadow,Ve.hemisphereLights.value=H.state.hemi,Ve.directionalShadowMap.value=H.state.directionalShadowMap,Ve.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ve.spotShadowMap.value=H.state.spotShadowMap,Ve.spotLightMatrix.value=H.state.spotLightMatrix,Ve.spotLightMap.value=H.state.spotLightMap,Ve.pointShadowMap.value=H.state.pointShadowMap,Ve.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=tt,q.uniformsList=null,tt}function oc(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=fo.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function ac(E,B){const X=ae.get(E);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Qu(E,B,X,q,H){B.isScene!==!0&&(B=ye),me.resetTextureUnits();const de=B.fog,Ae=q.isMeshStandardMaterial?B.environment:null,ze=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Rs,Ie=(q.isMeshStandardMaterial?Je:Qe).get(q.envMap||Ae),je=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ve=!!X.morphAttributes.position,ht=!!X.morphAttributes.normal,Mt=!!X.morphAttributes.color;let Dt=Mi;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Dt=x.toneMapping);const wt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,bt=wt!==void 0?wt.length:0,Ze=ae.get(q),Ct=p.state.lights;if(qe===!0&&(K===!0||E!==S)){const Zt=E===S&&q.id===_;ge.setState(q,E,Zt)}let dt=!1;q.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Ct.state.version||Ze.outputColorSpace!==ze||H.isBatchedMesh&&Ze.batching===!1||!H.isBatchedMesh&&Ze.batching===!0||H.isBatchedMesh&&Ze.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ze.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ze.instancing===!1||!H.isInstancedMesh&&Ze.instancing===!0||H.isSkinnedMesh&&Ze.skinning===!1||!H.isSkinnedMesh&&Ze.skinning===!0||H.isInstancedMesh&&Ze.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ze.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ze.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ze.instancingMorph===!1&&H.morphTexture!==null||Ze.envMap!==Ie||q.fog===!0&&Ze.fog!==de||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ge.numPlanes||Ze.numIntersection!==ge.numIntersection)||Ze.vertexAlphas!==je||Ze.vertexTangents!==tt||Ze.morphTargets!==Ve||Ze.morphNormals!==ht||Ze.morphColors!==Mt||Ze.toneMapping!==Dt||Ze.morphTargetsCount!==bt)&&(dt=!0):(dt=!0,Ze.__version=q.version);let an=Ze.currentProgram;dt===!0&&(an=br(q,B,H));let Ki=!1,ln=!1,ks=!1;const Pt=an.getUniforms(),vn=Ze.uniforms;if(te.useProgram(an.program)&&(Ki=!0,ln=!0,ks=!0),q.id!==_&&(_=q.id,ln=!0),Ki||S!==E){te.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pt.setValue(L,"projectionMatrix",E.projectionMatrix),Pt.setValue(L,"viewMatrix",E.matrixWorldInverse);const nn=Pt.map.cameraPosition;nn!==void 0&&nn.setValue(L,_e.setFromMatrixPosition(E.matrixWorld)),$.logarithmicDepthBuffer&&Pt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Pt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,ln=!0,ks=!0)}if(H.isSkinnedMesh){Pt.setOptional(L,H,"bindMatrix"),Pt.setOptional(L,H,"bindMatrixInverse");const Zt=H.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Pt.setValue(L,"boneTexture",Zt.boneTexture,me))}H.isBatchedMesh&&(Pt.setOptional(L,H,"batchingTexture"),Pt.setValue(L,"batchingTexture",H._matricesTexture,me),Pt.setOptional(L,H,"batchingIdTexture"),Pt.setValue(L,"batchingIdTexture",H._indirectTexture,me),Pt.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&Pt.setValue(L,"batchingColorTexture",H._colorsTexture,me));const xn=X.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&he.update(H,X,an),(ln||Ze.receiveShadow!==H.receiveShadow)&&(Ze.receiveShadow=H.receiveShadow,Pt.setValue(L,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(vn.envMap.value=Ie,vn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(vn.envMapIntensity.value=B.environmentIntensity),ln&&(Pt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Ze.needsLights&&ef(vn,ks),de&&q.fog===!0&&oe.refreshFogUniforms(vn,de),oe.refreshMaterialUniforms(vn,q,D,J,p.state.transmissionRenderTarget[E.id]),fo.upload(L,oc(Ze),vn,me)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(fo.upload(L,oc(Ze),vn,me),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Pt.setValue(L,"center",H.center),Pt.setValue(L,"modelViewMatrix",H.modelViewMatrix),Pt.setValue(L,"normalMatrix",H.normalMatrix),Pt.setValue(L,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Zt=q.uniformsGroups;for(let nn=0,No=Zt.length;nn<No;nn++){const Ei=Zt[nn];st.update(Ei,an),st.bind(Ei,an)}}return an}function ef(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function tf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,B,X){const q=ae.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ae.get(E.texture).__webglTexture=B,ae.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const X=ae.get(E);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};const nf=L.createFramebuffer();this.setRenderTarget=function(E,B=0,X=0){C=E,A=B,P=X;let q=!0,H=null,de=!1,Ae=!1;if(E){const Ie=ae.get(E);if(Ie.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(Ie.__webglFramebuffer===void 0)me.setupRenderTarget(E);else if(Ie.__hasExternalTextures)me.rebindTextures(E,ae.get(E.texture).__webglTexture,ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ve=E.depthTexture;if(Ie.__boundDepthTexture!==Ve){if(Ve!==null&&ae.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(E)}}const je=E.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ae=!0);const tt=ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(tt[B])?H=tt[B][X]:H=tt[B],de=!0):E.samples>0&&me.useMultisampledRTT(E)===!1?H=ae.get(E).__webglMultisampledFramebuffer:Array.isArray(tt)?H=tt[X]:H=tt,w.copy(E.viewport),I.copy(E.scissor),N=E.scissorTest}else w.copy(pe).multiplyScalar(D).floor(),I.copy(Pe).multiplyScalar(D).floor(),N=Oe;if(X!==0&&(H=nf),te.bindFramebuffer(L.FRAMEBUFFER,H)&&q&&te.drawBuffers(E,H),te.viewport(w),te.scissor(I),te.setScissorTest(N),de){const Ie=ae.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ie.__webglTexture,X)}else if(Ae){const Ie=B;for(let je=0;je<E.textures.length;je++){const tt=ae.get(E.textures[je]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+je,tt.__webglTexture,X,Ie)}}else if(E!==null&&X!==0){const Ie=ae.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ie.__webglTexture,X)}_=-1},this.readRenderTargetPixels=function(E,B,X,q,H,de,Ae,ze=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie){te.bindFramebuffer(L.FRAMEBUFFER,Ie);try{const je=E.textures[ze],tt=je.format,Ve=je.type;if(!$.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-q&&X>=0&&X<=E.height-H&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ze),L.readPixels(B,X,q,H,ke.convert(tt),ke.convert(Ve),de))}finally{const je=C!==null?ae.get(C).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(E,B,X,q,H,de,Ae,ze=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie)if(B>=0&&B<=E.width-q&&X>=0&&X<=E.height-H){te.bindFramebuffer(L.FRAMEBUFFER,Ie);const je=E.textures[ze],tt=je.format,Ve=je.type;if(!$.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ht),L.bufferData(L.PIXEL_PACK_BUFFER,de.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ze),L.readPixels(B,X,q,H,ke.convert(tt),ke.convert(Ve),0);const Mt=C!==null?ae.get(C).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,Mt);const Dt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Gf(L,Dt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ht),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,de),L.deleteBuffer(ht),L.deleteSync(Dt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,X=0){const q=Math.pow(2,-X),H=Math.floor(E.image.width*q),de=Math.floor(E.image.height*q),Ae=B!==null?B.x:0,ze=B!==null?B.y:0;me.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Ae,ze,H,de),te.unbindTexture()};const sf=L.createFramebuffer(),rf=L.createFramebuffer();this.copyTextureToTexture=function(E,B,X=null,q=null,H=0,de=null){de===null&&(H!==0?(dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=H,H=0):de=0);let Ae,ze,Ie,je,tt,Ve,ht,Mt,Dt;const wt=E.isCompressedTexture?E.mipmaps[de]:E.image;if(X!==null)Ae=X.max.x-X.min.x,ze=X.max.y-X.min.y,Ie=X.isBox3?X.max.z-X.min.z:1,je=X.min.x,tt=X.min.y,Ve=X.isBox3?X.min.z:0;else{const xn=Math.pow(2,-H);Ae=Math.floor(wt.width*xn),ze=Math.floor(wt.height*xn),E.isDataArrayTexture?Ie=wt.depth:E.isData3DTexture?Ie=Math.floor(wt.depth*xn):Ie=1,je=0,tt=0,Ve=0}q!==null?(ht=q.x,Mt=q.y,Dt=q.z):(ht=0,Mt=0,Dt=0);const bt=ke.convert(B.format),Ze=ke.convert(B.type);let Ct;B.isData3DTexture?(me.setTexture3D(B,0),Ct=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(me.setTexture2DArray(B,0),Ct=L.TEXTURE_2D_ARRAY):(me.setTexture2D(B,0),Ct=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const dt=L.getParameter(L.UNPACK_ROW_LENGTH),an=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ki=L.getParameter(L.UNPACK_SKIP_PIXELS),ln=L.getParameter(L.UNPACK_SKIP_ROWS),ks=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,wt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,wt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,je),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ve);const Pt=E.isDataArrayTexture||E.isData3DTexture,vn=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const xn=ae.get(E),Zt=ae.get(B),nn=ae.get(xn.__renderTarget),No=ae.get(Zt.__renderTarget);te.bindFramebuffer(L.READ_FRAMEBUFFER,nn.__webglFramebuffer),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,No.__webglFramebuffer);for(let Ei=0;Ei<Ie;Ei++)Pt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(E).__webglTexture,H,Ve+Ei),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(B).__webglTexture,de,Dt+Ei)),L.blitFramebuffer(je,tt,Ae,ze,ht,Mt,Ae,ze,L.DEPTH_BUFFER_BIT,L.NEAREST);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||ae.has(E)){const xn=ae.get(E),Zt=ae.get(B);te.bindFramebuffer(L.READ_FRAMEBUFFER,sf),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,rf);for(let nn=0;nn<Ie;nn++)Pt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xn.__webglTexture,H,Ve+nn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xn.__webglTexture,H),vn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Zt.__webglTexture,de,Dt+nn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Zt.__webglTexture,de),H!==0?L.blitFramebuffer(je,tt,Ae,ze,ht,Mt,Ae,ze,L.COLOR_BUFFER_BIT,L.NEAREST):vn?L.copyTexSubImage3D(Ct,de,ht,Mt,Dt+nn,je,tt,Ae,ze):L.copyTexSubImage2D(Ct,de,ht,Mt,je,tt,Ae,ze);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else vn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Ct,de,ht,Mt,Dt,Ae,ze,Ie,bt,Ze,wt.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Ct,de,ht,Mt,Dt,Ae,ze,Ie,bt,wt.data):L.texSubImage3D(Ct,de,ht,Mt,Dt,Ae,ze,Ie,bt,Ze,wt):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,de,ht,Mt,Ae,ze,bt,Ze,wt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,de,ht,Mt,wt.width,wt.height,bt,wt.data):L.texSubImage2D(L.TEXTURE_2D,de,ht,Mt,Ae,ze,bt,Ze,wt);L.pixelStorei(L.UNPACK_ROW_LENGTH,dt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,an),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ki),L.pixelStorei(L.UNPACK_SKIP_ROWS,ln),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ks),de===0&&B.generateMipmaps&&L.generateMipmap(Ct),te.unbindTexture()},this.initRenderTarget=function(E){ae.get(E).__webglFramebuffer===void 0&&me.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?me.setTextureCube(E,0):E.isData3DTexture?me.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?me.setTexture2DArray(E,0):me.setTexture2D(E,0),te.unbindTexture()},this.resetState=function(){A=0,P=0,C=null,te.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const po={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Bs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Vv=new ql(-1,1,1,-1,0,1);class Wv extends Ft{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}}const Xv=new Wv;class $l{constructor(e){this._mesh=new He(Xv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class qv extends Bs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pr.clone(e.uniforms),this.material=new Yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new $l(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class vh extends Bs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Yv extends Bs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class $v{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ce);this._width=i.width,this._height=i.height,t=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ni}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qv(po),this.copyPass.material.blending=ti,this.clock=new rp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}vh!==void 0&&(o instanceof vh?i=!0:o instanceof Yv&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Zv extends Bs{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xe}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Kv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Is extends Bs{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(r,o,{type:ni}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Ln(r,o,{type:ni});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Ln(r,o,{type:ni});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=Kv;this.highPassUniforms=pr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ce(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pr.clone(po.uniforms),this.blendMaterial=new Yt({uniforms:this.copyUniforms,vertexShader:po.vertexShader,fragmentShader:po.fragmentShader,blending:Gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new kn,this._fsQuad=new $l(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ce(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Is.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Is.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Yt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new Yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Is.BlurDirectionX=new ce(1,0);Is.BlurDirectionY=new ce(0,1);const eo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Jv extends Bs{constructor(){super(),this.uniforms=pr.clone(eo.uniforms),this.material=new jd({name:eo.name,uniforms:this.uniforms,vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader}),this._fsQuad=new $l(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Oh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===kh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Hh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function So(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ft;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=xh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const g=xh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function xh(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Ut(o,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}const Ge={size:2800,driveRadius:980,hub:{x:-15,z:28},village:{x:468,z:-168,radius:96},chateau:{x:-312,z:-352},lake:{x:-112,z:364,radius:58}},Hn=[{id:"lavenderA",type:"lavender",name:"Plateau de Lavande",x:-350,z:62,w:176,d:112,rot:.1},{id:"lavenderB",type:"lavender",name:"Champs Mauves",x:-108,z:252,w:146,d:80,rot:-.06},{id:"vineyardA",type:"vineyard",name:"Clos des Lumières",x:306,z:48,w:162,d:122,rot:.05},{id:"sunflower",type:"sunflower",name:"Champ de Tournesols",x:172,z:304,w:120,d:78,rot:-.08}],jv=[{x:210,z:455,w:190,d:100,rot:.15,color:"#c8a152"},{x:-420,z:420,w:190,d:120,rot:-.2,color:"#b89345"},{x:655,z:310,w:150,d:120,rot:.25,color:"#c7ad62"},{x:60,z:620,w:220,d:130,rot:.05,color:"#7d8a41"},{x:-650,z:280,w:130,d:170,rot:.1,color:"#bca258"},{x:-170,z:-520,w:170,d:100,rot:.3,color:"#8b8b4c"},{x:440,z:520,w:160,d:95,rot:-.1,color:"#ba9c52"}],Lo=[{id:"circuit",name:"Route des Lavandes",closed:!0,width:11,surface:"asphalt",points:[[10,118],[-60,128],[-132,110],[-186,62],[-202,0],[-170,-58],[-110,-92],[-40,-96],[35,-112],[112,-112],[170,-72],[188,-10],[170,55],[110,100]]},{id:"grand",name:"Route de la Vallée",closed:!0,width:11.5,surface:"asphalt",points:[[50,125],[140,165],[250,205],[380,225],[510,190],[600,110],[630,0],[610,-90],[545,-160],[455,-185],[360,-215],[250,-265],[120,-300],[-20,-320],[-150,-320],[-270,-290],[-380,-240],[-470,-160],[-520,-40],[-505,80],[-440,160],[-340,200],[-220,205],[-120,185],[-40,150]]},{id:"hill",name:"Route du Mont",closed:!1,width:9.5,surface:"asphalt",points:[[78,-112],[64,-160],[22,-205],[-28,-252],[-18,-300],[18,-350],[78,-405],[100,-475],[62,-545],[-8,-598],[-42,-660],[-8,-720],[52,-770],[58,-840]]},{id:"drive",name:"Allée du Château",closed:!1,width:7,surface:"gravel",points:[[-283,-286],[-290,-305],[-300,-325],[-312,-342]]}],mn=[{id:"lavender-circuit",name:"Lavender Circuit",tag:"ROAD RACING",type:"circuit",route:"circuit",laps:2,rivals:3,startAnchor:[10,118],icon:"circuit",accent:"#ffd24a",reward:3500,desc:"Two laps of the classic lavender loop. Fast sweepers, a tight village-free rhythm and a festival crowd waiting on the start straight.",carClass:"A 800"},{id:"village-sprint",name:"Village Sprint",tag:"SPRINT",type:"sprint",route:"grand",laps:1,rivals:3,startAnchor:[50,125],endAnchor:[350,-220],icon:"sprint",accent:"#ff8b4a",reward:4200,desc:"Launch from the Festival and blast east through sunflowers and vineyards before threading the stone streets of Lumière.",carClass:"A 800"},{id:"vineyard-rush",name:"Vineyard Rush",tag:"SPRINT",type:"sprint",route:"grand",laps:1,rivals:3,startAnchor:[380,225],endAnchor:[-255,-298],icon:"sprint",accent:"#ffb347",reward:5e3,desc:"A high-speed dash from the vineyards, through the village and across the northern ridge to the gates of the Château.",carClass:"A 800"},{id:"mont-ventoux",name:"Mont Ventoux Hillclimb",tag:"HILLCLIMB",type:"hillclimb",route:"hill",laps:1,rivals:0,startAnchor:[64,-160],endAnchor:[58,-835],icon:"hill",accent:"#d7a4ff",reward:3e3,desc:"A solitary charge up the mountain road. Carry speed through the switchbacks and beat the clock to earn gold.",carClass:"TIME ATTACK",targets:{gold:52,silver:62,bronze:76}},{id:"lavender-drift",name:"Lavender Drift",tag:"DRIFT ZONE",type:"drift",route:"circuit",laps:1,rivals:0,startAnchor:[-190,52],endAnchor:[-28,-98],icon:"drift",accent:"#ff6ba8",reward:2800,desc:"Slide through the sweeping curves west of the Festival. Hold a clean angle, string drifts together and bank 28,000 points for gold.",carClass:"STYLE",duration:65,targets:{gold:28e3,silver:16e3,bronze:8e3}},{id:"vallee-speed",name:"Vallée Speed Zone",tag:"SPEED ZONE",type:"speed",route:"grand",laps:1,rivals:0,startAnchor:[140,165],endAnchor:[600,110],icon:"speed",accent:"#4ad9ff",reward:2600,desc:"Flat out from the Festival through the southern sweepers. Average 138 km/h across the zone to take gold.",carClass:"SPEED",targets:{gold:138,silver:120,bronze:102}}],Qv={player:{name:"DH GT 512",color:1525704,stripe:16052712,accent:14956335}},Lu=[{x:-15,z:28,r:205,name:"Festival de la Lumière"},{x:-350,z:62,r:220,name:"Plateau de Lavande"},{x:306,z:48,r:220,name:"Clos des Lumières"},{x:468,z:-168,r:145,name:"Lumière-sur-Vallée"},{x:-312,z:-352,r:170,name:"Château d’Aurore"},{x:-112,z:364,r:150,name:"Lac des Reflets"},{x:30,z:-560,r:260,name:"Mont Ventoux"}],Ne=(n,e,t)=>Math.min(t,Math.max(e,n)),ut=(n,e,t)=>n+(e-n)*t,Rt=(n,e,t)=>{const i=Ne((t-n)/(e-n),0,1);return i*i*(3-2*i)},At=(n,e,t,i)=>ut(n,e,1-Math.exp(-t*i)),Vt=Math.PI*2;function qi(n,e){let t=(e-n)%Vt;return t>Math.PI&&(t-=Vt),t<-Math.PI&&(t+=Vt),t}function gn(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function to(n,e){let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}function Du(n,e){const t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,o=s*s*(3-2*s),a=r*r*(3-2*r),l=to(t,i),c=to(t+1,i),h=to(t,i+1),u=to(t+1,i+1);return ut(ut(l,c,o),ut(h,u,o),a)}function Pn(n,e,t=4,i=2.03,s=.5){let r=.5,o=1,a=0,l=0;for(let c=0;c<t;c++)a+=r*Du(n*o,e*o),l+=r,r*=s,o*=i;return a/l}function Ss(n){if(n==null||!isFinite(n))return"--:--.---";const e=Math.floor(n/60),t=Math.floor(n%60),i=Math.floor(n%1*1e3);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}.${String(i).padStart(3,"0")}`}function Mr(n){if(n==null||!isFinite(n))return"--";const e=Math.floor(n/60),t=(n%60).toFixed(2).padStart(5,"0");return e>0?`${e}:${t}`:`${t}s`}function bo(n){return Math.round(n).toLocaleString("en-US")}function Eo(n,e){let t=4.2*Math.sin(n*.0041+1.3)*Math.cos(e*.0037-.5)+2.8*Math.sin((n+e)*.0029+.7)+(Pn(n*.0042+11.3,e*.0042+4.7,4)-.5)*11;const i=Rt(300,1180,-e);t+=Math.pow(i,1.65)*108+i*28*(Pn(n*.0026+3.1,e*.0026+8.2,4)-.25);const s=Rt(560,1250,e);t+=s*s*74+s*16*Pn(n*.003+2,e*.003,3);const r=Rt(690,1280,Math.abs(n));return t+=r*r*64+r*18*Pn(n*.003+7,e*.003+3,3),t+=Rt(-140,-520,e)*Rt(-120,-420,n)*-4,t+1}Hn.forEach(n=>{n.base=Eo(n.x,n.z)});function Do(n,e,t){const i=e-n.x,s=t-n.z,r=Math.cos(n.rot),o=Math.sin(n.rot);return{u:i*r+s*o,v:-i*o+s*r}}function _a(n,e,t,i,s,r,o,a){const l=Math.hypot(e-i,t-s),c=1-Rt(r,r+o,l);return ut(n,a,c)}const Ma={hub:.6,village:Eo(Ge.village.x,Ge.village.z-8),chateau:Eo(Ge.chateau.x-10,Ge.chateau.z+6)};function nt(n,e){let t=Eo(n,e);t=_a(t,n,e,Ge.hub.x,Ge.hub.z,150,110,Ma.hub),t=_a(t,n,e,Ge.village.x,Ge.village.z,Ge.village.radius*.72,85,Ma.village),t=_a(t,n,e,Ge.chateau.x,Ge.chateau.z,46,55,Ma.chateau);for(const s of Hn){const{u:r,v:o}=Do(s,n,e),a=Math.abs(r)-s.w/2,l=Math.abs(o)-s.d/2,c=Math.max(a,l);if(c<26){const h=1-Rt(0,26,c),u=r*.008*Math.sin(s.rot)+o*.004*Math.sin(s.rot+1.2);t=ut(t,s.base+.25+u,h)}}const i=Math.hypot(n-Ge.lake.x,e-Ge.lake.z);if(i<Ge.lake.radius+42){const s=1-Rt(Ge.lake.radius-8,Ge.lake.radius+38,i);t=ut(t,-4.2+Rt(Ge.lake.radius-18,Ge.lake.radius+24,i)*2.2,s)}return t}function ex(n,e,t=1.2){const i=nt(n+t,e)-nt(n-t,e),s=nt(n,e+t)-nt(n,e-t),r=-i,o=2*t,a=-s,l=Math.hypot(r,o,a);return{x:r/l,y:o/l,z:a/l}}function tx(n,e){if(Math.hypot(n-Ge.lake.x,e-Ge.lake.z)<Ge.lake.radius-2)return{type:"water",grip:.55,drag:2.8,rough:1.4};for(const i of Hn){const{u:s,v:r}=Do(i,n,e);if(Math.abs(s)<=i.w/2+2&&Math.abs(r)<=i.d/2+2)return i.type==="lavender"?{type:"lavender",grip:.78,drag:.9,rough:1}:i.type==="vineyard"?{type:"vineyard",grip:.72,drag:1.2,rough:1.4}:{type:"field",grip:.7,drag:1.1,rough:1.2}}return{type:"grass",grip:.68,drag:1.35,rough:.9}}function Iu(n,e){for(const t of Lu)if(Math.hypot(n-t.x,e-t.z)<t.r)return t.name;return"Vallée de Lumière"}function nx(n,e){for(const t of jv){const i=n-t.x,s=e-t.z,r=Math.cos(t.rot),o=Math.sin(t.rot),a=i*r+s*o,l=-i*o+s*r;if(Math.abs(a)<t.w/2&&Math.abs(l)<t.d/2)return t}return null}const xr='"Bebas Neue", "Arial Narrow", sans-serif',Vi='"Manrope", "Helvetica Neue", sans-serif';function zt(n,e,t,{repeat:i=!1,srgb:s=!0,anisotropy:r=8}={}){const o=document.createElement("canvas");o.width=n,o.height=e;const a=o.getContext("2d");t(a,n,e);const l=new _d(o);return s&&(l.colorSpace=rn),i&&(l.wrapS=As,l.wrapT=As),l.anisotropy=r,l.needsUpdate=!0,l}function Yi(n,e,t,i,s,r,o=[1,2.4],a=[.15,.5]){for(let l=0;l<s;l++){n.fillStyle=r[Math.floor(i()*r.length)],n.globalAlpha=a[0]+i()*(a[1]-a[0]);const c=o[0]+i()*(o[1]-o[0]);n.fillRect(i()*e,i()*t,c,c*(.5+i()))}n.globalAlpha=1}function ix(){return zt(512,1024,(n,e,t)=>{const i=gn(11);n.fillStyle="#27292d",n.fillRect(0,0,e,t);for(const[o,a,l,c]of[[0,e,"#34373b",.5],[e*.22,e*.4,"#1c1e21",.35],[e*.6,e*.78,"#1c1e21",.35],[0,24,"#3a3b3c",.5],[e-24,e,"#3a3b3c",.5]])n.globalAlpha=c,n.fillStyle=l,n.fillRect(o,0,a-o,t);n.globalAlpha=1,Yi(n,e,t,i,26e3,["#4b4e52","#191b1e","#5d6064","#35383c"],[1,2.2],[.15,.55]),n.strokeStyle="rgba(12,13,15,0.5)",n.lineWidth=1.2;for(let o=0;o<8;o++){let a=i()*e,l=i()*t;n.beginPath(),n.moveTo(a,l);for(let c=0;c<7;c++)a+=(i()-.5)*34,l+=i()*26+5,n.lineTo(a,l);n.stroke()}const s=o=>{n.fillStyle="rgba(238,235,222,0.88)",n.fillRect(o,0,13,t),n.fillStyle="rgba(255,250,235,0.25)",n.fillRect(o+3,0,4,t)};s(14),s(e-27),n.fillStyle="rgba(240,236,222,0.92)",n.fillRect(e/2-7,48,14,352),n.fillStyle="rgba(255,252,240,0.45)",n.fillRect(e/2-2,48,4,352),Yi(n,e,t,i,5e3,["#2b2d30","#3a3c40"],[1,2],[.05,.3]);const r=n.createLinearGradient(0,0,e,0);r.addColorStop(0,"rgba(0,0,0,0.22)"),r.addColorStop(.12,"rgba(0,0,0,0)"),r.addColorStop(.88,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,0.22)"),n.fillStyle=r,n.fillRect(0,0,e,t)},{repeat:!0})}function sx(){return zt(512,512,(n,e,t)=>{const i=gn(47);n.fillStyle="#a58e6c",n.fillRect(0,0,e,t),Yi(n,e,t,i,18e3,["#d6c39f","#7b674d","#bfa883","#8e7a5e","#e6d6b5"],[1,3],[.25,.8]),n.globalAlpha=.35,n.fillStyle="#bca98a",n.fillRect(20,0,12,t),n.fillRect(e-32,0,12,t),n.globalAlpha=1},{repeat:!0})}function rx(){return zt(512,512,(n,e,t)=>{const i=gn(5);n.fillStyle="#deded6",n.fillRect(0,0,e,t),Yi(n,e,t,i,15e3,["#b9b9ad","#efefdf","#c8c7b5","#f6f3e2"],[2,8],[.08,.35]),Yi(n,e,t,i,9e3,["#a7a792","#f4f1dc"],[1,2.5],[.15,.45]),n.strokeStyle="rgba(120,125,95,0.18)",n.lineWidth=1;for(let s=0;s<1400;s++){const r=i()*e,o=i()*t;n.beginPath(),n.moveTo(r,o),n.lineTo(r+(i()-.5)*5,o-4-i()*5),n.stroke()}},{repeat:!0})}function Uu({seed:n,size:e=512,rows:t,bg:i,palette:s,highlight:r,flower:o=!0}){return zt(e,e,(a,l,c)=>{const h=gn(n);a.fillStyle=i[0],a.fillRect(0,0,l,c),Yi(a,l,c,h,6e3,i,[1,4],[.15,.55]);const u=c/t;for(let d=0;d<t;d++){const f=d*u;a.fillStyle="rgba(20,16,12,0.35)",a.fillRect(0,f+u*.78,l,u*.2);const g=o?u*.66:u*.8;a.fillStyle=s[0],a.fillRect(0,f+u*.18,l,g);for(let v=0;v<420;v++){const m=h()*l,p=f+u*.16+h()*g,M=(o?2.2:3.2)+h()*(o?5.5:5);a.fillStyle=s[Math.floor(h()*s.length)],a.globalAlpha=.35+h()*.55,a.beginPath(),o?a.ellipse(m,p,M*.55,M,h()*.8-.4,0,Math.PI*2):a.ellipse(m,p,M*1.6,M,0,0,Math.PI*2),a.fill()}if(a.globalAlpha=1,r){a.fillStyle=r,a.globalAlpha=.3;for(let v=0;v<90;v++)a.fillRect(h()*l,f+u*.18+h()*g*.5,4+h()*8,1.5);a.globalAlpha=1}}},{repeat:!0})}function ox(){return Uu({seed:21,rows:9,bg:["#5f5646","#756a52","#4a4337","#8a7b5d"],palette:["#4e3786","#6b4bb0","#8e64d8","#a87ff0","#c19bff","#5d4199","#3f4a45","#5c7a52"],highlight:"#e3c8ff",flower:!0})}function ax(){return Uu({seed:33,rows:8,bg:["#8e7c61","#6f604c","#b09b78","#5c4f3e"],palette:["#324a22","#45642c","#5c7d34","#73933d","#2d3f22","#89a04b","#5e7a30"],highlight:"#b7d06a",flower:!1})}function lx(){return zt(512,512,(n,e,t)=>{const i=gn(51);n.fillStyle="#445b28",n.fillRect(0,0,e,t),Yi(n,e,t,i,5e3,["#385022","#577035","#2d401c","#6b7d3d"],[2,7],[.2,.6]);for(let s=0;s<9;s++){const r=(s+.5)*t/9;for(let o=0;o<52;o++){const a=(o+(i()-.5)*.5)*e/52,l=6+i()*6;n.fillStyle=i()>.5?"#4c742e":"#6a8f38",n.beginPath(),n.ellipse(a+(i()-.5)*16,r+10+i()*10,l*1.3,l*.6,i()*3,0,6.3),n.fill(),n.fillStyle=i()>.35?"#ffc928":"#ffb01f";for(let c=0;c<9;c++){const h=c/9*Math.PI*2;n.beginPath(),n.ellipse(a+Math.cos(h)*l*.8,r+Math.sin(h)*l*.8,l*.62,l*.34,h,0,6.3),n.fill()}n.fillStyle="#3b2612",n.beginPath(),n.arc(a,r,l*.55,0,6.3),n.fill(),n.fillStyle="#5c3c1a",n.beginPath(),n.arc(a-l*.1,r-l*.12,l*.3,0,6.3),n.fill()}}},{repeat:!0})}function cx(){return zt(256,256,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,8,e/2,t/2,e/2);i.addColorStop(0,"rgba(255,255,255,0.9)"),i.addColorStop(.35,"rgba(255,245,230,0.45)"),i.addColorStop(.7,"rgba(255,235,215,0.1)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)})}function hx(){return zt(128,128,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);i.addColorStop(0,"rgba(255,255,255,0.85)"),i.addColorStop(.4,"rgba(255,250,245,0.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)})}function ux(){return zt(256,256,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);i.addColorStop(0,"rgba(255,245,220,1)"),i.addColorStop(.12,"rgba(255,220,160,0.75)"),i.addColorStop(.35,"rgba(255,170,90,0.22)"),i.addColorStop(.7,"rgba(255,130,70,0.05)"),i.addColorStop(1,"rgba(255,120,60,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)})}function fx(n=1){const e=[["#e63946","#f4f1e8","#1d4ed8","#ffd166","#f4f1e8","#2a9d8f"],["#ff8c42","#ffd166","#ef476f","#f7f3e8","#7b2cbf","#f4a261"],["#2ec4b6","#f1faee","#ff9f1c","#e71d36","#f1faee","#3a86ff"]],t=e[n%e.length];return zt(512,512,(i,s,r)=>{const o=t.length*2;for(let l=0;l<o;l++)i.fillStyle=t[l%t.length],i.fillRect(l*s/o,0,s/o+1,r);const a=i.createLinearGradient(0,0,0,r);a.addColorStop(0,"rgba(255,255,255,0.25)"),a.addColorStop(.45,"rgba(0,0,0,0)"),a.addColorStop(.8,"rgba(0,0,0,0.25)"),a.addColorStop(1,"rgba(0,0,0,0.45)"),i.fillStyle=a,i.fillRect(0,0,s,r),i.fillStyle="rgba(20,15,10,0.85)",i.fillRect(0,r*.16,s,5),i.fillRect(0,r*.82,s,4)})}function dx({lines:n,width:e=1024,height:t=256,bg:i="#0d1424",fg:s="#ffffff",accent:r="#ffd24a",stripe:o=!0,border:a=!0}){return zt(e,t,(l,c,h)=>{l.fillStyle=i,l.fillRect(0,0,c,h);const u=l.createLinearGradient(0,0,c,h);u.addColorStop(0,"rgba(255,255,255,0.10)"),u.addColorStop(.5,"rgba(255,255,255,0)"),u.addColorStop(1,"rgba(0,0,0,0.25)"),l.fillStyle=u,l.fillRect(0,0,c,h),o&&(l.fillStyle="#1d4ed8",l.fillRect(0,0,c*.045,h),l.fillStyle="#f4f1e8",l.fillRect(c*.045,0,c*.022,h),l.fillStyle="#e63946",l.fillRect(c*.067,0,c*.045,h)),a&&(l.strokeStyle=r,l.lineWidth=6,l.strokeRect(8,8,c-16,h-16)),l.textAlign="left",l.textBaseline="middle";const d=o?c*.14:c*.05;let f=h*(n.length>1?.3:.5);for(let g=0;g<n.length;g++){const v=n[g];if(l.font=`${v.italic?"italic ":""}${v.weight||400} ${v.size||80}px ${v.font||xr}`,l.fillStyle=v.color||s,v.spacing)try{l.letterSpacing=`${v.spacing}px`}catch{}l.fillText(v.text,d,f),f+=(v.size||80)*.92+(v.gap||0)}})}function _h(n,{bg:e="#1f4f9a",fg:t="#f7f5ef",border:i="#f7f5ef",width:s=512,height:r=256,font:o=72,arrow:a=!1}={}){return zt(s,r,(l,c,h)=>{l.fillStyle=e,l.fillRect(0,0,c,h),l.strokeStyle=i,l.lineWidth=10,l.strokeRect(10,10,c-20,h-20),l.fillStyle=t,l.textAlign="center",l.textBaseline="middle";const u=a?70:0;Array.isArray(n)||(n=[n]);const d=h*.8/n.length;n.forEach((f,g)=>{l.font=`${o}px ${Vi}`;let v=o;for(;l.measureText(f).width>c-70-u&&v>20;)v-=2,l.font=`700 ${v}px ${Vi}`;l.fillText(f,c/2-u/2,h*.1+d*(g+.5))}),a&&(l.beginPath(),l.moveTo(c-72,34),l.lineTo(c-30,h/2),l.lineTo(c-72,h-34),l.lineTo(c-72,h/2+24),l.lineTo(c-108,h/2+24),l.lineTo(c-108,h/2-24),l.lineTo(c-72,h/2-24),l.closePath(),l.fill())})}function px(){return zt(1024,512,(n,e,t)=>{const i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#0b2a6f"),i.addColorStop(.45,"#7a3fb8"),i.addColorStop(.75,"#ff7a45"),i.addColorStop(1,"#ffd166"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="rgba(255,240,190,0.9)",n.beginPath(),n.arc(e*.72,t*.62,130,0,6.3),n.fill(),n.fillStyle="rgba(20,12,50,0.55)",n.beginPath(),n.moveTo(0,t),n.lineTo(0,t*.78),n.quadraticCurveTo(e*.2,t*.5,e*.45,t*.76),n.quadraticCurveTo(e*.65,t*.92,e,t*.66),n.lineTo(e,t),n.fill(),n.textAlign="left",n.fillStyle="#ffffff",n.font=`900 92px ${xr}`,n.fillText("DRIVING HORIZONS",46,110),n.font=`900 170px ${xr}`,n.fillStyle="#ffe08a",n.fillText("FRANCE",42,270),n.font=`700 34px ${Vi}`,n.fillStyle="rgba(255,255,255,0.9)",n.fillText("FESTIVAL DE LA LUMIÈRE  ·  LIVE NOW",48,330),n.fillStyle="#1d4ed8",n.fillRect(46,360,60,18),n.fillStyle="#f4f1e8",n.fillRect(106,360,60,18),n.fillStyle="#e63946",n.fillRect(166,360,60,18)})}function Js({centerX:n,centerZ:e,width:t,depth:i,maxHeight:s,seed:r,rotY:o=0,snow:a=.62,cols:l=84,rows:c=14}){const h=new Gt(t,i,l,c);h.rotateX(-Math.PI/2);const u=h.attributes.position,d=new Float32Array(u.count*3),f=new xe,g=new xe(3820373),v=new xe(5660780),m=new xe(8354951),p=new xe(15791359),M=r*13.7;for(let T=0;T<u.count;T++){const A=u.getX(T),P=u.getZ(T),C=A/(t/2);let _=.5-P/i;const S=Math.pow(Math.max(0,1-C*C),.55),w=Rt(.02,.42,_),I=1-Rt(.86,1,_)*.25,N=Pn(A*.0016+M,3.7,5,2.05,.52),O=Pn(A*.006+M,_*2.2+8.3,4),V=Math.pow(Ne(N*1.25+O*.22-.22,0,1),1.25),W=.55+.45*Pn(A*9e-4+M*2.1,.9,3);let J=-18+s*S*W*w*I*(.25+V*1.35);J+=(Pn(A*.011+M,_*6+2,3)-.5)*36*S*w,u.setY(T,J);const D=Ne(J/s,0,1.2);f.copy(g).lerp(v,Rt(.1,.45,D)),f.lerp(m,Rt(.38,.7,D)),D>a&&f.lerp(p,Rt(a,a+.16,D)*(.65+.35*O)),f.lerp(new xe(12034446),Rt(.3,.8,D)*.16),d[T*3]=f.r,d[T*3+1]=f.g,d[T*3+2]=f.b}h.setAttribute("color",new Ut(d,3)),h.computeVertexNormals();const y=new mt({vertexColors:!0,roughness:1,metalness:0,flatShading:!0,envMapIntensity:.35}),x=new He(h,y);return x.position.set(n,0,e),x.rotation.y=o,x.matrixAutoUpdate=!1,x.updateMatrix(),x}function mx(n){const e=new dn;e.add(Js({centerX:-100,centerZ:-1960,width:5600,depth:1150,maxHeight:720,seed:3,snow:.58,cols:110,rows:18})),e.add(Js({centerX:450,centerZ:-1780,width:3200,depth:800,maxHeight:470,seed:8,snow:.68,cols:70,rows:12})),e.add(Js({centerX:-2080,centerZ:-100,width:3100,depth:950,maxHeight:460,seed:14,rotY:Math.PI/2,snow:.7})),e.add(Js({centerX:2120,centerZ:100,width:3100,depth:950,maxHeight:430,seed:21,rotY:-Math.PI/2,snow:.72})),e.add(Js({centerX:0,centerZ:2100,width:4600,depth:950,maxHeight:300,seed:27,rotY:Math.PI,snow:.95})),n.scene.add(e),n.mountains=e}class qt{constructor(){this.buckets=new Map,this.stack=[new pt]}get current(){return this.stack[this.stack.length-1]}push(e,t,i,s=0,r=0,o=0){const a=new pt().compose(new U(e,t,i),new ri().setFromEuler(new on(r,s,o,"YXZ")),new U(1,1,1));return this.stack.push(this.current.clone().multiply(a)),this}pop(){return this.stack.pop(),this}add(e,t,i=0,s=0,r=0,o=0,a=0,l=0){let c=t.index?t.toNonIndexed():t.clone();for(const d of Object.keys(c.attributes))["position","normal","uv"].includes(d)||c.deleteAttribute(d);c.attributes.uv||c.setAttribute("uv",new Ut(new Float32Array(c.attributes.position.count*2),2));const h=new pt().compose(new U(i,s,r),new ri().setFromEuler(new on(o,a,l,"YXZ")),new U(1,1,1));c.applyMatrix4(h),c.applyMatrix4(this.current);let u=this.buckets.get(e);return u||(u=[],this.buckets.set(e,u)),u.push(c),t.dispose(),this}box(e,t,i,s,r=0,o=0,a=0,l=0,c=0,h=0){return this.add(e,new li(t,i,s),r,o,a,l,c,h)}cyl(e,t,i,s,r,o=0,a=0,l=0,c=0,h=0,u=0){return this.add(e,new St(t,i,s,r),o,a,l,c,h,u)}cone(e,t,i,s,r=0,o=0,a=0,l=0,c=0,h=0){return this.add(e,new Dn(t,i,s),r,o,a,l,c,h)}sphere(e,t,i,s,r=0,o=0,a=0){return this.add(e,new Ds(t,i,s),r,o,a)}build(e,t,{cast:i=!0,receive:s=!0,maxAnisotropy:r=8}={}){const o=[];for(const[a,l]of this.buckets){if(!l.length)continue;const c=l.length===1?l[0]:So(l,!1);if(!c){console.warn("merge failed",a);continue}const h=t[a];if(!h){console.warn("missing material",a);continue}const u=new He(c,h);u.castShadow=i&&!["glass","glassLit","lampGlow","water"].includes(a),u.receiveShadow=s,u.matrixAutoUpdate=!1,e.add(u),o.push(u),l.length>1&&l.forEach(d=>d.dispose())}return this.buckets.clear(),o}}function gx(n,e,t){const i=new Xl;i.moveTo(-e/2,0),i.lineTo(e/2,0),i.lineTo(0,t),i.closePath();const s=new Co(i,{depth:n,bevelEnabled:!1});return s.translate(0,0,-n/2),s.rotateY(Math.PI/2),s}function vx(n,e,t){const i=new Xl;i.moveTo(-n/2,0),i.lineTo(n/2,0),i.lineTo(0,e),i.closePath();const s=new Co(i,{depth:t,bevelEnabled:!1});return s.translate(0,0,-t/2),s}function Qn(n,e,t,i,s,r,o,a,l,c=.55){n.add(t,gx(i,s,l),r,o,a);const h=s/2+c,u=Math.hypot(h,l)+.15,d=Math.atan2(l,h);for(const f of[1,-1])n.box(e,i+c*2,.16,u,r,o+l/2+.02,a+f*(s/4+c/2),f*d,0,0);n.box(e,i+c*2+.1,.16,.3,r,o+l+.08,a)}function xx(n){new qt;const e=n.scene,t=n.materials,i=gn(101),s=n.routes.circuit,r=n.nearestOnRoute("circuit",10,118).idx,o=s.points[r],a=Math.atan2(s.tx[r],s.tz[r]),l=s.width/2,c=nt(o.x,o.z),h=new dn;h.position.set(o.x,c,o.z),h.rotation.y=a,e.add(h);const u=new qt,d=l+1.35;for(const D of[-1,1])u.box("fabricNavy",.72,7.6,.72,D*d,3.8,0),u.box("fabricYellow",.78,.46,.78,D*d,.4,0),u.box("fabricRed",.78,.24,.78,D*d,.78,0),u.box("iron",1.25,.3,1.25,D*d,.15,0),u.box("lampGlow",.34,.14,.34,D*d,7.35,.38),u.box("lampGlow",.34,.14,.34,D*d,7.05,-.38),["fabricBlue","whiteFabric","fabricRed"].forEach((ne,ee)=>{for(const pe of[.37,-.37])u.box(ne,.76,1.15,.035,D*d,6+ee*1.15-1.9,pe)}),n.colliders.push({x:o.x+s.lx[r]*D*d,z:o.z+s.lz[r]*D*d,r:.75,kind:"gantry"});u.box("fabricNavy",d*2+.75,.62,.62,0,7.55,0),u.box("fabricYellow",d*2+.2,.13,.66,0,7.2,0);for(let D=-5;D<=5;D++)u.box("iron",.09,.86,.09,D*1.25,6.45,.28,0,0,(D%2?1:-1)*.62);u.box("iron",d*2-.5,.09,.09,0,6.1,.28),u.build(h,t,{cast:!0,receive:!1});const f=dx({lines:[{text:"HORIZON FESTIVAL",size:118,weight:700,spacing:5,color:"#ffffff",font:xr,gap:2},{text:"DRIVING HORIZONS  ·  FRANCE  ·  VALLEY OF LIGHT",size:31,weight:800,color:"#ffd24a",font:Vi,spacing:2}],width:1280,height:220,bg:"#0b1326",stripe:!0,border:!1});f.anisotropy=8;const g=new kn({map:f,color:new xe(1.35,1.3,1.2)}),v=new Gt(2*d-.55,2.02);for(const D of[1,-1]){const ne=new He(v,g);ne.position.set(0,5.4,D*.36),ne.rotation.y=D===1?0:Math.PI,h.add(ne)}const m=zt(512,64,(D,ne,ee)=>{for(let Pe=0;Pe<24;Pe++)for(let Oe=0;Oe<2;Oe++)D.fillStyle=(Pe+Oe)%2?"#f4f1e8":"#11141a",D.fillRect(Pe*ne/24,Oe*ee/2,ne/24,ee/2)});m.wrapS=m.wrapT=As,m.repeat.set(1,1);const p=new He(new Gt(s.width-.6,1.4),new mt({map:m,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-4}));p.rotation.x=-Math.PI/2,p.position.set(0,.145,0),p.receiveShadow=!0,h.add(p);const M={x:10,z:54},y=nt(M.x,M.z),x=new qt;x.push(M.x,y,M.z,0),x.box("fabricNavy",27,1.25,11.5,0,.62,0),x.box("woodDark",26.2,.16,10.6,0,1.3,0),x.box("fabricYellow",27.1,.18,.2,0,.52,5.82),x.box("fabricRed",27.1,.18,.2,0,.74,5.82);for(const D of[-12.8,12.8])for(const ne of[-4.6,4.2]){x.box("iron",.36,10.2,.36,D,6.2,ne);for(let ee=0;ee<5;ee++)x.box("iron",.12,1.1,.12,D,2.3+ee*2.05,ne,0,0,(ee%2?1:-1)*.75)}x.box("fabricNavy",28.2,.42,12.6,0,11.15,-.2,-.045,0,0),x.box("fabricYellow",28.4,.14,.25,0,10.93,6.02,-.045,0,0);for(let D=-6;D<=6;D++)x.box("iron",.1,.55,12,D*2.1,10.65,-.2);for(const D of[-10.6,10.6])x.box("iron",2,3.2,1.7,D,3,3.9),x.box("iron",2,3.2,1.7,D,3,-.1),x.cyl("iron",.5,.5,.2,14,D,3.6,4.78,Math.PI/2,0,0),x.cyl("iron",.36,.36,.2,14,D,2.5,4.78,Math.PI/2,0,0);for(let D=-5;D<=5;D++)x.box("lampGlow",.38,.38,.38,D*2.25,10.2,5.85),x.box("iron",.5,.26,.5,D*2.25,10.48,5.8);for(let D=0;D<4;D++)x.box("woodDark",8,.28,.55,0,1.12-D*.28,6.05+D*.52);x.pop(),x.build(e,t,{cast:!0,receive:!0});const T=px(),A=new kn({map:T,color:new xe(1.55,1.42,1.3)}),P=new He(new Gt(18.4,9.2),A);P.position.set(M.x,y+6.55,M.z-4.2),e.add(P);const C=new He(new li(19.3,10.1,.4),t.iron);C.position.set(M.x,y+6.55,M.z-4.45),C.castShadow=!0,e.add(C);for(const D of[-9,0,9])n.colliders.push({x:M.x+D,z:M.z,r:5.6,kind:"stage"});const _=new qt;_.push(M.x,y,M.z,0);for(const D of[-14.4,14.4])_.box("fabricBlue",1.1,8.5,.16,D,5,-4.1),_.box("whiteFabric",1.1,8.5,.17,D,5,-4.02),_.box("fabricRed",1.1,8.5,.16,D+(D>0?1.1:-1.1),5,-4.1);_.pop(),_.build(e,t,{cast:!0,receive:!1});const S=[{x:-58,z:92,roof:"fabricRed",wall:"whiteFabric",s:3.6},{x:-92,z:68,roof:"fabricBlue",wall:"whiteFabric",s:3.4},{x:62,z:95,roof:"fabricYellow",wall:"whiteFabric",s:3.7},{x:92,z:70,roof:"fabricRed",wall:"whiteFabric",s:3.2},{x:-128,z:88,roof:"fabricYellow",wall:"whiteFabric",s:3.2}];for(const D of S){const ne=nt(D.x,D.z),ee=new qt;ee.push(D.x,ne,D.z,i()*.5),ee.box("stone",D.s*2+.3,.25,D.s*2+.3,0,.1,0);for(const pe of[-1,1])for(const Pe of[-1,1])ee.cyl("whiteFabric",.06,.07,2.5,6,pe*D.s,1.35,Pe*D.s),ee.box(D.wall,.06,2.1,D.s*2,pe*D.s,1.15,0),ee.box(D.wall,D.s*2,2.1,.06,0,1.15,Pe*D.s);ee.box(D.roof,D.s*2+.5,.18,D.s*2+.5,0,2.62,0),ee.add(D.roof,new Dn(D.s*2.9,2.7,4),0,2.7+1.35,0,0,Math.PI/4,0),ee.box("whiteFabric",D.s*1.1,.85,1.6,0,.65,0),ee.box("fabricRed",2.6,.08,1.7,0,1.1,.05),ee.pop(),ee.build(e,t,{cast:!0,receive:!0}),n.colliders.push({x:D.x,z:D.z,r:D.s*.62,kind:"tent"})}const w=new qt,I=s.count;for(let D=-22;D<=20;D+=6){const ne=((r+D)%I+I)%I,ee=s.points[ne];for(const pe of[-1,1]){if(Math.abs(D)<2)continue;const Pe=l+2.9,Oe=ee.x+s.lx[ne]*Pe*pe,Xe=ee.z+s.lz[ne]*Pe*pe,qe=nt(Oe,Xe);w.push(Oe,qe,Xe,0),w.cyl("whiteFabric",.065,.085,6.4,6,0,3.2,0),w.sphere("gold",.12,8,6,0,6.48,0);const K=5.85;w.box("fabricBlue",.62,.95,.05,.38,K,0),w.box("whiteFabric",.62,.95,.05,1,K,0),w.box("fabricRed",.62,.95,.05,1.62,K,0),w.pop()}}w.build(e,t,{cast:!0,receive:!1});const N=new qt;for(const D of[-16,-10,10,16]){const ne=((r+D)%I+I)%I,ee=s.points[ne],pe=nt(ee.x,ee.z)+6.05,Pe=l+2.9,Oe=ee.x+s.lx[ne]*Pe,Xe=ee.z+s.lz[ne]*Pe,qe=ee.x-s.lx[ne]*Pe,K=ee.z-s.lz[ne]*Pe,ie=["fabricBlue","whiteFabric","fabricRed","fabricYellow"],_e=13;for(let Ee=1;Ee<_e;Ee++){const ye=Ee/_e,Ye=Oe+(qe-Oe)*ye,j=Xe+(K-Xe)*ye,L=Math.sin(ye*Math.PI)*.85,Q=pe-L-.35;N.box(ie[Ee%ie.length],.52,.62,.035,Ye,Q,j,0,Math.atan2(qe-Oe,K-Xe),0)}for(let Ee=0;Ee<_e-1;Ee++){const ye=Ee/_e,Ye=(Ee+1)/_e,j=Oe+(qe-Oe)*ye,L=Xe+(K-Xe)*ye,Q=pe-Math.sin(ye*Math.PI)*.85,se=Oe+(qe-Oe)*Ye,$=Xe+(K-Xe)*Ye,te=pe-Math.sin(Ye*Math.PI)*.85,fe=se-j,ae=$-L,me=Math.hypot(fe,ae);N.box("iron",.025,.025,me,(j+se)/2,(Q+te)/2+.05,(L+$)/2,-.02,Math.atan2(fe,ae),0)}}N.build(e,t,{cast:!1,receive:!1});const O=new qt,V=148,W=132,J=nt(V,W);O.push(V,J,W,-1.2),O.cyl("whiteFabric",.11,.14,9.5,8,0,4.75,0),O.box("fabricNavy",.12,2.3,4.4,0,7.95,2.15,0,Math.PI/2,0),O.box("fabricBlue",.14,2.2,1.42,0,7.95,.75,0,Math.PI/2,0),O.box("whiteFabric",.14,2.2,1.42,0,7.95,2.17,0,Math.PI/2,0),O.box("fabricRed",.14,2.2,1.42,0,7.95,3.59,0,Math.PI/2,0),O.pop(),O.build(e,t,{cast:!0,receive:!1}),n.festival={stagePos:M,gantryPos:{x:o.x,z:o.z}}}function mi(n,e,t,i,s=1,r={}){const o=r.w??.95,a=r.h??1.45,l=r.shutter??"shutterBlue",c=r.lit?"glassLit":"glass",h=r.shutters!==!1,u=i+s*.03;if(n.box(c,o,a,.08,e,t,u),n.box("trim",o+.24,.11,.14,e,t+a/2+.07,u+s*.02),n.box("trim",o+.24,.11,.14,e,t-a/2-.07,u+s*.02),n.box("trim",.11,a+.1,.14,e-o/2-.07,t,u+s*.02),n.box("trim",.11,a+.1,.14,e+o/2+.07,t,u+s*.02),n.box("trim",.055,a,.12,e,t,u+s*.045),n.box("trim",o,.05,.12,e,t+a*.12,u+s*.045),h){const d=o*.46;for(const f of[-1,1])n.box(l,d,a+.12,.085,e+f*(o/2+d/2+.3),t,u+s*.025,0,0,0),n.box("iron",d*.8,.035,.03,e+f*(o/2+d/2+.3),t+a*.25,u+s*.075),n.box("iron",d*.8,.035,.03,e+f*(o/2+d/2+.3),t-a*.25,u+s*.075)}}function _x(n,e,t,i={}){const s=i.w??2.4,r=i.h??2,o=t+.03;n.box(i.lit===!1?"glass":"glassLit",s,r,.08,e,1.55,o),n.box("woodDark",s+.25,.16,.2,e,.5,o+.04),n.box("woodDark",s+.25,.14,.2,e,2.62,o+.04),n.box("woodDark",.13,r,.2,e-s/2-.06,1.55,o+.04),n.box("woodDark",.13,r,.2,e+s/2+.06,1.55,o+.04);const a=7,l=(s+.7)/a;for(let c=0;c<a;c++){const h=c%2===0?i.awningA??"fabricRed":i.awningB??"whiteFabric";n.box(h,l+.01,.07,1.9,e-(s+.7)/2+l*(c+.5),3.05,o+.85,.32,0,0)}}function _l(n,e){const{x:t,z:i,ry:s=0,w:r=11,d:o=9,h:a=7.2,floors:l=2,baseY:c,wall:h="wallCream",roof:u="roofTerracotta",shutter:d="shutterBlue",chimney:f=!0,door:g="doorGreen",litProb:v=.35,rng:m,shop:p=null,sign:M=null}=e,y=c??0;n.push(t,y,i,s),n.box("stone",r+.24,3.2,o+.24,0,-1.25,0),n.box(h,r,a,o,0,.3+a/2,0);const x=.3+a,T=2+(m?m()*.9:.4);if(Qn(n,u,h,r,o,0,x,0,T,.5),n.box("trim",r+.14,.18,o+.14,0,x-.04,0),f){const w=(m?m()-.5:.2)*r*.55;n.box("stone",.72,2.1,.72,w,x+T*.55+.55,-.35),n.box("stoneDark",.9,.18,.9,w,x+T*.55+1.62,-.35)}const A=a/l,P=r>11.5?3:2,C=P===3?[-r*.31,0,r*.31]:[-r*.25,r*.25],_=o/2,S=(m?m()-.5:-.2)*r*.25;n.box("trim",1.36,2.5,.14,S,1.55,_+.04),n.box(g,1.04,2.26,.1,S,1.44,_+.09),n.box("gold",.08,.08,.06,S+.32,1.48,_+.16),n.box("stone",1.6,.2,.55,S,.26,_+.3);for(let w=0;w<l;w++){const I=.3+A*(w+.5)+.28;for(let N=0;N<P;N++){if(w===0&&Math.abs(C[N]-S)<1.35)continue;const O=m?m()<v:!1;mi(n,C[N],I,_,1,{shutter:d,lit:O,w:.95,h:1.38})}if(w<2)for(const N of[-r*.24,r*.24]){const O=m?m()<v*.6:!1;mi(n,N,I,-o/2,-1,{shutter:d,lit:O,w:.9,h:1.3,shutters:!1})}}p&&_x(n,p.x??-r*.12,_,p);for(const w of[-1,1])for(let I=0;I<l;I++){const N=.3+A*(I+.5)+.28;for(const O of[-o*.2,o*.2]){const V=O,W=w*(r/2)+w*.03;n.box("glass",.08,1.25,.8,W,N,V),n.box("trim",.13,.09,.95,W+w*.01,N+.69,V),n.box("trim",.13,.09,.95,W+w*.01,N-.69,V),n.box(d,.075,1.33,.36,W+w*.04,N,V-.61),n.box(d,.075,1.33,.36,W+w*.04,N,V+.61)}}n.pop()}function ya(n,e,t,i,s,{bg:r="#1f3f7a",fg:o="#fff8e7",accent:a="#ffd24a",width:l=2.6,height:c=1.3,postH:h=3.4}={}){const u=new qt,d=Mx(e,t);u.push(e,d,t,i),u.cyl("iron",.07,.09,h,8,-l/2-.15,h/2,0),u.box("iron",l+.5,.07,.07,0,h-.2,0),u.sphere("gold",.12,10,8,-l/2-.15,h+.08,0),u.pop(),u.build(n.scene,n.materials,{cast:!0,receive:!1});const f=zt(768,384,(M,y,x)=>{M.fillStyle=r,M.fillRect(0,0,y,x),M.strokeStyle=a,M.lineWidth=12,M.strokeRect(10,10,y-20,x-20),M.strokeStyle="rgba(255,255,255,0.35)",M.lineWidth=3,M.strokeRect(26,26,y-52,x-52),M.textAlign="center",M.textBaseline="middle",M.fillStyle=o,M.font='700 104px "Bebas Neue", sans-serif',s.forEach((T,A)=>{M.font=A===0?`700 ${s.length>1?128:148}px "Bebas Neue", sans-serif`:'600 44px "Manrope", sans-serif',M.fillStyle=A===0&&s.length>1?o:a,M.fillText(T,y/2,s.length>1?A===0?x*.42:x*.76:x*.5)})}),g=new mt({map:f,roughness:.55,metalness:.1,side:jt,emissive:16777215,emissiveMap:f,emissiveIntensity:.35}),v=new He(new Gt(l,c),g),m=Math.cos(i),p=Math.sin(i);v.position.set(e-p*.25,d+h-.85,t+m*.25),v.rotation.y=i,v.castShadow=!0,n.scene.add(v)}function Mx(n,e){return nt(n,e)}function yx(){return zt(512,512,(n,e,t)=>{const i=gn(303);n.fillStyle="#b8a487",n.fillRect(0,0,e,t);const s=8,r=8;for(let o=0;o<s;o++)for(let a=0;a<r+1;a++){const l=o%2*(e/r/2),c=a*e/r-l,h=o*t/s,u=165+Math.floor(i()*45);n.fillStyle=`rgb(${u+12},${u},${u-22})`,n.fillRect(c+2,h+2,e/r-4,t/s-4),n.fillStyle="rgba(255,240,210,0.12)",n.fillRect(c+4,h+4,e/r-8,3)}for(let o=0;o<9e3;o++)n.fillStyle=i()>.5?"rgba(70,55,40,0.16)":"rgba(255,240,215,0.12)",n.fillRect(i()*e,i()*t,1+i()*2,1+i()*2);for(let o=0;o<60;o++)n.fillStyle="rgba(92,105,58,0.18)",n.beginPath(),n.ellipse(i()*e,i()*t,4+i()*10,2+i()*5,i()*3,0,6.3),n.fill()},{repeat:!0})}function Sx(n,e,t,i,s){const r=nt(t,i);e.push(t,r,i,s),e.box("stone",13.2,3.4,20.4,0,-1.2,-1),e.box("wallBeige",12.4,9.2,19.6,0,4.6,-1),Qn(e,"roofTerracottaDark","wallBeige",12.4,19.6,0,9.2,-1,3.6,.5);for(const g of[-1,1])for(let v=0;v<5;v++)e.box("stone",.85,6.8,1,g*6.55,3.4,-9.2+v*4.1),e.box("stone",.6,1.8,.9,g*6.55,7.6,-9.2+v*4.1);for(const g of[-1,1])for(let v=0;v<4;v++){const m=-7.2+v*4.1;e.box(v%2?"glassLit":"glass",.1,2.6,.85,g*6.23,5.8,m),e.box("trim",.16,2.9,.14,g*6.25,5.8,m-.52),e.box("trim",.16,2.9,.14,g*6.25,5.8,m+.52)}const o=8.82;e.box("trim",2.9,3.9,.2,1,2.2,o),e.box("woodDark",2.2,3.5,.16,1,2.05,o+.1),e.box("gold",.12,.12,.08,1.55,2,o+.2),e.add("stone",new St(1.55,1.55,.32,18,1,!1,0,Math.PI),1,4.1,o+.02,Math.PI/2,Math.PI/2,0),e.cyl("trim",1.85,1.85,.16,24,1,7.4,o+.06,Math.PI/2,0,0),e.cyl("glassLit",1.42,1.42,.18,24,1,7.4,o+.11,Math.PI/2,0,0);for(let g=0;g<8;g++)e.box("stoneDark",.09,2.85,.1,1,7.4,o+.23,0,0,g*Math.PI/8),e.box("stoneDark",.09,2.85,.1,1,7.4,o+.24,0,0,g*Math.PI/8+Math.PI/2);const a=-6.9,l=6.2;e.box("stone",5.9,3.4,5.9,a,-1.2,l),e.box("wallBeige",5.2,19,5.2,a,9.5,l),e.box("trim",5.7,.42,5.7,a,18.85,l),e.box("trim",5.6,.3,5.6,a,13.2,l);for(const g of[-1,1])e.box("iron",1.3,2.7,.16,a+g*2.62,16.5,l),e.box("iron",.16,2.7,1.3,a,16.5,l+g*2.62),e.add("trim",new St(.65,.65,.18,14,1,!1,0,Math.PI),a+g*2.64,17.85,l,Math.PI/2,Math.PI/2,0),e.add("trim",new St(.65,.65,.18,14,1,!1,0,Math.PI),a,17.85,l+g*2.64,Math.PI/2,0,0);e.box("roofSlateDark",5.6,.35,5.6,a,19.15,l),e.add("roofSlate",new Dn(4.25,8.6,4),a,19.3+4.3,l,0,Math.PI/4,0),e.box("gold",.13,1.9,.13,a,28.3,l),e.box("gold",.8,.13,.13,a,28.55,l),e.sphere("gold",.25,10,8,a,27.5,l),e.pop();const c=Math.cos(s),h=Math.sin(s),u=(g,v)=>({x:t+g*c+v*h,z:i-g*h+v*c}),d=u(0,-1);n.colliders.push({x:d.x,z:d.z,r:9.2,kind:"church"});const f=u(a,l);n.colliders.push({x:f.x,z:f.z,r:3.8,kind:"tower"})}function bx(n,e,t,i){const s=nt(t,i);e.push(t,s,i,0),e.cyl("stone",3.15,3.3,.95,28,0,.45,0),e.cyl("stoneDark",3.4,3.4,.16,28,0,.08,0),e.cyl("stone",2.82,2.82,.2,28,0,.9,0),e.cyl("stone",.55,.75,2,12,0,1.65,0),e.cyl("stone",1.55,1.15,.4,20,0,2.75,0),e.cyl("stone",.3,.45,1.4,10,0,3.45,0),e.sphere("gold",.28,12,10,0,4.28,0),e.cyl("gold",.06,.1,.7,8,0,4.75,0),e.pop();const r=n.materials.water,o=new He(new Ps(2.86,32),r);o.rotation.x=-Math.PI/2,o.position.set(t,s+.97,i);const a=new He(new Ps(1.42,24),r);a.rotation.x=-Math.PI/2,a.position.set(t,s+2.98,i),n.scene.add(o,a),n.colliders.push({x:t,z:i,r:3.7,kind:"fountain"})}function Ex(n,e,t,i=0,s=4.6){const r=nt(e,t);n.push(e,r,t,i),n.cyl("iron",.07,.12,s,8,0,s/2,0),n.cyl("iron",.2,.28,.35,10,0,.17,0),n.box("iron",.9,.08,.08,.4,s-.1,0),n.box("iron",.3,.1,.3,.82,s-.25,0),n.box("lampGlow",.26,.46,.26,.82,s-.52,0),n.box("iron",.38,.08,.38,.82,s-.79,0),n.pop()}function Tx(n){const e=new qt,t=gn(4242),i=n.routes.grand,s=i.count,r=n.nearestOnRoute("grand",556,-155).idx,o=Math.max(1,Math.round(14.3/i.step)),a=["wallCream","wallOchre","wallRose","wallWhite","wallBeige","wallOchre"],l=["shutterBlue","shutterSage","shutterBlue","shutterRed","shutterLav","shutterSage"],c=["doorGreen","doorRed","wood","doorGreen"],h=["roofTerracotta","roofTerracottaDark","roofTerracotta","roofTerracotta"];n.materials.plaza=new mt({map:yx(),roughness:.9,metalness:0,envMapIntensity:.4}),n.materials.plaza.map.repeat.set(9,4.4);const u={x:481,z:-156.5},d=nt(u.x,u.z),f=new He(new Gt(96,44,1,1),n.materials.plaza);f.rotation.x=-Math.PI/2,f.position.set(u.x,d+.075,u.z),f.receiveShadow=!0,n.scene.add(f);let g=!1,v=!1;for(let M=0;M<46;M++){const x=((r+M*o)%s+s)%s,T=i.points[x],A=i.tx[x],P=i.tz[x],C=i.lx[x],_=i.lz[x],S=Math.atan2(A,P);if(T.x>562)continue;if(T.x<364)break;const w=T.x>431&&T.x<531;for(const I of[-1,1]){if(I===-1&&w||M%7===3&&I===1)continue;const O=10.2+t()*2.3,V=8.4+t()*1.4,W=t()>.72?3:2,J=W===3?8.6+t()*.5:6.2+t()*1,ne=3.9+t()*.7+V/2,ee=T.x+C*ne*I,pe=T.z+_*ne*I,Pe=S+(I===1?-Math.PI/2:Math.PI/2),Oe=a[Math.floor(t()*a.length)],Xe=l[Math.floor(t()*l.length)],qe=h[Math.floor(t()*h.length)],K=c[Math.floor(t()*c.length)];let ie=null;!g&&T.x<442&&T.x>392?(ie={x:-O*.12,awningA:"fabricRed",awningB:"whiteFabric",w:3.6},g=!0):!v&&T.x>530&&T.x<560?(ie={x:O*.1,awningA:"fabricBlue",awningB:"whiteFabric",w:3.3},v=!0):t()<.18&&(ie={x:(t()-.5)*O*.25,awningA:t()>.5?"fabricYellow":"shutterSage",awningB:"whiteFabric",w:2.8}),_l(e,{x:ee,z:pe,ry:Pe,w:O,d:V,h:J,floors:W,baseY:nt(ee,pe),wall:Oe,roof:qe,shutter:Xe,door:K,rng:t,litProb:.42,shop:ie}),n.colliders.push({x:ee,z:pe,r:Math.max(O,V)*.47,kind:"house"})}}Sx(n,e,510.5,-148.5,.1),bx(n,e,479,-157.5);const m=[[442,-176,0],[466,-168,0],[494,-169,0],[520,-176,0],[447,-142,Math.PI],[469,-137,Math.PI],[514,-133,Math.PI],[538,-181,Math.PI/2],[414,-186,-Math.PI/2],[567,-166,.4],[386,-196,.2],[491,-186,Math.PI]];for(const[M,y,x]of m)Ex(e,M,y,x);for(let M=0;M<9;M++){const y=438+M*10.2;for(const x of[-177.5,-135.2]){if(x<-170&&y>452&&y<470)continue;const T=nt(y,x);e.cyl("stoneDark",.2,.25,.85,8,y,T+.42,x),e.sphere("stoneDark",.24,8,6,y,T+.9,x)}}e.build(n.scene,n.materials,{cast:!0,receive:!0}),ya(n,439.5,-175.5,.06,["BOULANGERIE","ARTISAN · DEPUIS 1926"],{bg:"#173a6b",accent:"#ffd24a",postH:3.6}),ya(n,523.5,-175,-.06,["CAFÉ DE LA PLACE","CAFÉ · GLACES · APÉRO"],{bg:"#6a1c24",accent:"#ffe2a8",postH:3.6}),ya(n,577,-142,-.5,["LUMIÈRE-SUR-VALLÉE","Village fleuri · 1 240 hab."],{bg:"#f3efe2",fg:"#1b2a46",accent:"#1f4fd8",postH:2.9,width:3,height:1.3});const p=new qt;for(const[M,y]of[[-10,-7],[10,-7],[-10,9],[10,9]]){const x=479+M,T=-157.5+y,A=nt(x,T);p.box("stone",2.4,.7,.9,x,A+.38,T),p.box("soil",2.15,.12,.68,x,A+.76,T);for(let P=0;P<7;P++)p.sphere(P%2?"flowerPurple":"flowerPink",.24,7,6,x-.85+P*.28,A+.95+P%3*.06,T+Math.sin(P*3)*.16)}p.build(n.scene,n.materials,{cast:!0,receive:!1}),n.villageInfo={plazaCenter:u,plazaY:d}}function wx(n,e,t,i,s=3.4){n.cyl("wood",.09,.12,1,6,e,i+.5,t),n.cone("hedge",.78,s,8,e,i+1+s/2,t),n.sphere("hedge",.5,8,6,e,i+1.05,t)}function Mh(n,e,t,i){n.box("stone",13.4,.14,13.4,e,i+.12,t),n.box("hedge",13,.72,.52,e,i+.55,t-6.2),n.box("hedge",13,.72,.52,e,i+.55,t+6.2),n.box("hedge",.52,.72,12,e-6.2,i+.55,t),n.box("hedge",.52,.72,12,e+6.2,i+.55,t);for(const s of[1,-1])n.box("hedge",.44,.5,7.2,e,i+.42,t,0,0,s*.78),n.box("hedgeLight",.44,.5,7.2,e,i+.42,t,0,s*Math.PI/2,s*.78);for(const s of[-1,1])for(const r of[-1,1])n.box("flowerPurple",2.6,.28,2.6,e+s*3.2,i+.32,t+r*3.2,0,Math.PI/4,0),n.box("hedgeLight",.28,.5,5,e+s*3.45,i+.55,t,0,0,0);for(const s of[-1,1])for(const r of[-1,1])wx(n,e+s*5.3,t+r*5.3,i+.18,3.2);n.cyl("stone",.42,.3,.9,10,e,i+.7,t),n.sphere("flowerPink",.5,10,8,e,i+1.35,t)}function Ax(n){const e=new qt,t=gn(909),{x:i,z:s}=Ge.chateau,r=-.12,o=nt(i,s),a=n.materials,l=(p=.45)=>t()<p;e.push(i,o,s,r),e.box("stone",76,3.4,16.4,0,-1.2,0),e.box("stone",76,.5,16.4,0,.55,0),e.box("trim",76.4,.16,16.8,0,.82,0),e.box("stone",13.5,.28,1.9,0,.66,8.75),e.box("stone",15.5,.28,1.6,0,.42,9.8),e.box("stone",18,.28,1.5,0,.18,10.8),e.box("trim",18.3,.09,.22,0,.36,10.1);const c=13.2;e.box("chateauStone",30,12.4,12,0,.8+6.2,-2),e.box("trim",30.3,.34,12.3,0,.8+.17,-2),e.box("trim",30.25,.32,12.25,0,c-.18,-2),Qn(e,"roofSlate","chateauStone",30,12,0,c,-2,4.8,.55);const h=10.8;for(const p of[-1,1])e.box("chateauStone",11,10,10,p*20.5,.8+5,-1.5),e.box("trim",11.2,.3,10.2,p*20.5,h-.15,-1.5),Qn(e,"roofSlateDark","chateauStone",11,10,p*20.5,h,-1.5,3.4,.5);const u=14;for(const p of[-1,1])e.box("chateauStone",10,13.2,12,p*30.8,.8+6.6,-1.2),e.box("trim",10.25,.34,12.25,p*30.8,u-.17,-1.2),Qn(e,"roofSlate","chateauStone",10,12,p*30.8,u,-1.2,4.4,.6);for(const p of[-1,1]){const M=p*37.2,y=1.6;e.cyl("chateauStone",3.2,3.55,15.2,18,M,.8+7.6,y),e.cyl("trim",3.55,3.55,.42,18,M,.92,y),e.cyl("trim",3.5,3.35,.4,18,M,15.95,y),e.cyl("roofSlateDark",3.95,3.55,.5,18,M,16.4,y),e.add("roofSlate",new Dn(4.15,7.2,18),M,16.65+3.6,y),e.sphere("gold",.3,12,10,M,23.95,y),e.cyl("gold",.05,.07,1,6,M,24.5,y);for(const[x,T]of[[5.4,!0],[9.4,!1],[13.2,!0]])mi(e,M-p*.35,x,y+3.3,1,{w:.85,h:1.6,shutters:!1,lit:T})}for(const p of[-8.3,-2.8,2.8,8.3])e.box("trim",1.05,.34,1.05,p,.97,5.3),e.cyl("chateauStone",.34,.4,9.9,14,p,.8+.34+4.95,5.3),e.box("trim",.98,.3,.98,p,11.2,5.3),e.box("trim",1.14,.18,1.14,p,11.43,5.3);e.box("chateauStone",21.4,.72,2.2,0,11.86,4.65),e.box("trim",21.8,.2,2.6,0,12.32,4.65),e.box("trim",21.7,.16,.3,0,13.22,5.8);for(let p=0;p<=20;p++)e.box("trim",.14,.72,.14,-10.2+p*1.02,12.82,5.8);for(const p of[-10.3,10.3])e.box("trim",.5,.95,.5,p,12.86,5.8);e.add("chateauStone",vx(19.2,3.3,.85),0,13.3,4.15);for(const p of[-1,1])e.box("trim",10.6,.24,1.05,p*4.72,14.88,4.15,0,0,-p*Math.atan2(3.3,9.6));e.box("trim",19.8,.3,1.05,0,13.34,4.15),e.cyl("gold",.78,.78,.2,24,0,14.62,4.66,Math.PI/2,0,0),e.add("gold",new jn(.92,.1,8,28),0,14.62,4.72),e.sphere("gold",.34,12,10,0,14.62,4.8);const d=4.02;for(const p of[-12.2,12.2,-4.1,4.1])for(const[M,y,x]of[[3.6,2.5,.55],[8,2.5,.5],[11.1,1.35,.35]])mi(e,p,M,d,1,{w:p===4.1||p===-4.1?1.15:1.28,h:y,lit:l(x),shutter:"shutterBlue"});e.box("trim",3.5,4.5,.26,0,.8+2.3,d+.02),e.cyl("trim",1.75,1.75,.26,24,0,.8+4.55,d+.03,Math.PI/2,0,0),e.box("woodDark",2.7,4.1,.2,0,.8+2.1,d+.15),e.cyl("woodDark",1.35,1.35,.2,24,0,.8+4.15,d+.16,Math.PI/2,0,0),e.box("glassLit",1.2,1,.1,0,.8+5,d+.29),e.box("gold",.1,.55,.1,-.35,.8+2.15,d+.3),e.box("gold",.1,.55,.1,.35,.8+2.15,d+.3),e.box("trim",4.6,.3,.8,0,.8+6.38,d+.35);for(const p of[-1,1]){for(const M of[18.2,23])for(const[y,x]of[[3.8,.5],[8.1,.45]])mi(e,p*M,y,3.52,1,{w:1.1,h:2.25,lit:l(x),shutter:"shutterBlue"});for(const M of[28.2,33.2])for(const[y,x]of[[3.8,.5],[7.8,.45],[11.3,.35]])mi(e,p*M,y,4.82,1,{w:1.1,h:2.2,lit:l(x),shutter:"shutterBlue"})}for(const p of[-1,1])for(const M of[19.5,23])mi(e,p*M,4,-6.52,-1,{w:1,h:1.8,lit:l(.35),shutter:"shutterBlue",shutters:!1});for(const p of[-9.5,-3.2,3.2,9.5])e.box("chateauStone",2.2,2.1,2.4,p,c+2.1,1.55),Qn(e,"roofSlateDark","chateauStone",2.4,2.4,p,c+3.15,1.55,1.2,.3),mi(e,p,c+2.2,2.77,1,{w:.78,h:1.15,lit:l(.5),shutters:!1});for(const[p,M]of[[-11.5,-3.6],[11.5,-3.6],[0,-5.5]])e.box("chateauStone",1.15,3.1,1.15,p,c+5.2,M),e.box("trim",1.4,.24,1.4,p,c+6.82,M);for(const p of[-12.5,0,12.5]){const M=p===0?c+4.8:c+3.6;e.cyl("trim",.06,.08,4,6,p,M+2,-2),e.sphere("gold",.16,8,6,p,M+4.05,-2);const y=M+3.4;e.box("fabricBlue",.5,.8,.05,p+.32,y,-2),e.box("whiteFabric",.5,.8,.05,p+.82,y,-2),e.box("fabricRed",.5,.8,.05,p+1.32,y,-2)}Mh(e,-27,24.5,.08),Mh(e,27,24.5,.08);for(const p of[-1,1])e.box("stone",1.5,1.2,1.5,p*10.3,.62,11),e.box("trim",1.7,.16,1.7,p*10.3,1.26,11),e.cyl("stone",.55,.32,.9,12,p*10.3,1.8,11),e.sphere("flowerPink",.62,10,8,p*10.3,2.55,11),e.sphere("hedgeLight",.48,8,6,p*10.3+.35,2.35,11.25);for(const p of[-1,1]){e.box("stone",1.6,4.4,1.6,p*7.4,2.1,40),e.box("trim",1.9,.3,1.9,p*7.4,4.4,40),e.sphere("stone",.55,12,10,p*7.4,4.95,40),e.box("iron",.14,3,5.4,p*10.3,1.65,38.4,0,p*.7,0);for(let M=0;M<5;M++)e.box("iron",.08,3.2,.08,p*(8.3+M*.78),1.95,37+M*.86,0,p*.7,0)}e.pop(),e.build(n.scene,a,{cast:!0,receive:!0});const f=Math.cos(r),g=Math.sin(r),v=(p,M)=>({x:i+p*f+M*g,z:s-p*g+M*f});{const p=new Gt(35,34,14,12);p.rotateX(-Math.PI/2);const M=p.attributes.position,y=p.attributes.uv;for(let T=0;T<M.count;T++){const A=M.getX(T),C=M.getZ(T)+24.5,_=v(A,C);M.setXYZ(T,A,nt(_.x,_.z)+.085-o,C),y.setXY(T,A/9,C/9)}p.computeVertexNormals();const x=new He(p,a.gravel);x.position.set(i,o,s),x.rotation.y=r,x.receiveShadow=!0,n.scene.add(x)}const m=(p,M,y,x="chateau")=>{const T=v(p,M);n.colliders.push({x:T.x,z:T.z,r:y,kind:x})};m(0,-2,12.5),m(-19,-1.5,6.2),m(19,-1.5,6.2),m(-30.8,-1.2,6.4),m(30.8,-1.2,6.4),m(-37.2,1.6,4.1),m(37.2,1.6,4.1),m(-7.4,40,1.2),m(7.4,40,1.2),n.chateauInfo={x:i,z:s,ry:r,baseY:o}}function Rx(n){const i=nt(-248,146),s=new qt,r=n.materials;s.push(-248,i,146,.45),s.cyl("stone",2.5,3.3,2.4,18,0,.2,0),s.cyl("chateauStone",1.95,2.8,10.4,18,0,5.6,0),s.cyl("stoneDark",1.98,2.05,.35,18,0,4.7,0),s.cyl("stone",3.5,3.5,.16,20,0,4.9,0);for(let l=0;l<16;l++){const c=l/16*Math.PI*2;s.box("woodDark",.1,.9,.1,Math.cos(c)*3.35,5.35,Math.sin(c)*3.35)}s.add("wood",new jn(3.35,.07,6,36),0,5.8,0,Math.PI/2,0,0),s.box("woodDark",1.35,2.4,.28,0,1.9,2.72),s.box("stone",1.7,.25,.5,0,.75,2.95);for(const[l,c,h]of[[0,7.3,2.32],[0,10.5,1.96]])s.box("glass",.7,1.05,.22,l,c,h),s.box("woodDark",.95,.14,.28,l,c+.6,h),s.box("woodDark",.95,.14,.28,l,c-.6,h);s.cyl("stoneDark",2.35,2.25,.4,18,0,10.9,0),s.add("roofTerracottaDark",new Dn(2.5,3.1,18),0,12.15,0),s.sphere("gold",.22,10,8,0,13.82,0),s.pop(),s.build(n.scene,r,{cast:!0,receive:!0});const o=new dn,a=new qt;a.cyl("woodDark",.42,.5,1.4,10,0,0,-.4,Math.PI/2,0,0);for(let l=0;l<4;l++){const c=new qt;c.cyl("woodDark",.14,.18,8.8,8,0,4.1,0),c.box("wood",1.55,5.3,.09,.95,4.75,.12);for(let h=0;h<6;h++)c.box("woodDark",1.7,.07,.12,.95,2.4+h*.95,.19);c.box("woodDark",.09,5.3,.12,.2,4.75,.19),c.box("woodDark",.09,5.3,.12,1.7,4.75,.19),c.pushes=null;for(const[h,u]of c.buckets)for(const d of u){d.rotateZ(l*Math.PI/2);let f=a.buckets.get(h);f||(f=[],a.buckets.set(h,f)),f.push(d)}c.buckets.clear()}a.build(o,n.materials,{cast:!0,receive:!1}),o.position.set(-248+Math.sin(.45)*2.6,i+11.5,146+Math.cos(.45)*2.6),o.rotation.y=.45,n.scene.add(o),n.animated.push(l=>{o.rotation.z-=l*.55}),n.colliders.push({x:-248,z:146,r:3.7,kind:"windmill"})}function Cx(n){const e=new qt,t=gn(5151),i={x:426,z:24,ry:.35};_l(e,{...i,w:17,d:10,h:8.2,floors:2,baseY:nt(i.x,i.z),wall:"wallBeige",roof:"roofTerracottaDark",shutter:"shutterSage",door:"doorGreen",rng:t,litProb:.5}),n.colliders.push({x:i.x,z:i.z,r:9.5,kind:"farmhouse"});const s={x:440,z:44,ry:.35},r=nt(s.x,s.z);e.push(s.x,r,s.z,s.ry),e.box("stone",8.3,3,15.3,0,-1.2,0),e.box("stone",8,6,15,0,3,0),Qn(e,"roofTerracotta","stone",8,15,0,6,0,3.4,.6),e.box("woodDark",3,3.8,.2,0,1.9,7.56),e.box("wood",3.4,.22,.26,0,3.86,7.62),e.box("wood",.22,3.8,.26,0,1.9,7.62),e.pop(),n.colliders.push({x:s.x,z:s.z,r:8.3,kind:"barn"});const o={x:44,z:238,ry:-.4};_l(e,{...o,w:15,d:9.2,h:7.6,floors:2,baseY:nt(o.x,o.z),wall:"wallOchre",roof:"roofTerracotta",shutter:"shutterBlue",door:"doorRed",rng:t,litProb:.45}),n.colliders.push({x:o.x,z:o.z,r:8.5,kind:"farmhouse"});const a={x:61,z:228,ry:-.4},l=nt(a.x,a.z);e.push(a.x,l,a.z,a.ry),e.box("stone",6.4,2.4,9.4,0,-1,0),e.box("wallBeige",6,4.4,9,0,2.2,0),Qn(e,"roofTerracottaDark","wallBeige",6,9,0,4.4,0,2.5,.5),e.box("woodDark",2.4,2.8,.18,0,1.4,4.56),e.pop(),n.colliders.push({x:a.x,z:a.z,r:5.5,kind:"shed"});const c={x:-396,z:66,ry:.35},h=nt(c.x,c.z);e.push(c.x,h,c.z,c.ry),e.box("stone",5.4,2.2,4.4,0,-1,0),e.box("stone",5,3.4,4,0,1.7,0),Qn(e,"roofTerracottaDark","stone",5,4,0,3.4,0,1.8,.4),e.box("woodDark",1.2,2,.16,.6,1,2.06),e.box("glass",.7,.8,.14,-1.2,2.1,2.06),e.pop(),n.colliders.push({x:c.x,z:c.z,r:3.4,kind:"cabanon"}),e.build(n.scene,n.materials,{cast:!0,receive:!0});const u=new St(.78,.78,1.3,14);u.rotateZ(Math.PI/2);const d=new mt({color:14267228,roughness:.95,metalness:0}),f=[],g=[[52,258],[58,263],[34,254],[408,40],[415,48],[432,60],[100,231],[106,227],[-390,52],[-200,290],[180,350],[190,356],[300,400],[-50,300]];for(const[y,x]of g)f.push([y,x,t()*3]),f.push([y+1.2+t(),x+.9+t(),t()*3]);const v=new fu(u,d,f.length),m=new pt,p=new ri,M=new on;f.forEach(([y,x,T],A)=>{M.set(0,T,0),p.setFromEuler(M),m.compose(new U(y,nt(y,x)+.76,x),p,new U(1,1,1)),v.setMatrixAt(A,m)}),v.castShadow=!0,v.receiveShadow=!0,n.scene.add(v)}function no(n,{x:e,z:t,alt:i,scale:s=1,seed:r=0,phase:o=0}){const a=new dn,l=fx(r),c=new mt({map:l,roughness:.65,metalness:0,envMapIntensity:.6}),h=new He(new Ds(8.5,28,22),c);h.scale.set(1,1.22,1),h.position.y=2,h.castShadow=!1,a.add(h);const u=new He(new St(2.3,1.5,2.6,16,1,!0),new mt({color:2828851,roughness:.8,side:jt}));u.position.y=-8.9,a.add(u);const d=new He(new St(.45,.3,.7,10),new kn({color:new xe(4,1.8,.5)}));d.position.y=-10.3,a.add(d);const f=new He(new li(2,1.5,2),new mt({color:7227946,roughness:.9}));f.position.y=-12.2,f.castShadow=!1,a.add(f);const g=new Ft,v=[];for(const[p,M]of[[-.85,-.85],[.85,-.85],[.85,.85],[-.85,.85]])v.push(p,-11.5,M,p*2,-8.1,M*2);g.setAttribute("position",new _t(v,3)),a.add(new du(g,new Hl({color:2760728})));const m=nt(e,t)+i;a.position.set(e,m,t),a.scale.setScalar(s),a.rotation.y=o,n.scene.add(a),n.animated.push((p,M,y)=>{a.position.y=m+Math.sin(M*.32+o)*1.7,a.position.x=e+Math.sin(M*.055+o)*9,a.position.z=t+Math.cos(M*.047+o*1.3)*7,a.rotation.y=o+Math.sin(M*.08+o)*.25})}function Li(n,e,t,i,s,r={}){const o=n.routes[e],l=n.nearestOnRoute(e,t[0],t[1]).idx,c=o.points[l],h=o.width/2+2.6,u=c.x+o.lx[l]*h*i,d=c.z+o.lz[l]*h*i,f=nt(u,d),g=Math.atan2(o.tx[l],o.tz[l]),v=_h(s,{bg:r.bg||"#1d4b8f",fg:r.fg||"#f7f3e8",border:r.border||"#f7f3e8",width:768,height:320,font:r.font||72,arrow:r.arrow??!1}),m=new mt({map:v,roughness:.55,metalness:.1,side:jt}),p=r.w||2.7,M=r.h||1.12,y=new He(new Gt(p,M),m),x=g+Math.PI;y.position.set(u,f+2.7,d),y.rotation.y=x,y.castShadow=!0,n.scene.add(y);const T=new He(new St(.055,.07,2.8,8),n.materials.iron);if(T.position.set(u,f+1.4,d),T.castShadow=!0,n.scene.add(T),r.second){const A=_h(r.second,{bg:r.bg||"#1d4b8f",fg:r.fg||"#f7f3e8",border:r.border||"#f7f3e8",width:768,height:320,font:62,arrow:!0}),P=new He(new Gt(p,M),new mt({map:A,roughness:.55,side:jt}));P.position.set(u,f+2.7+M+.12,d),P.rotation.y=x,P.castShadow=!0,n.scene.add(P)}}function Px(n){Rx(n),Cx(n),no(n,{x:-135,z:-25,alt:74,scale:.85,seed:0,phase:.2}),no(n,{x:-310,z:105,alt:112,scale:1.05,seed:1,phase:1.4}),no(n,{x:225,z:165,alt:88,scale:.95,seed:2,phase:2.2}),no(n,{x:-40,z:-360,alt:165,scale:1.1,seed:0,phase:3.1}),Li(n,"grand",[112,150],1,["LUMIÈRE-SUR-VALLÉE","CHÂTEAU D’AURORE · 2,4 km"],{second:["A7 · NICE","SORTIE 24"],arrow:!0}),Li(n,"circuit",[112,108],-1,["FESTIVAL DE LA LUMIÈRE","PLATEAU DE LAVANDE"],{bg:"#7c4a2b",arrow:!0,font:60}),Li(n,"hill",[63,-164],1,["MONT VENTOUX","BELVÉDÈRE · 2,5 km"],{bg:"#7c4a2b",arrow:!0,font:70}),Li(n,"grand",[250,205],-1,["CLOS DES LUMIÈRES","DÉGUSTATION · VISITES"],{bg:"#5b2b3a",font:64}),Li(n,"grand",[-388,-236],1,["CHÂTEAU D’AURORE","MONUMENT HISTORIQUE"],{bg:"#6b4a25",arrow:!0,font:64}),Li(n,"circuit",[-178,-45],-1,["LAC DES REFLETS","BASE NAUTIQUE · 900 m"],{bg:"#1f5d5a",arrow:!0,font:64}),Li(n,"grand",[470,-183],-1,["LUMIÈRE-SUR-VALLÉE","CENTRE HISTORIQUE"],{bg:"#7c4a2b",font:64})}function Lx(){return zt(32,256,(n,e,t)=>{const i=n.createLinearGradient(0,t,0,0);i.addColorStop(0,"rgba(255,255,255,0.95)"),i.addColorStop(.22,"rgba(255,255,255,0.5)"),i.addColorStop(.65,"rgba(255,255,255,0.14)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,t);for(let s=0;s<10;s++)n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(s*4+1,0,1,t)},{srgb:!1})}function Dx(n){return zt(1024,256,(e,t,i)=>{e.beginPath(),e.moveTo(44,18),e.lineTo(t-36-8,18),e.quadraticCurveTo(t-8,18,t-8,54),e.lineTo(t-8,i-18-36),e.quadraticCurveTo(t-8,i-18,t-36-8,i-18),e.lineTo(44,i-18),e.quadraticCurveTo(8,i-18,8,i-18-36),e.lineTo(8,54),e.quadraticCurveTo(8,18,44,18),e.closePath();const r=e.createLinearGradient(0,0,t,i);r.addColorStop(0,"rgba(8,14,28,0.94)"),r.addColorStop(1,"rgba(14,22,40,0.88)"),e.fillStyle=r,e.fill(),e.strokeStyle="rgba(255,255,255,0.16)",e.lineWidth=3,e.stroke(),e.fillStyle=n.accent,e.fillRect(30,36,16,i-72),e.textBaseline="middle",e.textAlign="left",e.font=`800 34px ${Vi}`,e.fillStyle=n.accent;try{e.letterSpacing="5px"}catch{}e.fillText(n.tag,72,78),e.font=`400 100px ${xr}`,e.fillStyle="#ffffff";try{e.letterSpacing="2px"}catch{}e.fillText(n.name.toUpperCase(),68,152),e.font=`700 30px ${Vi}`,e.fillStyle="rgba(255,255,255,0.62)";try{e.letterSpacing="2px"}catch{}e.fillText("DRIVE IN  ·  PRESS  E",72,214),e.fillStyle=n.accent,e.beginPath(),e.roundRect(t-170,48,110,110,22),e.fill(),e.fillStyle="#0a1020",e.font=`800 78px ${Vi}`,e.textAlign="center",e.fillText("E",t-115,106)})}function Ix(){return zt(256,256,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,20,e/2,t/2,e/2);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.62,"rgba(255,255,255,0)"),i.addColorStop(.78,"rgba(255,255,255,0.75)"),i.addColorStop(.86,"rgba(255,255,255,0.2)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)},{srgb:!1})}function Ux(n){n.eventMarkers={};const e=Lx(),t=Ix();for(const i of mn){const s=n.nearestOnRoute(i.route,i.startAnchor[0],i.startAnchor[1]),r=n.routes[i.route],o=r.points[s.idx],a=Math.atan2(r.tx[s.idx],r.tz[s.idx]),l=nt(o.x,o.z);n.eventStartInfo=n.eventStartInfo||{},n.eventStartInfo[i.id]={x:o.x,z:o.z,y:l,heading:a,idx:s.idx,cum:s.cum};const c=new dn;c.position.set(o.x,l+.08,o.z);const h=new xe(i.accent),u=new kn({map:e,color:h.clone().multiplyScalar(2.2),transparent:!0,opacity:.62,blending:Gi,depthWrite:!1,side:jt,fog:!1}),d=new He(new St(1.5,2.1,26,20,1,!0),u);d.position.y=13,d.renderOrder=5,c.add(d);const f=new He(new Gt(11,11),new kn({map:t,color:h.clone().multiplyScalar(2),transparent:!0,opacity:.95,blending:Gi,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-6}));f.rotation.x=-Math.PI/2,f.position.y=.05,f.renderOrder=4,c.add(f);const g=new He(new jn(3.35,.075,8,56),new kn({color:h.clone().multiplyScalar(2.8),transparent:!0,opacity:.85,blending:Gi,depthWrite:!1,fog:!1}));g.rotation.x=Math.PI/2,g.position.y=.06,c.add(g);const v=Dx(i),m=new Ro({map:v,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1}),p=new Bl(m);p.scale.set(12.2,3.05,1),p.position.y=7.6,p.renderOrder=8,c.add(p),n.scene.add(c),n.eventMarkers[i.id]={group:c,beam:d,ring:g,halo:f,label:p,color:h,baseY:l+.08}}}function Nx(n){xx(n),Tx(n),Ax(n),Px(n),Ux(n)}const Fx=n=>n.index?n.toNonIndexed():n;function wn(n){let e=Fx(n);for(const t of Object.keys(e.attributes))["position","normal","uv"].includes(t)||e.deleteAttribute(t);return e.attributes.uv||e.setAttribute("uv",new Ut(new Float32Array(e.attributes.position.count*2),2)),e}function js(n,e,t,i,s=null){const r=new fu(n,e,t.length),o=new pt,a=new ri,l=new on,c=new U,h=new U;return t.forEach((u,d)=>{i(u,c,h,l,o,a),r.setMatrixAt(d,o),s&&r.setColorAt(d,s(u,d))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=!0,r.receiveShadow=!0,r}function zx(n){const e=gn(987654),t=Object.values(n.routes),i=[[426,24,26],[440,44,20],[44,238,24],[61,228,16],[-248,146,13],[-396,66,11],[-312,-352,72],[481,-156,0]],s=(_,S,w,I={})=>{if(Math.hypot(_,S)>1120||n.roadInfo(_,S).dist<5.75+w)return!1;for(const O of Hn){const{u:V,v:W}=Do(O,_,S);if(Math.abs(V)<O.w/2+4&&Math.abs(W)<O.d/2+4)return!1}if(Math.hypot(_-Ge.lake.x,S-Ge.lake.z)<Ge.lake.radius+6||Math.hypot(_-Ge.village.x,S-Ge.village.z)<118||Math.hypot(_- -15,S-28)<168)return!1;for(const[O,V,W]of i)if(W>0&&Math.hypot(_-O,S-V)<W)return!1;return!0},r=(_,S)=>{const w=t[Math.floor(e()*t.length)],I=Math.floor(e()*w.count),N=e()>.5?1:-1,O=w.width/2+_+e()*(S-_);return{x:w.points[I].x+w.lx[I]*O*N,z:w.points[I].z+w.lz[I]*O*N}},o=[],a=[],l=[],c=["#2f4a2a","#37552f","#2a4230","#3f5c33","#314d2c","#44603a"],h=["#4d6b35","#5b7a3b","#6b8742","#496334","#7a8c45","#58723a","#91933f"],u=["#b8862e","#c99536","#d1a03e","#a87a2b"],d=["#566b39","#6d7c43","#7f8548","#4a5e34","#9a8f50","#6f7f52"];let f=0;for(;a.length<235&&f++<12e3;){const _=e()<.48?r(5.5,24):{x:(e()*2-1)*1040,z:(e()*2-1)*1040};if(!s(_.x,_.z,4.2)||a.some(w=>Math.hypot(w.x-_.x,w.z-_.z)<5.5))continue;const S=e()<.14;a.push({x:_.x,z:_.z,s:.82+e()*.62,yScale:.86+e()*.38,rot:e()*6.28,palette:S?u:h})}for(const[_,S]of[[441,-150],[518,-169],[498,-136],[459,-135],[568,-150],[391,-181]])a.push({x:_,z:S,s:.95+e()*.18,yScale:.95,rot:e()*6.28,palette:h});for(let _=0;_<12;_++){const S=2.1+_*.37,w=Ge.lake.radius+11+e()*9,I=Ge.lake.x+Math.cos(S)*w,N=Ge.lake.z+Math.sin(S)*w;s(I,N,3.5)&&a.push({x:I,z:N,s:.9+e()*.25,yScale:1.25+e()*.25,rot:e()*6.28,palette:e()>.5?u:h})}for(f=0;o.length<180&&f++<12e3;){let _;const S=e();if(S<.3)_=r(4.5,11);else if(S<.52){const w=Hn[0],I=e()>.5?1:-1,N=(e()*2-1)*(w.w/2+14),O=I*(w.d/2+5+e()*16),V=Math.cos(w.rot),W=Math.sin(w.rot);_={x:w.x+N*V-O*W,z:w.z+N*W+O*V}}else _={x:(e()*2-1)*1040,z:(e()*2-1)*1040};s(_.x,_.z,3.2)&&(o.some(w=>Math.hypot(w.x-_.x,w.z-_.z)<3.2)||o.push({x:_.x,z:_.z,s:.72+e()*.55,yScale:.9+e()*.45,rot:e()*6.28}))}{const _=Hn[0],S=Math.cos(_.rot),w=Math.sin(_.rot);for(let I=0;I<13;I++){const N=-_.w/2-4+I*(_.w+8)/12,O=-_.d/2-5.5+(e()-.5)*2.2;o.push({x:_.x+N*S-O*w,z:_.z+N*w+O*S,s:.82+e()*.3,yScale:1+e()*.3,rot:e()*6.28})}for(const[I,N]of[[_.w/2+5,_.d/2+4],[_.w/2+5,_.d/2+12],[-_.w/2-5,-_.d/2-5]])o.push({x:_.x+I*S-N*w,z:_.z+I*w+N*S,s:.86,yScale:1.1,rot:1})}{const _=n.routes.drive;for(let S=2;S<_.count-1;S+=3){const w=_.points[S];for(const I of[-1,1]){const N=7+S%2*.5,O=w.x+_.lx[S]*N*I,V=w.z+_.lz[S]*N*I;o.push({x:O,z:V,s:.62+e()*.12,yScale:.8+e()*.12,rot:e()*6.28})}}}{const{x:_,z:S,ry:w}=n.chateauInfo||{x:-312,z:-352,ry:-.12},I=Math.cos(w),N=Math.sin(w);for(const O of[-19.6,19.6])for(const V of[13,21.5,30,38])o.push({x:_+O*I+V*N,z:S-O*N+V*I,s:.66+e()*.1,yScale:.95+e()*.15,rot:e()*6.28})}for(f=0;l.length<420&&f++<9e3;){const _=e()<.45?r(3,18):{x:(e()*2-1)*1120,z:(e()*2-1)*1120};s(_.x,_.z,1.5)&&l.push({x:_.x,z:_.z,s:.6+e()*1.25,rot:e()*6.28})}const g=So([wn(new Dn(1,4.6,7).translate(0,3.5,0)),wn(new Dn(.78,3.4,7).translate(0,5.8,0)),wn(new Dn(.5,2.5,7).translate(0,7.6,0)),wn(new St(.55,.95,1.2,7).translate(0,1.4,0))]),v=wn(new St(.16,.24,1.8,6).translate(0,.9,0)),m=So([wn(new zi(2.35,1).scale(1.15,.9,1.15).translate(0,5.25,0)),wn(new zi(1.75,1).scale(1.05,.92,1).translate(1.55,4.55,.45)),wn(new zi(1.65,1).scale(1.05,.88,1.1).translate(-1.45,4.65,-.55)),wn(new zi(1.5,1).translate(.15,6.65,-.3))]),p=wn(new St(.25,.42,3.6,8).translate(0,1.8,0)),M=wn(new zi(.95,1).scale(1.15,.72,1.1).translate(0,.55,0)),y=new mt({color:16777215,roughness:.94,metalness:0,envMapIntensity:.3}),x=new mt({color:5192489,roughness:.95}),T=new mt({color:16777215,roughness:1}),A=_=>nt(_.x,_.z),P=(_,S,w,I,N,O,V=0)=>{I.set(0,_.rot,0),O.setFromEuler(I),S.set(_.x,A(_)+V,_.z),w.set(_.s,_.s*(_.yScale||1),_.s),N.compose(S,O,w)};n.scene.add(js(g,y,o,P,_=>new xe(c[Math.floor(e()*c.length)]))),n.scene.add(js(v,x,o,(_,S,w,I,N,O)=>P(_,S,w,I,N,O,-.05),null)),n.scene.add(js(m,y,a,P,_=>new xe(_.palette[Math.floor(e()*_.palette.length)]))),n.scene.add(js(p,x,a,(_,S,w,I,N,O)=>P(_,S,w,I,N,O,-.05),null));const C=js(M,T,l,P,_=>new xe(d[Math.floor(e()*d.length)]));C.castShadow=!1,n.scene.add(C),n.treeCount=o.length+a.length}const Ox=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Bx=`
precision highp float;
uniform vec3 sunDir;
uniform vec3 sunColor;
uniform vec3 zenith;
uniform vec3 horizon;
uniform vec3 groundCol;
uniform vec3 cloudDark;
uniform vec3 cloudLit;
uniform float cloudCover;
uniform float cloudOpacity;
uniform float flash;
uniform float cloudShift;
varying vec3 vDir;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    s += a * noise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return s;
}

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;
  float sd = max(dot(dir, normalize(sunDir)), 0.0);

  // Deep azure zenith melting into a peach-gold horizon
  float hz = smoothstep(-0.02, 0.72, h);
  vec3 col = mix(horizon, zenith, pow(hz, 0.58));
  col = mix(col, vec3(0.40, 0.48, 0.72), exp(-pow(abs(h - 0.20) * 4.6, 2.0)) * 0.42);
  // Warm scattering around the sun and along the horizon
  float warm = exp(-max(h, 0.0) * 7.5);
  col = mix(col, vec3(1.20, 0.56, 0.27), warm * (0.34 + 0.46 * pow(sd, 2.0)));
  col += vec3(1.0, 0.42, 0.16) * pow(sd, 5.0) * 0.55;
  col += vec3(1.0, 0.64, 0.32) * pow(sd, 38.0) * 0.9;
  col += vec3(1.0, 0.82, 0.58) * pow(sd, 420.0) * 4.0;

  // High clouds — backlit, glowing gold near the sun
  if (h > 0.005) {
    vec2 cuv = dir.xz / (h + 0.14);
    vec2 wind = vec2(cloudShift, cloudShift * 0.35);
    float n1 = fbm(cuv * 1.25 + wind + vec2(1.7, 0.3));
    float n2 = fbm(cuv * 3.4 + wind * 1.8 + vec2(8.2, 2.6));
    float density = n1 * 0.68 + n2 * 0.32;
    float thr = mix(0.50, 0.18, clamp(cloudCover, 0.0, 1.0));
    float cloud = smoothstep(thr, thr + 0.28, density);
    // wispy streaks higher up
    float sLo = max(0.30, 0.56 - cloudCover * 0.30);
    float sHi = max(0.48, 0.80 - cloudCover * 0.30);
    float streak = smoothstep(sLo, sHi, fbm(vec2(cuv.x * 0.7 + wind.x, cuv.y * 2.6 + 4.0)));
    cloud = max(cloud, streak * (0.5 + cloudCover * 0.4) * smoothstep(0.6, 0.25, abs(h - 0.32)));
    // Heavy cloud decks close up into a solid overcast layer
    float overcast = smoothstep(0.55, 1.0, cloudCover);
    cloud = max(cloud, overcast * 0.82 * smoothstep(0.02, 0.2, h));
    vec3 ccol = mix(cloudDark, cloudLit, clamp(0.35 + 0.65 * pow(sd, 2.2) + 0.35 * (density - 0.5), 0.0, 1.0));
    ccol += vec3(1.2, 0.58, 0.28) * pow(sd, 7.0) * 1.4 * (1.0 - cloudCover * 0.75);
    float fade = smoothstep(0.015, 0.17, h);
    col = mix(col, ccol, cloud * fade * cloudOpacity);
  }

  // HDR sun disc
  float disc = smoothstep(0.99962, 0.99988, dot(dir, normalize(sunDir)));
  col += sunColor * disc;

  // Below horizon haze
  if (h < 0.0) {
    col = mix(horizon * 0.72, groundCol, smoothstep(0.0, -0.12, h));
  }
  col += vec3(0.72, 0.80, 1.0) * flash;
  gl_FragColor = vec4(col, 1.0);
}`;function yh(n){return new Yt({uniforms:n,vertexShader:Ox,fragmentShader:Bx,side:en,depthWrite:!1,fog:!1})}class kx{constructor(e,t){this.scene=e,this.renderer=t,this.animated=[],this.colliders=[],this.routes={},this.sampleGrid=new Map,this.sunDir=new U(-.84,.205,.31).normalize(),this.rng=gn(20260714),this.textures=this.makeTextures(),this.materials=this.makeMaterials(),this.buildSkyAndLights(),this.buildTerrain(),this.buildRoads(),this.buildFields(),this.buildLake(),mx(this),Nx(this),zx(this),this.buildEnvironment()}makeTextures(){const e={};return e.asphalt=ix(),e.gravel=sx(),e.terrain=rx(),e.terrain.repeat.set(96,96),e.lavender=ox(),e.vineyard=ax(),e.sunflower=lx(),e.flare=ux(),e.smoke=hx(),e.cloud=cx(),e}makeMaterials(){const e=s=>new mt(s),t=s=>new vs(s),i={};return i.asphalt=e({map:this.textures.asphalt,roughness:.82,metalness:.02,envMapIntensity:.55}),i.gravel=e({map:this.textures.gravel,roughness:.95,metalness:0,envMapIntensity:.35}),i.shoulder=e({color:9403745,roughness:1,metalness:0}),i.terrain=e({map:this.textures.terrain,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.45}),i.lavender=e({map:this.textures.lavender,roughness:.96,metalness:0,envMapIntensity:.25}),i.vineyard=e({map:this.textures.vineyard,roughness:.96,metalness:0,envMapIntensity:.25}),i.sunflower=e({map:this.textures.sunflower,roughness:.95,metalness:0,envMapIntensity:.25}),i.wallCream=e({color:15786692,roughness:.92}),i.wallOchre=e({color:15122823,roughness:.92}),i.wallRose=e({color:15319980,roughness:.92}),i.wallWhite=e({color:15985369,roughness:.9}),i.wallBeige=e({color:14600612,roughness:.92}),i.chateauStone=e({color:15655624,roughness:.82,envMapIntensity:.5}),i.stone=e({color:11838860,roughness:.95}),i.stoneDark=e({color:8484202,roughness:.95}),i.roofTerracotta=e({color:12739389,roughness:.82,envMapIntensity:.35}),i.roofTerracottaDark=e({color:10899248,roughness:.85}),i.roofSlate=e({color:4346731,roughness:.62,metalness:.12,envMapIntensity:.8}),i.roofSlateDark=e({color:3095634,roughness:.6,metalness:.15,envMapIntensity:.8}),i.trim=e({color:16183263,roughness:.8}),i.wood=e({color:6044710,roughness:.85}),i.woodDark=e({color:3877405,roughness:.85}),i.doorGreen=e({color:3364938,roughness:.75}),i.doorRed=e({color:8007466,roughness:.75}),i.shutterBlue=e({color:4157344,roughness:.8}),i.shutterSage=e({color:7770492,roughness:.82}),i.shutterRed=e({color:10242621,roughness:.82}),i.shutterLav=e({color:8219299,roughness:.82}),i.iron=e({color:2106411,roughness:.42,metalness:.8,envMapIntensity:1}),i.gold=e({color:14856266,roughness:.25,metalness:.95,envMapIntensity:1.4}),i.glass=e({color:1450543,roughness:.12,metalness:.55,envMapIntensity:1.3}),i.glassLit=e({color:4927768,emissive:16757850,emissiveIntensity:2.8,roughness:.3}),i.lampGlow=e({color:16769184,emissive:16761962,emissiveIntensity:5,roughness:.4}),i.hedge=e({color:3099178,roughness:1}),i.hedgeLight=e({color:4744762,roughness:1}),i.whiteFabric=e({color:16117988,roughness:.8}),i.fabricBlue=e({color:2052056,roughness:.75}),i.fabricRed=e({color:14826556,roughness:.75}),i.fabricYellow=e({color:16764735,roughness:.7}),i.fabricNavy=e({color:1055283,roughness:.8}),i.water=t({color:1726064,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.9,envMapIntensity:1.5,side:jt}),i.water.normalMap=this.makeWaterNormal(),i.water.normalScale.set(.35,.35),i.water.normalMap.repeat.set(9,9),i.soil=e({color:7166529,roughness:1}),i.flowerPurple=e({color:8017352,roughness:.9,emissive:3808368,emissiveIntensity:.25}),i.flowerPink=e({color:14708891,roughness:.9}),i.slateBlue=e({color:5598088,roughness:.7}),i}makeWaterNormal(){return zt(256,256,(e,t,i)=>{const s=gn(77);e.fillStyle="#8080ff",e.fillRect(0,0,t,i);for(let r=0;r<900;r++){const o=s()*t,a=s()*i,l=4+s()*16,c=e.createRadialGradient(o-l*.3,a-l*.3,0,o,a,l);c.addColorStop(0,"rgba(210,210,255,0.35)"),c.addColorStop(1,"rgba(128,128,255,0)"),e.fillStyle=c,e.fillRect(o-l,a-l,l*2,l*2)}},{repeat:!0,srgb:!1})}buildSkyAndLights(){const e={sunDir:{value:this.sunDir.clone()},sunColor:{value:new xe(38,26,13)},zenith:{value:new xe(.025,.105,.36)},horizon:{value:new xe(1.12,.58,.31)},groundCol:{value:new xe(.2,.16,.13)},cloudDark:{value:new xe(.46,.46,.62)},cloudLit:{value:new xe(1.34,.94,.7)},cloudCover:{value:0},cloudOpacity:{value:.86},flash:{value:0},cloudShift:{value:0}};this.skyUniforms=e,this.skyMat=yh(e),this.skyMesh=new He(new Ds(4200,40,24),this.skyMat),this.skyMesh.frustumCulled=!1,this.skyMesh.renderOrder=-10,this.scene.add(this.skyMesh),this.scene.fog=new Ol(13081469,46e-5);const t=new tp(10470655,7231035,.9);this.scene.add(t),this.hemi=t;const i=new qc(16765088,3.7);i.castShadow=!0;const s=this.renderer.getContext(),r=s.getExtension("WEBGL_debug_renderer_info"),o=(r?s.getParameter(r.UNMASKED_RENDERER_WEBGL):s.getParameter(s.RENDERER))||"",a=/SwiftShader|llvmpipe|Software/i.test(o);this.isSoftware=a,this.rendererName=o,i.shadow.mapSize.set(a?1024:2048,a?1024:2048),i.shadow.camera.left=-62,i.shadow.camera.right=62,i.shadow.camera.top=62,i.shadow.camera.bottom=-62,i.shadow.camera.near=20,i.shadow.camera.far=520,i.shadow.bias=-35e-5,i.shadow.normalBias=.035,this.scene.add(i),this.scene.add(i.target),this.sun=i;const l=new qc(8365823,.55);l.position.set(120,80,-160),this.scene.add(l),this.rim=l;const c=new Ro({map:this.textures.flare,color:new xe(2,1.3,.7),transparent:!0,blending:Gi,depthWrite:!1,depthTest:!0,opacity:.9,fog:!1});this.flare=new Bl(c),this.flare.scale.set(420,420,1),this.scene.add(this.flare)}buildEnvironment(){const e=new vl(this.renderer),t=new hu,i=yh({sunDir:{value:this.sunDir.clone()},sunColor:{value:new xe(60,42,22)},zenith:{value:this.skyUniforms.zenith.value.clone()},horizon:{value:this.skyUniforms.horizon.value.clone()},groundCol:{value:new xe(.1,.09,.07)},cloudDark:{value:new xe(.46,.46,.62)},cloudLit:{value:new xe(1.34,.94,.7)},cloudCover:{value:0},cloudOpacity:{value:.86},flash:{value:0},cloudShift:{value:0}}),s=new He(new Ds(100,32,20),i);t.add(s);const r=new He(new Ps(120,24),new kn({color:4997170}));r.rotation.x=-Math.PI/2,r.position.y=-4,t.add(r);const o=e.fromScene(t,.02,.1,500);this.scene.environment=o.texture,this.scene.environmentIntensity=.75,e.dispose(),i.dispose()}buildTerrain(){const e=Ge.size,t=this.isSoftware?180:240,i=new Gt(e,e,t,t);i.rotateX(-Math.PI/2);const s=i.attributes.position,r=new Float32Array(s.count*3),o=new xe,a=new xe(7306813),l=new xe(9147723);new xe(10853204);const c=new xe(5992765),h=new xe(12165215),u=new xe(9207918),d=new xe(10129796),f=new xe(13679757),g=new xe(6706239),v=new xe;for(let p=0;p<s.count;p++){const M=s.getX(p),y=s.getZ(p),x=nt(M,y);s.setY(p,x);const T=Pn(M*.011+4,y*.011+9,3),A=Pn(M*.0038+1,y*.0038+2,3),P=Du(M*.06,y*.06);o.copy(a).lerp(l,Rt(.3,.7,T)).lerp(c,Rt(.35,.75,A)*.55),A>.58&&o.lerp(h,Rt(.58,.78,A)*.55);const C=nx(M,y);C&&(v.set(C.color),o.lerp(v,.82+(P-.5)*.14));for(const w of Hn){const{u:I,v:N}=Do(w,M,y);if(Math.abs(I)<w.w/2+3&&Math.abs(N)<w.d/2+3){o.copy(g).lerp(a,.18);break}}const _=Math.hypot(M-Ge.lake.x,y-Ge.lake.z);_<Ge.lake.radius+16&&o.lerp(f,(1-Rt(Ge.lake.radius-6,Ge.lake.radius+16,_))*.9),o.lerp(v.set(9079386),Rt(38,62,x)*.55),o.lerp(u,Rt(62,88,x)*.7),o.lerp(d,Rt(88,120,x)*.65);const S=.92+(Pn(M*.017+20,y*.017+5,2)-.5)*.28;r[p*3]=o.r*S*1.16,r[p*3+1]=o.g*S*1.16,r[p*3+2]=o.b*S*1.16}i.setAttribute("color",new Ut(r,3)),i.computeVertexNormals();const m=new He(i,this.materials.terrain);m.receiveShadow=!0,m.matrixAutoUpdate=!1,this.terrain=m,this.scene.add(m)}buildRoads(){for(const e of Lo)this.createRoute(e)}createRoute(e){const t=e.points.map(([C,_])=>new U(C,0,_)),i=new gu(t,e.closed,"centripetal",.5),s=i.getLength(),r=Math.round(s/3.5),o=i.getSpacedPoints(r);e.closed&&o.pop();const a=[],l=[],c=[],h=[];let u=0;for(let C=0;C<o.length;C++){const _=o[C];C>0&&(u+=Math.hypot(_.x-o[C-1].x,_.z-o[C-1].z)),a.push(_.x),l.push(_.z),c.push(nt(_.x,_.z)),h.push(u)}let d=u;e.closed&&(d+=Math.hypot(o[0].x-o[o.length-1].x,o[0].z-o[o.length-1].z));const f=a.length,g=new Float32Array(f),v=new Float32Array(f),m=new Float32Array(f),p=new Float32Array(f);for(let C=0;C<f;C++){const _=e.closed?(C-1+f)%f:Math.max(0,C-1),S=e.closed?(C+1)%f:Math.min(f-1,C+1);let w=a[S]-a[_],I=l[S]-l[_];const N=Math.hypot(w,I)||1;w/=N,I/=N,g[C]=w,v[C]=I,m[C]=I,p[C]=-w}const M={id:e.id,name:e.name,closed:e.closed,width:e.width,surface:e.surface,points:o.map((C,_)=>({x:a[_],z:l[_],y:c[_]})),count:f,length:d,cum:h,tx:g,tz:v,lx:m,lz:p,step:d/f,curve:i};this.routes[e.id]=M;const y=24;for(let C=0;C<f;C++){const _=`${Math.floor(a[C]/y)},${Math.floor(l[C]/y)}`;let S=this.sampleGrid.get(_);S||(S=[],this.sampleGrid.set(_,S)),S.push(e.id,C)}const x=e.width/2,T=(C,_,S,w)=>{const I=e.closed?f+1:f,N=new Float32Array(I*2*3),O=new Float32Array(I*2*2),V=[];for(let D=0;D<I;D++){const ne=D%f,ee=a[ne],pe=l[ne],Pe=c[ne]+_+(D===f&&e.closed?nt(ee,pe)-c[ne]:0),Oe=m[ne],Xe=p[ne];N[D*6+0]=ee+Oe*C,N[D*6+1]=Pe,N[D*6+2]=pe+Xe*C,N[D*6+3]=ee-Oe*C,N[D*6+4]=Pe,N[D*6+5]=pe-Xe*C;const qe=(h[ne]+(D===f&&e.closed?d-h[ne]:0))/w;if(O[D*4+0]=0,O[D*4+1]=qe,O[D*4+2]=1,O[D*4+3]=qe,D<I-1){const K=D*2,ie=D*2+1,_e=(D+1)*2,Ee=(D+1)*2+1;V.push(K,ie,_e,ie,Ee,_e)}}const W=new Ft;W.setAttribute("position",new Ut(N,3)),W.setAttribute("uv",new Ut(O,2)),W.setIndex(V),W.computeVertexNormals();const J=new He(W,S);return J.receiveShadow=!0,J.renderOrder=1,J},A=T(x+1.4,.055,this.materials.shoulder,10),P=T(x,.115,e.surface==="gravel"?this.materials.gravel:this.materials.asphalt,9);this.scene.add(A,P),M.roadMesh=P;for(let C=0;C<f;C++)c[C]+=.115;return M}buildFields(){for(const e of Hn){const t=e.type==="vineyard",i=e.type==="lavender"?this.materials.lavender:t?this.materials.vineyard:this.materials.sunflower,s=new Gt(e.w-2,e.d-2,26,16);s.rotateX(-Math.PI/2);const r=s.attributes.position,o=s.attributes.uv,a=Math.cos(e.rot),l=Math.sin(e.rot);for(let h=0;h<r.count;h++){const u=r.getX(h),d=r.getZ(h),f=e.x+u*a+d*l,g=e.z-u*l+d*a;r.setY(h,nt(f,g)+.055),t?o.setXY(h,d/12,u/12):o.setXY(h,u/12,d/12)}s.computeVertexNormals();const c=new He(s,i);c.position.set(e.x,0,e.z),c.rotation.y=e.rot,c.receiveShadow=!0,this.scene.add(c),e.mesh=c}}buildLake(){const e=Ge.lake,t=new He(new Ps(e.radius+6,72),this.materials.water);t.rotation.x=-Math.PI/2,t.position.set(e.x,-1.35,e.z),t.receiveShadow=!0,this.scene.add(t),this.lake=t,this.depth=0}roadInfo(e,t){const s=Math.floor(e/24),r=Math.floor(t/24);let o=null,a=1e12;for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const T=this.sampleGrid.get(`${s+y},${r+x}`);if(T)for(let A=0;A<T.length;A+=2){const P=this.routes[T[A]],C=T[A+1],_=P.points[C],S=e-_.x,w=t-_.z,I=S*S+w*w;I<a&&(a=I,o={r:P,i:C})}}if(!o)return{onRoad:!1,dist:999,route:null,idx:0,lateral:0,type:null};const{r:l,i:c}=o,h=l.points[c],u=Math.sqrt(a),d=e-h.x,f=t-h.z,g=d*l.lx[c]+f*l.lz[c],v=d*l.tx[c]+f*l.tz[c],m=l.width/2,p=u<=m+.9;let M=(l.cum[c]+v)/l.length;return l.closed&&(M=(M%1+1)%1),{onRoad:p,dist:u,route:l,idx:c,lateral:g,along:v,t:M,rawDist:u,heading:Math.atan2(l.tx[c],l.tz[c])}}nearestOnRoute(e,t,i,s=null,r=null){const o=this.routes[e],a=o.count;let l=0,c=a-1;if(s!=null)l=s-r,c=s+r;else{let M=0,y=1e12;for(let x=0;x<a;x+=6){const T=o.points[x],A=t-T.x,P=i-T.z,C=A*A+P*P;C<y&&(y=C,M=x)}l=M-8,c=M+8}let h=0,u=1e12;for(let M=l;M<=c;M++){let y=M;o.closed?y=(y%a+a)%a:y=Math.max(0,Math.min(a-1,y));const x=o.points[y],T=t-x.x,A=i-x.z,P=T*T+A*A;P<u&&(u=P,h=y)}const d=o.points[h],f=t-d.x,g=i-d.z,v=f*o.lx[h]+g*o.lz[h],m=f*o.tx[h]+g*o.tz[h];let p=o.cum[h]+m;return o.closed?p=(p%o.length+o.length)%o.length:p=Ne(p,0,o.length),{idx:h,dist:Math.sqrt(u),lateral:v,cum:p,heading:Math.atan2(o.tx[h],o.tz[h]),route:o}}surfaceAtCar(e,t){const i=this.roadInfo(e,t);return i.onRoad?i.route.surface==="gravel"?{type:"gravel",grip:.9,drag:.35,rough:.85,onRoad:!0,route:i.route}:{type:"asphalt",grip:1,drag:0,rough:.12,onRoad:!0,route:i.route}:{...tx(e,t),onRoad:!1}}setWetness(e){const t=Ne(e,0,1),i=this.materials;if(!i)return;i.asphalt.roughness=ut(.82,.27,t),i.asphalt.color.setScalar(ut(1,.72,t)),i.asphalt.envMapIntensity=ut(.55,1.42,t),i.gravel.roughness=ut(.95,.66,t),i.gravel.color.setScalar(ut(1,.8,t)),i.gravel.envMapIntensity=ut(.35,.72,t),i.terrain.roughness=ut(1,.84,t),i.terrain.color.setScalar(ut(1,.82,t)),i.terrain.envMapIntensity=ut(.45,.72,t);const s=ut(1,.86,t);i.lavender.color.setScalar(s),i.vineyard.color.setScalar(s),i.sunflower.color.setScalar(s),i.shoulder.color.setScalar(ut(1,.8,t)),this.water&&(i.water.roughness=ut(.06,.04,t))}update(e,t,i,s){this.skyMesh.position.copy(i.position),this.cloudShiftAcc=(this.cloudShiftAcc||0)+e*.006*(this.windSpeed??1),this.skyUniforms.cloudShift.value=this.cloudShiftAcc,this.flare&&this.flare.position.copy(i.position).addScaledVector(this.sunDir,1150),this.lake&&this.materials.water.normalMap.offset.set(t*.012,t*.007);for(const r of this.animated)r(e,t,i);s&&(this.sun.position.copy(s).addScaledVector(this.sunDir,260),this.sun.target.position.copy(s),this.sun.target.updateMatrixWorld())}}const Qs=new U;function Mn(n,e,t,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Qs.copy(e),Qs[i]=0,Qs.normalize();const c=.5*o/(o+a),h=1-Qs.angleTo(n)/l;return Math.sign(Qs[t])===1?h*c:a/(o+a)+c+c*(1-h)}class Zl extends li{constructor(e=1,t=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new U,c=new U,h=new U(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new U,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[M+0]=Mn(v,c,"z","y",r,i),f[M+1]=1-Mn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[M+0]=1-Mn(v,c,"z","y",r,i),f[M+1]=1-Mn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[M+0]=1-Mn(v,c,"x","z",r,e),f[M+1]=Mn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),f[M+0]=1-Mn(v,c,"x","z",r,e),f[M+1]=1-Mn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),f[M+0]=1-Mn(v,c,"x","y",r,e),f[M+1]=1-Mn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[M+0]=Mn(v,c,"x","y",r,e),f[M+1]=1-Mn(v,c,"y","x",r,t);break}}static fromJSON(e){return new Zl(e.width,e.height,e.depth,e.segments,e.radius)}}function Le(n,e,t,i=.08,s=4){return new Zl(n,e,t,s,i)}function Se(n,e,t,i=0,s=0,r=0,o=0,a=0,l=0,c=!0){const h=new He(n,e);return h.position.set(i,s,r),h.rotation.set(o,a,l),h.castShadow=c,h.receiveShadow=!1,t.add(h),h}function Sh(n){const e=new Map;for(const t of[...n.children]){if(!t.isMesh)continue;t.updateMatrix();let i=t.geometry.clone();if(i.applyMatrix4(t.matrix),i.index){const r=i.toNonIndexed();i.dispose(),i=r}i.clearGroups();for(const r of Object.keys(i.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&i.deleteAttribute(r);i.attributes.normal||i.computeVertexNormals(),i.attributes.uv||i.setAttribute("uv",new Ut(new Float32Array(i.attributes.position.count*2),2));let s=e.get(t.material);s||(s={cast:!1,geos:[],fallback:t},e.set(t.material,s)),s.cast=s.cast||t.castShadow,s.geos.push(i),n.remove(t)}for(const[t,i]of e){let s;if(i.geos.length===1)s=i.geos[0];else{s=So(i.geos,!1);for(const o of i.geos)o.dispose();s||(s=i.geos[0])}const r=new He(s,t);r.castShadow=i.cast,r.receiveShadow=!1,n.add(r)}}function Hx({color:n=1525704,stripe:e=16052712,accent:t=14956335,plate:i="DH 512 · FR",simple:s=!1}={}){const r=new dn,o=new dn;o.position.y=0,r.add(o);const a=new vs({color:n,metalness:.7,roughness:.22,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.55}),l=new vs({color:new xe(n).multiplyScalar(.52),metalness:.72,roughness:.28,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3}),c=new vs({color:e,metalness:.35,roughness:.28,clearcoat:.95,clearcoatRoughness:.07,envMapIntensity:1.25}),h=new vs({color:t,metalness:.45,roughness:.28,clearcoat:.95,envMapIntensity:1.25}),u=new mt({color:855827,metalness:.55,roughness:.32,envMapIntensity:1.2}),d=new mt({color:592396,metalness:.1,roughness:.68,envMapIntensity:.65}),f=new mt({color:723724,metalness:0,roughness:.9}),g=new mt({color:14278374,metalness:1,roughness:.12,envMapIntensity:1.8}),v=new mt({color:1711395,metalness:.86,roughness:.3,envMapIntensity:1.3}),m=new mt({color:13094101,metalness:.95,roughness:.2,envMapIntensity:1.6}),p=new mt({color:14692907,metalness:.3,roughness:.4,emissive:3802628,emissiveIntensity:.4}),M=new mt({color:9278364,metalness:.9,roughness:.34,envMapIntensity:1.5}),y=new mt({color:15843662,metalness:.95,roughness:.22,envMapIntensity:1.6}),x=new vs({color:661282,metalness:.55,roughness:.045,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.95}),T=new mt({color:15266559,emissive:13624575,emissiveIntensity:5.2,roughness:.25,metalness:.2}),A=new mt({color:16777215,emissive:14478591,emissiveIntensity:6.5,roughness:.3}),P=new mt({color:4850692,emissive:16718354,emissiveIntensity:2.6,roughness:.3}),C=new mt({color:14540253,emissive:16777215,emissiveIntensity:.2,roughness:.3}),_=new mt({color:16754234,emissive:16742938,emissiveIntensity:1.7,roughness:.35}),S=new mt({color:15196886,roughness:.65,metalness:.05}),w=zt(512,128,(j,L,Q)=>{j.fillStyle="#f3f1ea",j.fillRect(0,0,L,Q),j.strokeStyle="#20242c",j.lineWidth=8,j.strokeRect(6,6,L-12,Q-12),j.fillStyle="#1b3fa0",j.fillRect(6,6,58,Q-12),j.fillStyle="#f3f1ea",j.font='700 34px "Manrope", sans-serif',j.textAlign="center",j.textBaseline="middle",j.fillText("F",35,Q/2+2),j.fillStyle="#15181d",j.font='800 72px "Manrope", sans-serif',j.fillText(i,L/2+26,Q/2+4),j.fillStyle="#c02424",j.fillRect(L-58,6,52,Q-12)}),I=new mt({map:w,roughness:.55,metalness:.15});Se(Le(1.72,.08,3.78,.035,3),d,o,0,.25,0),Se(Le(1.8,.22,4.3,.09,4),u,o,0,.36,0),Se(Le(1.91,.48,4.38,.19,6),a,o,0,.665,0);for(const j of[1,-1])Se(Le(.12,.14,2.3,.05,3),u,o,j*.95,.4,0),Se(Le(.035,.04,1.72,.015,2),h,o,j*.985,.43,0);Se(Le(1.84,.34,.62,.16,5),a,o,0,.67,2.05),Se(Le(1.66,.22,1.42,.11,5),a,o,0,.9,1.35,.035,0,0);for(const j of[1,-1])if(Se(Le(.05,.025,1.28,.012,2),l,o,j*.4,1.012,1.32,.035,0,0),!s){Se(Le(.34,.02,.27,.014,3),u,o,j*.31,1.014,1.22,.035,0,0,!1);for(let L=-1;L<=1;L++)Se(Le(.29,.014,.03,.006,2),l,o,j*.31,1.026,1.22+L*.075,.035,0,0,!1)}Se(Le(1.9,.065,.58,.03,3),u,o,0,.365,2.1);for(const j of[1,-1])Se(Le(.035,.13,.48,.015,2),u,o,j*.93,.44,2.09),Se(Le(.22,.04,.34,.02,2),u,o,j*.91,.5,2.08),Se(Le(.06,.03,.26,.01,2),h,o,j*1.01,.5,2.06,0,0,0,!1);Se(Le(1.02,.2,.1,.045,3),d,o,0,.59,2.325),Se(Le(.9,.165,.03,.012,2),u,o,0,.59,2.382,0,0,0,!1);for(let j=0;j<5;j++)Se(Le(.9,.016,.03,.005,2),u,o,0,.525+j*.033,2.392,0,0,0,!1);for(const j of[1,-1])Se(Le(.38,.16,.1,.04,3),d,o,j*.68,.63,2.31,0,j*.32,0),Se(Le(.28,.1,.03,.015,2),u,o,j*.7,.63,2.365,0,j*.32,0,!1);const N=Se(new St(.06,.06,.025,6),y,o,0,.775,2.365,Math.PI/2,0,0);N.castShadow=!1,Se(Le(.54,.15,.035,.012,2),u,o,0,.47,2.36),Se(new Gt(.47,.115),I,o,0,.47,2.381,0,0,0,!1);for(const j of[1,-1])Se(Le(.5,.12,.08,.035,3),d,o,j*.6,.82,2.242,0,j*.26,j*-.1,!1),Se(Le(.44,.085,.14,.035,3),T,o,j*.6,.82,2.252,0,j*.26,j*-.1,!1),Se(new St(.052,.052,.12,14),T,o,j*.62,.822,2.275,Math.PI/2,0,0,!1),Se(Le(.3,.032,.07,.014,2),A,o,j*.63,.748,2.322,0,j*.26,j*-.08,!1),Se(Le(.07,.19,.08,.025,2),A,o,j*.835,.77,2.17,0,j*.4,0,!1),Se(Le(.38,.06,.12,.025,3),u,o,j*.6,.872,2.235,.02,j*.26,j*-.1),Se(Le(.035,.035,.18,.012,2),_,o,j*.952,.72,.66,0,0,0,!1);Se(Le(1.52,.46,2.02,.22,6),a,o,0,1.1,-.34),Se(Le(1.28,.11,1.42,.055,5),a,o,0,1.385,-.4);const O=s?3:4;Se(Le(1.43,.76,.055,.045,O),x,o,0,1.185,.635,-.86,0,0,!1),Se(Le(1.3,.6,.055,.045,O),x,o,0,1.22,-1.26,.98,0,0,!1);for(const j of[1,-1])Se(Le(.045,.29,1.36,.05,O),x,o,j*.752,1.205,-.3,0,0,j*-.12,!1),Se(Le(.06,.34,.1,.025,2),u,o,j*.765,1.19,-.36,0,0,j*-.12),Se(Le(.075,.075,1.32,.03,3),a,o,j*.655,1.415,-.42);for(const j of[1,-1])Se(Le(.2,.03,1.35,.012,2),c,o,j*.235,1.018,1.35,.035,0,0,!1),Se(Le(.2,.025,1.34,.012,2),c,o,j*.235,1.447,-.4,0,0,0,!1),Se(Le(.2,.03,.9,.012,2),c,o,j*.235,.94,-1.72,.07,0,0,!1);for(const j of[1,-1])Se(Le(.32,.085,.06,.028,2),u,o,j*.97,1,.46),Se(Le(.2,.13,.16,.05,3),a,o,j*1.08,1.035,.48),Se(Le(.14,.022,.025,.008,2),_,o,j*1.08,1.045,.565,0,0,0,!1);if(!s){for(const L of[1,-1])Se(Le(.03,.055,.36,.012,2),c,o,L*.958,.78,-.92,0,0,0,!1),Se(Le(.03,.055,.2,.012,2),h,o,L*.958,.73,-.96,0,0,0,!1),Se(Le(.035,.035,.24,.012,2),u,o,L*.958,.9,-.2),Se(Le(.07,.34,.05,.02,2),u,o,L*.77,.96,.62,-.55,0,0),Se(Le(.035,.13,.3,.015,2),u,o,L*.955,.79,.82,0,0,0,!1),Se(Le(.04,.028,.24,.01,2),h,o,L*.966,.825,.82,0,0,0,!1),Se(Le(.04,.028,.24,.01,2),h,o,L*.966,.755,.82,0,0,0,!1);const j=Se(new St(.075,.075,.02,18),u,o,-.957,.8,-1.2,0,0,Math.PI/2,!1);j.castShadow=!1,Se(new Dn(.055,.17,6),u,o,0,1.52,-.98,-.25,0,0,!1)}Se(Le(1.79,.2,1.15,.1,4),a,o,0,.915,-1.64,-.025,0,0),Se(Le(1.72,.05,.34,.022,3),u,o,0,1.085,-2.12,.13,0,0),Se(Le(1.56,.018,.055,.008,2),h,o,0,1.085,-2.285,.13,0,0,!1);for(const j of[1,-1])Se(Le(.035,.16,.44,.018,2),h,o,j*.865,1.06,-2.1,.04,0,0),Se(Le(.06,.18,.22,.025,2),u,o,j*.56,1,-2.1);Se(Le(.07,.035,.05,.012,2),P,o,0,1.03,-2.165,0,0,0,!1),Se(Le(1.84,.32,.32,.13,4),l,o,0,.58,-2.1),Se(Le(1.56,.18,.28,.05,3),u,o,0,.41,-2.1);for(let j=-3;j<=3;j++)Se(Le(.045,.2,.36,.015,2),u,o,j*.2,.38,-2.16);for(const j of[1,-1])Se(new St(.075,.085,.26,16,1,!0),g,o,j*.46,.47,-2.23,Math.PI/2,0,0),Se(new St(.058,.07,.12,16),d,o,j*.46,.47,-2.28,Math.PI/2,0,0);Se(Le(1.64,.1,.03,.02,2),u,o,0,.856,-2.275,0,0,0,!1),Se(Le(1.5,.058,.09,.025,3),P,o,0,.86,-2.292,0,0,0,!1);for(const j of[1,-1])Se(Le(.085,.21,.09,.03,3),P,o,j*.74,.785,-2.275,0,j*-.25,.15,!1),Se(Le(.16,.055,.07,.02,2),C,o,j*.42,.665,-2.296,0,0,0,!1),Se(Le(.1,.04,.04,.015,2),_,o,j*.84,.6,-2.265,0,0,0,!1),Se(Le(.06,.035,.03,.012,2),P,o,j*.83,.52,-2.27,0,0,0,!1);const V=Se(new St(.045,.045,.02,6),y,o,0,.78,-2.305,Math.PI/2,0,0,!1);V.castShadow=!1,Se(Le(.68,.2,.025,.01,2),u,o,0,.655,-2.305),Se(new Gt(.6,.15),I,o,0,.655,-2.322,0,Math.PI,0,!1);for(const j of[1,-1])Se(Le(.14,.022,.03,.008,2),A,o,j*.22,.755,-2.3,0,0,0,!1);Se(Le(.04,.04,.16,.012,2),h,o,.62,.43,-2.27,0,0,0,!1);for(const j of[1,-1])for(const L of[1.36,-1.36])Se(Le(.2,.28,1.02,.11,4),a,o,j*.925,.72,L),Se(Le(.24,.42,.86,.16,4),d,o,j*.9,.46,L);const W=[],J=.35,D=.28,ne=new St(J,J,D,30,1,!0);ne.rotateZ(Math.PI/2);const ee=new jn(J-.055,.052,8,30);ee.rotateY(Math.PI/2);const pe=new St(.25,.25,D+.006,26,1,!0);pe.rotateZ(Math.PI/2);const Pe=new St(.238,.238,.016,22);Pe.rotateZ(Math.PI/2);const Oe=new St(.2,.2,.028,22);Oe.rotateZ(Math.PI/2);const Xe=new St(.09,.09,.035,16);Xe.rotateZ(Math.PI/2);const qe=new jn(.252,.022,8,30);qe.rotateY(Math.PI/2);const K=new St(.064,.07,.055,14);K.rotateZ(Math.PI/2);const ie=new St(.042,.042,.022,12);ie.rotateZ(Math.PI/2);const _e=Le(.045,.225,.054,.014,2),Ee=new jn(J-.072,.006,5,34);Ee.rotateY(Math.PI/2);const ye=new jn(J-.006,.007,4,32);ye.rotateY(Math.PI/2);const Ye=(j,L,Q)=>{const se=new dn;se.position.set(j,J,L),r.add(se);const $=new dn;se.add($);const te=new He(ne,f);te.castShadow=!0,$.add(te);for(const Z of[-1,1]){const we=new He(ee,f);we.position.x=Z*(D/2-.016),we.castShadow=!0,$.add(we)}const fe=new He(Ee,S);if(fe.position.x=Q*(D/2+.038),fe.castShadow=!1,$.add(fe),!s)for(const Z of[-.075,0,.075]){const we=new He(ye,f);we.position.x=Z,we.castShadow=!1,$.add(we)}const ae=new He(Pe,d);ae.position.x=-Q*.115,$.add(ae);const me=new He(Oe,M);me.position.x=Q*.105,me.castShadow=!1,$.add(me);const Qe=new He(Xe,v);Qe.position.x=Q*.11,$.add(Qe);const Je=new He(pe,v);Je.castShadow=!1,$.add(Je);const R=new He(qe,g);R.position.x=Q*.142,$.add(R);const b=new He(K,m);b.position.x=Q*.155,$.add(b);const G=new He(ie,y);G.position.x=Q*.172,G.castShadow=!1,$.add(G);const Y=5;for(let Z=0;Z<Y;Z++){const we=Z*Math.PI*2/Y,ge=new He(_e,m);if(ge.position.set(Q*.152,Math.cos(we)*.136,Math.sin(we)*.136),ge.rotation.x=-we,ge.castShadow=!1,$.add(ge),!s)for(const Fe of[-1,1]){const De=new He(_e,m),he=we+Fe*.16;De.position.set(Q*.145,Math.cos(he)*.132,Math.sin(he)*.132),De.rotation.x=-he,De.scale.set(.68,.74,.8),De.castShadow=!1,$.add(De)}}const oe=new He(Le(.06,.18,.1,.028,2),p);return oe.position.set(Q*.13,.035,-.155),oe.castShadow=!1,se.add(oe),Sh($),W.push({pivot:se,spin:$,outer:Q,front:L>0}),se};return Ye(.865,1.36,1),Ye(-.865,1.36,-1),Ye(.865,-1.36,1),Ye(-.865,-1.36,-1),Sh(o),{root:r,body:o,wheels:W,mats:{paint:a,tailMat:P,reverseMat:C,headMat:T,drlMat:A,glass:x,accentMat:h,amberMat:_},dims:{length:4.62,width:1.98,height:1.46}}}const Nu={wheelbase:2.72,a:1.24,b:1.48,muFront:1.34,muRear:1.38,topSpeed:64,gearTopKmh:[52,88,126,164,202,252]},io=Nu.gearTopKmh;class Gx{constructor(){this.x=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.speed=0,this.vLong=0,this.vLat=0,this.gear=1,this.rpm=950,this.shiftTimer=0,this.throttle=0,this.brake=0,this.handbrake=0,this.steerInput=0,this.longAccel=0,this.latAccel=0,this.bodyPitch=0,this.bodyRoll=0,this.slipAngle=0,this.slipRear=0,this.slipFront=0,this.drifting=!1,this.driftIntensity=0,this.tireSmoke=0,this.wheelSpin=0,this.onRoad=!1,this.surface={type:"asphalt",grip:1,drag:0,rough:0},this.reverse=!1,this.airTime=0}reset(e,t,i){this.x=e,this.z=t,this.yaw=i,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.speed=0,this.vLong=0,this.vLat=0,this.gear=1,this.rpm=950,this.shiftTimer=0,this.throttle=0,this.brake=0,this.handbrake=0,this.steerInput=0,this.longAccel=0,this.latAccel=0,this.bodyPitch=0,this.bodyRoll=0,this.slipAngle=0,this.slipRear=0,this.slipFront=0,this.drifting=!1,this.driftIntensity=0,this.tireSmoke=0,this.wheelSpin=0}step(e,t,i,s){if(e=Math.min(e,.05),e<=0)return;s||(s={gx:0,gz:0}),s.gx=s.gx||0,s.gz=s.gz||0;const r=Nu;this.surface=i;const o=i.grip??1,a=Ne(t.throttle||0,0,1),l=Ne(t.brake||0,0,1),c=Ne(t.handbrake||0,0,1),h=Ne(t.steer||0,-1,1);this.throttle=At(this.throttle,a,10,e),this.brake=At(this.brake,l,14,e),this.handbrake=At(this.handbrake,c,16,e),this.steerInput=h;const u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=Math.cos(this.yaw),g=-Math.sin(this.yaw);let v=this.vx*u+this.vz*d,m=this.vx*f+this.vz*g;const p=Math.hypot(v,m),M=.56/(1+p*.052)+.028,y=h*M,x=Math.abs(y)<Math.abs(this.steer)?5.4:3.9;this.steer+=Ne(y-this.steer,-x*e,x*e);const T=Math.abs(v)*3.6;this.shiftTimer>0&&(this.shiftTimer-=e),this.gear<6&&T>io[this.gear-1]-2&&a>.25?(this.gear++,this.shiftTimer=.16):this.gear>1&&T<io[this.gear-2]-12&&(this.gear--,this.shiftTimer=.1);const A=this.gear===1?0:io[this.gear-2]-8,P=io[this.gear-1];let C=950+Ne((T-A)/(P-A),0,1.08)*6500;p<3&&(C=950+a*2400),T>250&&(C=7600*Ne(T/255,.9,1.02)),this.rpm=At(this.rpm,Ne(C,900,7900),9,e);const _=Ne(Math.abs(v)/(r.topSpeed*1.12),0,1);let S=a*12.4*Math.pow(1-_,.72);a<.05&&Math.abs(v)>.5&&(S-=Math.sign(v)*.85),this.shiftTimer>0&&(S*=.25);let w=0,I=0,N=!1;l>.01&&(v>.45?w=l*16.5:v>-13&&a<.2?(I=-l*5.8,N=!0):v<=-.45&&(w=-l*13)),a>.01&&v<-.5&&(w=-a*12,S=0,I=0),this.reverse=N||v<-.3&&l>.1;const O=Ne(this.longAccel/9.81,-1.15,1.15),V=Ne(.5-O*.105,.24,.76),W=1-V,J=r.muFront*V*9.81*o,D=r.muRear*W*9.81*o;if(S>0){const R=D*.94;S>R?(this.wheelSpin=Ne((S-R)/5,0,1),S=R):this.wheelSpin=At(this.wheelSpin,0,5,e)}else this.wheelSpin=At(this.wheelSpin,0,4,e);const ne=.016+(i.drag||0)*.035;let ee=S+I-Math.sign(v)*w;c>.05&&Math.abs(v)>.2&&(ee-=Math.sign(v)*c*5.2),ee-=48e-5*v*Math.abs(v),ee-=ne*v,ee-=Math.sign(v)*(.16+(i.drag||0)*.26)*Ne(Math.abs(v)/.8,0,1);const pe=s.gx*u+s.gz*d,Pe=Math.abs(v)+.75,Oe=v>=0?1:-1,Xe=Math.atan2(m+this.yawRate*r.a,Pe)-this.steer*Oe,qe=Math.atan2(m-this.yawRate*r.b,Pe);this.slipFront=Xe,this.slipRear=qe;const K=Ne(Math.abs(S-Math.sign(v)*(w*.35+c*4))/Math.max(D,1),0,1.15);let ie=D*Math.sqrt(Math.max(.1,1-.78*K*K));c>.05&&(ie*=ut(1,.3,c)),ie*=this.rearGripMul??1,i.grip<.8&&(ie*=.97);const _e=J*Math.sqrt(Math.max(.2,1-.28*Ne(w*.55/Math.max(J,1),0,1)**2)),Ee=Rt(.2,2.6,p);let ye=Ne(-82*Xe,-_e,_e)*Ee,Ye=Ne(-98*qe,-ie,ie)*Ee;N&&(ye=-ye*.7,Ye=-Ye*.7);const j=ye*Math.cos(this.steer)+Ye;let L=u*ee+f*j-9.81*s.gx*.92,Q=d*ee+g*j-9.81*s.gz*.92;Math.abs(v)<.4&&a<.02&&l>.02&&Math.abs(w)>Math.abs(-9.81*pe)*1.2&&(L=0,Q=0),this.vx+=L*e,this.vz+=Q*e,Math.hypot(this.vx,this.vz)<.06&&a<.02&&(this.vx=0,this.vz=0);const $=(r.a*ye*Math.cos(this.steer)-r.b*Ye)/(r.a*r.a+r.b*r.b);this.yawRate+=$*e,this.yawRate*=Math.exp(-(.35+(i.type==="grass"?.5:0))*e);const te=1-Rt(2.5,9,p);if(te>0&&!this.drifting){const R=v/r.wheelbase*Math.tan(this.steer);this.yawRate=ut(this.yawRate,R,te*.2)}this.yawRate=Ne(this.yawRate,-2.7,2.7),this.yaw+=this.yawRate*e,this.x+=this.vx*e,this.z+=this.vz*e,this.vLong=this.vx*u+this.vz*d,this.vLat=this.vx*f+this.vz*g,this.speed=Math.hypot(this.vx,this.vz),this.slipAngle=Math.atan2(this.vLat,Math.abs(this.vLong)+.4),this.longAccel=At(this.longAccel,this.vLong>.2?L*u+Q*d:ee,6,e),this.latAccel=At(this.latAccel,j,7,e);const fe=this.speed>6.5&&Math.abs(this.slipAngle)>.115&&(Math.abs(this.yawRate)>.14||c>.25);this.drifting=fe,this.driftIntensity=fe?Ne((Math.abs(this.slipAngle)-.08)/.55,0,1.5)*Ne(this.speed/16,.2,1.25):0;const ae=Math.max(Math.abs(qe)-.13,0)+Math.max(Math.abs(Xe)-.16,0)*.6,me=c>.4&&this.speed>4?.35:0;this.tireSmoke=Ne(ae*3.2+me+this.wheelSpin*.55,0,1),this.screech=Ne(ae*4.2+me*.8,0,1);const Qe=Ne(-this.longAccel*.0065,-.06,.07),Je=Ne(this.latAccel*.0075,-.085,.085);this.bodyPitch=At(this.bodyPitch,Qe,7,e),this.bodyRoll=At(this.bodyRoll,Je,7,e)}}class Kl{constructor(e,t={}){this.physics=new Gx,this.model=Hx(t),this.root=this.model.root,this.scene=e,e.add(this.root),this.wheelSpin=0,this.bodyY=0,this.isPlayer=t.isPlayer!==!1,this.simple=!!t.simple}reset(e,t,i){this.physics.reset(e,t,i),this.sync(0,!0)}sync(e,t=!1){const i=this.physics,s=nt(i.x,i.z);this.root.position.set(i.x,s+(this.yOffset??.015),i.z),this.root.rotation.y=i.yaw;const r=this.model.body;r.rotation.x=At(r.rotation.x,i.bodyPitch,14,e||1),r.rotation.z=At(r.rotation.z,i.bodyRoll,14,e||1);const o=-Math.abs(i.longAccel)*.0022-Math.abs(i.latAccel)*.0012;this.bodyY=At(this.bodyY,o,8,e||1),r.position.y=this.bodyY+.012,this.wheelSpin+=i.vLong/.35*(e||0)*(1+i.wheelSpin*.6),this.wheelSpin>Math.PI*200&&(this.wheelSpin-=Math.PI*200);for(const h of this.model.wheels)h.front&&(h.pivot.rotation.y=i.steer*.92),h.spin.rotation.x=this.wheelSpin*(h.front?1:1+i.wheelSpin*.5),h.front&&(h.pivot.rotation.z=-i.bodyRoll*.4);const a=this.model.mats,l=this.lightBoost??0,c=i.brake>.08&&i.vLong>.3;a.headMat.emissiveIntensity=5.2+l*3.8,a.drlMat.emissiveIntensity=6.5+l*2,a.tailMat.emissiveIntensity=c?9+l*2:2.8+l*1.4,a.reverseMat.emissiveIntensity=i.vLong<-.25?4:.15}get pos(){return this.physics}}class Vx{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.volume=.8}init(){if(this.ready){this.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{const t=new e;this.ctx=t;const i=t.createGain();i.gain.value=this.volume,i.connect(t.destination),this.master=i;const s=t.createGain();s.gain.value=0;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=700,r.Q.value=3.5;const o=t.createWaveShaper(),a=new Float32Array(1024);for(let d=0;d<1024;d++){const f=d/512-1;a[d]=Math.tanh(f*2.2)*.8}o.curve=a,r.connect(o),o.connect(s),s.connect(i);const l=(d,f,g=0)=>{const v=t.createOscillator();v.type=d,v.detune.value=g;const m=t.createGain();return m.gain.value=f,v.connect(m),m.connect(r),v.start(),{o:v,g:m}};this.osc1=l("sawtooth",.55),this.osc2=l("square",.3,-1400),this.osc3=l("sawtooth",.22,1200),this.osc4=l("sine",.5,0),this.engineGain=s,this.engineFilter=r;const c=t.createBuffer(1,t.sampleRate*2,t.sampleRate),h=c.getChannelData(0);for(let d=0;d<h.length;d++)h[d]=Math.random()*2-1;this.noiseBuf=c;const u=(d,f,g,v)=>{const m=t.createBufferSource();m.buffer=c,m.loop=!0;const p=t.createBiquadFilter();p.type=d,p.frequency.value=f,p.Q.value=g;const M=t.createGain();return M.gain.value=v,m.connect(p),p.connect(M),M.connect(i),m.start(),{src:m,f:p,g:M}};this.squeal=u("bandpass",2e3,7,0),this.wind=u("lowpass",520,.8,0),this.rumble=u("lowpass",150,1,0),this.rain=u("bandpass",1400,.45,0),this.ready=!0}catch(t){console.warn("Audio init failed",t)}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:this.volume,this.ctx.currentTime,.05)}setRain(e,t=!0){if(!this.ready)return;const i=this.ctx,s=i.currentTime,r=t?Math.max(0,Math.min(1,e)):0;this.rain.g.gain.setTargetAtTime(r*.13,s,.6),this.rain.f.frequency.setTargetAtTime(950+r*850,s,.5)}update({rpm:e=950,throttle:t=0,speed:i=0,screech:s=0,offroad:r=0,active:o=!0,gear:a=1}){if(!this.ready)return;const l=this.ctx,c=l.currentTime;if(!o){this.engineGain.gain.setTargetAtTime(0,c,.15),this.squeal.g.gain.setTargetAtTime(0,c,.1),this.wind.g.gain.setTargetAtTime(0,c,.2),this.rumble.g.gain.setTargetAtTime(0,c,.1);return}const h=Math.min(1.2,e/7800),u=42+e*.04;this.osc1.o.frequency.setTargetAtTime(u,c,.03),this.osc2.o.frequency.setTargetAtTime(u*.5,c,.03),this.osc3.o.frequency.setTargetAtTime(u*1.51,c,.03),this.osc4.o.frequency.setTargetAtTime(u*.25,c,.03);const d=380+t*1700+h*1400;this.engineFilter.frequency.setTargetAtTime(d,c,.05);const f=.035+t*.075+Math.min(.035,i*.0012);this.engineGain.gain.setTargetAtTime(f,c,.06),this.squeal.g.gain.setTargetAtTime(Math.min(.16,s*.15),c,.05),this.squeal.f.frequency.setTargetAtTime(1700+i*16,c,.08);const g=Math.min(1,i/62);this.wind.g.gain.setTargetAtTime(g*g*.16,c,.15),this.wind.f.frequency.setTargetAtTime(350+g*800,c,.2),this.rumble.g.gain.setTargetAtTime(Math.min(.2,r*Math.min(1,i/20)*.2),c,.08)}beep(e=620,t=.14,i=.18,s="sine"){if(!this.ready||this.muted)return;const r=this.ctx,o=r.currentTime,a=r.createOscillator();a.type=s,a.frequency.value=e;const l=r.createGain();l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(i,o+.012),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(this.master),a.start(o),a.stop(o+t+.03)}chord(e,t=.6,i=.1,s=.06){e.forEach((r,o)=>setTimeout(()=>this.beep(r,t,i,"triangle"),o*s*1e3))}click(){this.beep(520,.05,.08,"triangle"),this.beep(780,.07,.06,"sine")}countdown(e=!1){e?this.beep(980,.45,.2,"triangle"):this.beep(520,.18,.16,"triangle")}success(){this.chord([523.25,659.25,783.99,1046.5],.55,.11,.09)}fail(){this.chord([330,277,220],.5,.1,.12)}thunder(){if(!this.ready||this.muted||!this.noiseBuf)return;const e=this.ctx,t=e.currentTime,i=e.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(260,t),s.frequency.exponentialRampToValueAtTime(55,t+1.5);const r=e.createGain();r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.32,t+.05),r.gain.exponentialRampToValueAtTime(.001,t+1.7),i.connect(s),s.connect(r),r.connect(this.master),i.start(t),i.stop(t+1.8)}}const Di=(n,e,t)=>new xe(n,e,t),so=n=>new xe(n),Wx=[{id:"golden",label:"Golden Hour",icon:"☀",blurb:"Clear skies · warm evening light",accent:"#ffd24a",hold:42,transition:9,sky:{zenith:[.025,.105,.36],horizon:[1.12,.58,.31],ground:[.2,.16,.13],sunDisc:[38,26,13],cloudCover:0,cloudDark:[.46,.46,.62],cloudLit:[1.34,.94,.7],cloudOpacity:.86},sun:{color:16765088,intensity:3.7},hemi:{sky:10470655,ground:7231035,intensity:.9},rim:.55,fog:{color:13081469,density:46e-5},exposure:1.02,env:.75,flare:{color:[2,1.3,.7],opacity:.9},rain:0,wet:0,grip:1,wind:1},{id:"breezy",label:"Breezy Sunshine",icon:"⛅",blurb:"Sun and drifting clouds over the valley",accent:"#ffb347",hold:36,transition:9,sky:{zenith:[.03,.13,.4],horizon:[.82,.64,.5],ground:[.18,.16,.14],sunDisc:[30,23,15],cloudCover:.26,cloudDark:[.5,.52,.66],cloudLit:[1.25,1,.82],cloudOpacity:.9},sun:{color:16773596,intensity:3.4},hemi:{sky:11128063,ground:7363394,intensity:.98},rim:.5,fog:{color:12891810,density:55e-5},exposure:1.04,env:.8,flare:{color:[1.9,1.35,.85],opacity:.72},rain:0,wet:0,grip:1,wind:1.7},{id:"overcast",label:"Overcast",icon:"☁",blurb:"Clouds rolling over the vineyards",accent:"#b9c6d6",hold:32,transition:9,sky:{zenith:[.1,.13,.19],horizon:[.44,.47,.52],ground:[.15,.16,.17],sunDisc:[5,5,5.2],cloudCover:.86,cloudDark:[.28,.31,.37],cloudLit:[.62,.65,.7],cloudOpacity:.96},sun:{color:14213614,intensity:1.25},hemi:{sky:11846873,ground:6118229,intensity:1.35},rim:.35,fog:{color:9082276,density:.00105},exposure:.98,env:.55,flare:{color:[1.3,1.2,1.05],opacity:.06},rain:0,wet:.12,grip:.985,wind:2.1},{id:"rain",label:"Rain",icon:"☂",blurb:"Wet roads · reduced grip · headlights on",accent:"#6fb7ff",hold:40,transition:9,sky:{zenith:[.04,.07,.11],horizon:[.24,.29,.36],ground:[.08,.1,.12],sunDisc:[1.5,1.6,1.8],cloudCover:1,cloudDark:[.16,.2,.26],cloudLit:[.38,.45,.54],cloudOpacity:.98},sun:{color:11451600,intensity:.55},hemi:{sky:9348029,ground:3948613,intensity:1.08},rim:.25,fog:{color:5794172,density:.00175},exposure:.94,env:.42,flare:{color:[.6,.65,.75],opacity:0},rain:1,wet:1,grip:.84,wind:2.6},{id:"mist",label:"Valley Mist",icon:"≋",blurb:"Fog lifting over the lavender fields",accent:"#d9c7b0",hold:30,transition:9,sky:{zenith:[.12,.2,.34],horizon:[.82,.75,.68],ground:[.24,.23,.22],sunDisc:[12,8.5,5],cloudCover:.4,cloudDark:[.48,.48,.56],cloudLit:[1.15,.92,.78],cloudOpacity:.8},sun:{color:16769474,intensity:1.85},hemi:{sky:13818092,ground:7693909,intensity:1.18},rim:.38,fog:{color:13879226,density:.0022},exposure:.99,env:.6,flare:{color:[1.8,1.25,.85],opacity:.3},rain:0,wet:.42,grip:.92,wind:1.2}];function Xx(n){const e=n.sky;return{id:n.id,label:n.label,icon:n.icon,blurb:n.blurb,accent:n.accent,hold:n.hold,transition:n.transition,zenith:Di(...e.zenith),horizon:Di(...e.horizon),ground:Di(...e.ground),sunDisc:Di(...e.sunDisc),cloudCover:e.cloudCover,cloudDark:Di(...e.cloudDark),cloudLit:Di(...e.cloudLit),cloudOpacity:e.cloudOpacity,sunColor:so(n.sun.color),sunIntensity:n.sun.intensity,hemiSky:so(n.hemi.sky),hemiGround:so(n.hemi.ground),hemiIntensity:n.hemi.intensity,rim:n.rim,fogColor:so(n.fog.color),fogDensity:n.fog.density,exposure:n.exposure,env:n.env,flareColor:Di(...n.flare.color),flareOpacity:n.flare.opacity,rain:n.rain,wet:n.wet,grip:n.grip,wind:n.wind}}class qx{constructor(e,t,i,s={}){this.world=e,this.scene=t,this.renderer=i,this.states=Wx.map(Xx),this.byId=new Map(this.states.map(r=>[r.id,r])),this.from=this.states[0],this.to=this.states[0],this.index=0,this.phase="hold",this.k=1,this.timer=this.to.hold,this.transitionDur=this.to.transition,this.auto=!0,this.flash=0,this.lightningT=6+Math.random()*5,this.rain=0,this.wet=0,this.grip=1,this.headlights=0,this.wind=1,this.onChange=s.onChange||null,this.onLightning=s.onLightning||null,this._rainAlive=!1,this._buildRain(),this._apply(1)}get label(){return this.to.label}_buildRain(){const e=this.world.isSoftware?320:900;this._rainCount=e,this._rainData=new Float32Array(e*4);const t=new Float32Array(e*6);for(let o=0;o<e;o++){const a=o*4;this._rainData[a]=(Math.random()-.5)*72,this._rainData[a+1]=-12+Math.random()*38,this._rainData[a+2]=(Math.random()-.5)*72,this._rainData[a+3]=17+Math.random()*13}const i=new Ft,s=new Ut(t,3);s.setUsage(Bf),i.setAttribute("position",s);const r=new Hl({color:12835314,transparent:!0,opacity:0,depthWrite:!1,fog:!1});this._rainMat=r,this._rainMesh=new du(i,r),this._rainMesh.frustumCulled=!1,this._rainMesh.visible=!1,this._rainMesh.renderOrder=5,this.scene.add(this._rainMesh)}_seedRain(e,t,i){const s=this._rainData;for(let r=0;r<this._rainCount;r++){const o=r*4;s[o]=e+(Math.random()-.5)*76,s[o+1]=t-14+Math.random()*40,s[o+2]=i+(Math.random()-.5)*76,s[o+3]=17+Math.random()*13}this._rainCx=e,this._rainCy=t,this._rainCz=i}_updateRain(e,t){if(!t)return;const i=this.rain;if(i<=.004){this._rainMesh.visible&&(this._rainMesh.visible=!1),this._rainAlive=!1;return}this._rainMesh.visible=!0;const s=t.position.x,r=t.position.y,o=t.position.z;(!this._rainAlive||Math.abs(s-this._rainCx)>48||Math.abs(r-this._rainCy)>30||Math.abs(o-this._rainCz)>48)&&(this._seedRain(s,r,o),this._rainAlive=!0);const a=this._rainData,l=this._rainMesh.geometry.attributes.position,c=l.array,h=3*this.wind,u=1*this.wind;for(let d=0;d<this._rainCount;d++){const f=d*4;let g=a[f],v=a[f+1],m=a[f+2];const p=a[f+3];v-=p*e,g+=h*e,m+=u*e;const M=g-s,y=m-o;M<-38?g+=76:M>38&&(g-=76),y<-38?m+=76:y>38&&(m-=76),v<r-16&&(v+=40),a[f]=g,a[f+1]=v,a[f+2]=m;const x=d*6,T=.065;c[x]=g,c[x+1]=v,c[x+2]=m,c[x+3]=g-h*T,c[x+4]=v+p*T,c[x+5]=m-u*T}l.needsUpdate=!0,this._rainMat.opacity=Ne(i,0,1)*.52}_beginTransition(e,t){const i=this.states[e];i&&(this.from=this.to,this.to=i,this.index=e,this.k=0,this.phase="transition",this.transitionDur=Math.max(.01,t),this.timer=this.transitionDur,i.id==="rain"&&(this.lightningT=2.5+Math.random()*3),this.onChange&&this.onChange(i))}force(e,t=1.5){const i=this.states.findIndex(s=>s.id===e);i<0||(t<=0?(this.index=i,this.from=this.to=this.states[i],this.k=1,this.phase="hold",this.timer=this.to.hold,this.transitionDur=this.to.transition,this._apply(1),this.onChange&&this.onChange(this.to)):this._beginTransition(i,t))}next(){const e=(this.index+1)%this.states.length;this._beginTransition(e,this.states[e].transition)}setAuto(e){this.auto=!!e}getHud(){const e=this.phase==="transition";return{id:this.to.id,label:this.to.label,icon:this.to.icon,accent:this.to.accent,blurb:this.to.blurb,phase:this.phase,timer:e?Math.max(0,(1-this.k)*this.transitionDur):this.timer,auto:this.auto,rain:this.rain,wet:this.wet,grip:this.grip,headlights:this.headlights}}update(e,t){if(e>0){if(this.phase==="hold"){if(this.auto&&(this.timer-=e,this.timer<=0)){const s=(this.index+1)%this.states.length;this._beginTransition(s,this.states[s].transition)}}else this.k=Math.min(1,this.k+e/Math.max(.001,this.transitionDur)),this.timer=Math.max(0,(1-this.k)*this.transitionDur),this.k>=.999&&(this.from=this.to,this.k=1,this.phase="hold",this.timer=this.to.hold,this.index=this.states.indexOf(this.to));this.flash=Math.max(0,this.flash-e*4.2),this.to.id==="rain"&&this.k>.55&&(this.lightningT-=e,this.lightningT<=0&&(this.lightningT=5+Math.random()*6,this.flash=1,this.onLightning&&this.onLightning()))}const i=this.phase==="hold"?1:Rt(0,1,this.k);this._apply(i),this._updateRain(e,t)}_apply(e){const t=this.from,i=this.to,s=(h,u)=>h+(u-h)*e,r=this.world,o=r.skyUniforms;o.zenith.value.lerpColors(t.zenith,i.zenith,e),o.horizon.value.lerpColors(t.horizon,i.horizon,e),o.groundCol.value.lerpColors(t.ground,i.ground,e),o.sunColor.value.copy(t.sunDisc).lerp(i.sunDisc,e),o.cloudCover.value=s(t.cloudCover,i.cloudCover),o.cloudDark.value.lerpColors(t.cloudDark,i.cloudDark,e),o.cloudLit.value.lerpColors(t.cloudLit,i.cloudLit,e),o.cloudOpacity.value=s(t.cloudOpacity,i.cloudOpacity);const a=this.flash;o.flash&&(o.flash.value=a),r.sun.color.lerpColors(t.sunColor,i.sunColor,e),r.hemi.color.lerpColors(t.hemiSky,i.hemiSky,e),r.hemi.groundColor.lerpColors(t.hemiGround,i.hemiGround,e),r.sun.intensity=s(t.sunIntensity,i.sunIntensity)+a*3,r.hemi.intensity=s(t.hemiIntensity,i.hemiIntensity)+a*2.2,r.rim.intensity=s(t.rim,i.rim)+a*.8,r.scene.fog.color.lerpColors(t.fogColor,i.fogColor,e),r.scene.fog.density=s(t.fogDensity,i.fogDensity),r.scene.environmentIntensity=s(t.env,i.env),r.flare.material.opacity=Ne(s(t.flareOpacity,i.flareOpacity),0,1),r.flare.material.color.lerpColors(t.flareColor,i.flareColor,e),r.windSpeed=s(t.wind,i.wind),this.wind=r.windSpeed,this.renderer.toneMappingExposure=s(t.exposure,i.exposure),this.rain=s(t.rain,i.rain),this.wet=s(t.wet,i.wet),this.grip=s(t.grip,i.grip);const l=s(t.sunIntensity,i.sunIntensity),c=s(t.fogDensity,i.fogDensity);this.headlights=Ne((1-l/3.7)*1.05+this.rain*.95+(c-46e-5)*260,0,1),r.setWetness(this.wet)}}function _i(n,e,t=0){const i=n.length;let s=e;n.closed?s=(e%i+i)%i:s=Ne(e,0,i);const r=n.cum;let o=0,a=n.count-1;for(;o<a;){const y=o+a+1>>1;r[y]<=s?o=y:a=y-1}const l=o,c=n.closed?(l+1)%n.count:Math.min(n.count-1,l+1);let h=n.closed&&c===0?n.length-r[l]:r[c]-r[l];!n.closed&&l===n.count-1&&(h=1);const u=h>.001?Ne((s-r[l])/h,0,1.4):0,d=n.points[l];n.points[c];let f=ut(n.tx[l],n.tx[c],Math.min(u,1)),g=ut(n.tz[l],n.tz[c],Math.min(u,1));const v=Math.hypot(f,g)||1;f/=v,g/=v;const m=g,p=-f,M=Math.max(0,s-r[l]);return{x:d.x+f*M+m*t,z:d.z+g*M+p*t,heading:Math.atan2(f,g),tx:f,tz:g,lx:m,lz:p}}function Yx(n,e,t,i){return((n-e)%t+t)%t}function er(n,e,t,i){const s=n.count,r=[];if(i==="loop")for(let u=0;u<s;u++)r.push((e+u)%s);else{let u=e;r.push(u);let d=0;for(;u!==t&&d++<s+2&&(u=n.closed?(u+1)%s:Math.min(s-1,u+1),r.push(u),!(!n.closed&&u===s-1)););}const o=r.map(u=>({x:n.points[u].x,z:n.points[u].z,idx:u})),a=[0];for(let u=1;u<o.length;u++)a.push(a[u-1]+Math.hypot(o[u].x-o[u-1].x,o[u].z-o[u-1].z));let l=a[a.length-1];const c=i==="loop";c&&(l+=Math.hypot(o[0].x-o[o.length-1].x,o[0].z-o[o.length-1].z));const h=o.length;for(let u=0;u<h;u++){const d=c?(u-1+h)%h:Math.max(0,u-1),f=c?(u+1)%h:Math.min(h-1,u+1);let g=o[f].x-o[d].x,v=o[f].z-o[d].z;const m=Math.hypot(g,v)||1;o[u].tx=g/m,o[u].tz=v/m,o[u].lx=v/m,o[u].lz=-g/m,o[u].heading=Math.atan2(o[u].tx,o[u].tz)}return{pts:o,s:a,pathLen:l,closed:c,mode:i}}function ar(n,e,t=0){const{pts:i,s,pathLen:r,closed:o}=n;let a=e;o?a=(a%r+r)%r:a=Ne(a,0,r-1e-4);const l=i.length;let c=0,h=l-1;for(;c<h;){const C=c+h+1>>1;s[C]<=a?c=C:h=C-1}const u=c,d=o?(u+1)%l:Math.min(l-1,u+1);let f=o&&d===0?r-s[u]:s[d]-s[u];f<1e-4&&(f=1e-4);const g=Ne((a-s[u])/f,0,1.2),v=i[u],m=i[d],p=ut(v.x,m.x,Math.min(g,1)),M=ut(v.z,m.z,Math.min(g,1));let y=ut(v.tx,m.tx,Math.min(g,1)),x=ut(v.tz,m.tz,Math.min(g,1));const T=Math.hypot(y,x)||1;y/=T,x/=T;const A=x,P=-y;return{x:p+A*t,z:M+P*t,heading:Math.atan2(y,x),tx:y,tz:x,lx:A,lz:P}}function $x(n,{vMax:e=40,aLat:t=8.2,aBrake:i=11}){const{pts:s,s:r,pathLen:o,closed:a}=n,l=s.length,c=new Float32Array(l);for(let d=0;d<l;d++){const f=a?(d-1+l)%l:Math.max(0,d-1),g=a?(d+1)%l:Math.min(l-1,d+1),v=Math.hypot(s[g].x-s[f].x,s[g].z-s[f].z),m=Math.abs(qi(s[f].heading,s[g].heading)),p=v>.1?m/v:0;c[d]=Math.min(e,Math.sqrt(t/Math.max(p,5e-4)))}const h=new Float32Array(l);for(let d=0;d<l;d++){const f=a?(d-1+l)%l:Math.max(0,d-1),g=a?(d+1)%l:Math.min(l-1,d+1);h[d]=Math.min(c[d],(c[f]+c[d]*2+c[g])/4+.15)}c.set(h);const u=a?3:1;for(let d=0;d<u;d++){for(let f=l-2;f>=0;f--){const g=Math.max(.5,r[f+1]-r[f]);c[f]=Math.min(c[f],Math.sqrt(c[f+1]*c[f+1]+2*i*g))}if(a){const f=Math.max(.5,o-r[l-1]);c[l-1]=Math.min(c[l-1],Math.sqrt(c[0]*c[0]+2*i*f))}}return c}function Zx(n){const e={};for(const t of mn){const i=n.routes[t.route],s=n.nearestOnRoute(t.route,t.startAnchor[0],t.startAnchor[1]);let r=null;t.endAnchor&&(r=n.nearestOnRoute(t.route,t.endAnchor[0],t.endAnchor[1]));let o,a=null;t.type==="circuit"?(o=er(i,s.idx,null,"loop"),a=s.cum):t.type==="drift"?(o=er(i,s.idx,r.idx,i.closed?"slice":"open"),a=r.cum):t.route==="hill"?(o=er(i,s.idx,r.idx,"open"),a=r.cum):(o=er(i,s.idx,r.idx,i.closed?"slice":"open"),a=r.cum);const l=i.closed;let c;t.type==="circuit"?c=i.length:l?c=Yx(a,s.cum,i.length):c=a-s.cum;const h=t.type==="circuit"?t.laps||2:1,u=c*h,d=t.type==="circuit"?o:er(i,s.idx,r.idx,i.closed?"slice":"open"),f=t.type==="circuit"?38.5:41,g=t.rivals>0?$x(d,{vMax:f,aLat:8.4,aBrake:11.5}):null;e[t.id]={event:t,route:i,startInfo:s,endInfo:r,path:o,aiPath:d,speedProfile:g,startCum:s.cum,endCum:a,sliceLen:c,laps:h,totalLen:u,routeClosed:l,driftLen:o.pathLen,pathLen:o.pathLen}}return e}function Kx(n,e){const{aiPath:t,speedProfile:i}=n;if(!i)return 35;const s=t.pts.length;let r=e;t.closed?r=(r%t.pathLen+t.pathLen)%t.pathLen:r=Ne(r,0,t.pathLen-.001);let o=0,a=s-1;for(;o<a;){const c=o+a+1>>1;t.s[c]<=r?o=c:a=c-1}const l=t.closed?(o+1)%s:Math.min(s-1,o+1);return Math.min(i[o],i[l])}const bh=[{name:"Manon Dubois",route:"grand",start:.16,color:14236475,stripe:16117988,accent:1316380,pace:.9,lane:-1.7},{name:"Jules Bernard",route:"grand",start:.54,color:15118908,stripe:1710618,accent:1710618,pace:.84,lane:-1.6},{name:"Inès Petit",route:"circuit",start:.12,color:3116907,stripe:16117988,accent:1118481,pace:.88,lane:-1.5},{name:"Hugo Leroy",route:"grand",start:.82,color:8017609,stripe:16117988,accent:1118481,pace:.94,lane:-1.8}];class Jx{constructor(e,t){this.scene=e,this.world=t,this.items=[],this.visible=!1;for(let i=0;i<bh.length;i++){const s=bh[i],r=t.routes[s.route];if(!r)continue;const o=new Kl(e,{color:s.color,stripe:s.stripe,accent:s.accent,plate:`DH ${310+i*41} · FR`,simple:!0,isPlayer:!1});o.root.visible=!1,o.root.traverse(l=>{l.isMesh&&(l.castShadow=!1)});const a={name:s.name,route:r,vehicle:o,color:s.color,lane:s.lane,pace:s.pace,cum:r.length*s.start,lateral:s.lane,avoid:0,speed:13,wobble:i*1.9+.7,x:0,z:0,heading:0,steer:0,braking:!1,roll:0,spin:0};this.items.push(a),this._place(a,0,!0)}}setVisible(e){if(this.visible!==e){this.visible=e;for(const t of this.items)t.vehicle.root.visible=e}}update(e,t,i,s=0){if(this.visible)for(const r of this.items){const o=r.route,a=o.length,l=_i(o,r.cum,r.lateral),c=_i(o,r.cum+10,r.lateral),h=_i(o,r.cum+30,r.lateral),u=qi(c.heading,h.heading),d=qi(l.heading,c.heading),f=Math.abs(u)/20;let g=Ne(Math.sqrt(6/Math.max(f,.0012)),10,30)*r.pace,v=0,m=!1;if(i){const y=i.x-l.x,x=i.z-l.z;if(Math.hypot(y,x)<14){const A=Math.sin(l.heading),P=Math.cos(l.heading),C=y*A+x*P,_=y*Math.cos(l.heading)-x*Math.sin(l.heading);C>-2&&C<15&&Math.abs(_)<4.4&&(v=_>=0?-2.5:2.5,C>0&&C<10&&Math.abs(_)<2.6&&(g=Math.min(g,Math.max(3.5,Math.abs(i.speed||0)*.55)),m=!0))}}r.braking=m,r.avoid=At(r.avoid,v,2.2,e);const p=r.lane+r.avoid+Math.sin(t*.45+r.wobble)*.22;r.lateral=At(r.lateral,p,1.5,e);const M=g>r.speed?4.2:8.5;r.speed+=Ne(g-r.speed,-M*e,M*e),r.cum+=r.speed*e,o.closed?r.cum=(r.cum%a+a)%a:r.cum=Ne(r.cum,0,a),r.steerTarget=Ne(d*1.6,-.5,.5),r.rollTarget=Ne(d*1.6,-.055,.055),this._place(r,e,!1,s)}}_place(e,t,i,s=0){const r=_i(e.route,e.cum,e.lateral),o=e.vehicle;e.x=r.x,e.z=r.z,e.heading=r.heading,o.root.position.set(r.x,nt(r.x,r.z)+.03,r.z),o.root.rotation.y=r.heading,i||(e.roll=At(e.roll,e.rollTarget||0,4.5,t),e.steer=At(e.steer,e.steerTarget||0,6,t),e.spin+=e.speed/.35*t,e.spin>Math.PI*200&&(e.spin-=Math.PI*200));const a=o.model.body;a.rotation.z=e.roll;for(const c of o.model.wheels)c.front&&(c.pivot.rotation.y=e.steer),c.spin.rotation.x=e.spin;const l=o.model.mats;l.headMat.emissiveIntensity=5.2+s*3.8,l.drlMat.emissiveIntensity=6.5+s*2,l.tailMat.emissiveIntensity=e.braking?9+s*2:3.2+s*1.5,o.root.visible=this.visible}}const Ce=n=>document.getElementById(n),Eh=n=>typeof window.matchMedia=="function"?window.matchMedia(n).matches:!1,Fu=Eh("(pointer: coarse)")||(navigator.maxTouchPoints||0)>0&&Eh("(hover: none)"),zu=Fu;Fu&&document.documentElement.classList.add("touch-ui");const ot=(n,e)=>n&&n.classList.toggle("hidden",!e),oi=n=>Math.round(n).toLocaleString("en-US"),Jl={circuit:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4a8 8 0 1 0 8 8h-3a5 5 0 1 1-5-5V4Z" fill="currentColor"/></svg>',sprint:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h12l-4-4 1.6-1.6L20 12l-6.4 5.6L12 16l4-4H4Z" fill="currentColor"/></svg>',hill:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 19 10 6l4 7 2-3 5 9H3Z" fill="currentColor"/></svg>',drift:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 17c0-6 4-9 9-9 2 0 3 .4 4 1.2V6l3 3.6-3 3.6V10c-1-.7-2.3-1-4-1-3.6 0-6 2.3-6 8H5Z" fill="currentColor"/></svg>',speed:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4a8 8 0 0 0-8 8h2.2a5.8 5.8 0 0 1 11.6 0H20a8 8 0 0 0-8-8Zm.7 5.3-3.8 5.1a1.2 1.2 0 1 0 1.9 1.4l4.4-4.6-2.5-1.9Z" fill="currentColor"/></svg>'},jx={asphalt:"ASPHALT",gravel:"GRAVEL",grass:"GRASS",lavender:"LAVENDER",vineyard:"VINEYARD",field:"CROP FIELD",water:"WATER"},Th=[{name:"Élodie Martin",color:14236475,stripe:16117988,accent:1842210},{name:"Luc Moreau",color:15118908,stripe:1842210,accent:1842210},{name:"Camille Laurent",color:3116907,stripe:16117988,accent:1118481},{name:"Théo Girard",color:8017609,stripe:16117988,accent:1118481}],z={loader:Ce("loader"),fatal:Ce("fatal"),hud:Ce("hud"),menu:Ce("menu"),speed:Ce("speed-val"),gear:Ce("gear-val"),rpm:Ce("rpm-val"),rpmArc:Ce("rpm-arc"),rpmTicks:Ce("rpm-ticks"),surface:Ce("surface-val"),region:Ce("region-name"),credits:Ce("credits-val"),freePanel:Ce("free-panel"),racePanel:Ce("race-panel"),eventHud:Ce("event-hud"),raceTag:Ce("race-tag"),raceName:Ce("race-name"),raceLap:Ce("race-lap"),raceTime:Ce("race-time"),nextEvent:Ce("next-event"),neDist:Ce("ne-dist"),neIcon:Ce("ne-icon"),neName:Ce("ne-name"),neTag:Ce("ne-tag"),neArrow:Ce("ne-arrow"),skillMult:Ce("skill-mult"),skillScore:Ce("skill-score"),skillSub:Ce("skill-sub"),skillChain:Ce("skill-chain"),leaderboard:Ce("leaderboard"),targets:Ce("targets"),minimap:Ce("minimap"),prompt:Ce("prompt"),promptEvent:Ce("prompt-event"),promptKey:Ce("prompt-key"),countdown:Ce("countdown"),toasts:Ce("toasts"),audioBtn:Ce("audio-btn"),mapBtn:Ce("map-btn"),startBtn:Ce("start-btn"),menuMapBtn:Ce("menu-map-btn"),weatherChip:Ce("weather-chip"),weatherIcon:Ce("weather-icon"),weatherName:Ce("weather-name"),weatherNext:Ce("weather-next"),mapOverlay:Ce("map-overlay"),mapClose:Ce("map-close"),eventList:Ce("event-list"),mapCanvas:Ce("map-canvas"),eventDetail:Ce("event-detail"),mapWrap:document.querySelector(".map-canvas-wrap"),pauseOverlay:Ce("pause-overlay"),resumeBtn:Ce("resume-btn"),restartBtn:Ce("restart-btn"),pauseMapBtn:Ce("pause-map-btn"),quitBtn:Ce("quit-event-btn"),resultsOverlay:Ce("results-overlay"),resultsKicker:Ce("results-kicker"),resultsTitle:Ce("results-title"),resultsMedal:Ce("results-medal"),resultsHeadline:Ce("results-headline"),resultStats:Ce("result-stats"),resultReward:Ce("result-reward"),resultContinue:Ce("result-continue"),resultRetry:Ce("result-retry"),resultMap:Ce("result-map"),touchLeft:Ce("touch-left"),touchRight:Ce("touch-right"),touchHandbrake:Ce("touch-handbrake"),touchBrake:Ce("touch-brake"),touchThrottle:Ce("touch-throttle")},lt=new Vx,un={keys:new Set,touch:{left:!1,right:!1,throttle:!1,brake:!1,handbrake:!1}},le={mode:"loading",paused:!1,credits:12500,ready:!1,time:0,eventData:null,nearestEvent:null,regionName:""},xt={active:!1,chain:0,base:0,grace:0,bankedAt:-10,lastBanked:0,mult:1};let k=null,Tt=null,Ke=null,sn=null,Qt=null,yi=null;const We={mode:0,yaw:0,pos:new U,look:new U,shake:0,orbit:.9,fov:58,snap:!0},Ml=[{name:"Chase",dist:7.4,height:2.75,ahead:2.4,fov:58,side:0},{name:"Close",dist:5.3,height:2.05,ahead:1.8,fov:64,side:0},{name:"Hood",dist:0,height:0,ahead:0,fov:72,side:0}];function yl(n,e=!1){const t=z.countdown;t.textContent=n,t.classList.remove("hidden","go","pop"),e&&t.classList.add("go"),t.offsetWidth,t.classList.add("pop")}function Us(){z.countdown.classList.add("hidden"),z.countdown.classList.remove("pop")}function ai(n,e="",t="#ffd24a",i=2600){const s=document.createElement("div");for(s.className="toast",s.style.setProperty("--accent",t),s.innerHTML=`<i></i><div><b>${n}</b>${e?`<span>${e}</span>`:""}</div>`,z.toasts.appendChild(s);z.toasts.children.length>4;)z.toasts.firstChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),380)},i)}function ei(){lt.ready||lt.init(),lt.resume()}const ro=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function Qx(){try{const n=document.querySelector("#loader .loader-bar i");n&&(n.style.width="22%"),await ro(),await ro();const e=Ce("game-canvas"),t=new Gv({canvas:e,antialias:!0,powerPreference:"high-performance",stencil:!1}),i=t.getContext(),s=i.getExtension("WEBGL_debug_renderer_info"),r=(s?i.getParameter(s.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER))||"",a=/SwiftShader|llvmpipe|Software/i.test(r)?1:Math.min(window.devicePixelRatio||1,1.5);t.setPixelRatio(a),t.setSize(window.innerWidth,window.innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=Fh,t.toneMapping=Cl,t.toneMappingExposure=1.02,t.outputColorSpace=rn,sn=new hu;const l=new yn(52,window.innerWidth/window.innerHeight,.1,6e3);n&&(n.style.width="45%"),await ro(),Tt=new kx(sn,t),le.eventData=Zx(Tt),Qt=new qx(Tt,sn,t,{onChange:u=>{(le.mode==="free"||le.mode==="event"||le.mode==="results")&&(ai(`Weather · ${u.label}`,u.blurb,u.accent,3e3),lt.ready&&!lt.muted&&lt.beep(740,.18,.06,"sine"))},onLightning:()=>{lt.thunder()}}),n&&(n.style.width="78%"),await ro();const c=Qv.player;Ke=new Kl(sn,{color:c.color,stripe:c.stripe,accent:c.accent,plate:"DH 512 · FR",isPlayer:!0}),Ke.yOffset=.13,yi=new Jx(sn,Tt);const h=Ou();Ns(h.x,h.z,h.heading,0,!0),bs=!!Tt.isSoftware,e_(t,sn,l),bs&&fn.setPixelRatio(1),t_(),x_(),E_(),L_(t,l),n&&(n.style.width="100%"),We.orbit=.9,Hu(0,!0),le.mode="menu",le.ready=!0,ot(z.menu,!0),ot(z.hud,!1),z.loader.classList.add("done"),setTimeout(()=>{z.loader.style.display="none"},700),F_(t,sn,l),window.__DH={game:le,world:Tt,player:Ke,cam:We,renderer:t,scene:sn,camera:l,startGame:wo,startEvent:yr,openMap:Ni,closeMap:xi,togglePause:Ku,goTo:(u,d,f=0)=>Ns(u,d,f,0,!0),tick:(u=1/60,d=1)=>{for(let f=0;f<d;f++)Ju(u);Vu(0),Wu()},setWeather:(u,d=0)=>Qt.force(u,d),weather:Qt,ambientRacers:yi,toast:ai,continueDriving:To,exitToFestival:Gu,get race(){return k},get input(){return un},get skill(){return xt},get software(){return bs},get composer(){return fn},get audio(){return lt}}}catch(n){console.error(n),z.fatal.textContent="Unable to start Driving Horizons: "+(n&&n.message?n.message:n),z.fatal.classList.remove("hidden"),z.loader.classList.add("done"),setTimeout(()=>{z.loader.style.display="none"},300)}}let fn=null,wh=null;function e_(n,e,t){fn=new $v(n),fn.setPixelRatio(n.getPixelRatio()),fn.setSize(window.innerWidth,window.innerHeight),fn.addPass(new Zv(e,t)),wh=new Is(new ce(window.innerWidth,window.innerHeight),.34,.55,.92),fn.addPass(wh),fn.addPass(new Jv)}let jl=[];function t_(){const n=Tt.textures.smoke;for(let e=0;e<42;e++){const t=new Ro({map:n,color:15920092,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),i=new Bl(t);i.visible=!1,i.frustumCulled=!1,sn.add(i),jl.push({sp:i,mat:t,life:0,max:1,vel:new U,active:!1,grow:1})}}function n_(n,e,t,i,s,r,o){const a=jl.find(l=>!l.active);a&&(a.active=!0,a.life=0,a.max=.75+Math.random()*.5,a.sp.position.set(n+(Math.random()-.5)*.4,e,t+(Math.random()-.5)*.4),a.vel.set(i*.35+(Math.random()-.5)*1.4,.7+Math.random()*.9,s*.35+(Math.random()-.5)*1.4),a.mat.color.setHex(r),a.mat.opacity=.34*o,a.sp.scale.setScalar(.7+Math.random()*.4),a.grow=2.4+Math.random()*1.6,a.sp.visible=!0)}function gs(n){for(const e of jl){if(!e.active)continue;e.life+=n;const t=e.life/e.max;if(t>=1){e.active=!1,e.sp.visible=!1;continue}e.sp.position.addScaledVector(e.vel,n),e.vel.multiplyScalar(1-1.2*n),e.sp.scale.setScalar(.7+t*e.grow),e.mat.opacity=Math.max(0,.34*(1-t)*(1-t*.4))}}function Ns(n,e,t,i=0,s=!0){if(Ke.physics.reset(n,e,t),i>0){const r=Ke.physics;r.vx=Math.sin(t)*i,r.vz=Math.cos(t)*i,r.speed=i,r.vLong=i}Ke.wheelSpin=0,Ke.sync(0,!0),s&&(We.yaw=t,We.snap=!0)}function Ou(){const n=Tt.nearestOnRoute("grand",-120,185);return _i(Tt.routes.grand,n.cum,-2.4)}function Bu(n,e,t=null){let i=null;for(const s of Lo){if(t&&s.id!==t)continue;const r=Tt.nearestOnRoute(s.id,n,e);(!i||r.dist<i.dist)&&(i={...r,routeId:s.id})}return i}function i_(){const n=k&&le.mode==="event"?k.ev.route:null,e=Bu(Ke.physics.x,Ke.physics.z,n);if(!e)return;const t=_i(Tt.routes[e.routeId],e.cum,0),i=le.mode==="free"?0:Math.min(18,Math.abs(Ke.physics.vLong)*.25);Ns(t.x,t.z,t.heading,i,!0),ai("Back on the road",e.routeId==="hill"?"Route du Mont":e.routeId==="drive"?"Allée du Château":e.routeId==="circuit"?"Route des Lavandes":"Route de la Vallée","#4ad9ff",1600)}function ku(n,e){const t=Ke.physics,i=Tt.surfaceAtCar(t.x,t.z);Qt&&(i.grip=(i.grip??1)*Qt.grip);const s=ex(t.x,t.z,1.5),r={gx:s.x/s.y,gz:s.z/s.y};t.step(n,e,i,r);const o=t.x-Ge.hub.x,a=t.z-Ge.hub.z,l=Math.hypot(o,a);if(l>Ge.driveRadius){const h=o/l,u=a/l;t.x=Ge.hub.x+h*Ge.driveRadius,t.z=Ge.hub.z+u*Ge.driveRadius;const d=t.vx*h+t.vz*u;d>0&&(t.vx-=h*d,t.vz-=u*d)}const c=Math.hypot(t.x-Ge.lake.x,t.z-Ge.lake.z);if(c<Ge.lake.radius-4){const h=Ne((Ge.lake.radius-4-c)/6,0,1);t.vx=ut(t.vx,0,h*.06),t.vz=ut(t.vz,0,h*.06)}return i}function s_(){const n=un.keys,e=un.touch,t=n.has("KeyW")||n.has("ArrowUp")||e.throttle?1:0,i=n.has("KeyS")||n.has("ArrowDown")||e.brake?1:0,s=n.has("KeyA")||n.has("ArrowLeft")||e.left?1:0,r=n.has("KeyD")||n.has("ArrowRight")||e.right?1:0,o=n.has("Space")||e.handbrake?1:0;return{throttle:t,brake:i,steer:r-s,handbrake:o}}const gi={throttle:0,brake:0,steer:0,handbrake:0};function Ah(n){const e=s_();gi.throttle=e.throttle,gi.brake=e.brake,gi.steer=At(gi.steer,e.steer,e.steer===0?12:9,n),gi.handbrake=e.handbrake;const t=Math.max(1,Math.ceil(n/(1/120))),i=n/t;let s=null;for(let r=0;r<t;r++)s=ku(i,gi);return Ke.sync(n),s||Ke.physics.surface}const r_=new U;new U;function Hu(n,e=!1){const t=Ke.physics;We.orbit+=n*.1;const i=.82+Math.sin(We.orbit*.7)*.22,s=7.9,r=nt(t.x,t.z)+.7,o=t.x+Math.cos(i)*s,a=t.z+Math.sin(i)*s;let l=r+1.08+Math.sin(We.orbit*.5)*.12;l=Math.max(l,nt(o,a)+.9),We.pos.set(o,l,a);const c=t.x-o,h=t.z-a,u=Math.hypot(c,h)||1,d=-h/u,f=c/u;We.look.set(t.x-d*2.1,r+.12,t.z-f*2.1),Sl(n,46,e)}function tr(n,e){const t=Ke.physics,i=Ml[We.mode],s=nt(t.x,t.z)+.14,r=t.speed,o=Ne(r/64,0,1);if(i.dist===0){const m=Math.sin(t.yaw),p=Math.cos(t.yaw);We.pos.set(t.x+m*.55,s+1.26-Math.abs(t.longAccel)*.001,t.z+p*.55),We.look.set(t.x+m*24,s+1,t.z+p*24),Sl(n,i.fov+o*9,!0);return}let a=t.yaw;if(r>3.5){const m=Math.atan2(t.vx,t.vz);a=t.yaw+qi(t.yaw,m)*.42}e||(a=t.yaw),We.yaw+=qi(We.yaw,a)*(1-Math.exp(-n*(e?4.6:2.6)));const l=Math.sin(We.yaw),c=Math.cos(We.yaw),h=i.dist+o*1.35,u=i.height+o*.25;let d=t.x-l*h,f=t.z-c*h,g=s+u;const v=nt(d,f);if(g<v+.95&&(g=v+.95),We.snap)We.pos.set(d,g,f),We.look.set(t.x+Math.sin(t.yaw)*i.ahead,s+1,t.z+Math.cos(t.yaw)*i.ahead),We.snap=!1;else{const m=1-Math.exp(-n*7.5);We.pos.x=ut(We.pos.x,d,m),We.pos.y=ut(We.pos.y,g,1-Math.exp(-n*5.5)),We.pos.z=ut(We.pos.z,f,m);const p=1-Math.exp(-n*9);We.look.x=ut(We.look.x,t.x+Math.sin(t.yaw)*i.ahead,p),We.look.y=ut(We.look.y,s+1,p),We.look.z=ut(We.look.z,t.z+Math.cos(t.yaw)*i.ahead,p)}Sl(n,i.fov+o*9.5,!1)}function Sl(n,e,t=!1){const i=tn;if(!i)return;We.fov=t?e:At(We.fov,e,4.5,n),Math.abs(i.fov-We.fov)>.01&&(i.fov=We.fov,i.updateProjectionMatrix());const s=Ke.physics;let r=0,o=0;if(!t&&le.mode!=="menu"){const l=.006+(Ke.physics.surface&&!Ke.physics.surface.onRoad?Ne(s.speed/40,0,1):0)*.035+Ne(s.speed/64,0,1)*.008;r=Math.sin(le.time*47.3)*l,o=Math.cos(le.time*39.1)*l*.8}i.position.set(We.pos.x+r,We.pos.y+o,We.pos.z),i.lookAt(We.look)}let tn=null;function o_(n,e){const t=[],i=e.aiPath.closed;for(let s=0;s<n.rivals;s++){const r=Th[s%Th.length],o=new Kl(sn,{color:r.color,stripe:r.stripe,accent:r.accent,plate:`DH ${200+s*37} · FR`,simple:!0,isPlayer:!1});let a=0,l;i?(l=s%2===0?1.8:-1.8,a=-(7+s*7)):(l=[.4,2.4,4,-.8][s]??.4,a=0);const c={name:r.name,color:r.color,vehicle:o,dist:a,lateral:l,baseLateral:l,speed:0,finished:!1,finishTime:0,phase:s*1.7+.6,skill:.97+s*.012,steer:0,braking:!1};t.push(c),bl(c,e,0,!0)}return t}function bl(n,e,t,i=!1){const s=e.aiPath.closed?Math.sin(le.time*.7+n.phase)*.55:0,r=n.lateral+s,o=ar(e.aiPath,Math.max(0,n.dist),r);if(i&&n.dist<0){const f=ar(e.aiPath,n.dist,r);o.x=f.x,o.z=f.z,o.heading=f.heading}const a=ar(e.aiPath,Math.max(0,n.dist+5),r),l=qi(o.heading,a.heading),c=n.vehicle;c.root.position.set(o.x,nt(o.x,o.z)+.03,o.z),c.root.rotation.y=o.heading;const h=c.model.body;h.rotation.z=At(h.rotation.z,Ne(l*.9,-.055,.055),5,t||1),n.steer=At(n.steer||0,Ne(l*2.4,-.55,.55),8,t||1),c.wheelSpin+=n.speed/.35*(t||0);for(const f of c.model.wheels)f.spin.rotation.x=c.wheelSpin,f.front&&(f.pivot.rotation.y=n.steer);const u=Qt?Qt.headlights:0,d=c.model.mats;d.tailMat.emissiveIntensity=n.braking?9+u*2:3.2+u*1.4,d.headMat.emissiveIntensity=5.2+u*3.8,d.drlMat.emissiveIntensity=6.5+u*2}function Rh(n){if(!k||!k.rivals)return;const e=k.ed,t=e.totalLen;for(const i of k.rivals){if(i.finished){i.speed=At(i.speed,0,1.5,n),i.dist+=i.speed*n*.25,i.braking=!0,bl(i,e,n);continue}const s=k.playerDist-i.dist;let r=Ne(1+s*.0021,.9,1.055)*i.skill;Qt&&(r*=.92+.08*Qt.grip),k.phase==="finished"&&(r=.96);const o=Kx(e,Math.max(0,i.dist))*r;i.braking=o<i.speed-.25;const a=o>i.speed?6:12.5;i.speed+=Ne(o-i.speed,-a*n,a*n),i.dist+=i.speed*n;const l=Ke.physics,c=ar(e.aiPath,Math.max(0,i.dist),i.lateral),h=c.x-l.x,u=c.z-l.z;if(h*h+u*u<36&&Math.abs(i.lateral)<3.6){const f=-u*Math.cos(c.heading)+h*Math.sin(c.heading)>=0?1:-1;i.lateral=Ne(i.lateral-f*n*1.8,-3.8,3.8)}else i.lateral=At(i.lateral,i.baseLateral,1.2,n);i.dist>=t&&(i.finished=!0,i.finishTime=k.raceTime,i.dist=t),bl(i,e,n)}}function Ql(){if(!(!k||!k.rivals)){for(const n of k.rivals)sn.remove(n.vehicle.root),n.vehicle.root.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material){const t=Array.isArray(e.material)?e.material:[e.material];for(const i of t)i.dispose()}});k.rivals=null}}function a_(n){if(n.targets){const e=t=>n.type==="speed"?`${t} km/h`:n.type==="hillclimb"?Mr(t):`${bo(t)} pts`;return["gold","silver","bronze"].map(t=>`<div class="target-row ${t}" data-tier="${t}"><i></i><span class="tr-name">${t.toUpperCase()}</span><span class="tr-need">${e(n.targets[t])}</span><span class="tr-cur">—</span></div>`).join("")}return`
    <div class="target-row gold" data-tier="gold"><i></i><span class="tr-name">WIN</span><span class="tr-need">1st place</span><span class="tr-cur">—</span></div>
    <div class="target-row silver" data-tier="silver"><i></i><span class="tr-name">PODIUM</span><span class="tr-need">Top 3</span><span class="tr-cur">—</span></div>
    <div class="target-row bronze" data-tier="bronze"><i></i><span class="tr-name">FINISH</span><span class="tr-need">${n.type==="circuit"?n.laps+" laps":"Sprint"}</span><span class="tr-cur">—</span></div>`}function l_(n,e){n.type;const t=n.rivals>0?-2.2:0;return _i(e.route,e.startCum,t)}function yr(n){const e=mn.find(r=>r.id===n);if(!e)return;const t=le.eventData[e.id];k&&Ql(),d_(!0),ei(),lt.click(),le.mode="event",le.paused=!1,ot(z.menu,!1),ot(z.hud,!0),ot(z.resultsOverlay,!1),ot(z.pauseOverlay,!1),ot(z.freePanel,!1),ot(z.racePanel,!0),ot(z.eventHud,!0),z.prompt.classList.add("hidden"),xi(!1,!0),k={ev:e,ed:t,phase:"countdown",countdownT:3,countdownLast:null,goT:0,raceTime:0,playerDist:0,lastCum:t.startCum,lapsDone:0,bestLap:null,lapStart:0,topSpeed:0,rivals:null,playerRank:null,playerFinishTime:null,finishDelay:0,resultsShown:!1,driftScore:0,driftStreak:0,driftCombo:1,driftGrace:0};const i=l_(e,t),s=e.type==="speed"||e.type==="drift";Ns(i.x,i.z,i.heading,s?23:0,!0),e.rivals>0&&(k.rivals=o_(e,t)),z.raceTag.textContent=e.tag,z.raceTag.style.setProperty("--accent",e.accent),z.raceName.textContent=e.name,z.eventHud.style.setProperty("--accent",e.accent),z.racePanel.style.setProperty("--accent",e.accent),z.eventHud.classList.remove("hidden"),z.eventHud.style.display="",z.leaderboard.innerHTML="",z.leaderboard.classList.toggle("hidden",!(e.rivals>0)),z.targets.innerHTML=a_(e),z.targets.dataset.event=e.id,k.uiAcc=0,k.countdownLast=3,lt.countdown(!1),xt.active=!1,xt.chain=0,xt.base=0,We.mode=0,We.yaw=i.heading,We.snap=!0,yl("3"),ai(e.name,`${e.tag} · ${e.carClass}`,e.accent,2400)}function c_(n){if(k.countdownT-=n,k.countdownT<=0){k.phase="racing",k.raceTime=0,k.goT=.95,k.lastCum=Tt.nearestOnRoute(k.ev.route,Ke.physics.x,Ke.physics.z).cum,yl("GO!",!0),lt.countdown(!0),We.snap=!1;return}const e=Math.max(1,Math.ceil(k.countdownT));e!==k.countdownLast&&(k.countdownLast=e,yl(String(e)),lt.countdown(!1))}function h_(){const n=Ke.physics,e=k.ed,t=Tt.nearestOnRoute(k.ev.route,n.x,n.z),i=e.route.length;let s=t.cum-k.lastCum;if(e.route.closed&&(s>i/2?s-=i:s<-i/2&&(s+=i)),k.lastCum=t.cum,Math.abs(s)<60&&(k.playerDist+=s),e.route.closed?k.playerDist=Ne(k.playerDist,0,e.totalLen):k.playerDist=Ne(k.playerDist,0,e.totalLen+80),k.ev.type==="circuit"){const r=Math.floor(k.playerDist/i+1e-6);if(r>k.lapsDone){const o=k.raceTime-k.lapStart;k.lapStart=k.raceTime,k.lapsDone=r,k.bestLap=k.bestLap==null?o:Math.min(k.bestLap,o),r<k.ev.laps&&(ai(`LAP ${r+1} / ${k.ev.laps}`,`Lap time ${Ss(o)}`,k.ev.accent,2200),lt.beep(880,.12,.1,"triangle"))}}}function Ch(){k.phase="finished",k.playerFinishTime=k.raceTime,k.finishDelay=1.15,k.ev.rivals>0&&(k.playerRank=1+k.rivals.filter(n=>n.finished).length),Us(),(k.ev.type==="drift"||k.ev.type==="speed"||k.ev.type==="hillclimb")&&lt.success(),un.keys.clear()}function u_(n,e){const t=n.targets;return t?n.type==="hillclimb"?e<=t.gold?{tier:"gold"}:e<=t.silver?{tier:"silver"}:e<=t.bronze?{tier:"bronze"}:{tier:null}:e>=t.gold?{tier:"gold"}:e>=t.silver?{tier:"silver"}:e>=t.bronze?{tier:"bronze"}:{tier:null}:{tier:null}}function El(){return k?k.ev.type==="drift"?k.driftScore:k.ev.type==="speed"?k.raceTime>.25?k.ed.sliceLen/k.raceTime*3.6:0:k.ev.type==="hillclimb"?k.raceTime:0:0}function f_(){if(!k||k.resultsShown)return;k.resultsShown=!0,tc(_r());const n=k.ev;le.mode="results",le.paused=!1,Us();let e=null,t=null,i="",s="",r="",o=0,a=[];if(n.rivals>0){t=Ne(k.playerRank||4,1,n.rivals+1),e=t===1?"gold":t===2?"silver":t===3?"bronze":null;const l=t===1?1:t===2?.7:t===3?.5:.3;o=Math.round(n.reward*l),i=t===1?"Victory in the valley.":t===2?"So close — second across the line.":t===3?"On the podium in Provence.":"Points finish — the podium slipped away.",s=String(t),r="PLACE",a.push(["FINISH TIME",Ss(k.playerFinishTime??k.raceTime)]),n.type==="circuit"&&k.bestLap!=null&&a.push(["BEST LAP",Ss(k.bestLap)]),a.push(["TOP SPEED",`${Math.round(k.topSpeed)} km/h`]),a.push(["GRID",`${t} of ${n.rivals+1}`])}else{const l=El();e=u_(n,l).tier;const c=e==="gold"?1:e==="silver"?.7:e==="bronze"?.5:.25;if(o=Math.round(n.reward*c),s=e==="gold"?"I":e==="silver"?"II":e==="bronze"?"III":"—",r=e?e.toUpperCase():"FINISH",n.type==="hillclimb")i=e==="gold"?"The mountain bowed to you.":e==="silver"?"A strong climb up Ventoux.":e==="bronze"?"Bronze on the slopes.":"The mountain wins this time.",a.push(["CLIMB TIME",Ss(k.raceTime)]),a.push(["TOP SPEED",`${Math.round(k.topSpeed)} km/h`]),a.push(["GOLD TARGET",Mr(n.targets.gold)]);else if(n.type==="speed"){const h=El();i=e==="gold"?"Flat out and flawless.":e==="silver"?"Quick, but there is more pace.":e==="bronze"?"Bronze through the speed zone.":"Not quick enough this run.",a.push(["AVERAGE SPEED",`${h.toFixed(1)} km/h`]),a.push(["TOP SPEED",`${Math.round(k.topSpeed)} km/h`]),a.push(["GOLD TARGET",`${n.targets.gold} km/h`])}else n.type==="drift"&&(i=e==="gold"?"Sideways and spectacular.":e==="silver"?"A stylish slide through the lavender.":e==="bronze"?"Bronze in the drift zone.":"More angle, more points next time.",a.push(["DRIFT SCORE",bo(k.driftScore)]),a.push(["TOP SPEED",`${Math.round(k.topSpeed)} km/h`]),a.push(["GOLD TARGET",`${bo(n.targets.gold)} pts`]))}le.credits+=o,ec(),z.resultsKicker.innerHTML=`<span class="tricolor"></span> ${e?e.toUpperCase()+" FINISH":"EVENT COMPLETE"} · ${n.tag}`,z.resultsTitle.textContent=n.name,z.resultsHeadline.textContent=i,z.resultsMedal.className="medal "+(e||"none"),z.resultsMedal.innerHTML=`<span class="medal-ring"></span><b>${s}</b><small>${r}</small>`,z.resultStats.innerHTML=a.map(([l,c])=>`<div class="rstat"><small>${l}</small><b>${c}</b></div>`).join(""),z.resultReward.innerHTML=o>0?`+ ${oi(o)} <small>CR</small>`:"No reward this run",z.resultRetry.textContent="Retry Event",ot(z.resultsOverlay,!0),ot(z.eventHud,!1),ot(z.racePanel,!1),lt.success(),ai(e?`${e.toUpperCase()} · ${n.name}`:`${n.name} complete`,`+ ${oi(o)} CR`,n.accent,3200)}function d_(n=!1){ot(z.resultsOverlay,!1)}function To(){if(!k)return;if(Ql(),k=null,le.mode="free",le.paused=!1,ot(z.resultsOverlay,!1),ot(z.racePanel,!1),ot(z.eventHud,!1),ot(z.freePanel,!0),ot(z.hud,!0),Us(),!Ke.physics.surface||!Ke.physics.surface.onRoad){const e=Bu(Ke.physics.x,Ke.physics.z,"grand");if(e&&e.dist>25){const t=_i(Tt.routes[e.routeId],e.cum,0);Ns(t.x,t.z,t.heading,0,!0)}}const n=Ke.physics;n.vx*=.35,n.vz*=.35,lt.click()}function p_(){if(!k)return;const n=k.ev.id;ot(z.resultsOverlay,!1),yr(n)}function Gu(){le.paused=!1,ot(z.pauseOverlay,!1),k&&(Ql(),k=null),Us(),le.mode="free",ot(z.resultsOverlay,!1),ot(z.eventHud,!1),ot(z.racePanel,!1),ot(z.freePanel,!0),ot(z.hud,!0);const n=Ou();Ns(n.x,n.z,n.heading,0,!0),xt.active=!1,lt.click()}function wo(){le.mode==="menu"&&(ei(),lt.click(),le.mode="free",ot(z.menu,!1),ot(z.hud,!0),ot(z.freePanel,!0),We.mode=0,We.yaw=Ke.physics.yaw,We.snap=!0,xt.active=!1,ai("Bienvenue en Vallée de Lumière",zu?"Free roam · drive to a glowing event marker and tap Enter, or open the map to pick a race":"Free roam · rival racers are cruising the valley · drive to a glowing event marker and press E","#ffd24a",4600))}function Ph(){le.mode!=="free"||le.paused||$e.open||le.nearestEvent&&le.nearestEvent.dist<19&&(ei(),yr(le.nearestEvent.ev.id))}function m_(n,e){const t=Ke.physics;if(t.drifting&&t.speed>7){xt.active=!0,xt.chain+=n,xt.grace=1.5;const s=Math.min(5,1+Math.floor(xt.chain/3.5)*.5);xt.mult=s;const r=e&&e.type==="asphalt"?1:.55;xt.base+=n*170*(.55+t.driftIntensity*1.25)*r}else if(xt.active&&(xt.grace-=n,xt.grace<=0)){const s=Math.round(xt.base*xt.mult);if(s>20){const r=Math.max(5,Math.round(s*.07));le.credits+=r,xt.lastBanked=r,xt.bankedAt=le.time,ec(),ai(`Skill chain +${oi(s)}`,`+ ${oi(r)} CR banked`,"#ffd24a",2400),lt.beep(1040,.12,.1,"triangle"),lt.beep(1320,.16,.08,"triangle")}xt.active=!1,xt.chain=0,xt.base=0,xt.mult=1}}function g_(){return xt.base*xt.mult}function v_(){const n=Ke.physics;xt.active?(z.skillMult.textContent=`x${xt.mult.toFixed(1)}`,z.skillScore.textContent=oi(g_()),z.skillSub.textContent="DRIFTING · HOLD THE ANGLE",z.skillChain.classList.add("active")):le.time-xt.bankedAt<2.4?(z.skillMult.textContent="x1.0",z.skillScore.textContent="0",z.skillSub.textContent=`CHAIN BANKED · +${oi(xt.lastBanked)} CR`,z.skillChain.classList.remove("active")):(z.skillMult.textContent="x1.0",z.skillScore.textContent="0",z.skillSub.textContent="DRIFT TO BUILD A CHAIN",z.skillChain.classList.remove("active"));const e=le.nearestEvent;if(e){const t=e.ev,i=e.dist;z.neDist.textContent=i>950?`${(i/1e3).toFixed(2)} km`:`${Math.round(i)} m`,z.neName.textContent=t.name,z.neTag.textContent=`${t.tag} · ${t.type==="circuit"?t.laps+" LAPS":t.type==="drift"?t.duration+" SEC":"SPRINT"}`,z.neIcon.innerHTML=Jl[t.icon]||"",z.neIcon.style.color=t.accent,z.neIcon.style.background=t.accent+"22",z.neIcon.style.borderColor=t.accent+"66",z.nextEvent.style.setProperty("--accent",t.accent);const s=Math.atan2(e.x-n.x,e.z-n.z),r=qi(n.yaw,s);z.neArrow.style.transform=`rotate(${r}rad)`,z.neArrow.style.color=t.accent}}const Bi={},Tl=(()=>{try{return z.rpmArc.getTotalLength()}catch{return 314.16}})();function x_(){const n="http://www.w3.org/2000/svg";for(let s=0;s<=8;s++){const r=Math.PI-s/8*Math.PI,o=Math.cos(r),a=Math.sin(r),l=s%2===0,c=97,h=100-(l?11:7),u=document.createElementNS(n,"line");if(u.setAttribute("x1",130+o*c),u.setAttribute("y1",134-a*c),u.setAttribute("x2",130+o*h),u.setAttribute("y2",134-a*h),u.setAttribute("stroke",s>=7?"#ff5c4a":"rgba(255,255,255,0.42)"),u.setAttribute("stroke-width",l?1.8:1.1),z.rpmTicks.appendChild(u),l){const d=document.createElementNS(n,"text");d.setAttribute("x",130+o*79),d.setAttribute("y",134-a*79+3),d.setAttribute("text-anchor","middle"),d.setAttribute("font-size","9"),d.setAttribute("font-weight","700"),d.setAttribute("fill",s>=7?"#ff8b7a":"rgba(255,255,255,0.5)"),d.textContent=String(s),z.rpmTicks.appendChild(d)}}z.rpmArc.style.strokeDasharray=`${Tl}`,z.rpmArc.style.strokeDashoffset=`${Tl}`}function An(n,e,t){Bi[e]!==t&&(Bi[e]=t,n.textContent=t)}let Sa=0;function __(n=0){if(!Qt||!z.weatherChip)return;Sa+=n;const e=Qt.getHud(),t=e.id+e.phase;if(Bi.weatherKey!==t&&(Bi.weatherKey=t,z.weatherName.textContent=e.label,z.weatherIcon.textContent=e.icon,z.weatherChip.dataset.state=e.id,z.weatherChip.classList.toggle("changing",e.phase==="transition"),z.weatherChip.title=e.blurb),Sa>=.2||!Bi.weatherNextText){Sa=0;const i=Math.max(0,Math.ceil(e.timer)),s=e.phase==="transition"?"CHANGING…":e.auto?`AUTO · 0:${String(i).padStart(2,"0")}`:"MANUAL";Bi.weatherNextText!==s&&(Bi.weatherNextText=s,z.weatherNext.textContent=s)}}function ec(){z.credits.textContent=oi(le.credits)}function Vu(n){__(n),z.hud.dataset.mode!==le.mode&&(z.hud.dataset.mode=le.mode);const e=Ke.physics,t=Math.max(0,Math.round(Math.abs(e.vLong)*3.6));An(z.speed,"speed",String(t)),An(z.gear,"gear",e.reverse?"R":String(e.gear)),An(z.rpm,"rpm",String(Math.round(e.rpm)));const i=Ne((e.rpm-800)/7100,0,1);z.rpmArc.style.strokeDashoffset=`${Tl*(1-i)}`;const s=Tt.surfaceAtCar(e.x,e.z);An(z.surface,"surface",jx[s.type]||s.type.toUpperCase());const r=Iu(e.x,e.z);if(r!==le.regionName&&(le.regionName=r,z.region.textContent=r),le.mode==="free"){let o=null;for(const l of mn){const c=Tt.eventStartInfo[l.id],h=Math.hypot(c.x-e.x,c.z-e.z);(!o||h<o.dist)&&(o={ev:l,dist:h,x:c.x,z:c.z})}le.nearestEvent=o,o&&o.dist<19&&e.speed<9?(ot(z.prompt,!0),An(z.promptEvent,"promptEvent",o.ev.name),z.prompt.style.setProperty("--accent",o.ev.accent)):ot(z.prompt,!1),v_()}else if(le.mode==="event"&&k){const o=k.ev,a=Math.min(o.laps||1,k.lapsDone+1);o.type==="circuit"?An(z.raceLap,"raceLap",`LAP ${a}/${o.laps}`):o.type==="drift"?An(z.raceLap,"raceLap",`DRIFT · ${Math.max(0,Math.ceil(o.duration-k.raceTime))}s`):o.type==="hillclimb"?An(z.raceLap,"raceLap","TIME ATTACK"):o.type==="speed"?An(z.raceLap,"raceLap","SPEED ZONE"):An(z.raceLap,"raceLap","SPRINT"),An(z.raceTime,"raceTime",Ss(k.phase==="countdown"?0:k.raceTime)),k.uiAcc+=n,k.uiAcc>.12&&(k.uiAcc=0,M_())}}function M_(){if(!k)return;const n=k.ev;if(Ke.physics,z.targets.dataset.event===n.id)if(n.targets){const e=El();z.targets.querySelectorAll(".target-row").forEach(i=>{const s=i.dataset.tier,r=n.targets[s];let o,a;n.type==="hillclimb"?(o=e>0&&e<=r,a=e>0?Mr(e):"—"):n.type==="speed"?(o=e>=r,a=e>0?`${e.toFixed(0)}`:"—"):(o=e>=r,a=oi(e)),i.classList.toggle("reached",o);const l=i.querySelector(".tr-cur");l.textContent!==a&&(l.textContent=a)})}else{const e=z.targets.querySelectorAll(".target-row"),t=k.phase==="finished"?k.playerRank||4:y_(),i=t?`P${t}`:"—";e.forEach(s=>{const r=s.dataset.tier,o=r==="gold"?t===1:r==="silver"?t<=3:!0;s.classList.toggle("reached",o&&(k.phase==="finished"||r==="bronze"));const a=s.querySelector(".tr-cur");a.textContent!==i&&(a.textContent=i)})}if(k.rivals){const e=[{name:"YOU",isPlayer:!0,color:4905471,dist:k.playerDist,finished:k.phase==="finished",finishTime:k.playerFinishTime}];for(const s of k.rivals)e.push({name:s.name,isPlayer:!1,color:s.color,dist:s.dist,finished:s.finished,finishTime:s.finishTime});const t=s=>s.finished?k.ed.totalLen+1e5-s.finishTime:s.dist;e.sort((s,r)=>t(r)-t(s));const i=t(e[0]);z.leaderboard.innerHTML=e.map((s,r)=>{let o;s.finished?o=Ss(s.finishTime):r===0?o="LEADER":o=`+${Math.max(1,Math.round(i-t(s)))}m`;const a="#"+s.color.toString(16).padStart(6,"0");return`<div class="lb-row${s.isPlayer?" me":""}"><span class="lb-pos">${r+1}</span><i class="lb-dot" style="background:${a}"></i><span class="lb-name">${s.name}</span><span class="lb-gap">${o}</span></div>`}).join("")}}function y_(){if(!k||!k.rivals)return k&&k.playerRank?k.playerRank:1;let n=0;for(const e of k.rivals)(e.finished||e.dist>k.playerDist)&&n++;return 1+n}const S_=z.minimap.getContext("2d"),lr={size:300,radius:142,scale:.42};z.minimap.width=lr.size;z.minimap.height=lr.size;let ba=0;function Wu(){const n=S_,e=lr.size,t=e/2,i=e/2,s=lr.radius,r=lr.scale,o=Ke.physics;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e,e),n.save(),n.beginPath(),n.arc(t,i,s,0,Vt),n.clip(),n.fillStyle="rgba(11, 21, 40, 0.96)",n.fillRect(0,0,e,e),n.beginPath(),n.arc(t,i,s*.82,0,Vt),n.fillStyle="rgba(26, 42, 70, 0.45)",n.fill(),n.translate(t,i),n.scale(r,r),n.translate(-o.x,-o.z);const a=s/r+20;for(const c of Hn)Math.abs(c.x-o.x)>a+c.w||Math.abs(c.z-o.z)>a+c.d||(n.save(),n.translate(c.x,c.z),n.rotate(-c.rot),n.fillStyle=c.type==="lavender"?"rgba(150,110,235,0.24)":c.type==="vineyard"?"rgba(130,170,80,0.22)":"rgba(240,200,70,0.22)",n.fillRect(-c.w/2,-c.d/2,c.w,c.d),n.restore());n.beginPath(),n.arc(Ge.lake.x,Ge.lake.z,Ge.lake.radius,0,Vt),n.fillStyle="rgba(70,150,200,0.35)",n.fill();const l=Lo;n.lineJoin="round",n.lineCap="round";for(const c of l){const h=Tt.routes[c.id];Math.hypot((c.closed,0),0),n.beginPath();const u=h.count;for(let d=0;d<=u;d+=3){const f=d%u,g=h.points[f];d===0?n.moveTo(g.x,g.z):n.lineTo(g.x,g.z)}c.closed&&n.closePath(),n.strokeStyle="rgba(6,10,18,0.95)",n.lineWidth=(c.width+3)/r*.95,n.stroke(),n.strokeStyle=c.surface==="gravel"?"#b49d78":"#e2d3b3",n.lineWidth=c.width/r*.62,n.stroke()}if(k){const c=k.ev,h=k.ed;n.beginPath();const u=h.aiPath.pts;for(let d=0;d<u.length;d+=2)d===0?n.moveTo(u[d].x,u[d].z):n.lineTo(u[d].x,u[d].z);h.aiPath.closed&&n.closePath(),n.strokeStyle=c.accent,n.lineWidth=5/r,n.globalAlpha=.85,n.stroke(),n.globalAlpha=1}for(const c of mn){const h=Tt.eventStartInfo[c.id],u=h.x-o.x,d=h.z-o.z,f=Math.hypot(u,d);if(f>a){const m=a*.86/f,p=o.x+u*m,M=o.z+d*m;n.beginPath(),n.arc(p,M,9/r,0,Vt),n.fillStyle=c.accent+"88",n.fill();continue}if(k&&k.ev.id===c.id)continue;const g=13/r;n.beginPath(),n.arc(h.x,h.z,g,0,Vt),n.fillStyle=c.accent,n.fill(),n.strokeStyle="rgba(8,12,22,0.9)",n.lineWidth=2.5/r,n.stroke(),n.fillStyle="#0a1020",n.font=`800 ${13/r}px Manrope, sans-serif`,n.textAlign="center",n.textBaseline="middle";const v=c.type==="hillclimb"?"▲":c.type==="speed"?"»":c.type==="drift"?"◇":c.type==="circuit"?"○":"➤";n.fillText(v,h.x,h.z+1/r)}if(k&&k.rivals)for(const c of k.rivals){const h=ar(k.ed.aiPath,Math.max(0,c.dist),c.lateral);Math.hypot(h.x-o.x,h.z-o.z)>a||(n.beginPath(),n.arc(h.x,h.z,11/r,0,Vt),n.fillStyle="#"+c.color.toString(16).padStart(6,"0"),n.fill(),n.strokeStyle="rgba(255,255,255,0.7)",n.lineWidth=2/r,n.stroke())}if(yi&&yi.visible)for(const c of yi.items)Math.hypot(c.x-o.x,c.z-o.z)>a||(n.beginPath(),n.arc(c.x,c.z,8/r,0,Vt),n.fillStyle="#"+c.color.toString(16).padStart(6,"0"),n.fill(),n.strokeStyle="rgba(255,255,255,0.65)",n.lineWidth=1.6/r,n.stroke());n.restore(),n.save(),n.translate(t,i),n.rotate(Math.PI-o.yaw),n.beginPath(),n.moveTo(0,-14),n.lineTo(9,10),n.lineTo(0,5),n.lineTo(-9,10),n.closePath(),n.fillStyle="#4ad9ff",n.fill(),n.strokeStyle="#ffffff",n.lineWidth=2,n.stroke(),n.restore(),n.beginPath(),n.arc(t,i,s-3,0,Vt),n.strokeStyle="rgba(255,255,255,0.12)",n.lineWidth=2,n.stroke()}const $e={open:!1,selected:mn[0].id,pins:[],transform:null,dpr:1,w:0,h:0,pausedGame:!1,returnToResults:!1},b_=z.mapCanvas.getContext("2d");function E_(){z.eventList.innerHTML=mn.map(n=>{const e=n.type==="circuit"?`${n.laps} laps · ${n.carClass}`:n.type==="drift"?`${n.duration}s · ${n.carClass}`:n.type==="hillclimb"?`${n.carClass} · ${n.targets?"Gold "+Mr(n.targets.gold):""}`:n.type==="speed"?`${n.carClass} · Gold ${n.targets.gold} km/h`:`${n.carClass} · Sprint`;return`<button class="ev-card" data-id="${n.id}" style="--accent:${n.accent}">
      <span class="ev-ico">${Jl[n.icon]||""}</span>
      <span class="ev-body"><span class="ev-tag">${n.tag}</span><b>${n.name}</b><small>${e}</small></span>
      <span class="ev-arrow"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </button>`}).join("")}function Xu(){for(const n of z.eventList.children)n.classList.toggle("selected",n.dataset.id===$e.selected)}function T_(n){if(!n.targets)return"";const e=t=>n.type==="speed"?`${t} km/h`:n.type==="hillclimb"?Mr(t):`${bo(t)} pts`;return["gold","silver","bronze"].map(t=>`<div class="ed-target ${t}"><i></i><span>${t.toUpperCase()}</span><b>${e(n.targets[t])}</b></div>`).join("")}function qu(){const n=mn.find(s=>s.id===$e.selected)||mn[0],e=le.eventData[n.id],t=((n.type==="circuit"?e.sliceLen*n.laps:e.sliceLen)/1e3).toFixed(1);z.eventDetail.style.setProperty("--accent",n.accent),z.eventDetail.innerHTML=`
    <div class="ed-top">
      <span class="ed-icon">${Jl[n.icon]||""}</span>
      <div><div class="ed-tag">${n.tag}</div><h3>${n.name}</h3></div>
    </div>
    <p class="ed-desc">${n.desc}</p>
    <div class="ed-meta">
      <div><small>CLASS</small><b>${n.carClass}</b></div>
      <div><small>ROUTE</small><b>${t} km</b></div>
      <div><small>REWARD</small><b>${oi(n.reward)} CR</b></div>
    </div>
    ${n.targets?`<div class="ed-targets-head">MEDAL TARGETS</div><div class="ed-targets">${T_(n)}</div>`:`<div class="ed-targets-head">GRID</div><div class="ed-grid-note">${n.rivals} rivals · ${n.type==="circuit"?n.laps+" laps":"point to point"} · finish on the podium for the full reward</div>`}
    <div class="ed-route-name"><i></i>${e.route.name}</div>
    <button class="btn-primary ed-enter" id="ed-enter"><span>Enter Event</span><svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12h12m-5-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  `;const i=document.getElementById("ed-enter");i&&i.addEventListener("click",()=>{ei(),lt.click(),Yu(n.id)})}function wl(n){$e.selected=n,Xu(),qu(),Io()}function Ni(){$e.open||(tc(_r()),$e.open=!0,le.mode==="results"?($e.returnToResults=!0,ot(z.resultsOverlay,!1)):$e.returnToResults=!1,$e.pausedGame=!1,(le.mode==="event"||le.mode==="free")&&(le.paused||($e.pausedGame=!0,le.paused=!0)),le.mode==="free"&&le.nearestEvent&&($e.selected=le.nearestEvent.ev.id),ot(z.mapOverlay,!0),Xu(),qu(),requestAnimationFrame(()=>{$u(),Io()}))}function xi(n=!0,e=!1){$e.open&&($e.open=!1,ot(z.mapOverlay,!1),$e.pausedGame&&($e.pausedGame=!1,(le.mode==="event"||le.mode==="free")&&!document.querySelector("#pause-overlay:not(.hidden)")&&(le.paused=!1)),n&&$e.returnToResults&&le.mode==="results"&&ot(z.resultsOverlay,!0),$e.returnToResults=!1,e||lt.click())}function Yu(n){$e.returnToResults=!1,xi(!1,!0),ot(z.resultsOverlay,!1),le.mode==="menu"&&wo(),(le.mode==="results"||k&&k.phase==="finished")&&To(),le.paused&&(le.paused=!1,ot(z.pauseOverlay,!1)),yr(n)}function $u(){const e=z.mapWrap.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,2);$e.dpr=t,$e.w=Math.max(200,e.width),$e.h=Math.max(200,e.height),z.mapCanvas.width=Math.round($e.w*t),z.mapCanvas.height=Math.round($e.h*t),z.mapCanvas.style.width=$e.w+"px",z.mapCanvas.style.height=$e.h+"px"}const Nn={minX:-600,maxX:700,minZ:-900,maxZ:380},Lh={"lavender-circuit":[-84,36],"village-sprint":[66,48],"vineyard-rush":[14,66],"mont-ventoux":[74,-32],"lavender-drift":[-76,-14],"vallee-speed":[84,6]};function w_(){const n=$e.w,e=$e.h,t=34,i=Nn.maxX-Nn.minX,s=Nn.maxZ-Nn.minZ,r=(n-t*2)/i,o=(e-t*2)/s,a=Math.min(r,o),l=(n-i*a)/2-Nn.minX*a,c=(e-s*a)/2-Nn.minZ*a;return{sc:a,ox:l,oy:c}}function Io(){if(!$e.open||!$e.w)return;const n=b_,e=$e.dpr,t=$e.w,i=$e.h;n.setTransform(e,0,0,e,0,0),n.clearRect(0,0,t,i);const{sc:s,ox:r,oy:o}=w_();$e.transform={sc:s,ox:r,oy:o};const a=f=>r+f*s,l=f=>o+f*s,c=n.createLinearGradient(0,0,t,i);c.addColorStop(0,"#0a1324"),c.addColorStop(.55,"#0e1c31"),c.addColorStop(1,"#0a1426"),n.fillStyle=c,n.fillRect(0,0,t,i),n.strokeStyle="rgba(120,160,220,0.055)",n.lineWidth=1;for(let f=-600;f<=800;f+=200)n.beginPath(),n.moveTo(a(f),l(Nn.minZ)),n.lineTo(a(f),l(Nn.maxZ)),n.stroke();for(let f=-800;f<=600;f+=200)n.beginPath(),n.moveTo(a(Nn.minX),l(f)),n.lineTo(a(Nn.maxX),l(f)),n.stroke();const h=(f,g,v,m)=>{const p=n.createRadialGradient(a(f),l(g),0,a(f),l(g),v*s);p.addColorStop(0,m),p.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=p,n.beginPath(),n.arc(a(f),l(g),v*s,0,Vt),n.fill()};h(-15,28,330,"rgba(70,120,100,0.18)"),h(-350,62,260,"rgba(140,100,230,0.2)"),h(306,48,240,"rgba(120,160,60,0.16)"),h(30,-760,330,"rgba(120,130,150,0.2)"),h(-312,-352,160,"rgba(200,160,90,0.16)"),n.strokeStyle="rgba(160,180,210,0.12)",n.lineWidth=1.2;for(let f=0;f<4;f++)n.beginPath(),n.ellipse(a(30),l(-760),(110+f*70)*s,(80+f*48)*s,-.12,0,Vt),n.stroke();n.beginPath(),n.arc(a(Ge.lake.x),l(Ge.lake.z),Ge.lake.radius*s,0,Vt),n.fillStyle="rgba(50,130,180,0.5)",n.fill(),n.strokeStyle="rgba(130,210,255,0.55)",n.lineWidth=1.5,n.stroke();for(const f of Hn){n.save(),n.translate(a(f.x),l(f.z)),n.rotate(-f.rot),n.fillStyle=f.type==="lavender"?"rgba(150,110,235,0.34)":f.type==="vineyard"?"rgba(130,175,75,0.3)":"rgba(240,200,70,0.3)",n.strokeStyle=f.type==="lavender"?"rgba(180,140,255,0.65)":f.type==="vineyard"?"rgba(160,210,100,0.6)":"rgba(255,220,100,0.65)",n.lineWidth=1.2;const g=f.w*s,v=f.d*s;n.beginPath(),n.roundRect(-g/2,-v/2,g,v,6),n.fill(),n.stroke(),n.fillStyle="rgba(255,255,255,0.55)",n.font="700 10px Manrope, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(f.type==="lavender"?"LAVENDER":f.type==="vineyard"?"VINEYARD":"SUNFLOWERS",0,0),n.restore()}{const f=Ge.village;n.beginPath(),n.arc(a(f.x),l(f.z),f.radius*s,0,Vt),n.fillStyle="rgba(240,190,130,0.12)",n.fill(),n.setLineDash([4,4]),n.strokeStyle="rgba(240,200,150,0.4)",n.lineWidth=1.2,n.stroke(),n.setLineDash([])}n.lineJoin="round",n.lineCap="round";for(const f of Lo){const g=Tt.routes[f.id];n.beginPath();for(let v=0;v<g.count;v++){const m=g.points[v];v===0?n.moveTo(a(m.x),l(m.z)):n.lineTo(a(m.x),l(m.z))}f.closed&&n.closePath(),n.strokeStyle="rgba(5,9,17,0.95)",n.lineWidth=Math.max(8,f.width*s*1.3),n.stroke(),n.strokeStyle=f.surface==="gravel"?"#c2a982":"#eddcc0",n.lineWidth=Math.max(4.5,f.width*s*.78),n.stroke()}const u=mn.find(f=>f.id===$e.selected);if(u){const f=le.eventData[u.id],g=f.aiPath.pts;n.beginPath();for(let v=0;v<g.length;v++)v===0?n.moveTo(a(g[v].x),l(g[v].z)):n.lineTo(a(g[v].x),l(g[v].z));f.aiPath.closed&&n.closePath(),n.strokeStyle=u.accent,n.lineWidth=3.2,n.globalAlpha=.92,n.setLineDash([10,7]),n.shadowColor=u.accent,n.shadowBlur=10,n.stroke(),n.setLineDash([]),n.shadowBlur=0,n.globalAlpha=1}n.textAlign="center",n.textBaseline="middle";const d=(f,g,v,m="rgba(255,255,255,0.42)",p=10.5,M=800,y=0)=>{n.font=`${M} ${p}px Manrope, sans-serif`,n.lineWidth=3,n.strokeStyle="rgba(6,11,20,0.75)",n.strokeText(f,a(g),l(v)+y),n.fillStyle=m,n.fillText(f,a(g),l(v)+y)};for(const f of Lu){const g={"Festival de la Lumière":[0,26],"Plateau de Lavande":[-20,0],"Clos des Lumières":[24,-4],"Lumière-sur-Vallée":[30,6],"Château d’Aurore":[-6,-20],"Lac des Reflets":[4,22],"Mont Ventoux":[0,-28]}[f.name]||[0,0];d(f.name.toUpperCase(),f.x+g[0]/s,f.z+g[1]/s,"rgba(255,255,255,0.34)",9.5,800,0)}$e.pins=[];for(const f of mn){const g=Tt.eventStartInfo[f.id],v=a(g.x),m=l(g.z);$e.pins.push({id:f.id,x:v,y:m});const p=$e.selected===f.id,M=Lh[f.id]||[0,32],y=Ne(v+M[0],72,t-72),x=Ne(m+M[1],20,i-20);n.beginPath(),n.moveTo(v,m),n.lineTo(y,x),n.strokeStyle=p?f.accent:"rgba(255,255,255,0.22)",n.lineWidth=p?1.6:1,n.stroke(),p&&(n.beginPath(),n.arc(v,m,22,0,Vt),n.strokeStyle=f.accent,n.lineWidth=2,n.globalAlpha=.75,n.stroke(),n.globalAlpha=1),n.beginPath(),n.arc(v,m,p?15:12,0,Vt),n.fillStyle=f.accent,p&&(n.shadowColor=f.accent,n.shadowBlur=18),n.fill(),n.shadowBlur=0,n.strokeStyle="#0a1020",n.lineWidth=2.5,n.stroke(),n.fillStyle="#0a1020",n.font="800 12.5px Manrope, sans-serif",n.textAlign="center",n.textBaseline="middle";const T=f.type==="hillclimb"?"▲":f.type==="speed"?"»":f.type==="drift"?"◇":f.type==="circuit"?"○":"➤";n.fillText(T,v,m+1)}for(const f of mn){const g=Tt.eventStartInfo[f.id],v=a(g.x),m=l(g.z),p=$e.selected===f.id,M=Lh[f.id]||[0,32],y=Ne(v+M[0],72,t-72),x=Ne(m+M[1],20,i-20);n.font=`800 ${p?10.5:9.5}px Manrope, sans-serif`;const T=n.measureText(f.name.toUpperCase()).width+14;n.fillStyle=p?"rgba(8,14,28,0.95)":"rgba(8,14,28,0.82)",n.beginPath(),n.roundRect(y-T/2,x-9.5,T,19,6),n.fill(),n.strokeStyle=p?f.accent:"rgba(255,255,255,0.16)",n.lineWidth=p?1.4:1,n.stroke(),n.fillStyle=p?"#fff":"rgba(255,255,255,0.84)",n.fillText(f.name.toUpperCase(),y,x+.5)}{const f=Ke.physics,g=a(f.x),v=l(f.z);n.save(),n.translate(g,v),n.rotate(Math.PI-f.yaw),n.beginPath(),n.moveTo(0,-12),n.lineTo(8,8),n.lineTo(0,4),n.lineTo(-8,8),n.closePath(),n.fillStyle="#ffffff",n.shadowColor="#4ad9ff",n.shadowBlur=14,n.fill(),n.shadowBlur=0,n.strokeStyle="#0a1020",n.lineWidth=2,n.stroke(),n.restore()}}function A_(n){const e=z.mapCanvas.getBoundingClientRect(),t=n.clientX-e.left,i=n.clientY-e.top;let s=null;for(const r of $e.pins){const o=Math.hypot(r.x-t,r.y-i);o<26&&(!s||o<s.d)&&(s={id:r.id,d:o})}s&&(wl(s.id),lt.click())}function R_(){if(le.paused||le.mode==="menu"||le.mode==="results"||$e.open)return;tc(_r()),le.paused=!0;const n=le.mode==="event"&&k&&k.phase!=="finished";z.restartBtn.disabled=!n,z.restartBtn.style.display=n?"":"none",z.quitBtn.style.display=n?"":"none",ot(z.pauseOverlay,!0),lt.beep(440,.08,.06,"triangle")}function Zu(){le.paused&&(le.paused=!1,ot(z.pauseOverlay,!1))}function Ku(){le.paused?Zu():R_()}function C_(){if(!k)return;const n=k.ev.id;le.paused=!1,ot(z.pauseOverlay,!1),yr(n)}function P_(){le.paused=!1,ot(z.pauseOverlay,!1),Gu()}function L_(n,e){tn=e;const t=()=>{ei(),window.removeEventListener("pointerdown",t),window.removeEventListener("keydown",t)};window.addEventListener("pointerdown",t),window.addEventListener("keydown",t),window.addEventListener("keydown",s=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&s.preventDefault(),!s.repeat){if(un.keys.add(s.code),s.code==="KeyV"){Dh();return}if(s.code==="KeyM"){$e.open?xi():le.paused||Ni();return}if(s.code==="Escape"){if($e.open){xi();return}if(le.mode==="menu")return;if(le.mode==="results"){To();return}Ku();return}if(!(le.paused||$e.open)){if(le.mode==="menu"){(s.code==="Enter"||s.code==="NumpadEnter")&&wo();return}if(s.code==="KeyC"){We.mode=(We.mode+1)%Ml.length,We.snap=!0,ai(`Camera · ${Ml[We.mode].name}`,"","#4ad9ff",1200),lt.click();return}if(s.code==="KeyR"){i_();return}if(s.code==="KeyE"){Ph();return}}}}),window.addEventListener("keyup",s=>un.keys.delete(s.code)),window.addEventListener("blur",()=>{un.keys.clear(),_r()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(un.keys.clear(),_r())});const i=(s,r)=>{if(!s)return;const o=l=>{l.preventDefault(),un.touch[r]=!0,s.classList.add("pressed"),ei();try{s.setPointerCapture(l.pointerId)}catch{}},a=l=>{un.touch[r]=!1,s.classList.remove("pressed")};s.addEventListener("pointerdown",o),s.addEventListener("pointerup",a),s.addEventListener("pointercancel",a),s.addEventListener("lostpointercapture",a),s.addEventListener("contextmenu",l=>l.preventDefault())};i(z.touchLeft,"left"),i(z.touchRight,"right"),i(z.touchThrottle,"throttle"),i(z.touchBrake,"brake"),i(z.touchHandbrake,"handbrake");for(const s of[z.mapOverlay,z.pauseOverlay,z.resultsOverlay])for(const r of["pointerdown","pointerup","click"])s.addEventListener(r,o=>{performance.now()<mo&&(o.stopPropagation(),o.preventDefault())},!0);zu&&z.promptKey&&(z.promptKey.textContent="GO"),z.prompt.addEventListener("click",Ph),z.startBtn.addEventListener("click",()=>{wo()}),z.menuMapBtn.addEventListener("click",()=>{ei(),lt.click(),Ni()}),z.mapBtn.addEventListener("click",()=>{$e.open?xi():Ni()}),z.audioBtn.addEventListener("click",Dh),z.mapClose.addEventListener("click",()=>xi()),z.mapOverlay.addEventListener("pointerdown",s=>{s.target===z.mapOverlay&&xi()}),z.mapCanvas.addEventListener("click",A_),z.eventList.addEventListener("click",s=>{const r=s.target.closest(".ev-card");r&&(ei(),lt.click(),wl(r.dataset.id))}),z.eventList.addEventListener("dblclick",s=>{const r=s.target.closest(".ev-card");r&&Yu(r.dataset.id)}),z.nextEvent.addEventListener("click",()=>{le.mode!=="free"||le.paused||(Ni(),le.nearestEvent&&wl(le.nearestEvent.ev.id),lt.click())}),z.resumeBtn.addEventListener("click",Zu),z.restartBtn.addEventListener("click",C_),z.pauseMapBtn.addEventListener("click",()=>{ot(z.pauseOverlay,!1),le.paused=!1,Ni()}),z.quitBtn.addEventListener("click",P_),z.resultContinue.addEventListener("click",()=>{To(),lt.click()}),z.resultRetry.addEventListener("click",()=>{p_()}),z.resultMap.addEventListener("click",()=>{lt.click(),Ni()}),window.addEventListener("resize",nr),window.addEventListener("orientationchange",()=>{nr(),setTimeout(nr,120),setTimeout(nr,450)}),window.visualViewport&&window.visualViewport.addEventListener("resize",nr)}function _r(){let n=!1;for(const e of Object.keys(un.touch))un.touch[e]&&(n=!0),un.touch[e]=!1;for(const e of[z.touchLeft,z.touchRight,z.touchThrottle,z.touchBrake,z.touchHandbrake])e&&e.classList.remove("pressed");return n}let mo=0;function tc(n){if(!n)return;mo=performance.now()+450;const e=()=>{mo=Math.max(mo,performance.now()+220),window.removeEventListener("pointerup",e,!0),window.removeEventListener("pointercancel",e,!0),window.removeEventListener("touchend",e,!0)};window.addEventListener("pointerup",e,!0),window.addEventListener("pointercancel",e,!0),window.addEventListener("touchend",e,!0)}function Dh(){ei(),lt.setMuted(!lt.muted),z.audioBtn.classList.toggle("muted",lt.muted),z.audioBtn.setAttribute("aria-pressed",String(lt.muted)),lt.muted||lt.click()}let oo=0;function D_(){if(!tn)return;const n=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);tn.aspect=n/e,tn.updateProjectionMatrix(),Jn&&Jn.setSize(n,e),fn&&fn.setSize(n,e),$e.open&&($u(),Io())}function nr(){tn&&(oo&&cancelAnimationFrame(oo),oo=requestAnimationFrame(()=>{oo=0,D_()}))}let Al=performance.now(),Ea=0;const Rn={frames:0,time:0,low:!1,lower:!1};function Ju(n){const e=le.time;if(le.time+=n,Tt.update(n,e,tn,r_.set(Ke.physics.x,nt(Ke.physics.x,Ke.physics.z)+.8,Ke.physics.z)),Qt.update(le.paused?0:n,tn),lt.setRain(Qt.rain,le.mode!=="menu"&&le.mode!=="loading"),Ke.lightBoost=Qt.headlights,yi){const i=le.mode==="free";yi.setVisible(i),i&&!le.paused&&yi.update(n,e,Ke.physics,Qt.headlights)}let t=0;for(const i of mn){const s=Tt.eventMarkers[i.id];if(!s)continue;const r=k&&k.ev.id===i.id,o=.5+.5*Math.sin(e*2.2+t*1.3);s.beam.material.opacity=r?.1:.45+o*.25,s.ring.material.opacity=r?.25:.55+o*.35,s.ring.scale.setScalar(1+o*.06),s.ring.rotation.z=e*.25+t,s.label.position.y=7.6+Math.sin(e*1.4+t)*.15,s.label.material.opacity=r?.15:.96,t++}if(le.paused){I_();return}if(le.mode==="menu"){Hu(n),Ke.sync(n,!0),gs(n);return}if(le.mode==="free"){const i=Ah(n);m_(n,i),tr(n,!0),Uh(n,i),gs(n);return}if(le.mode==="event"&&k){if(k.phase==="countdown"){c_(n);const i=Ke.physics;i.throttle=At(i.throttle,gi.throttle,10,n),i.rpm=At(i.rpm,950+gi.throttle*3200,6,n),tr(n,!1),gs(n);return}if(k.phase==="racing"){k.raceTime+=n,k.goT>0&&(k.goT-=n,k.goT<=0&&Us());const i=Ah(n);k.topSpeed=Math.max(k.topSpeed,Ke.physics.speed*3.6),h_(),U_(n),Rh(n),Uh(n,i),gs(n),tr(n,!0),k.ev.type==="drift"?k.raceTime>=k.ev.duration&&Ch():k.playerDist>=k.ed.totalLen-.5&&Ch();return}if(k.phase==="finished"){k.goT>0&&(k.goT-=n,k.goT<=0&&Us()),Ih(n),Rh(n),gs(n),tr(n,!1),k.finishDelay-=n,k.finishDelay<=0&&!k.resultsShown&&f_();return}}if(le.mode==="results"){Ih(n),gs(n),tr(n,!1);return}}function I_(n){tn&&(tn.position.copy(We.pos),tn.lookAt(We.look))}const Ta={throttle:0,brake:0,steer:0,handbrake:0};function Ih(n){Ta.brake=Ne(Ke.physics.vLong/14,0,.55),Ta.steer=0;const e=Math.max(1,Math.ceil(n/(1/120))),t=n/e;for(let i=0;i<e;i++)ku(t,Ta);Ke.sync(n)}function U_(n){if(!k||k.ev.type!=="drift"||k.phase!=="racing")return;const e=Ke.physics;e.drifting&&e.speed>6.5?(k.driftStreak+=n,k.driftGrace=1.1,k.driftCombo=Math.min(4,1+Math.floor(k.driftStreak/2.4)*.5),k.driftScore+=n*200*(.55+e.driftIntensity*1.3)*k.driftCombo):k.driftGrace>0&&(k.driftGrace-=n,k.driftGrace<=0&&(k.driftStreak=0,k.driftCombo=1))}let ao=0;function Uh(n,e){const t=Ke.physics,i=e&&!e.onRoad?Ne(t.speed/14,0,1):0,s=t.tireSmoke,r=Ne(s*1.1+i*.55,0,1.2);if(r<.12){ao=0;return}ao+=n;const o=s>.3?.028:.06,a=Math.sin(t.yaw),l=Math.cos(t.yaw),c=Math.cos(t.yaw),h=-Math.sin(t.yaw),u=nt(t.x,t.z);for(;ao>o;){ao-=o;const d=Math.random()<.5?-1:1,f=t.x-a*1.45+c*d*.86,g=t.z-l*1.45+h*d*.86,v=s>.3?15722973:e&&e.type==="lavender"?12166112:13151614;n_(f,u+.22,g,t.vx-a*4+(Math.random()-.5)*2,t.vz-l*4+(Math.random()-.5)*2,v,Math.min(1,r))}}function N_(){if(!lt.ready)return;const n=Ke.physics,e=!le.paused&&!$e.open&&(le.mode==="free"||le.mode==="event"&&k&&k.phase!=="countdown"),t=n.surface&&n.surface.onRoad===!1?Ne(n.speed/16,0,1):0;lt.update({rpm:n.rpm,throttle:n.throttle,speed:n.speed,screech:n.screech||0,offroad:t,active:e,gear:n.gear})}function ju(n){if(requestAnimationFrame(ju),!le.ready)return;let e=(n-Al)/1e3;Al=n,e>0||(e=1/60);let t=Math.min(e,.05);if(Ju(t),le.mode!=="menu"&&le.mode!=="loading"&&(Vu(t),ba+=t,ba>=.09&&(ba=0,Wu())),N_(),$e.open&&(Ea+=t,Ea>.45)){Ea=0;const i=Ke.physics;(!$e.lastPx||Math.hypot(i.x-$e.lastPx,i.z-$e.lastPz)>1.5)&&($e.lastPx=i.x,$e.lastPz=i.z,Io())}if(bs&&le.mode!=="menu"&&(Rn.frames++,Rn.time+=e,Rn.frames>=8)){const i=Rn.frames/Math.max(.001,Rn.time);Rn.frames=0,Rn.time=0,i<24&&!Rn.low?(Rn.low=!0,Jn.setPixelRatio(.68),Jn.setSize(window.innerWidth,window.innerHeight),Jn.shadowMap.enabled=!1,Tt.sun&&(Tt.sun.castShadow=!1)):i<10&&!Rn.lower&&(Rn.lower=!0,Jn.setPixelRatio(.5),Jn.setSize(window.innerWidth,window.innerHeight))}fn&&!bs&&tn&&sn?fn.render():tn&&sn&&Jn.render(sn,tn)}let bs=!1,Jn=null;function F_(n,e,t){Jn=n,tn=t,Al=performance.now(),ec(),z.region.textContent=Iu(Ke.physics.x,Ke.physics.z),requestAnimationFrame(ju),bs?n.render(e,t):fn.render()}Qx();
