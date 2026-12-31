(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const El="180",ju=0,ic=1,Qu=2,Ph=1,Lh=2,Kn=3,yi=0,tn=1,je=2,ti=0,Ms=1,Gi=2,sc=3,rc=4,tf=5,Fi=100,ef=101,nf=102,sf=103,rf=104,af=200,of=201,lf=202,cf=203,So=204,bo=205,hf=206,uf=207,ff=208,df=209,pf=210,mf=211,gf=212,vf=213,xf=214,Eo=0,To=1,wo=2,Es=3,Ao=4,Ro=5,Co=6,Po=7,Dh=0,_f=1,Mf=2,_i=0,Ih=1,Uh=2,Nh=3,Tl=4,Fh=5,zh=6,Oh=7,Bh=300,Ts=301,ws=302,Lo=303,Do=304,Sa=306,As=1e3,ki=1001,Io=1002,dn=1003,yf=1004,Sr=1005,zn=1006,La=1007,Hi=1008,Gn=1009,kh=1010,Hh=1011,lr=1012,wl=1013,Wi=1014,On=1015,ei=1016,Al=1017,Rl=1018,cr=1020,Gh=35902,Vh=35899,Wh=1021,Xh=1022,Cn=1023,hr=1026,ur=1027,Cl=1028,Pl=1029,qh=1030,Ll=1031,Dl=1033,ra=33776,aa=33777,oa=33778,la=33779,Uo=35840,No=35841,Fo=35842,zo=35843,Oo=36196,Bo=37492,ko=37496,Ho=37808,Go=37809,Vo=37810,Wo=37811,Xo=37812,qo=37813,Yo=37814,$o=37815,Zo=37816,Ko=37817,Jo=37818,jo=37819,Qo=37820,tl=37821,el=36492,nl=36494,il=36495,sl=36283,rl=36284,al=36285,ol=36286,Sf=3200,bf=3201,Yh=0,Ef=1,gi="",sn="srgb",Rs="srgb-linear",ua="linear",ve="srgb",Ji=7680,ac=519,Tf=512,wf=513,Af=514,$h=515,Rf=516,Cf=517,Pf=518,Lf=519,ll=35044,Df=35048,oc="300 es",Bn=2e3,fa=2001;class Fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Da=Math.PI/180,cl=180/Math.PI;function ni(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function If(n,t){return(n%t+t)%t}function Ia(n,t,e){return(1-e)*n+e*t}function Fn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class si{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),A=Math.atan2(T,p*M);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}const x=o*M;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ua=new U,lc=new si;class re{constructor(t,e,i,s,r,a,o,l,c){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],M=s[1],y=s[4],x=s[7],T=s[2],A=s[5],P=s[8];return r[0]=a*v+o*M+l*T,r[3]=a*m+o*y+l*A,r[6]=a*p+o*x+l*P,r[1]=c*v+h*M+u*T,r[4]=c*m+h*y+u*A,r[7]=c*p+h*x+u*P,r[2]=d*v+f*M+g*T,r[5]=d*m+f*y+g*A,r[8]=d*p+f*x+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Na.makeScale(t,e)),this}rotate(t){return this.premultiply(Na.makeRotation(-t)),this}translate(t,e){return this.premultiply(Na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Na=new re;function Zh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uf(){const n=da("canvas");return n.style.display="block",n}const cc={};function fr(n){n in cc||(cc[n]=!0,console.warn(n))}function Nf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const hc=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uc=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ff(){const n={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rs]:{primaries:t,whitePoint:i,transfer:ua,toXYZ:hc,fromXYZ:uc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:hc,fromXYZ:uc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}const fe=Ff();function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ji;class zf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ji===void 0&&(ji=da("canvas")),ji.width=t.width,ji.height=t.height;const s=ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ji}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=da("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ii(e[i]/255)*255):e[i]=ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Of=0;class Il{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fa(s[a].image)):r.push(Fa(s[a]))}else r=Fa(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Fa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bf=0;const za=new U;class $e extends Fs{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,i=ki,s=ki,r=zn,a=Hi,o=Cn,l=Gn,c=$e.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=ni(),this.name="",this.source=new Il(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(za).x}get height(){return this.source.getSize(za).y}get depth(){return this.source.getSize(za).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Bh;$e.DEFAULT_ANISOTROPY=1;class Ie{constructor(t=0,e=0,i=0,s=1){Ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,T=(p+1)/2,A=(h+d)/4,P=(u+v)/4,C=(g+m)/4;return y>x&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=P/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=C/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=P/r,s=C/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kf extends Fs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new $e(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Il(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends kf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Kh extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hf extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $i{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),br.copy(i.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Er.subVectors(this.max,Hs),Qi.subVectors(t.a,Hs),ts.subVectors(t.b,Hs),es.subVectors(t.c,Hs),li.subVectors(ts,Qi),ci.subVectors(es,ts),Ei.subVectors(Qi,es);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ei.z,Ei.y,li.z,0,-li.x,ci.z,0,-ci.x,Ei.z,0,-Ei.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ei.y,Ei.x,0];return!Oa(e,Qi,ts,es,Er)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,Qi,ts,es,Er))?!1:(Tr.crossVectors(li,ci),e=[Tr.x,Tr.y,Tr.z],Oa(e,Qi,ts,es,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Xn=[new U,new U,new U,new U,new U,new U,new U,new U],bn=new U,br=new $i,Qi=new U,ts=new U,es=new U,li=new U,ci=new U,Ei=new U,Hs=new U,Er=new U,Tr=new U,Ti=new U;function Oa(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ti.fromArray(n,r);const o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=i.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Gf=new $i,Gs=new U,Ba=new U;class zs{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Gf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);const e=Gs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Gs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(Ba)),this.expandByPoint(Gs.copy(t.center).sub(Ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const qn=new U,ka=new U,wr=new U,hi=new U,Ha=new U,Ar=new U,Ga=new U;class Jh{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ka.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(ka);const r=t.distanceTo(e)*.5,a=-this.direction.dot(wr),o=hi.dot(this.direction),l=-hi.dot(wr),c=hi.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ka).addScaledVector(wr,d),f}intersectSphere(t,e){qn.subVectors(t.center,this.origin);const i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,i,s,r){Ha.subVectors(e,t),Ar.subVectors(i,t),Ga.crossVectors(Ha,Ar);let a=this.direction.dot(Ga),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,t);const l=o*this.direction.dot(Ar.crossVectors(hi,Ar));if(l<0)return null;const c=o*this.direction.dot(Ha.cross(hi));if(c<0||l+c>a)return null;const h=-o*hi.dot(Ga);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,v,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,v,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vf,t,Wf)}lookAt(t,e,i){const s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ui.crossVectors(i,cn),ui.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ui.crossVectors(i,cn)),ui.normalize(),Rr.crossVectors(cn,ui),s[0]=ui.x,s[4]=Rr.x,s[8]=cn.x,s[1]=ui.y,s[5]=Rr.y,s[9]=cn.y,s[2]=ui.z,s[6]=Rr.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],y=i[7],x=i[11],T=i[15],A=s[0],P=s[4],C=s[8],_=s[12],S=s[1],w=s[5],I=s[9],N=s[13],z=s[2],V=s[6],W=s[10],J=s[14],D=s[3],nt=s[7],tt=s[11],pt=s[15];return r[0]=a*A+o*S+l*z+c*D,r[4]=a*P+o*w+l*V+c*nt,r[8]=a*C+o*I+l*W+c*tt,r[12]=a*_+o*N+l*J+c*pt,r[1]=h*A+u*S+d*z+f*D,r[5]=h*P+u*w+d*V+f*nt,r[9]=h*C+u*I+d*W+f*tt,r[13]=h*_+u*N+d*J+f*pt,r[2]=g*A+v*S+m*z+p*D,r[6]=g*P+v*w+m*V+p*nt,r[10]=g*C+v*I+m*W+p*tt,r[14]=g*_+v*N+m*J+p*pt,r[3]=M*A+y*S+x*z+T*D,r[7]=M*P+y*w+x*V+T*nt,r[11]=M*C+y*I+x*W+T*tt,r[15]=M*_+y*N+x*J+T*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+v*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,x=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,T=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,A=e*M+i*y+s*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return t[0]=M*P,t[1]=(v*d*r-u*m*r-v*s*f+i*m*f+u*s*p-i*d*p)*P,t[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*p+i*l*p)*P,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*P,t[4]=y*P,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*P,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*P,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*P,t[8]=x*P,t[9]=(g*u*r-h*v*r-g*i*f+e*v*f+h*i*p-e*u*p)*P,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*p+e*o*p)*P,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*P,t[12]=T*P,t[13]=(h*v*s-g*u*s+g*i*d-e*v*d-h*i*m+e*u*m)*P,t[14]=(g*o*s-a*v*s-g*i*l+e*v*l+a*i*m-e*o*m)*P,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*P,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,M=l*c,y=l*h,x=l*u,T=i.x,A=i.y,P=i.z;return s[0]=(1-(v+p))*T,s[1]=(f+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(d+p))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+y)*P,s[9]=(m-M)*P,s[10]=(1-(d+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=ns.set(s[0],s[1],s[2]).length();const a=ns.set(s[4],s[5],s[6]).length(),o=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);const c=1/r,h=1/a,u=1/o;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Bn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Bn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===fa)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Bn,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Bn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===fa)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ns=new U,En=new pe,Vf=new U(0,0,0),Wf=new U(1,1,1),ui=new U,Rr=new U,cn=new U,fc=new pe,dc=new si;class an{constructor(t=0,e=0,i=0,s=an.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dc.setFromEuler(this),this.setFromQuaternion(dc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class jh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Xf=0;const pc=new U,is=new si,Yn=new pe,Cr=new U,Vs=new U,qf=new U,Yf=new si,mc=new U(1,0,0),gc=new U(0,1,0),vc=new U(0,0,1),xc={type:"added"},$f={type:"removed"},ss={type:"childadded",child:null},Va={type:"childremoved",child:null};class Oe extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new U,e=new an,i=new si,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new re}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(mc,t)}rotateY(t){return this.rotateOnAxis(gc,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,e){return pc.copy(t).applyQuaternion(this.quaternion),this.position.add(pc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mc,t)}translateY(t){return this.translateOnAxis(gc,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Cr.copy(t):Cr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Vs,Cr,this.up):Yn.lookAt(Cr,Vs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Yn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xc),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($f),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xc),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Oe.DEFAULT_UP=new U(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new U,$n=new U,Wa=new U,Zn=new U,rs=new U,as=new U,_c=new U,Xa=new U,qa=new U,Ya=new U,$a=new Ie,Za=new Ie,Ka=new Ie;class Sn{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Tn.subVectors(t,e),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Tn.subVectors(s,e),$n.subVectors(i,e),Wa.subVectors(t,e);const a=Tn.dot(Tn),o=Tn.dot($n),l=Tn.dot(Wa),c=$n.dot($n),h=$n.dot(Wa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return $a.setScalar(0),Za.setScalar(0),Ka.setScalar(0),$a.fromBufferAttribute(t,e),Za.fromBufferAttribute(t,i),Ka.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($a,r.x),a.addScaledVector(Za,r.y),a.addScaledVector(Ka,r.z),a}static isFrontFacing(t,e,i,s){return Tn.subVectors(i,e),$n.subVectors(t,e),Tn.cross($n).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Tn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Sn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;rs.subVectors(s,i),as.subVectors(r,i),Xa.subVectors(t,i);const l=rs.dot(Xa),c=as.dot(Xa);if(l<=0&&c<=0)return e.copy(i);qa.subVectors(t,s);const h=rs.dot(qa),u=as.dot(qa);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(rs,a);Ya.subVectors(t,r);const f=rs.dot(Ya),g=as.dot(Ya);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(as,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return _c.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(_c,o);const p=1/(m+v+d);return a=v*p,o=d*p,e.copy(i).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function Ja(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=If(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ja(a,r,t+1/3),this.g=Ja(a,r,t),this.b=Ja(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const i=Qh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return fe.workingToColorSpace(Xe.copy(this),t),Math.round(ce(Xe.r*255,0,255))*65536+Math.round(ce(Xe.g*255,0,255))*256+Math.round(ce(Xe.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Xe.copy(this),e);const i=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=sn){fe.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,i=Xe.g,s=Xe.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Pr);const i=Ia(fi.h,Pr.h,e),s=Ia(fi.s,Pr.s,e),r=Ia(fi.l,Pr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new xt;xt.NAMES=Qh;let Zf=0;class Zi extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Ms,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=bo,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==So&&(i.blendSrc=this.blendSrc),this.blendDst!==bo&&(i.blendDst=this.blendDst),this.blendEquation!==Fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class kn extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new U,Lr=new lt;let Kf=0;class Ue{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ll,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Fn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ll&&(t.usage=this.usage),t}}class tu extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class eu extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class _e extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Jf=0;const xn=new pe,ja=new Oe,os=new U,hn=new $i,Ws=new $i,He=new U;class Fe extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zh(t)?eu:tu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(hn.min,Ws.min),hn.expandByPoint(He),He.addVectors(hn.max,Ws.max),hn.expandByPoint(He)):(hn.expandByPoint(Ws.min),hn.expandByPoint(Ws.max))}hn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)He.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(t,c),He.add(os)),s=Math.max(s,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new U,l[C]=new U;const c=new U,h=new U,u=new U,d=new lt,f=new lt,g=new lt,v=new U,m=new U;function p(C,_,S){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,_),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(w),o[C].add(v),o[_].add(v),o[S].add(v),l[C].add(m),l[_].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,_=M.length;C<_;++C){const S=M[C],w=S.start,I=S.count;for(let N=w,z=w+I;N<z;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new U,x=new U,T=new U,A=new U;function P(C){T.fromBufferAttribute(s,C),A.copy(T);const _=o[C];y.copy(_),y.sub(T.multiplyScalar(T.dot(_))).normalize(),x.crossVectors(A,_);const w=x.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,w)}for(let C=0,_=M.length;C<_;++C){const S=M[C],w=S.start,I=S.count;for(let N=w,z=w+I;N<z;N+=3)P(t.getX(N+0)),P(t.getX(N+1)),P(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ue(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mc=new pe,wi=new Jh,Dr=new zs,yc=new U,Ir=new U,Ur=new U,Nr=new U,Qa=new U,Fr=new U,Sc=new U,zr=new U;class Ht extends Oe{constructor(t=new Fe,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Qa.fromBufferAttribute(u,t),a?Fr.addScaledVector(Qa,h):Fr.addScaledVector(Qa.sub(e),h))}e.add(Fr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(r),wi.copy(t.ray).recast(t.near),!(Dr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Dr,yc)===null||wi.origin.distanceToSquared(yc)>(t.far-t.near)**2))&&(Mc.copy(r).invert(),wi.copy(t.ray).applyMatrix4(Mc),!(i.boundingBox!==null&&wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,T=y;x<T;x+=3){const A=o.getX(x),P=o.getX(x+1),C=o.getX(x+2);s=Or(this,p,t,i,c,h,u,A,P,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=Or(this,a,t,i,c,h,u,M,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,T=y;x<T;x+=3){const A=x,P=x+1,C=x+2;s=Or(this,p,t,i,c,h,u,A,P,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,y=m+1,x=m+2;s=Or(this,a,t,i,c,h,u,M,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function jf(n,t,e,i,s,r,a,o){let l;if(t.side===tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===yi,o),l===null)return null;zr.copy(o),zr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(zr);return c<e.near||c>e.far?null:{distance:c,point:zr.clone(),object:n}}function Or(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ir),n.getVertexPosition(l,Ur),n.getVertexPosition(c,Nr);const h=jf(n,t,e,i,Ir,Ur,Nr,Sc);if(h){const u=new U;Sn.getBarycoord(Sc,Ir,Ur,Nr,u),s&&(h.uv=Sn.getInterpolatedAttribute(s,o,l,c,u,new lt)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,o,l,c,u,new lt)),a&&(h.normal=Sn.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new U,materialIndex:0};Sn.getNormal(Ir,Ur,Nr,d.normal),h.face=d,h.barycoord=u}return h}class oi extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function g(v,m,p,M,y,x,T,A,P,C,_){const S=x/P,w=T/C,I=x/2,N=T/2,z=A/2,V=P+1,W=C+1;let J=0,D=0;const nt=new U;for(let tt=0;tt<W;tt++){const pt=tt*w-N;for(let Pt=0;Pt<V;Pt++){const Ot=Pt*S-I;nt[v]=Ot*M,nt[m]=pt*y,nt[p]=z,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[p]=A>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Pt/P),u.push(1-tt/C),J+=1}}for(let tt=0;tt<C;tt++)for(let pt=0;pt<P;pt++){const Pt=d+pt+V*tt,Ot=d+pt+V*(tt+1),Xt=d+(pt+1)+V*(tt+1),qt=d+(pt+1)+V*tt;l.push(Pt,Ot,qt),l.push(Ot,Xt,qt),D+=6}o.addGroup(f,D,_),f+=D,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Cs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Je(n){const t={};for(let e=0;e<n.length;e++){const i=Cs(n[e]);for(const s in i)t[s]=i[s]}return t}function Qf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function nu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const dr={clone:Cs,merge:Je};var td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ye extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=td,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Qf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class iu extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new U,bc=new lt,Ec=new lt;class Mn extends iu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cl*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,bc,Ec),e.subVectors(Ec,bc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Da*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ls=-90,cs=1;class nd extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(ls,cs,t,e);s.layers=this.layers,this.add(s);const r=new Mn(ls,cs,t,e);r.layers=this.layers,this.add(r);const a=new Mn(ls,cs,t,e);a.layers=this.layers,this.add(a);const o=new Mn(ls,cs,t,e);o.layers=this.layers,this.add(o);const l=new Mn(ls,cs,t,e);l.layers=this.layers,this.add(l);const c=new Mn(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class su extends $e{constructor(t=[],e=Ts,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class id extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new su(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:ti});r.uniforms.tEquirect.value=e;const a=new Ht(s,r),o=e.minFilter;return e.minFilter===Hi&&(e.minFilter=zn),new nd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class fn extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sd={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ul{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new Ul(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ru extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ll,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ke=new U;class pa{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Fn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new pa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ba extends Zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let hs;const Xs=new U,us=new U,fs=new U,ds=new lt,qs=new lt,au=new pe,Br=new U,Ys=new U,kr=new U,Tc=new lt,eo=new lt,wc=new lt;class Nl extends Oe{constructor(t=new ba){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new Fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rd(e,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new pa(i,3,0,!1)),hs.setAttribute("uv",new pa(i,2,3,!1))}this.geometry=hs,this.material=t,this.center=new lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),au.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-fs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Hr(Br.set(-.5,-.5,0),fs,a,us,s,r),Hr(Ys.set(.5,-.5,0),fs,a,us,s,r),Hr(kr.set(.5,.5,0),fs,a,us,s,r),Tc.set(0,0),eo.set(1,0),wc.set(1,1);let o=t.ray.intersectTriangle(Br,Ys,kr,!1,Xs);if(o===null&&(Hr(Ys.set(-.5,.5,0),fs,a,us,s,r),eo.set(0,1),o=t.ray.intersectTriangle(Br,kr,Ys,!1,Xs),o===null))return;const l=t.ray.origin.distanceTo(Xs);l<t.near||l>t.far||e.push({distance:l,point:Xs.clone(),uv:Sn.getInterpolation(Xs,Br,Ys,kr,Tc,eo,wc,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Hr(n,t,e,i,s,r){ds.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(qs.x=r*ds.x-s*ds.y,qs.y=s*ds.x+r*ds.y):qs.copy(ds),n.copy(t),n.x+=qs.x,n.y+=qs.y,n.applyMatrix4(au)}class ad extends $e{constructor(t=null,e=1,i=1,s,r,a,o,l,c=dn,h=dn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ac extends Ue{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ps=new pe,Rc=new pe,Gr=[],Cc=new $i,od=new pe,$s=new Ht,Zs=new zs;class ou extends Ht{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ac(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,od)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ps),Cc.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(Cc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ps),Zs.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(i),t.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),Rc.multiplyMatrices(i,ps),$s.matrixWorld=Rc,$s.raycast(t,Gr);for(let a=0,o=Gr.length;a<o;a++){const l=Gr[a];l.instanceId=r,l.object=this,e.push(l)}Gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ad(new Float32Array(s*this.count),s,this.count,Cl,On));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const no=new U,ld=new U,cd=new re;class Di{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=no.subVectors(i,e).cross(ld.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(no),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||cd.getNormalMatrix(t),s=this.coplanarPoint(no).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new zs,hd=new lt(.5,.5),Vr=new U;class Fl{constructor(t=new Di,e=new Di,i=new Di,s=new Di,r=new Di,a=new Di){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bn,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,p-g,T-M).normalize(),s[1].setComponents(c+a,f+h,p+g,T+M).normalize(),s[2].setComponents(c+o,f+u,p+v,T+y).normalize(),s[3].setComponents(c-o,f-u,p-v,T-y).normalize(),i)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,T-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,T-x).normalize(),e===Bn)s[5].setComponents(c+l,f+d,p+m,T+x).normalize();else if(e===fa)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);const e=hd.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Vr.x=s.normal.x>0?t.max.x:t.min.x,Vr.y=s.normal.y>0?t.max.y:t.min.y,Vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zl extends Zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ma=new U,ga=new U,Pc=new pe,Ks=new Jh,Wr=new zs,io=new U,Lc=new U;class ud extends Oe{constructor(t=new Fe,e=new zl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ma.fromBufferAttribute(e,s-1),ga.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ma.distanceTo(ga);t.setAttribute("lineDistance",new _e(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere),Wr.applyMatrix4(s),Wr.radius+=r,t.ray.intersectsSphere(Wr)===!1)return;Pc.copy(s).invert(),Ks.copy(t.ray).applyMatrix4(Pc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),M=h.getX(v+1),y=Xr(this,t,Ks,l,p,M,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Xr(this,t,Ks,l,v,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){const p=Xr(this,t,Ks,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Xr(this,t,Ks,l,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xr(n,t,e,i,s,r,a){const o=n.geometry.attributes.position;if(ma.fromBufferAttribute(o,s),ga.fromBufferAttribute(o,r),e.distanceSqToSegment(ma,ga,io,Lc)>i)return;io.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(io);if(!(c<t.near||c>t.far))return{distance:c,point:Lc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Dc=new U,Ic=new U;class lu extends ud{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Dc.fromBufferAttribute(e,s),Ic.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Dc.distanceTo(Ic);t.setAttribute("lineDistance",new _e(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fd extends $e{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cu extends $e{constructor(t,e,i=Wi,s,r,a,o=dn,l=dn,c,h=hr,u=1){if(h!==hr&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Il(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hu extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ps extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new U,h=new lt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ps(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Se extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=i/2;let p=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(f,2));function M(){const x=new U,T=new U;let A=0;const P=(e-t)/i;for(let C=0;C<=r;C++){const _=[],S=C/r,w=S*(e-t)+t;for(let I=0;I<=s;I++){const N=I/s,z=N*l+o,V=Math.sin(z),W=Math.cos(z);T.x=w*V,T.y=-S*i+m,T.z=w*W,u.push(T.x,T.y,T.z),x.set(V,P,W).normalize(),d.push(x.x,x.y,x.z),f.push(N,1-S),_.push(g++)}v.push(_)}for(let C=0;C<s;C++)for(let _=0;_<r;_++){const S=v[_][C],w=v[_+1][C],I=v[_+1][C+1],N=v[_][C+1];(t>0||_!==0)&&(h.push(S,w,N),A+=3),(e>0||_!==r-1)&&(h.push(w,I,N),A+=3)}c.addGroup(p,A,0),p+=A}function y(x){const T=g,A=new lt,P=new U;let C=0;const _=x===!0?t:e,S=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const w=g;for(let I=0;I<=s;I++){const z=I/s*l+o,V=Math.cos(z),W=Math.sin(z);P.x=_*W,P.y=m*S,P.z=_*V,u.push(P.x,P.y,P.z),d.push(0,S,0),A.x=V*.5+.5,A.y=W*.5*S+.5,f.push(A.x,A.y),g++}for(let I=0;I<s;I++){const N=T+I,z=w+I;x===!0?h.push(z,z+1,N):h.push(z+1,z,N),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dn extends Se{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Dn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ol extends Fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new U,x=new U,T=new U;for(let A=0;A<e.length;A+=3)f(e[A+0],y),f(e[A+1],x),f(e[A+2],T),l(y,x,T,M)}function l(M,y,x,T){const A=T+1,P=[];for(let C=0;C<=A;C++){P[C]=[];const _=M.clone().lerp(x,C/A),S=y.clone().lerp(x,C/A),w=A-C;for(let I=0;I<=w;I++)I===0&&C===A?P[C][I]=_:P[C][I]=_.clone().lerp(S,I/w)}for(let C=0;C<A;C++)for(let _=0;_<2*(A-C)-1;_++){const S=Math.floor(_/2);_%2===0?(d(P[C][S+1]),d(P[C+1][S]),d(P[C][S])):(d(P[C][S+1]),d(P[C+1][S+1]),d(P[C+1][S]))}}function c(M){const y=new U;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const M=new U;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const x=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;a.push(x,1-T)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const y=a[M+0],x=a[M+2],T=a[M+4],A=Math.max(y,x,T),P=Math.min(y,x,T);A>.9&&P<.1&&(y<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){const x=M*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const M=new U,y=new U,x=new U,T=new U,A=new lt,P=new lt,C=new lt;for(let _=0,S=0;_<r.length;_+=9,S+=6){M.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),x.set(r[_+6],r[_+7],r[_+8]),A.set(a[S+0],a[S+1]),P.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),T.copy(M).add(y).add(x).divideScalar(3);const w=m(T);v(A,S+0,M,w),v(P,S+2,y,w),v(C,S+4,x,w)}}function v(M,y,x,T){T<0&&M.x===1&&(a[y]=M.x-1),x.x===0&&x.z===0&&(a[y]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.vertices,t.indices,t.radius,t.details)}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new lt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new U,s=[],r=[],a=[],o=new U,l=new pe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bl extends Vn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new lt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dd extends Bl{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function kl(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const qr=new U,so=new kl,ro=new kl,ao=new kl;class uu extends Vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(qr.subVectors(s[0],s[1]).add(s[0]),c=qr);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(qr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),so.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),ro.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),ao.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(so.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ro.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ao.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(so.calc(l),ro.calc(l),ao.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uc(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function pd(n,t){const e=1-n;return e*e*t}function md(n,t){return 2*(1-n)*n*t}function gd(n,t){return n*n*t}function sr(n,t,e,i){return pd(n,t)+md(n,e)+gd(n,i)}function vd(n,t){const e=1-n;return e*e*e*t}function xd(n,t){const e=1-n;return 3*e*e*n*t}function _d(n,t){return 3*(1-n)*n*n*t}function Md(n,t){return n*n*n*t}function rr(n,t,e,i,s){return vd(n,t)+xd(n,e)+_d(n,i)+Md(n,s)}class fu extends Vn{constructor(t=new lt,e=new lt,i=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new lt){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(rr(t,s.x,r.x,a.x,o.x),rr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yd extends Vn{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(rr(t,s.x,r.x,a.x,o.x),rr(t,s.y,r.y,a.y,o.y),rr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class du extends Vn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sd extends Vn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pu extends Vn{constructor(t=new lt,e=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new lt){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(sr(t,s.x,r.x,a.x),sr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bd extends Vn{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(sr(t,s.x,r.x,a.x),sr(t,s.y,r.y,a.y),sr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mu extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Uc(o,l.x,c.x,h.x,u.x),Uc(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var hl=Object.freeze({__proto__:null,ArcCurve:dd,CatmullRomCurve3:uu,CubicBezierCurve:fu,CubicBezierCurve3:yd,EllipseCurve:Bl,LineCurve:du,LineCurve3:Sd,QuadraticBezierCurve:pu,QuadraticBezierCurve3:bd,SplineCurve:mu});class Ed extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new hl[s.type]().fromJSON(s))}return this}}class Nc extends Ed{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new du(this.currentPoint.clone(),new lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new pu(this.currentPoint.clone(),new lt(t,e),new lt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new fu(this.currentPoint.clone(),new lt(t,e),new lt(i,s),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new mu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){const c=new Bl(t,e,i,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Hl extends Nc{constructor(t){super(t),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Nc().fromJSON(s))}return this}}function Td(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=gu(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Pd(n,t,r,e)),n.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return pr(r,a,e,o,l,c,0),a}function gu(n,t,e,i,s){let r;if(s===Hd(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Fc(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Fc(a/i|0,n[a],n[a+1],r);return r&&Ls(r,r.next)&&(gr(r),r=r.next),r}function Xi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ls(e,e.next)||Le(e.prev,e,e.next)===0)){if(gr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function pr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Nd(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Ad(n,i,s,r):wd(n)){t.push(l.i,n.i,c.i),gr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Rd(Xi(n),t),pr(n,t,e,i,s,r,2)):a===2&&Cd(n,t,e,i,s,r):pr(Xi(n),t,e,i,s,r,1);break}}}function wd(n){const t=n.prev,e=n,i=n.next;if(Le(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&nr(s,o,r,l,a,c,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ad(n,t,e,i){const s=n.prev,r=n,a=n.next;if(Le(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),p=ul(f,g,t,e,i),M=ul(v,m,t,e,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&nr(o,h,l,u,c,d,y.x,y.y)&&Le(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&nr(o,h,l,u,c,d,x.x,x.y)&&Le(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&nr(o,h,l,u,c,d,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&nr(o,h,l,u,c,d,x.x,x.y)&&Le(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Rd(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Ls(i,s)&&xu(i,e,e.next,s)&&mr(i,s)&&mr(s,i)&&(t.push(i.i,e.i,s.i),gr(e),gr(e.next),e=n=s),e=e.next}while(e!==n);return Xi(e)}function Cd(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Od(a,o)){let l=_u(a,o);a=Xi(a,a.next),l=Xi(l,l.next),pr(a,t,e,i,s,r,0),pr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Pd(n,t,e,i){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=gu(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(zd(c))}s.sort(Ld);for(let r=0;r<s.length;r++)e=Dd(s[r],e);return e}function Ld(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Dd(n,t){const e=Id(n,t);if(!e)return t;const i=_u(e,n);return Xi(i,i.next),Xi(e,e.next)}function Id(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,a;if(Ls(n,e))return e;do{if(Ls(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&vu(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);mr(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Ud(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Ud(n,t){return Le(n.prev,n,t.prev)<0&&Le(t.next,n,n.next)<0}function Nd(n,t,e,i){let s=n;do s.z===0&&(s.z=ul(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Fd(s)}function Fd(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function ul(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function zd(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function vu(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function nr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&vu(n,t,e,i,s,r,a,o)}function Od(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Bd(n,t)&&(mr(n,t)&&mr(t,n)&&kd(n,t)&&(Le(n.prev,n,t.prev)||Le(n,t.prev,t))||Ls(n,t)&&Le(n.prev,n,n.next)>0&&Le(t.prev,t,t.next)>0)}function Le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ls(n,t){return n.x===t.x&&n.y===t.y}function xu(n,t,e,i){const s=$r(Le(n,t,e)),r=$r(Le(n,t,i)),a=$r(Le(e,i,n)),o=$r(Le(e,i,t));return!!(s!==r&&a!==o||s===0&&Yr(n,e,t)||r===0&&Yr(n,i,t)||a===0&&Yr(e,n,i)||o===0&&Yr(e,t,i))}function Yr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function $r(n){return n>0?1:n<0?-1:0}function Bd(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&xu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function mr(n,t){return Le(n.prev,n,n.next)<0?Le(n,t,n.next)>=0&&Le(n,n.prev,t)>=0:Le(n,t,n.prev)<0||Le(n,n.next,t)<0}function kd(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function _u(n,t){const e=fl(n.i,n.x,n.y),i=fl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Fc(n,t,e,i){const s=fl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function gr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hd(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Gd{static triangulate(t,e,i=2){return Td(t,e,i)}}class xs{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return xs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];zc(t),Oc(i,t);let a=t.length;e.forEach(zc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Oc(i,e[l]);const o=Gd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function zc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Oc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ea extends Fe{constructor(t=new Hl([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Vd;let y,x=!1,T,A,P,C;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,T=p.computeFrenetFrames(h,!1),A=new U,P=new U,C=new U),d||(m=0,f=0,g=0,v=0);const _=o.extractPoints(c);let S=_.shape;const w=_.holes;if(!xs.isClockWise(S)){S=S.reverse();for(let Q=0,st=w.length;Q<st;Q++){const $=w[Q];xs.isClockWise($)&&(w[Q]=$.reverse())}}function N(Q){const $=10000000000000001e-36;let et=Q[0];for(let ft=1;ft<=Q.length;ft++){const ot=ft%Q.length,mt=Q[ot],Qt=mt.x-et.x,Kt=mt.y-et.y,R=Qt*Qt+Kt*Kt,b=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(et.x),Math.abs(et.y)),G=$*b*b;if(R<=G){Q.splice(ot,1),ft--;continue}et=mt}}N(S),w.forEach(N);const z=w.length,V=S;for(let Q=0;Q<z;Q++){const st=w[Q];S=S.concat(st)}function W(Q,st,$){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(st,$)}const J=S.length;function D(Q,st,$){let et,ft,ot;const mt=Q.x-st.x,Qt=Q.y-st.y,Kt=$.x-Q.x,R=$.y-Q.y,b=mt*mt+Qt*Qt,G=mt*R-Qt*Kt;if(Math.abs(G)>Number.EPSILON){const Y=Math.sqrt(b),at=Math.sqrt(Kt*Kt+R*R),Z=st.x-Qt/Y,wt=st.y+mt/Y,gt=$.x-R/at,Ft=$.y+Kt/at,Dt=((gt-Z)*R-(Ft-wt)*Kt)/(mt*R-Qt*Kt);et=Z+mt*Dt-Q.x,ft=wt+Qt*Dt-Q.y;const ct=et*et+ft*ft;if(ct<=2)return new lt(et,ft);ot=Math.sqrt(ct/2)}else{let Y=!1;mt>Number.EPSILON?Kt>Number.EPSILON&&(Y=!0):mt<-Number.EPSILON?Kt<-Number.EPSILON&&(Y=!0):Math.sign(Qt)===Math.sign(R)&&(Y=!0),Y?(et=-Qt,ft=mt,ot=Math.sqrt(b)):(et=mt,ft=Qt,ot=Math.sqrt(b/2))}return new lt(et/ot,ft/ot)}const nt=[];for(let Q=0,st=V.length,$=st-1,et=Q+1;Q<st;Q++,$++,et++)$===st&&($=0),et===st&&(et=0),nt[Q]=D(V[Q],V[$],V[et]);const tt=[];let pt,Pt=nt.concat();for(let Q=0,st=z;Q<st;Q++){const $=w[Q];pt=[];for(let et=0,ft=$.length,ot=ft-1,mt=et+1;et<ft;et++,ot++,mt++)ot===ft&&(ot=0),mt===ft&&(mt=0),pt[et]=D($[et],$[ot],$[mt]);tt.push(pt),Pt=Pt.concat(pt)}let Ot;if(m===0)Ot=xs.triangulateShape(V,w);else{const Q=[],st=[];for(let $=0;$<m;$++){const et=$/m,ft=f*Math.cos(et*Math.PI/2),ot=g*Math.sin(et*Math.PI/2)+v;for(let mt=0,Qt=V.length;mt<Qt;mt++){const Kt=W(V[mt],nt[mt],ot);Et(Kt.x,Kt.y,-ft),et===0&&Q.push(Kt)}for(let mt=0,Qt=z;mt<Qt;mt++){const Kt=w[mt];pt=tt[mt];const R=[];for(let b=0,G=Kt.length;b<G;b++){const Y=W(Kt[b],pt[b],ot);Et(Y.x,Y.y,-ft),et===0&&R.push(Y)}et===0&&st.push(R)}}Ot=xs.triangulateShape(Q,st)}const Xt=Ot.length,qt=g+v;for(let Q=0;Q<J;Q++){const st=d?W(S[Q],Pt[Q],qt):S[Q];x?(P.copy(T.normals[0]).multiplyScalar(st.x),A.copy(T.binormals[0]).multiplyScalar(st.y),C.copy(y[0]).add(P).add(A),Et(C.x,C.y,C.z)):Et(st.x,st.y,0)}for(let Q=1;Q<=h;Q++)for(let st=0;st<J;st++){const $=d?W(S[st],Pt[st],qt):S[st];x?(P.copy(T.normals[Q]).multiplyScalar($.x),A.copy(T.binormals[Q]).multiplyScalar($.y),C.copy(y[Q]).add(P).add(A),Et(C.x,C.y,C.z)):Et($.x,$.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){const st=Q/m,$=f*Math.cos(st*Math.PI/2),et=g*Math.sin(st*Math.PI/2)+v;for(let ft=0,ot=V.length;ft<ot;ft++){const mt=W(V[ft],nt[ft],et);Et(mt.x,mt.y,u+$)}for(let ft=0,ot=w.length;ft<ot;ft++){const mt=w[ft];pt=tt[ft];for(let Qt=0,Kt=mt.length;Qt<Kt;Qt++){const R=W(mt[Qt],pt[Qt],et);x?Et(R.x,R.y+y[h-1].y,y[h-1].x+$):Et(R.x,R.y,u+$)}}}K(),it();function K(){const Q=s.length/3;if(d){let st=0,$=J*st;for(let et=0;et<Xt;et++){const ft=Ot[et];yt(ft[2]+$,ft[1]+$,ft[0]+$)}st=h+m*2,$=J*st;for(let et=0;et<Xt;et++){const ft=Ot[et];yt(ft[0]+$,ft[1]+$,ft[2]+$)}}else{for(let st=0;st<Xt;st++){const $=Ot[st];yt($[2],$[1],$[0])}for(let st=0;st<Xt;st++){const $=Ot[st];yt($[0]+J*h,$[1]+J*h,$[2]+J*h)}}i.addGroup(Q,s.length/3-Q,0)}function it(){const Q=s.length/3;let st=0;_t(V,st),st+=V.length;for(let $=0,et=w.length;$<et;$++){const ft=w[$];_t(ft,st),st+=ft.length}i.addGroup(Q,s.length/3-Q,1)}function _t(Q,st){let $=Q.length;for(;--$>=0;){const et=$;let ft=$-1;ft<0&&(ft=Q.length-1);for(let ot=0,mt=h+m*2;ot<mt;ot++){const Qt=J*ot,Kt=J*(ot+1),R=st+et+Qt,b=st+ft+Qt,G=st+ft+Kt,Y=st+et+Kt;Yt(R,b,G,Y)}}}function Et(Q,st,$){l.push(Q),l.push(st),l.push($)}function yt(Q,st,$){j(Q),j(st),j($);const et=s.length/3,ft=M.generateTopUV(i,s,et-3,et-2,et-1);L(ft[0]),L(ft[1]),L(ft[2])}function Yt(Q,st,$,et){j(Q),j(st),j(et),j(st),j($),j(et);const ft=s.length/3,ot=M.generateSideWallUV(i,s,ft-6,ft-3,ft-2,ft-1);L(ot[0]),L(ot[1]),L(ot[3]),L(ot[1]),L(ot[2]),L(ot[3])}function j(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function L(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Wd(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hl[s.type]().fromJSON(s)),new Ea(i,t.options)}}const Vd={generateTopUV:function(n,t,e,i,s){const r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new lt(r,a),new lt(o,l),new lt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new lt(a,1-l),new lt(c,1-u),new lt(d,1-g),new lt(v,1-p)]:[new lt(o,1-l),new lt(h,1-u),new lt(f,1-g),new lt(m,1-p)]}};function Wd(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class zi extends Ol{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zi(t.radius,t.detail)}}class Ge extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*d-a;for(let y=0;y<c;y++){const x=y*u-r;g.push(x,-M,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const y=M+c*p,x=M+c*(p+1),T=M+1+c*(p+1),A=M+1+c*p;f.push(y,x,A),f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ds extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new U,d=new U,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const M=[],y=p/i;let x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const A=T/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+x,1-y),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const y=h[p][M+1],x=h[p][M],T=h[p+1][M],A=h[p+1][M+1];(p!==0||a>0)&&f.push(y,x,A),(p!==i-1||l<Math.PI)&&f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class jn extends Fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Xd extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class me extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vs extends me{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class qd extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yd extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Mu extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $d extends Mu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const oo=new pe,Bc=new U,kc=new U;class Zd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fl,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Bc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bc),kc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kc),e.updateMatrixWorld(),oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Gl extends iu{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kd extends Zd{constructor(){super(new Gl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hc extends Mu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Kd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Jd extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class jd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Gc(n,t,e,i){const s=Qd(i);switch(e){case Wh:return n*t;case Cl:return n*t/s.components*s.byteLength;case Pl:return n*t/s.components*s.byteLength;case qh:return n*t*2/s.components*s.byteLength;case Ll:return n*t*2/s.components*s.byteLength;case Xh:return n*t*3/s.components*s.byteLength;case Cn:return n*t*4/s.components*s.byteLength;case Dl:return n*t*4/s.components*s.byteLength;case ra:case aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oa:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case No:case zo:return Math.max(n,16)*Math.max(t,8)/4;case Uo:case Fo:return Math.max(n,8)*Math.max(t,8)/2;case Oo:case Bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $o:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case jo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case al:case ol:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qd(n){switch(n){case Gn:case kh:return{byteLength:1,components:1};case lr:case Hh:case ei:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case Wi:case wl:case On:return{byteLength:4,components:1};case Gh:case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:El}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=El);function yu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function tp(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,np=`#ifdef USE_ALPHAHASH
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
#endif`,ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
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
#endif`,hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pp=`#ifdef USE_IRIDESCENCE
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
#endif`,mp=`#ifdef USE_BUMPMAP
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qp=`uniform bool receiveShadow;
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
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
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
#endif`,Qp=`struct PhysicalMaterial {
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
}`,t0=`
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h0=`#if defined( USE_POINTS_UV )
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
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,k0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,W0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,om=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,cm=`#define DISTANCE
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#define LAMBERT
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
}`,vm=`#define LAMBERT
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
}`,xm=`#define MATCAP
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
}`,_m=`#define MATCAP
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
}`,Mm=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,Sm=`#define PHONG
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
}`,bm=`#define PHONG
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
}`,Em=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
}`,wm=`#define TOON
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
}`,Am=`#define TOON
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
}`,Rm=`uniform float size;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 color;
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
}`,Dm=`uniform float rotation;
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
}`,Im=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:ep,alphahash_pars_fragment:np,alphamap_fragment:ip,alphamap_pars_fragment:sp,alphatest_fragment:rp,alphatest_pars_fragment:ap,aomap_fragment:op,aomap_pars_fragment:lp,batching_pars_vertex:cp,batching_vertex:hp,begin_vertex:up,beginnormal_vertex:fp,bsdfs:dp,iridescence_fragment:pp,bumpmap_pars_fragment:mp,clipping_planes_fragment:gp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:xp,clipping_planes_vertex:_p,color_fragment:Mp,color_pars_fragment:yp,color_pars_vertex:Sp,color_vertex:bp,common:Ep,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:wp,displacementmap_pars_vertex:Ap,displacementmap_vertex:Rp,emissivemap_fragment:Cp,emissivemap_pars_fragment:Pp,colorspace_fragment:Lp,colorspace_pars_fragment:Dp,envmap_fragment:Ip,envmap_common_pars_fragment:Up,envmap_pars_fragment:Np,envmap_pars_vertex:Fp,envmap_physical_pars_fragment:Yp,envmap_vertex:zp,fog_vertex:Op,fog_pars_vertex:Bp,fog_fragment:kp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:Xp,lights_pars_begin:qp,lights_toon_fragment:$p,lights_toon_pars_fragment:Zp,lights_phong_fragment:Kp,lights_phong_pars_fragment:Jp,lights_physical_fragment:jp,lights_physical_pars_fragment:Qp,lights_fragment_begin:t0,lights_fragment_maps:e0,lights_fragment_end:n0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:r0,logdepthbuf_vertex:a0,map_fragment:o0,map_pars_fragment:l0,map_particle_fragment:c0,map_particle_pars_fragment:h0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:f0,morphinstance_vertex:d0,morphcolor_vertex:p0,morphnormal_vertex:m0,morphtarget_pars_vertex:g0,morphtarget_vertex:v0,normal_fragment_begin:x0,normal_fragment_maps:_0,normal_pars_fragment:M0,normal_pars_vertex:y0,normal_vertex:S0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:T0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:A0,opaque_fragment:R0,packing:C0,premultiplied_alpha_fragment:P0,project_vertex:L0,dithering_fragment:D0,dithering_pars_fragment:I0,roughnessmap_fragment:U0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:z0,shadowmap_vertex:O0,shadowmask_pars_fragment:B0,skinbase_vertex:k0,skinning_pars_vertex:H0,skinning_vertex:G0,skinnormal_vertex:V0,specularmap_fragment:W0,specularmap_pars_fragment:X0,tonemapping_fragment:q0,tonemapping_pars_fragment:Y0,transmission_fragment:$0,transmission_pars_fragment:Z0,uv_pars_fragment:K0,uv_pars_vertex:J0,uv_vertex:j0,worldpos_vertex:Q0,background_vert:tm,background_frag:em,backgroundCube_vert:nm,backgroundCube_frag:im,cube_vert:sm,cube_frag:rm,depth_vert:am,depth_frag:om,distanceRGBA_vert:lm,distanceRGBA_frag:cm,equirect_vert:hm,equirect_frag:um,linedashed_vert:fm,linedashed_frag:dm,meshbasic_vert:pm,meshbasic_frag:mm,meshlambert_vert:gm,meshlambert_frag:vm,meshmatcap_vert:xm,meshmatcap_frag:_m,meshnormal_vert:Mm,meshnormal_frag:ym,meshphong_vert:Sm,meshphong_frag:bm,meshphysical_vert:Em,meshphysical_frag:Tm,meshtoon_vert:wm,meshtoon_frag:Am,points_vert:Rm,points_frag:Cm,shadow_vert:Pm,shadow_frag:Lm,sprite_vert:Dm,sprite_frag:Im},bt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Un={basic:{uniforms:Je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new xt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Je([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Je([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new xt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Je([bt.points,bt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Je([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Je([bt.common,bt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Je([bt.sprite,bt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:Je([bt.common,bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:Je([bt.lights,bt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Un.physical={uniforms:Je([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const Zr={r:0,b:0,g:0},Ri=new an,Um=new pe;function Nm(n,t,e,i,s,r,a){const o=new xt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const T=g(y);T===null?p(o,l):T&&T.isColor&&(p(T,1),x=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Sa)?(h===void 0&&(h=new Ht(new oi(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Cs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ri.copy(x.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Um.makeRotationFromEuler(Ri)),h.material.toneMapped=fe.getTransfer(T.colorSpace)!==ve,(u!==T||d!==T.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ht(new Ge(2,2),new Ye({name:"BackgroundMaterial",uniforms:Cs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=fe.getTransfer(T.colorSpace)!==ve,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Zr,nu(n)),i.buffers.color.setClear(Zr.r,Zr.g,Zr.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:m,dispose:M}}function Fm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(S,w,I,N,z){let V=!1;const W=u(N,I,w);r!==W&&(r=W,c(r.object)),V=f(S,N,I,z),V&&g(S,N,I,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(S,w,I,N),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,w,I){const N=I.wireframe===!0;let z=i[S.id];z===void 0&&(z={},i[S.id]=z);let V=z[w.id];V===void 0&&(V={},z[w.id]=V);let W=V[N];return W===void 0&&(W=d(l()),V[N]=W),W}function d(S){const w=[],I=[],N=[];for(let z=0;z<e;z++)w[z]=0,I[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,w,I,N){const z=r.attributes,V=w.attributes;let W=0;const J=I.getAttributes();for(const D in J)if(J[D].location>=0){const tt=z[D];let pt=V[D];if(pt===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor)),tt===void 0||tt.attribute!==pt||pt&&tt.data!==pt.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function g(S,w,I,N){const z={},V=w.attributes;let W=0;const J=I.getAttributes();for(const D in J)if(J[D].location>=0){let tt=V[D];tt===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor));const pt={};pt.attribute=tt,tt&&tt.data&&(pt.data=tt.data),z[D]=pt,W++}r.attributes=z,r.attributesNum=W,r.index=N}function v(){const S=r.newAttributes;for(let w=0,I=S.length;w<I;w++)S[w]=0}function m(S){p(S,0)}function p(S,w){const I=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;I[S]=1,N[S]===0&&(n.enableVertexAttribArray(S),N[S]=1),z[S]!==w&&(n.vertexAttribDivisor(S,w),z[S]=w)}function M(){const S=r.newAttributes,w=r.enabledAttributes;for(let I=0,N=w.length;I<N;I++)w[I]!==S[I]&&(n.disableVertexAttribArray(I),w[I]=0)}function y(S,w,I,N,z,V,W){W===!0?n.vertexAttribIPointer(S,w,I,z,V):n.vertexAttribPointer(S,w,I,N,z,V)}function x(S,w,I,N){v();const z=N.attributes,V=I.getAttributes(),W=w.defaultAttributeValues;for(const J in V){const D=V[J];if(D.location>=0){let nt=z[J];if(nt===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){const tt=nt.normalized,pt=nt.itemSize,Pt=t.get(nt);if(Pt===void 0)continue;const Ot=Pt.buffer,Xt=Pt.type,qt=Pt.bytesPerElement,K=Xt===n.INT||Xt===n.UNSIGNED_INT||nt.gpuType===wl;if(nt.isInterleavedBufferAttribute){const it=nt.data,_t=it.stride,Et=nt.offset;if(it.isInstancedInterleavedBuffer){for(let yt=0;yt<D.locationSize;yt++)p(D.location+yt,it.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let yt=0;yt<D.locationSize;yt++)m(D.location+yt);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let yt=0;yt<D.locationSize;yt++)y(D.location+yt,pt/D.locationSize,Xt,tt,_t*qt,(Et+pt/D.locationSize*yt)*qt,K)}else{if(nt.isInstancedBufferAttribute){for(let it=0;it<D.locationSize;it++)p(D.location+it,nt.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let it=0;it<D.locationSize;it++)m(D.location+it);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let it=0;it<D.locationSize;it++)y(D.location+it,pt/D.locationSize,Xt,tt,pt*qt,pt/D.locationSize*it*qt,K)}}else if(W!==void 0){const tt=W[J];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(D.location,tt);break;case 3:n.vertexAttrib3fv(D.location,tt);break;case 4:n.vertexAttrib4fv(D.location,tt);break;default:n.vertexAttrib1fv(D.location,tt)}}}}M()}function T(){C();for(const S in i){const w=i[S];for(const I in w){const N=w[I];for(const z in N)h(N[z].object),delete N[z];delete w[I]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const w=i[S.id];for(const I in w){const N=w[I];for(const z in N)h(N[z].object),delete N[z];delete w[I]}delete i[S.id]}function P(S){for(const w in i){const I=i[w];if(I[S.id]===void 0)continue;const N=I[S.id];for(const z in N)h(N[z].object),delete N[z];delete I[S.id]}}function C(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function zm(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Om(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Cn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const C=P===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Gn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==On&&!C)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function Bm(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Di,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:i,y=M*4;let x=p.clippingState||null;l.value=x,x=h(g,d,y,f);for(let T=0;T!==y;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function km(n){let t=new WeakMap;function e(a,o){return o===Lo?a.mapping=Ts:o===Do&&(a.mapping=ws),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Lo||o===Do)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new id(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const _s=4,Vc=[.125,.215,.35,.446,.526,.582],Oi=20,lo=new Gl,Wc=new xt;let co=null,ho=0,uo=0,fo=!1;const Ii=(1+Math.sqrt(5))/2,ms=1/Ii,Xc=[new U(-Ii,ms,0),new U(Ii,ms,0),new U(-ms,0,Ii),new U(ms,0,Ii),new U(0,Ii,-ms),new U(0,Ii,ms),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Hm=new U;class dl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=Hm}=r;co=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(co,ho,uo),this._renderer.xr.enabled=fo,t.scissorTest=!1,Kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ts||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),co=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:ei,format:Cn,colorSpace:Rs,depthBuffer:!1},s=qc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gm(r)),this._blurMaterial=Vm(r,t,e)}return s}_compileMaterial(t){const e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,lo)}_sceneToCubeUV(t,e,i,s,r){const l=new Mn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Wc),u.toneMapping=_i,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new kn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Ht(new oi,v);let p=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,p=!0):(v.color.copy(Wc),p=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const T=this._cubeSize;Kr(s,x*T,y>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ts||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$c()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Kr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,lo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Xc[(s-r-1)%Xc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ht(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Oi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Oi;m>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);const p=[];let M=0;for(let P=0;P<Oi;++P){const C=P/v,_=Math.exp(-C*C/2);p.push(_),P===0?M+=_:P<m&&(M+=2*_)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const x=this._sizeLods[s],T=3*x*(s>y-_s?s-y+_s:0),A=4*(this._cubeSize-x);Kr(e,T,A,3*x,2*x),l.setRenderTarget(e),l.render(u,lo)}}function Gm(n){const t=[],e=[],i=[];let s=n;const r=n-_s+1+Vc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-_s?l=Vc[a-n+_s-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){const P=A%3*2/3-1,C=A>2?0:-1,_=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];M.set(_,v*g*A),y.set(d,m*g*A);const S=[A,A,A,A,A,A];x.set(S,p*g*A)}const T=new Fe;T.setAttribute("position",new Ue(M,v)),T.setAttribute("uv",new Ue(y,m)),T.setAttribute("faceIndex",new Ue(x,p)),t.push(T),s>_s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function qc(n,t,e){const i=new Ln(n,t,e);return i.texture.mapping=Sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Vm(n,t,e){const i=new Float32Array(Oi),s=new U(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Yc(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function $c(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Vl(){return`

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
	`}function Wm(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Lo||l===Do,h=l===Ts||l===ws;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new dl(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new dl(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Xm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function qm(n,t,e,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let y=0,x=M.length;y<x;y+=3){const T=M[y+0],A=M[y+1],P=M[y+2];d.push(T,A,A,P,P,T)}}else if(g!==void 0){const M=g.array;v=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const T=y+0,A=y+1,P=y+2;d.push(T,A,A,P,P,T)}}else return;const m=new(Zh(d)?eu:tu)(d,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ym(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $m(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Zm(n,t,e){const i=new WeakMap,s=new Ie;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let S=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let T=o.attributes.position.count*x,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const P=new Float32Array(T*A*4*u),C=new Kh(P,T,A,u);C.type=On,C.needsUpdate=!0;const _=x*4;for(let w=0;w<u;w++){const I=p[w],N=M[w],z=y[w],V=T*A*4*w;for(let W=0;W<I.count;W++){const J=W*_;g===!0&&(s.fromBufferAttribute(I,W),P[V+J+0]=s.x,P[V+J+1]=s.y,P[V+J+2]=s.z,P[V+J+3]=0),v===!0&&(s.fromBufferAttribute(N,W),P[V+J+4]=s.x,P[V+J+5]=s.y,P[V+J+6]=s.z,P[V+J+7]=0),m===!0&&(s.fromBufferAttribute(z,W),P[V+J+8]=s.x,P[V+J+9]=s.y,P[V+J+10]=s.z,P[V+J+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new lt(T,A)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Km(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Su=new $e,Zc=new cu(1,1),bu=new Kh,Eu=new Hf,Tu=new su,Kc=[],Jc=[],jc=new Float32Array(16),Qc=new Float32Array(9),th=new Float32Array(4);function Os(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Kc[s];if(r===void 0&&(r=new Float32Array(s),Kc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ta(n,t){let e=Jc[t];e===void 0&&(e=new Int32Array(t),Jc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Jm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function jm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function Qm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function tg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function eg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;th.set(i),n.uniformMatrix2fv(this.addr,!1,th),ke(e,i)}}function ng(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Qc.set(i),n.uniformMatrix3fv(this.addr,!1,Qc),ke(e,i)}}function ig(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;jc.set(i),n.uniformMatrix4fv(this.addr,!1,jc),ke(e,i)}}function sg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function ag(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function og(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function lg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function fg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zc.compareFunction=$h,r=Zc):r=Su,e.setTexture2D(t||r,s)}function dg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Eu,s)}function pg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Tu,s)}function mg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||bu,s)}function gg(n){switch(n){case 5126:return Jm;case 35664:return jm;case 35665:return Qm;case 35666:return tg;case 35674:return eg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return rg;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function vg(n,t){n.uniform1fv(this.addr,t)}function xg(n,t){const e=Os(t,this.size,2);n.uniform2fv(this.addr,e)}function _g(n,t){const e=Os(t,this.size,3);n.uniform3fv(this.addr,e)}function Mg(n,t){const e=Os(t,this.size,4);n.uniform4fv(this.addr,e)}function yg(n,t){const e=Os(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Sg(n,t){const e=Os(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function bg(n,t){const e=Os(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Eg(n,t){n.uniform1iv(this.addr,t)}function Tg(n,t){n.uniform2iv(this.addr,t)}function wg(n,t){n.uniform3iv(this.addr,t)}function Ag(n,t){n.uniform4iv(this.addr,t)}function Rg(n,t){n.uniform1uiv(this.addr,t)}function Cg(n,t){n.uniform2uiv(this.addr,t)}function Pg(n,t){n.uniform3uiv(this.addr,t)}function Lg(n,t){n.uniform4uiv(this.addr,t)}function Dg(n,t,e){const i=this.cache,s=t.length,r=Ta(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Su,r[a])}function Ig(n,t,e){const i=this.cache,s=t.length,r=Ta(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Eu,r[a])}function Ug(n,t,e){const i=this.cache,s=t.length,r=Ta(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Tu,r[a])}function Ng(n,t,e){const i=this.cache,s=t.length,r=Ta(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bu,r[a])}function Fg(n){switch(n){case 5126:return vg;case 35664:return xg;case 35665:return _g;case 35666:return Mg;case 35674:return yg;case 35675:return Sg;case 35676:return bg;case 5124:case 35670:return Eg;case 35667:case 35671:return Tg;case 35668:case 35672:return wg;case 35669:case 35673:return Ag;case 5125:return Rg;case 36294:return Cg;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}class zg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=gg(e.type)}}class Og{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}}class Bg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const po=/(\w+)(\])?(\[|\.)?/g;function eh(n,t){n.seq.push(t),n.map[t.id]=t}function kg(n,t,e){const i=n.name,s=i.length;for(po.lastIndex=0;;){const r=po.exec(i),a=po.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){eh(e,c===void 0?new zg(o,n,t):new Og(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Bg(o),eh(e,u)),e=u}}}class ca{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);kg(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function nh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Hg=37297;let Gg=0;function Vg(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const ih=new re;function Wg(n){fe._getMatrix(ih,fe.workingColorSpace,n);const t=`mat3( ${ih.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case ua:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Vg(n.getShaderSource(t),o)}else return r}function Xg(n,t){const e=Wg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qg(n,t){let e;switch(t){case Ih:e="Linear";break;case Uh:e="Reinhard";break;case Nh:e="Cineon";break;case Tl:e="ACESFilmic";break;case zh:e="AgX";break;case Oh:e="Neutral";break;case Fh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Jr=new U;function Yg(){fe.getLuminanceCoefficients(Jr);const n=Jr.x.toFixed(4),t=Jr.y.toFixed(4),e=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $g(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function Zg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ir(n){return n!==""}function rh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ah(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(n){return n.replace(Jg,Qg)}const jg=new Map;function Qg(n,t){let e=oe[t];if(e===void 0){const i=jg.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return pl(e)}const tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(n){return n.replace(tv,ev)}function ev(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lh(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function nv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Lh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function iv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ts:case ws:t="ENVMAP_TYPE_CUBE";break;case Sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ws&&(t="ENVMAP_MODE_REFRACTION"),t}function rv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Dh:t="ENVMAP_BLENDING_MULTIPLY";break;case _f:t="ENVMAP_BLENDING_MIX";break;case Mf:t="ENVMAP_BLENDING_ADD";break}return t}function av(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ov(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=nv(e),c=iv(e),h=sv(e),u=rv(e),d=av(e),f=$g(e),g=Zg(r),v=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ir).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ir).join(`
`),p.length>0&&(p+=`
`)):(m=[lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),p=[lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?oe.tonemapping_pars_fragment:"",e.toneMapping!==_i?qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Xg("linearToOutputTexel",e.outputColorSpace),Yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ir).join(`
`)),a=pl(a),a=rh(a,e),a=ah(a,e),o=pl(o),o=rh(o,e),o=ah(o,e),a=oh(a),o=oh(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+a,x=M+p+o,T=nh(s,s.VERTEX_SHADER,y),A=nh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(w){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(T)||"",z=s.getShaderInfoLog(A)||"",V=I.trim(),W=N.trim(),J=z.trim();let D=!0,nt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,A);else{const tt=sh(s,T,"vertex"),pt=sh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+V+`
`+tt+`
`+pt)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(W===""||J==="")&&(nt=!1);nt&&(w.diagnostics={runnable:D,programLog:V,vertexShader:{log:W,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(T),s.deleteShader(A),C=new ca(s,v),_=Kg(s,v)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let _;this.getAttributes=function(){return _===void 0&&P(this),_};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Hg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}let lv=0;class cv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new hv(t),e.set(t,i)),i}}class hv{constructor(t){this.id=lv++,this.code=t,this.usedTimes=0}}function uv(n,t,e,i,s,r,a){const o=new jh,l=new cv,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,S,w,I,N){const z=I.fog,V=N.geometry,W=_.isMeshStandardMaterial?I.environment:null,J=(_.isMeshStandardMaterial?e:t).get(_.envMap||W),D=J&&J.mapping===Sa?J.image.height:null,nt=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const tt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pt=tt!==void 0?tt.length:0;let Pt=0;V.morphAttributes.position!==void 0&&(Pt=1),V.morphAttributes.normal!==void 0&&(Pt=2),V.morphAttributes.color!==void 0&&(Pt=3);let Ot,Xt,qt,K;if(nt){const ge=Un[nt];Ot=ge.vertexShader,Xt=ge.fragmentShader}else Ot=_.vertexShader,Xt=_.fragmentShader,l.update(_),qt=l.getVertexShaderID(_),K=l.getFragmentShaderID(_);const it=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),Et=N.isInstancedMesh===!0,yt=N.isBatchedMesh===!0,Yt=!!_.map,j=!!_.matcap,L=!!J,Q=!!_.aoMap,st=!!_.lightMap,$=!!_.bumpMap,et=!!_.normalMap,ft=!!_.displacementMap,ot=!!_.emissiveMap,mt=!!_.metalnessMap,Qt=!!_.roughnessMap,Kt=_.anisotropy>0,R=_.clearcoat>0,b=_.dispersion>0,G=_.iridescence>0,Y=_.sheen>0,at=_.transmission>0,Z=Kt&&!!_.anisotropyMap,wt=R&&!!_.clearcoatMap,gt=R&&!!_.clearcoatNormalMap,Ft=R&&!!_.clearcoatRoughnessMap,Dt=G&&!!_.iridescenceMap,ct=G&&!!_.iridescenceThicknessMap,Rt=Y&&!!_.sheenColorMap,te=Y&&!!_.sheenRoughnessMap,kt=!!_.specularMap,Tt=!!_.specularColorMap,se=!!_.specularIntensityMap,F=at&&!!_.transmissionMap,vt=at&&!!_.thicknessMap,Mt=!!_.gradientMap,Ut=!!_.alphaMap,ut=_.alphaTest>0,rt=!!_.alphaHash,Bt=!!_.extensions;let ie=_i;_.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ie=n.toneMapping);const Ee={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:Ot,fragmentShader:Xt,defines:_.defines,customVertexShaderID:qt,customFragmentShaderID:K,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:yt,batchingColor:yt&&N._colorsTexture!==null,instancing:Et,instancingColor:Et&&N.instanceColor!==null,instancingMorph:Et&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Rs,alphaToCoverage:!!_.alphaToCoverage,map:Yt,matcap:j,envMap:L,envMapMode:L&&J.mapping,envMapCubeUVHeight:D,aoMap:Q,lightMap:st,bumpMap:$,normalMap:et,displacementMap:d&&ft,emissiveMap:ot,normalMapObjectSpace:et&&_.normalMapType===Ef,normalMapTangentSpace:et&&_.normalMapType===Yh,metalnessMap:mt,roughnessMap:Qt,anisotropy:Kt,anisotropyMap:Z,clearcoat:R,clearcoatMap:wt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Ft,dispersion:b,iridescence:G,iridescenceMap:Dt,iridescenceThicknessMap:ct,sheen:Y,sheenColorMap:Rt,sheenRoughnessMap:te,specularMap:kt,specularColorMap:Tt,specularIntensityMap:se,transmission:at,transmissionMap:F,thicknessMap:vt,gradientMap:Mt,opaque:_.transparent===!1&&_.blending===Ms&&_.alphaToCoverage===!1,alphaMap:Ut,alphaTest:ut,alphaHash:rt,combine:_.combine,mapUv:Yt&&v(_.map.channel),aoMapUv:Q&&v(_.aoMap.channel),lightMapUv:st&&v(_.lightMap.channel),bumpMapUv:$&&v(_.bumpMap.channel),normalMapUv:et&&v(_.normalMap.channel),displacementMapUv:ft&&v(_.displacementMap.channel),emissiveMapUv:ot&&v(_.emissiveMap.channel),metalnessMapUv:mt&&v(_.metalnessMap.channel),roughnessMapUv:Qt&&v(_.roughnessMap.channel),anisotropyMapUv:Z&&v(_.anisotropyMap.channel),clearcoatMapUv:wt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&v(_.sheenRoughnessMap.channel),specularMapUv:kt&&v(_.specularMap.channel),specularColorMapUv:Tt&&v(_.specularColorMap.channel),specularIntensityMapUv:se&&v(_.specularIntensityMap.channel),transmissionMapUv:F&&v(_.transmissionMap.channel),thicknessMapUv:vt&&v(_.thicknessMap.channel),alphaMapUv:Ut&&v(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(et||Kt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Yt||Ut),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Pt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:Yt&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:ot&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===je,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Bt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&_.extensions.multiDraw===!0||yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function p(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const w in _.defines)S.push(w),S.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(M(S,_),y(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function M(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function y(_,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),_.push(o.mask)}function x(_){const S=g[_.type];let w;if(S){const I=Un[S];w=dr.clone(I.uniforms)}else w=_.uniforms;return w}function T(_,S){let w;for(let I=0,N=h.length;I<N;I++){const z=h[I];if(z.cacheKey===S){w=z,++w.usedTimes;break}}return w===void 0&&(w=new ov(n,S,_,r),h.push(w)),w}function A(_){if(--_.usedTimes===0){const S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),_.destroy()}}function P(_){l.remove(_)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:C}}function fv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function dv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ch(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||dv),i.length>1&&i.sort(d||ch),s.length>1&&s.sort(d||ch)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function pv(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new hh,n.set(i,[a])):s>=r.length?(a=new hh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function mv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new xt};break;case"SpotLight":e={position:new U,direction:new U,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function gv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let vv=0;function xv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _v(n){const t=new mv,e=gv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new pe,a=new pe;function o(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,y=0,x=0,T=0,A=0,P=0;c.sort(xv);for(let _=0,S=c.length;_<S;_++){const w=c[_],I=w.color,N=w.intensity,z=w.distance,V=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=I.r*N,u+=I.g*N,d+=I.b*N;else if(w.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(w.sh.coefficients[W],N);P++}else if(w.isDirectionalLight){const W=t.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const J=w.shadow,D=e.get(w);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,i.directionalShadow[f]=D,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=w.shadow.matrix,M++}i.directional[f]=W,f++}else if(w.isSpotLight){const W=t.get(w);W.position.setFromMatrixPosition(w.matrixWorld),W.color.copy(I).multiplyScalar(N),W.distance=z,W.coneCos=Math.cos(w.angle),W.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),W.decay=w.decay,i.spot[v]=W;const J=w.shadow;if(w.map&&(i.spotLightMap[T]=w.map,T++,J.updateMatrices(w),w.castShadow&&A++),i.spotLightMatrix[v]=J.matrix,w.castShadow){const D=e.get(w);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,i.spotShadow[v]=D,i.spotShadowMap[v]=V,x++}v++}else if(w.isRectAreaLight){const W=t.get(w);W.color.copy(I).multiplyScalar(N),W.halfWidth.set(w.width*.5,0,0),W.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=W,m++}else if(w.isPointLight){const W=t.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),W.distance=w.distance,W.decay=w.decay,w.castShadow){const J=w.shadow,D=e.get(w);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,D.shadowCameraNear=J.camera.near,D.shadowCameraFar=J.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=w.shadow.matrix,y++}i.point[g]=W,g++}else if(w.isHemisphereLight){const W=t.get(w);W.skyColor.copy(w.color).multiplyScalar(N),W.groundColor.copy(w.groundColor).multiplyScalar(N),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==T||C.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=T,C.numLightProbes=P,i.version=vv++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function uh(n){const t=new _v(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Mv(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new uh(n),t.set(s,[o])):r>=a.length?(o=new uh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`;function bv(n,t,e){let i=new Fl;const s=new lt,r=new lt,a=new Ie,o=new qd({depthPacking:bf}),l=new Yd,c={},h=e.maxTextureSize,u={[yi]:tn,[tn]:yi,[je]:je},d=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:yv,fragmentShader:Sv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ph;let p=this.type;this.render=function(A,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const _=n.getRenderTarget(),S=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ti),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=p!==Kn&&this.type===Kn,z=p===Kn&&this.type!==Kn;for(let V=0,W=A.length;V<W;V++){const J=A[V],D=J.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const nt=D.getFrameExtents();if(s.multiply(nt),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,D.mapSize.y=r.y)),D.map===null||N===!0||z===!0){const pt=this.type!==Kn?{minFilter:dn,magFilter:dn}:{};D.map!==null&&D.map.dispose(),D.map=new Ln(s.x,s.y,pt),D.map.texture.name=J.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();const tt=D.getViewportCount();for(let pt=0;pt<tt;pt++){const Pt=D.getViewport(pt);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),I.viewport(a),D.updateMatrices(J,pt),i=D.getFrustum(),x(P,C,D.camera,J,this.type)}D.isPointLightShadow!==!0&&this.type===Kn&&M(D,C),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,S,w)};function M(A,P){const C=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ln(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,C,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,C,f,v,null)}function y(A,P,C,_){let S=null;const w=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)S=w;else if(S=C.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const I=S.uuid,N=P.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let V=z[N];V===void 0&&(V=S.clone(),z[N]=V,P.addEventListener("dispose",T)),S=V}if(S.visible=P.visible,S.wireframe=P.wireframe,_===Kn?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=n.properties.get(S);I.light=C}return S}function x(A,P,C,_,S){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Kn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const N=t.update(A),z=A.material;if(Array.isArray(z)){const V=N.groups;for(let W=0,J=V.length;W<J;W++){const D=V[W],nt=z[D.materialIndex];if(nt&&nt.visible){const tt=y(A,nt,_,S);A.onBeforeShadow(n,A,P,C,N,tt,D),n.renderBufferDirect(C,null,N,tt,A,D),A.onAfterShadow(n,A,P,C,N,tt,D)}}}else if(z.visible){const V=y(A,z,_,S);A.onBeforeShadow(n,A,P,C,N,V,null),n.renderBufferDirect(C,null,N,V,A,null),A.onAfterShadow(n,A,P,C,N,V,null)}}const I=A.children;for(let N=0,z=I.length;N<z;N++)x(I[N],P,C,_,S)}function T(A){A.target.removeEventListener("dispose",T);for(const C in c){const _=c[C],S=A.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}const Ev={[Eo]:To,[wo]:Co,[Ao]:Po,[Es]:Ro,[To]:Eo,[Co]:wo,[Po]:Ao,[Ro]:Es};function Tv(n,t){function e(){let F=!1;const vt=new Ie;let Mt=null;const Ut=new Ie(0,0,0,0);return{setMask:function(ut){Mt!==ut&&!F&&(n.colorMask(ut,ut,ut,ut),Mt=ut)},setLocked:function(ut){F=ut},setClear:function(ut,rt,Bt,ie,Ee){Ee===!0&&(ut*=ie,rt*=ie,Bt*=ie),vt.set(ut,rt,Bt,ie),Ut.equals(vt)===!1&&(n.clearColor(ut,rt,Bt,ie),Ut.copy(vt))},reset:function(){F=!1,Mt=null,Ut.set(-1,0,0,0)}}}function i(){let F=!1,vt=!1,Mt=null,Ut=null,ut=null;return{setReversed:function(rt){if(vt!==rt){const Bt=t.get("EXT_clip_control");rt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),vt=rt;const ie=ut;ut=null,this.setClear(ie)}},getReversed:function(){return vt},setTest:function(rt){rt?it(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(rt){Mt!==rt&&!F&&(n.depthMask(rt),Mt=rt)},setFunc:function(rt){if(vt&&(rt=Ev[rt]),Ut!==rt){switch(rt){case Eo:n.depthFunc(n.NEVER);break;case To:n.depthFunc(n.ALWAYS);break;case wo:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case Ao:n.depthFunc(n.EQUAL);break;case Ro:n.depthFunc(n.GEQUAL);break;case Co:n.depthFunc(n.GREATER);break;case Po:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=rt}},setLocked:function(rt){F=rt},setClear:function(rt){ut!==rt&&(vt&&(rt=1-rt),n.clearDepth(rt),ut=rt)},reset:function(){F=!1,Mt=null,Ut=null,ut=null,vt=!1}}}function s(){let F=!1,vt=null,Mt=null,Ut=null,ut=null,rt=null,Bt=null,ie=null,Ee=null;return{setTest:function(ge){F||(ge?it(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(ge){vt!==ge&&!F&&(n.stencilMask(ge),vt=ge)},setFunc:function(ge,Wn,In){(Mt!==ge||Ut!==Wn||ut!==In)&&(n.stencilFunc(ge,Wn,In),Mt=ge,Ut=Wn,ut=In)},setOp:function(ge,Wn,In){(rt!==ge||Bt!==Wn||ie!==In)&&(n.stencilOp(ge,Wn,In),rt=ge,Bt=Wn,ie=In)},setLocked:function(ge){F=ge},setClear:function(ge){Ee!==ge&&(n.clearStencil(ge),Ee=ge)},reset:function(){F=!1,vt=null,Mt=null,Ut=null,ut=null,rt=null,Bt=null,ie=null,Ee=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,y=null,x=null,T=null,A=null,P=new xt(0,0,0),C=0,_=!1,S=null,w=null,I=null,N=null,z=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(D)[1]),W=J>=1):D.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),W=J>=2);let nt=null,tt={};const pt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),Ot=new Ie().fromArray(pt),Xt=new Ie().fromArray(Pt);function qt(F,vt,Mt,Ut){const ut=new Uint8Array(4),rt=n.createTexture();n.bindTexture(F,rt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<Mt;Bt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(vt+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return rt}const K={};K[n.TEXTURE_2D]=qt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=qt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=qt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=qt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(n.DEPTH_TEST),a.setFunc(Es),$(!1),et(ic),it(n.CULL_FACE),Q(ti);function it(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function _t(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Et(F,vt){return u[F]!==vt?(n.bindFramebuffer(F,vt),u[F]=vt,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=vt),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function yt(F,vt){let Mt=f,Ut=!1;if(F){Mt=d.get(vt),Mt===void 0&&(Mt=[],d.set(vt,Mt));const ut=F.textures;if(Mt.length!==ut.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,Bt=ut.length;rt<Bt;rt++)Mt[rt]=n.COLOR_ATTACHMENT0+rt;Mt.length=ut.length,Ut=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(Mt)}function Yt(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const j={[Fi]:n.FUNC_ADD,[ef]:n.FUNC_SUBTRACT,[nf]:n.FUNC_REVERSE_SUBTRACT};j[sf]=n.MIN,j[rf]=n.MAX;const L={[af]:n.ZERO,[of]:n.ONE,[lf]:n.SRC_COLOR,[So]:n.SRC_ALPHA,[pf]:n.SRC_ALPHA_SATURATE,[ff]:n.DST_COLOR,[hf]:n.DST_ALPHA,[cf]:n.ONE_MINUS_SRC_COLOR,[bo]:n.ONE_MINUS_SRC_ALPHA,[df]:n.ONE_MINUS_DST_COLOR,[uf]:n.ONE_MINUS_DST_ALPHA,[mf]:n.CONSTANT_COLOR,[gf]:n.ONE_MINUS_CONSTANT_COLOR,[vf]:n.CONSTANT_ALPHA,[xf]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(F,vt,Mt,Ut,ut,rt,Bt,ie,Ee,ge){if(F===ti){v===!0&&(_t(n.BLEND),v=!1);return}if(v===!1&&(it(n.BLEND),v=!0),F!==tf){if(F!==m||ge!==_){if((p!==Fi||x!==Fi)&&(n.blendEquation(n.FUNC_ADD),p=Fi,x=Fi),ge)switch(F){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gi:n.blendFunc(n.ONE,n.ONE);break;case sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case sc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,y=null,T=null,A=null,P.set(0,0,0),C=0,m=F,_=ge}return}ut=ut||vt,rt=rt||Mt,Bt=Bt||Ut,(vt!==p||ut!==x)&&(n.blendEquationSeparate(j[vt],j[ut]),p=vt,x=ut),(Mt!==M||Ut!==y||rt!==T||Bt!==A)&&(n.blendFuncSeparate(L[Mt],L[Ut],L[rt],L[Bt]),M=Mt,y=Ut,T=rt,A=Bt),(ie.equals(P)===!1||Ee!==C)&&(n.blendColor(ie.r,ie.g,ie.b,Ee),P.copy(ie),C=Ee),m=F,_=!1}function st(F,vt){F.side===je?_t(n.CULL_FACE):it(n.CULL_FACE);let Mt=F.side===tn;vt&&(Mt=!Mt),$(Mt),F.blending===Ms&&F.transparent===!1?Q(ti):Q(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const Ut=F.stencilWrite;o.setTest(Ut),Ut&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ot(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(F){S!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),S=F)}function et(F){F!==ju?(it(n.CULL_FACE),F!==w&&(F===ic?n.cullFace(n.BACK):F===Qu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),w=F}function ft(F){F!==I&&(W&&n.lineWidth(F),I=F)}function ot(F,vt,Mt){F?(it(n.POLYGON_OFFSET_FILL),(N!==vt||z!==Mt)&&(n.polygonOffset(vt,Mt),N=vt,z=Mt)):_t(n.POLYGON_OFFSET_FILL)}function mt(F){F?it(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function Qt(F){F===void 0&&(F=n.TEXTURE0+V-1),nt!==F&&(n.activeTexture(F),nt=F)}function Kt(F,vt,Mt){Mt===void 0&&(nt===null?Mt=n.TEXTURE0+V-1:Mt=nt);let Ut=tt[Mt];Ut===void 0&&(Ut={type:void 0,texture:void 0},tt[Mt]=Ut),(Ut.type!==F||Ut.texture!==vt)&&(nt!==Mt&&(n.activeTexture(Mt),nt=Mt),n.bindTexture(F,vt||K[F]),Ut.type=F,Ut.texture=vt)}function R(){const F=tt[nt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(F){Ot.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Ot.copy(F))}function te(F){Xt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Xt.copy(F))}function kt(F,vt){let Mt=c.get(vt);Mt===void 0&&(Mt=new WeakMap,c.set(vt,Mt));let Ut=Mt.get(F);Ut===void 0&&(Ut=n.getUniformBlockIndex(vt,F.name),Mt.set(F,Ut))}function Tt(F,vt){const Ut=c.get(vt).get(F);l.get(vt)!==Ut&&(n.uniformBlockBinding(vt,Ut,F.__bindingPointIndex),l.set(vt,Ut))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,tt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,y=null,x=null,T=null,A=null,P=new xt(0,0,0),C=0,_=!1,S=null,w=null,I=null,N=null,z=null,Ot.set(0,0,n.canvas.width,n.canvas.height),Xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:_t,bindFramebuffer:Et,drawBuffers:yt,useProgram:Yt,setBlending:Q,setMaterial:st,setFlipSided:$,setCullFace:et,setLineWidth:ft,setPolygonOffset:ot,setScissorTest:mt,activeTexture:Qt,bindTexture:Kt,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:Dt,texImage3D:ct,updateUBOMapping:kt,uniformBlockBinding:Tt,texStorage2D:gt,texStorage3D:Ft,texSubImage2D:Y,texSubImage3D:at,compressedTexSubImage2D:Z,compressedTexSubImage3D:wt,scissor:Rt,viewport:te,reset:se}}function wv(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):da("canvas")}function v(R,b,G){let Y=1;const at=Kt(R);if((at.width>G||at.height>G)&&(Y=G/Math.max(at.width,at.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(Y*at.width),wt=Math.floor(Y*at.height);u===void 0&&(u=g(Z,wt));const gt=b?g(Z,wt):u;return gt.width=Z,gt.height=wt,gt.getContext("2d").drawImage(R,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Z+"x"+wt+")."),gt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,b,G,Y,at=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=b;if(b===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),b===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),b===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),b===n.RGBA){const wt=at?ua:fe.getTransfer(Y);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=wt===ve?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(R,b){let G;return R?b===null||b===Wi||b===cr?G=n.DEPTH24_STENCIL8:b===On?G=n.DEPTH32F_STENCIL8:b===lr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Wi||b===cr?G=n.DEPTH_COMPONENT24:b===On?G=n.DEPTH_COMPONENT32F:b===lr&&(G=n.DEPTH_COMPONENT16),G}function T(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==dn&&R.minFilter!==zn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){const b=R.target;b.removeEventListener("dispose",A),C(b),b.isVideoTexture&&h.delete(b)}function P(R){const b=R.target;b.removeEventListener("dispose",P),S(b)}function C(R){const b=i.get(R);if(b.__webglInit===void 0)return;const G=R.source,Y=d.get(G);if(Y){const at=Y[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&_(R),Object.keys(Y).length===0&&d.delete(G)}i.remove(R)}function _(R){const b=i.get(R);n.deleteTexture(b.__webglTexture);const G=R.source,Y=d.get(G);delete Y[b.__cacheKey],a.memory.textures--}function S(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let at=0;at<b.__webglFramebuffer[Y].length;at++)n.deleteFramebuffer(b.__webglFramebuffer[Y][at]);else n.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)n.deleteFramebuffer(b.__webglFramebuffer[Y]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=R.textures;for(let Y=0,at=G.length;Y<at;Y++){const Z=i.get(G[Y]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(G[Y])}i.remove(R)}let w=0;function I(){w=0}function N(){const R=w;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),w+=1,R}function z(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function V(R,b){const G=i.get(R);if(R.isVideoTexture&&mt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,R,b);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function W(R,b){const G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){K(G,R,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function J(R,b){const G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){K(G,R,b);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function D(R,b){const G=i.get(R);if(R.version>0&&G.__version!==R.version){it(G,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}const nt={[As]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[Io]:n.MIRRORED_REPEAT},tt={[dn]:n.NEAREST,[yf]:n.NEAREST_MIPMAP_NEAREST,[Sr]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[La]:n.LINEAR_MIPMAP_NEAREST,[Hi]:n.LINEAR_MIPMAP_LINEAR},pt={[Tf]:n.NEVER,[Lf]:n.ALWAYS,[wf]:n.LESS,[$h]:n.LEQUAL,[Af]:n.EQUAL,[Pf]:n.GEQUAL,[Rf]:n.GREATER,[Cf]:n.NOTEQUAL};function Pt(R,b){if(b.type===On&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===zn||b.magFilter===La||b.magFilter===Sr||b.magFilter===Hi||b.minFilter===zn||b.minFilter===La||b.minFilter===Sr||b.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,nt[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,nt[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,nt[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,tt[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,tt[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===dn||b.minFilter!==Sr&&b.minFilter!==Hi||b.type===On&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ot(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));const Y=b.source;let at=d.get(Y);at===void 0&&(at={},d.set(Y,at));const Z=z(b);if(Z!==R.__cacheKey){at[Z]===void 0&&(at[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),at[Z].usedTimes++;const wt=at[R.__cacheKey];wt!==void 0&&(at[R.__cacheKey].usedTimes--,wt.usedTimes===0&&_(b)),R.__cacheKey=Z,R.__webglTexture=at[Z].texture}return G}function Xt(R,b,G){return Math.floor(Math.floor(R/G)/b)}function qt(R,b,G,Y){const Z=R.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,G,Y,b.data);else{Z.sort((ct,Rt)=>ct.start-Rt.start);let wt=0;for(let ct=1;ct<Z.length;ct++){const Rt=Z[wt],te=Z[ct],kt=Rt.start+Rt.count,Tt=Xt(te.start,b.width,4),se=Xt(Rt.start,b.width,4);te.start<=kt+1&&Tt===se&&Xt(te.start+te.count-1,b.width,4)===Tt?Rt.count=Math.max(Rt.count,te.start+te.count-Rt.start):(++wt,Z[wt]=te)}Z.length=wt+1;const gt=n.getParameter(n.UNPACK_ROW_LENGTH),Ft=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ct=0,Rt=Z.length;ct<Rt;ct++){const te=Z[ct],kt=Math.floor(te.start/4),Tt=Math.ceil(te.count/4),se=kt%b.width,F=Math.floor(kt/b.width),vt=Tt,Mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,se),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),e.texSubImage2D(n.TEXTURE_2D,0,se,F,vt,Mt,G,Y,b.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,gt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function K(R,b,G){let Y=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=n.TEXTURE_3D);const at=Ot(R,b),Z=b.source;e.bindTexture(Y,R.__webglTexture,n.TEXTURE0+G);const wt=i.get(Z);if(Z.version!==wt.__version||at===!0){e.activeTexture(n.TEXTURE0+G);const gt=fe.getPrimaries(fe.workingColorSpace),Ft=b.colorSpace===gi?null:fe.getPrimaries(b.colorSpace),Dt=b.colorSpace===gi||gt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ct=v(b.image,!1,s.maxTextureSize);ct=Qt(b,ct);const Rt=r.convert(b.format,b.colorSpace),te=r.convert(b.type);let kt=y(b.internalFormat,Rt,te,b.colorSpace,b.isVideoTexture);Pt(Y,b);let Tt;const se=b.mipmaps,F=b.isVideoTexture!==!0,vt=wt.__version===void 0||at===!0,Mt=Z.dataReady,Ut=T(b,ct);if(b.isDepthTexture)kt=x(b.format===ur,b.type),vt&&(F?e.texStorage2D(n.TEXTURE_2D,1,kt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,kt,ct.width,ct.height,0,Rt,te,null));else if(b.isDataTexture)if(se.length>0){F&&vt&&e.texStorage2D(n.TEXTURE_2D,Ut,kt,se[0].width,se[0].height);for(let ut=0,rt=se.length;ut<rt;ut++)Tt=se[ut],F?Mt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Tt.width,Tt.height,Rt,te,Tt.data):e.texImage2D(n.TEXTURE_2D,ut,kt,Tt.width,Tt.height,0,Rt,te,Tt.data);b.generateMipmaps=!1}else F?(vt&&e.texStorage2D(n.TEXTURE_2D,Ut,kt,ct.width,ct.height),Mt&&qt(b,ct,Rt,te)):e.texImage2D(n.TEXTURE_2D,0,kt,ct.width,ct.height,0,Rt,te,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,kt,se[0].width,se[0].height,ct.depth);for(let ut=0,rt=se.length;ut<rt;ut++)if(Tt=se[ut],b.format!==Cn)if(Rt!==null)if(F){if(Mt)if(b.layerUpdates.size>0){const Bt=Gc(Tt.width,Tt.height,b.format,b.type);for(const ie of b.layerUpdates){const Ee=Tt.data.subarray(ie*Bt/Tt.data.BYTES_PER_ELEMENT,(ie+1)*Bt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,ie,Tt.width,Tt.height,1,Rt,Ee)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Tt.width,Tt.height,ct.depth,Rt,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,kt,Tt.width,Tt.height,ct.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Tt.width,Tt.height,ct.depth,Rt,te,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,kt,Tt.width,Tt.height,ct.depth,0,Rt,te,Tt.data)}else{F&&vt&&e.texStorage2D(n.TEXTURE_2D,Ut,kt,se[0].width,se[0].height);for(let ut=0,rt=se.length;ut<rt;ut++)Tt=se[ut],b.format!==Cn?Rt!==null?F?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,Tt.width,Tt.height,Rt,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Mt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Tt.width,Tt.height,Rt,te,Tt.data):e.texImage2D(n.TEXTURE_2D,ut,kt,Tt.width,Tt.height,0,Rt,te,Tt.data)}else if(b.isDataArrayTexture)if(F){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,kt,ct.width,ct.height,ct.depth),Mt)if(b.layerUpdates.size>0){const ut=Gc(ct.width,ct.height,b.format,b.type);for(const rt of b.layerUpdates){const Bt=ct.data.subarray(rt*ut/ct.data.BYTES_PER_ELEMENT,(rt+1)*ut/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,ct.width,ct.height,1,Rt,te,Bt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Rt,te,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,ct.width,ct.height,ct.depth,0,Rt,te,ct.data);else if(b.isData3DTexture)F?(vt&&e.texStorage3D(n.TEXTURE_3D,Ut,kt,ct.width,ct.height,ct.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Rt,te,ct.data)):e.texImage3D(n.TEXTURE_3D,0,kt,ct.width,ct.height,ct.depth,0,Rt,te,ct.data);else if(b.isFramebufferTexture){if(vt)if(F)e.texStorage2D(n.TEXTURE_2D,Ut,kt,ct.width,ct.height);else{let ut=ct.width,rt=ct.height;for(let Bt=0;Bt<Ut;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,kt,ut,rt,0,Rt,te,null),ut>>=1,rt>>=1}}else if(se.length>0){if(F&&vt){const ut=Kt(se[0]);e.texStorage2D(n.TEXTURE_2D,Ut,kt,ut.width,ut.height)}for(let ut=0,rt=se.length;ut<rt;ut++)Tt=se[ut],F?Mt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Rt,te,Tt):e.texImage2D(n.TEXTURE_2D,ut,kt,Rt,te,Tt);b.generateMipmaps=!1}else if(F){if(vt){const ut=Kt(ct);e.texStorage2D(n.TEXTURE_2D,Ut,kt,ut.width,ut.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,te,ct)}else e.texImage2D(n.TEXTURE_2D,0,kt,Rt,te,ct);m(b)&&p(Y),wt.__version=Z.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function it(R,b,G){if(b.image.length!==6)return;const Y=Ot(R,b),at=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);const Z=i.get(at);if(at.version!==Z.__version||Y===!0){e.activeTexture(n.TEXTURE0+G);const wt=fe.getPrimaries(fe.workingColorSpace),gt=b.colorSpace===gi?null:fe.getPrimaries(b.colorSpace),Ft=b.colorSpace===gi||wt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const Dt=b.isCompressedTexture||b.image[0].isCompressedTexture,ct=b.image[0]&&b.image[0].isDataTexture,Rt=[];for(let rt=0;rt<6;rt++)!Dt&&!ct?Rt[rt]=v(b.image[rt],!0,s.maxCubemapSize):Rt[rt]=ct?b.image[rt].image:b.image[rt],Rt[rt]=Qt(b,Rt[rt]);const te=Rt[0],kt=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),se=y(b.internalFormat,kt,Tt,b.colorSpace),F=b.isVideoTexture!==!0,vt=Z.__version===void 0||Y===!0,Mt=at.dataReady;let Ut=T(b,te);Pt(n.TEXTURE_CUBE_MAP,b);let ut;if(Dt){F&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,se,te.width,te.height);for(let rt=0;rt<6;rt++){ut=Rt[rt].mipmaps;for(let Bt=0;Bt<ut.length;Bt++){const ie=ut[Bt];b.format!==Cn?kt!==null?F?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,0,0,ie.width,ie.height,kt,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,se,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,0,0,ie.width,ie.height,kt,Tt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,se,ie.width,ie.height,0,kt,Tt,ie.data)}}}else{if(ut=b.mipmaps,F&&vt){ut.length>0&&Ut++;const rt=Kt(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,se,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ct){F?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Rt[rt].width,Rt[rt].height,kt,Tt,Rt[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,se,Rt[rt].width,Rt[rt].height,0,kt,Tt,Rt[rt].data);for(let Bt=0;Bt<ut.length;Bt++){const Ee=ut[Bt].image[rt].image;F?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,0,0,Ee.width,Ee.height,kt,Tt,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,se,Ee.width,Ee.height,0,kt,Tt,Ee.data)}}else{F?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,kt,Tt,Rt[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,se,kt,Tt,Rt[rt]);for(let Bt=0;Bt<ut.length;Bt++){const ie=ut[Bt];F?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,0,0,kt,Tt,ie.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,se,kt,Tt,ie.image[rt])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),Z.__version=at.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function _t(R,b,G,Y,at,Z){const wt=r.convert(G.format,G.colorSpace),gt=r.convert(G.type),Ft=y(G.internalFormat,wt,gt,G.colorSpace),Dt=i.get(b),ct=i.get(G);if(ct.__renderTarget=b,!Dt.__hasExternalTextures){const Rt=Math.max(1,b.width>>Z),te=Math.max(1,b.height>>Z);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,Z,Ft,Rt,te,b.depth,0,wt,gt,null):e.texImage2D(at,Z,Ft,Rt,te,0,wt,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ot(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,at,ct.__webglTexture,0,ft(b)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,at,ct.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(R,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){const Y=b.depthTexture,at=Y&&Y.isDepthTexture?Y.type:null,Z=x(b.stencilBuffer,at),wt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=ft(b);ot(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,Z,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,Z,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Z,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,R)}else{const Y=b.textures;for(let at=0;at<Y.length;at++){const Z=Y[at],wt=r.convert(Z.format,Z.colorSpace),gt=r.convert(Z.type),Ft=y(Z.internalFormat,wt,gt,Z.colorSpace),Dt=ft(b);G&&ot(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Ft,b.width,b.height):ot(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,Ft,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ft,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);const at=Y.__webglTexture,Z=ft(b);if(b.depthTexture.format===hr)ot(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(b.depthTexture.format===ur)ot(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Yt(R){const b=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const Y=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",at)};Y.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=Y}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Y=R.texture.mipmaps;Y&&Y.length>0?yt(b.__webglFramebuffer[0],R):yt(b.__webglFramebuffer,R)}else if(G){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=n.createRenderbuffer(),Et(b.__webglDepthbuffer[Y],R,!1);else{const at=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,Z)}}else{const Y=R.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Et(b.__webglDepthbuffer,R,!1);else{const at=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function j(R,b,G){const Y=i.get(R);b!==void 0&&_t(Y.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Yt(R)}function L(R){const b=R.texture,G=i.get(R),Y=i.get(b);R.addEventListener("dispose",P);const at=R.textures,Z=R.isWebGLCubeRenderTarget===!0,wt=at.length>1;if(wt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=b.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[gt]=[];for(let Ft=0;Ft<b.mipmaps.length;Ft++)G.__webglFramebuffer[gt][Ft]=n.createFramebuffer()}else G.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)G.__webglFramebuffer[gt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(wt)for(let gt=0,Ft=at.length;gt<Ft;gt++){const Dt=i.get(at[gt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ot(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let gt=0;gt<at.length;gt++){const Ft=at[gt];G.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[gt]);const Dt=r.convert(Ft.format,Ft.colorSpace),ct=r.convert(Ft.type),Rt=y(Ft.internalFormat,Dt,ct,Ft.colorSpace,R.isXRRenderTarget===!0),te=ft(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,Rt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,G.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Et(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Pt(n.TEXTURE_CUBE_MAP,b);for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)_t(G.__webglFramebuffer[gt][Ft],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ft);else _t(G.__webglFramebuffer[gt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let gt=0,Ft=at.length;gt<Ft;gt++){const Dt=at[gt],ct=i.get(Dt);let Rt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Rt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Rt,ct.__webglTexture),Pt(Rt,Dt),_t(G.__webglFramebuffer,R,Dt,n.COLOR_ATTACHMENT0+gt,Rt,0),m(Dt)&&p(Rt)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(gt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,Y.__webglTexture),Pt(gt,b),b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)_t(G.__webglFramebuffer[Ft],R,b,n.COLOR_ATTACHMENT0,gt,Ft);else _t(G.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,gt,0);m(b)&&p(gt),e.unbindTexture()}R.depthBuffer&&Yt(R)}function Q(R){const b=R.textures;for(let G=0,Y=b.length;G<Y;G++){const at=b[G];if(m(at)){const Z=M(R),wt=i.get(at).__webglTexture;e.bindTexture(Z,wt),p(Z),e.unbindTexture()}}}const st=[],$=[];function et(R){if(R.samples>0){if(ot(R)===!1){const b=R.textures,G=R.width,Y=R.height;let at=n.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(R),gt=b.length>1;if(gt)for(let Dt=0;Dt<b.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const Ft=R.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Dt=0;Dt<b.length;Dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Dt]);const ct=i.get(b[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,G,Y,0,0,G,Y,at,n.NEAREST),l===!0&&(st.length=0,$.length=0,st.push(n.COLOR_ATTACHMENT0+Dt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(st.push(Z),$.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Dt=0;Dt<b.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Dt]);const ct=i.get(b[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ft(R){return Math.min(s.maxSamples,R.samples)}function ot(R){const b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function mt(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Qt(R,b){const G=R.colorSpace,Y=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Rs&&G!==gi&&(fe.getTransfer(G)===ve?(Y!==Cn||at!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=D,this.rebindTextures=j,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ot}function Av(n,t){function e(i,s=gi){let r;const a=fe.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kh)return n.BYTE;if(i===Hh)return n.SHORT;if(i===lr)return n.UNSIGNED_SHORT;if(i===wl)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===ei)return n.HALF_FLOAT;if(i===Wh)return n.ALPHA;if(i===Xh)return n.RGB;if(i===Cn)return n.RGBA;if(i===hr)return n.DEPTH_COMPONENT;if(i===ur)return n.DEPTH_STENCIL;if(i===Cl)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===qh)return n.RG;if(i===Ll)return n.RG_INTEGER;if(i===Dl)return n.RGBA_INTEGER;if(i===ra||i===aa||i===oa||i===la)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uo||i===No||i===Fo||i===zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oo||i===Bo||i===ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oo||i===Bo)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ko)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ho||i===Go||i===Vo||i===Wo||i===Xo||i===qo||i===Yo||i===$o||i===Zo||i===Ko||i===Jo||i===jo||i===Qo||i===tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ho)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Go)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$o)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ko)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===el||i===nl||i===il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===el)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sl||i===rl||i===al||i===ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`;class Pv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new hu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ye({vertexShader:Rv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Ge(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lv extends Fs{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Pv,p={},M=e.getContextAttributes();let y=null,x=null;const T=[],A=[],P=new lt;let C=null;const _=new Mn;_.viewport=new Ie;const S=new Mn;S.viewport=new Ie;const w=[_,S],I=new Jd;let N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let it=T[K];return it===void 0&&(it=new to,T[K]=it),it.getTargetRaySpace()},this.getControllerGrip=function(K){let it=T[K];return it===void 0&&(it=new to,T[K]=it),it.getGripSpace()},this.getHand=function(K){let it=T[K];return it===void 0&&(it=new to,T[K]=it),it.getHandSpace()};function V(K){const it=A.indexOf(K.inputSource);if(it===-1)return;const _t=T[it];_t!==void 0&&(_t.update(K.inputSource,K.frame,c||a),_t.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",J);for(let K=0;K<T.length;K++){const it=A[K];it!==null&&(A[K]=null,T[K].disconnect(it))}N=null,z=null,m.reset();for(const K in p)delete p[K];t.setRenderTarget(y),f=null,d=null,u=null,s=null,x=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",W),s.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Et=null,yt=null;M.depth&&(yt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=M.stencil?ur:hr,Et=M.stencil?cr:Wi);const Yt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ln(d.textureWidth,d.textureHeight,{format:Cn,type:Gn,depthTexture:new cu(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const _t={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ln(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(K){for(let it=0;it<K.removed.length;it++){const _t=K.removed[it],Et=A.indexOf(_t);Et>=0&&(A[Et]=null,T[Et].disconnect(_t))}for(let it=0;it<K.added.length;it++){const _t=K.added[it];let Et=A.indexOf(_t);if(Et===-1){for(let Yt=0;Yt<T.length;Yt++)if(Yt>=A.length){A.push(_t),Et=Yt;break}else if(A[Yt]===null){A[Yt]=_t,Et=Yt;break}if(Et===-1)break}const yt=T[Et];yt&&yt.connect(_t)}}const D=new U,nt=new U;function tt(K,it,_t){D.setFromMatrixPosition(it.matrixWorld),nt.setFromMatrixPosition(_t.matrixWorld);const Et=D.distanceTo(nt),yt=it.projectionMatrix.elements,Yt=_t.projectionMatrix.elements,j=yt[14]/(yt[10]-1),L=yt[14]/(yt[10]+1),Q=(yt[9]+1)/yt[5],st=(yt[9]-1)/yt[5],$=(yt[8]-1)/yt[0],et=(Yt[8]+1)/Yt[0],ft=j*$,ot=j*et,mt=Et/(-$+et),Qt=mt*-$;if(it.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Qt),K.translateZ(mt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),yt[10]===-1)K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Kt=j+mt,R=L+mt,b=ft-Qt,G=ot+(Et-Qt),Y=Q*L/R*Kt,at=st*L/R*Kt;K.projectionMatrix.makePerspective(b,G,Y,at,Kt,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function pt(K,it){it===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(it.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let it=K.near,_t=K.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),I.near=S.near=_.near=it,I.far=S.far=_.far=_t,(N!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,z=I.far),I.layers.mask=K.layers.mask|6,_.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const Et=K.parent,yt=I.cameras;pt(I,Et);for(let Yt=0;Yt<yt.length;Yt++)pt(yt[Yt],Et);yt.length===2?tt(I,_,S):I.projectionMatrix.copy(_.projectionMatrix),Pt(K,I,Et)};function Pt(K,it,_t){_t===null?K.matrix.copy(it.matrixWorld):(K.matrix.copy(_t.matrixWorld),K.matrix.invert(),K.matrix.multiply(it.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=cl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return p[K]};let Ot=null;function Xt(K,it){if(h=it.getViewerPose(c||a),g=it,h!==null){const _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Et=!1;_t.length!==I.cameras.length&&(I.cameras.length=0,Et=!0);for(let L=0;L<_t.length;L++){const Q=_t[L];let st=null;if(f!==null)st=f.getViewport(Q);else{const et=u.getViewSubImage(d,Q);st=et.viewport,L===0&&(t.setRenderTargetTextures(x,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(x))}let $=w[L];$===void 0&&($=new Mn,$.layers.enable(L),$.viewport=new Ie,w[L]=$),$.matrix.fromArray(Q.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Q.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(st.x,st.y,st.width,st.height),L===0&&(I.matrix.copy($.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Et===!0&&I.cameras.push($)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const L=u.getDepthInformation(_t[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(yt&&yt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let L=0;L<_t.length;L++){const Q=_t[L].camera;if(Q){let st=p[Q];st||(st=new hu,p[Q]=st);const $=u.getCameraImage(Q);st.sourceTexture=$}}}}for(let _t=0;_t<T.length;_t++){const Et=A[_t],yt=T[_t];Et!==null&&yt!==void 0&&yt.update(Et,it,c||a)}Ot&&Ot(K,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}const qt=new yu;qt.setAnimationLoop(Xt),this.setAnimationLoop=function(K){Ot=K},this.dispose=function(){}}}const Ci=new an,Dv=new pe;function Iv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,nu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,x=M.envMapRotation;y&&(m.envMap.value=y,Ci.copy(x),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(Ci)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Uv(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const x=y.program;i.uniformBlockBinding(M,x)}function c(M,y){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));const T=y.program;i.updateUBOMapping(M,T);const A=t.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){const y=u();M.__bindingPointIndex=y;const x=n.createBuffer(),T=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=s[M.id],x=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,P=x.length;A<P;A++){const C=Array.isArray(x[A])?x[A]:[x[A]];for(let _=0,S=C.length;_<S;_++){const w=C[_];if(f(w,A,_,T)===!0){const I=w.__offset,N=Array.isArray(w.value)?w.value:[w.value];let z=0;for(let V=0;V<N.length;V++){const W=N[V],J=v(W);typeof W=="number"||typeof W=="boolean"?(w.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,I+z,w.__data)):W.isMatrix3?(w.__data[0]=W.elements[0],w.__data[1]=W.elements[1],w.__data[2]=W.elements[2],w.__data[3]=0,w.__data[4]=W.elements[3],w.__data[5]=W.elements[4],w.__data[6]=W.elements[5],w.__data[7]=0,w.__data[8]=W.elements[6],w.__data[9]=W.elements[7],w.__data[10]=W.elements[8],w.__data[11]=0):(W.toArray(w.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,y,x,T){const A=M.value,P=y+"_"+x;if(T[P]===void 0)return typeof A=="number"||typeof A=="boolean"?T[P]=A:T[P]=A.clone(),!0;{const C=T[P];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return T[P]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(M){const y=M.uniforms;let x=0;const T=16;for(let P=0,C=y.length;P<C;P++){const _=Array.isArray(y[P])?y[P]:[y[P]];for(let S=0,w=_.length;S<w;S++){const I=_[S],N=Array.isArray(I.value)?I.value:[I.value];for(let z=0,V=N.length;z<V;z++){const W=N[z],J=v(W),D=x%T,nt=D%J.boundary,tt=D+nt;x+=nt,tt!==0&&T-tt<J.storage&&(x+=T-tt),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=J.storage}}}const A=x%T;return A>0&&(x+=T-A),M.__size=x,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Nv{constructor(t={}){const{canvas:e=Uf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=sn;let A=0,P=0,C=null,_=-1,S=null;const w=new Ie,I=new Ie;let N=null;const z=new xt(0);let V=0,W=e.width,J=e.height,D=1,nt=null,tt=null;const pt=new Ie(0,0,W,J),Pt=new Ie(0,0,W,J);let Ot=!1;const Xt=new Fl;let qt=!1,K=!1;const it=new pe,_t=new U,Et=new Ie,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function j(){return C===null?D:1}let L=i;function Q(E,k){return e.getContext(E,k)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${El}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",ut,!1),L===null){const k="webgl2";if(L=Q(k,E),L===null)throw Q(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let st,$,et,ft,ot,mt,Qt,Kt,R,b,G,Y,at,Z,wt,gt,Ft,Dt,ct,Rt,te,kt,Tt,se;function F(){st=new Xm(L),st.init(),kt=new Av(L,st),$=new Om(L,st,t,kt),et=new Tv(L,st),$.reversedDepthBuffer&&d&&et.buffers.depth.setReversed(!0),ft=new $m(L),ot=new fv,mt=new wv(L,st,et,ot,$,kt,ft),Qt=new km(x),Kt=new Wm(x),R=new tp(L),Tt=new Fm(L,R),b=new qm(L,R,ft,Tt),G=new Km(L,b,R,ft),ct=new Zm(L,$,mt),gt=new Bm(ot),Y=new uv(x,Qt,Kt,st,$,Tt,gt),at=new Iv(x,ot),Z=new pv,wt=new Mv(st),Dt=new Nm(x,Qt,Kt,et,G,f,l),Ft=new bv(x,G,$),se=new Uv(L,ft,$,et),Rt=new zm(L,st,ft),te=new Ym(L,st,ft),ft.programs=Y.programs,x.capabilities=$,x.extensions=st,x.properties=ot,x.renderLists=Z,x.shadowMap=Ft,x.state=et,x.info=ft}F();const vt=new Lv(x,L);this.xr=vt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=st.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=st.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(E){E!==void 0&&(D=E,this.setSize(W,J,!1))},this.getSize=function(E){return E.set(W,J)},this.setSize=function(E,k,X=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,J=k,e.width=Math.floor(E*D),e.height=Math.floor(k*D),X===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(W*D,J*D).floor()},this.setDrawingBufferSize=function(E,k,X){W=E,J=k,D=X,e.width=Math.floor(E*X),e.height=Math.floor(k*X),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(pt)},this.setViewport=function(E,k,X,q){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,k,X,q),et.viewport(w.copy(pt).multiplyScalar(D).round())},this.getScissor=function(E){return E.copy(Pt)},this.setScissor=function(E,k,X,q){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,k,X,q),et.scissor(I.copy(Pt).multiplyScalar(D).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(E){et.setScissorTest(Ot=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,X=!0){let q=0;if(E){let H=!1;if(C!==null){const dt=C.texture.format;H=dt===Dl||dt===Ll||dt===Pl}if(H){const dt=C.texture.type,At=dt===Gn||dt===Wi||dt===lr||dt===cr||dt===Al||dt===Rl,zt=Dt.getClearColor(),It=Dt.getClearAlpha(),jt=zt.r,ee=zt.g,Vt=zt.b;At?(g[0]=jt,g[1]=ee,g[2]=Vt,g[3]=It,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=jt,v[1]=ee,v[2]=Vt,v[3]=It,L.clearBufferiv(L.COLOR,0,v))}else q|=L.COLOR_BUFFER_BIT}k&&(q|=L.DEPTH_BUFFER_BIT),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Dt.dispose(),Z.dispose(),wt.dispose(),ot.dispose(),Qt.dispose(),Kt.dispose(),G.dispose(),Tt.dispose(),se.dispose(),Y.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",In),vt.removeEventListener("sessionend",Jl),Si.stop()};function Mt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=ft.autoReset,k=Ft.enabled,X=Ft.autoUpdate,q=Ft.needsUpdate,H=Ft.type;F(),ft.autoReset=E,Ft.enabled=k,Ft.autoUpdate=X,Ft.needsUpdate=q,Ft.type=H}function ut(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function rt(E){const k=E.target;k.removeEventListener("dispose",rt),Bt(k)}function Bt(E){ie(E),ot.remove(E)}function ie(E){const k=ot.get(E).programs;k!==void 0&&(k.forEach(function(X){Y.releaseProgram(X)}),E.isShaderMaterial&&Y.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,X,q,H,dt){k===null&&(k=yt);const At=H.isMesh&&H.matrixWorld.determinant()<0,zt=qu(E,k,X,q,H);et.setMaterial(q,At);let It=X.index,jt=1;if(q.wireframe===!0){if(It=b.getWireframeAttribute(X),It===void 0)return;jt=2}const ee=X.drawRange,Vt=X.attributes.position;let he=ee.start*jt,Me=(ee.start+ee.count)*jt;dt!==null&&(he=Math.max(he,dt.start*jt),Me=Math.min(Me,(dt.start+dt.count)*jt)),It!==null?(he=Math.max(he,0),Me=Math.min(Me,It.count)):Vt!=null&&(he=Math.max(he,0),Me=Math.min(Me,Vt.count));const De=Me-he;if(De<0||De===1/0)return;Tt.setup(H,q,zt,X,It);let we,be=Rt;if(It!==null&&(we=R.get(It),be=te,be.setIndex(we)),H.isMesh)q.wireframe===!0?(et.setLineWidth(q.wireframeLinewidth*j()),be.setMode(L.LINES)):be.setMode(L.TRIANGLES);else if(H.isLine){let $t=q.linewidth;$t===void 0&&($t=1),et.setLineWidth($t*j()),H.isLineSegments?be.setMode(L.LINES):H.isLineLoop?be.setMode(L.LINE_LOOP):be.setMode(L.LINE_STRIP)}else H.isPoints?be.setMode(L.POINTS):H.isSprite&&be.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))be.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const $t=H._multiDrawStarts,Ce=H._multiDrawCounts,de=H._multiDrawCount,on=It?R.get(It).bytesPerElement:1,Ki=ot.get(q).currentProgram.getUniforms();for(let ln=0;ln<de;ln++)Ki.setValue(L,"_gl_DrawID",ln),be.render($t[ln]/on,Ce[ln])}else if(H.isInstancedMesh)be.renderInstances(he,De,H.count);else if(X.isInstancedBufferGeometry){const $t=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ce=Math.min(X.instanceCount,$t);be.renderInstances(he,De,Ce)}else be.render(he,De)};function Ee(E,k,X){E.transparent===!0&&E.side===je&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,yr(E,k,X),E.side=yi,E.needsUpdate=!0,yr(E,k,X),E.side=je):yr(E,k,X)}this.compile=function(E,k,X=null){X===null&&(X=E),p=wt.get(X),p.init(k),y.push(p),X.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==X&&E.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const q=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const dt=H.material;if(dt)if(Array.isArray(dt))for(let At=0;At<dt.length;At++){const zt=dt[At];Ee(zt,X,H),q.add(zt)}else Ee(dt,X,H),q.add(dt)}),p=y.pop(),q},this.compileAsync=function(E,k,X=null){const q=this.compile(E,k,X);return new Promise(H=>{function dt(){if(q.forEach(function(At){ot.get(At).currentProgram.isReady()&&q.delete(At)}),q.size===0){H(E);return}setTimeout(dt,10)}st.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ge=null;function Wn(E){ge&&ge(E)}function In(){Si.stop()}function Jl(){Si.start()}const Si=new yu;Si.setAnimationLoop(Wn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(E){ge=E,vt.setAnimationLoop(E),E===null?Si.stop():Si.start()},vt.addEventListener("sessionstart",In),vt.addEventListener("sessionend",Jl),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(k),k=vt.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,k,C),p=wt.get(E,y.length),p.init(k),y.push(p),it.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Xt.setFromProjectionMatrix(it,Bn,k.reversedDepth),K=this.localClippingEnabled,qt=gt.init(this.clippingPlanes,K),m=Z.get(E,M.length),m.init(),M.push(m),vt.enabled===!0&&vt.isPresenting===!0){const dt=x.xr.getDepthSensingMesh();dt!==null&&Ca(dt,k,-1/0,x.sortObjects)}Ca(E,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(nt,tt),Yt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Yt&&Dt.addToRenderList(m,E),this.info.render.frame++,qt===!0&&gt.beginShadows();const X=p.state.shadowsArray;Ft.render(X,E,k),qt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,H=m.transmissive;if(p.setupLights(),k.isArrayCamera){const dt=k.cameras;if(H.length>0)for(let At=0,zt=dt.length;At<zt;At++){const It=dt[At];Ql(q,H,E,It)}Yt&&Dt.render(E);for(let At=0,zt=dt.length;At<zt;At++){const It=dt[At];jl(m,E,It,It.viewport)}}else H.length>0&&Ql(q,H,E,k),Yt&&Dt.render(E),jl(m,E,k);C!==null&&P===0&&(mt.updateMultisampleRenderTarget(C),mt.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(x,E,k),Tt.resetDefaultState(),_=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],qt===!0&&gt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ca(E,k,X,q){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Xt.intersectsSprite(E)){q&&Et.setFromMatrixPosition(E.matrixWorld).applyMatrix4(it);const At=G.update(E),zt=E.material;zt.visible&&m.push(E,At,zt,X,Et.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Xt.intersectsObject(E))){const At=G.update(E),zt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Et.copy(E.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Et.copy(At.boundingSphere.center)),Et.applyMatrix4(E.matrixWorld).applyMatrix4(it)),Array.isArray(zt)){const It=At.groups;for(let jt=0,ee=It.length;jt<ee;jt++){const Vt=It[jt],he=zt[Vt.materialIndex];he&&he.visible&&m.push(E,At,he,X,Et.z,Vt)}}else zt.visible&&m.push(E,At,zt,X,Et.z,null)}}const dt=E.children;for(let At=0,zt=dt.length;At<zt;At++)Ca(dt[At],k,X,q)}function jl(E,k,X,q){const H=E.opaque,dt=E.transmissive,At=E.transparent;p.setupLightsView(X),qt===!0&&gt.setGlobalState(x.clippingPlanes,X),q&&et.viewport(w.copy(q)),H.length>0&&Mr(H,k,X),dt.length>0&&Mr(dt,k,X),At.length>0&&Mr(At,k,X),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Ql(E,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Ln(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?ei:Gn,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const dt=p.state.transmissionRenderTarget[q.id],At=q.viewport||w;dt.setSize(At.z*x.transmissionResolutionScale,At.w*x.transmissionResolutionScale);const zt=x.getRenderTarget(),It=x.getActiveCubeFace(),jt=x.getActiveMipmapLevel();x.setRenderTarget(dt),x.getClearColor(z),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Yt&&Dt.render(X);const ee=x.toneMapping;x.toneMapping=_i;const Vt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),qt===!0&&gt.setGlobalState(x.clippingPlanes,q),Mr(E,X,q),mt.updateMultisampleRenderTarget(dt),mt.updateRenderTargetMipmap(dt),st.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Me=0,De=k.length;Me<De;Me++){const we=k[Me],be=we.object,$t=we.geometry,Ce=we.material,de=we.group;if(Ce.side===je&&be.layers.test(q.layers)){const on=Ce.side;Ce.side=tn,Ce.needsUpdate=!0,tc(be,X,q,$t,Ce,de),Ce.side=on,Ce.needsUpdate=!0,he=!0}}he===!0&&(mt.updateMultisampleRenderTarget(dt),mt.updateRenderTargetMipmap(dt))}x.setRenderTarget(zt,It,jt),x.setClearColor(z,V),Vt!==void 0&&(q.viewport=Vt),x.toneMapping=ee}function Mr(E,k,X){const q=k.isScene===!0?k.overrideMaterial:null;for(let H=0,dt=E.length;H<dt;H++){const At=E[H],zt=At.object,It=At.geometry,jt=At.group;let ee=At.material;ee.allowOverride===!0&&q!==null&&(ee=q),zt.layers.test(X.layers)&&tc(zt,k,X,It,ee,jt)}}function tc(E,k,X,q,H,dt){E.onBeforeRender(x,k,X,q,H,dt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(x,k,X,q,E,dt),H.transparent===!0&&H.side===je&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,x.renderBufferDirect(X,k,q,H,E,dt),H.side=yi,H.needsUpdate=!0,x.renderBufferDirect(X,k,q,H,E,dt),H.side=je):x.renderBufferDirect(X,k,q,H,E,dt),E.onAfterRender(x,k,X,q,H,dt)}function yr(E,k,X){k.isScene!==!0&&(k=yt);const q=ot.get(E),H=p.state.lights,dt=p.state.shadowsArray,At=H.state.version,zt=Y.getParameters(E,H.state,dt,k,X),It=Y.getProgramCacheKey(zt);let jt=q.programs;q.environment=E.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(E.isMeshStandardMaterial?Kt:Qt).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,jt===void 0&&(E.addEventListener("dispose",rt),jt=new Map,q.programs=jt);let ee=jt.get(It);if(ee!==void 0){if(q.currentProgram===ee&&q.lightsStateVersion===At)return nc(E,zt),ee}else zt.uniforms=Y.getUniforms(E),E.onBeforeCompile(zt,x),ee=Y.acquireProgram(zt,It),jt.set(It,ee),q.uniforms=zt.uniforms;const Vt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=gt.uniform),nc(E,zt),q.needsLights=$u(E),q.lightsStateVersion=At,q.needsLights&&(Vt.ambientLightColor.value=H.state.ambient,Vt.lightProbe.value=H.state.probe,Vt.directionalLights.value=H.state.directional,Vt.directionalLightShadows.value=H.state.directionalShadow,Vt.spotLights.value=H.state.spot,Vt.spotLightShadows.value=H.state.spotShadow,Vt.rectAreaLights.value=H.state.rectArea,Vt.ltc_1.value=H.state.rectAreaLTC1,Vt.ltc_2.value=H.state.rectAreaLTC2,Vt.pointLights.value=H.state.point,Vt.pointLightShadows.value=H.state.pointShadow,Vt.hemisphereLights.value=H.state.hemi,Vt.directionalShadowMap.value=H.state.directionalShadowMap,Vt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Vt.spotShadowMap.value=H.state.spotShadowMap,Vt.spotLightMatrix.value=H.state.spotLightMatrix,Vt.spotLightMap.value=H.state.spotLightMap,Vt.pointShadowMap.value=H.state.pointShadowMap,Vt.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=ee,q.uniformsList=null,ee}function ec(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=ca.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function nc(E,k){const X=ot.get(E);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function qu(E,k,X,q,H){k.isScene!==!0&&(k=yt),mt.resetTextureUnits();const dt=k.fog,At=q.isMeshStandardMaterial?k.environment:null,zt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Rs,It=(q.isMeshStandardMaterial?Kt:Qt).get(q.envMap||At),jt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ee=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Vt=!!X.morphAttributes.position,he=!!X.morphAttributes.normal,Me=!!X.morphAttributes.color;let De=_i;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(De=x.toneMapping);const we=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,be=we!==void 0?we.length:0,$t=ot.get(q),Ce=p.state.lights;if(qt===!0&&(K===!0||E!==S)){const Ze=E===S&&q.id===_;gt.setState(q,E,Ze)}let de=!1;q.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ce.state.version||$t.outputColorSpace!==zt||H.isBatchedMesh&&$t.batching===!1||!H.isBatchedMesh&&$t.batching===!0||H.isBatchedMesh&&$t.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&$t.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&$t.instancing===!1||!H.isInstancedMesh&&$t.instancing===!0||H.isSkinnedMesh&&$t.skinning===!1||!H.isSkinnedMesh&&$t.skinning===!0||H.isInstancedMesh&&$t.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&$t.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&$t.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&$t.instancingMorph===!1&&H.morphTexture!==null||$t.envMap!==It||q.fog===!0&&$t.fog!==dt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==gt.numPlanes||$t.numIntersection!==gt.numIntersection)||$t.vertexAlphas!==jt||$t.vertexTangents!==ee||$t.morphTargets!==Vt||$t.morphNormals!==he||$t.morphColors!==Me||$t.toneMapping!==De||$t.morphTargetsCount!==be)&&(de=!0):(de=!0,$t.__version=q.version);let on=$t.currentProgram;de===!0&&(on=yr(q,k,H));let Ki=!1,ln=!1,ks=!1;const Pe=on.getUniforms(),gn=$t.uniforms;if(et.useProgram(on.program)&&(Ki=!0,ln=!0,ks=!0),q.id!==_&&(_=q.id,ln=!0),Ki||S!==E){et.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pe.setValue(L,"projectionMatrix",E.projectionMatrix),Pe.setValue(L,"viewMatrix",E.matrixWorldInverse);const en=Pe.map.cameraPosition;en!==void 0&&en.setValue(L,_t.setFromMatrixPosition(E.matrixWorld)),$.logarithmicDepthBuffer&&Pe.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Pe.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,ln=!0,ks=!0)}if(H.isSkinnedMesh){Pe.setOptional(L,H,"bindMatrix"),Pe.setOptional(L,H,"bindMatrixInverse");const Ze=H.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Pe.setValue(L,"boneTexture",Ze.boneTexture,mt))}H.isBatchedMesh&&(Pe.setOptional(L,H,"batchingTexture"),Pe.setValue(L,"batchingTexture",H._matricesTexture,mt),Pe.setOptional(L,H,"batchingIdTexture"),Pe.setValue(L,"batchingIdTexture",H._indirectTexture,mt),Pe.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&Pe.setValue(L,"batchingColorTexture",H._colorsTexture,mt));const vn=X.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&ct.update(H,X,on),(ln||$t.receiveShadow!==H.receiveShadow)&&($t.receiveShadow=H.receiveShadow,Pe.setValue(L,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(gn.envMap.value=It,gn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(gn.envMapIntensity.value=k.environmentIntensity),ln&&(Pe.setValue(L,"toneMappingExposure",x.toneMappingExposure),$t.needsLights&&Yu(gn,ks),dt&&q.fog===!0&&at.refreshFogUniforms(gn,dt),at.refreshMaterialUniforms(gn,q,D,J,p.state.transmissionRenderTarget[E.id]),ca.upload(L,ec($t),gn,mt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ca.upload(L,ec($t),gn,mt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Pe.setValue(L,"center",H.center),Pe.setValue(L,"modelViewMatrix",H.modelViewMatrix),Pe.setValue(L,"normalMatrix",H.normalMatrix),Pe.setValue(L,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ze=q.uniformsGroups;for(let en=0,Pa=Ze.length;en<Pa;en++){const bi=Ze[en];se.update(bi,on),se.bind(bi,on)}}return on}function Yu(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function $u(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,k,X){const q=ot.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ot.get(E.texture).__webglTexture=k,ot.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const X=ot.get(E);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};const Zu=L.createFramebuffer();this.setRenderTarget=function(E,k=0,X=0){C=E,A=k,P=X;let q=!0,H=null,dt=!1,At=!1;if(E){const It=ot.get(E);if(It.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(It.__webglFramebuffer===void 0)mt.setupRenderTarget(E);else if(It.__hasExternalTextures)mt.rebindTextures(E,ot.get(E.texture).__webglTexture,ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Vt=E.depthTexture;if(It.__boundDepthTexture!==Vt){if(Vt!==null&&ot.has(Vt)&&(E.width!==Vt.image.width||E.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(E)}}const jt=E.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(At=!0);const ee=ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ee[k])?H=ee[k][X]:H=ee[k],dt=!0):E.samples>0&&mt.useMultisampledRTT(E)===!1?H=ot.get(E).__webglMultisampledFramebuffer:Array.isArray(ee)?H=ee[X]:H=ee,w.copy(E.viewport),I.copy(E.scissor),N=E.scissorTest}else w.copy(pt).multiplyScalar(D).floor(),I.copy(Pt).multiplyScalar(D).floor(),N=Ot;if(X!==0&&(H=Zu),et.bindFramebuffer(L.FRAMEBUFFER,H)&&q&&et.drawBuffers(E,H),et.viewport(w),et.scissor(I),et.setScissorTest(N),dt){const It=ot.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,It.__webglTexture,X)}else if(At){const It=k;for(let jt=0;jt<E.textures.length;jt++){const ee=ot.get(E.textures[jt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+jt,ee.__webglTexture,X,It)}}else if(E!==null&&X!==0){const It=ot.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,It.__webglTexture,X)}_=-1},this.readRenderTargetPixels=function(E,k,X,q,H,dt,At,zt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It){et.bindFramebuffer(L.FRAMEBUFFER,It);try{const jt=E.textures[zt],ee=jt.format,Vt=jt.type;if(!$.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-q&&X>=0&&X<=E.height-H&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+zt),L.readPixels(k,X,q,H,kt.convert(ee),kt.convert(Vt),dt))}finally{const jt=C!==null?ot.get(C).__webglFramebuffer:null;et.bindFramebuffer(L.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(E,k,X,q,H,dt,At,zt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It)if(k>=0&&k<=E.width-q&&X>=0&&X<=E.height-H){et.bindFramebuffer(L.FRAMEBUFFER,It);const jt=E.textures[zt],ee=jt.format,Vt=jt.type;if(!$.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,he),L.bufferData(L.PIXEL_PACK_BUFFER,dt.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+zt),L.readPixels(k,X,q,H,kt.convert(ee),kt.convert(Vt),0);const Me=C!==null?ot.get(C).__webglFramebuffer:null;et.bindFramebuffer(L.FRAMEBUFFER,Me);const De=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Nf(L,De,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,he),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,dt),L.deleteBuffer(he),L.deleteSync(De),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,X=0){const q=Math.pow(2,-X),H=Math.floor(E.image.width*q),dt=Math.floor(E.image.height*q),At=k!==null?k.x:0,zt=k!==null?k.y:0;mt.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,At,zt,H,dt),et.unbindTexture()};const Ku=L.createFramebuffer(),Ju=L.createFramebuffer();this.copyTextureToTexture=function(E,k,X=null,q=null,H=0,dt=null){dt===null&&(H!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=H,H=0):dt=0);let At,zt,It,jt,ee,Vt,he,Me,De;const we=E.isCompressedTexture?E.mipmaps[dt]:E.image;if(X!==null)At=X.max.x-X.min.x,zt=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,jt=X.min.x,ee=X.min.y,Vt=X.isBox3?X.min.z:0;else{const vn=Math.pow(2,-H);At=Math.floor(we.width*vn),zt=Math.floor(we.height*vn),E.isDataArrayTexture?It=we.depth:E.isData3DTexture?It=Math.floor(we.depth*vn):It=1,jt=0,ee=0,Vt=0}q!==null?(he=q.x,Me=q.y,De=q.z):(he=0,Me=0,De=0);const be=kt.convert(k.format),$t=kt.convert(k.type);let Ce;k.isData3DTexture?(mt.setTexture3D(k,0),Ce=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(mt.setTexture2DArray(k,0),Ce=L.TEXTURE_2D_ARRAY):(mt.setTexture2D(k,0),Ce=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);const de=L.getParameter(L.UNPACK_ROW_LENGTH),on=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ki=L.getParameter(L.UNPACK_SKIP_PIXELS),ln=L.getParameter(L.UNPACK_SKIP_ROWS),ks=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,we.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,we.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,jt),L.pixelStorei(L.UNPACK_SKIP_ROWS,ee),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Vt);const Pe=E.isDataArrayTexture||E.isData3DTexture,gn=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const vn=ot.get(E),Ze=ot.get(k),en=ot.get(vn.__renderTarget),Pa=ot.get(Ze.__renderTarget);et.bindFramebuffer(L.READ_FRAMEBUFFER,en.__webglFramebuffer),et.bindFramebuffer(L.DRAW_FRAMEBUFFER,Pa.__webglFramebuffer);for(let bi=0;bi<It;bi++)Pe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ot.get(E).__webglTexture,H,Vt+bi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ot.get(k).__webglTexture,dt,De+bi)),L.blitFramebuffer(jt,ee,At,zt,he,Me,At,zt,L.DEPTH_BUFFER_BIT,L.NEAREST);et.bindFramebuffer(L.READ_FRAMEBUFFER,null),et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||ot.has(E)){const vn=ot.get(E),Ze=ot.get(k);et.bindFramebuffer(L.READ_FRAMEBUFFER,Ku),et.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ju);for(let en=0;en<It;en++)Pe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vn.__webglTexture,H,Vt+en):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vn.__webglTexture,H),gn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ze.__webglTexture,dt,De+en):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ze.__webglTexture,dt),H!==0?L.blitFramebuffer(jt,ee,At,zt,he,Me,At,zt,L.COLOR_BUFFER_BIT,L.NEAREST):gn?L.copyTexSubImage3D(Ce,dt,he,Me,De+en,jt,ee,At,zt):L.copyTexSubImage2D(Ce,dt,he,Me,jt,ee,At,zt);et.bindFramebuffer(L.READ_FRAMEBUFFER,null),et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else gn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Ce,dt,he,Me,De,At,zt,It,be,$t,we.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Ce,dt,he,Me,De,At,zt,It,be,we.data):L.texSubImage3D(Ce,dt,he,Me,De,At,zt,It,be,$t,we):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,dt,he,Me,At,zt,be,$t,we.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,dt,he,Me,we.width,we.height,be,we.data):L.texSubImage2D(L.TEXTURE_2D,dt,he,Me,At,zt,be,$t,we);L.pixelStorei(L.UNPACK_ROW_LENGTH,de),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,on),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ki),L.pixelStorei(L.UNPACK_SKIP_ROWS,ln),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ks),dt===0&&k.generateMipmaps&&L.generateMipmap(Ce),et.unbindTexture()},this.initRenderTarget=function(E){ot.get(E).__webglFramebuffer===void 0&&mt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?mt.setTextureCube(E,0):E.isData3DTexture?mt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?mt.setTexture2DArray(E,0):mt.setTexture2D(E,0),et.unbindTexture()},this.resetState=function(){A=0,P=0,C=null,et.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const ha={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Bs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Fv=new Gl(-1,1,1,-1,0,1);class zv extends Fe{constructor(){super(),this.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _e([0,2,0,0,2,0],2))}}const Ov=new zv;class Wl{constructor(t){this._mesh=new Ht(Ov,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Fv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Bv extends Bs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=dr.clone(t.uniforms),this.material=new Ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Wl(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class fh extends Bs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class kv extends Bs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Hv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new lt);this._width=i.width,this._height=i.height,e=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bv(ha),this.copyPass.material.blending=ti,this.clock=new jd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}fh!==void 0&&(a instanceof fh?i=!0:a instanceof kv&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Gv extends Bs{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const Vv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Is extends Bs{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new xt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(r,a,{type:ei}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Ln(r,a,{type:ei});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Ln(r,a,{type:ei});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=Vv;this.highPassUniforms=dr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ye({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new lt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dr.clone(ha.uniforms),this.blendMaterial=new Ye({uniforms:this.copyUniforms,vertexShader:ha.vertexShader,fragmentShader:ha.fragmentShader,blending:Gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xt,this._oldClearAlpha=1,this._basic=new kn,this._fsQuad=new Wl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new lt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Is.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Is.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Is.BlurDirectionX=new lt(1,0);Is.BlurDirectionY=new lt(0,1);const jr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Wv extends Bs{constructor(){super(),this.uniforms=dr.clone(jr.uniforms),this.material=new Xd({name:jr.name,uniforms:this.uniforms,vertexShader:jr.vertexShader,fragmentShader:jr.fragmentShader}),this._fsQuad=new Wl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},fe.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ih?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Tl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Fh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function va(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Fe;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=dh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);const g=dh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function dh(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ue(a,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Gt={size:2800,driveRadius:980,hub:{x:-15,z:28},village:{x:468,z:-168,radius:96},chateau:{x:-312,z:-352},lake:{x:-112,z:364,radius:58}},Hn=[{id:"lavenderA",type:"lavender",name:"Plateau de Lavande",x:-350,z:62,w:176,d:112,rot:.1},{id:"lavenderB",type:"lavender",name:"Champs Mauves",x:-108,z:252,w:146,d:80,rot:-.06},{id:"vineyardA",type:"vineyard",name:"Clos des Lumières",x:306,z:48,w:162,d:122,rot:.05},{id:"sunflower",type:"sunflower",name:"Champ de Tournesols",x:172,z:304,w:120,d:78,rot:-.08}],Xv=[{x:210,z:455,w:190,d:100,rot:.15,color:"#c8a152"},{x:-420,z:420,w:190,d:120,rot:-.2,color:"#b89345"},{x:655,z:310,w:150,d:120,rot:.25,color:"#c7ad62"},{x:60,z:620,w:220,d:130,rot:.05,color:"#7d8a41"},{x:-650,z:280,w:130,d:170,rot:.1,color:"#bca258"},{x:-170,z:-520,w:170,d:100,rot:.3,color:"#8b8b4c"},{x:440,z:520,w:160,d:95,rot:-.1,color:"#ba9c52"}],wa=[{id:"circuit",name:"Route des Lavandes",closed:!0,width:11,surface:"asphalt",points:[[10,118],[-60,128],[-132,110],[-186,62],[-202,0],[-170,-58],[-110,-92],[-40,-96],[35,-112],[112,-112],[170,-72],[188,-10],[170,55],[110,100]]},{id:"grand",name:"Route de la Vallée",closed:!0,width:11.5,surface:"asphalt",points:[[50,125],[140,165],[250,205],[380,225],[510,190],[600,110],[630,0],[610,-90],[545,-160],[455,-185],[360,-215],[250,-265],[120,-300],[-20,-320],[-150,-320],[-270,-290],[-380,-240],[-470,-160],[-520,-40],[-505,80],[-440,160],[-340,200],[-220,205],[-120,185],[-40,150]]},{id:"hill",name:"Route du Mont",closed:!1,width:9.5,surface:"asphalt",points:[[78,-112],[64,-160],[22,-205],[-28,-252],[-18,-300],[18,-350],[78,-405],[100,-475],[62,-545],[-8,-598],[-42,-660],[-8,-720],[52,-770],[58,-840]]},{id:"drive",name:"Allée du Château",closed:!1,width:7,surface:"gravel",points:[[-283,-286],[-290,-305],[-300,-325],[-312,-342]]}],pn=[{id:"lavender-circuit",name:"Lavender Circuit",tag:"ROAD RACING",type:"circuit",route:"circuit",laps:2,rivals:3,startAnchor:[10,118],icon:"circuit",accent:"#ffd24a",reward:3500,desc:"Two laps of the classic lavender loop. Fast sweepers, a tight village-free rhythm and a festival crowd waiting on the start straight.",carClass:"A 800"},{id:"village-sprint",name:"Village Sprint",tag:"SPRINT",type:"sprint",route:"grand",laps:1,rivals:3,startAnchor:[50,125],endAnchor:[350,-220],icon:"sprint",accent:"#ff8b4a",reward:4200,desc:"Launch from the Festival and blast east through sunflowers and vineyards before threading the stone streets of Lumière.",carClass:"A 800"},{id:"vineyard-rush",name:"Vineyard Rush",tag:"SPRINT",type:"sprint",route:"grand",laps:1,rivals:3,startAnchor:[380,225],endAnchor:[-255,-298],icon:"sprint",accent:"#ffb347",reward:5e3,desc:"A high-speed dash from the vineyards, through the village and across the northern ridge to the gates of the Château.",carClass:"A 800"},{id:"mont-ventoux",name:"Mont Ventoux Hillclimb",tag:"HILLCLIMB",type:"hillclimb",route:"hill",laps:1,rivals:0,startAnchor:[64,-160],endAnchor:[58,-835],icon:"hill",accent:"#d7a4ff",reward:3e3,desc:"A solitary charge up the mountain road. Carry speed through the switchbacks and beat the clock to earn gold.",carClass:"TIME ATTACK",targets:{gold:52,silver:62,bronze:76}},{id:"lavender-drift",name:"Lavender Drift",tag:"DRIFT ZONE",type:"drift",route:"circuit",laps:1,rivals:0,startAnchor:[-190,52],endAnchor:[-28,-98],icon:"drift",accent:"#ff6ba8",reward:2800,desc:"Slide through the sweeping curves west of the Festival. Hold a clean angle, string drifts together and bank 28,000 points for gold.",carClass:"STYLE",duration:65,targets:{gold:28e3,silver:16e3,bronze:8e3}},{id:"vallee-speed",name:"Vallée Speed Zone",tag:"SPEED ZONE",type:"speed",route:"grand",laps:1,rivals:0,startAnchor:[140,165],endAnchor:[600,110],icon:"speed",accent:"#4ad9ff",reward:2600,desc:"Flat out from the Festival through the southern sweepers. Average 138 km/h across the zone to take gold.",carClass:"SPEED",targets:{gold:138,silver:120,bronze:102}}],qv={player:{name:"DH GT 512",color:1525704,stripe:16052712,accent:14956335}},wu=[{x:-15,z:28,r:205,name:"Festival de la Lumière"},{x:-350,z:62,r:220,name:"Plateau de Lavande"},{x:306,z:48,r:220,name:"Clos des Lumières"},{x:468,z:-168,r:145,name:"Lumière-sur-Vallée"},{x:-312,z:-352,r:170,name:"Château d’Aurore"},{x:-112,z:364,r:150,name:"Lac des Reflets"},{x:30,z:-560,r:260,name:"Mont Ventoux"}],Nt=(n,t,e)=>Math.min(e,Math.max(t,n)),ue=(n,t,e)=>n+(t-n)*e,Re=(n,t,e)=>{const i=Nt((e-n)/(t-n),0,1);return i*i*(3-2*i)},Ae=(n,t,e,i)=>ue(n,t,1-Math.exp(-e*i)),Ve=Math.PI*2;function qi(n,t){let e=(t-n)%Ve;return e>Math.PI&&(e-=Ve),e<-Math.PI&&(e+=Ve),e}function mn(n){let t=n>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Qr(n,t){let e=Math.imul(n,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),e^=e>>>16,(e>>>0)/4294967296}function Au(n,t){const e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r),l=Qr(e,i),c=Qr(e+1,i),h=Qr(e,i+1),u=Qr(e+1,i+1);return ue(ue(l,c,a),ue(h,u,a),o)}function Pn(n,t,e=4,i=2.03,s=.5){let r=.5,a=1,o=0,l=0;for(let c=0;c<e;c++)o+=r*Au(n*a,t*a),l+=r,r*=s,a*=i;return o/l}function Ss(n){if(n==null||!isFinite(n))return"--:--.---";const t=Math.floor(n/60),e=Math.floor(n%60),i=Math.floor(n%1*1e3);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}.${String(i).padStart(3,"0")}`}function xr(n){if(n==null||!isFinite(n))return"--";const t=Math.floor(n/60),e=(n%60).toFixed(2).padStart(5,"0");return t>0?`${t}:${e}`:`${e}s`}function xa(n){return Math.round(n).toLocaleString("en-US")}function _a(n,t){let e=4.2*Math.sin(n*.0041+1.3)*Math.cos(t*.0037-.5)+2.8*Math.sin((n+t)*.0029+.7)+(Pn(n*.0042+11.3,t*.0042+4.7,4)-.5)*11;const i=Re(300,1180,-t);e+=Math.pow(i,1.65)*108+i*28*(Pn(n*.0026+3.1,t*.0026+8.2,4)-.25);const s=Re(560,1250,t);e+=s*s*74+s*16*Pn(n*.003+2,t*.003,3);const r=Re(690,1280,Math.abs(n));return e+=r*r*64+r*18*Pn(n*.003+7,t*.003+3,3),e+=Re(-140,-520,t)*Re(-120,-420,n)*-4,e+1}Hn.forEach(n=>{n.base=_a(n.x,n.z)});function Aa(n,t,e){const i=t-n.x,s=e-n.z,r=Math.cos(n.rot),a=Math.sin(n.rot);return{u:i*r+s*a,v:-i*a+s*r}}function mo(n,t,e,i,s,r,a,o){const l=Math.hypot(t-i,e-s),c=1-Re(r,r+a,l);return ue(n,o,c)}const go={hub:.6,village:_a(Gt.village.x,Gt.village.z-8),chateau:_a(Gt.chateau.x-10,Gt.chateau.z+6)};function ne(n,t){let e=_a(n,t);e=mo(e,n,t,Gt.hub.x,Gt.hub.z,150,110,go.hub),e=mo(e,n,t,Gt.village.x,Gt.village.z,Gt.village.radius*.72,85,go.village),e=mo(e,n,t,Gt.chateau.x,Gt.chateau.z,46,55,go.chateau);for(const s of Hn){const{u:r,v:a}=Aa(s,n,t),o=Math.abs(r)-s.w/2,l=Math.abs(a)-s.d/2,c=Math.max(o,l);if(c<26){const h=1-Re(0,26,c),u=r*.008*Math.sin(s.rot)+a*.004*Math.sin(s.rot+1.2);e=ue(e,s.base+.25+u,h)}}const i=Math.hypot(n-Gt.lake.x,t-Gt.lake.z);if(i<Gt.lake.radius+42){const s=1-Re(Gt.lake.radius-8,Gt.lake.radius+38,i);e=ue(e,-4.2+Re(Gt.lake.radius-18,Gt.lake.radius+24,i)*2.2,s)}return e}function Yv(n,t,e=1.2){const i=ne(n+e,t)-ne(n-e,t),s=ne(n,t+e)-ne(n,t-e),r=-i,a=2*e,o=-s,l=Math.hypot(r,a,o);return{x:r/l,y:a/l,z:o/l}}function $v(n,t){if(Math.hypot(n-Gt.lake.x,t-Gt.lake.z)<Gt.lake.radius-2)return{type:"water",grip:.55,drag:2.8,rough:1.4};for(const i of Hn){const{u:s,v:r}=Aa(i,n,t);if(Math.abs(s)<=i.w/2+2&&Math.abs(r)<=i.d/2+2)return i.type==="lavender"?{type:"lavender",grip:.78,drag:.9,rough:1}:i.type==="vineyard"?{type:"vineyard",grip:.72,drag:1.2,rough:1.4}:{type:"field",grip:.7,drag:1.1,rough:1.2}}return{type:"grass",grip:.68,drag:1.35,rough:.9}}function Ru(n,t){for(const e of wu)if(Math.hypot(n-e.x,t-e.z)<e.r)return e.name;return"Vallée de Lumière"}function Zv(n,t){for(const e of Xv){const i=n-e.x,s=t-e.z,r=Math.cos(e.rot),a=Math.sin(e.rot),o=i*r+s*a,l=-i*a+s*r;if(Math.abs(o)<e.w/2&&Math.abs(l)<e.d/2)return e}return null}const vr='"Bebas Neue", "Arial Narrow", sans-serif',Vi='"Manrope", "Helvetica Neue", sans-serif';function ze(n,t,e,{repeat:i=!1,srgb:s=!0,anisotropy:r=8}={}){const a=document.createElement("canvas");a.width=n,a.height=t;const o=a.getContext("2d");e(o,n,t);const l=new fd(a);return s&&(l.colorSpace=sn),i&&(l.wrapS=As,l.wrapT=As),l.anisotropy=r,l.needsUpdate=!0,l}function Yi(n,t,e,i,s,r,a=[1,2.4],o=[.15,.5]){for(let l=0;l<s;l++){n.fillStyle=r[Math.floor(i()*r.length)],n.globalAlpha=o[0]+i()*(o[1]-o[0]);const c=a[0]+i()*(a[1]-a[0]);n.fillRect(i()*t,i()*e,c,c*(.5+i()))}n.globalAlpha=1}function Kv(){return ze(512,1024,(n,t,e)=>{const i=mn(11);n.fillStyle="#27292d",n.fillRect(0,0,t,e);for(const[a,o,l,c]of[[0,t,"#34373b",.5],[t*.22,t*.4,"#1c1e21",.35],[t*.6,t*.78,"#1c1e21",.35],[0,24,"#3a3b3c",.5],[t-24,t,"#3a3b3c",.5]])n.globalAlpha=c,n.fillStyle=l,n.fillRect(a,0,o-a,e);n.globalAlpha=1,Yi(n,t,e,i,26e3,["#4b4e52","#191b1e","#5d6064","#35383c"],[1,2.2],[.15,.55]),n.strokeStyle="rgba(12,13,15,0.5)",n.lineWidth=1.2;for(let a=0;a<8;a++){let o=i()*t,l=i()*e;n.beginPath(),n.moveTo(o,l);for(let c=0;c<7;c++)o+=(i()-.5)*34,l+=i()*26+5,n.lineTo(o,l);n.stroke()}const s=a=>{n.fillStyle="rgba(238,235,222,0.88)",n.fillRect(a,0,13,e),n.fillStyle="rgba(255,250,235,0.25)",n.fillRect(a+3,0,4,e)};s(14),s(t-27),n.fillStyle="rgba(240,236,222,0.92)",n.fillRect(t/2-7,48,14,352),n.fillStyle="rgba(255,252,240,0.45)",n.fillRect(t/2-2,48,4,352),Yi(n,t,e,i,5e3,["#2b2d30","#3a3c40"],[1,2],[.05,.3]);const r=n.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(0,0,0,0.22)"),r.addColorStop(.12,"rgba(0,0,0,0)"),r.addColorStop(.88,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,0.22)"),n.fillStyle=r,n.fillRect(0,0,t,e)},{repeat:!0})}function Jv(){return ze(512,512,(n,t,e)=>{const i=mn(47);n.fillStyle="#a58e6c",n.fillRect(0,0,t,e),Yi(n,t,e,i,18e3,["#d6c39f","#7b674d","#bfa883","#8e7a5e","#e6d6b5"],[1,3],[.25,.8]),n.globalAlpha=.35,n.fillStyle="#bca98a",n.fillRect(20,0,12,e),n.fillRect(t-32,0,12,e),n.globalAlpha=1},{repeat:!0})}function jv(){return ze(512,512,(n,t,e)=>{const i=mn(5);n.fillStyle="#deded6",n.fillRect(0,0,t,e),Yi(n,t,e,i,15e3,["#b9b9ad","#efefdf","#c8c7b5","#f6f3e2"],[2,8],[.08,.35]),Yi(n,t,e,i,9e3,["#a7a792","#f4f1dc"],[1,2.5],[.15,.45]),n.strokeStyle="rgba(120,125,95,0.18)",n.lineWidth=1;for(let s=0;s<1400;s++){const r=i()*t,a=i()*e;n.beginPath(),n.moveTo(r,a),n.lineTo(r+(i()-.5)*5,a-4-i()*5),n.stroke()}},{repeat:!0})}function Cu({seed:n,size:t=512,rows:e,bg:i,palette:s,highlight:r,flower:a=!0}){return ze(t,t,(o,l,c)=>{const h=mn(n);o.fillStyle=i[0],o.fillRect(0,0,l,c),Yi(o,l,c,h,6e3,i,[1,4],[.15,.55]);const u=c/e;for(let d=0;d<e;d++){const f=d*u;o.fillStyle="rgba(20,16,12,0.35)",o.fillRect(0,f+u*.78,l,u*.2);const g=a?u*.66:u*.8;o.fillStyle=s[0],o.fillRect(0,f+u*.18,l,g);for(let v=0;v<420;v++){const m=h()*l,p=f+u*.16+h()*g,M=(a?2.2:3.2)+h()*(a?5.5:5);o.fillStyle=s[Math.floor(h()*s.length)],o.globalAlpha=.35+h()*.55,o.beginPath(),a?o.ellipse(m,p,M*.55,M,h()*.8-.4,0,Math.PI*2):o.ellipse(m,p,M*1.6,M,0,0,Math.PI*2),o.fill()}if(o.globalAlpha=1,r){o.fillStyle=r,o.globalAlpha=.3;for(let v=0;v<90;v++)o.fillRect(h()*l,f+u*.18+h()*g*.5,4+h()*8,1.5);o.globalAlpha=1}}},{repeat:!0})}function Qv(){return Cu({seed:21,rows:9,bg:["#5f5646","#756a52","#4a4337","#8a7b5d"],palette:["#4e3786","#6b4bb0","#8e64d8","#a87ff0","#c19bff","#5d4199","#3f4a45","#5c7a52"],highlight:"#e3c8ff",flower:!0})}function tx(){return Cu({seed:33,rows:8,bg:["#8e7c61","#6f604c","#b09b78","#5c4f3e"],palette:["#324a22","#45642c","#5c7d34","#73933d","#2d3f22","#89a04b","#5e7a30"],highlight:"#b7d06a",flower:!1})}function ex(){return ze(512,512,(n,t,e)=>{const i=mn(51);n.fillStyle="#445b28",n.fillRect(0,0,t,e),Yi(n,t,e,i,5e3,["#385022","#577035","#2d401c","#6b7d3d"],[2,7],[.2,.6]);for(let s=0;s<9;s++){const r=(s+.5)*e/9;for(let a=0;a<52;a++){const o=(a+(i()-.5)*.5)*t/52,l=6+i()*6;n.fillStyle=i()>.5?"#4c742e":"#6a8f38",n.beginPath(),n.ellipse(o+(i()-.5)*16,r+10+i()*10,l*1.3,l*.6,i()*3,0,6.3),n.fill(),n.fillStyle=i()>.35?"#ffc928":"#ffb01f";for(let c=0;c<9;c++){const h=c/9*Math.PI*2;n.beginPath(),n.ellipse(o+Math.cos(h)*l*.8,r+Math.sin(h)*l*.8,l*.62,l*.34,h,0,6.3),n.fill()}n.fillStyle="#3b2612",n.beginPath(),n.arc(o,r,l*.55,0,6.3),n.fill(),n.fillStyle="#5c3c1a",n.beginPath(),n.arc(o-l*.1,r-l*.12,l*.3,0,6.3),n.fill()}}},{repeat:!0})}function nx(){return ze(256,256,(n,t,e)=>{const i=n.createRadialGradient(t/2,e/2,8,t/2,e/2,t/2);i.addColorStop(0,"rgba(255,255,255,0.9)"),i.addColorStop(.35,"rgba(255,245,230,0.45)"),i.addColorStop(.7,"rgba(255,235,215,0.1)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)})}function ix(){return ze(128,128,(n,t,e)=>{const i=n.createRadialGradient(t/2,e/2,2,t/2,e/2,t/2);i.addColorStop(0,"rgba(255,255,255,0.85)"),i.addColorStop(.4,"rgba(255,250,245,0.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)})}function sx(){return ze(256,256,(n,t,e)=>{const i=n.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);i.addColorStop(0,"rgba(255,245,220,1)"),i.addColorStop(.12,"rgba(255,220,160,0.75)"),i.addColorStop(.35,"rgba(255,170,90,0.22)"),i.addColorStop(.7,"rgba(255,130,70,0.05)"),i.addColorStop(1,"rgba(255,120,60,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)})}function rx(n=1){const t=[["#e63946","#f4f1e8","#1d4ed8","#ffd166","#f4f1e8","#2a9d8f"],["#ff8c42","#ffd166","#ef476f","#f7f3e8","#7b2cbf","#f4a261"],["#2ec4b6","#f1faee","#ff9f1c","#e71d36","#f1faee","#3a86ff"]],e=t[n%t.length];return ze(512,512,(i,s,r)=>{const a=e.length*2;for(let l=0;l<a;l++)i.fillStyle=e[l%e.length],i.fillRect(l*s/a,0,s/a+1,r);const o=i.createLinearGradient(0,0,0,r);o.addColorStop(0,"rgba(255,255,255,0.25)"),o.addColorStop(.45,"rgba(0,0,0,0)"),o.addColorStop(.8,"rgba(0,0,0,0.25)"),o.addColorStop(1,"rgba(0,0,0,0.45)"),i.fillStyle=o,i.fillRect(0,0,s,r),i.fillStyle="rgba(20,15,10,0.85)",i.fillRect(0,r*.16,s,5),i.fillRect(0,r*.82,s,4)})}function ax({lines:n,width:t=1024,height:e=256,bg:i="#0d1424",fg:s="#ffffff",accent:r="#ffd24a",stripe:a=!0,border:o=!0}){return ze(t,e,(l,c,h)=>{l.fillStyle=i,l.fillRect(0,0,c,h);const u=l.createLinearGradient(0,0,c,h);u.addColorStop(0,"rgba(255,255,255,0.10)"),u.addColorStop(.5,"rgba(255,255,255,0)"),u.addColorStop(1,"rgba(0,0,0,0.25)"),l.fillStyle=u,l.fillRect(0,0,c,h),a&&(l.fillStyle="#1d4ed8",l.fillRect(0,0,c*.045,h),l.fillStyle="#f4f1e8",l.fillRect(c*.045,0,c*.022,h),l.fillStyle="#e63946",l.fillRect(c*.067,0,c*.045,h)),o&&(l.strokeStyle=r,l.lineWidth=6,l.strokeRect(8,8,c-16,h-16)),l.textAlign="left",l.textBaseline="middle";const d=a?c*.14:c*.05;let f=h*(n.length>1?.3:.5);for(let g=0;g<n.length;g++){const v=n[g];if(l.font=`${v.italic?"italic ":""}${v.weight||400} ${v.size||80}px ${v.font||vr}`,l.fillStyle=v.color||s,v.spacing)try{l.letterSpacing=`${v.spacing}px`}catch{}l.fillText(v.text,d,f),f+=(v.size||80)*.92+(v.gap||0)}})}function ph(n,{bg:t="#1f4f9a",fg:e="#f7f5ef",border:i="#f7f5ef",width:s=512,height:r=256,font:a=72,arrow:o=!1}={}){return ze(s,r,(l,c,h)=>{l.fillStyle=t,l.fillRect(0,0,c,h),l.strokeStyle=i,l.lineWidth=10,l.strokeRect(10,10,c-20,h-20),l.fillStyle=e,l.textAlign="center",l.textBaseline="middle";const u=o?70:0;Array.isArray(n)||(n=[n]);const d=h*.8/n.length;n.forEach((f,g)=>{l.font=`${a}px ${Vi}`;let v=a;for(;l.measureText(f).width>c-70-u&&v>20;)v-=2,l.font=`700 ${v}px ${Vi}`;l.fillText(f,c/2-u/2,h*.1+d*(g+.5))}),o&&(l.beginPath(),l.moveTo(c-72,34),l.lineTo(c-30,h/2),l.lineTo(c-72,h-34),l.lineTo(c-72,h/2+24),l.lineTo(c-108,h/2+24),l.lineTo(c-108,h/2-24),l.lineTo(c-72,h/2-24),l.closePath(),l.fill())})}function ox(){return ze(1024,512,(n,t,e)=>{const i=n.createLinearGradient(0,0,t,e);i.addColorStop(0,"#0b2a6f"),i.addColorStop(.45,"#7a3fb8"),i.addColorStop(.75,"#ff7a45"),i.addColorStop(1,"#ffd166"),n.fillStyle=i,n.fillRect(0,0,t,e),n.fillStyle="rgba(255,240,190,0.9)",n.beginPath(),n.arc(t*.72,e*.62,130,0,6.3),n.fill(),n.fillStyle="rgba(20,12,50,0.55)",n.beginPath(),n.moveTo(0,e),n.lineTo(0,e*.78),n.quadraticCurveTo(t*.2,e*.5,t*.45,e*.76),n.quadraticCurveTo(t*.65,e*.92,t,e*.66),n.lineTo(t,e),n.fill(),n.textAlign="left",n.fillStyle="#ffffff",n.font=`900 92px ${vr}`,n.fillText("DRIVING HORIZONS",46,110),n.font=`900 170px ${vr}`,n.fillStyle="#ffe08a",n.fillText("FRANCE",42,270),n.font=`700 34px ${Vi}`,n.fillStyle="rgba(255,255,255,0.9)",n.fillText("FESTIVAL DE LA LUMIÈRE  ·  LIVE NOW",48,330),n.fillStyle="#1d4ed8",n.fillRect(46,360,60,18),n.fillStyle="#f4f1e8",n.fillRect(106,360,60,18),n.fillStyle="#e63946",n.fillRect(166,360,60,18)})}function Js({centerX:n,centerZ:t,width:e,depth:i,maxHeight:s,seed:r,rotY:a=0,snow:o=.62,cols:l=84,rows:c=14}){const h=new Ge(e,i,l,c);h.rotateX(-Math.PI/2);const u=h.attributes.position,d=new Float32Array(u.count*3),f=new xt,g=new xt(3820373),v=new xt(5660780),m=new xt(8354951),p=new xt(15791359),M=r*13.7;for(let T=0;T<u.count;T++){const A=u.getX(T),P=u.getZ(T),C=A/(e/2);let _=.5-P/i;const S=Math.pow(Math.max(0,1-C*C),.55),w=Re(.02,.42,_),I=1-Re(.86,1,_)*.25,N=Pn(A*.0016+M,3.7,5,2.05,.52),z=Pn(A*.006+M,_*2.2+8.3,4),V=Math.pow(Nt(N*1.25+z*.22-.22,0,1),1.25),W=.55+.45*Pn(A*9e-4+M*2.1,.9,3);let J=-18+s*S*W*w*I*(.25+V*1.35);J+=(Pn(A*.011+M,_*6+2,3)-.5)*36*S*w,u.setY(T,J);const D=Nt(J/s,0,1.2);f.copy(g).lerp(v,Re(.1,.45,D)),f.lerp(m,Re(.38,.7,D)),D>o&&f.lerp(p,Re(o,o+.16,D)*(.65+.35*z)),f.lerp(new xt(12034446),Re(.3,.8,D)*.16),d[T*3]=f.r,d[T*3+1]=f.g,d[T*3+2]=f.b}h.setAttribute("color",new Ue(d,3)),h.computeVertexNormals();const y=new me({vertexColors:!0,roughness:1,metalness:0,flatShading:!0,envMapIntensity:.35}),x=new Ht(h,y);return x.position.set(n,0,t),x.rotation.y=a,x.matrixAutoUpdate=!1,x.updateMatrix(),x}function lx(n){const t=new fn;t.add(Js({centerX:-100,centerZ:-1960,width:5600,depth:1150,maxHeight:720,seed:3,snow:.58,cols:110,rows:18})),t.add(Js({centerX:450,centerZ:-1780,width:3200,depth:800,maxHeight:470,seed:8,snow:.68,cols:70,rows:12})),t.add(Js({centerX:-2080,centerZ:-100,width:3100,depth:950,maxHeight:460,seed:14,rotY:Math.PI/2,snow:.7})),t.add(Js({centerX:2120,centerZ:100,width:3100,depth:950,maxHeight:430,seed:21,rotY:-Math.PI/2,snow:.72})),t.add(Js({centerX:0,centerZ:2100,width:4600,depth:950,maxHeight:300,seed:27,rotY:Math.PI,snow:.95})),n.scene.add(t),n.mountains=t}class qe{constructor(){this.buckets=new Map,this.stack=[new pe]}get current(){return this.stack[this.stack.length-1]}push(t,e,i,s=0,r=0,a=0){const o=new pe().compose(new U(t,e,i),new si().setFromEuler(new an(r,s,a,"YXZ")),new U(1,1,1));return this.stack.push(this.current.clone().multiply(o)),this}pop(){return this.stack.pop(),this}add(t,e,i=0,s=0,r=0,a=0,o=0,l=0){let c=e.index?e.toNonIndexed():e.clone();for(const d of Object.keys(c.attributes))["position","normal","uv"].includes(d)||c.deleteAttribute(d);c.attributes.uv||c.setAttribute("uv",new Ue(new Float32Array(c.attributes.position.count*2),2));const h=new pe().compose(new U(i,s,r),new si().setFromEuler(new an(a,o,l,"YXZ")),new U(1,1,1));c.applyMatrix4(h),c.applyMatrix4(this.current);let u=this.buckets.get(t);return u||(u=[],this.buckets.set(t,u)),u.push(c),e.dispose(),this}box(t,e,i,s,r=0,a=0,o=0,l=0,c=0,h=0){return this.add(t,new oi(e,i,s),r,a,o,l,c,h)}cyl(t,e,i,s,r,a=0,o=0,l=0,c=0,h=0,u=0){return this.add(t,new Se(e,i,s,r),a,o,l,c,h,u)}cone(t,e,i,s,r=0,a=0,o=0,l=0,c=0,h=0){return this.add(t,new Dn(e,i,s),r,a,o,l,c,h)}sphere(t,e,i,s,r=0,a=0,o=0){return this.add(t,new Ds(e,i,s),r,a,o)}build(t,e,{cast:i=!0,receive:s=!0,maxAnisotropy:r=8}={}){const a=[];for(const[o,l]of this.buckets){if(!l.length)continue;const c=l.length===1?l[0]:va(l,!1);if(!c){console.warn("merge failed",o);continue}const h=e[o];if(!h){console.warn("missing material",o);continue}const u=new Ht(c,h);u.castShadow=i&&!["glass","glassLit","lampGlow","water"].includes(o),u.receiveShadow=s,u.matrixAutoUpdate=!1,t.add(u),a.push(u),l.length>1&&l.forEach(d=>d.dispose())}return this.buckets.clear(),a}}function cx(n,t,e){const i=new Hl;i.moveTo(-t/2,0),i.lineTo(t/2,0),i.lineTo(0,e),i.closePath();const s=new Ea(i,{depth:n,bevelEnabled:!1});return s.translate(0,0,-n/2),s.rotateY(Math.PI/2),s}function hx(n,t,e){const i=new Hl;i.moveTo(-n/2,0),i.lineTo(n/2,0),i.lineTo(0,t),i.closePath();const s=new Ea(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s}function Qn(n,t,e,i,s,r,a,o,l,c=.55){n.add(e,cx(i,s,l),r,a,o);const h=s/2+c,u=Math.hypot(h,l)+.15,d=Math.atan2(l,h);for(const f of[1,-1])n.box(t,i+c*2,.16,u,r,a+l/2+.02,o+f*(s/4+c/2),f*d,0,0);n.box(t,i+c*2+.1,.16,.3,r,a+l+.08,o)}function ux(n){new qe;const t=n.scene,e=n.materials,i=mn(101),s=n.routes.circuit,r=n.nearestOnRoute("circuit",10,118).idx,a=s.points[r],o=Math.atan2(s.tx[r],s.tz[r]),l=s.width/2,c=ne(a.x,a.z),h=new fn;h.position.set(a.x,c,a.z),h.rotation.y=o,t.add(h);const u=new qe,d=l+1.35;for(const D of[-1,1])u.box("fabricNavy",.72,7.6,.72,D*d,3.8,0),u.box("fabricYellow",.78,.46,.78,D*d,.4,0),u.box("fabricRed",.78,.24,.78,D*d,.78,0),u.box("iron",1.25,.3,1.25,D*d,.15,0),u.box("lampGlow",.34,.14,.34,D*d,7.35,.38),u.box("lampGlow",.34,.14,.34,D*d,7.05,-.38),["fabricBlue","whiteFabric","fabricRed"].forEach((nt,tt)=>{for(const pt of[.37,-.37])u.box(nt,.76,1.15,.035,D*d,6+tt*1.15-1.9,pt)}),n.colliders.push({x:a.x+s.lx[r]*D*d,z:a.z+s.lz[r]*D*d,r:.75,kind:"gantry"});u.box("fabricNavy",d*2+.75,.62,.62,0,7.55,0),u.box("fabricYellow",d*2+.2,.13,.66,0,7.2,0);for(let D=-5;D<=5;D++)u.box("iron",.09,.86,.09,D*1.25,6.45,.28,0,0,(D%2?1:-1)*.62);u.box("iron",d*2-.5,.09,.09,0,6.1,.28),u.build(h,e,{cast:!0,receive:!1});const f=ax({lines:[{text:"HORIZON FESTIVAL",size:118,weight:700,spacing:5,color:"#ffffff",font:vr,gap:2},{text:"DRIVING HORIZONS  ·  FRANCE  ·  VALLEY OF LIGHT",size:31,weight:800,color:"#ffd24a",font:Vi,spacing:2}],width:1280,height:220,bg:"#0b1326",stripe:!0,border:!1});f.anisotropy=8;const g=new kn({map:f,color:new xt(1.35,1.3,1.2)}),v=new Ge(2*d-.55,2.02);for(const D of[1,-1]){const nt=new Ht(v,g);nt.position.set(0,5.4,D*.36),nt.rotation.y=D===1?0:Math.PI,h.add(nt)}const m=ze(512,64,(D,nt,tt)=>{for(let Pt=0;Pt<24;Pt++)for(let Ot=0;Ot<2;Ot++)D.fillStyle=(Pt+Ot)%2?"#f4f1e8":"#11141a",D.fillRect(Pt*nt/24,Ot*tt/2,nt/24,tt/2)});m.wrapS=m.wrapT=As,m.repeat.set(1,1);const p=new Ht(new Ge(s.width-.6,1.4),new me({map:m,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-4}));p.rotation.x=-Math.PI/2,p.position.set(0,.145,0),p.receiveShadow=!0,h.add(p);const M={x:10,z:54},y=ne(M.x,M.z),x=new qe;x.push(M.x,y,M.z,0),x.box("fabricNavy",27,1.25,11.5,0,.62,0),x.box("woodDark",26.2,.16,10.6,0,1.3,0),x.box("fabricYellow",27.1,.18,.2,0,.52,5.82),x.box("fabricRed",27.1,.18,.2,0,.74,5.82);for(const D of[-12.8,12.8])for(const nt of[-4.6,4.2]){x.box("iron",.36,10.2,.36,D,6.2,nt);for(let tt=0;tt<5;tt++)x.box("iron",.12,1.1,.12,D,2.3+tt*2.05,nt,0,0,(tt%2?1:-1)*.75)}x.box("fabricNavy",28.2,.42,12.6,0,11.15,-.2,-.045,0,0),x.box("fabricYellow",28.4,.14,.25,0,10.93,6.02,-.045,0,0);for(let D=-6;D<=6;D++)x.box("iron",.1,.55,12,D*2.1,10.65,-.2);for(const D of[-10.6,10.6])x.box("iron",2,3.2,1.7,D,3,3.9),x.box("iron",2,3.2,1.7,D,3,-.1),x.cyl("iron",.5,.5,.2,14,D,3.6,4.78,Math.PI/2,0,0),x.cyl("iron",.36,.36,.2,14,D,2.5,4.78,Math.PI/2,0,0);for(let D=-5;D<=5;D++)x.box("lampGlow",.38,.38,.38,D*2.25,10.2,5.85),x.box("iron",.5,.26,.5,D*2.25,10.48,5.8);for(let D=0;D<4;D++)x.box("woodDark",8,.28,.55,0,1.12-D*.28,6.05+D*.52);x.pop(),x.build(t,e,{cast:!0,receive:!0});const T=ox(),A=new kn({map:T,color:new xt(1.55,1.42,1.3)}),P=new Ht(new Ge(18.4,9.2),A);P.position.set(M.x,y+6.55,M.z-4.2),t.add(P);const C=new Ht(new oi(19.3,10.1,.4),e.iron);C.position.set(M.x,y+6.55,M.z-4.45),C.castShadow=!0,t.add(C);for(const D of[-9,0,9])n.colliders.push({x:M.x+D,z:M.z,r:5.6,kind:"stage"});const _=new qe;_.push(M.x,y,M.z,0);for(const D of[-14.4,14.4])_.box("fabricBlue",1.1,8.5,.16,D,5,-4.1),_.box("whiteFabric",1.1,8.5,.17,D,5,-4.02),_.box("fabricRed",1.1,8.5,.16,D+(D>0?1.1:-1.1),5,-4.1);_.pop(),_.build(t,e,{cast:!0,receive:!1});const S=[{x:-58,z:92,roof:"fabricRed",wall:"whiteFabric",s:3.6},{x:-92,z:68,roof:"fabricBlue",wall:"whiteFabric",s:3.4},{x:62,z:95,roof:"fabricYellow",wall:"whiteFabric",s:3.7},{x:92,z:70,roof:"fabricRed",wall:"whiteFabric",s:3.2},{x:-128,z:88,roof:"fabricYellow",wall:"whiteFabric",s:3.2}];for(const D of S){const nt=ne(D.x,D.z),tt=new qe;tt.push(D.x,nt,D.z,i()*.5),tt.box("stone",D.s*2+.3,.25,D.s*2+.3,0,.1,0);for(const pt of[-1,1])for(const Pt of[-1,1])tt.cyl("whiteFabric",.06,.07,2.5,6,pt*D.s,1.35,Pt*D.s),tt.box(D.wall,.06,2.1,D.s*2,pt*D.s,1.15,0),tt.box(D.wall,D.s*2,2.1,.06,0,1.15,Pt*D.s);tt.box(D.roof,D.s*2+.5,.18,D.s*2+.5,0,2.62,0),tt.add(D.roof,new Dn(D.s*2.9,2.7,4),0,2.7+1.35,0,0,Math.PI/4,0),tt.box("whiteFabric",D.s*1.1,.85,1.6,0,.65,0),tt.box("fabricRed",2.6,.08,1.7,0,1.1,.05),tt.pop(),tt.build(t,e,{cast:!0,receive:!0}),n.colliders.push({x:D.x,z:D.z,r:D.s*.62,kind:"tent"})}const w=new qe,I=s.count;for(let D=-22;D<=20;D+=6){const nt=((r+D)%I+I)%I,tt=s.points[nt];for(const pt of[-1,1]){if(Math.abs(D)<2)continue;const Pt=l+2.9,Ot=tt.x+s.lx[nt]*Pt*pt,Xt=tt.z+s.lz[nt]*Pt*pt,qt=ne(Ot,Xt);w.push(Ot,qt,Xt,0),w.cyl("whiteFabric",.065,.085,6.4,6,0,3.2,0),w.sphere("gold",.12,8,6,0,6.48,0);const K=5.85;w.box("fabricBlue",.62,.95,.05,.38,K,0),w.box("whiteFabric",.62,.95,.05,1,K,0),w.box("fabricRed",.62,.95,.05,1.62,K,0),w.pop()}}w.build(t,e,{cast:!0,receive:!1});const N=new qe;for(const D of[-16,-10,10,16]){const nt=((r+D)%I+I)%I,tt=s.points[nt],pt=ne(tt.x,tt.z)+6.05,Pt=l+2.9,Ot=tt.x+s.lx[nt]*Pt,Xt=tt.z+s.lz[nt]*Pt,qt=tt.x-s.lx[nt]*Pt,K=tt.z-s.lz[nt]*Pt,it=["fabricBlue","whiteFabric","fabricRed","fabricYellow"],_t=13;for(let Et=1;Et<_t;Et++){const yt=Et/_t,Yt=Ot+(qt-Ot)*yt,j=Xt+(K-Xt)*yt,L=Math.sin(yt*Math.PI)*.85,Q=pt-L-.35;N.box(it[Et%it.length],.52,.62,.035,Yt,Q,j,0,Math.atan2(qt-Ot,K-Xt),0)}for(let Et=0;Et<_t-1;Et++){const yt=Et/_t,Yt=(Et+1)/_t,j=Ot+(qt-Ot)*yt,L=Xt+(K-Xt)*yt,Q=pt-Math.sin(yt*Math.PI)*.85,st=Ot+(qt-Ot)*Yt,$=Xt+(K-Xt)*Yt,et=pt-Math.sin(Yt*Math.PI)*.85,ft=st-j,ot=$-L,mt=Math.hypot(ft,ot);N.box("iron",.025,.025,mt,(j+st)/2,(Q+et)/2+.05,(L+$)/2,-.02,Math.atan2(ft,ot),0)}}N.build(t,e,{cast:!1,receive:!1});const z=new qe,V=148,W=132,J=ne(V,W);z.push(V,J,W,-1.2),z.cyl("whiteFabric",.11,.14,9.5,8,0,4.75,0),z.box("fabricNavy",.12,2.3,4.4,0,7.95,2.15,0,Math.PI/2,0),z.box("fabricBlue",.14,2.2,1.42,0,7.95,.75,0,Math.PI/2,0),z.box("whiteFabric",.14,2.2,1.42,0,7.95,2.17,0,Math.PI/2,0),z.box("fabricRed",.14,2.2,1.42,0,7.95,3.59,0,Math.PI/2,0),z.pop(),z.build(t,e,{cast:!0,receive:!1}),n.festival={stagePos:M,gantryPos:{x:a.x,z:a.z}}}function pi(n,t,e,i,s=1,r={}){const a=r.w??.95,o=r.h??1.45,l=r.shutter??"shutterBlue",c=r.lit?"glassLit":"glass",h=r.shutters!==!1,u=i+s*.03;if(n.box(c,a,o,.08,t,e,u),n.box("trim",a+.24,.11,.14,t,e+o/2+.07,u+s*.02),n.box("trim",a+.24,.11,.14,t,e-o/2-.07,u+s*.02),n.box("trim",.11,o+.1,.14,t-a/2-.07,e,u+s*.02),n.box("trim",.11,o+.1,.14,t+a/2+.07,e,u+s*.02),n.box("trim",.055,o,.12,t,e,u+s*.045),n.box("trim",a,.05,.12,t,e+o*.12,u+s*.045),h){const d=a*.46;for(const f of[-1,1])n.box(l,d,o+.12,.085,t+f*(a/2+d/2+.3),e,u+s*.025,0,0,0),n.box("iron",d*.8,.035,.03,t+f*(a/2+d/2+.3),e+o*.25,u+s*.075),n.box("iron",d*.8,.035,.03,t+f*(a/2+d/2+.3),e-o*.25,u+s*.075)}}function fx(n,t,e,i={}){const s=i.w??2.4,r=i.h??2,a=e+.03;n.box(i.lit===!1?"glass":"glassLit",s,r,.08,t,1.55,a),n.box("woodDark",s+.25,.16,.2,t,.5,a+.04),n.box("woodDark",s+.25,.14,.2,t,2.62,a+.04),n.box("woodDark",.13,r,.2,t-s/2-.06,1.55,a+.04),n.box("woodDark",.13,r,.2,t+s/2+.06,1.55,a+.04);const o=7,l=(s+.7)/o;for(let c=0;c<o;c++){const h=c%2===0?i.awningA??"fabricRed":i.awningB??"whiteFabric";n.box(h,l+.01,.07,1.9,t-(s+.7)/2+l*(c+.5),3.05,a+.85,.32,0,0)}}function ml(n,t){const{x:e,z:i,ry:s=0,w:r=11,d:a=9,h:o=7.2,floors:l=2,baseY:c,wall:h="wallCream",roof:u="roofTerracotta",shutter:d="shutterBlue",chimney:f=!0,door:g="doorGreen",litProb:v=.35,rng:m,shop:p=null,sign:M=null}=t,y=c??0;n.push(e,y,i,s),n.box("stone",r+.24,3.2,a+.24,0,-1.25,0),n.box(h,r,o,a,0,.3+o/2,0);const x=.3+o,T=2+(m?m()*.9:.4);if(Qn(n,u,h,r,a,0,x,0,T,.5),n.box("trim",r+.14,.18,a+.14,0,x-.04,0),f){const w=(m?m()-.5:.2)*r*.55;n.box("stone",.72,2.1,.72,w,x+T*.55+.55,-.35),n.box("stoneDark",.9,.18,.9,w,x+T*.55+1.62,-.35)}const A=o/l,P=r>11.5?3:2,C=P===3?[-r*.31,0,r*.31]:[-r*.25,r*.25],_=a/2,S=(m?m()-.5:-.2)*r*.25;n.box("trim",1.36,2.5,.14,S,1.55,_+.04),n.box(g,1.04,2.26,.1,S,1.44,_+.09),n.box("gold",.08,.08,.06,S+.32,1.48,_+.16),n.box("stone",1.6,.2,.55,S,.26,_+.3);for(let w=0;w<l;w++){const I=.3+A*(w+.5)+.28;for(let N=0;N<P;N++){if(w===0&&Math.abs(C[N]-S)<1.35)continue;const z=m?m()<v:!1;pi(n,C[N],I,_,1,{shutter:d,lit:z,w:.95,h:1.38})}if(w<2)for(const N of[-r*.24,r*.24]){const z=m?m()<v*.6:!1;pi(n,N,I,-a/2,-1,{shutter:d,lit:z,w:.9,h:1.3,shutters:!1})}}p&&fx(n,p.x??-r*.12,_,p);for(const w of[-1,1])for(let I=0;I<l;I++){const N=.3+A*(I+.5)+.28;for(const z of[-a*.2,a*.2]){const V=z,W=w*(r/2)+w*.03;n.box("glass",.08,1.25,.8,W,N,V),n.box("trim",.13,.09,.95,W+w*.01,N+.69,V),n.box("trim",.13,.09,.95,W+w*.01,N-.69,V),n.box(d,.075,1.33,.36,W+w*.04,N,V-.61),n.box(d,.075,1.33,.36,W+w*.04,N,V+.61)}}n.pop()}function vo(n,t,e,i,s,{bg:r="#1f3f7a",fg:a="#fff8e7",accent:o="#ffd24a",width:l=2.6,height:c=1.3,postH:h=3.4}={}){const u=new qe,d=dx(t,e);u.push(t,d,e,i),u.cyl("iron",.07,.09,h,8,-l/2-.15,h/2,0),u.box("iron",l+.5,.07,.07,0,h-.2,0),u.sphere("gold",.12,10,8,-l/2-.15,h+.08,0),u.pop(),u.build(n.scene,n.materials,{cast:!0,receive:!1});const f=ze(768,384,(M,y,x)=>{M.fillStyle=r,M.fillRect(0,0,y,x),M.strokeStyle=o,M.lineWidth=12,M.strokeRect(10,10,y-20,x-20),M.strokeStyle="rgba(255,255,255,0.35)",M.lineWidth=3,M.strokeRect(26,26,y-52,x-52),M.textAlign="center",M.textBaseline="middle",M.fillStyle=a,M.font='700 104px "Bebas Neue", sans-serif',s.forEach((T,A)=>{M.font=A===0?`700 ${s.length>1?128:148}px "Bebas Neue", sans-serif`:'600 44px "Manrope", sans-serif',M.fillStyle=A===0&&s.length>1?a:o,M.fillText(T,y/2,s.length>1?A===0?x*.42:x*.76:x*.5)})}),g=new me({map:f,roughness:.55,metalness:.1,side:je,emissive:16777215,emissiveMap:f,emissiveIntensity:.35}),v=new Ht(new Ge(l,c),g),m=Math.cos(i),p=Math.sin(i);v.position.set(t-p*.25,d+h-.85,e+m*.25),v.rotation.y=i,v.castShadow=!0,n.scene.add(v)}function dx(n,t){return ne(n,t)}function px(){return ze(512,512,(n,t,e)=>{const i=mn(303);n.fillStyle="#b8a487",n.fillRect(0,0,t,e);const s=8,r=8;for(let a=0;a<s;a++)for(let o=0;o<r+1;o++){const l=a%2*(t/r/2),c=o*t/r-l,h=a*e/s,u=165+Math.floor(i()*45);n.fillStyle=`rgb(${u+12},${u},${u-22})`,n.fillRect(c+2,h+2,t/r-4,e/s-4),n.fillStyle="rgba(255,240,210,0.12)",n.fillRect(c+4,h+4,t/r-8,3)}for(let a=0;a<9e3;a++)n.fillStyle=i()>.5?"rgba(70,55,40,0.16)":"rgba(255,240,215,0.12)",n.fillRect(i()*t,i()*e,1+i()*2,1+i()*2);for(let a=0;a<60;a++)n.fillStyle="rgba(92,105,58,0.18)",n.beginPath(),n.ellipse(i()*t,i()*e,4+i()*10,2+i()*5,i()*3,0,6.3),n.fill()},{repeat:!0})}function mx(n,t,e,i,s){const r=ne(e,i);t.push(e,r,i,s),t.box("stone",13.2,3.4,20.4,0,-1.2,-1),t.box("wallBeige",12.4,9.2,19.6,0,4.6,-1),Qn(t,"roofTerracottaDark","wallBeige",12.4,19.6,0,9.2,-1,3.6,.5);for(const g of[-1,1])for(let v=0;v<5;v++)t.box("stone",.85,6.8,1,g*6.55,3.4,-9.2+v*4.1),t.box("stone",.6,1.8,.9,g*6.55,7.6,-9.2+v*4.1);for(const g of[-1,1])for(let v=0;v<4;v++){const m=-7.2+v*4.1;t.box(v%2?"glassLit":"glass",.1,2.6,.85,g*6.23,5.8,m),t.box("trim",.16,2.9,.14,g*6.25,5.8,m-.52),t.box("trim",.16,2.9,.14,g*6.25,5.8,m+.52)}const a=8.82;t.box("trim",2.9,3.9,.2,1,2.2,a),t.box("woodDark",2.2,3.5,.16,1,2.05,a+.1),t.box("gold",.12,.12,.08,1.55,2,a+.2),t.add("stone",new Se(1.55,1.55,.32,18,1,!1,0,Math.PI),1,4.1,a+.02,Math.PI/2,Math.PI/2,0),t.cyl("trim",1.85,1.85,.16,24,1,7.4,a+.06,Math.PI/2,0,0),t.cyl("glassLit",1.42,1.42,.18,24,1,7.4,a+.11,Math.PI/2,0,0);for(let g=0;g<8;g++)t.box("stoneDark",.09,2.85,.1,1,7.4,a+.23,0,0,g*Math.PI/8),t.box("stoneDark",.09,2.85,.1,1,7.4,a+.24,0,0,g*Math.PI/8+Math.PI/2);const o=-6.9,l=6.2;t.box("stone",5.9,3.4,5.9,o,-1.2,l),t.box("wallBeige",5.2,19,5.2,o,9.5,l),t.box("trim",5.7,.42,5.7,o,18.85,l),t.box("trim",5.6,.3,5.6,o,13.2,l);for(const g of[-1,1])t.box("iron",1.3,2.7,.16,o+g*2.62,16.5,l),t.box("iron",.16,2.7,1.3,o,16.5,l+g*2.62),t.add("trim",new Se(.65,.65,.18,14,1,!1,0,Math.PI),o+g*2.64,17.85,l,Math.PI/2,Math.PI/2,0),t.add("trim",new Se(.65,.65,.18,14,1,!1,0,Math.PI),o,17.85,l+g*2.64,Math.PI/2,0,0);t.box("roofSlateDark",5.6,.35,5.6,o,19.15,l),t.add("roofSlate",new Dn(4.25,8.6,4),o,19.3+4.3,l,0,Math.PI/4,0),t.box("gold",.13,1.9,.13,o,28.3,l),t.box("gold",.8,.13,.13,o,28.55,l),t.sphere("gold",.25,10,8,o,27.5,l),t.pop();const c=Math.cos(s),h=Math.sin(s),u=(g,v)=>({x:e+g*c+v*h,z:i-g*h+v*c}),d=u(0,-1);n.colliders.push({x:d.x,z:d.z,r:9.2,kind:"church"});const f=u(o,l);n.colliders.push({x:f.x,z:f.z,r:3.8,kind:"tower"})}function gx(n,t,e,i){const s=ne(e,i);t.push(e,s,i,0),t.cyl("stone",3.15,3.3,.95,28,0,.45,0),t.cyl("stoneDark",3.4,3.4,.16,28,0,.08,0),t.cyl("stone",2.82,2.82,.2,28,0,.9,0),t.cyl("stone",.55,.75,2,12,0,1.65,0),t.cyl("stone",1.55,1.15,.4,20,0,2.75,0),t.cyl("stone",.3,.45,1.4,10,0,3.45,0),t.sphere("gold",.28,12,10,0,4.28,0),t.cyl("gold",.06,.1,.7,8,0,4.75,0),t.pop();const r=n.materials.water,a=new Ht(new Ps(2.86,32),r);a.rotation.x=-Math.PI/2,a.position.set(e,s+.97,i);const o=new Ht(new Ps(1.42,24),r);o.rotation.x=-Math.PI/2,o.position.set(e,s+2.98,i),n.scene.add(a,o),n.colliders.push({x:e,z:i,r:3.7,kind:"fountain"})}function vx(n,t,e,i=0,s=4.6){const r=ne(t,e);n.push(t,r,e,i),n.cyl("iron",.07,.12,s,8,0,s/2,0),n.cyl("iron",.2,.28,.35,10,0,.17,0),n.box("iron",.9,.08,.08,.4,s-.1,0),n.box("iron",.3,.1,.3,.82,s-.25,0),n.box("lampGlow",.26,.46,.26,.82,s-.52,0),n.box("iron",.38,.08,.38,.82,s-.79,0),n.pop()}function xx(n){const t=new qe,e=mn(4242),i=n.routes.grand,s=i.count,r=n.nearestOnRoute("grand",556,-155).idx,a=Math.max(1,Math.round(14.3/i.step)),o=["wallCream","wallOchre","wallRose","wallWhite","wallBeige","wallOchre"],l=["shutterBlue","shutterSage","shutterBlue","shutterRed","shutterLav","shutterSage"],c=["doorGreen","doorRed","wood","doorGreen"],h=["roofTerracotta","roofTerracottaDark","roofTerracotta","roofTerracotta"];n.materials.plaza=new me({map:px(),roughness:.9,metalness:0,envMapIntensity:.4}),n.materials.plaza.map.repeat.set(9,4.4);const u={x:481,z:-156.5},d=ne(u.x,u.z),f=new Ht(new Ge(96,44,1,1),n.materials.plaza);f.rotation.x=-Math.PI/2,f.position.set(u.x,d+.075,u.z),f.receiveShadow=!0,n.scene.add(f);let g=!1,v=!1;for(let M=0;M<46;M++){const x=((r+M*a)%s+s)%s,T=i.points[x],A=i.tx[x],P=i.tz[x],C=i.lx[x],_=i.lz[x],S=Math.atan2(A,P);if(T.x>562)continue;if(T.x<364)break;const w=T.x>431&&T.x<531;for(const I of[-1,1]){if(I===-1&&w||M%7===3&&I===1)continue;const z=10.2+e()*2.3,V=8.4+e()*1.4,W=e()>.72?3:2,J=W===3?8.6+e()*.5:6.2+e()*1,nt=3.9+e()*.7+V/2,tt=T.x+C*nt*I,pt=T.z+_*nt*I,Pt=S+(I===1?-Math.PI/2:Math.PI/2),Ot=o[Math.floor(e()*o.length)],Xt=l[Math.floor(e()*l.length)],qt=h[Math.floor(e()*h.length)],K=c[Math.floor(e()*c.length)];let it=null;!g&&T.x<442&&T.x>392?(it={x:-z*.12,awningA:"fabricRed",awningB:"whiteFabric",w:3.6},g=!0):!v&&T.x>530&&T.x<560?(it={x:z*.1,awningA:"fabricBlue",awningB:"whiteFabric",w:3.3},v=!0):e()<.18&&(it={x:(e()-.5)*z*.25,awningA:e()>.5?"fabricYellow":"shutterSage",awningB:"whiteFabric",w:2.8}),ml(t,{x:tt,z:pt,ry:Pt,w:z,d:V,h:J,floors:W,baseY:ne(tt,pt),wall:Ot,roof:qt,shutter:Xt,door:K,rng:e,litProb:.42,shop:it}),n.colliders.push({x:tt,z:pt,r:Math.max(z,V)*.47,kind:"house"})}}mx(n,t,510.5,-148.5,.1),gx(n,t,479,-157.5);const m=[[442,-176,0],[466,-168,0],[494,-169,0],[520,-176,0],[447,-142,Math.PI],[469,-137,Math.PI],[514,-133,Math.PI],[538,-181,Math.PI/2],[414,-186,-Math.PI/2],[567,-166,.4],[386,-196,.2],[491,-186,Math.PI]];for(const[M,y,x]of m)vx(t,M,y,x);for(let M=0;M<9;M++){const y=438+M*10.2;for(const x of[-177.5,-135.2]){if(x<-170&&y>452&&y<470)continue;const T=ne(y,x);t.cyl("stoneDark",.2,.25,.85,8,y,T+.42,x),t.sphere("stoneDark",.24,8,6,y,T+.9,x)}}t.build(n.scene,n.materials,{cast:!0,receive:!0}),vo(n,439.5,-175.5,.06,["BOULANGERIE","ARTISAN · DEPUIS 1926"],{bg:"#173a6b",accent:"#ffd24a",postH:3.6}),vo(n,523.5,-175,-.06,["CAFÉ DE LA PLACE","CAFÉ · GLACES · APÉRO"],{bg:"#6a1c24",accent:"#ffe2a8",postH:3.6}),vo(n,577,-142,-.5,["LUMIÈRE-SUR-VALLÉE","Village fleuri · 1 240 hab."],{bg:"#f3efe2",fg:"#1b2a46",accent:"#1f4fd8",postH:2.9,width:3,height:1.3});const p=new qe;for(const[M,y]of[[-10,-7],[10,-7],[-10,9],[10,9]]){const x=479+M,T=-157.5+y,A=ne(x,T);p.box("stone",2.4,.7,.9,x,A+.38,T),p.box("soil",2.15,.12,.68,x,A+.76,T);for(let P=0;P<7;P++)p.sphere(P%2?"flowerPurple":"flowerPink",.24,7,6,x-.85+P*.28,A+.95+P%3*.06,T+Math.sin(P*3)*.16)}p.build(n.scene,n.materials,{cast:!0,receive:!1}),n.villageInfo={plazaCenter:u,plazaY:d}}function _x(n,t,e,i,s=3.4){n.cyl("wood",.09,.12,1,6,t,i+.5,e),n.cone("hedge",.78,s,8,t,i+1+s/2,e),n.sphere("hedge",.5,8,6,t,i+1.05,e)}function mh(n,t,e,i){n.box("stone",13.4,.14,13.4,t,i+.12,e),n.box("hedge",13,.72,.52,t,i+.55,e-6.2),n.box("hedge",13,.72,.52,t,i+.55,e+6.2),n.box("hedge",.52,.72,12,t-6.2,i+.55,e),n.box("hedge",.52,.72,12,t+6.2,i+.55,e);for(const s of[1,-1])n.box("hedge",.44,.5,7.2,t,i+.42,e,0,0,s*.78),n.box("hedgeLight",.44,.5,7.2,t,i+.42,e,0,s*Math.PI/2,s*.78);for(const s of[-1,1])for(const r of[-1,1])n.box("flowerPurple",2.6,.28,2.6,t+s*3.2,i+.32,e+r*3.2,0,Math.PI/4,0),n.box("hedgeLight",.28,.5,5,t+s*3.45,i+.55,e,0,0,0);for(const s of[-1,1])for(const r of[-1,1])_x(n,t+s*5.3,e+r*5.3,i+.18,3.2);n.cyl("stone",.42,.3,.9,10,t,i+.7,e),n.sphere("flowerPink",.5,10,8,t,i+1.35,e)}function Mx(n){const t=new qe,e=mn(909),{x:i,z:s}=Gt.chateau,r=-.12,a=ne(i,s),o=n.materials,l=(p=.45)=>e()<p;t.push(i,a,s,r),t.box("stone",76,3.4,16.4,0,-1.2,0),t.box("stone",76,.5,16.4,0,.55,0),t.box("trim",76.4,.16,16.8,0,.82,0),t.box("stone",13.5,.28,1.9,0,.66,8.75),t.box("stone",15.5,.28,1.6,0,.42,9.8),t.box("stone",18,.28,1.5,0,.18,10.8),t.box("trim",18.3,.09,.22,0,.36,10.1);const c=13.2;t.box("chateauStone",30,12.4,12,0,.8+6.2,-2),t.box("trim",30.3,.34,12.3,0,.8+.17,-2),t.box("trim",30.25,.32,12.25,0,c-.18,-2),Qn(t,"roofSlate","chateauStone",30,12,0,c,-2,4.8,.55);const h=10.8;for(const p of[-1,1])t.box("chateauStone",11,10,10,p*20.5,.8+5,-1.5),t.box("trim",11.2,.3,10.2,p*20.5,h-.15,-1.5),Qn(t,"roofSlateDark","chateauStone",11,10,p*20.5,h,-1.5,3.4,.5);const u=14;for(const p of[-1,1])t.box("chateauStone",10,13.2,12,p*30.8,.8+6.6,-1.2),t.box("trim",10.25,.34,12.25,p*30.8,u-.17,-1.2),Qn(t,"roofSlate","chateauStone",10,12,p*30.8,u,-1.2,4.4,.6);for(const p of[-1,1]){const M=p*37.2,y=1.6;t.cyl("chateauStone",3.2,3.55,15.2,18,M,.8+7.6,y),t.cyl("trim",3.55,3.55,.42,18,M,.92,y),t.cyl("trim",3.5,3.35,.4,18,M,15.95,y),t.cyl("roofSlateDark",3.95,3.55,.5,18,M,16.4,y),t.add("roofSlate",new Dn(4.15,7.2,18),M,16.65+3.6,y),t.sphere("gold",.3,12,10,M,23.95,y),t.cyl("gold",.05,.07,1,6,M,24.5,y);for(const[x,T]of[[5.4,!0],[9.4,!1],[13.2,!0]])pi(t,M-p*.35,x,y+3.3,1,{w:.85,h:1.6,shutters:!1,lit:T})}for(const p of[-8.3,-2.8,2.8,8.3])t.box("trim",1.05,.34,1.05,p,.97,5.3),t.cyl("chateauStone",.34,.4,9.9,14,p,.8+.34+4.95,5.3),t.box("trim",.98,.3,.98,p,11.2,5.3),t.box("trim",1.14,.18,1.14,p,11.43,5.3);t.box("chateauStone",21.4,.72,2.2,0,11.86,4.65),t.box("trim",21.8,.2,2.6,0,12.32,4.65),t.box("trim",21.7,.16,.3,0,13.22,5.8);for(let p=0;p<=20;p++)t.box("trim",.14,.72,.14,-10.2+p*1.02,12.82,5.8);for(const p of[-10.3,10.3])t.box("trim",.5,.95,.5,p,12.86,5.8);t.add("chateauStone",hx(19.2,3.3,.85),0,13.3,4.15);for(const p of[-1,1])t.box("trim",10.6,.24,1.05,p*4.72,14.88,4.15,0,0,-p*Math.atan2(3.3,9.6));t.box("trim",19.8,.3,1.05,0,13.34,4.15),t.cyl("gold",.78,.78,.2,24,0,14.62,4.66,Math.PI/2,0,0),t.add("gold",new jn(.92,.1,8,28),0,14.62,4.72),t.sphere("gold",.34,12,10,0,14.62,4.8);const d=4.02;for(const p of[-12.2,12.2,-4.1,4.1])for(const[M,y,x]of[[3.6,2.5,.55],[8,2.5,.5],[11.1,1.35,.35]])pi(t,p,M,d,1,{w:p===4.1||p===-4.1?1.15:1.28,h:y,lit:l(x),shutter:"shutterBlue"});t.box("trim",3.5,4.5,.26,0,.8+2.3,d+.02),t.cyl("trim",1.75,1.75,.26,24,0,.8+4.55,d+.03,Math.PI/2,0,0),t.box("woodDark",2.7,4.1,.2,0,.8+2.1,d+.15),t.cyl("woodDark",1.35,1.35,.2,24,0,.8+4.15,d+.16,Math.PI/2,0,0),t.box("glassLit",1.2,1,.1,0,.8+5,d+.29),t.box("gold",.1,.55,.1,-.35,.8+2.15,d+.3),t.box("gold",.1,.55,.1,.35,.8+2.15,d+.3),t.box("trim",4.6,.3,.8,0,.8+6.38,d+.35);for(const p of[-1,1]){for(const M of[18.2,23])for(const[y,x]of[[3.8,.5],[8.1,.45]])pi(t,p*M,y,3.52,1,{w:1.1,h:2.25,lit:l(x),shutter:"shutterBlue"});for(const M of[28.2,33.2])for(const[y,x]of[[3.8,.5],[7.8,.45],[11.3,.35]])pi(t,p*M,y,4.82,1,{w:1.1,h:2.2,lit:l(x),shutter:"shutterBlue"})}for(const p of[-1,1])for(const M of[19.5,23])pi(t,p*M,4,-6.52,-1,{w:1,h:1.8,lit:l(.35),shutter:"shutterBlue",shutters:!1});for(const p of[-9.5,-3.2,3.2,9.5])t.box("chateauStone",2.2,2.1,2.4,p,c+2.1,1.55),Qn(t,"roofSlateDark","chateauStone",2.4,2.4,p,c+3.15,1.55,1.2,.3),pi(t,p,c+2.2,2.77,1,{w:.78,h:1.15,lit:l(.5),shutters:!1});for(const[p,M]of[[-11.5,-3.6],[11.5,-3.6],[0,-5.5]])t.box("chateauStone",1.15,3.1,1.15,p,c+5.2,M),t.box("trim",1.4,.24,1.4,p,c+6.82,M);for(const p of[-12.5,0,12.5]){const M=p===0?c+4.8:c+3.6;t.cyl("trim",.06,.08,4,6,p,M+2,-2),t.sphere("gold",.16,8,6,p,M+4.05,-2);const y=M+3.4;t.box("fabricBlue",.5,.8,.05,p+.32,y,-2),t.box("whiteFabric",.5,.8,.05,p+.82,y,-2),t.box("fabricRed",.5,.8,.05,p+1.32,y,-2)}mh(t,-27,24.5,.08),mh(t,27,24.5,.08);for(const p of[-1,1])t.box("stone",1.5,1.2,1.5,p*10.3,.62,11),t.box("trim",1.7,.16,1.7,p*10.3,1.26,11),t.cyl("stone",.55,.32,.9,12,p*10.3,1.8,11),t.sphere("flowerPink",.62,10,8,p*10.3,2.55,11),t.sphere("hedgeLight",.48,8,6,p*10.3+.35,2.35,11.25);for(const p of[-1,1]){t.box("stone",1.6,4.4,1.6,p*7.4,2.1,40),t.box("trim",1.9,.3,1.9,p*7.4,4.4,40),t.sphere("stone",.55,12,10,p*7.4,4.95,40),t.box("iron",.14,3,5.4,p*10.3,1.65,38.4,0,p*.7,0);for(let M=0;M<5;M++)t.box("iron",.08,3.2,.08,p*(8.3+M*.78),1.95,37+M*.86,0,p*.7,0)}t.pop(),t.build(n.scene,o,{cast:!0,receive:!0});const f=Math.cos(r),g=Math.sin(r),v=(p,M)=>({x:i+p*f+M*g,z:s-p*g+M*f});{const p=new Ge(35,34,14,12);p.rotateX(-Math.PI/2);const M=p.attributes.position,y=p.attributes.uv;for(let T=0;T<M.count;T++){const A=M.getX(T),C=M.getZ(T)+24.5,_=v(A,C);M.setXYZ(T,A,ne(_.x,_.z)+.085-a,C),y.setXY(T,A/9,C/9)}p.computeVertexNormals();const x=new Ht(p,o.gravel);x.position.set(i,a,s),x.rotation.y=r,x.receiveShadow=!0,n.scene.add(x)}const m=(p,M,y,x="chateau")=>{const T=v(p,M);n.colliders.push({x:T.x,z:T.z,r:y,kind:x})};m(0,-2,12.5),m(-19,-1.5,6.2),m(19,-1.5,6.2),m(-30.8,-1.2,6.4),m(30.8,-1.2,6.4),m(-37.2,1.6,4.1),m(37.2,1.6,4.1),m(-7.4,40,1.2),m(7.4,40,1.2),n.chateauInfo={x:i,z:s,ry:r,baseY:a}}function yx(n){const i=ne(-248,146),s=new qe,r=n.materials;s.push(-248,i,146,.45),s.cyl("stone",2.5,3.3,2.4,18,0,.2,0),s.cyl("chateauStone",1.95,2.8,10.4,18,0,5.6,0),s.cyl("stoneDark",1.98,2.05,.35,18,0,4.7,0),s.cyl("stone",3.5,3.5,.16,20,0,4.9,0);for(let l=0;l<16;l++){const c=l/16*Math.PI*2;s.box("woodDark",.1,.9,.1,Math.cos(c)*3.35,5.35,Math.sin(c)*3.35)}s.add("wood",new jn(3.35,.07,6,36),0,5.8,0,Math.PI/2,0,0),s.box("woodDark",1.35,2.4,.28,0,1.9,2.72),s.box("stone",1.7,.25,.5,0,.75,2.95);for(const[l,c,h]of[[0,7.3,2.32],[0,10.5,1.96]])s.box("glass",.7,1.05,.22,l,c,h),s.box("woodDark",.95,.14,.28,l,c+.6,h),s.box("woodDark",.95,.14,.28,l,c-.6,h);s.cyl("stoneDark",2.35,2.25,.4,18,0,10.9,0),s.add("roofTerracottaDark",new Dn(2.5,3.1,18),0,12.15,0),s.sphere("gold",.22,10,8,0,13.82,0),s.pop(),s.build(n.scene,r,{cast:!0,receive:!0});const a=new fn,o=new qe;o.cyl("woodDark",.42,.5,1.4,10,0,0,-.4,Math.PI/2,0,0);for(let l=0;l<4;l++){const c=new qe;c.cyl("woodDark",.14,.18,8.8,8,0,4.1,0),c.box("wood",1.55,5.3,.09,.95,4.75,.12);for(let h=0;h<6;h++)c.box("woodDark",1.7,.07,.12,.95,2.4+h*.95,.19);c.box("woodDark",.09,5.3,.12,.2,4.75,.19),c.box("woodDark",.09,5.3,.12,1.7,4.75,.19),c.pushes=null;for(const[h,u]of c.buckets)for(const d of u){d.rotateZ(l*Math.PI/2);let f=o.buckets.get(h);f||(f=[],o.buckets.set(h,f)),f.push(d)}c.buckets.clear()}o.build(a,n.materials,{cast:!0,receive:!1}),a.position.set(-248+Math.sin(.45)*2.6,i+11.5,146+Math.cos(.45)*2.6),a.rotation.y=.45,n.scene.add(a),n.animated.push(l=>{a.rotation.z-=l*.55}),n.colliders.push({x:-248,z:146,r:3.7,kind:"windmill"})}function Sx(n){const t=new qe,e=mn(5151),i={x:426,z:24,ry:.35};ml(t,{...i,w:17,d:10,h:8.2,floors:2,baseY:ne(i.x,i.z),wall:"wallBeige",roof:"roofTerracottaDark",shutter:"shutterSage",door:"doorGreen",rng:e,litProb:.5}),n.colliders.push({x:i.x,z:i.z,r:9.5,kind:"farmhouse"});const s={x:440,z:44,ry:.35},r=ne(s.x,s.z);t.push(s.x,r,s.z,s.ry),t.box("stone",8.3,3,15.3,0,-1.2,0),t.box("stone",8,6,15,0,3,0),Qn(t,"roofTerracotta","stone",8,15,0,6,0,3.4,.6),t.box("woodDark",3,3.8,.2,0,1.9,7.56),t.box("wood",3.4,.22,.26,0,3.86,7.62),t.box("wood",.22,3.8,.26,0,1.9,7.62),t.pop(),n.colliders.push({x:s.x,z:s.z,r:8.3,kind:"barn"});const a={x:44,z:238,ry:-.4};ml(t,{...a,w:15,d:9.2,h:7.6,floors:2,baseY:ne(a.x,a.z),wall:"wallOchre",roof:"roofTerracotta",shutter:"shutterBlue",door:"doorRed",rng:e,litProb:.45}),n.colliders.push({x:a.x,z:a.z,r:8.5,kind:"farmhouse"});const o={x:61,z:228,ry:-.4},l=ne(o.x,o.z);t.push(o.x,l,o.z,o.ry),t.box("stone",6.4,2.4,9.4,0,-1,0),t.box("wallBeige",6,4.4,9,0,2.2,0),Qn(t,"roofTerracottaDark","wallBeige",6,9,0,4.4,0,2.5,.5),t.box("woodDark",2.4,2.8,.18,0,1.4,4.56),t.pop(),n.colliders.push({x:o.x,z:o.z,r:5.5,kind:"shed"});const c={x:-396,z:66,ry:.35},h=ne(c.x,c.z);t.push(c.x,h,c.z,c.ry),t.box("stone",5.4,2.2,4.4,0,-1,0),t.box("stone",5,3.4,4,0,1.7,0),Qn(t,"roofTerracottaDark","stone",5,4,0,3.4,0,1.8,.4),t.box("woodDark",1.2,2,.16,.6,1,2.06),t.box("glass",.7,.8,.14,-1.2,2.1,2.06),t.pop(),n.colliders.push({x:c.x,z:c.z,r:3.4,kind:"cabanon"}),t.build(n.scene,n.materials,{cast:!0,receive:!0});const u=new Se(.78,.78,1.3,14);u.rotateZ(Math.PI/2);const d=new me({color:14267228,roughness:.95,metalness:0}),f=[],g=[[52,258],[58,263],[34,254],[408,40],[415,48],[432,60],[100,231],[106,227],[-390,52],[-200,290],[180,350],[190,356],[300,400],[-50,300]];for(const[y,x]of g)f.push([y,x,e()*3]),f.push([y+1.2+e(),x+.9+e(),e()*3]);const v=new ou(u,d,f.length),m=new pe,p=new si,M=new an;f.forEach(([y,x,T],A)=>{M.set(0,T,0),p.setFromEuler(M),m.compose(new U(y,ne(y,x)+.76,x),p,new U(1,1,1)),v.setMatrixAt(A,m)}),v.castShadow=!0,v.receiveShadow=!0,n.scene.add(v)}function ta(n,{x:t,z:e,alt:i,scale:s=1,seed:r=0,phase:a=0}){const o=new fn,l=rx(r),c=new me({map:l,roughness:.65,metalness:0,envMapIntensity:.6}),h=new Ht(new Ds(8.5,28,22),c);h.scale.set(1,1.22,1),h.position.y=2,h.castShadow=!1,o.add(h);const u=new Ht(new Se(2.3,1.5,2.6,16,1,!0),new me({color:2828851,roughness:.8,side:je}));u.position.y=-8.9,o.add(u);const d=new Ht(new Se(.45,.3,.7,10),new kn({color:new xt(4,1.8,.5)}));d.position.y=-10.3,o.add(d);const f=new Ht(new oi(2,1.5,2),new me({color:7227946,roughness:.9}));f.position.y=-12.2,f.castShadow=!1,o.add(f);const g=new Fe,v=[];for(const[p,M]of[[-.85,-.85],[.85,-.85],[.85,.85],[-.85,.85]])v.push(p,-11.5,M,p*2,-8.1,M*2);g.setAttribute("position",new _e(v,3)),o.add(new lu(g,new zl({color:2760728})));const m=ne(t,e)+i;o.position.set(t,m,e),o.scale.setScalar(s),o.rotation.y=a,n.scene.add(o),n.animated.push((p,M,y)=>{o.position.y=m+Math.sin(M*.32+a)*1.7,o.position.x=t+Math.sin(M*.055+a)*9,o.position.z=e+Math.cos(M*.047+a*1.3)*7,o.rotation.y=a+Math.sin(M*.08+a)*.25})}function Pi(n,t,e,i,s,r={}){const a=n.routes[t],l=n.nearestOnRoute(t,e[0],e[1]).idx,c=a.points[l],h=a.width/2+2.6,u=c.x+a.lx[l]*h*i,d=c.z+a.lz[l]*h*i,f=ne(u,d),g=Math.atan2(a.tx[l],a.tz[l]),v=ph(s,{bg:r.bg||"#1d4b8f",fg:r.fg||"#f7f3e8",border:r.border||"#f7f3e8",width:768,height:320,font:r.font||72,arrow:r.arrow??!1}),m=new me({map:v,roughness:.55,metalness:.1,side:je}),p=r.w||2.7,M=r.h||1.12,y=new Ht(new Ge(p,M),m),x=g+Math.PI;y.position.set(u,f+2.7,d),y.rotation.y=x,y.castShadow=!0,n.scene.add(y);const T=new Ht(new Se(.055,.07,2.8,8),n.materials.iron);if(T.position.set(u,f+1.4,d),T.castShadow=!0,n.scene.add(T),r.second){const A=ph(r.second,{bg:r.bg||"#1d4b8f",fg:r.fg||"#f7f3e8",border:r.border||"#f7f3e8",width:768,height:320,font:62,arrow:!0}),P=new Ht(new Ge(p,M),new me({map:A,roughness:.55,side:je}));P.position.set(u,f+2.7+M+.12,d),P.rotation.y=x,P.castShadow=!0,n.scene.add(P)}}function bx(n){yx(n),Sx(n),ta(n,{x:-135,z:-25,alt:74,scale:.85,seed:0,phase:.2}),ta(n,{x:-310,z:105,alt:112,scale:1.05,seed:1,phase:1.4}),ta(n,{x:225,z:165,alt:88,scale:.95,seed:2,phase:2.2}),ta(n,{x:-40,z:-360,alt:165,scale:1.1,seed:0,phase:3.1}),Pi(n,"grand",[112,150],1,["LUMIÈRE-SUR-VALLÉE","CHÂTEAU D’AURORE · 2,4 km"],{second:["A7 · NICE","SORTIE 24"],arrow:!0}),Pi(n,"circuit",[112,108],-1,["FESTIVAL DE LA LUMIÈRE","PLATEAU DE LAVANDE"],{bg:"#7c4a2b",arrow:!0,font:60}),Pi(n,"hill",[63,-164],1,["MONT VENTOUX","BELVÉDÈRE · 2,5 km"],{bg:"#7c4a2b",arrow:!0,font:70}),Pi(n,"grand",[250,205],-1,["CLOS DES LUMIÈRES","DÉGUSTATION · VISITES"],{bg:"#5b2b3a",font:64}),Pi(n,"grand",[-388,-236],1,["CHÂTEAU D’AURORE","MONUMENT HISTORIQUE"],{bg:"#6b4a25",arrow:!0,font:64}),Pi(n,"circuit",[-178,-45],-1,["LAC DES REFLETS","BASE NAUTIQUE · 900 m"],{bg:"#1f5d5a",arrow:!0,font:64}),Pi(n,"grand",[470,-183],-1,["LUMIÈRE-SUR-VALLÉE","CENTRE HISTORIQUE"],{bg:"#7c4a2b",font:64})}function Ex(){return ze(32,256,(n,t,e)=>{const i=n.createLinearGradient(0,e,0,0);i.addColorStop(0,"rgba(255,255,255,0.95)"),i.addColorStop(.22,"rgba(255,255,255,0.5)"),i.addColorStop(.65,"rgba(255,255,255,0.14)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e);for(let s=0;s<10;s++)n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(s*4+1,0,1,e)},{srgb:!1})}function Tx(n){return ze(1024,256,(t,e,i)=>{t.beginPath(),t.moveTo(44,18),t.lineTo(e-36-8,18),t.quadraticCurveTo(e-8,18,e-8,54),t.lineTo(e-8,i-18-36),t.quadraticCurveTo(e-8,i-18,e-36-8,i-18),t.lineTo(44,i-18),t.quadraticCurveTo(8,i-18,8,i-18-36),t.lineTo(8,54),t.quadraticCurveTo(8,18,44,18),t.closePath();const r=t.createLinearGradient(0,0,e,i);r.addColorStop(0,"rgba(8,14,28,0.94)"),r.addColorStop(1,"rgba(14,22,40,0.88)"),t.fillStyle=r,t.fill(),t.strokeStyle="rgba(255,255,255,0.16)",t.lineWidth=3,t.stroke(),t.fillStyle=n.accent,t.fillRect(30,36,16,i-72),t.textBaseline="middle",t.textAlign="left",t.font=`800 34px ${Vi}`,t.fillStyle=n.accent;try{t.letterSpacing="5px"}catch{}t.fillText(n.tag,72,78),t.font=`400 100px ${vr}`,t.fillStyle="#ffffff";try{t.letterSpacing="2px"}catch{}t.fillText(n.name.toUpperCase(),68,152),t.font=`700 30px ${Vi}`,t.fillStyle="rgba(255,255,255,0.62)";try{t.letterSpacing="2px"}catch{}t.fillText("DRIVE IN  ·  PRESS  E",72,214),t.fillStyle=n.accent,t.beginPath(),t.roundRect(e-170,48,110,110,22),t.fill(),t.fillStyle="#0a1020",t.font=`800 78px ${Vi}`,t.textAlign="center",t.fillText("E",e-115,106)})}function wx(){return ze(256,256,(n,t,e)=>{const i=n.createRadialGradient(t/2,e/2,20,t/2,e/2,t/2);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.62,"rgba(255,255,255,0)"),i.addColorStop(.78,"rgba(255,255,255,0.75)"),i.addColorStop(.86,"rgba(255,255,255,0.2)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)},{srgb:!1})}function Ax(n){n.eventMarkers={};const t=Ex(),e=wx();for(const i of pn){const s=n.nearestOnRoute(i.route,i.startAnchor[0],i.startAnchor[1]),r=n.routes[i.route],a=r.points[s.idx],o=Math.atan2(r.tx[s.idx],r.tz[s.idx]),l=ne(a.x,a.z);n.eventStartInfo=n.eventStartInfo||{},n.eventStartInfo[i.id]={x:a.x,z:a.z,y:l,heading:o,idx:s.idx,cum:s.cum};const c=new fn;c.position.set(a.x,l+.08,a.z);const h=new xt(i.accent),u=new kn({map:t,color:h.clone().multiplyScalar(2.2),transparent:!0,opacity:.62,blending:Gi,depthWrite:!1,side:je,fog:!1}),d=new Ht(new Se(1.5,2.1,26,20,1,!0),u);d.position.y=13,d.renderOrder=5,c.add(d);const f=new Ht(new Ge(11,11),new kn({map:e,color:h.clone().multiplyScalar(2),transparent:!0,opacity:.95,blending:Gi,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-6}));f.rotation.x=-Math.PI/2,f.position.y=.05,f.renderOrder=4,c.add(f);const g=new Ht(new jn(3.35,.075,8,56),new kn({color:h.clone().multiplyScalar(2.8),transparent:!0,opacity:.85,blending:Gi,depthWrite:!1,fog:!1}));g.rotation.x=Math.PI/2,g.position.y=.06,c.add(g);const v=Tx(i),m=new ba({map:v,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1}),p=new Nl(m);p.scale.set(12.2,3.05,1),p.position.y=7.6,p.renderOrder=8,c.add(p),n.scene.add(c),n.eventMarkers[i.id]={group:c,beam:d,ring:g,halo:f,label:p,color:h,baseY:l+.08}}}function Rx(n){ux(n),xx(n),Mx(n),bx(n),Ax(n)}const Cx=n=>n.index?n.toNonIndexed():n;function wn(n){let t=Cx(n);for(const e of Object.keys(t.attributes))["position","normal","uv"].includes(e)||t.deleteAttribute(e);return t.attributes.uv||t.setAttribute("uv",new Ue(new Float32Array(t.attributes.position.count*2),2)),t}function js(n,t,e,i,s=null){const r=new ou(n,t,e.length),a=new pe,o=new si,l=new an,c=new U,h=new U;return e.forEach((u,d)=>{i(u,c,h,l,a,o),r.setMatrixAt(d,a),s&&r.setColorAt(d,s(u,d))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=!0,r.receiveShadow=!0,r}function Px(n){const t=mn(987654),e=Object.values(n.routes),i=[[426,24,26],[440,44,20],[44,238,24],[61,228,16],[-248,146,13],[-396,66,11],[-312,-352,72],[481,-156,0]],s=(_,S,w,I={})=>{if(Math.hypot(_,S)>1120||n.roadInfo(_,S).dist<5.75+w)return!1;for(const z of Hn){const{u:V,v:W}=Aa(z,_,S);if(Math.abs(V)<z.w/2+4&&Math.abs(W)<z.d/2+4)return!1}if(Math.hypot(_-Gt.lake.x,S-Gt.lake.z)<Gt.lake.radius+6||Math.hypot(_-Gt.village.x,S-Gt.village.z)<118||Math.hypot(_- -15,S-28)<168)return!1;for(const[z,V,W]of i)if(W>0&&Math.hypot(_-z,S-V)<W)return!1;return!0},r=(_,S)=>{const w=e[Math.floor(t()*e.length)],I=Math.floor(t()*w.count),N=t()>.5?1:-1,z=w.width/2+_+t()*(S-_);return{x:w.points[I].x+w.lx[I]*z*N,z:w.points[I].z+w.lz[I]*z*N}},a=[],o=[],l=[],c=["#2f4a2a","#37552f","#2a4230","#3f5c33","#314d2c","#44603a"],h=["#4d6b35","#5b7a3b","#6b8742","#496334","#7a8c45","#58723a","#91933f"],u=["#b8862e","#c99536","#d1a03e","#a87a2b"],d=["#566b39","#6d7c43","#7f8548","#4a5e34","#9a8f50","#6f7f52"];let f=0;for(;o.length<235&&f++<12e3;){const _=t()<.48?r(5.5,24):{x:(t()*2-1)*1040,z:(t()*2-1)*1040};if(!s(_.x,_.z,4.2)||o.some(w=>Math.hypot(w.x-_.x,w.z-_.z)<5.5))continue;const S=t()<.14;o.push({x:_.x,z:_.z,s:.82+t()*.62,yScale:.86+t()*.38,rot:t()*6.28,palette:S?u:h})}for(const[_,S]of[[441,-150],[518,-169],[498,-136],[459,-135],[568,-150],[391,-181]])o.push({x:_,z:S,s:.95+t()*.18,yScale:.95,rot:t()*6.28,palette:h});for(let _=0;_<12;_++){const S=2.1+_*.37,w=Gt.lake.radius+11+t()*9,I=Gt.lake.x+Math.cos(S)*w,N=Gt.lake.z+Math.sin(S)*w;s(I,N,3.5)&&o.push({x:I,z:N,s:.9+t()*.25,yScale:1.25+t()*.25,rot:t()*6.28,palette:t()>.5?u:h})}for(f=0;a.length<180&&f++<12e3;){let _;const S=t();if(S<.3)_=r(4.5,11);else if(S<.52){const w=Hn[0],I=t()>.5?1:-1,N=(t()*2-1)*(w.w/2+14),z=I*(w.d/2+5+t()*16),V=Math.cos(w.rot),W=Math.sin(w.rot);_={x:w.x+N*V-z*W,z:w.z+N*W+z*V}}else _={x:(t()*2-1)*1040,z:(t()*2-1)*1040};s(_.x,_.z,3.2)&&(a.some(w=>Math.hypot(w.x-_.x,w.z-_.z)<3.2)||a.push({x:_.x,z:_.z,s:.72+t()*.55,yScale:.9+t()*.45,rot:t()*6.28}))}{const _=Hn[0],S=Math.cos(_.rot),w=Math.sin(_.rot);for(let I=0;I<13;I++){const N=-_.w/2-4+I*(_.w+8)/12,z=-_.d/2-5.5+(t()-.5)*2.2;a.push({x:_.x+N*S-z*w,z:_.z+N*w+z*S,s:.82+t()*.3,yScale:1+t()*.3,rot:t()*6.28})}for(const[I,N]of[[_.w/2+5,_.d/2+4],[_.w/2+5,_.d/2+12],[-_.w/2-5,-_.d/2-5]])a.push({x:_.x+I*S-N*w,z:_.z+I*w+N*S,s:.86,yScale:1.1,rot:1})}{const _=n.routes.drive;for(let S=2;S<_.count-1;S+=3){const w=_.points[S];for(const I of[-1,1]){const N=7+S%2*.5,z=w.x+_.lx[S]*N*I,V=w.z+_.lz[S]*N*I;a.push({x:z,z:V,s:.62+t()*.12,yScale:.8+t()*.12,rot:t()*6.28})}}}{const{x:_,z:S,ry:w}=n.chateauInfo||{x:-312,z:-352,ry:-.12},I=Math.cos(w),N=Math.sin(w);for(const z of[-19.6,19.6])for(const V of[13,21.5,30,38])a.push({x:_+z*I+V*N,z:S-z*N+V*I,s:.66+t()*.1,yScale:.95+t()*.15,rot:t()*6.28})}for(f=0;l.length<420&&f++<9e3;){const _=t()<.45?r(3,18):{x:(t()*2-1)*1120,z:(t()*2-1)*1120};s(_.x,_.z,1.5)&&l.push({x:_.x,z:_.z,s:.6+t()*1.25,rot:t()*6.28})}const g=va([wn(new Dn(1,4.6,7).translate(0,3.5,0)),wn(new Dn(.78,3.4,7).translate(0,5.8,0)),wn(new Dn(.5,2.5,7).translate(0,7.6,0)),wn(new Se(.55,.95,1.2,7).translate(0,1.4,0))]),v=wn(new Se(.16,.24,1.8,6).translate(0,.9,0)),m=va([wn(new zi(2.35,1).scale(1.15,.9,1.15).translate(0,5.25,0)),wn(new zi(1.75,1).scale(1.05,.92,1).translate(1.55,4.55,.45)),wn(new zi(1.65,1).scale(1.05,.88,1.1).translate(-1.45,4.65,-.55)),wn(new zi(1.5,1).translate(.15,6.65,-.3))]),p=wn(new Se(.25,.42,3.6,8).translate(0,1.8,0)),M=wn(new zi(.95,1).scale(1.15,.72,1.1).translate(0,.55,0)),y=new me({color:16777215,roughness:.94,metalness:0,envMapIntensity:.3}),x=new me({color:5192489,roughness:.95}),T=new me({color:16777215,roughness:1}),A=_=>ne(_.x,_.z),P=(_,S,w,I,N,z,V=0)=>{I.set(0,_.rot,0),z.setFromEuler(I),S.set(_.x,A(_)+V,_.z),w.set(_.s,_.s*(_.yScale||1),_.s),N.compose(S,z,w)};n.scene.add(js(g,y,a,P,_=>new xt(c[Math.floor(t()*c.length)]))),n.scene.add(js(v,x,a,(_,S,w,I,N,z)=>P(_,S,w,I,N,z,-.05),null)),n.scene.add(js(m,y,o,P,_=>new xt(_.palette[Math.floor(t()*_.palette.length)]))),n.scene.add(js(p,x,o,(_,S,w,I,N,z)=>P(_,S,w,I,N,z,-.05),null));const C=js(M,T,l,P,_=>new xt(d[Math.floor(t()*d.length)]));C.castShadow=!1,n.scene.add(C),n.treeCount=a.length+o.length}const Lx=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Dx=`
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
}`;function gh(n){return new Ye({uniforms:n,vertexShader:Lx,fragmentShader:Dx,side:tn,depthWrite:!1,fog:!1})}class Ix{constructor(t,e){this.scene=t,this.renderer=e,this.animated=[],this.colliders=[],this.routes={},this.sampleGrid=new Map,this.sunDir=new U(-.84,.205,.31).normalize(),this.rng=mn(20260714),this.textures=this.makeTextures(),this.materials=this.makeMaterials(),this.buildSkyAndLights(),this.buildTerrain(),this.buildRoads(),this.buildFields(),this.buildLake(),lx(this),Rx(this),Px(this),this.buildEnvironment()}makeTextures(){const t={};return t.asphalt=Kv(),t.gravel=Jv(),t.terrain=jv(),t.terrain.repeat.set(96,96),t.lavender=Qv(),t.vineyard=tx(),t.sunflower=ex(),t.flare=sx(),t.smoke=ix(),t.cloud=nx(),t}makeMaterials(){const t=s=>new me(s),e=s=>new vs(s),i={};return i.asphalt=t({map:this.textures.asphalt,roughness:.82,metalness:.02,envMapIntensity:.55}),i.gravel=t({map:this.textures.gravel,roughness:.95,metalness:0,envMapIntensity:.35}),i.shoulder=t({color:9403745,roughness:1,metalness:0}),i.terrain=t({map:this.textures.terrain,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.45}),i.lavender=t({map:this.textures.lavender,roughness:.96,metalness:0,envMapIntensity:.25}),i.vineyard=t({map:this.textures.vineyard,roughness:.96,metalness:0,envMapIntensity:.25}),i.sunflower=t({map:this.textures.sunflower,roughness:.95,metalness:0,envMapIntensity:.25}),i.wallCream=t({color:15786692,roughness:.92}),i.wallOchre=t({color:15122823,roughness:.92}),i.wallRose=t({color:15319980,roughness:.92}),i.wallWhite=t({color:15985369,roughness:.9}),i.wallBeige=t({color:14600612,roughness:.92}),i.chateauStone=t({color:15655624,roughness:.82,envMapIntensity:.5}),i.stone=t({color:11838860,roughness:.95}),i.stoneDark=t({color:8484202,roughness:.95}),i.roofTerracotta=t({color:12739389,roughness:.82,envMapIntensity:.35}),i.roofTerracottaDark=t({color:10899248,roughness:.85}),i.roofSlate=t({color:4346731,roughness:.62,metalness:.12,envMapIntensity:.8}),i.roofSlateDark=t({color:3095634,roughness:.6,metalness:.15,envMapIntensity:.8}),i.trim=t({color:16183263,roughness:.8}),i.wood=t({color:6044710,roughness:.85}),i.woodDark=t({color:3877405,roughness:.85}),i.doorGreen=t({color:3364938,roughness:.75}),i.doorRed=t({color:8007466,roughness:.75}),i.shutterBlue=t({color:4157344,roughness:.8}),i.shutterSage=t({color:7770492,roughness:.82}),i.shutterRed=t({color:10242621,roughness:.82}),i.shutterLav=t({color:8219299,roughness:.82}),i.iron=t({color:2106411,roughness:.42,metalness:.8,envMapIntensity:1}),i.gold=t({color:14856266,roughness:.25,metalness:.95,envMapIntensity:1.4}),i.glass=t({color:1450543,roughness:.12,metalness:.55,envMapIntensity:1.3}),i.glassLit=t({color:4927768,emissive:16757850,emissiveIntensity:2.8,roughness:.3}),i.lampGlow=t({color:16769184,emissive:16761962,emissiveIntensity:5,roughness:.4}),i.hedge=t({color:3099178,roughness:1}),i.hedgeLight=t({color:4744762,roughness:1}),i.whiteFabric=t({color:16117988,roughness:.8}),i.fabricBlue=t({color:2052056,roughness:.75}),i.fabricRed=t({color:14826556,roughness:.75}),i.fabricYellow=t({color:16764735,roughness:.7}),i.fabricNavy=t({color:1055283,roughness:.8}),i.water=e({color:1726064,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.9,envMapIntensity:1.5,side:je}),i.water.normalMap=this.makeWaterNormal(),i.water.normalScale.set(.35,.35),i.water.normalMap.repeat.set(9,9),i.soil=t({color:7166529,roughness:1}),i.flowerPurple=t({color:8017352,roughness:.9,emissive:3808368,emissiveIntensity:.25}),i.flowerPink=t({color:14708891,roughness:.9}),i.slateBlue=t({color:5598088,roughness:.7}),i}makeWaterNormal(){return ze(256,256,(t,e,i)=>{const s=mn(77);t.fillStyle="#8080ff",t.fillRect(0,0,e,i);for(let r=0;r<900;r++){const a=s()*e,o=s()*i,l=4+s()*16,c=t.createRadialGradient(a-l*.3,o-l*.3,0,a,o,l);c.addColorStop(0,"rgba(210,210,255,0.35)"),c.addColorStop(1,"rgba(128,128,255,0)"),t.fillStyle=c,t.fillRect(a-l,o-l,l*2,l*2)}},{repeat:!0,srgb:!1})}buildSkyAndLights(){const t={sunDir:{value:this.sunDir.clone()},sunColor:{value:new xt(38,26,13)},zenith:{value:new xt(.025,.105,.36)},horizon:{value:new xt(1.12,.58,.31)},groundCol:{value:new xt(.2,.16,.13)},cloudDark:{value:new xt(.46,.46,.62)},cloudLit:{value:new xt(1.34,.94,.7)},cloudCover:{value:0},cloudOpacity:{value:.86},flash:{value:0},cloudShift:{value:0}};this.skyUniforms=t,this.skyMat=gh(t),this.skyMesh=new Ht(new Ds(4200,40,24),this.skyMat),this.skyMesh.frustumCulled=!1,this.skyMesh.renderOrder=-10,this.scene.add(this.skyMesh),this.scene.fog=new Ul(13081469,46e-5);const e=new $d(10470655,7231035,.9);this.scene.add(e),this.hemi=e;const i=new Hc(16765088,3.7);i.castShadow=!0;const s=this.renderer.getContext(),r=s.getExtension("WEBGL_debug_renderer_info"),a=(r?s.getParameter(r.UNMASKED_RENDERER_WEBGL):s.getParameter(s.RENDERER))||"",o=/SwiftShader|llvmpipe|Software/i.test(a);this.isSoftware=o,this.rendererName=a,i.shadow.mapSize.set(o?1024:2048,o?1024:2048),i.shadow.camera.left=-62,i.shadow.camera.right=62,i.shadow.camera.top=62,i.shadow.camera.bottom=-62,i.shadow.camera.near=20,i.shadow.camera.far=520,i.shadow.bias=-35e-5,i.shadow.normalBias=.035,this.scene.add(i),this.scene.add(i.target),this.sun=i;const l=new Hc(8365823,.55);l.position.set(120,80,-160),this.scene.add(l),this.rim=l;const c=new ba({map:this.textures.flare,color:new xt(2,1.3,.7),transparent:!0,blending:Gi,depthWrite:!1,depthTest:!0,opacity:.9,fog:!1});this.flare=new Nl(c),this.flare.scale.set(420,420,1),this.scene.add(this.flare)}buildEnvironment(){const t=new dl(this.renderer),e=new ru,i=gh({sunDir:{value:this.sunDir.clone()},sunColor:{value:new xt(60,42,22)},zenith:{value:this.skyUniforms.zenith.value.clone()},horizon:{value:this.skyUniforms.horizon.value.clone()},groundCol:{value:new xt(.1,.09,.07)},cloudDark:{value:new xt(.46,.46,.62)},cloudLit:{value:new xt(1.34,.94,.7)},cloudCover:{value:0},cloudOpacity:{value:.86},flash:{value:0},cloudShift:{value:0}}),s=new Ht(new Ds(100,32,20),i);e.add(s);const r=new Ht(new Ps(120,24),new kn({color:4997170}));r.rotation.x=-Math.PI/2,r.position.y=-4,e.add(r);const a=t.fromScene(e,.02,.1,500);this.scene.environment=a.texture,this.scene.environmentIntensity=.75,t.dispose(),i.dispose()}buildTerrain(){const t=Gt.size,e=this.isSoftware?180:240,i=new Ge(t,t,e,e);i.rotateX(-Math.PI/2);const s=i.attributes.position,r=new Float32Array(s.count*3),a=new xt,o=new xt(7306813),l=new xt(9147723);new xt(10853204);const c=new xt(5992765),h=new xt(12165215),u=new xt(9207918),d=new xt(10129796),f=new xt(13679757),g=new xt(6706239),v=new xt;for(let p=0;p<s.count;p++){const M=s.getX(p),y=s.getZ(p),x=ne(M,y);s.setY(p,x);const T=Pn(M*.011+4,y*.011+9,3),A=Pn(M*.0038+1,y*.0038+2,3),P=Au(M*.06,y*.06);a.copy(o).lerp(l,Re(.3,.7,T)).lerp(c,Re(.35,.75,A)*.55),A>.58&&a.lerp(h,Re(.58,.78,A)*.55);const C=Zv(M,y);C&&(v.set(C.color),a.lerp(v,.82+(P-.5)*.14));for(const w of Hn){const{u:I,v:N}=Aa(w,M,y);if(Math.abs(I)<w.w/2+3&&Math.abs(N)<w.d/2+3){a.copy(g).lerp(o,.18);break}}const _=Math.hypot(M-Gt.lake.x,y-Gt.lake.z);_<Gt.lake.radius+16&&a.lerp(f,(1-Re(Gt.lake.radius-6,Gt.lake.radius+16,_))*.9),a.lerp(v.set(9079386),Re(38,62,x)*.55),a.lerp(u,Re(62,88,x)*.7),a.lerp(d,Re(88,120,x)*.65);const S=.92+(Pn(M*.017+20,y*.017+5,2)-.5)*.28;r[p*3]=a.r*S*1.16,r[p*3+1]=a.g*S*1.16,r[p*3+2]=a.b*S*1.16}i.setAttribute("color",new Ue(r,3)),i.computeVertexNormals();const m=new Ht(i,this.materials.terrain);m.receiveShadow=!0,m.matrixAutoUpdate=!1,this.terrain=m,this.scene.add(m)}buildRoads(){for(const t of wa)this.createRoute(t)}createRoute(t){const e=t.points.map(([C,_])=>new U(C,0,_)),i=new uu(e,t.closed,"centripetal",.5),s=i.getLength(),r=Math.round(s/3.5),a=i.getSpacedPoints(r);t.closed&&a.pop();const o=[],l=[],c=[],h=[];let u=0;for(let C=0;C<a.length;C++){const _=a[C];C>0&&(u+=Math.hypot(_.x-a[C-1].x,_.z-a[C-1].z)),o.push(_.x),l.push(_.z),c.push(ne(_.x,_.z)),h.push(u)}let d=u;t.closed&&(d+=Math.hypot(a[0].x-a[a.length-1].x,a[0].z-a[a.length-1].z));const f=o.length,g=new Float32Array(f),v=new Float32Array(f),m=new Float32Array(f),p=new Float32Array(f);for(let C=0;C<f;C++){const _=t.closed?(C-1+f)%f:Math.max(0,C-1),S=t.closed?(C+1)%f:Math.min(f-1,C+1);let w=o[S]-o[_],I=l[S]-l[_];const N=Math.hypot(w,I)||1;w/=N,I/=N,g[C]=w,v[C]=I,m[C]=I,p[C]=-w}const M={id:t.id,name:t.name,closed:t.closed,width:t.width,surface:t.surface,points:a.map((C,_)=>({x:o[_],z:l[_],y:c[_]})),count:f,length:d,cum:h,tx:g,tz:v,lx:m,lz:p,step:d/f,curve:i};this.routes[t.id]=M;const y=24;for(let C=0;C<f;C++){const _=`${Math.floor(o[C]/y)},${Math.floor(l[C]/y)}`;let S=this.sampleGrid.get(_);S||(S=[],this.sampleGrid.set(_,S)),S.push(t.id,C)}const x=t.width/2,T=(C,_,S,w)=>{const I=t.closed?f+1:f,N=new Float32Array(I*2*3),z=new Float32Array(I*2*2),V=[];for(let D=0;D<I;D++){const nt=D%f,tt=o[nt],pt=l[nt],Pt=c[nt]+_+(D===f&&t.closed?ne(tt,pt)-c[nt]:0),Ot=m[nt],Xt=p[nt];N[D*6+0]=tt+Ot*C,N[D*6+1]=Pt,N[D*6+2]=pt+Xt*C,N[D*6+3]=tt-Ot*C,N[D*6+4]=Pt,N[D*6+5]=pt-Xt*C;const qt=(h[nt]+(D===f&&t.closed?d-h[nt]:0))/w;if(z[D*4+0]=0,z[D*4+1]=qt,z[D*4+2]=1,z[D*4+3]=qt,D<I-1){const K=D*2,it=D*2+1,_t=(D+1)*2,Et=(D+1)*2+1;V.push(K,it,_t,it,Et,_t)}}const W=new Fe;W.setAttribute("position",new Ue(N,3)),W.setAttribute("uv",new Ue(z,2)),W.setIndex(V),W.computeVertexNormals();const J=new Ht(W,S);return J.receiveShadow=!0,J.renderOrder=1,J},A=T(x+1.4,.055,this.materials.shoulder,10),P=T(x,.115,t.surface==="gravel"?this.materials.gravel:this.materials.asphalt,9);this.scene.add(A,P),M.roadMesh=P;for(let C=0;C<f;C++)c[C]+=.115;return M}buildFields(){for(const t of Hn){const e=t.type==="vineyard",i=t.type==="lavender"?this.materials.lavender:e?this.materials.vineyard:this.materials.sunflower,s=new Ge(t.w-2,t.d-2,26,16);s.rotateX(-Math.PI/2);const r=s.attributes.position,a=s.attributes.uv,o=Math.cos(t.rot),l=Math.sin(t.rot);for(let h=0;h<r.count;h++){const u=r.getX(h),d=r.getZ(h),f=t.x+u*o+d*l,g=t.z-u*l+d*o;r.setY(h,ne(f,g)+.055),e?a.setXY(h,d/12,u/12):a.setXY(h,u/12,d/12)}s.computeVertexNormals();const c=new Ht(s,i);c.position.set(t.x,0,t.z),c.rotation.y=t.rot,c.receiveShadow=!0,this.scene.add(c),t.mesh=c}}buildLake(){const t=Gt.lake,e=new Ht(new Ps(t.radius+6,72),this.materials.water);e.rotation.x=-Math.PI/2,e.position.set(t.x,-1.35,t.z),e.receiveShadow=!0,this.scene.add(e),this.lake=e,this.depth=0}roadInfo(t,e){const s=Math.floor(t/24),r=Math.floor(e/24);let a=null,o=1e12;for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const T=this.sampleGrid.get(`${s+y},${r+x}`);if(T)for(let A=0;A<T.length;A+=2){const P=this.routes[T[A]],C=T[A+1],_=P.points[C],S=t-_.x,w=e-_.z,I=S*S+w*w;I<o&&(o=I,a={r:P,i:C})}}if(!a)return{onRoad:!1,dist:999,route:null,idx:0,lateral:0,type:null};const{r:l,i:c}=a,h=l.points[c],u=Math.sqrt(o),d=t-h.x,f=e-h.z,g=d*l.lx[c]+f*l.lz[c],v=d*l.tx[c]+f*l.tz[c],m=l.width/2,p=u<=m+.9;let M=(l.cum[c]+v)/l.length;return l.closed&&(M=(M%1+1)%1),{onRoad:p,dist:u,route:l,idx:c,lateral:g,along:v,t:M,rawDist:u,heading:Math.atan2(l.tx[c],l.tz[c])}}nearestOnRoute(t,e,i,s=null,r=null){const a=this.routes[t],o=a.count;let l=0,c=o-1;if(s!=null)l=s-r,c=s+r;else{let M=0,y=1e12;for(let x=0;x<o;x+=6){const T=a.points[x],A=e-T.x,P=i-T.z,C=A*A+P*P;C<y&&(y=C,M=x)}l=M-8,c=M+8}let h=0,u=1e12;for(let M=l;M<=c;M++){let y=M;a.closed?y=(y%o+o)%o:y=Math.max(0,Math.min(o-1,y));const x=a.points[y],T=e-x.x,A=i-x.z,P=T*T+A*A;P<u&&(u=P,h=y)}const d=a.points[h],f=e-d.x,g=i-d.z,v=f*a.lx[h]+g*a.lz[h],m=f*a.tx[h]+g*a.tz[h];let p=a.cum[h]+m;return a.closed?p=(p%a.length+a.length)%a.length:p=Nt(p,0,a.length),{idx:h,dist:Math.sqrt(u),lateral:v,cum:p,heading:Math.atan2(a.tx[h],a.tz[h]),route:a}}surfaceAtCar(t,e){const i=this.roadInfo(t,e);return i.onRoad?i.route.surface==="gravel"?{type:"gravel",grip:.9,drag:.35,rough:.85,onRoad:!0,route:i.route}:{type:"asphalt",grip:1,drag:0,rough:.12,onRoad:!0,route:i.route}:{...$v(t,e),onRoad:!1}}setWetness(t){const e=Nt(t,0,1),i=this.materials;if(!i)return;i.asphalt.roughness=ue(.82,.27,e),i.asphalt.color.setScalar(ue(1,.72,e)),i.asphalt.envMapIntensity=ue(.55,1.42,e),i.gravel.roughness=ue(.95,.66,e),i.gravel.color.setScalar(ue(1,.8,e)),i.gravel.envMapIntensity=ue(.35,.72,e),i.terrain.roughness=ue(1,.84,e),i.terrain.color.setScalar(ue(1,.82,e)),i.terrain.envMapIntensity=ue(.45,.72,e);const s=ue(1,.86,e);i.lavender.color.setScalar(s),i.vineyard.color.setScalar(s),i.sunflower.color.setScalar(s),i.shoulder.color.setScalar(ue(1,.8,e)),this.water&&(i.water.roughness=ue(.06,.04,e))}update(t,e,i,s){this.skyMesh.position.copy(i.position),this.cloudShiftAcc=(this.cloudShiftAcc||0)+t*.006*(this.windSpeed??1),this.skyUniforms.cloudShift.value=this.cloudShiftAcc,this.flare&&this.flare.position.copy(i.position).addScaledVector(this.sunDir,1150),this.lake&&this.materials.water.normalMap.offset.set(e*.012,e*.007);for(const r of this.animated)r(t,e,i);s&&(this.sun.position.copy(s).addScaledVector(this.sunDir,260),this.sun.target.position.copy(s),this.sun.target.updateMatrixWorld())}}const Qs=new U;function _n(n,t,e,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Qs.copy(t),Qs[i]=0,Qs.normalize();const c=.5*a/(a+o),h=1-Qs.angleTo(n)/l;return Math.sign(Qs[e])===1?h*c:o/(a+o)+c+c*(1-h)}class Xl extends oi{constructor(t=1,e=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new U,c=new U,h=new U(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new U,m=.5/a;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[M+0]=_n(v,c,"z","y",r,i),f[M+1]=1-_n(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),f[M+0]=1-_n(v,c,"z","y",r,i),f[M+1]=1-_n(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),f[M+0]=1-_n(v,c,"x","z",r,t),f[M+1]=_n(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),f[M+0]=1-_n(v,c,"x","z",r,t),f[M+1]=1-_n(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),f[M+0]=1-_n(v,c,"x","y",r,t),f[M+1]=1-_n(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),f[M+0]=_n(v,c,"x","y",r,t),f[M+1]=1-_n(v,c,"y","x",r,e);break}}static fromJSON(t){return new Xl(t.width,t.height,t.depth,t.segments,t.radius)}}function Lt(n,t,e,i=.08,s=4){return new Xl(n,t,e,s,i)}function St(n,t,e,i=0,s=0,r=0,a=0,o=0,l=0,c=!0){const h=new Ht(n,t);return h.position.set(i,s,r),h.rotation.set(a,o,l),h.castShadow=c,h.receiveShadow=!1,e.add(h),h}function vh(n){const t=new Map;for(const e of[...n.children]){if(!e.isMesh)continue;e.updateMatrix();let i=e.geometry.clone();if(i.applyMatrix4(e.matrix),i.index){const r=i.toNonIndexed();i.dispose(),i=r}i.clearGroups();for(const r of Object.keys(i.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&i.deleteAttribute(r);i.attributes.normal||i.computeVertexNormals(),i.attributes.uv||i.setAttribute("uv",new Ue(new Float32Array(i.attributes.position.count*2),2));let s=t.get(e.material);s||(s={cast:!1,geos:[],fallback:e},t.set(e.material,s)),s.cast=s.cast||e.castShadow,s.geos.push(i),n.remove(e)}for(const[e,i]of t){let s;if(i.geos.length===1)s=i.geos[0];else{s=va(i.geos,!1);for(const a of i.geos)a.dispose();s||(s=i.geos[0])}const r=new Ht(s,e);r.castShadow=i.cast,r.receiveShadow=!1,n.add(r)}}function Ux({color:n=1525704,stripe:t=16052712,accent:e=14956335,plate:i="DH 512 · FR",simple:s=!1}={}){const r=new fn,a=new fn;a.position.y=0,r.add(a);const o=new vs({color:n,metalness:.7,roughness:.22,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.55}),l=new vs({color:new xt(n).multiplyScalar(.52),metalness:.72,roughness:.28,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3}),c=new vs({color:t,metalness:.35,roughness:.28,clearcoat:.95,clearcoatRoughness:.07,envMapIntensity:1.25}),h=new vs({color:e,metalness:.45,roughness:.28,clearcoat:.95,envMapIntensity:1.25}),u=new me({color:855827,metalness:.55,roughness:.32,envMapIntensity:1.2}),d=new me({color:592396,metalness:.1,roughness:.68,envMapIntensity:.65}),f=new me({color:723724,metalness:0,roughness:.9}),g=new me({color:14278374,metalness:1,roughness:.12,envMapIntensity:1.8}),v=new me({color:1711395,metalness:.86,roughness:.3,envMapIntensity:1.3}),m=new me({color:13094101,metalness:.95,roughness:.2,envMapIntensity:1.6}),p=new me({color:14692907,metalness:.3,roughness:.4,emissive:3802628,emissiveIntensity:.4}),M=new me({color:9278364,metalness:.9,roughness:.34,envMapIntensity:1.5}),y=new me({color:15843662,metalness:.95,roughness:.22,envMapIntensity:1.6}),x=new vs({color:661282,metalness:.55,roughness:.045,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.95}),T=new me({color:15266559,emissive:13624575,emissiveIntensity:5.2,roughness:.25,metalness:.2}),A=new me({color:16777215,emissive:14478591,emissiveIntensity:6.5,roughness:.3}),P=new me({color:4850692,emissive:16718354,emissiveIntensity:2.6,roughness:.3}),C=new me({color:14540253,emissive:16777215,emissiveIntensity:.2,roughness:.3}),_=new me({color:16754234,emissive:16742938,emissiveIntensity:1.7,roughness:.35}),S=new me({color:15196886,roughness:.65,metalness:.05}),w=ze(512,128,(j,L,Q)=>{j.fillStyle="#f3f1ea",j.fillRect(0,0,L,Q),j.strokeStyle="#20242c",j.lineWidth=8,j.strokeRect(6,6,L-12,Q-12),j.fillStyle="#1b3fa0",j.fillRect(6,6,58,Q-12),j.fillStyle="#f3f1ea",j.font='700 34px "Manrope", sans-serif',j.textAlign="center",j.textBaseline="middle",j.fillText("F",35,Q/2+2),j.fillStyle="#15181d",j.font='800 72px "Manrope", sans-serif',j.fillText(i,L/2+26,Q/2+4),j.fillStyle="#c02424",j.fillRect(L-58,6,52,Q-12)}),I=new me({map:w,roughness:.55,metalness:.15});St(Lt(1.72,.08,3.78,.035,3),d,a,0,.25,0),St(Lt(1.8,.22,4.3,.09,4),u,a,0,.36,0),St(Lt(1.91,.48,4.38,.19,6),o,a,0,.665,0);for(const j of[1,-1])St(Lt(.12,.14,2.3,.05,3),u,a,j*.95,.4,0),St(Lt(.035,.04,1.72,.015,2),h,a,j*.985,.43,0);St(Lt(1.84,.34,.62,.16,5),o,a,0,.67,2.05),St(Lt(1.66,.22,1.42,.11,5),o,a,0,.9,1.35,.035,0,0);for(const j of[1,-1])if(St(Lt(.05,.025,1.28,.012,2),l,a,j*.4,1.012,1.32,.035,0,0),!s){St(Lt(.34,.02,.27,.014,3),u,a,j*.31,1.014,1.22,.035,0,0,!1);for(let L=-1;L<=1;L++)St(Lt(.29,.014,.03,.006,2),l,a,j*.31,1.026,1.22+L*.075,.035,0,0,!1)}St(Lt(1.9,.065,.58,.03,3),u,a,0,.365,2.1);for(const j of[1,-1])St(Lt(.035,.13,.48,.015,2),u,a,j*.93,.44,2.09),St(Lt(.22,.04,.34,.02,2),u,a,j*.91,.5,2.08),St(Lt(.06,.03,.26,.01,2),h,a,j*1.01,.5,2.06,0,0,0,!1);St(Lt(1.02,.2,.1,.045,3),d,a,0,.59,2.325),St(Lt(.9,.165,.03,.012,2),u,a,0,.59,2.382,0,0,0,!1);for(let j=0;j<5;j++)St(Lt(.9,.016,.03,.005,2),u,a,0,.525+j*.033,2.392,0,0,0,!1);for(const j of[1,-1])St(Lt(.38,.16,.1,.04,3),d,a,j*.68,.63,2.31,0,j*.32,0),St(Lt(.28,.1,.03,.015,2),u,a,j*.7,.63,2.365,0,j*.32,0,!1);const N=St(new Se(.06,.06,.025,6),y,a,0,.775,2.365,Math.PI/2,0,0);N.castShadow=!1,St(Lt(.54,.15,.035,.012,2),u,a,0,.47,2.36),St(new Ge(.47,.115),I,a,0,.47,2.381,0,0,0,!1);for(const j of[1,-1])St(Lt(.5,.12,.08,.035,3),d,a,j*.6,.82,2.242,0,j*.26,j*-.1,!1),St(Lt(.44,.085,.14,.035,3),T,a,j*.6,.82,2.252,0,j*.26,j*-.1,!1),St(new Se(.052,.052,.12,14),T,a,j*.62,.822,2.275,Math.PI/2,0,0,!1),St(Lt(.3,.032,.07,.014,2),A,a,j*.63,.748,2.322,0,j*.26,j*-.08,!1),St(Lt(.07,.19,.08,.025,2),A,a,j*.835,.77,2.17,0,j*.4,0,!1),St(Lt(.38,.06,.12,.025,3),u,a,j*.6,.872,2.235,.02,j*.26,j*-.1),St(Lt(.035,.035,.18,.012,2),_,a,j*.952,.72,.66,0,0,0,!1);St(Lt(1.52,.46,2.02,.22,6),o,a,0,1.1,-.34),St(Lt(1.28,.11,1.42,.055,5),o,a,0,1.385,-.4);const z=s?3:4;St(Lt(1.43,.76,.055,.045,z),x,a,0,1.185,.635,-.86,0,0,!1),St(Lt(1.3,.6,.055,.045,z),x,a,0,1.22,-1.26,.98,0,0,!1);for(const j of[1,-1])St(Lt(.045,.29,1.36,.05,z),x,a,j*.752,1.205,-.3,0,0,j*-.12,!1),St(Lt(.06,.34,.1,.025,2),u,a,j*.765,1.19,-.36,0,0,j*-.12),St(Lt(.075,.075,1.32,.03,3),o,a,j*.655,1.415,-.42);for(const j of[1,-1])St(Lt(.2,.03,1.35,.012,2),c,a,j*.235,1.018,1.35,.035,0,0,!1),St(Lt(.2,.025,1.34,.012,2),c,a,j*.235,1.447,-.4,0,0,0,!1),St(Lt(.2,.03,.9,.012,2),c,a,j*.235,.94,-1.72,.07,0,0,!1);for(const j of[1,-1])St(Lt(.32,.085,.06,.028,2),u,a,j*.97,1,.46),St(Lt(.2,.13,.16,.05,3),o,a,j*1.08,1.035,.48),St(Lt(.14,.022,.025,.008,2),_,a,j*1.08,1.045,.565,0,0,0,!1);if(!s){for(const L of[1,-1])St(Lt(.03,.055,.36,.012,2),c,a,L*.958,.78,-.92,0,0,0,!1),St(Lt(.03,.055,.2,.012,2),h,a,L*.958,.73,-.96,0,0,0,!1),St(Lt(.035,.035,.24,.012,2),u,a,L*.958,.9,-.2),St(Lt(.07,.34,.05,.02,2),u,a,L*.77,.96,.62,-.55,0,0),St(Lt(.035,.13,.3,.015,2),u,a,L*.955,.79,.82,0,0,0,!1),St(Lt(.04,.028,.24,.01,2),h,a,L*.966,.825,.82,0,0,0,!1),St(Lt(.04,.028,.24,.01,2),h,a,L*.966,.755,.82,0,0,0,!1);const j=St(new Se(.075,.075,.02,18),u,a,-.957,.8,-1.2,0,0,Math.PI/2,!1);j.castShadow=!1,St(new Dn(.055,.17,6),u,a,0,1.52,-.98,-.25,0,0,!1)}St(Lt(1.79,.2,1.15,.1,4),o,a,0,.915,-1.64,-.025,0,0),St(Lt(1.72,.05,.34,.022,3),u,a,0,1.085,-2.12,.13,0,0),St(Lt(1.56,.018,.055,.008,2),h,a,0,1.085,-2.285,.13,0,0,!1);for(const j of[1,-1])St(Lt(.035,.16,.44,.018,2),h,a,j*.865,1.06,-2.1,.04,0,0),St(Lt(.06,.18,.22,.025,2),u,a,j*.56,1,-2.1);St(Lt(.07,.035,.05,.012,2),P,a,0,1.03,-2.165,0,0,0,!1),St(Lt(1.84,.32,.32,.13,4),l,a,0,.58,-2.1),St(Lt(1.56,.18,.28,.05,3),u,a,0,.41,-2.1);for(let j=-3;j<=3;j++)St(Lt(.045,.2,.36,.015,2),u,a,j*.2,.38,-2.16);for(const j of[1,-1])St(new Se(.075,.085,.26,16,1,!0),g,a,j*.46,.47,-2.23,Math.PI/2,0,0),St(new Se(.058,.07,.12,16),d,a,j*.46,.47,-2.28,Math.PI/2,0,0);St(Lt(1.64,.1,.03,.02,2),u,a,0,.856,-2.275,0,0,0,!1),St(Lt(1.5,.058,.09,.025,3),P,a,0,.86,-2.292,0,0,0,!1);for(const j of[1,-1])St(Lt(.085,.21,.09,.03,3),P,a,j*.74,.785,-2.275,0,j*-.25,.15,!1),St(Lt(.16,.055,.07,.02,2),C,a,j*.42,.665,-2.296,0,0,0,!1),St(Lt(.1,.04,.04,.015,2),_,a,j*.84,.6,-2.265,0,0,0,!1),St(Lt(.06,.035,.03,.012,2),P,a,j*.83,.52,-2.27,0,0,0,!1);const V=St(new Se(.045,.045,.02,6),y,a,0,.78,-2.305,Math.PI/2,0,0,!1);V.castShadow=!1,St(Lt(.68,.2,.025,.01,2),u,a,0,.655,-2.305),St(new Ge(.6,.15),I,a,0,.655,-2.322,0,Math.PI,0,!1);for(const j of[1,-1])St(Lt(.14,.022,.03,.008,2),A,a,j*.22,.755,-2.3,0,0,0,!1);St(Lt(.04,.04,.16,.012,2),h,a,.62,.43,-2.27,0,0,0,!1);for(const j of[1,-1])for(const L of[1.36,-1.36])St(Lt(.2,.28,1.02,.11,4),o,a,j*.925,.72,L),St(Lt(.24,.42,.86,.16,4),d,a,j*.9,.46,L);const W=[],J=.35,D=.28,nt=new Se(J,J,D,30,1,!0);nt.rotateZ(Math.PI/2);const tt=new jn(J-.055,.052,8,30);tt.rotateY(Math.PI/2);const pt=new Se(.25,.25,D+.006,26,1,!0);pt.rotateZ(Math.PI/2);const Pt=new Se(.238,.238,.016,22);Pt.rotateZ(Math.PI/2);const Ot=new Se(.2,.2,.028,22);Ot.rotateZ(Math.PI/2);const Xt=new Se(.09,.09,.035,16);Xt.rotateZ(Math.PI/2);const qt=new jn(.252,.022,8,30);qt.rotateY(Math.PI/2);const K=new Se(.064,.07,.055,14);K.rotateZ(Math.PI/2);const it=new Se(.042,.042,.022,12);it.rotateZ(Math.PI/2);const _t=Lt(.045,.225,.054,.014,2),Et=new jn(J-.072,.006,5,34);Et.rotateY(Math.PI/2);const yt=new jn(J-.006,.007,4,32);yt.rotateY(Math.PI/2);const Yt=(j,L,Q)=>{const st=new fn;st.position.set(j,J,L),r.add(st);const $=new fn;st.add($);const et=new Ht(nt,f);et.castShadow=!0,$.add(et);for(const Z of[-1,1]){const wt=new Ht(tt,f);wt.position.x=Z*(D/2-.016),wt.castShadow=!0,$.add(wt)}const ft=new Ht(Et,S);if(ft.position.x=Q*(D/2+.038),ft.castShadow=!1,$.add(ft),!s)for(const Z of[-.075,0,.075]){const wt=new Ht(yt,f);wt.position.x=Z,wt.castShadow=!1,$.add(wt)}const ot=new Ht(Pt,d);ot.position.x=-Q*.115,$.add(ot);const mt=new Ht(Ot,M);mt.position.x=Q*.105,mt.castShadow=!1,$.add(mt);const Qt=new Ht(Xt,v);Qt.position.x=Q*.11,$.add(Qt);const Kt=new Ht(pt,v);Kt.castShadow=!1,$.add(Kt);const R=new Ht(qt,g);R.position.x=Q*.142,$.add(R);const b=new Ht(K,m);b.position.x=Q*.155,$.add(b);const G=new Ht(it,y);G.position.x=Q*.172,G.castShadow=!1,$.add(G);const Y=5;for(let Z=0;Z<Y;Z++){const wt=Z*Math.PI*2/Y,gt=new Ht(_t,m);if(gt.position.set(Q*.152,Math.cos(wt)*.136,Math.sin(wt)*.136),gt.rotation.x=-wt,gt.castShadow=!1,$.add(gt),!s)for(const Ft of[-1,1]){const Dt=new Ht(_t,m),ct=wt+Ft*.16;Dt.position.set(Q*.145,Math.cos(ct)*.132,Math.sin(ct)*.132),Dt.rotation.x=-ct,Dt.scale.set(.68,.74,.8),Dt.castShadow=!1,$.add(Dt)}}const at=new Ht(Lt(.06,.18,.1,.028,2),p);return at.position.set(Q*.13,.035,-.155),at.castShadow=!1,st.add(at),vh($),W.push({pivot:st,spin:$,outer:Q,front:L>0}),st};return Yt(.865,1.36,1),Yt(-.865,1.36,-1),Yt(.865,-1.36,1),Yt(-.865,-1.36,-1),vh(a),{root:r,body:a,wheels:W,mats:{paint:o,tailMat:P,reverseMat:C,headMat:T,drlMat:A,glass:x,accentMat:h,amberMat:_},dims:{length:4.62,width:1.98,height:1.46}}}const Pu={wheelbase:2.72,a:1.24,b:1.48,muFront:1.34,muRear:1.38,topSpeed:64,gearTopKmh:[52,88,126,164,202,252]},ea=Pu.gearTopKmh;class Nx{constructor(){this.x=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.speed=0,this.vLong=0,this.vLat=0,this.gear=1,this.rpm=950,this.shiftTimer=0,this.throttle=0,this.brake=0,this.handbrake=0,this.steerInput=0,this.longAccel=0,this.latAccel=0,this.bodyPitch=0,this.bodyRoll=0,this.slipAngle=0,this.slipRear=0,this.slipFront=0,this.drifting=!1,this.driftIntensity=0,this.tireSmoke=0,this.wheelSpin=0,this.onRoad=!1,this.surface={type:"asphalt",grip:1,drag:0,rough:0},this.reverse=!1,this.airTime=0}reset(t,e,i){this.x=t,this.z=e,this.yaw=i,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.speed=0,this.vLong=0,this.vLat=0,this.gear=1,this.rpm=950,this.shiftTimer=0,this.throttle=0,this.brake=0,this.handbrake=0,this.steerInput=0,this.longAccel=0,this.latAccel=0,this.bodyPitch=0,this.bodyRoll=0,this.slipAngle=0,this.slipRear=0,this.slipFront=0,this.drifting=!1,this.driftIntensity=0,this.tireSmoke=0,this.wheelSpin=0}step(t,e,i,s){if(t=Math.min(t,.05),t<=0)return;s||(s={gx:0,gz:0}),s.gx=s.gx||0,s.gz=s.gz||0;const r=Pu;this.surface=i;const a=i.grip??1,o=Nt(e.throttle||0,0,1),l=Nt(e.brake||0,0,1),c=Nt(e.handbrake||0,0,1),h=Nt(e.steer||0,-1,1);this.throttle=Ae(this.throttle,o,10,t),this.brake=Ae(this.brake,l,14,t),this.handbrake=Ae(this.handbrake,c,16,t),this.steerInput=h;const u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=Math.cos(this.yaw),g=-Math.sin(this.yaw);let v=this.vx*u+this.vz*d,m=this.vx*f+this.vz*g;const p=Math.hypot(v,m),M=.56/(1+p*.052)+.028,y=h*M,x=Math.abs(y)<Math.abs(this.steer)?5.4:3.9;this.steer+=Nt(y-this.steer,-x*t,x*t);const T=Math.abs(v)*3.6;this.shiftTimer>0&&(this.shiftTimer-=t),this.gear<6&&T>ea[this.gear-1]-2&&o>.25?(this.gear++,this.shiftTimer=.16):this.gear>1&&T<ea[this.gear-2]-12&&(this.gear--,this.shiftTimer=.1);const A=this.gear===1?0:ea[this.gear-2]-8,P=ea[this.gear-1];let C=950+Nt((T-A)/(P-A),0,1.08)*6500;p<3&&(C=950+o*2400),T>250&&(C=7600*Nt(T/255,.9,1.02)),this.rpm=Ae(this.rpm,Nt(C,900,7900),9,t);const _=Nt(Math.abs(v)/(r.topSpeed*1.12),0,1);let S=o*12.4*Math.pow(1-_,.72);o<.05&&Math.abs(v)>.5&&(S-=Math.sign(v)*.85),this.shiftTimer>0&&(S*=.25);let w=0,I=0,N=!1;l>.01&&(v>.45?w=l*16.5:v>-13&&o<.2?(I=-l*5.8,N=!0):v<=-.45&&(w=-l*13)),o>.01&&v<-.5&&(w=-o*12,S=0,I=0),this.reverse=N||v<-.3&&l>.1;const z=Nt(this.longAccel/9.81,-1.15,1.15),V=Nt(.5-z*.105,.24,.76),W=1-V,J=r.muFront*V*9.81*a,D=r.muRear*W*9.81*a;if(S>0){const R=D*.94;S>R?(this.wheelSpin=Nt((S-R)/5,0,1),S=R):this.wheelSpin=Ae(this.wheelSpin,0,5,t)}else this.wheelSpin=Ae(this.wheelSpin,0,4,t);const nt=.016+(i.drag||0)*.035;let tt=S+I-Math.sign(v)*w;c>.05&&Math.abs(v)>.2&&(tt-=Math.sign(v)*c*5.2),tt-=48e-5*v*Math.abs(v),tt-=nt*v,tt-=Math.sign(v)*(.16+(i.drag||0)*.26)*Nt(Math.abs(v)/.8,0,1);const pt=s.gx*u+s.gz*d,Pt=Math.abs(v)+.75,Ot=v>=0?1:-1,Xt=Math.atan2(m+this.yawRate*r.a,Pt)-this.steer*Ot,qt=Math.atan2(m-this.yawRate*r.b,Pt);this.slipFront=Xt,this.slipRear=qt;const K=Nt(Math.abs(S-Math.sign(v)*(w*.35+c*4))/Math.max(D,1),0,1.15);let it=D*Math.sqrt(Math.max(.1,1-.78*K*K));c>.05&&(it*=ue(1,.3,c)),it*=this.rearGripMul??1,i.grip<.8&&(it*=.97);const _t=J*Math.sqrt(Math.max(.2,1-.28*Nt(w*.55/Math.max(J,1),0,1)**2)),Et=Re(.2,2.6,p);let yt=Nt(-82*Xt,-_t,_t)*Et,Yt=Nt(-98*qt,-it,it)*Et;N&&(yt=-yt*.7,Yt=-Yt*.7);const j=yt*Math.cos(this.steer)+Yt;let L=u*tt+f*j-9.81*s.gx*.92,Q=d*tt+g*j-9.81*s.gz*.92;Math.abs(v)<.4&&o<.02&&l>.02&&Math.abs(w)>Math.abs(-9.81*pt)*1.2&&(L=0,Q=0),this.vx+=L*t,this.vz+=Q*t,Math.hypot(this.vx,this.vz)<.06&&o<.02&&(this.vx=0,this.vz=0);const $=(r.a*yt*Math.cos(this.steer)-r.b*Yt)/(r.a*r.a+r.b*r.b);this.yawRate+=$*t,this.yawRate*=Math.exp(-(.35+(i.type==="grass"?.5:0))*t);const et=1-Re(2.5,9,p);if(et>0&&!this.drifting){const R=v/r.wheelbase*Math.tan(this.steer);this.yawRate=ue(this.yawRate,R,et*.2)}this.yawRate=Nt(this.yawRate,-2.7,2.7),this.yaw+=this.yawRate*t,this.x+=this.vx*t,this.z+=this.vz*t,this.vLong=this.vx*u+this.vz*d,this.vLat=this.vx*f+this.vz*g,this.speed=Math.hypot(this.vx,this.vz),this.slipAngle=Math.atan2(this.vLat,Math.abs(this.vLong)+.4),this.longAccel=Ae(this.longAccel,this.vLong>.2?L*u+Q*d:tt,6,t),this.latAccel=Ae(this.latAccel,j,7,t);const ft=this.speed>6.5&&Math.abs(this.slipAngle)>.115&&(Math.abs(this.yawRate)>.14||c>.25);this.drifting=ft,this.driftIntensity=ft?Nt((Math.abs(this.slipAngle)-.08)/.55,0,1.5)*Nt(this.speed/16,.2,1.25):0;const ot=Math.max(Math.abs(qt)-.13,0)+Math.max(Math.abs(Xt)-.16,0)*.6,mt=c>.4&&this.speed>4?.35:0;this.tireSmoke=Nt(ot*3.2+mt+this.wheelSpin*.55,0,1),this.screech=Nt(ot*4.2+mt*.8,0,1);const Qt=Nt(-this.longAccel*.0065,-.06,.07),Kt=Nt(this.latAccel*.0075,-.085,.085);this.bodyPitch=Ae(this.bodyPitch,Qt,7,t),this.bodyRoll=Ae(this.bodyRoll,Kt,7,t)}}class ql{constructor(t,e={}){this.physics=new Nx,this.model=Ux(e),this.root=this.model.root,this.scene=t,t.add(this.root),this.wheelSpin=0,this.bodyY=0,this.isPlayer=e.isPlayer!==!1,this.simple=!!e.simple}reset(t,e,i){this.physics.reset(t,e,i),this.sync(0,!0)}sync(t,e=!1){const i=this.physics,s=ne(i.x,i.z);this.root.position.set(i.x,s+(this.yOffset??.015),i.z),this.root.rotation.y=i.yaw;const r=this.model.body;r.rotation.x=Ae(r.rotation.x,i.bodyPitch,14,t||1),r.rotation.z=Ae(r.rotation.z,i.bodyRoll,14,t||1);const a=-Math.abs(i.longAccel)*.0022-Math.abs(i.latAccel)*.0012;this.bodyY=Ae(this.bodyY,a,8,t||1),r.position.y=this.bodyY+.012,this.wheelSpin+=i.vLong/.35*(t||0)*(1+i.wheelSpin*.6),this.wheelSpin>Math.PI*200&&(this.wheelSpin-=Math.PI*200);for(const h of this.model.wheels)h.front&&(h.pivot.rotation.y=i.steer*.92),h.spin.rotation.x=this.wheelSpin*(h.front?1:1+i.wheelSpin*.5),h.front&&(h.pivot.rotation.z=-i.bodyRoll*.4);const o=this.model.mats,l=this.lightBoost??0,c=i.brake>.08&&i.vLong>.3;o.headMat.emissiveIntensity=5.2+l*3.8,o.drlMat.emissiveIntensity=6.5+l*2,o.tailMat.emissiveIntensity=c?9+l*2:2.8+l*1.4,o.reverseMat.emissiveIntensity=i.vLong<-.25?4:.15}get pos(){return this.physics}}class Fx{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.volume=.8}init(){if(this.ready){this.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{const e=new t;this.ctx=e;const i=e.createGain();i.gain.value=this.volume,i.connect(e.destination),this.master=i;const s=e.createGain();s.gain.value=0;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=700,r.Q.value=3.5;const a=e.createWaveShaper(),o=new Float32Array(1024);for(let d=0;d<1024;d++){const f=d/512-1;o[d]=Math.tanh(f*2.2)*.8}a.curve=o,r.connect(a),a.connect(s),s.connect(i);const l=(d,f,g=0)=>{const v=e.createOscillator();v.type=d,v.detune.value=g;const m=e.createGain();return m.gain.value=f,v.connect(m),m.connect(r),v.start(),{o:v,g:m}};this.osc1=l("sawtooth",.55),this.osc2=l("square",.3,-1400),this.osc3=l("sawtooth",.22,1200),this.osc4=l("sine",.5,0),this.engineGain=s,this.engineFilter=r;const c=e.createBuffer(1,e.sampleRate*2,e.sampleRate),h=c.getChannelData(0);for(let d=0;d<h.length;d++)h[d]=Math.random()*2-1;this.noiseBuf=c;const u=(d,f,g,v)=>{const m=e.createBufferSource();m.buffer=c,m.loop=!0;const p=e.createBiquadFilter();p.type=d,p.frequency.value=f,p.Q.value=g;const M=e.createGain();return M.gain.value=v,m.connect(p),p.connect(M),M.connect(i),m.start(),{src:m,f:p,g:M}};this.squeal=u("bandpass",2e3,7,0),this.wind=u("lowpass",520,.8,0),this.rumble=u("lowpass",150,1,0),this.rain=u("bandpass",1400,.45,0),this.ready=!0}catch(e){console.warn("Audio init failed",e)}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.05)}setRain(t,e=!0){if(!this.ready)return;const i=this.ctx,s=i.currentTime,r=e?Math.max(0,Math.min(1,t)):0;this.rain.g.gain.setTargetAtTime(r*.13,s,.6),this.rain.f.frequency.setTargetAtTime(950+r*850,s,.5)}update({rpm:t=950,throttle:e=0,speed:i=0,screech:s=0,offroad:r=0,active:a=!0,gear:o=1}){if(!this.ready)return;const l=this.ctx,c=l.currentTime;if(!a){this.engineGain.gain.setTargetAtTime(0,c,.15),this.squeal.g.gain.setTargetAtTime(0,c,.1),this.wind.g.gain.setTargetAtTime(0,c,.2),this.rumble.g.gain.setTargetAtTime(0,c,.1);return}const h=Math.min(1.2,t/7800),u=42+t*.04;this.osc1.o.frequency.setTargetAtTime(u,c,.03),this.osc2.o.frequency.setTargetAtTime(u*.5,c,.03),this.osc3.o.frequency.setTargetAtTime(u*1.51,c,.03),this.osc4.o.frequency.setTargetAtTime(u*.25,c,.03);const d=380+e*1700+h*1400;this.engineFilter.frequency.setTargetAtTime(d,c,.05);const f=.035+e*.075+Math.min(.035,i*.0012);this.engineGain.gain.setTargetAtTime(f,c,.06),this.squeal.g.gain.setTargetAtTime(Math.min(.16,s*.15),c,.05),this.squeal.f.frequency.setTargetAtTime(1700+i*16,c,.08);const g=Math.min(1,i/62);this.wind.g.gain.setTargetAtTime(g*g*.16,c,.15),this.wind.f.frequency.setTargetAtTime(350+g*800,c,.2),this.rumble.g.gain.setTargetAtTime(Math.min(.2,r*Math.min(1,i/20)*.2),c,.08)}beep(t=620,e=.14,i=.18,s="sine"){if(!this.ready||this.muted)return;const r=this.ctx,a=r.currentTime,o=r.createOscillator();o.type=s,o.frequency.value=t;const l=r.createGain();l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(i,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l),l.connect(this.master),o.start(a),o.stop(a+e+.03)}chord(t,e=.6,i=.1,s=.06){t.forEach((r,a)=>setTimeout(()=>this.beep(r,e,i,"triangle"),a*s*1e3))}click(){this.beep(520,.05,.08,"triangle"),this.beep(780,.07,.06,"sine")}countdown(t=!1){t?this.beep(980,.45,.2,"triangle"):this.beep(520,.18,.16,"triangle")}success(){this.chord([523.25,659.25,783.99,1046.5],.55,.11,.09)}fail(){this.chord([330,277,220],.5,.1,.12)}thunder(){if(!this.ready||this.muted||!this.noiseBuf)return;const t=this.ctx,e=t.currentTime,i=t.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;const s=t.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(260,e),s.frequency.exponentialRampToValueAtTime(55,e+1.5);const r=t.createGain();r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(.32,e+.05),r.gain.exponentialRampToValueAtTime(.001,e+1.7),i.connect(s),s.connect(r),r.connect(this.master),i.start(e),i.stop(e+1.8)}}const Li=(n,t,e)=>new xt(n,t,e),na=n=>new xt(n),zx=[{id:"golden",label:"Golden Hour",icon:"☀",blurb:"Clear skies · warm evening light",accent:"#ffd24a",hold:42,transition:9,sky:{zenith:[.025,.105,.36],horizon:[1.12,.58,.31],ground:[.2,.16,.13],sunDisc:[38,26,13],cloudCover:0,cloudDark:[.46,.46,.62],cloudLit:[1.34,.94,.7],cloudOpacity:.86},sun:{color:16765088,intensity:3.7},hemi:{sky:10470655,ground:7231035,intensity:.9},rim:.55,fog:{color:13081469,density:46e-5},exposure:1.02,env:.75,flare:{color:[2,1.3,.7],opacity:.9},rain:0,wet:0,grip:1,wind:1},{id:"breezy",label:"Breezy Sunshine",icon:"⛅",blurb:"Sun and drifting clouds over the valley",accent:"#ffb347",hold:36,transition:9,sky:{zenith:[.03,.13,.4],horizon:[.82,.64,.5],ground:[.18,.16,.14],sunDisc:[30,23,15],cloudCover:.26,cloudDark:[.5,.52,.66],cloudLit:[1.25,1,.82],cloudOpacity:.9},sun:{color:16773596,intensity:3.4},hemi:{sky:11128063,ground:7363394,intensity:.98},rim:.5,fog:{color:12891810,density:55e-5},exposure:1.04,env:.8,flare:{color:[1.9,1.35,.85],opacity:.72},rain:0,wet:0,grip:1,wind:1.7},{id:"overcast",label:"Overcast",icon:"☁",blurb:"Clouds rolling over the vineyards",accent:"#b9c6d6",hold:32,transition:9,sky:{zenith:[.1,.13,.19],horizon:[.44,.47,.52],ground:[.15,.16,.17],sunDisc:[5,5,5.2],cloudCover:.86,cloudDark:[.28,.31,.37],cloudLit:[.62,.65,.7],cloudOpacity:.96},sun:{color:14213614,intensity:1.25},hemi:{sky:11846873,ground:6118229,intensity:1.35},rim:.35,fog:{color:9082276,density:.00105},exposure:.98,env:.55,flare:{color:[1.3,1.2,1.05],opacity:.06},rain:0,wet:.12,grip:.985,wind:2.1},{id:"rain",label:"Rain",icon:"☂",blurb:"Wet roads · reduced grip · headlights on",accent:"#6fb7ff",hold:40,transition:9,sky:{zenith:[.04,.07,.11],horizon:[.24,.29,.36],ground:[.08,.1,.12],sunDisc:[1.5,1.6,1.8],cloudCover:1,cloudDark:[.16,.2,.26],cloudLit:[.38,.45,.54],cloudOpacity:.98},sun:{color:11451600,intensity:.55},hemi:{sky:9348029,ground:3948613,intensity:1.08},rim:.25,fog:{color:5794172,density:.00175},exposure:.94,env:.42,flare:{color:[.6,.65,.75],opacity:0},rain:1,wet:1,grip:.84,wind:2.6},{id:"mist",label:"Valley Mist",icon:"≋",blurb:"Fog lifting over the lavender fields",accent:"#d9c7b0",hold:30,transition:9,sky:{zenith:[.12,.2,.34],horizon:[.82,.75,.68],ground:[.24,.23,.22],sunDisc:[12,8.5,5],cloudCover:.4,cloudDark:[.48,.48,.56],cloudLit:[1.15,.92,.78],cloudOpacity:.8},sun:{color:16769474,intensity:1.85},hemi:{sky:13818092,ground:7693909,intensity:1.18},rim:.38,fog:{color:13879226,density:.0022},exposure:.99,env:.6,flare:{color:[1.8,1.25,.85],opacity:.3},rain:0,wet:.42,grip:.92,wind:1.2}];function Ox(n){const t=n.sky;return{id:n.id,label:n.label,icon:n.icon,blurb:n.blurb,accent:n.accent,hold:n.hold,transition:n.transition,zenith:Li(...t.zenith),horizon:Li(...t.horizon),ground:Li(...t.ground),sunDisc:Li(...t.sunDisc),cloudCover:t.cloudCover,cloudDark:Li(...t.cloudDark),cloudLit:Li(...t.cloudLit),cloudOpacity:t.cloudOpacity,sunColor:na(n.sun.color),sunIntensity:n.sun.intensity,hemiSky:na(n.hemi.sky),hemiGround:na(n.hemi.ground),hemiIntensity:n.hemi.intensity,rim:n.rim,fogColor:na(n.fog.color),fogDensity:n.fog.density,exposure:n.exposure,env:n.env,flareColor:Li(...n.flare.color),flareOpacity:n.flare.opacity,rain:n.rain,wet:n.wet,grip:n.grip,wind:n.wind}}class Bx{constructor(t,e,i,s={}){this.world=t,this.scene=e,this.renderer=i,this.states=zx.map(Ox),this.byId=new Map(this.states.map(r=>[r.id,r])),this.from=this.states[0],this.to=this.states[0],this.index=0,this.phase="hold",this.k=1,this.timer=this.to.hold,this.transitionDur=this.to.transition,this.auto=!0,this.flash=0,this.lightningT=6+Math.random()*5,this.rain=0,this.wet=0,this.grip=1,this.headlights=0,this.wind=1,this.onChange=s.onChange||null,this.onLightning=s.onLightning||null,this._rainAlive=!1,this._buildRain(),this._apply(1)}get label(){return this.to.label}_buildRain(){const t=this.world.isSoftware?320:900;this._rainCount=t,this._rainData=new Float32Array(t*4);const e=new Float32Array(t*6);for(let a=0;a<t;a++){const o=a*4;this._rainData[o]=(Math.random()-.5)*72,this._rainData[o+1]=-12+Math.random()*38,this._rainData[o+2]=(Math.random()-.5)*72,this._rainData[o+3]=17+Math.random()*13}const i=new Fe,s=new Ue(e,3);s.setUsage(Df),i.setAttribute("position",s);const r=new zl({color:12835314,transparent:!0,opacity:0,depthWrite:!1,fog:!1});this._rainMat=r,this._rainMesh=new lu(i,r),this._rainMesh.frustumCulled=!1,this._rainMesh.visible=!1,this._rainMesh.renderOrder=5,this.scene.add(this._rainMesh)}_seedRain(t,e,i){const s=this._rainData;for(let r=0;r<this._rainCount;r++){const a=r*4;s[a]=t+(Math.random()-.5)*76,s[a+1]=e-14+Math.random()*40,s[a+2]=i+(Math.random()-.5)*76,s[a+3]=17+Math.random()*13}this._rainCx=t,this._rainCy=e,this._rainCz=i}_updateRain(t,e){if(!e)return;const i=this.rain;if(i<=.004){this._rainMesh.visible&&(this._rainMesh.visible=!1),this._rainAlive=!1;return}this._rainMesh.visible=!0;const s=e.position.x,r=e.position.y,a=e.position.z;(!this._rainAlive||Math.abs(s-this._rainCx)>48||Math.abs(r-this._rainCy)>30||Math.abs(a-this._rainCz)>48)&&(this._seedRain(s,r,a),this._rainAlive=!0);const o=this._rainData,l=this._rainMesh.geometry.attributes.position,c=l.array,h=3*this.wind,u=1*this.wind;for(let d=0;d<this._rainCount;d++){const f=d*4;let g=o[f],v=o[f+1],m=o[f+2];const p=o[f+3];v-=p*t,g+=h*t,m+=u*t;const M=g-s,y=m-a;M<-38?g+=76:M>38&&(g-=76),y<-38?m+=76:y>38&&(m-=76),v<r-16&&(v+=40),o[f]=g,o[f+1]=v,o[f+2]=m;const x=d*6,T=.065;c[x]=g,c[x+1]=v,c[x+2]=m,c[x+3]=g-h*T,c[x+4]=v+p*T,c[x+5]=m-u*T}l.needsUpdate=!0,this._rainMat.opacity=Nt(i,0,1)*.52}_beginTransition(t,e){const i=this.states[t];i&&(this.from=this.to,this.to=i,this.index=t,this.k=0,this.phase="transition",this.transitionDur=Math.max(.01,e),this.timer=this.transitionDur,i.id==="rain"&&(this.lightningT=2.5+Math.random()*3),this.onChange&&this.onChange(i))}force(t,e=1.5){const i=this.states.findIndex(s=>s.id===t);i<0||(e<=0?(this.index=i,this.from=this.to=this.states[i],this.k=1,this.phase="hold",this.timer=this.to.hold,this.transitionDur=this.to.transition,this._apply(1),this.onChange&&this.onChange(this.to)):this._beginTransition(i,e))}next(){const t=(this.index+1)%this.states.length;this._beginTransition(t,this.states[t].transition)}setAuto(t){this.auto=!!t}getHud(){const t=this.phase==="transition";return{id:this.to.id,label:this.to.label,icon:this.to.icon,accent:this.to.accent,blurb:this.to.blurb,phase:this.phase,timer:t?Math.max(0,(1-this.k)*this.transitionDur):this.timer,auto:this.auto,rain:this.rain,wet:this.wet,grip:this.grip,headlights:this.headlights}}update(t,e){if(t>0){if(this.phase==="hold"){if(this.auto&&(this.timer-=t,this.timer<=0)){const s=(this.index+1)%this.states.length;this._beginTransition(s,this.states[s].transition)}}else this.k=Math.min(1,this.k+t/Math.max(.001,this.transitionDur)),this.timer=Math.max(0,(1-this.k)*this.transitionDur),this.k>=.999&&(this.from=this.to,this.k=1,this.phase="hold",this.timer=this.to.hold,this.index=this.states.indexOf(this.to));this.flash=Math.max(0,this.flash-t*4.2),this.to.id==="rain"&&this.k>.55&&(this.lightningT-=t,this.lightningT<=0&&(this.lightningT=5+Math.random()*6,this.flash=1,this.onLightning&&this.onLightning()))}const i=this.phase==="hold"?1:Re(0,1,this.k);this._apply(i),this._updateRain(t,e)}_apply(t){const e=this.from,i=this.to,s=(h,u)=>h+(u-h)*t,r=this.world,a=r.skyUniforms;a.zenith.value.lerpColors(e.zenith,i.zenith,t),a.horizon.value.lerpColors(e.horizon,i.horizon,t),a.groundCol.value.lerpColors(e.ground,i.ground,t),a.sunColor.value.copy(e.sunDisc).lerp(i.sunDisc,t),a.cloudCover.value=s(e.cloudCover,i.cloudCover),a.cloudDark.value.lerpColors(e.cloudDark,i.cloudDark,t),a.cloudLit.value.lerpColors(e.cloudLit,i.cloudLit,t),a.cloudOpacity.value=s(e.cloudOpacity,i.cloudOpacity);const o=this.flash;a.flash&&(a.flash.value=o),r.sun.color.lerpColors(e.sunColor,i.sunColor,t),r.hemi.color.lerpColors(e.hemiSky,i.hemiSky,t),r.hemi.groundColor.lerpColors(e.hemiGround,i.hemiGround,t),r.sun.intensity=s(e.sunIntensity,i.sunIntensity)+o*3,r.hemi.intensity=s(e.hemiIntensity,i.hemiIntensity)+o*2.2,r.rim.intensity=s(e.rim,i.rim)+o*.8,r.scene.fog.color.lerpColors(e.fogColor,i.fogColor,t),r.scene.fog.density=s(e.fogDensity,i.fogDensity),r.scene.environmentIntensity=s(e.env,i.env),r.flare.material.opacity=Nt(s(e.flareOpacity,i.flareOpacity),0,1),r.flare.material.color.lerpColors(e.flareColor,i.flareColor,t),r.windSpeed=s(e.wind,i.wind),this.wind=r.windSpeed,this.renderer.toneMappingExposure=s(e.exposure,i.exposure),this.rain=s(e.rain,i.rain),this.wet=s(e.wet,i.wet),this.grip=s(e.grip,i.grip);const l=s(e.sunIntensity,i.sunIntensity),c=s(e.fogDensity,i.fogDensity);this.headlights=Nt((1-l/3.7)*1.05+this.rain*.95+(c-46e-5)*260,0,1),r.setWetness(this.wet)}}function xi(n,t,e=0){const i=n.length;let s=t;n.closed?s=(t%i+i)%i:s=Nt(t,0,i);const r=n.cum;let a=0,o=n.count-1;for(;a<o;){const y=a+o+1>>1;r[y]<=s?a=y:o=y-1}const l=a,c=n.closed?(l+1)%n.count:Math.min(n.count-1,l+1);let h=n.closed&&c===0?n.length-r[l]:r[c]-r[l];!n.closed&&l===n.count-1&&(h=1);const u=h>.001?Nt((s-r[l])/h,0,1.4):0,d=n.points[l];n.points[c];let f=ue(n.tx[l],n.tx[c],Math.min(u,1)),g=ue(n.tz[l],n.tz[c],Math.min(u,1));const v=Math.hypot(f,g)||1;f/=v,g/=v;const m=g,p=-f,M=Math.max(0,s-r[l]);return{x:d.x+f*M+m*e,z:d.z+g*M+p*e,heading:Math.atan2(f,g),tx:f,tz:g,lx:m,lz:p}}function kx(n,t,e,i){return((n-t)%e+e)%e}function tr(n,t,e,i){const s=n.count,r=[];if(i==="loop")for(let u=0;u<s;u++)r.push((t+u)%s);else{let u=t;r.push(u);let d=0;for(;u!==e&&d++<s+2&&(u=n.closed?(u+1)%s:Math.min(s-1,u+1),r.push(u),!(!n.closed&&u===s-1)););}const a=r.map(u=>({x:n.points[u].x,z:n.points[u].z,idx:u})),o=[0];for(let u=1;u<a.length;u++)o.push(o[u-1]+Math.hypot(a[u].x-a[u-1].x,a[u].z-a[u-1].z));let l=o[o.length-1];const c=i==="loop";c&&(l+=Math.hypot(a[0].x-a[a.length-1].x,a[0].z-a[a.length-1].z));const h=a.length;for(let u=0;u<h;u++){const d=c?(u-1+h)%h:Math.max(0,u-1),f=c?(u+1)%h:Math.min(h-1,u+1);let g=a[f].x-a[d].x,v=a[f].z-a[d].z;const m=Math.hypot(g,v)||1;a[u].tx=g/m,a[u].tz=v/m,a[u].lx=v/m,a[u].lz=-g/m,a[u].heading=Math.atan2(a[u].tx,a[u].tz)}return{pts:a,s:o,pathLen:l,closed:c,mode:i}}function ar(n,t,e=0){const{pts:i,s,pathLen:r,closed:a}=n;let o=t;a?o=(o%r+r)%r:o=Nt(o,0,r-1e-4);const l=i.length;let c=0,h=l-1;for(;c<h;){const C=c+h+1>>1;s[C]<=o?c=C:h=C-1}const u=c,d=a?(u+1)%l:Math.min(l-1,u+1);let f=a&&d===0?r-s[u]:s[d]-s[u];f<1e-4&&(f=1e-4);const g=Nt((o-s[u])/f,0,1.2),v=i[u],m=i[d],p=ue(v.x,m.x,Math.min(g,1)),M=ue(v.z,m.z,Math.min(g,1));let y=ue(v.tx,m.tx,Math.min(g,1)),x=ue(v.tz,m.tz,Math.min(g,1));const T=Math.hypot(y,x)||1;y/=T,x/=T;const A=x,P=-y;return{x:p+A*e,z:M+P*e,heading:Math.atan2(y,x),tx:y,tz:x,lx:A,lz:P}}function Hx(n,{vMax:t=40,aLat:e=8.2,aBrake:i=11}){const{pts:s,s:r,pathLen:a,closed:o}=n,l=s.length,c=new Float32Array(l);for(let d=0;d<l;d++){const f=o?(d-1+l)%l:Math.max(0,d-1),g=o?(d+1)%l:Math.min(l-1,d+1),v=Math.hypot(s[g].x-s[f].x,s[g].z-s[f].z),m=Math.abs(qi(s[f].heading,s[g].heading)),p=v>.1?m/v:0;c[d]=Math.min(t,Math.sqrt(e/Math.max(p,5e-4)))}const h=new Float32Array(l);for(let d=0;d<l;d++){const f=o?(d-1+l)%l:Math.max(0,d-1),g=o?(d+1)%l:Math.min(l-1,d+1);h[d]=Math.min(c[d],(c[f]+c[d]*2+c[g])/4+.15)}c.set(h);const u=o?3:1;for(let d=0;d<u;d++){for(let f=l-2;f>=0;f--){const g=Math.max(.5,r[f+1]-r[f]);c[f]=Math.min(c[f],Math.sqrt(c[f+1]*c[f+1]+2*i*g))}if(o){const f=Math.max(.5,a-r[l-1]);c[l-1]=Math.min(c[l-1],Math.sqrt(c[0]*c[0]+2*i*f))}}return c}function Gx(n){const t={};for(const e of pn){const i=n.routes[e.route],s=n.nearestOnRoute(e.route,e.startAnchor[0],e.startAnchor[1]);let r=null;e.endAnchor&&(r=n.nearestOnRoute(e.route,e.endAnchor[0],e.endAnchor[1]));let a,o=null;e.type==="circuit"?(a=tr(i,s.idx,null,"loop"),o=s.cum):e.type==="drift"?(a=tr(i,s.idx,r.idx,i.closed?"slice":"open"),o=r.cum):e.route==="hill"?(a=tr(i,s.idx,r.idx,"open"),o=r.cum):(a=tr(i,s.idx,r.idx,i.closed?"slice":"open"),o=r.cum);const l=i.closed;let c;e.type==="circuit"?c=i.length:l?c=kx(o,s.cum,i.length):c=o-s.cum;const h=e.type==="circuit"?e.laps||2:1,u=c*h,d=e.type==="circuit"?a:tr(i,s.idx,r.idx,i.closed?"slice":"open"),f=e.type==="circuit"?38.5:41,g=e.rivals>0?Hx(d,{vMax:f,aLat:8.4,aBrake:11.5}):null;t[e.id]={event:e,route:i,startInfo:s,endInfo:r,path:a,aiPath:d,speedProfile:g,startCum:s.cum,endCum:o,sliceLen:c,laps:h,totalLen:u,routeClosed:l,driftLen:a.pathLen,pathLen:a.pathLen}}return t}function Vx(n,t){const{aiPath:e,speedProfile:i}=n;if(!i)return 35;const s=e.pts.length;let r=t;e.closed?r=(r%e.pathLen+e.pathLen)%e.pathLen:r=Nt(r,0,e.pathLen-.001);let a=0,o=s-1;for(;a<o;){const c=a+o+1>>1;e.s[c]<=r?a=c:o=c-1}const l=e.closed?(a+1)%s:Math.min(s-1,a+1);return Math.min(i[a],i[l])}const xh=[{name:"Manon Dubois",route:"grand",start:.16,color:14236475,stripe:16117988,accent:1316380,pace:.9,lane:-1.7},{name:"Jules Bernard",route:"grand",start:.54,color:15118908,stripe:1710618,accent:1710618,pace:.84,lane:-1.6},{name:"Inès Petit",route:"circuit",start:.12,color:3116907,stripe:16117988,accent:1118481,pace:.88,lane:-1.5},{name:"Hugo Leroy",route:"grand",start:.82,color:8017609,stripe:16117988,accent:1118481,pace:.94,lane:-1.8}];class Wx{constructor(t,e){this.scene=t,this.world=e,this.items=[],this.visible=!1;for(let i=0;i<xh.length;i++){const s=xh[i],r=e.routes[s.route];if(!r)continue;const a=new ql(t,{color:s.color,stripe:s.stripe,accent:s.accent,plate:`DH ${310+i*41} · FR`,simple:!0,isPlayer:!1});a.root.visible=!1,a.root.traverse(l=>{l.isMesh&&(l.castShadow=!1)});const o={name:s.name,route:r,vehicle:a,color:s.color,lane:s.lane,pace:s.pace,cum:r.length*s.start,lateral:s.lane,avoid:0,speed:13,wobble:i*1.9+.7,x:0,z:0,heading:0,steer:0,braking:!1,roll:0,spin:0};this.items.push(o),this._place(o,0,!0)}}setVisible(t){if(this.visible!==t){this.visible=t;for(const e of this.items)e.vehicle.root.visible=t}}update(t,e,i,s=0){if(this.visible)for(const r of this.items){const a=r.route,o=a.length,l=xi(a,r.cum,r.lateral),c=xi(a,r.cum+10,r.lateral),h=xi(a,r.cum+30,r.lateral),u=qi(c.heading,h.heading),d=qi(l.heading,c.heading),f=Math.abs(u)/20;let g=Nt(Math.sqrt(6/Math.max(f,.0012)),10,30)*r.pace,v=0,m=!1;if(i){const y=i.x-l.x,x=i.z-l.z;if(Math.hypot(y,x)<14){const A=Math.sin(l.heading),P=Math.cos(l.heading),C=y*A+x*P,_=y*Math.cos(l.heading)-x*Math.sin(l.heading);C>-2&&C<15&&Math.abs(_)<4.4&&(v=_>=0?-2.5:2.5,C>0&&C<10&&Math.abs(_)<2.6&&(g=Math.min(g,Math.max(3.5,Math.abs(i.speed||0)*.55)),m=!0))}}r.braking=m,r.avoid=Ae(r.avoid,v,2.2,t);const p=r.lane+r.avoid+Math.sin(e*.45+r.wobble)*.22;r.lateral=Ae(r.lateral,p,1.5,t);const M=g>r.speed?4.2:8.5;r.speed+=Nt(g-r.speed,-M*t,M*t),r.cum+=r.speed*t,a.closed?r.cum=(r.cum%o+o)%o:r.cum=Nt(r.cum,0,o),r.steerTarget=Nt(d*1.6,-.5,.5),r.rollTarget=Nt(d*1.6,-.055,.055),this._place(r,t,!1,s)}}_place(t,e,i,s=0){const r=xi(t.route,t.cum,t.lateral),a=t.vehicle;t.x=r.x,t.z=r.z,t.heading=r.heading,a.root.position.set(r.x,ne(r.x,r.z)+.03,r.z),a.root.rotation.y=r.heading,i||(t.roll=Ae(t.roll,t.rollTarget||0,4.5,e),t.steer=Ae(t.steer,t.steerTarget||0,6,e),t.spin+=t.speed/.35*e,t.spin>Math.PI*200&&(t.spin-=Math.PI*200));const o=a.model.body;o.rotation.z=t.roll;for(const c of a.model.wheels)c.front&&(c.pivot.rotation.y=t.steer),c.spin.rotation.x=t.spin;const l=a.model.mats;l.headMat.emissiveIntensity=5.2+s*3.8,l.drlMat.emissiveIntensity=6.5+s*2,l.tailMat.emissiveIntensity=t.braking?9+s*2:3.2+s*1.5,a.root.visible=this.visible}}const Ct=n=>document.getElementById(n),ae=(n,t)=>n&&n.classList.toggle("hidden",!t),ri=n=>Math.round(n).toLocaleString("en-US"),Yl={circuit:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4a8 8 0 1 0 8 8h-3a5 5 0 1 1-5-5V4Z" fill="currentColor"/></svg>',sprint:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h12l-4-4 1.6-1.6L20 12l-6.4 5.6L12 16l4-4H4Z" fill="currentColor"/></svg>',hill:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 19 10 6l4 7 2-3 5 9H3Z" fill="currentColor"/></svg>',drift:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 17c0-6 4-9 9-9 2 0 3 .4 4 1.2V6l3 3.6-3 3.6V10c-1-.7-2.3-1-4-1-3.6 0-6 2.3-6 8H5Z" fill="currentColor"/></svg>',speed:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4a8 8 0 0 0-8 8h2.2a5.8 5.8 0 0 1 11.6 0H20a8 8 0 0 0-8-8Zm.7 5.3-3.8 5.1a1.2 1.2 0 1 0 1.9 1.4l4.4-4.6-2.5-1.9Z" fill="currentColor"/></svg>'},Xx={asphalt:"ASPHALT",gravel:"GRAVEL",grass:"GRASS",lavender:"LAVENDER",vineyard:"VINEYARD",field:"CROP FIELD",water:"WATER"},_h=[{name:"Élodie Martin",color:14236475,stripe:16117988,accent:1842210},{name:"Luc Moreau",color:15118908,stripe:1842210,accent:1842210},{name:"Camille Laurent",color:3116907,stripe:16117988,accent:1118481},{name:"Théo Girard",color:8017609,stripe:16117988,accent:1118481}],B={loader:Ct("loader"),fatal:Ct("fatal"),hud:Ct("hud"),menu:Ct("menu"),speed:Ct("speed-val"),gear:Ct("gear-val"),rpm:Ct("rpm-val"),rpmArc:Ct("rpm-arc"),rpmTicks:Ct("rpm-ticks"),surface:Ct("surface-val"),region:Ct("region-name"),credits:Ct("credits-val"),freePanel:Ct("free-panel"),racePanel:Ct("race-panel"),eventHud:Ct("event-hud"),raceTag:Ct("race-tag"),raceName:Ct("race-name"),raceLap:Ct("race-lap"),raceTime:Ct("race-time"),nextEvent:Ct("next-event"),neDist:Ct("ne-dist"),neIcon:Ct("ne-icon"),neName:Ct("ne-name"),neTag:Ct("ne-tag"),neArrow:Ct("ne-arrow"),skillMult:Ct("skill-mult"),skillScore:Ct("skill-score"),skillSub:Ct("skill-sub"),skillChain:Ct("skill-chain"),leaderboard:Ct("leaderboard"),targets:Ct("targets"),minimap:Ct("minimap"),prompt:Ct("prompt"),promptEvent:Ct("prompt-event"),countdown:Ct("countdown"),toasts:Ct("toasts"),audioBtn:Ct("audio-btn"),mapBtn:Ct("map-btn"),startBtn:Ct("start-btn"),menuMapBtn:Ct("menu-map-btn"),weatherChip:Ct("weather-chip"),weatherIcon:Ct("weather-icon"),weatherName:Ct("weather-name"),weatherNext:Ct("weather-next"),mapOverlay:Ct("map-overlay"),mapClose:Ct("map-close"),eventList:Ct("event-list"),mapCanvas:Ct("map-canvas"),eventDetail:Ct("event-detail"),mapWrap:document.querySelector(".map-canvas-wrap"),pauseOverlay:Ct("pause-overlay"),resumeBtn:Ct("resume-btn"),restartBtn:Ct("restart-btn"),pauseMapBtn:Ct("pause-map-btn"),quitBtn:Ct("quit-event-btn"),resultsOverlay:Ct("results-overlay"),resultsKicker:Ct("results-kicker"),resultsTitle:Ct("results-title"),resultsMedal:Ct("results-medal"),resultsHeadline:Ct("results-headline"),resultStats:Ct("result-stats"),resultReward:Ct("result-reward"),resultContinue:Ct("result-continue"),resultRetry:Ct("result-retry"),resultMap:Ct("result-map"),touchLeft:Ct("touch-left"),touchRight:Ct("touch-right"),touchHandbrake:Ct("touch-handbrake"),touchBrake:Ct("touch-brake"),touchThrottle:Ct("touch-throttle")},le=new Fx,yn={keys:new Set,touch:{left:!1,right:!1,throttle:!1,brake:!1,handbrake:!1}},ht={mode:"loading",paused:!1,credits:12500,ready:!1,time:0,eventData:null,nearestEvent:null,regionName:""},xe={active:!1,chain:0,base:0,grace:0,bankedAt:-10,lastBanked:0,mult:1};let O=null,Te=null,Zt=null,nn=null,Qe=null,Mi=null;const Wt={mode:0,yaw:0,pos:new U,look:new U,shake:0,orbit:.9,fov:58,snap:!0},gl=[{name:"Chase",dist:7.4,height:2.75,ahead:2.4,fov:58,side:0},{name:"Close",dist:5.3,height:2.05,ahead:1.8,fov:64,side:0},{name:"Hood",dist:0,height:0,ahead:0,fov:72,side:0}];function vl(n,t=!1){const e=B.countdown;e.textContent=n,e.classList.remove("hidden","go","pop"),t&&e.classList.add("go"),e.offsetWidth,e.classList.add("pop")}function Us(){B.countdown.classList.add("hidden"),B.countdown.classList.remove("pop")}function ai(n,t="",e="#ffd24a",i=2600){const s=document.createElement("div");for(s.className="toast",s.style.setProperty("--accent",e),s.innerHTML=`<i></i><div><b>${n}</b>${t?`<span>${t}</span>`:""}</div>`,B.toasts.appendChild(s);B.toasts.children.length>4;)B.toasts.firstChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),380)},i)}function Jn(){le.ready||le.init(),le.resume()}const ia=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function qx(){try{const n=document.querySelector("#loader .loader-bar i");n&&(n.style.width="22%"),await ia(),await ia();const t=Ct("game-canvas"),e=new Nv({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1}),i=e.getContext(),s=i.getExtension("WEBGL_debug_renderer_info"),r=(s?i.getParameter(s.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER))||"",o=/SwiftShader|llvmpipe|Software/i.test(r)?1:Math.min(window.devicePixelRatio||1,1.5);e.setPixelRatio(o),e.setSize(window.innerWidth,window.innerHeight),e.shadowMap.enabled=!0,e.shadowMap.type=Lh,e.toneMapping=Tl,e.toneMappingExposure=1.02,e.outputColorSpace=sn,nn=new ru;const l=new Mn(52,window.innerWidth/window.innerHeight,.1,6e3);n&&(n.style.width="45%"),await ia(),Te=new Ix(nn,e),ht.eventData=Gx(Te),Qe=new Bx(Te,nn,e,{onChange:u=>{(ht.mode==="free"||ht.mode==="event"||ht.mode==="results")&&(ai(`Weather · ${u.label}`,u.blurb,u.accent,3e3),le.ready&&!le.muted&&le.beep(740,.18,.06,"sine"))},onLightning:()=>{le.thunder()}}),n&&(n.style.width="78%"),await ia();const c=qv.player;Zt=new ql(nn,{color:c.color,stripe:c.stripe,accent:c.accent,plate:"DH 512 · FR",isPlayer:!0}),Zt.yOffset=.13,Mi=new Wx(nn,Te);const h=Lu();Ns(h.x,h.z,h.heading,0,!0),bs=!!Te.isSoftware,Yx(e,nn,l),bs&&un.setPixelRatio(1),$x(),u_(),v_(),E_(e,l),n&&(n.style.width="100%"),Wt.orbit=.9,Uu(0,!0),ht.mode="menu",ht.ready=!0,ae(B.menu,!0),ae(B.hud,!1),B.loader.classList.add("done"),setTimeout(()=>{B.loader.style.display="none"},700),R_(e,nn,l),window.__DH={game:ht,world:Te,player:Zt,cam:Wt,renderer:e,scene:nn,camera:l,startGame:ya,startEvent:_r,openMap:Ui,closeMap:vi,togglePause:Vu,goTo:(u,d,f=0)=>Ns(u,d,f,0,!0),tick:(u=1/60,d=1)=>{for(let f=0;f<d;f++)Wu(u);Fu(0),zu()},setWeather:(u,d=0)=>Qe.force(u,d),weather:Qe,ambientRacers:Mi,toast:ai,continueDriving:Ma,exitToFestival:Nu,get race(){return O},get input(){return yn},get skill(){return xe},get software(){return bs},get composer(){return un},get audio(){return le}}}catch(n){console.error(n),B.fatal.textContent="Unable to start Driving Horizons: "+(n&&n.message?n.message:n),B.fatal.classList.remove("hidden"),B.loader.classList.add("done"),setTimeout(()=>{B.loader.style.display="none"},300)}}let un=null,Mh=null;function Yx(n,t,e){un=new Hv(n),un.setPixelRatio(n.getPixelRatio()),un.setSize(window.innerWidth,window.innerHeight),un.addPass(new Gv(t,e)),Mh=new Is(new lt(window.innerWidth,window.innerHeight),.34,.55,.92),un.addPass(Mh),un.addPass(new Wv)}let $l=[];function $x(){const n=Te.textures.smoke;for(let t=0;t<42;t++){const e=new ba({map:n,color:15920092,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),i=new Nl(e);i.visible=!1,i.frustumCulled=!1,nn.add(i),$l.push({sp:i,mat:e,life:0,max:1,vel:new U,active:!1,grow:1})}}function Zx(n,t,e,i,s,r,a){const o=$l.find(l=>!l.active);o&&(o.active=!0,o.life=0,o.max=.75+Math.random()*.5,o.sp.position.set(n+(Math.random()-.5)*.4,t,e+(Math.random()-.5)*.4),o.vel.set(i*.35+(Math.random()-.5)*1.4,.7+Math.random()*.9,s*.35+(Math.random()-.5)*1.4),o.mat.color.setHex(r),o.mat.opacity=.34*a,o.sp.scale.setScalar(.7+Math.random()*.4),o.grow=2.4+Math.random()*1.6,o.sp.visible=!0)}function gs(n){for(const t of $l){if(!t.active)continue;t.life+=n;const e=t.life/t.max;if(e>=1){t.active=!1,t.sp.visible=!1;continue}t.sp.position.addScaledVector(t.vel,n),t.vel.multiplyScalar(1-1.2*n),t.sp.scale.setScalar(.7+e*t.grow),t.mat.opacity=Math.max(0,.34*(1-e)*(1-e*.4))}}function Ns(n,t,e,i=0,s=!0){if(Zt.physics.reset(n,t,e),i>0){const r=Zt.physics;r.vx=Math.sin(e)*i,r.vz=Math.cos(e)*i,r.speed=i,r.vLong=i}Zt.wheelSpin=0,Zt.sync(0,!0),s&&(Wt.yaw=e,Wt.snap=!0)}function Lu(){const n=Te.nearestOnRoute("grand",-120,185);return xi(Te.routes.grand,n.cum,-2.4)}function Du(n,t,e=null){let i=null;for(const s of wa){if(e&&s.id!==e)continue;const r=Te.nearestOnRoute(s.id,n,t);(!i||r.dist<i.dist)&&(i={...r,routeId:s.id})}return i}function Kx(){const n=O&&ht.mode==="event"?O.ev.route:null,t=Du(Zt.physics.x,Zt.physics.z,n);if(!t)return;const e=xi(Te.routes[t.routeId],t.cum,0),i=ht.mode==="free"?0:Math.min(18,Math.abs(Zt.physics.vLong)*.25);Ns(e.x,e.z,e.heading,i,!0),ai("Back on the road",t.routeId==="hill"?"Route du Mont":t.routeId==="drive"?"Allée du Château":t.routeId==="circuit"?"Route des Lavandes":"Route de la Vallée","#4ad9ff",1600)}function Iu(n,t){const e=Zt.physics,i=Te.surfaceAtCar(e.x,e.z);Qe&&(i.grip=(i.grip??1)*Qe.grip);const s=Yv(e.x,e.z,1.5),r={gx:s.x/s.y,gz:s.z/s.y};e.step(n,t,i,r);const a=e.x-Gt.hub.x,o=e.z-Gt.hub.z,l=Math.hypot(a,o);if(l>Gt.driveRadius){const h=a/l,u=o/l;e.x=Gt.hub.x+h*Gt.driveRadius,e.z=Gt.hub.z+u*Gt.driveRadius;const d=e.vx*h+e.vz*u;d>0&&(e.vx-=h*d,e.vz-=u*d)}const c=Math.hypot(e.x-Gt.lake.x,e.z-Gt.lake.z);if(c<Gt.lake.radius-4){const h=Nt((Gt.lake.radius-4-c)/6,0,1);e.vx=ue(e.vx,0,h*.06),e.vz=ue(e.vz,0,h*.06)}return i}function Jx(){const n=yn.keys,t=yn.touch,e=n.has("KeyW")||n.has("ArrowUp")||t.throttle?1:0,i=n.has("KeyS")||n.has("ArrowDown")||t.brake?1:0,s=n.has("KeyA")||n.has("ArrowLeft")||t.left?1:0,r=n.has("KeyD")||n.has("ArrowRight")||t.right?1:0,a=n.has("Space")||t.handbrake?1:0;return{throttle:e,brake:i,steer:r-s,handbrake:a}}const mi={throttle:0,brake:0,steer:0,handbrake:0};function yh(n){const t=Jx();mi.throttle=t.throttle,mi.brake=t.brake,mi.steer=Ae(mi.steer,t.steer,t.steer===0?12:9,n),mi.handbrake=t.handbrake;const e=Math.max(1,Math.ceil(n/(1/120))),i=n/e;let s=null;for(let r=0;r<e;r++)s=Iu(i,mi);return Zt.sync(n),s||Zt.physics.surface}const jx=new U;new U;function Uu(n,t=!1){const e=Zt.physics;Wt.orbit+=n*.1;const i=.82+Math.sin(Wt.orbit*.7)*.22,s=7.9,r=ne(e.x,e.z)+.7,a=e.x+Math.cos(i)*s,o=e.z+Math.sin(i)*s;let l=r+1.08+Math.sin(Wt.orbit*.5)*.12;l=Math.max(l,ne(a,o)+.9),Wt.pos.set(a,l,o);const c=e.x-a,h=e.z-o,u=Math.hypot(c,h)||1,d=-h/u,f=c/u;Wt.look.set(e.x-d*2.1,r+.12,e.z-f*2.1),xl(n,46,t)}function er(n,t){const e=Zt.physics,i=gl[Wt.mode],s=ne(e.x,e.z)+.14,r=e.speed,a=Nt(r/64,0,1);if(i.dist===0){const m=Math.sin(e.yaw),p=Math.cos(e.yaw);Wt.pos.set(e.x+m*.55,s+1.26-Math.abs(e.longAccel)*.001,e.z+p*.55),Wt.look.set(e.x+m*24,s+1,e.z+p*24),xl(n,i.fov+a*9,!0);return}let o=e.yaw;if(r>3.5){const m=Math.atan2(e.vx,e.vz);o=e.yaw+qi(e.yaw,m)*.42}t||(o=e.yaw),Wt.yaw+=qi(Wt.yaw,o)*(1-Math.exp(-n*(t?4.6:2.6)));const l=Math.sin(Wt.yaw),c=Math.cos(Wt.yaw),h=i.dist+a*1.35,u=i.height+a*.25;let d=e.x-l*h,f=e.z-c*h,g=s+u;const v=ne(d,f);if(g<v+.95&&(g=v+.95),Wt.snap)Wt.pos.set(d,g,f),Wt.look.set(e.x+Math.sin(e.yaw)*i.ahead,s+1,e.z+Math.cos(e.yaw)*i.ahead),Wt.snap=!1;else{const m=1-Math.exp(-n*7.5);Wt.pos.x=ue(Wt.pos.x,d,m),Wt.pos.y=ue(Wt.pos.y,g,1-Math.exp(-n*5.5)),Wt.pos.z=ue(Wt.pos.z,f,m);const p=1-Math.exp(-n*9);Wt.look.x=ue(Wt.look.x,e.x+Math.sin(e.yaw)*i.ahead,p),Wt.look.y=ue(Wt.look.y,s+1,p),Wt.look.z=ue(Wt.look.z,e.z+Math.cos(e.yaw)*i.ahead,p)}xl(n,i.fov+a*9.5,!1)}function xl(n,t,e=!1){const i=rn;if(!i)return;Wt.fov=e?t:Ae(Wt.fov,t,4.5,n),Math.abs(i.fov-Wt.fov)>.01&&(i.fov=Wt.fov,i.updateProjectionMatrix());const s=Zt.physics;let r=0,a=0;if(!e&&ht.mode!=="menu"){const l=.006+(Zt.physics.surface&&!Zt.physics.surface.onRoad?Nt(s.speed/40,0,1):0)*.035+Nt(s.speed/64,0,1)*.008;r=Math.sin(ht.time*47.3)*l,a=Math.cos(ht.time*39.1)*l*.8}i.position.set(Wt.pos.x+r,Wt.pos.y+a,Wt.pos.z),i.lookAt(Wt.look)}let rn=null;function Qx(n,t){const e=[],i=t.aiPath.closed;for(let s=0;s<n.rivals;s++){const r=_h[s%_h.length],a=new ql(nn,{color:r.color,stripe:r.stripe,accent:r.accent,plate:`DH ${200+s*37} · FR`,simple:!0,isPlayer:!1});let o=0,l;i?(l=s%2===0?1.8:-1.8,o=-(7+s*7)):(l=[.4,2.4,4,-.8][s]??.4,o=0);const c={name:r.name,color:r.color,vehicle:a,dist:o,lateral:l,baseLateral:l,speed:0,finished:!1,finishTime:0,phase:s*1.7+.6,skill:.97+s*.012,steer:0,braking:!1};e.push(c),_l(c,t,0,!0)}return e}function _l(n,t,e,i=!1){const s=t.aiPath.closed?Math.sin(ht.time*.7+n.phase)*.55:0,r=n.lateral+s,a=ar(t.aiPath,Math.max(0,n.dist),r);if(i&&n.dist<0){const f=ar(t.aiPath,n.dist,r);a.x=f.x,a.z=f.z,a.heading=f.heading}const o=ar(t.aiPath,Math.max(0,n.dist+5),r),l=qi(a.heading,o.heading),c=n.vehicle;c.root.position.set(a.x,ne(a.x,a.z)+.03,a.z),c.root.rotation.y=a.heading;const h=c.model.body;h.rotation.z=Ae(h.rotation.z,Nt(l*.9,-.055,.055),5,e||1),n.steer=Ae(n.steer||0,Nt(l*2.4,-.55,.55),8,e||1),c.wheelSpin+=n.speed/.35*(e||0);for(const f of c.model.wheels)f.spin.rotation.x=c.wheelSpin,f.front&&(f.pivot.rotation.y=n.steer);const u=Qe?Qe.headlights:0,d=c.model.mats;d.tailMat.emissiveIntensity=n.braking?9+u*2:3.2+u*1.4,d.headMat.emissiveIntensity=5.2+u*3.8,d.drlMat.emissiveIntensity=6.5+u*2}function Sh(n){if(!O||!O.rivals)return;const t=O.ed,e=t.totalLen;for(const i of O.rivals){if(i.finished){i.speed=Ae(i.speed,0,1.5,n),i.dist+=i.speed*n*.25,i.braking=!0,_l(i,t,n);continue}const s=O.playerDist-i.dist;let r=Nt(1+s*.0021,.9,1.055)*i.skill;Qe&&(r*=.92+.08*Qe.grip),O.phase==="finished"&&(r=.96);const a=Vx(t,Math.max(0,i.dist))*r;i.braking=a<i.speed-.25;const o=a>i.speed?6:12.5;i.speed+=Nt(a-i.speed,-o*n,o*n),i.dist+=i.speed*n;const l=Zt.physics,c=ar(t.aiPath,Math.max(0,i.dist),i.lateral),h=c.x-l.x,u=c.z-l.z;if(h*h+u*u<36&&Math.abs(i.lateral)<3.6){const f=-u*Math.cos(c.heading)+h*Math.sin(c.heading)>=0?1:-1;i.lateral=Nt(i.lateral-f*n*1.8,-3.8,3.8)}else i.lateral=Ae(i.lateral,i.baseLateral,1.2,n);i.dist>=e&&(i.finished=!0,i.finishTime=O.raceTime,i.dist=e),_l(i,t,n)}}function Zl(){if(!(!O||!O.rivals)){for(const n of O.rivals)nn.remove(n.vehicle.root),n.vehicle.root.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){const e=Array.isArray(t.material)?t.material:[t.material];for(const i of e)i.dispose()}});O.rivals=null}}function t_(n){if(n.targets){const t=e=>n.type==="speed"?`${e} km/h`:n.type==="hillclimb"?xr(e):`${xa(e)} pts`;return["gold","silver","bronze"].map(e=>`<div class="target-row ${e}" data-tier="${e}"><i></i><span class="tr-name">${e.toUpperCase()}</span><span class="tr-need">${t(n.targets[e])}</span><span class="tr-cur">—</span></div>`).join("")}return`
    <div class="target-row gold" data-tier="gold"><i></i><span class="tr-name">WIN</span><span class="tr-need">1st place</span><span class="tr-cur">—</span></div>
    <div class="target-row silver" data-tier="silver"><i></i><span class="tr-name">PODIUM</span><span class="tr-need">Top 3</span><span class="tr-cur">—</span></div>
    <div class="target-row bronze" data-tier="bronze"><i></i><span class="tr-name">FINISH</span><span class="tr-need">${n.type==="circuit"?n.laps+" laps":"Sprint"}</span><span class="tr-cur">—</span></div>`}function e_(n,t){n.type;const e=n.rivals>0?-2.2:0;return xi(t.route,t.startCum,e)}function _r(n){const t=pn.find(r=>r.id===n);if(!t)return;const e=ht.eventData[t.id];O&&Zl(),a_(!0),Jn(),le.click(),ht.mode="event",ht.paused=!1,ae(B.menu,!1),ae(B.hud,!0),ae(B.resultsOverlay,!1),ae(B.pauseOverlay,!1),ae(B.freePanel,!1),ae(B.racePanel,!0),ae(B.eventHud,!0),B.prompt.classList.add("hidden"),vi(!1,!0),O={ev:t,ed:e,phase:"countdown",countdownT:3,countdownLast:null,goT:0,raceTime:0,playerDist:0,lastCum:e.startCum,lapsDone:0,bestLap:null,lapStart:0,topSpeed:0,rivals:null,playerRank:null,playerFinishTime:null,finishDelay:0,resultsShown:!1,driftScore:0,driftStreak:0,driftCombo:1,driftGrace:0};const i=e_(t,e),s=t.type==="speed"||t.type==="drift";Ns(i.x,i.z,i.heading,s?23:0,!0),t.rivals>0&&(O.rivals=Qx(t,e)),B.raceTag.textContent=t.tag,B.raceTag.style.setProperty("--accent",t.accent),B.raceName.textContent=t.name,B.eventHud.style.setProperty("--accent",t.accent),B.racePanel.style.setProperty("--accent",t.accent),B.eventHud.classList.remove("hidden"),B.eventHud.style.display="",B.leaderboard.innerHTML="",B.leaderboard.classList.toggle("hidden",!(t.rivals>0)),B.targets.innerHTML=t_(t),B.targets.dataset.event=t.id,O.uiAcc=0,O.countdownLast=3,le.countdown(!1),xe.active=!1,xe.chain=0,xe.base=0,Wt.mode=0,Wt.yaw=i.heading,Wt.snap=!0,vl("3"),ai(t.name,`${t.tag} · ${t.carClass}`,t.accent,2400)}function n_(n){if(O.countdownT-=n,O.countdownT<=0){O.phase="racing",O.raceTime=0,O.goT=.95,O.lastCum=Te.nearestOnRoute(O.ev.route,Zt.physics.x,Zt.physics.z).cum,vl("GO!",!0),le.countdown(!0),Wt.snap=!1;return}const t=Math.max(1,Math.ceil(O.countdownT));t!==O.countdownLast&&(O.countdownLast=t,vl(String(t)),le.countdown(!1))}function i_(){const n=Zt.physics,t=O.ed,e=Te.nearestOnRoute(O.ev.route,n.x,n.z),i=t.route.length;let s=e.cum-O.lastCum;if(t.route.closed&&(s>i/2?s-=i:s<-i/2&&(s+=i)),O.lastCum=e.cum,Math.abs(s)<60&&(O.playerDist+=s),t.route.closed?O.playerDist=Nt(O.playerDist,0,t.totalLen):O.playerDist=Nt(O.playerDist,0,t.totalLen+80),O.ev.type==="circuit"){const r=Math.floor(O.playerDist/i+1e-6);if(r>O.lapsDone){const a=O.raceTime-O.lapStart;O.lapStart=O.raceTime,O.lapsDone=r,O.bestLap=O.bestLap==null?a:Math.min(O.bestLap,a),r<O.ev.laps&&(ai(`LAP ${r+1} / ${O.ev.laps}`,`Lap time ${Ss(a)}`,O.ev.accent,2200),le.beep(880,.12,.1,"triangle"))}}}function bh(){O.phase="finished",O.playerFinishTime=O.raceTime,O.finishDelay=1.15,O.ev.rivals>0&&(O.playerRank=1+O.rivals.filter(n=>n.finished).length),Us(),(O.ev.type==="drift"||O.ev.type==="speed"||O.ev.type==="hillclimb")&&le.success(),yn.keys.clear()}function s_(n,t){const e=n.targets;return e?n.type==="hillclimb"?t<=e.gold?{tier:"gold"}:t<=e.silver?{tier:"silver"}:t<=e.bronze?{tier:"bronze"}:{tier:null}:t>=e.gold?{tier:"gold"}:t>=e.silver?{tier:"silver"}:t>=e.bronze?{tier:"bronze"}:{tier:null}:{tier:null}}function Ml(){return O?O.ev.type==="drift"?O.driftScore:O.ev.type==="speed"?O.raceTime>.25?O.ed.sliceLen/O.raceTime*3.6:0:O.ev.type==="hillclimb"?O.raceTime:0:0}function r_(){if(!O||O.resultsShown)return;O.resultsShown=!0;const n=O.ev;ht.mode="results",ht.paused=!1,Us();let t=null,e=null,i="",s="",r="",a=0,o=[];if(n.rivals>0){e=Nt(O.playerRank||4,1,n.rivals+1),t=e===1?"gold":e===2?"silver":e===3?"bronze":null;const l=e===1?1:e===2?.7:e===3?.5:.3;a=Math.round(n.reward*l),i=e===1?"Victory in the valley.":e===2?"So close — second across the line.":e===3?"On the podium in Provence.":"Points finish — the podium slipped away.",s=String(e),r="PLACE",o.push(["FINISH TIME",Ss(O.playerFinishTime??O.raceTime)]),n.type==="circuit"&&O.bestLap!=null&&o.push(["BEST LAP",Ss(O.bestLap)]),o.push(["TOP SPEED",`${Math.round(O.topSpeed)} km/h`]),o.push(["GRID",`${e} of ${n.rivals+1}`])}else{const l=Ml();t=s_(n,l).tier;const c=t==="gold"?1:t==="silver"?.7:t==="bronze"?.5:.25;if(a=Math.round(n.reward*c),s=t==="gold"?"I":t==="silver"?"II":t==="bronze"?"III":"—",r=t?t.toUpperCase():"FINISH",n.type==="hillclimb")i=t==="gold"?"The mountain bowed to you.":t==="silver"?"A strong climb up Ventoux.":t==="bronze"?"Bronze on the slopes.":"The mountain wins this time.",o.push(["CLIMB TIME",Ss(O.raceTime)]),o.push(["TOP SPEED",`${Math.round(O.topSpeed)} km/h`]),o.push(["GOLD TARGET",xr(n.targets.gold)]);else if(n.type==="speed"){const h=Ml();i=t==="gold"?"Flat out and flawless.":t==="silver"?"Quick, but there is more pace.":t==="bronze"?"Bronze through the speed zone.":"Not quick enough this run.",o.push(["AVERAGE SPEED",`${h.toFixed(1)} km/h`]),o.push(["TOP SPEED",`${Math.round(O.topSpeed)} km/h`]),o.push(["GOLD TARGET",`${n.targets.gold} km/h`])}else n.type==="drift"&&(i=t==="gold"?"Sideways and spectacular.":t==="silver"?"A stylish slide through the lavender.":t==="bronze"?"Bronze in the drift zone.":"More angle, more points next time.",o.push(["DRIFT SCORE",xa(O.driftScore)]),o.push(["TOP SPEED",`${Math.round(O.topSpeed)} km/h`]),o.push(["GOLD TARGET",`${xa(n.targets.gold)} pts`]))}ht.credits+=a,Kl(),B.resultsKicker.innerHTML=`<span class="tricolor"></span> ${t?t.toUpperCase()+" FINISH":"EVENT COMPLETE"} · ${n.tag}`,B.resultsTitle.textContent=n.name,B.resultsHeadline.textContent=i,B.resultsMedal.className="medal "+(t||"none"),B.resultsMedal.innerHTML=`<span class="medal-ring"></span><b>${s}</b><small>${r}</small>`,B.resultStats.innerHTML=o.map(([l,c])=>`<div class="rstat"><small>${l}</small><b>${c}</b></div>`).join(""),B.resultReward.innerHTML=a>0?`+ ${ri(a)} <small>CR</small>`:"No reward this run",B.resultRetry.textContent="Retry Event",ae(B.resultsOverlay,!0),ae(B.eventHud,!1),ae(B.racePanel,!1),le.success(),ai(t?`${t.toUpperCase()} · ${n.name}`:`${n.name} complete`,`+ ${ri(a)} CR`,n.accent,3200)}function a_(n=!1){ae(B.resultsOverlay,!1)}function Ma(){if(!O)return;if(Zl(),O=null,ht.mode="free",ht.paused=!1,ae(B.resultsOverlay,!1),ae(B.racePanel,!1),ae(B.eventHud,!1),ae(B.freePanel,!0),ae(B.hud,!0),Us(),!Zt.physics.surface||!Zt.physics.surface.onRoad){const t=Du(Zt.physics.x,Zt.physics.z,"grand");if(t&&t.dist>25){const e=xi(Te.routes[t.routeId],t.cum,0);Ns(e.x,e.z,e.heading,0,!0)}}const n=Zt.physics;n.vx*=.35,n.vz*=.35,le.click()}function o_(){if(!O)return;const n=O.ev.id;ae(B.resultsOverlay,!1),_r(n)}function Nu(){ht.paused=!1,ae(B.pauseOverlay,!1),O&&(Zl(),O=null),Us(),ht.mode="free",ae(B.resultsOverlay,!1),ae(B.eventHud,!1),ae(B.racePanel,!1),ae(B.freePanel,!0),ae(B.hud,!0);const n=Lu();Ns(n.x,n.z,n.heading,0,!0),xe.active=!1,le.click()}function ya(){ht.mode==="menu"&&(Jn(),le.click(),ht.mode="free",ae(B.menu,!1),ae(B.hud,!0),ae(B.freePanel,!0),Wt.mode=0,Wt.yaw=Zt.physics.yaw,Wt.snap=!0,xe.active=!1,ai("Bienvenue en Vallée de Lumière","Free roam · rival racers are cruising the valley · drive to a glowing event marker and press E","#ffd24a",4600))}function l_(n,t){const e=Zt.physics;if(e.drifting&&e.speed>7){xe.active=!0,xe.chain+=n,xe.grace=1.5;const s=Math.min(5,1+Math.floor(xe.chain/3.5)*.5);xe.mult=s;const r=t&&t.type==="asphalt"?1:.55;xe.base+=n*170*(.55+e.driftIntensity*1.25)*r}else if(xe.active&&(xe.grace-=n,xe.grace<=0)){const s=Math.round(xe.base*xe.mult);if(s>20){const r=Math.max(5,Math.round(s*.07));ht.credits+=r,xe.lastBanked=r,xe.bankedAt=ht.time,Kl(),ai(`Skill chain +${ri(s)}`,`+ ${ri(r)} CR banked`,"#ffd24a",2400),le.beep(1040,.12,.1,"triangle"),le.beep(1320,.16,.08,"triangle")}xe.active=!1,xe.chain=0,xe.base=0,xe.mult=1}}function c_(){return xe.base*xe.mult}function h_(){const n=Zt.physics;xe.active?(B.skillMult.textContent=`x${xe.mult.toFixed(1)}`,B.skillScore.textContent=ri(c_()),B.skillSub.textContent="DRIFTING · HOLD THE ANGLE",B.skillChain.classList.add("active")):ht.time-xe.bankedAt<2.4?(B.skillMult.textContent="x1.0",B.skillScore.textContent="0",B.skillSub.textContent=`CHAIN BANKED · +${ri(xe.lastBanked)} CR`,B.skillChain.classList.remove("active")):(B.skillMult.textContent="x1.0",B.skillScore.textContent="0",B.skillSub.textContent="DRIFT TO BUILD A CHAIN",B.skillChain.classList.remove("active"));const t=ht.nearestEvent;if(t){const e=t.ev,i=t.dist;B.neDist.textContent=i>950?`${(i/1e3).toFixed(2)} km`:`${Math.round(i)} m`,B.neName.textContent=e.name,B.neTag.textContent=`${e.tag} · ${e.type==="circuit"?e.laps+" LAPS":e.type==="drift"?e.duration+" SEC":"SPRINT"}`,B.neIcon.innerHTML=Yl[e.icon]||"",B.neIcon.style.color=e.accent,B.neIcon.style.background=e.accent+"22",B.neIcon.style.borderColor=e.accent+"66",B.nextEvent.style.setProperty("--accent",e.accent);const s=Math.atan2(t.x-n.x,t.z-n.z),r=qi(n.yaw,s);B.neArrow.style.transform=`rotate(${r}rad)`,B.neArrow.style.color=e.accent}}const Bi={},yl=(()=>{try{return B.rpmArc.getTotalLength()}catch{return 314.16}})();function u_(){const n="http://www.w3.org/2000/svg";for(let s=0;s<=8;s++){const r=Math.PI-s/8*Math.PI,a=Math.cos(r),o=Math.sin(r),l=s%2===0,c=97,h=100-(l?11:7),u=document.createElementNS(n,"line");if(u.setAttribute("x1",130+a*c),u.setAttribute("y1",134-o*c),u.setAttribute("x2",130+a*h),u.setAttribute("y2",134-o*h),u.setAttribute("stroke",s>=7?"#ff5c4a":"rgba(255,255,255,0.42)"),u.setAttribute("stroke-width",l?1.8:1.1),B.rpmTicks.appendChild(u),l){const d=document.createElementNS(n,"text");d.setAttribute("x",130+a*79),d.setAttribute("y",134-o*79+3),d.setAttribute("text-anchor","middle"),d.setAttribute("font-size","9"),d.setAttribute("font-weight","700"),d.setAttribute("fill",s>=7?"#ff8b7a":"rgba(255,255,255,0.5)"),d.textContent=String(s),B.rpmTicks.appendChild(d)}}B.rpmArc.style.strokeDasharray=`${yl}`,B.rpmArc.style.strokeDashoffset=`${yl}`}function An(n,t,e){Bi[t]!==e&&(Bi[t]=e,n.textContent=e)}let xo=0;function f_(n=0){if(!Qe||!B.weatherChip)return;xo+=n;const t=Qe.getHud(),e=t.id+t.phase;if(Bi.weatherKey!==e&&(Bi.weatherKey=e,B.weatherName.textContent=t.label,B.weatherIcon.textContent=t.icon,B.weatherChip.dataset.state=t.id,B.weatherChip.classList.toggle("changing",t.phase==="transition"),B.weatherChip.title=t.blurb),xo>=.2||!Bi.weatherNextText){xo=0;const i=Math.max(0,Math.ceil(t.timer)),s=t.phase==="transition"?"CHANGING…":t.auto?`AUTO · 0:${String(i).padStart(2,"0")}`:"MANUAL";Bi.weatherNextText!==s&&(Bi.weatherNextText=s,B.weatherNext.textContent=s)}}function Kl(){B.credits.textContent=ri(ht.credits)}function Fu(n){f_(n);const t=Zt.physics,e=Math.max(0,Math.round(Math.abs(t.vLong)*3.6));An(B.speed,"speed",String(e)),An(B.gear,"gear",t.reverse?"R":String(t.gear)),An(B.rpm,"rpm",String(Math.round(t.rpm)));const i=Nt((t.rpm-800)/7100,0,1);B.rpmArc.style.strokeDashoffset=`${yl*(1-i)}`;const s=Te.surfaceAtCar(t.x,t.z);An(B.surface,"surface",Xx[s.type]||s.type.toUpperCase());const r=Ru(t.x,t.z);if(r!==ht.regionName&&(ht.regionName=r,B.region.textContent=r),ht.mode==="free"){let a=null;for(const l of pn){const c=Te.eventStartInfo[l.id],h=Math.hypot(c.x-t.x,c.z-t.z);(!a||h<a.dist)&&(a={ev:l,dist:h,x:c.x,z:c.z})}ht.nearestEvent=a,a&&a.dist<19&&t.speed<9?(ae(B.prompt,!0),An(B.promptEvent,"promptEvent",a.ev.name),B.prompt.style.setProperty("--accent",a.ev.accent)):ae(B.prompt,!1),h_()}else if(ht.mode==="event"&&O){const a=O.ev,o=Math.min(a.laps||1,O.lapsDone+1);a.type==="circuit"?An(B.raceLap,"raceLap",`LAP ${o}/${a.laps}`):a.type==="drift"?An(B.raceLap,"raceLap",`DRIFT · ${Math.max(0,Math.ceil(a.duration-O.raceTime))}s`):a.type==="hillclimb"?An(B.raceLap,"raceLap","TIME ATTACK"):a.type==="speed"?An(B.raceLap,"raceLap","SPEED ZONE"):An(B.raceLap,"raceLap","SPRINT"),An(B.raceTime,"raceTime",Ss(O.phase==="countdown"?0:O.raceTime)),O.uiAcc+=n,O.uiAcc>.12&&(O.uiAcc=0,d_())}}function d_(){if(!O)return;const n=O.ev;if(Zt.physics,B.targets.dataset.event===n.id)if(n.targets){const t=Ml();B.targets.querySelectorAll(".target-row").forEach(i=>{const s=i.dataset.tier,r=n.targets[s];let a,o;n.type==="hillclimb"?(a=t>0&&t<=r,o=t>0?xr(t):"—"):n.type==="speed"?(a=t>=r,o=t>0?`${t.toFixed(0)}`:"—"):(a=t>=r,o=ri(t)),i.classList.toggle("reached",a);const l=i.querySelector(".tr-cur");l.textContent!==o&&(l.textContent=o)})}else{const t=B.targets.querySelectorAll(".target-row"),e=O.phase==="finished"?O.playerRank||4:p_(),i=e?`P${e}`:"—";t.forEach(s=>{const r=s.dataset.tier,a=r==="gold"?e===1:r==="silver"?e<=3:!0;s.classList.toggle("reached",a&&(O.phase==="finished"||r==="bronze"));const o=s.querySelector(".tr-cur");o.textContent!==i&&(o.textContent=i)})}if(O.rivals){const t=[{name:"YOU",isPlayer:!0,color:4905471,dist:O.playerDist,finished:O.phase==="finished",finishTime:O.playerFinishTime}];for(const s of O.rivals)t.push({name:s.name,isPlayer:!1,color:s.color,dist:s.dist,finished:s.finished,finishTime:s.finishTime});const e=s=>s.finished?O.ed.totalLen+1e5-s.finishTime:s.dist;t.sort((s,r)=>e(r)-e(s));const i=e(t[0]);B.leaderboard.innerHTML=t.map((s,r)=>{let a;s.finished?a=Ss(s.finishTime):r===0?a="LEADER":a=`+${Math.max(1,Math.round(i-e(s)))}m`;const o="#"+s.color.toString(16).padStart(6,"0");return`<div class="lb-row${s.isPlayer?" me":""}"><span class="lb-pos">${r+1}</span><i class="lb-dot" style="background:${o}"></i><span class="lb-name">${s.name}</span><span class="lb-gap">${a}</span></div>`}).join("")}}function p_(){if(!O||!O.rivals)return O&&O.playerRank?O.playerRank:1;let n=0;for(const t of O.rivals)(t.finished||t.dist>O.playerDist)&&n++;return 1+n}const m_=B.minimap.getContext("2d"),or={size:300,radius:142,scale:.42};B.minimap.width=or.size;B.minimap.height=or.size;let _o=0;function zu(){const n=m_,t=or.size,e=t/2,i=t/2,s=or.radius,r=or.scale,a=Zt.physics;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t,t),n.save(),n.beginPath(),n.arc(e,i,s,0,Ve),n.clip(),n.fillStyle="rgba(11, 21, 40, 0.96)",n.fillRect(0,0,t,t),n.beginPath(),n.arc(e,i,s*.82,0,Ve),n.fillStyle="rgba(26, 42, 70, 0.45)",n.fill(),n.translate(e,i),n.scale(r,r),n.translate(-a.x,-a.z);const o=s/r+20;for(const c of Hn)Math.abs(c.x-a.x)>o+c.w||Math.abs(c.z-a.z)>o+c.d||(n.save(),n.translate(c.x,c.z),n.rotate(-c.rot),n.fillStyle=c.type==="lavender"?"rgba(150,110,235,0.24)":c.type==="vineyard"?"rgba(130,170,80,0.22)":"rgba(240,200,70,0.22)",n.fillRect(-c.w/2,-c.d/2,c.w,c.d),n.restore());n.beginPath(),n.arc(Gt.lake.x,Gt.lake.z,Gt.lake.radius,0,Ve),n.fillStyle="rgba(70,150,200,0.35)",n.fill();const l=wa;n.lineJoin="round",n.lineCap="round";for(const c of l){const h=Te.routes[c.id];Math.hypot((c.closed,0),0),n.beginPath();const u=h.count;for(let d=0;d<=u;d+=3){const f=d%u,g=h.points[f];d===0?n.moveTo(g.x,g.z):n.lineTo(g.x,g.z)}c.closed&&n.closePath(),n.strokeStyle="rgba(6,10,18,0.95)",n.lineWidth=(c.width+3)/r*.95,n.stroke(),n.strokeStyle=c.surface==="gravel"?"#b49d78":"#e2d3b3",n.lineWidth=c.width/r*.62,n.stroke()}if(O){const c=O.ev,h=O.ed;n.beginPath();const u=h.aiPath.pts;for(let d=0;d<u.length;d+=2)d===0?n.moveTo(u[d].x,u[d].z):n.lineTo(u[d].x,u[d].z);h.aiPath.closed&&n.closePath(),n.strokeStyle=c.accent,n.lineWidth=5/r,n.globalAlpha=.85,n.stroke(),n.globalAlpha=1}for(const c of pn){const h=Te.eventStartInfo[c.id],u=h.x-a.x,d=h.z-a.z,f=Math.hypot(u,d);if(f>o){const m=o*.86/f,p=a.x+u*m,M=a.z+d*m;n.beginPath(),n.arc(p,M,9/r,0,Ve),n.fillStyle=c.accent+"88",n.fill();continue}if(O&&O.ev.id===c.id)continue;const g=13/r;n.beginPath(),n.arc(h.x,h.z,g,0,Ve),n.fillStyle=c.accent,n.fill(),n.strokeStyle="rgba(8,12,22,0.9)",n.lineWidth=2.5/r,n.stroke(),n.fillStyle="#0a1020",n.font=`800 ${13/r}px Manrope, sans-serif`,n.textAlign="center",n.textBaseline="middle";const v=c.type==="hillclimb"?"▲":c.type==="speed"?"»":c.type==="drift"?"◇":c.type==="circuit"?"○":"➤";n.fillText(v,h.x,h.z+1/r)}if(O&&O.rivals)for(const c of O.rivals){const h=ar(O.ed.aiPath,Math.max(0,c.dist),c.lateral);Math.hypot(h.x-a.x,h.z-a.z)>o||(n.beginPath(),n.arc(h.x,h.z,11/r,0,Ve),n.fillStyle="#"+c.color.toString(16).padStart(6,"0"),n.fill(),n.strokeStyle="rgba(255,255,255,0.7)",n.lineWidth=2/r,n.stroke())}if(Mi&&Mi.visible)for(const c of Mi.items)Math.hypot(c.x-a.x,c.z-a.z)>o||(n.beginPath(),n.arc(c.x,c.z,8/r,0,Ve),n.fillStyle="#"+c.color.toString(16).padStart(6,"0"),n.fill(),n.strokeStyle="rgba(255,255,255,0.65)",n.lineWidth=1.6/r,n.stroke());n.restore(),n.save(),n.translate(e,i),n.rotate(Math.PI-a.yaw),n.beginPath(),n.moveTo(0,-14),n.lineTo(9,10),n.lineTo(0,5),n.lineTo(-9,10),n.closePath(),n.fillStyle="#4ad9ff",n.fill(),n.strokeStyle="#ffffff",n.lineWidth=2,n.stroke(),n.restore(),n.beginPath(),n.arc(e,i,s-3,0,Ve),n.strokeStyle="rgba(255,255,255,0.12)",n.lineWidth=2,n.stroke()}const Jt={open:!1,selected:pn[0].id,pins:[],transform:null,dpr:1,w:0,h:0,pausedGame:!1,returnToResults:!1},g_=B.mapCanvas.getContext("2d");function v_(){B.eventList.innerHTML=pn.map(n=>{const t=n.type==="circuit"?`${n.laps} laps · ${n.carClass}`:n.type==="drift"?`${n.duration}s · ${n.carClass}`:n.type==="hillclimb"?`${n.carClass} · ${n.targets?"Gold "+xr(n.targets.gold):""}`:n.type==="speed"?`${n.carClass} · Gold ${n.targets.gold} km/h`:`${n.carClass} · Sprint`;return`<button class="ev-card" data-id="${n.id}" style="--accent:${n.accent}">
      <span class="ev-ico">${Yl[n.icon]||""}</span>
      <span class="ev-body"><span class="ev-tag">${n.tag}</span><b>${n.name}</b><small>${t}</small></span>
      <span class="ev-arrow"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </button>`}).join("")}function Ou(){for(const n of B.eventList.children)n.classList.toggle("selected",n.dataset.id===Jt.selected)}function x_(n){if(!n.targets)return"";const t=e=>n.type==="speed"?`${e} km/h`:n.type==="hillclimb"?xr(e):`${xa(e)} pts`;return["gold","silver","bronze"].map(e=>`<div class="ed-target ${e}"><i></i><span>${e.toUpperCase()}</span><b>${t(n.targets[e])}</b></div>`).join("")}function Bu(){const n=pn.find(s=>s.id===Jt.selected)||pn[0],t=ht.eventData[n.id],e=((n.type==="circuit"?t.sliceLen*n.laps:t.sliceLen)/1e3).toFixed(1);B.eventDetail.style.setProperty("--accent",n.accent),B.eventDetail.innerHTML=`
    <div class="ed-top">
      <span class="ed-icon">${Yl[n.icon]||""}</span>
      <div><div class="ed-tag">${n.tag}</div><h3>${n.name}</h3></div>
    </div>
    <p class="ed-desc">${n.desc}</p>
    <div class="ed-meta">
      <div><small>CLASS</small><b>${n.carClass}</b></div>
      <div><small>ROUTE</small><b>${e} km</b></div>
      <div><small>REWARD</small><b>${ri(n.reward)} CR</b></div>
    </div>
    ${n.targets?`<div class="ed-targets-head">MEDAL TARGETS</div><div class="ed-targets">${x_(n)}</div>`:`<div class="ed-targets-head">GRID</div><div class="ed-grid-note">${n.rivals} rivals · ${n.type==="circuit"?n.laps+" laps":"point to point"} · finish on the podium for the full reward</div>`}
    <div class="ed-route-name"><i></i>${t.route.name}</div>
    <button class="btn-primary ed-enter" id="ed-enter"><span>Enter Event</span><svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12h12m-5-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  `;const i=document.getElementById("ed-enter");i&&i.addEventListener("click",()=>{Jn(),le.click(),ku(n.id)})}function Sl(n){Jt.selected=n,Ou(),Bu(),Ra()}function Ui(){Jt.open||(Jt.open=!0,ht.mode==="results"?(Jt.returnToResults=!0,ae(B.resultsOverlay,!1)):Jt.returnToResults=!1,ht.mode==="event"&&(Jt.pausedGame=!0,ht.paused=!0),ht.mode==="free"&&ht.nearestEvent&&(Jt.selected=ht.nearestEvent.ev.id),ae(B.mapOverlay,!0),Ou(),Bu(),requestAnimationFrame(()=>{Hu(),Ra()}))}function vi(n=!0,t=!1){Jt.open&&(Jt.open=!1,ae(B.mapOverlay,!1),Jt.pausedGame&&(Jt.pausedGame=!1,ht.mode==="event"&&O&&O.phase!=="finished"&&!document.querySelector("#pause-overlay:not(.hidden)")&&(ht.paused=!1)),n&&Jt.returnToResults&&ht.mode==="results"&&ae(B.resultsOverlay,!0),Jt.returnToResults=!1,t||le.click())}function ku(n){Jt.returnToResults=!1,vi(!1,!0),ae(B.resultsOverlay,!1),ht.mode==="menu"&&ya(),(ht.mode==="results"||O&&O.phase==="finished")&&Ma(),ht.paused&&(ht.paused=!1,ae(B.pauseOverlay,!1)),_r(n)}function Hu(){const t=B.mapWrap.getBoundingClientRect(),e=Math.min(window.devicePixelRatio||1,2);Jt.dpr=e,Jt.w=Math.max(200,t.width),Jt.h=Math.max(200,t.height),B.mapCanvas.width=Math.round(Jt.w*e),B.mapCanvas.height=Math.round(Jt.h*e),B.mapCanvas.style.width=Jt.w+"px",B.mapCanvas.style.height=Jt.h+"px"}const Nn={minX:-600,maxX:700,minZ:-900,maxZ:380},Eh={"lavender-circuit":[-84,36],"village-sprint":[66,48],"vineyard-rush":[14,66],"mont-ventoux":[74,-32],"lavender-drift":[-76,-14],"vallee-speed":[84,6]};function __(){const n=Jt.w,t=Jt.h,e=34,i=Nn.maxX-Nn.minX,s=Nn.maxZ-Nn.minZ,r=(n-e*2)/i,a=(t-e*2)/s,o=Math.min(r,a),l=(n-i*o)/2-Nn.minX*o,c=(t-s*o)/2-Nn.minZ*o;return{sc:o,ox:l,oy:c}}function Ra(){if(!Jt.open||!Jt.w)return;const n=g_,t=Jt.dpr,e=Jt.w,i=Jt.h;n.setTransform(t,0,0,t,0,0),n.clearRect(0,0,e,i);const{sc:s,ox:r,oy:a}=__();Jt.transform={sc:s,ox:r,oy:a};const o=f=>r+f*s,l=f=>a+f*s,c=n.createLinearGradient(0,0,e,i);c.addColorStop(0,"#0a1324"),c.addColorStop(.55,"#0e1c31"),c.addColorStop(1,"#0a1426"),n.fillStyle=c,n.fillRect(0,0,e,i),n.strokeStyle="rgba(120,160,220,0.055)",n.lineWidth=1;for(let f=-600;f<=800;f+=200)n.beginPath(),n.moveTo(o(f),l(Nn.minZ)),n.lineTo(o(f),l(Nn.maxZ)),n.stroke();for(let f=-800;f<=600;f+=200)n.beginPath(),n.moveTo(o(Nn.minX),l(f)),n.lineTo(o(Nn.maxX),l(f)),n.stroke();const h=(f,g,v,m)=>{const p=n.createRadialGradient(o(f),l(g),0,o(f),l(g),v*s);p.addColorStop(0,m),p.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=p,n.beginPath(),n.arc(o(f),l(g),v*s,0,Ve),n.fill()};h(-15,28,330,"rgba(70,120,100,0.18)"),h(-350,62,260,"rgba(140,100,230,0.2)"),h(306,48,240,"rgba(120,160,60,0.16)"),h(30,-760,330,"rgba(120,130,150,0.2)"),h(-312,-352,160,"rgba(200,160,90,0.16)"),n.strokeStyle="rgba(160,180,210,0.12)",n.lineWidth=1.2;for(let f=0;f<4;f++)n.beginPath(),n.ellipse(o(30),l(-760),(110+f*70)*s,(80+f*48)*s,-.12,0,Ve),n.stroke();n.beginPath(),n.arc(o(Gt.lake.x),l(Gt.lake.z),Gt.lake.radius*s,0,Ve),n.fillStyle="rgba(50,130,180,0.5)",n.fill(),n.strokeStyle="rgba(130,210,255,0.55)",n.lineWidth=1.5,n.stroke();for(const f of Hn){n.save(),n.translate(o(f.x),l(f.z)),n.rotate(-f.rot),n.fillStyle=f.type==="lavender"?"rgba(150,110,235,0.34)":f.type==="vineyard"?"rgba(130,175,75,0.3)":"rgba(240,200,70,0.3)",n.strokeStyle=f.type==="lavender"?"rgba(180,140,255,0.65)":f.type==="vineyard"?"rgba(160,210,100,0.6)":"rgba(255,220,100,0.65)",n.lineWidth=1.2;const g=f.w*s,v=f.d*s;n.beginPath(),n.roundRect(-g/2,-v/2,g,v,6),n.fill(),n.stroke(),n.fillStyle="rgba(255,255,255,0.55)",n.font="700 10px Manrope, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(f.type==="lavender"?"LAVENDER":f.type==="vineyard"?"VINEYARD":"SUNFLOWERS",0,0),n.restore()}{const f=Gt.village;n.beginPath(),n.arc(o(f.x),l(f.z),f.radius*s,0,Ve),n.fillStyle="rgba(240,190,130,0.12)",n.fill(),n.setLineDash([4,4]),n.strokeStyle="rgba(240,200,150,0.4)",n.lineWidth=1.2,n.stroke(),n.setLineDash([])}n.lineJoin="round",n.lineCap="round";for(const f of wa){const g=Te.routes[f.id];n.beginPath();for(let v=0;v<g.count;v++){const m=g.points[v];v===0?n.moveTo(o(m.x),l(m.z)):n.lineTo(o(m.x),l(m.z))}f.closed&&n.closePath(),n.strokeStyle="rgba(5,9,17,0.95)",n.lineWidth=Math.max(8,f.width*s*1.3),n.stroke(),n.strokeStyle=f.surface==="gravel"?"#c2a982":"#eddcc0",n.lineWidth=Math.max(4.5,f.width*s*.78),n.stroke()}const u=pn.find(f=>f.id===Jt.selected);if(u){const f=ht.eventData[u.id],g=f.aiPath.pts;n.beginPath();for(let v=0;v<g.length;v++)v===0?n.moveTo(o(g[v].x),l(g[v].z)):n.lineTo(o(g[v].x),l(g[v].z));f.aiPath.closed&&n.closePath(),n.strokeStyle=u.accent,n.lineWidth=3.2,n.globalAlpha=.92,n.setLineDash([10,7]),n.shadowColor=u.accent,n.shadowBlur=10,n.stroke(),n.setLineDash([]),n.shadowBlur=0,n.globalAlpha=1}n.textAlign="center",n.textBaseline="middle";const d=(f,g,v,m="rgba(255,255,255,0.42)",p=10.5,M=800,y=0)=>{n.font=`${M} ${p}px Manrope, sans-serif`,n.lineWidth=3,n.strokeStyle="rgba(6,11,20,0.75)",n.strokeText(f,o(g),l(v)+y),n.fillStyle=m,n.fillText(f,o(g),l(v)+y)};for(const f of wu){const g={"Festival de la Lumière":[0,26],"Plateau de Lavande":[-20,0],"Clos des Lumières":[24,-4],"Lumière-sur-Vallée":[30,6],"Château d’Aurore":[-6,-20],"Lac des Reflets":[4,22],"Mont Ventoux":[0,-28]}[f.name]||[0,0];d(f.name.toUpperCase(),f.x+g[0]/s,f.z+g[1]/s,"rgba(255,255,255,0.34)",9.5,800,0)}Jt.pins=[];for(const f of pn){const g=Te.eventStartInfo[f.id],v=o(g.x),m=l(g.z);Jt.pins.push({id:f.id,x:v,y:m});const p=Jt.selected===f.id,M=Eh[f.id]||[0,32],y=Nt(v+M[0],72,e-72),x=Nt(m+M[1],20,i-20);n.beginPath(),n.moveTo(v,m),n.lineTo(y,x),n.strokeStyle=p?f.accent:"rgba(255,255,255,0.22)",n.lineWidth=p?1.6:1,n.stroke(),p&&(n.beginPath(),n.arc(v,m,22,0,Ve),n.strokeStyle=f.accent,n.lineWidth=2,n.globalAlpha=.75,n.stroke(),n.globalAlpha=1),n.beginPath(),n.arc(v,m,p?15:12,0,Ve),n.fillStyle=f.accent,p&&(n.shadowColor=f.accent,n.shadowBlur=18),n.fill(),n.shadowBlur=0,n.strokeStyle="#0a1020",n.lineWidth=2.5,n.stroke(),n.fillStyle="#0a1020",n.font="800 12.5px Manrope, sans-serif",n.textAlign="center",n.textBaseline="middle";const T=f.type==="hillclimb"?"▲":f.type==="speed"?"»":f.type==="drift"?"◇":f.type==="circuit"?"○":"➤";n.fillText(T,v,m+1)}for(const f of pn){const g=Te.eventStartInfo[f.id],v=o(g.x),m=l(g.z),p=Jt.selected===f.id,M=Eh[f.id]||[0,32],y=Nt(v+M[0],72,e-72),x=Nt(m+M[1],20,i-20);n.font=`800 ${p?10.5:9.5}px Manrope, sans-serif`;const T=n.measureText(f.name.toUpperCase()).width+14;n.fillStyle=p?"rgba(8,14,28,0.95)":"rgba(8,14,28,0.82)",n.beginPath(),n.roundRect(y-T/2,x-9.5,T,19,6),n.fill(),n.strokeStyle=p?f.accent:"rgba(255,255,255,0.16)",n.lineWidth=p?1.4:1,n.stroke(),n.fillStyle=p?"#fff":"rgba(255,255,255,0.84)",n.fillText(f.name.toUpperCase(),y,x+.5)}{const f=Zt.physics,g=o(f.x),v=l(f.z);n.save(),n.translate(g,v),n.rotate(Math.PI-f.yaw),n.beginPath(),n.moveTo(0,-12),n.lineTo(8,8),n.lineTo(0,4),n.lineTo(-8,8),n.closePath(),n.fillStyle="#ffffff",n.shadowColor="#4ad9ff",n.shadowBlur=14,n.fill(),n.shadowBlur=0,n.strokeStyle="#0a1020",n.lineWidth=2,n.stroke(),n.restore()}}function M_(n){const t=B.mapCanvas.getBoundingClientRect(),e=n.clientX-t.left,i=n.clientY-t.top;let s=null;for(const r of Jt.pins){const a=Math.hypot(r.x-e,r.y-i);a<26&&(!s||a<s.d)&&(s={id:r.id,d:a})}s&&(Sl(s.id),le.click())}function y_(){if(ht.paused||ht.mode==="menu"||ht.mode==="results"||Jt.open)return;ht.paused=!0;const n=ht.mode==="event"&&O&&O.phase!=="finished";B.restartBtn.disabled=!n,B.restartBtn.style.display=n?"":"none",B.quitBtn.style.display=n?"":"none",ae(B.pauseOverlay,!0),le.beep(440,.08,.06,"triangle")}function Gu(){ht.paused&&(ht.paused=!1,ae(B.pauseOverlay,!1))}function Vu(){ht.paused?Gu():y_()}function S_(){if(!O)return;const n=O.ev.id;ht.paused=!1,ae(B.pauseOverlay,!1),_r(n)}function b_(){ht.paused=!1,ae(B.pauseOverlay,!1),Nu()}function E_(n,t){rn=t;const e=()=>{Jn(),window.removeEventListener("pointerdown",e),window.removeEventListener("keydown",e)};window.addEventListener("pointerdown",e),window.addEventListener("keydown",e),window.addEventListener("keydown",s=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&s.preventDefault(),!s.repeat){if(yn.keys.add(s.code),s.code==="KeyV"){wh();return}if(s.code==="KeyM"){Jt.open?vi():ht.paused||Ui();return}if(s.code==="Escape"){if(Jt.open){vi();return}if(ht.mode==="menu")return;if(ht.mode==="results"){Ma();return}Vu();return}if(!(ht.paused||Jt.open)){if(ht.mode==="menu"){(s.code==="Enter"||s.code==="NumpadEnter")&&ya();return}if(s.code==="KeyC"){Wt.mode=(Wt.mode+1)%gl.length,Wt.snap=!0,ai(`Camera · ${gl[Wt.mode].name}`,"","#4ad9ff",1200),le.click();return}if(s.code==="KeyR"){Kx();return}s.code==="KeyE"&&ht.mode==="free"&&ht.nearestEvent&&ht.nearestEvent.dist<19&&(Jn(),_r(ht.nearestEvent.ev.id))}}}),window.addEventListener("keyup",s=>yn.keys.delete(s.code)),window.addEventListener("blur",()=>{yn.keys.clear(),Th()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(yn.keys.clear(),Th())});const i=(s,r)=>{if(!s)return;const a=l=>{l.preventDefault(),yn.touch[r]=!0,s.classList.add("pressed"),Jn();try{s.setPointerCapture(l.pointerId)}catch{}},o=l=>{yn.touch[r]=!1,s.classList.remove("pressed")};s.addEventListener("pointerdown",a),s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("lostpointercapture",o),s.addEventListener("contextmenu",l=>l.preventDefault())};i(B.touchLeft,"left"),i(B.touchRight,"right"),i(B.touchThrottle,"throttle"),i(B.touchBrake,"brake"),i(B.touchHandbrake,"handbrake"),B.startBtn.addEventListener("click",()=>{ya()}),B.menuMapBtn.addEventListener("click",()=>{Jn(),le.click(),Ui()}),B.mapBtn.addEventListener("click",()=>{Jt.open?vi():Ui()}),B.audioBtn.addEventListener("click",wh),B.mapClose.addEventListener("click",()=>vi()),B.mapOverlay.addEventListener("pointerdown",s=>{s.target===B.mapOverlay&&vi()}),B.mapCanvas.addEventListener("click",M_),B.eventList.addEventListener("click",s=>{const r=s.target.closest(".ev-card");r&&(Jn(),le.click(),Sl(r.dataset.id))}),B.eventList.addEventListener("dblclick",s=>{const r=s.target.closest(".ev-card");r&&ku(r.dataset.id)}),B.nextEvent.addEventListener("click",()=>{ht.mode!=="free"||ht.paused||(Ui(),ht.nearestEvent&&Sl(ht.nearestEvent.ev.id),le.click())}),B.resumeBtn.addEventListener("click",Gu),B.restartBtn.addEventListener("click",S_),B.pauseMapBtn.addEventListener("click",()=>{ae(B.pauseOverlay,!1),ht.paused=!1,Ui()}),B.quitBtn.addEventListener("click",b_),B.resultContinue.addEventListener("click",()=>{Ma(),le.click()}),B.resultRetry.addEventListener("click",()=>{o_()}),B.resultMap.addEventListener("click",()=>{le.click(),Ui()}),window.addEventListener("resize",Ah),window.addEventListener("orientationchange",()=>setTimeout(Ah,150))}function Th(){for(const n of Object.keys(yn.touch))yn.touch[n]=!1;for(const n of[B.touchLeft,B.touchRight,B.touchThrottle,B.touchBrake,B.touchHandbrake])n&&n.classList.remove("pressed")}function wh(){Jn(),le.setMuted(!le.muted),B.audioBtn.classList.toggle("muted",le.muted),B.audioBtn.setAttribute("aria-pressed",String(le.muted)),le.muted||le.click()}function Ah(){if(!rn)return;const n=window.innerWidth,t=window.innerHeight;rn.aspect=n/t,rn.updateProjectionMatrix(),un&&un.setSize(n,t),Jt.open&&(Hu(),Ra())}let bl=performance.now(),Mo=0;const Rn={frames:0,time:0,low:!1,lower:!1};function Wu(n){const t=ht.time;if(ht.time+=n,Te.update(n,t,rn,jx.set(Zt.physics.x,ne(Zt.physics.x,Zt.physics.z)+.8,Zt.physics.z)),Qe.update(ht.paused?0:n,rn),le.setRain(Qe.rain,ht.mode!=="menu"&&ht.mode!=="loading"),Zt.lightBoost=Qe.headlights,Mi){const i=ht.mode==="free";Mi.setVisible(i),i&&!ht.paused&&Mi.update(n,t,Zt.physics,Qe.headlights)}let e=0;for(const i of pn){const s=Te.eventMarkers[i.id];if(!s)continue;const r=O&&O.ev.id===i.id,a=.5+.5*Math.sin(t*2.2+e*1.3);s.beam.material.opacity=r?.1:.45+a*.25,s.ring.material.opacity=r?.25:.55+a*.35,s.ring.scale.setScalar(1+a*.06),s.ring.rotation.z=t*.25+e,s.label.position.y=7.6+Math.sin(t*1.4+e)*.15,s.label.material.opacity=r?.15:.96,e++}if(ht.paused){T_();return}if(ht.mode==="menu"){Uu(n),Zt.sync(n,!0),gs(n);return}if(ht.mode==="free"){const i=yh(n);l_(n,i),er(n,!0),Ch(n,i),gs(n);return}if(ht.mode==="event"&&O){if(O.phase==="countdown"){n_(n);const i=Zt.physics;i.throttle=Ae(i.throttle,mi.throttle,10,n),i.rpm=Ae(i.rpm,950+mi.throttle*3200,6,n),er(n,!1),gs(n);return}if(O.phase==="racing"){O.raceTime+=n,O.goT>0&&(O.goT-=n,O.goT<=0&&Us());const i=yh(n);O.topSpeed=Math.max(O.topSpeed,Zt.physics.speed*3.6),i_(),w_(n),Sh(n),Ch(n,i),gs(n),er(n,!0),O.ev.type==="drift"?O.raceTime>=O.ev.duration&&bh():O.playerDist>=O.ed.totalLen-.5&&bh();return}if(O.phase==="finished"){O.goT>0&&(O.goT-=n,O.goT<=0&&Us()),Rh(n),Sh(n),gs(n),er(n,!1),O.finishDelay-=n,O.finishDelay<=0&&!O.resultsShown&&r_();return}}if(ht.mode==="results"){Rh(n),gs(n),er(n,!1);return}}function T_(n){rn&&(rn.position.copy(Wt.pos),rn.lookAt(Wt.look))}const yo={throttle:0,brake:0,steer:0,handbrake:0};function Rh(n){yo.brake=Nt(Zt.physics.vLong/14,0,.55),yo.steer=0;const t=Math.max(1,Math.ceil(n/(1/120))),e=n/t;for(let i=0;i<t;i++)Iu(e,yo);Zt.sync(n)}function w_(n){if(!O||O.ev.type!=="drift"||O.phase!=="racing")return;const t=Zt.physics;t.drifting&&t.speed>6.5?(O.driftStreak+=n,O.driftGrace=1.1,O.driftCombo=Math.min(4,1+Math.floor(O.driftStreak/2.4)*.5),O.driftScore+=n*200*(.55+t.driftIntensity*1.3)*O.driftCombo):O.driftGrace>0&&(O.driftGrace-=n,O.driftGrace<=0&&(O.driftStreak=0,O.driftCombo=1))}let sa=0;function Ch(n,t){const e=Zt.physics,i=t&&!t.onRoad?Nt(e.speed/14,0,1):0,s=e.tireSmoke,r=Nt(s*1.1+i*.55,0,1.2);if(r<.12){sa=0;return}sa+=n;const a=s>.3?.028:.06,o=Math.sin(e.yaw),l=Math.cos(e.yaw),c=Math.cos(e.yaw),h=-Math.sin(e.yaw),u=ne(e.x,e.z);for(;sa>a;){sa-=a;const d=Math.random()<.5?-1:1,f=e.x-o*1.45+c*d*.86,g=e.z-l*1.45+h*d*.86,v=s>.3?15722973:t&&t.type==="lavender"?12166112:13151614;Zx(f,u+.22,g,e.vx-o*4+(Math.random()-.5)*2,e.vz-l*4+(Math.random()-.5)*2,v,Math.min(1,r))}}function A_(){if(!le.ready)return;const n=Zt.physics,t=!ht.paused&&!Jt.open&&(ht.mode==="free"||ht.mode==="event"&&O&&O.phase!=="countdown"),e=n.surface&&n.surface.onRoad===!1?Nt(n.speed/16,0,1):0;le.update({rpm:n.rpm,throttle:n.throttle,speed:n.speed,screech:n.screech||0,offroad:e,active:t,gear:n.gear})}function Xu(n){if(requestAnimationFrame(Xu),!ht.ready)return;let t=(n-bl)/1e3;bl=n,t>0||(t=1/60);let e=Math.min(t,.05);if(Wu(e),ht.mode!=="menu"&&ht.mode!=="loading"&&(Fu(e),_o+=e,_o>=.09&&(_o=0,zu())),A_(),Jt.open&&(Mo+=e,Mo>.45)){Mo=0;const i=Zt.physics;(!Jt.lastPx||Math.hypot(i.x-Jt.lastPx,i.z-Jt.lastPz)>1.5)&&(Jt.lastPx=i.x,Jt.lastPz=i.z,Ra())}if(bs&&ht.mode!=="menu"&&(Rn.frames++,Rn.time+=t,Rn.frames>=8)){const i=Rn.frames/Math.max(.001,Rn.time);Rn.frames=0,Rn.time=0,i<24&&!Rn.low?(Rn.low=!0,Ni.setPixelRatio(.68),Ni.setSize(window.innerWidth,window.innerHeight),Ni.shadowMap.enabled=!1,Te.sun&&(Te.sun.castShadow=!1)):i<10&&!Rn.lower&&(Rn.lower=!0,Ni.setPixelRatio(.5),Ni.setSize(window.innerWidth,window.innerHeight))}un&&!bs&&rn&&nn?un.render():rn&&nn&&Ni.render(nn,rn)}let bs=!1,Ni=null;function R_(n,t,e){Ni=n,rn=e,bl=performance.now(),Kl(),B.region.textContent=Ru(Zt.physics.x,Zt.physics.z),requestAnimationFrame(Xu),bs?n.render(t,e):un.render()}qx();
