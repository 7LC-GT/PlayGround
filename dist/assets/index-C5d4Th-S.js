(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const ml="180",Uu=0,ql=1,Nu=2,vh=1,_h=2,Yn=3,pi=0,Qt=1,jt=2,Jn=0,ds=1,Di=2,Yl=3,$l=4,Fu=5,wi=100,Ou=101,zu=102,Bu=103,ku=104,Hu=200,Gu=201,Vu=202,Wu=203,co=204,ho=205,Xu=206,qu=207,Yu=208,$u=209,Zu=210,Ku=211,Ju=212,ju=213,Qu=214,uo=0,fo=1,po=2,gs=3,mo=4,go=5,vo=6,_o=7,xh=0,ef=1,tf=2,di=0,Mh=1,yh=2,Sh=3,gl=4,bh=5,Eh=6,Th=7,wh=300,vs=301,_s=302,xo=303,Mo=304,ha=306,xs=1e3,Pi=1001,yo=1002,cn=1003,nf=1004,ur=1005,In=1006,Ma=1007,Li=1008,Bn=1009,Ah=1010,Rh=1011,Ks=1012,vl=1013,Ui=1014,Un=1015,jn=1016,_l=1017,xl=1018,Js=1020,Ch=35902,Ph=35899,Lh=1021,Dh=1022,wn=1023,js=1026,Qs=1027,Ml=1028,yl=1029,Ih=1030,Sl=1031,bl=1033,Yr=33776,$r=33777,Zr=33778,Kr=33779,So=35840,bo=35841,Eo=35842,To=35843,wo=36196,Ao=37492,Ro=37496,Co=37808,Po=37809,Lo=37810,Do=37811,Io=37812,Uo=37813,No=37814,Fo=37815,Oo=37816,zo=37817,Bo=37818,ko=37819,Ho=37820,Go=37821,Vo=36492,Wo=36494,Xo=36495,qo=36283,Yo=36284,$o=36285,Zo=36286,sf=3200,rf=3201,Uh=0,af=1,fi="",tn="srgb",Ms="srgb-linear",Qr="linear",mt="srgb",Vi=7680,Zl=519,of=512,lf=513,cf=514,Nh=515,hf=516,uf=517,ff=518,df=519,Ko=35044,Kl="300 es",Nn=2e3,ea=2001;class ws{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ya=Math.PI/180,Jo=180/Math.PI;function Qn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function pf(n,e){return(n%e+e)%e}function Sa(n,e,t){return(1-t)*n+t*e}function Dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ti{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const w=Math.sqrt(y),A=Math.atan2(w,p*M);m=Math.sin(m*A)/w,o=Math.sin(o*A)/w}const _=o*M;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ba.copy(this).projectOnVector(e),this.sub(ba)}reflect(e){return this.sub(ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ba=new U,Jl=new ti;class rt{constructor(e,t,i,s,r,a,o,l,c){rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],M=s[1],y=s[4],_=s[7],w=s[2],A=s[5],P=s[8];return r[0]=a*v+o*M+l*w,r[3]=a*m+o*y+l*A,r[6]=a*p+o*_+l*P,r[1]=c*v+h*M+u*w,r[4]=c*m+h*y+u*A,r[7]=c*p+h*_+u*P,r[2]=d*v+f*M+g*w,r[5]=d*m+f*y+g*A,r[8]=d*p+f*_+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ea.makeScale(e,t)),this}rotate(e){return this.premultiply(Ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new rt;function Fh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mf(){const n=ta("canvas");return n.style.display="block",n}const jl={};function er(n){n in jl||(jl[n]=!0,console.warn(n))}function gf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Ql=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vf(){const n={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ms]:{primaries:e,whitePoint:i,transfer:Qr,toXYZ:Ql,fromXYZ:ec,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:Ql,fromXYZ:ec,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}const ht=vf();function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Wi;class _f{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wi===void 0&&(Wi=ta("canvas")),Wi.width=e.width,Wi.height=e.height;const s=Wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Wi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ta("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ei(t[i]/255)*255):t[i]=ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xf=0;class El{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ta(s[a].image)):r.push(Ta(s[a]))}else r=Ta(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ta(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_f.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mf=0;const wa=new U;class Yt extends ws{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,i=Pi,s=Pi,r=In,a=Li,o=wn,l=Bn,c=Yt.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Qn(),this.name="",this.source=new El(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wa).x}get height(){return this.source.getSize(wa).y}get depth(){return this.source.getSize(wa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=wh;Yt.DEFAULT_ANISOTROPY=1;class Lt{constructor(e=0,t=0,i=0,s=1){Lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,w=(p+1)/2,A=(h+d)/4,P=(u+v)/4,C=(g+m)/4;return y>_&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=P/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=C/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=P/r,s=C/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yf extends ws{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new Yt(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new El(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends yf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Oh extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sf extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bi{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fr.copy(i.boundingBox)),fr.applyMatrix4(e.matrixWorld),this.union(fr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),dr.subVectors(this.max,Ls),Xi.subVectors(e.a,Ls),qi.subVectors(e.b,Ls),Yi.subVectors(e.c,Ls),si.subVectors(qi,Xi),ri.subVectors(Yi,qi),vi.subVectors(Xi,Yi);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-vi.z,vi.y,si.z,0,-si.x,ri.z,0,-ri.x,vi.z,0,-vi.x,-si.y,si.x,0,-ri.y,ri.x,0,-vi.y,vi.x,0];return!Aa(t,Xi,qi,Yi,dr)||(t=[1,0,0,0,1,0,0,0,1],!Aa(t,Xi,qi,Yi,dr))?!1:(pr.crossVectors(si,ri),t=[pr.x,pr.y,pr.z],Aa(t,Xi,qi,Yi,dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Gn=[new U,new U,new U,new U,new U,new U,new U,new U],xn=new U,fr=new Bi,Xi=new U,qi=new U,Yi=new U,si=new U,ri=new U,vi=new U,Ls=new U,dr=new U,pr=new U,_i=new U;function Aa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){_i.fromArray(n,r);const o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),h=i.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const bf=new Bi,Ds=new U,Ra=new U;class As{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):bf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);const t=Ds.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ds,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(Ra)),this.expandByPoint(Ds.copy(e.center).sub(Ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Vn=new U,Ca=new U,mr=new U,ai=new U,Pa=new U,gr=new U,La=new U;class zh{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ca.copy(e).add(t).multiplyScalar(.5),mr.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(Ca);const r=e.distanceTo(t)*.5,a=-this.direction.dot(mr),o=ai.dot(this.direction),l=-ai.dot(mr),c=ai.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ca).addScaledVector(mr,d),f}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);const i=Vn.dot(this.direction),s=Vn.dot(Vn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,i,s,r){Pa.subVectors(t,e),gr.subVectors(i,e),La.crossVectors(Pa,gr);let a=this.direction.dot(La),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,e);const l=o*this.direction.dot(gr.crossVectors(ai,gr));if(l<0)return null;const c=o*this.direction.dot(Pa.cross(ai));if(c<0||l+c>a)return null;const h=-o*ai.dot(La);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,g,v,m){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,v,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/$i.setFromMatrixColumn(e,0).length(),r=1/$i.setFromMatrixColumn(e,1).length(),a=1/$i.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ef,e,Tf)}lookAt(e,t,i){const s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),oi.crossVectors(i,an),oi.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),oi.crossVectors(i,an)),oi.normalize(),vr.crossVectors(an,oi),s[0]=oi.x,s[4]=vr.x,s[8]=an.x,s[1]=oi.y,s[5]=vr.y,s[9]=an.y,s[2]=oi.z,s[6]=vr.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],y=i[7],_=i[11],w=i[15],A=s[0],P=s[4],C=s[8],x=s[12],S=s[1],T=s[5],I=s[9],N=s[13],O=s[2],H=s[6],X=s[10],J=s[14],D=s[3],te=s[7],j=s[11],W=s[15];return r[0]=a*A+o*S+l*O+c*D,r[4]=a*P+o*T+l*H+c*te,r[8]=a*C+o*I+l*X+c*j,r[12]=a*x+o*N+l*J+c*W,r[1]=h*A+u*S+d*O+f*D,r[5]=h*P+u*T+d*H+f*te,r[9]=h*C+u*I+d*X+f*j,r[13]=h*x+u*N+d*J+f*W,r[2]=g*A+v*S+m*O+p*D,r[6]=g*P+v*T+m*H+p*te,r[10]=g*C+v*I+m*X+p*j,r[14]=g*x+v*N+m*J+p*W,r[3]=M*A+y*S+_*O+w*D,r[7]=M*P+y*T+_*H+w*te,r[11]=M*C+y*I+_*X+w*j,r[15]=M*x+y*N+_*J+w*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+v*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,_=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,w=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,A=t*M+i*y+s*_+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return e[0]=M*P,e[1]=(v*d*r-u*m*r-v*s*f+i*m*f+u*s*p-i*d*p)*P,e[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*p+i*l*p)*P,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*P,e[4]=y*P,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*P,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*P,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*P,e[8]=_*P,e[9]=(g*u*r-h*v*r-g*i*f+t*v*f+h*i*p-t*u*p)*P,e[10]=(a*v*r-g*o*r+g*i*c-t*v*c-a*i*p+t*o*p)*P,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*f-t*o*f)*P,e[12]=w*P,e[13]=(h*v*s-g*u*s+g*i*d-t*v*d-h*i*m+t*u*m)*P,e[14]=(g*o*s-a*v*s-g*i*l+t*v*l+a*i*m-t*o*m)*P,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*P,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,M=l*c,y=l*h,_=l*u,w=i.x,A=i.y,P=i.z;return s[0]=(1-(v+p))*w,s[1]=(f+_)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(d+p))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+y)*P,s[9]=(m-M)*P,s[10]=(1-(d+v))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=$i.set(s[0],s[1],s[2]).length();const a=$i.set(s[4],s[5],s[6]).length(),o=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Mn.copy(this);const c=1/r,h=1/a,u=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Nn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Nn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ea)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Nn,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Nn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ea)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const $i=new U,Mn=new dt,Ef=new U(0,0,0),Tf=new U(1,1,1),oi=new U,vr=new U,an=new U,tc=new dt,nc=new ti;class nn{constructor(e=0,t=0,i=0,s=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nc.setFromEuler(this),this.setFromQuaternion(nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class Bh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wf=0;const ic=new U,Zi=new ti,Wn=new dt,_r=new U,Is=new U,Af=new U,Rf=new ti,sc=new U(1,0,0),rc=new U(0,1,0),ac=new U(0,0,1),oc={type:"added"},Cf={type:"removed"},Ki={type:"childadded",child:null},Da={type:"childremoved",child:null};class Ft extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new U,t=new nn,i=new ti,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new rt}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(sc,e)}rotateY(e){return this.rotateOnAxis(rc,e)}rotateZ(e){return this.rotateOnAxis(ac,e)}translateOnAxis(e,t){return ic.copy(e).applyQuaternion(this.quaternion),this.position.add(ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sc,e)}translateY(e){return this.translateOnAxis(rc,e)}translateZ(e){return this.translateOnAxis(ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_r.copy(e):_r.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Is,_r,this.up):Wn.lookAt(_r,Is,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Wn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oc),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cf),Da.child=e,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oc),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,Af),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ft.DEFAULT_UP=new U(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new U,Xn=new U,Ia=new U,qn=new U,Ji=new U,ji=new U,lc=new U,Ua=new U,Na=new U,Fa=new U,Oa=new Lt,za=new Lt,Ba=new Lt;class gn{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yn.subVectors(e,t),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){yn.subVectors(s,t),Xn.subVectors(i,t),Ia.subVectors(e,t);const a=yn.dot(yn),o=yn.dot(Xn),l=yn.dot(Ia),c=Xn.dot(Xn),h=Xn.dot(Ia),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Oa.setScalar(0),za.setScalar(0),Ba.setScalar(0),Oa.fromBufferAttribute(e,t),za.fromBufferAttribute(e,i),Ba.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oa,r.x),a.addScaledVector(za,r.y),a.addScaledVector(Ba,r.z),a}static isFrontFacing(e,t,i,s){return yn.subVectors(i,t),Xn.subVectors(e,t),yn.cross(Xn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),yn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return gn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ji.subVectors(s,i),ji.subVectors(r,i),Ua.subVectors(e,i);const l=Ji.dot(Ua),c=ji.dot(Ua);if(l<=0&&c<=0)return t.copy(i);Na.subVectors(e,s);const h=Ji.dot(Na),u=ji.dot(Na);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Ji,a);Fa.subVectors(e,r);const f=Ji.dot(Fa),g=ji.dot(Fa);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(ji,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return lc.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(lc,o);const p=1/(m+v+d);return a=v*p,o=d*p,t.copy(i).addScaledVector(Ji,a).addScaledVector(ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},xr={h:0,s:0,l:0};function ka(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Se{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=pf(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ka(a,r,e+1/3),this.g=ka(a,r,e),this.b=ka(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){const i=kh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return ht.workingToColorSpace(Wt.copy(this),e),Math.round(lt(Wt.r*255,0,255))*65536+Math.round(lt(Wt.g*255,0,255))*256+Math.round(lt(Wt.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Wt.copy(this),t);const i=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=tn){ht.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,i=Wt.g,s=Wt.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(xr);const i=Sa(li.h,xr.h,t),s=Sa(li.s,xr.s,t),r=Sa(li.l,xr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new Se;Se.NAMES=kh;let Pf=0;class ki extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=ds,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=ho,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(i.blending=this.blending),this.side!==pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==co&&(i.blendSrc=this.blendSrc),this.blendDst!==ho&&(i.blendDst=this.blendDst),this.blendEquation!==wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fn extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const It=new U,Mr=new le;let Lf=0;class Ot{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ko,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Dn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ko&&(e.usage=this.usage),e}}class Hh extends Ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Gh extends Ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class gt extends Ot{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Df=0;const dn=new dt,Ha=new Ft,Qi=new U,on=new Bi,Us=new Bi,Ht=new U;class kt extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fh(e)?Gh:Hh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,i){return dn.makeTranslation(e,t,i),this.applyMatrix4(dn),this}scale(e,t,i){return dn.makeScale(e,t,i),this.applyMatrix4(dn),this}lookAt(e){return Ha.lookAt(e),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(on.min,Us.min),on.expandByPoint(Ht),Ht.addVectors(on.max,Us.max),on.expandByPoint(Ht)):(on.expandByPoint(Us.min),on.expandByPoint(Us.max))}on.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ht.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(e,c),Ht.add(Qi)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new U,l[C]=new U;const c=new U,h=new U,u=new U,d=new le,f=new le,g=new le,v=new U,m=new U;function p(C,x,S){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(T),o[C].add(v),o[x].add(v),o[S].add(v),l[C].add(m),l[x].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,x=M.length;C<x;++C){const S=M[C],T=S.start,I=S.count;for(let N=T,O=T+I;N<O;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new U,_=new U,w=new U,A=new U;function P(C){w.fromBufferAttribute(s,C),A.copy(w);const x=o[C];y.copy(x),y.sub(w.multiplyScalar(w.dot(x))).normalize(),_.crossVectors(A,x);const T=_.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,T)}for(let C=0,x=M.length;C<x;++C){const S=M[C],T=S.start,I=S.count;for(let N=T,O=T+I;N<O;N+=3)P(e.getX(N+0)),P(e.getX(N+1)),P(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ot(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cc=new dt,xi=new zh,yr=new As,hc=new U,Sr=new U,br=new U,Er=new U,Ga=new U,Tr=new U,uc=new U,wr=new U;class Xe extends Ft{constructor(e=new kt,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ga.fromBufferAttribute(u,e),a?Tr.addScaledVector(Ga,h):Tr.addScaledVector(Ga.sub(t),h))}t.add(Tr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yr.copy(i.boundingSphere),yr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(yr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(yr,hc)===null||xi.origin.distanceToSquared(hc)>(e.far-e.near)**2))&&(cc.copy(r).invert(),xi.copy(e.ray).applyMatrix4(cc),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,w=y;_<w;_+=3){const A=o.getX(_),P=o.getX(_+1),C=o.getX(_+2);s=Ar(this,p,e,i,c,h,u,A,P,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=Ar(this,a,e,i,c,h,u,M,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,w=y;_<w;_+=3){const A=_,P=_+1,C=_+2;s=Ar(this,p,e,i,c,h,u,A,P,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,y=m+1,_=m+2;s=Ar(this,a,e,i,c,h,u,M,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function If(n,e,t,i,s,r,a,o){let l;if(e.side===Qt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===pi,o),l===null)return null;wr.copy(o),wr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(wr);return c<t.near||c>t.far?null:{distance:c,point:wr.clone(),object:n}}function Ar(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Sr),n.getVertexPosition(l,br),n.getVertexPosition(c,Er);const h=If(n,e,t,i,Sr,br,Er,uc);if(h){const u=new U;gn.getBarycoord(uc,Sr,br,Er,u),s&&(h.uv=gn.getInterpolatedAttribute(s,o,l,c,u,new le)),r&&(h.uv1=gn.getInterpolatedAttribute(r,o,l,c,u,new le)),a&&(h.normal=gn.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new U,materialIndex:0};gn.getNormal(Sr,br,Er,d.normal),h.face=d,h.barycoord=u}return h}class ii extends kt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function g(v,m,p,M,y,_,w,A,P,C,x){const S=_/P,T=w/C,I=_/2,N=w/2,O=A/2,H=P+1,X=C+1;let J=0,D=0;const te=new U;for(let j=0;j<X;j++){const W=j*T-N;for(let xe=0;xe<H;xe++){const Te=xe*S-I;te[v]=Te*M,te[m]=W*y,te[p]=O,c.push(te.x,te.y,te.z),te[v]=0,te[m]=0,te[p]=A>0?1:-1,h.push(te.x,te.y,te.z),u.push(xe/P),u.push(1-j/C),J+=1}}for(let j=0;j<C;j++)for(let W=0;W<P;W++){const xe=d+W+H*j,Te=d+W+H*(j+1),ze=d+(W+1)+H*(j+1),De=d+(W+1)+H*j;l.push(xe,Te,De),l.push(Te,ze,De),D+=6}o.addGroup(f,D,x),f+=D,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ys(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Kt(n){const e={};for(let t=0;t<n.length;t++){const i=ys(n[t]);for(const s in i)e[s]=i[s]}return e}function Uf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const tr={clone:ys,merge:Kt};var Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qt extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Uf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Wh extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new U,fc=new le,dc=new le;class mn extends Wh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Jo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,fc,dc),t.subVectors(dc,fc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ya*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const es=-90,ts=1;class Of extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(es,ts,e,t);s.layers=this.layers,this.add(s);const r=new mn(es,ts,e,t);r.layers=this.layers,this.add(r);const a=new mn(es,ts,e,t);a.layers=this.layers,this.add(a);const o=new mn(es,ts,e,t);o.layers=this.layers,this.add(o);const l=new mn(es,ts,e,t);l.layers=this.layers,this.add(l);const c=new mn(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Nn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Xh extends Yt{constructor(e=[],t=vs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zf extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Xh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:Jn});r.uniforms.tEquirect.value=t;const a=new Xe(s,r),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=In),new Of(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class ln extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bf={type:"move"};class Va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Tl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new Tl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qh extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class kf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ko,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Zt=new U;class na{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Dn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new na(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ua extends ki{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ns;const Ns=new U,is=new U,ss=new U,rs=new le,Fs=new le,Yh=new dt,Rr=new U,Os=new U,Cr=new U,pc=new le,Wa=new le,mc=new le;class wl extends Ft{constructor(e=new ua){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new kt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new kf(t,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new na(i,3,0,!1)),ns.setAttribute("uv",new na(i,2,3,!1))}this.geometry=ns,this.material=e,this.center=new le(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),Yh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Pr(Rr.set(-.5,-.5,0),ss,a,is,s,r),Pr(Os.set(.5,-.5,0),ss,a,is,s,r),Pr(Cr.set(.5,.5,0),ss,a,is,s,r),pc.set(0,0),Wa.set(1,0),mc.set(1,1);let o=e.ray.intersectTriangle(Rr,Os,Cr,!1,Ns);if(o===null&&(Pr(Os.set(-.5,.5,0),ss,a,is,s,r),Wa.set(0,1),o=e.ray.intersectTriangle(Rr,Cr,Os,!1,Ns),o===null))return;const l=e.ray.origin.distanceTo(Ns);l<e.near||l>e.far||t.push({distance:l,point:Ns.clone(),uv:gn.getInterpolation(Ns,Rr,Os,Cr,pc,Wa,mc,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Pr(n,e,t,i,s,r){rs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Fs.x=r*rs.x-s*rs.y,Fs.y=s*rs.x+r*rs.y):Fs.copy(rs),n.copy(e),n.x+=Fs.x,n.y+=Fs.y,n.applyMatrix4(Yh)}class Hf extends Yt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=cn,h=cn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gc extends Ot{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const as=new dt,vc=new dt,Lr=[],_c=new Bi,Gf=new dt,zs=new Xe,Bs=new As;class $h extends Xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Gf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,as),_c.copy(e.boundingBox).applyMatrix4(as),this.boundingBox.union(_c)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,as),Bs.copy(e.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(i),e.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),vc.multiplyMatrices(i,as),zs.matrixWorld=vc,zs.raycast(e,Lr);for(let a=0,o=Lr.length;a<o;a++){const l=Lr[a];l.instanceId=r,l.object=this,t.push(l)}Lr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hf(new Float32Array(s*this.count),s,this.count,Ml,Un));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xa=new U,Vf=new U,Wf=new rt;class Ei{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Xa.subVectors(i,t).cross(Vf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Xa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Wf.getNormalMatrix(e),s=this.coplanarPoint(Xa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new As,Xf=new le(.5,.5),Dr=new U;class Al{constructor(e=new Ei,t=new Ei,i=new Ei,s=new Ei,r=new Ei,a=new Ei){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Nn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],y=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,p-g,w-M).normalize(),s[1].setComponents(c+a,f+h,p+g,w+M).normalize(),s[2].setComponents(c+o,f+u,p+v,w+y).normalize(),s[3].setComponents(c-o,f-u,p-v,w-y).normalize(),i)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,p-m,w-_).normalize();else if(s[4].setComponents(c-l,f-d,p-m,w-_).normalize(),t===Nn)s[5].setComponents(c+l,f+d,p+m,w+_).normalize();else if(t===ea)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=Xf.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Dr.x=s.normal.x>0?e.max.x:e.min.x,Dr.y=s.normal.y>0?e.max.y:e.min.y,Dr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zh extends ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ia=new U,sa=new U,xc=new dt,ks=new zh,Ir=new As,qa=new U,Mc=new U;class qf extends Ft{constructor(e=new kt,t=new Zh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ia.fromBufferAttribute(t,s-1),sa.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ia.distanceTo(sa);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ir.copy(i.boundingSphere),Ir.applyMatrix4(s),Ir.radius+=r,e.ray.intersectsSphere(Ir)===!1)return;xc.copy(s).invert(),ks.copy(e.ray).applyMatrix4(xc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),M=h.getX(v+1),y=Ur(this,e,ks,l,p,M,v);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Ur(this,e,ks,l,v,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){const p=Ur(this,e,ks,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Ur(this,e,ks,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ur(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(ia.fromBufferAttribute(o,s),sa.fromBufferAttribute(o,r),t.distanceSqToSegment(ia,sa,qa,Mc)>i)return;qa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(qa);if(!(c<e.near||c>e.far))return{distance:c,point:Mc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const yc=new U,Sc=new U;class Yf extends qf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)yc.fromBufferAttribute(t,s),Sc.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+yc.distanceTo(Sc);e.setAttribute("lineDistance",new gt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $f extends Yt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kh extends Yt{constructor(e,t,i=Ui,s,r,a,o=cn,l=cn,c,h=js,u=1){if(h!==js&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new El(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Jh extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ss extends kt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new U,h=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Pt extends kt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=i/2;let p=0;M(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function M(){const _=new U,w=new U;let A=0;const P=(t-e)/i;for(let C=0;C<=r;C++){const x=[],S=C/r,T=S*(t-e)+e;for(let I=0;I<=s;I++){const N=I/s,O=N*l+o,H=Math.sin(O),X=Math.cos(O);w.x=T*H,w.y=-S*i+m,w.z=T*X,u.push(w.x,w.y,w.z),_.set(H,P,X).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-S),x.push(g++)}v.push(x)}for(let C=0;C<s;C++)for(let x=0;x<r;x++){const S=v[x][C],T=v[x+1][C],I=v[x+1][C+1],N=v[x][C+1];(e>0||x!==0)&&(h.push(S,T,N),A+=3),(t>0||x!==r-1)&&(h.push(T,I,N),A+=3)}c.addGroup(p,A,0),p+=A}function y(_){const w=g,A=new le,P=new U;let C=0;const x=_===!0?e:t,S=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const T=g;for(let I=0;I<=s;I++){const O=I/s*l+o,H=Math.cos(O),X=Math.sin(O);P.x=x*X,P.y=m*S,P.z=x*H,u.push(P.x,P.y,P.z),d.push(0,S,0),A.x=H*.5+.5,A.y=X*.5*S+.5,f.push(A.x,A.y),g++}for(let I=0;I<s;I++){const N=w+I,O=T+I;_===!0?h.push(O,O+1,N):h.push(O+1,O,N),C+=3}c.addGroup(p,C,_===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class On extends Pt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new On(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rl extends kt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new U,_=new U,w=new U;for(let A=0;A<t.length;A+=3)f(t[A+0],y),f(t[A+1],_),f(t[A+2],w),l(y,_,w,M)}function l(M,y,_,w){const A=w+1,P=[];for(let C=0;C<=A;C++){P[C]=[];const x=M.clone().lerp(_,C/A),S=y.clone().lerp(_,C/A),T=A-C;for(let I=0;I<=T;I++)I===0&&C===A?P[C][I]=x:P[C][I]=x.clone().lerp(S,I/T)}for(let C=0;C<A;C++)for(let x=0;x<2*(A-C)-1;x++){const S=Math.floor(x/2);x%2===0?(d(P[C][S+1]),d(P[C+1][S]),d(P[C][S])):(d(P[C][S+1]),d(P[C+1][S+1]),d(P[C+1][S]))}}function c(M){const y=new U;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const M=new U;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const _=m(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;a.push(_,1-w)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const y=a[M+0],_=a[M+2],w=a[M+4],A=Math.max(y,_,w),P=Math.min(y,_,w);A>.9&&P<.1&&(y<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){const _=M*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){const M=new U,y=new U,_=new U,w=new U,A=new le,P=new le,C=new le;for(let x=0,S=0;x<r.length;x+=9,S+=6){M.set(r[x+0],r[x+1],r[x+2]),y.set(r[x+3],r[x+4],r[x+5]),_.set(r[x+6],r[x+7],r[x+8]),A.set(a[S+0],a[S+1]),P.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),w.copy(M).add(y).add(_).divideScalar(3);const T=m(w);v(A,S+0,M,T),v(P,S+2,y,T),v(C,S+4,_,T)}}function v(M,y,_,w){w<0&&M.x===1&&(a[y]=M.x-1),_.x===0&&_.z===0&&(a[y]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rl(e.vertices,e.indices,e.radius,e.details)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,s=[],r=[],a=[],o=new U,l=new dt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Cl extends kn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Zf extends Cl{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Pl(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Nr=new U,Ya=new Pl,$a=new Pl,Za=new Pl;class jh extends kn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nr.subVectors(s[0],s[1]).add(s[0]),c=Nr);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Nr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ya.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),$a.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Za.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),$a.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Za.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ya.calc(l),$a.calc(l),Za.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bc(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Kf(n,e){const t=1-n;return t*t*e}function Jf(n,e){return 2*(1-n)*n*e}function jf(n,e){return n*n*e}function $s(n,e,t,i){return Kf(n,e)+Jf(n,t)+jf(n,i)}function Qf(n,e){const t=1-n;return t*t*t*e}function ed(n,e){const t=1-n;return 3*t*t*n*e}function td(n,e){return 3*(1-n)*n*n*e}function nd(n,e){return n*n*n*e}function Zs(n,e,t,i,s){return Qf(n,e)+ed(n,t)+td(n,i)+nd(n,s)}class Qh extends kn{constructor(e=new le,t=new le,i=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new le){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Zs(e,s.x,r.x,a.x,o.x),Zs(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class id extends kn{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Zs(e,s.x,r.x,a.x,o.x),Zs(e,s.y,r.y,a.y,o.y),Zs(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class eu extends kn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sd extends kn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tu extends kn{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set($s(e,s.x,r.x,a.x),$s(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rd extends kn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set($s(e,s.x,r.x,a.x),$s(e,s.y,r.y,a.y),$s(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nu extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(bc(o,l.x,c.x,h.x,u.x),bc(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new le().fromArray(s))}return this}}var jo=Object.freeze({__proto__:null,ArcCurve:Zf,CatmullRomCurve3:jh,CubicBezierCurve:Qh,CubicBezierCurve3:id,EllipseCurve:Cl,LineCurve:eu,LineCurve3:sd,QuadraticBezierCurve:tu,QuadraticBezierCurve3:rd,SplineCurve:nu});class ad extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jo[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new jo[s.type]().fromJSON(s))}return this}}class Ec extends ad{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new eu(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new tu(this.currentPoint.clone(),new le(e,t),new le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new Qh(this.currentPoint.clone(),new le(e,t),new le(i,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new nu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new Cl(e,t,i,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ll extends Ec{constructor(e){super(e),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Ec().fromJSON(s))}return this}}function od(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=iu(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=fd(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){const f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return nr(r,a,t,o,l,c,0),a}function iu(n,e,t,i,s){let r;if(s===bd(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Tc(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Tc(a/i|0,n[a],n[a+1],r);return r&&bs(r,r.next)&&(sr(r),r=r.next),r}function Ni(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(bs(t,t.next)||Rt(t.prev,t,t.next)===0)){if(sr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function nr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&vd(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?cd(n,i,s,r):ld(n)){e.push(l.i,n.i,c.i),sr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=hd(Ni(n),e),nr(n,e,t,i,s,r,2)):a===2&&ud(n,e,t,i,s,r):nr(Ni(n),e,t,i,s,r,1);break}}}function ld(n){const e=n.prev,t=n,i=n.next;if(Rt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c);let g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&qs(s,o,r,l,a,c,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cd(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Rt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),p=Qo(f,g,e,t,i),M=Qo(v,m,e,t,i);let y=n.prevZ,_=n.nextZ;for(;y&&y.z>=p&&_&&_.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&qs(o,h,l,u,c,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&qs(o,h,l,u,c,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&qs(o,h,l,u,c,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&qs(o,h,l,u,c,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function hd(n,e){let t=n;do{const i=t.prev,s=t.next.next;!bs(i,s)&&ru(i,t,t.next,s)&&ir(i,s)&&ir(s,i)&&(e.push(i.i,t.i,s.i),sr(t),sr(t.next),t=n=s),t=t.next}while(t!==n);return Ni(t)}function ud(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Md(a,o)){let l=au(a,o);a=Ni(a,a.next),l=Ni(l,l.next),nr(a,e,t,i,s,r,0),nr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function fd(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=iu(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(xd(c))}s.sort(dd);for(let r=0;r<s.length;r++)t=pd(s[r],t);return t}function dd(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function pd(n,e){const t=md(n,e);if(!t)return e;const i=au(t,n);return Ni(i,i.next),Ni(t,t.next)}function md(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(bs(n,t))return t;do{if(bs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&su(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);ir(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&gd(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function gd(n,e){return Rt(n.prev,n,e.prev)<0&&Rt(e.next,n,n.next)<0}function vd(n,e,t,i){let s=n;do s.z===0&&(s.z=Qo(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_d(s)}function _d(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Qo(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function xd(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function su(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function qs(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&su(n,e,t,i,s,r,a,o)}function Md(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!yd(n,e)&&(ir(n,e)&&ir(e,n)&&Sd(n,e)&&(Rt(n.prev,n,e.prev)||Rt(n,e.prev,e))||bs(n,e)&&Rt(n.prev,n,n.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function bs(n,e){return n.x===e.x&&n.y===e.y}function ru(n,e,t,i){const s=Or(Rt(n,e,t)),r=Or(Rt(n,e,i)),a=Or(Rt(t,i,n)),o=Or(Rt(t,i,e));return!!(s!==r&&a!==o||s===0&&Fr(n,t,e)||r===0&&Fr(n,i,e)||a===0&&Fr(t,n,i)||o===0&&Fr(t,e,i))}function Fr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Or(n){return n>0?1:n<0?-1:0}function yd(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ru(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ir(n,e){return Rt(n.prev,n,n.next)<0?Rt(n,e,n.next)>=0&&Rt(n,n.prev,e)>=0:Rt(n,e,n.prev)<0||Rt(n,n.next,e)<0}function Sd(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function au(n,e){const t=el(n.i,n.x,n.y),i=el(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Tc(n,e,t,i){const s=el(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function sr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function el(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bd(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Ed{static triangulate(e,t,i=2){return od(e,t,i)}}class us{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return us.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];wc(e),Ac(i,e);let a=e.length;t.forEach(wc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ac(i,t[l]);const o=Ed.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function wc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ac(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class fa extends kt{constructor(e=new Ll([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Td;let y,_=!1,w,A,P,C;p&&(y=p.getSpacedPoints(h),_=!0,d=!1,w=p.computeFrenetFrames(h,!1),A=new U,P=new U,C=new U),d||(m=0,f=0,g=0,v=0);const x=o.extractPoints(c);let S=x.shape;const T=x.holes;if(!us.isClockWise(S)){S=S.reverse();for(let se=0,ie=T.length;se<ie;se++){const Q=T[se];us.isClockWise(Q)&&(T[se]=Q.reverse())}}function N(se){const Q=10000000000000001e-36;let ee=se[0];for(let de=1;de<=se.length;de++){const oe=de%se.length,pe=se[oe],Qe=pe.x-ee.x,Ke=pe.y-ee.y,R=Qe*Qe+Ke*Ke,b=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(ee.x),Math.abs(ee.y)),V=Q*b*b;if(R<=V){se.splice(oe,1),de--;continue}ee=pe}}N(S),T.forEach(N);const O=T.length,H=S;for(let se=0;se<O;se++){const ie=T[se];S=S.concat(ie)}function X(se,ie,Q){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(ie,Q)}const J=S.length;function D(se,ie,Q){let ee,de,oe;const pe=se.x-ie.x,Qe=se.y-ie.y,Ke=Q.x-se.x,R=Q.y-se.y,b=pe*pe+Qe*Qe,V=pe*R-Qe*Ke;if(Math.abs(V)>Number.EPSILON){const Z=Math.sqrt(b),ae=Math.sqrt(Ke*Ke+R*R),K=ie.x-Qe/Z,Fe=ie.y+pe/Z,me=Q.x-R/ae,Ie=Q.y+Ke/ae,Ue=((me-K)*R-(Ie-Fe)*Ke)/(pe*R-Qe*Ke);ee=K+pe*Ue-se.x,de=Fe+Qe*Ue-se.y;const ce=ee*ee+de*de;if(ce<=2)return new le(ee,de);oe=Math.sqrt(ce/2)}else{let Z=!1;pe>Number.EPSILON?Ke>Number.EPSILON&&(Z=!0):pe<-Number.EPSILON?Ke<-Number.EPSILON&&(Z=!0):Math.sign(Qe)===Math.sign(R)&&(Z=!0),Z?(ee=-Qe,de=pe,oe=Math.sqrt(b)):(ee=pe,de=Qe,oe=Math.sqrt(b/2))}return new le(ee/oe,de/oe)}const te=[];for(let se=0,ie=H.length,Q=ie-1,ee=se+1;se<ie;se++,Q++,ee++)Q===ie&&(Q=0),ee===ie&&(ee=0),te[se]=D(H[se],H[Q],H[ee]);const j=[];let W,xe=te.concat();for(let se=0,ie=O;se<ie;se++){const Q=T[se];W=[];for(let ee=0,de=Q.length,oe=de-1,pe=ee+1;ee<de;ee++,oe++,pe++)oe===de&&(oe=0),pe===de&&(pe=0),W[ee]=D(Q[ee],Q[oe],Q[pe]);j.push(W),xe=xe.concat(W)}let Te;if(m===0)Te=us.triangulateShape(H,T);else{const se=[],ie=[];for(let Q=0;Q<m;Q++){const ee=Q/m,de=f*Math.cos(ee*Math.PI/2),oe=g*Math.sin(ee*Math.PI/2)+v;for(let pe=0,Qe=H.length;pe<Qe;pe++){const Ke=X(H[pe],te[pe],oe);be(Ke.x,Ke.y,-de),ee===0&&se.push(Ke)}for(let pe=0,Qe=O;pe<Qe;pe++){const Ke=T[pe];W=j[pe];const R=[];for(let b=0,V=Ke.length;b<V;b++){const Z=X(Ke[b],W[b],oe);be(Z.x,Z.y,-de),ee===0&&R.push(Z)}ee===0&&ie.push(R)}}Te=us.triangulateShape(se,ie)}const ze=Te.length,De=g+v;for(let se=0;se<J;se++){const ie=d?X(S[se],xe[se],De):S[se];_?(P.copy(w.normals[0]).multiplyScalar(ie.x),A.copy(w.binormals[0]).multiplyScalar(ie.y),C.copy(y[0]).add(P).add(A),be(C.x,C.y,C.z)):be(ie.x,ie.y,0)}for(let se=1;se<=h;se++)for(let ie=0;ie<J;ie++){const Q=d?X(S[ie],xe[ie],De):S[ie];_?(P.copy(w.normals[se]).multiplyScalar(Q.x),A.copy(w.binormals[se]).multiplyScalar(Q.y),C.copy(y[se]).add(P).add(A),be(C.x,C.y,C.z)):be(Q.x,Q.y,u/h*se)}for(let se=m-1;se>=0;se--){const ie=se/m,Q=f*Math.cos(ie*Math.PI/2),ee=g*Math.sin(ie*Math.PI/2)+v;for(let de=0,oe=H.length;de<oe;de++){const pe=X(H[de],te[de],ee);be(pe.x,pe.y,u+Q)}for(let de=0,oe=T.length;de<oe;de++){const pe=T[de];W=j[de];for(let Qe=0,Ke=pe.length;Qe<Ke;Qe++){const R=X(pe[Qe],W[Qe],ee);_?be(R.x,R.y+y[h-1].y,y[h-1].x+Q):be(R.x,R.y,u+Q)}}}$(),ne();function $(){const se=s.length/3;if(d){let ie=0,Q=J*ie;for(let ee=0;ee<ze;ee++){const de=Te[ee];Me(de[2]+Q,de[1]+Q,de[0]+Q)}ie=h+m*2,Q=J*ie;for(let ee=0;ee<ze;ee++){const de=Te[ee];Me(de[0]+Q,de[1]+Q,de[2]+Q)}}else{for(let ie=0;ie<ze;ie++){const Q=Te[ie];Me(Q[2],Q[1],Q[0])}for(let ie=0;ie<ze;ie++){const Q=Te[ie];Me(Q[0]+J*h,Q[1]+J*h,Q[2]+J*h)}}i.addGroup(se,s.length/3-se,0)}function ne(){const se=s.length/3;let ie=0;ve(H,ie),ie+=H.length;for(let Q=0,ee=T.length;Q<ee;Q++){const de=T[Q];ve(de,ie),ie+=de.length}i.addGroup(se,s.length/3-se,1)}function ve(se,ie){let Q=se.length;for(;--Q>=0;){const ee=Q;let de=Q-1;de<0&&(de=se.length-1);for(let oe=0,pe=h+m*2;oe<pe;oe++){const Qe=J*oe,Ke=J*(oe+1),R=ie+ee+Qe,b=ie+de+Qe,V=ie+de+Ke,Z=ie+ee+Ke;We(R,b,V,Z)}}}function be(se,ie,Q){l.push(se),l.push(ie),l.push(Q)}function Me(se,ie,Q){it(se),it(ie),it(Q);const ee=s.length/3,de=M.generateTopUV(i,s,ee-3,ee-2,ee-1);L(de[0]),L(de[1]),L(de[2])}function We(se,ie,Q,ee){it(se),it(ie),it(ee),it(ie),it(Q),it(ee);const de=s.length/3,oe=M.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);L(oe[0]),L(oe[1]),L(oe[3]),L(oe[1]),L(oe[2]),L(oe[3])}function it(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function L(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return wd(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jo[s.type]().fromJSON(s)),new fa(i,e.options)}}const Td={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(d,1-g),new le(v,1-p)]:[new le(o,1-l),new le(h,1-u),new le(f,1-g),new le(m,1-p)]}};function wd(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ai extends Rl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ai(e.radius,e.detail)}}class Gt extends kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*d-a;for(let y=0;y<c;y++){const _=y*u-r;g.push(_,-M,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const y=M+c*p,_=M+c*(p+1),w=M+1+c*(p+1),A=M+1+c*p;f.push(y,_,A),f.push(_,w,A)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Es extends kt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new U,d=new U,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const M=[],y=p/i;let _=0;p===0&&a===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const A=w/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+_,1-y),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){const y=h[p][M+1],_=h[p][M],w=h[p+1][M],A=h[p+1][M+1];(p!==0||a>0)&&f.push(y,_,A),(p!==i-1||l<Math.PI)&&f.push(_,w,A)}this.setIndex(f),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fi extends kt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ad extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mt extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hs extends Mt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Rd extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cd extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ou extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Pd extends ou{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ka=new dt,Rc=new U,Cc=new U;class Ld{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Al,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Rc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rc),Cc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cc),t.updateMatrixWorld(),Ka.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ka)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Dl extends Wh{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Dd extends Ld{constructor(){super(new Dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pc extends ou{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Dd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Id extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Ud{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Lc(n,e,t,i){const s=Nd(i);switch(t){case Lh:return n*e;case Ml:return n*e/s.components*s.byteLength;case yl:return n*e/s.components*s.byteLength;case Ih:return n*e*2/s.components*s.byteLength;case Sl:return n*e*2/s.components*s.byteLength;case Dh:return n*e*3/s.components*s.byteLength;case wn:return n*e*4/s.components*s.byteLength;case bl:return n*e*4/s.components*s.byteLength;case Yr:case $r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bo:case To:return Math.max(n,16)*Math.max(e,8)/4;case So:case Eo:return Math.max(n,8)*Math.max(e,8)/2;case wo:case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Do:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Io:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case No:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ko:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Go:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vo:case Wo:case Xo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qo:case Yo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $o:case Zo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nd(n){switch(n){case Bn:case Ah:return{byteLength:1,components:1};case Ks:case Rh:case jn:return{byteLength:2,components:1};case _l:case xl:return{byteLength:2,components:4};case Ui:case vl:case Un:return{byteLength:4,components:1};case Ch:case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ml);function lu(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Fd(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zd=`#ifdef USE_ALPHAHASH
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
#endif`,Bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vd=`#ifdef USE_AOMAP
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
#endif`,Wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xd=`#ifdef USE_BATCHING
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
#endif`,qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Jd=`#ifdef USE_BUMPMAP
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ap=`#define PI 3.141592653589793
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
} // validated`,op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lp=`vec3 transformedNormal = objectNormal;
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
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rp=`uniform bool receiveShadow;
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
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,Np=`struct PhysicalMaterial {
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
}`,Fp=`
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,a0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y0=`float getShadowMask() {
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
}`,S0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,w0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
}`,W0=`#define DISTANCE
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
}`,X0=`#define DISTANCE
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
}`,j0=`#define LAMBERT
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
}`,Q0=`#define LAMBERT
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
}`,em=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,nm=`#define NORMAL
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
}`,im=`#define NORMAL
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
}`,sm=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,am=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,lm=`#define TOON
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
}`,cm=`#define TOON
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
}`,hm=`uniform float size;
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
}`,um=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,mm=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Od,alphahash_pars_fragment:zd,alphamap_fragment:Bd,alphamap_pars_fragment:kd,alphatest_fragment:Hd,alphatest_pars_fragment:Gd,aomap_fragment:Vd,aomap_pars_fragment:Wd,batching_pars_vertex:Xd,batching_vertex:qd,begin_vertex:Yd,beginnormal_vertex:$d,bsdfs:Zd,iridescence_fragment:Kd,bumpmap_pars_fragment:Jd,clipping_planes_fragment:jd,clipping_planes_pars_fragment:Qd,clipping_planes_pars_vertex:ep,clipping_planes_vertex:tp,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:sp,color_vertex:rp,common:ap,cube_uv_reflection_fragment:op,defaultnormal_vertex:lp,displacementmap_pars_vertex:cp,displacementmap_vertex:hp,emissivemap_fragment:up,emissivemap_pars_fragment:fp,colorspace_fragment:dp,colorspace_pars_fragment:pp,envmap_fragment:mp,envmap_common_pars_fragment:gp,envmap_pars_fragment:vp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Cp,envmap_vertex:xp,fog_vertex:Mp,fog_pars_vertex:yp,fog_fragment:Sp,fog_pars_fragment:bp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Tp,lights_lambert_fragment:wp,lights_lambert_pars_fragment:Ap,lights_pars_begin:Rp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Lp,lights_phong_fragment:Dp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Up,lights_physical_pars_fragment:Np,lights_fragment_begin:Fp,lights_fragment_maps:Op,lights_fragment_end:zp,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:kp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Gp,map_fragment:Vp,map_pars_fragment:Wp,map_particle_fragment:Xp,map_particle_pars_fragment:qp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:$p,morphinstance_vertex:Zp,morphcolor_vertex:Kp,morphnormal_vertex:Jp,morphtarget_pars_vertex:jp,morphtarget_vertex:Qp,normal_fragment_begin:e0,normal_fragment_maps:t0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:s0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:a0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:h0,packing:u0,premultiplied_alpha_fragment:f0,project_vertex:d0,dithering_fragment:p0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:x0,shadowmap_vertex:M0,shadowmask_pars_fragment:y0,skinbase_vertex:S0,skinning_pars_vertex:b0,skinning_vertex:E0,skinnormal_vertex:T0,specularmap_fragment:w0,specularmap_pars_fragment:A0,tonemapping_fragment:R0,tonemapping_pars_fragment:C0,transmission_fragment:P0,transmission_pars_fragment:L0,uv_pars_fragment:D0,uv_pars_vertex:I0,uv_vertex:U0,worldpos_vertex:N0,background_vert:F0,background_frag:O0,backgroundCube_vert:z0,backgroundCube_frag:B0,cube_vert:k0,cube_frag:H0,depth_vert:G0,depth_frag:V0,distanceRGBA_vert:W0,distanceRGBA_frag:X0,equirect_vert:q0,equirect_frag:Y0,linedashed_vert:$0,linedashed_frag:Z0,meshbasic_vert:K0,meshbasic_frag:J0,meshlambert_vert:j0,meshlambert_frag:Q0,meshmatcap_vert:em,meshmatcap_frag:tm,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:sm,meshphong_frag:rm,meshphysical_vert:am,meshphysical_frag:om,meshtoon_vert:lm,meshtoon_frag:cm,points_vert:hm,points_frag:um,shadow_vert:fm,shadow_frag:dm,sprite_vert:pm,sprite_frag:mm},ye={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Pn={basic:{uniforms:Kt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Kt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Se(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Kt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Kt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Kt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Se(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Kt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Kt([ye.points,ye.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Kt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Kt([ye.common,ye.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Kt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Kt([ye.sprite,ye.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Kt([ye.common,ye.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Kt([ye.lights,ye.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Pn.physical={uniforms:Kt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const zr={r:0,b:0,g:0},yi=new nn,gm=new dt;function vm(n,e,t,i,s,r,a){const o=new Se(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1;const w=g(y);w===null?p(o,l):w&&w.isColor&&(p(w,1),_=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,_){const w=g(_);w&&(w.isCubeTexture||w.mapping===ha)?(h===void 0&&(h=new Xe(new ii(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:ys(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(_.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(yi)),h.material.toneMapped=ht.getTransfer(w.colorSpace)!==mt,(u!==w||d!==w.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Xe(new Gt(2,2),new qt({name:"BackgroundMaterial",uniforms:ys(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ht.getTransfer(w.colorSpace)!==mt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(zr,Vh(n)),i.buffers.color.setClear(zr.r,zr.g,zr.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:m,dispose:M}}function _m(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(S,T,I,N,O){let H=!1;const X=u(N,I,T);r!==X&&(r=X,c(r.object)),H=f(S,N,I,O),H&&g(S,N,I,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(S,T,I,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,T,I){const N=I.wireframe===!0;let O=i[S.id];O===void 0&&(O={},i[S.id]=O);let H=O[T.id];H===void 0&&(H={},O[T.id]=H);let X=H[N];return X===void 0&&(X=d(l()),H[N]=X),X}function d(S){const T=[],I=[],N=[];for(let O=0;O<t;O++)T[O]=0,I[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,T,I,N){const O=r.attributes,H=T.attributes;let X=0;const J=I.getAttributes();for(const D in J)if(J[D].location>=0){const j=O[D];let W=H[D];if(W===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),j===void 0||j.attribute!==W||W&&j.data!==W.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function g(S,T,I,N){const O={},H=T.attributes;let X=0;const J=I.getAttributes();for(const D in J)if(J[D].location>=0){let j=H[D];j===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));const W={};W.attribute=j,j&&j.data&&(W.data=j.data),O[D]=W,X++}r.attributes=O,r.attributesNum=X,r.index=N}function v(){const S=r.newAttributes;for(let T=0,I=S.length;T<I;T++)S[T]=0}function m(S){p(S,0)}function p(S,T){const I=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;I[S]=1,N[S]===0&&(n.enableVertexAttribArray(S),N[S]=1),O[S]!==T&&(n.vertexAttribDivisor(S,T),O[S]=T)}function M(){const S=r.newAttributes,T=r.enabledAttributes;for(let I=0,N=T.length;I<N;I++)T[I]!==S[I]&&(n.disableVertexAttribArray(I),T[I]=0)}function y(S,T,I,N,O,H,X){X===!0?n.vertexAttribIPointer(S,T,I,O,H):n.vertexAttribPointer(S,T,I,N,O,H)}function _(S,T,I,N){v();const O=N.attributes,H=I.getAttributes(),X=T.defaultAttributeValues;for(const J in H){const D=H[J];if(D.location>=0){let te=O[J];if(te===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(te=S.instanceColor)),te!==void 0){const j=te.normalized,W=te.itemSize,xe=e.get(te);if(xe===void 0)continue;const Te=xe.buffer,ze=xe.type,De=xe.bytesPerElement,$=ze===n.INT||ze===n.UNSIGNED_INT||te.gpuType===vl;if(te.isInterleavedBufferAttribute){const ne=te.data,ve=ne.stride,be=te.offset;if(ne.isInstancedInterleavedBuffer){for(let Me=0;Me<D.locationSize;Me++)p(D.location+Me,ne.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Me=0;Me<D.locationSize;Me++)m(D.location+Me);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Me=0;Me<D.locationSize;Me++)y(D.location+Me,W/D.locationSize,ze,j,ve*De,(be+W/D.locationSize*Me)*De,$)}else{if(te.isInstancedBufferAttribute){for(let ne=0;ne<D.locationSize;ne++)p(D.location+ne,te.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ne=0;ne<D.locationSize;ne++)m(D.location+ne);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let ne=0;ne<D.locationSize;ne++)y(D.location+ne,W/D.locationSize,ze,j,W*De,W/D.locationSize*ne*De,$)}}else if(X!==void 0){const j=X[J];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(D.location,j);break;case 3:n.vertexAttrib3fv(D.location,j);break;case 4:n.vertexAttrib4fv(D.location,j);break;default:n.vertexAttrib1fv(D.location,j)}}}}M()}function w(){C();for(const S in i){const T=i[S];for(const I in T){const N=T[I];for(const O in N)h(N[O].object),delete N[O];delete T[I]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const T=i[S.id];for(const I in T){const N=T[I];for(const O in N)h(N[O].object),delete N[O];delete T[I]}delete i[S.id]}function P(S){for(const T in i){const I=i[T];if(I[S.id]===void 0)continue;const N=I[S.id];for(const O in N)h(N[O].object),delete N[O];delete I[S.id]}}function C(){x(),a=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function xm(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Mm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==wn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const C=P===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Bn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Un&&!C)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:A}}function ym(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Ei,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:i,y=M*4;let _=p.clippingState||null;l.value=_,_=h(g,d,y,f);for(let w=0;w!==y;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==v;++y,_+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Sm(n){let e=new WeakMap;function t(a,o){return o===xo?a.mapping=vs:o===Mo&&(a.mapping=_s),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===xo||o===Mo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new zf(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const fs=4,Dc=[.125,.215,.35,.446,.526,.582],Ri=20,Ja=new Dl,Ic=new Se;let ja=null,Qa=0,eo=0,to=!1;const Ti=(1+Math.sqrt(5))/2,os=1/Ti,Uc=[new U(-Ti,os,0),new U(Ti,os,0),new U(-os,0,Ti),new U(os,0,Ti),new U(0,Ti,-os),new U(0,Ti,os),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],bm=new U;class tl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=bm}=r;ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ja,Qa,eo),this._renderer.xr.enabled=to,e.scissorTest=!1,Br(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:In,minFilter:In,generateMipmaps:!1,type:jn,format:wn,colorSpace:Ms,depthBuffer:!1},s=Nc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nc(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Em(r)),this._blurMaterial=Tm(r,e,t)}return s}_compileMaterial(e){const t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,Ja)}_sceneToCubeUV(e,t,i,s,r){const l=new mn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ic),u.toneMapping=di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new Fn({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),m=new Xe(new ii,v);let p=!1;const M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,p=!0):(v.color.copy(Ic),p=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const w=this._cubeSize;Br(s,_*w,y>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===vs||e.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Br(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ja)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Uc[(s-r-1)%Uc.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Xe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);const p=[];let M=0;for(let P=0;P<Ri;++P){const C=P/v,x=Math.exp(-C*C/2);p.push(x),P===0?M+=x:P<m&&(M+=2*x)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const _=this._sizeLods[s],w=3*_*(s>y-fs?s-y+fs:0),A=4*(this._cubeSize-_);Br(t,w,A,3*_,2*_),l.setRenderTarget(t),l.render(u,Ja)}}function Em(n){const e=[],t=[],i=[];let s=n;const r=n-fs+1+Dc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-fs?l=Dc[a-n+fs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){const P=A%3*2/3-1,C=A>2?0:-1,x=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];M.set(x,v*g*A),y.set(d,m*g*A);const S=[A,A,A,A,A,A];_.set(S,p*g*A)}const w=new kt;w.setAttribute("position",new Ot(M,v)),w.setAttribute("uv",new Ot(y,m)),w.setAttribute("faceIndex",new Ot(_,p)),e.push(w),s>fs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Nc(n,e,t){const i=new Rn(n,e,t);return i.texture.mapping=ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Br(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Tm(n,e,t){const i=new Float32Array(Ri),s=new U(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Fc(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Oc(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Il(){return`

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
	`}function wm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===xo||l===Mo,h=l===vs||l===_s;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new tl(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new tl(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Am(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&er("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Rm(n,e,t,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let y=0,_=M.length;y<_;y+=3){const w=M[y+0],A=M[y+1],P=M[y+2];d.push(w,A,A,P,P,w)}}else if(g!==void 0){const M=g.array;v=g.version;for(let y=0,_=M.length/3-1;y<_;y+=3){const w=y+0,A=y+1,P=y+2;d.push(w,A,A,P,P,w)}}else return;const m=new(Fh(d)?Gh:Hh)(d,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Cm(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Pm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Lm(n,e,t){const i=new WeakMap,s=new Lt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let S=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let w=o.attributes.position.count*_,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const P=new Float32Array(w*A*4*u),C=new Oh(P,w,A,u);C.type=Un,C.needsUpdate=!0;const x=_*4;for(let T=0;T<u;T++){const I=p[T],N=M[T],O=y[T],H=w*A*4*T;for(let X=0;X<I.count;X++){const J=X*x;g===!0&&(s.fromBufferAttribute(I,X),P[H+J+0]=s.x,P[H+J+1]=s.y,P[H+J+2]=s.z,P[H+J+3]=0),v===!0&&(s.fromBufferAttribute(N,X),P[H+J+4]=s.x,P[H+J+5]=s.y,P[H+J+6]=s.z,P[H+J+7]=0),m===!0&&(s.fromBufferAttribute(O,X),P[H+J+8]=s.x,P[H+J+9]=s.y,P[H+J+10]=s.z,P[H+J+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new le(w,A)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Dm(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const cu=new Yt,zc=new Kh(1,1),hu=new Oh,uu=new Sf,fu=new Xh,Bc=[],kc=[],Hc=new Float32Array(16),Gc=new Float32Array(9),Vc=new Float32Array(4);function Rs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Bc[s];if(r===void 0&&(r=new Float32Array(s),Bc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function da(n,e){let t=kc[e];t===void 0&&(t=new Int32Array(e),kc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Im(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Um(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function Nm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function Fm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function Om(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,i))return;Vc.set(i),n.uniformMatrix2fv(this.addr,!1,Vc),Bt(t,i)}}function zm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,i))return;Gc.set(i),n.uniformMatrix3fv(this.addr,!1,Gc),Bt(t,i)}}function Bm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,i))return;Hc.set(i),n.uniformMatrix4fv(this.addr,!1,Hc),Bt(t,i)}}function km(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function Gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function Vm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function Wm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function qm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function Ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function $m(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(zc.compareFunction=Nh,r=zc):r=cu,t.setTexture2D(e||r,s)}function Zm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||uu,s)}function Km(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||fu,s)}function Jm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hu,s)}function jm(n){switch(n){case 5126:return Im;case 35664:return Um;case 35665:return Nm;case 35666:return Fm;case 35674:return Om;case 35675:return zm;case 35676:return Bm;case 5124:case 35670:return km;case 35667:case 35671:return Hm;case 35668:case 35672:return Gm;case 35669:case 35673:return Vm;case 5125:return Wm;case 36294:return Xm;case 36295:return qm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Jm}}function Qm(n,e){n.uniform1fv(this.addr,e)}function eg(n,e){const t=Rs(e,this.size,2);n.uniform2fv(this.addr,t)}function tg(n,e){const t=Rs(e,this.size,3);n.uniform3fv(this.addr,t)}function ng(n,e){const t=Rs(e,this.size,4);n.uniform4fv(this.addr,t)}function ig(n,e){const t=Rs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sg(n,e){const t=Rs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rg(n,e){const t=Rs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ag(n,e){n.uniform1iv(this.addr,e)}function og(n,e){n.uniform2iv(this.addr,e)}function lg(n,e){n.uniform3iv(this.addr,e)}function cg(n,e){n.uniform4iv(this.addr,e)}function hg(n,e){n.uniform1uiv(this.addr,e)}function ug(n,e){n.uniform2uiv(this.addr,e)}function fg(n,e){n.uniform3uiv(this.addr,e)}function dg(n,e){n.uniform4uiv(this.addr,e)}function pg(n,e,t){const i=this.cache,s=e.length,r=da(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||cu,r[a])}function mg(n,e,t){const i=this.cache,s=e.length,r=da(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||uu,r[a])}function gg(n,e,t){const i=this.cache,s=e.length,r=da(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||fu,r[a])}function vg(n,e,t){const i=this.cache,s=e.length,r=da(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hu,r[a])}function _g(n){switch(n){case 5126:return Qm;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return ug;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return vg}}class xg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jm(t.type)}}class Mg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_g(t.type)}}class yg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const no=/(\w+)(\])?(\[|\.)?/g;function Wc(n,e){n.seq.push(e),n.map[e.id]=e}function Sg(n,e,t){const i=n.name,s=i.length;for(no.lastIndex=0;;){const r=no.exec(i),a=no.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wc(t,c===void 0?new xg(o,n,e):new Mg(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new yg(o),Wc(t,u)),t=u}}}class Jr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Sg(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Xc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const bg=37297;let Eg=0;function Tg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const qc=new rt;function wg(n){ht._getMatrix(qc,ht.workingColorSpace,n);const e=`mat3( ${qc.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case Qr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Tg(n.getShaderSource(e),o)}else return r}function Ag(n,e){const t=wg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rg(n,e){let t;switch(e){case Mh:t="Linear";break;case yh:t="Reinhard";break;case Sh:t="Cineon";break;case gl:t="ACESFilmic";break;case Eh:t="AgX";break;case Th:t="Neutral";break;case bh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const kr=new U;function Cg(){ht.getLuminanceCoefficients(kr);const n=kr.x.toFixed(4),e=kr.y.toFixed(4),t=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function Lg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Dg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ys(n){return n!==""}function $c(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(n){return n.replace(Ig,Ng)}const Ug=new Map;function Ng(n,e){let t=ot[e];if(t===void 0){const i=Ug.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nl(t)}const Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(n){return n.replace(Fg,Og)}function Og(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function zg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===_h?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function Bg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vs:case _s:e="ENVMAP_TYPE_CUBE";break;case ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kg(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===_s&&(e="ENVMAP_MODE_REFRACTION"),e}function Hg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xh:e="ENVMAP_BLENDING_MULTIPLY";break;case ef:e="ENVMAP_BLENDING_MIX";break;case tf:e="ENVMAP_BLENDING_ADD";break}return e}function Gg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Vg(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=zg(t),c=Bg(t),h=kg(t),u=Hg(t),d=Gg(t),f=Pg(t),g=Lg(r),v=s.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ys).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ys).join(`
`),p.length>0&&(p+=`
`)):(m=[Jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),p=[Jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?ot.tonemapping_pars_fragment:"",t.toneMapping!==di?Rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),a=nl(a),a=$c(a,t),a=Zc(a,t),o=nl(o),o=$c(o,t),o=Zc(o,t),a=Kc(a),o=Kc(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+a,_=M+p+o,w=Xc(s,s.VERTEX_SHADER,y),A=Xc(s,s.FRAGMENT_SHADER,_);s.attachShader(v,w),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(T){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(A)||"",H=I.trim(),X=N.trim(),J=O.trim();let D=!0,te=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,A);else{const j=Yc(s,w,"vertex"),W=Yc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+j+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(X===""||J==="")&&(te=!1);te&&(T.diagnostics={runnable:D,programLog:H,vertexShader:{log:X,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(w),s.deleteShader(A),C=new Jr(s,v),x=Dg(s,v)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let x;this.getAttributes=function(){return x===void 0&&P(this),x};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,bg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}let Wg=0;class Xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new qg(e),t.set(e,i)),i}}class qg{constructor(e){this.id=Wg++,this.code=e,this.usedTimes=0}}function Yg(n,e,t,i,s,r,a){const o=new Bh,l=new Xg,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,T,I,N){const O=I.fog,H=N.geometry,X=x.isMeshStandardMaterial?I.environment:null,J=(x.isMeshStandardMaterial?t:e).get(x.envMap||X),D=J&&J.mapping===ha?J.image.height:null,te=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const j=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,W=j!==void 0?j.length:0;let xe=0;H.morphAttributes.position!==void 0&&(xe=1),H.morphAttributes.normal!==void 0&&(xe=2),H.morphAttributes.color!==void 0&&(xe=3);let Te,ze,De,$;if(te){const pt=Pn[te];Te=pt.vertexShader,ze=pt.fragmentShader}else Te=x.vertexShader,ze=x.fragmentShader,l.update(x),De=l.getVertexShaderID(x),$=l.getFragmentShaderID(x);const ne=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),be=N.isInstancedMesh===!0,Me=N.isBatchedMesh===!0,We=!!x.map,it=!!x.matcap,L=!!J,se=!!x.aoMap,ie=!!x.lightMap,Q=!!x.bumpMap,ee=!!x.normalMap,de=!!x.displacementMap,oe=!!x.emissiveMap,pe=!!x.metalnessMap,Qe=!!x.roughnessMap,Ke=x.anisotropy>0,R=x.clearcoat>0,b=x.dispersion>0,V=x.iridescence>0,Z=x.sheen>0,ae=x.transmission>0,K=Ke&&!!x.anisotropyMap,Fe=R&&!!x.clearcoatMap,me=R&&!!x.clearcoatNormalMap,Ie=R&&!!x.clearcoatRoughnessMap,Ue=V&&!!x.iridescenceMap,ce=V&&!!x.iridescenceThicknessMap,Ae=Z&&!!x.sheenColorMap,Ze=Z&&!!x.sheenRoughnessMap,Oe=!!x.specularMap,Ee=!!x.specularColorMap,st=!!x.specularIntensityMap,F=ae&&!!x.transmissionMap,fe=ae&&!!x.thicknessMap,_e=!!x.gradientMap,Pe=!!x.alphaMap,he=x.alphaTest>0,re=!!x.alphaHash,Ne=!!x.extensions;let tt=di;x.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(tt=n.toneMapping);const St={shaderID:te,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:ze,defines:x.defines,customVertexShaderID:De,customFragmentShaderID:$,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Me,batchingColor:Me&&N._colorsTexture!==null,instancing:be,instancingColor:be&&N.instanceColor!==null,instancingMorph:be&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ms,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:it,envMap:L,envMapMode:L&&J.mapping,envMapCubeUVHeight:D,aoMap:se,lightMap:ie,bumpMap:Q,normalMap:ee,displacementMap:d&&de,emissiveMap:oe,normalMapObjectSpace:ee&&x.normalMapType===af,normalMapTangentSpace:ee&&x.normalMapType===Uh,metalnessMap:pe,roughnessMap:Qe,anisotropy:Ke,anisotropyMap:K,clearcoat:R,clearcoatMap:Fe,clearcoatNormalMap:me,clearcoatRoughnessMap:Ie,dispersion:b,iridescence:V,iridescenceMap:Ue,iridescenceThicknessMap:ce,sheen:Z,sheenColorMap:Ae,sheenRoughnessMap:Ze,specularMap:Oe,specularColorMap:Ee,specularIntensityMap:st,transmission:ae,transmissionMap:F,thicknessMap:fe,gradientMap:_e,opaque:x.transparent===!1&&x.blending===ds&&x.alphaToCoverage===!1,alphaMap:Pe,alphaTest:he,alphaHash:re,combine:x.combine,mapUv:We&&v(x.map.channel),aoMapUv:se&&v(x.aoMap.channel),lightMapUv:ie&&v(x.lightMap.channel),bumpMapUv:Q&&v(x.bumpMap.channel),normalMapUv:ee&&v(x.normalMap.channel),displacementMapUv:de&&v(x.displacementMap.channel),emissiveMapUv:oe&&v(x.emissiveMap.channel),metalnessMapUv:pe&&v(x.metalnessMap.channel),roughnessMapUv:Qe&&v(x.roughnessMap.channel),anisotropyMapUv:K&&v(x.anisotropyMap.channel),clearcoatMapUv:Fe&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:me&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&v(x.sheenRoughnessMap.channel),specularMapUv:Oe&&v(x.specularMap.channel),specularColorMapUv:Ee&&v(x.specularColorMap.channel),specularIntensityMapUv:st&&v(x.specularIntensityMap.channel),transmissionMapUv:F&&v(x.transmissionMap.channel),thicknessMapUv:fe&&v(x.thicknessMap.channel),alphaMapUv:Pe&&v(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ee||Ke),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(We||Pe),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===mt,decodeVideoTextureEmissive:oe&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===jt,flipSided:x.side===Qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ne&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&x.extensions.multiDraw===!0||Me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return St.vertexUv1s=c.has(1),St.vertexUv2s=c.has(2),St.vertexUv3s=c.has(3),c.clear(),St}function p(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const T in x.defines)S.push(T),S.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(M(S,x),y(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function M(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function y(x,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),x.push(o.mask)}function _(x){const S=g[x.type];let T;if(S){const I=Pn[S];T=tr.clone(I.uniforms)}else T=x.uniforms;return T}function w(x,S){let T;for(let I=0,N=h.length;I<N;I++){const O=h[I];if(O.cacheKey===S){T=O,++T.usedTimes;break}}return T===void 0&&(T=new Vg(n,S,x,r),h.push(T)),T}function A(x){if(--x.usedTimes===0){const S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),x.destroy()}}function P(x){l.remove(x)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:C}}function $g(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Zg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function jc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Zg),i.length>1&&i.sort(d||jc),s.length>1&&s.sort(d||jc)}function h(){for(let u=e,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Kg(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Qc,n.set(i,[a])):s>=r.length?(a=new Qc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Jg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Se};break;case"SpotLight":t={position:new U,direction:new U,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function jg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Qg=0;function ev(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tv(n){const e=new Jg,t=jg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new dt,a=new dt;function o(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,y=0,_=0,w=0,A=0,P=0;c.sort(ev);for(let x=0,S=c.length;x<S;x++){const T=c[x],I=T.color,N=T.intensity,O=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=I.r*N,u+=I.g*N,d+=I.b*N;else if(T.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(T.sh.coefficients[X],N);P++}else if(T.isDirectionalLight){const X=e.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const J=T.shadow,D=t.get(T);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,i.directionalShadow[f]=D,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=T.shadow.matrix,M++}i.directional[f]=X,f++}else if(T.isSpotLight){const X=e.get(T);X.position.setFromMatrixPosition(T.matrixWorld),X.color.copy(I).multiplyScalar(N),X.distance=O,X.coneCos=Math.cos(T.angle),X.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),X.decay=T.decay,i.spot[v]=X;const J=T.shadow;if(T.map&&(i.spotLightMap[w]=T.map,w++,J.updateMatrices(T),T.castShadow&&A++),i.spotLightMatrix[v]=J.matrix,T.castShadow){const D=t.get(T);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,i.spotShadow[v]=D,i.spotShadowMap[v]=H,_++}v++}else if(T.isRectAreaLight){const X=e.get(T);X.color.copy(I).multiplyScalar(N),X.halfWidth.set(T.width*.5,0,0),X.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=X,m++}else if(T.isPointLight){const X=e.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),X.distance=T.distance,X.decay=T.decay,T.castShadow){const J=T.shadow,D=t.get(T);D.shadowIntensity=J.intensity,D.shadowBias=J.bias,D.shadowNormalBias=J.normalBias,D.shadowRadius=J.radius,D.shadowMapSize=J.mapSize,D.shadowCameraNear=J.camera.near,D.shadowCameraFar=J.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=T.shadow.matrix,y++}i.point[g]=X,g++}else if(T.isHemisphereLight){const X=e.get(T);X.skyColor.copy(T.color).multiplyScalar(N),X.groundColor.copy(T.groundColor).multiplyScalar(N),i.hemi[p]=X,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==w||C.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=w,C.numLightProbes=P,i.version=Qg++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function eh(n){const e=new tv(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function nv(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new eh(n),e.set(s,[o])):r>=a.length?(o=new eh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sv=`uniform sampler2D shadow_pass;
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
}`;function rv(n,e,t){let i=new Al;const s=new le,r=new le,a=new Lt,o=new Rd({depthPacking:rf}),l=new Cd,c={},h=t.maxTextureSize,u={[pi]:Qt,[Qt]:pi,[jt]:jt},d=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new kt;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Xe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vh;let p=this.type;this.render=function(A,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const x=n.getRenderTarget(),S=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Jn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=p!==Yn&&this.type===Yn,O=p===Yn&&this.type!==Yn;for(let H=0,X=A.length;H<X;H++){const J=A[H],D=J.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const te=D.getFrameExtents();if(s.multiply(te),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,D.mapSize.y=r.y)),D.map===null||N===!0||O===!0){const W=this.type!==Yn?{minFilter:cn,magFilter:cn}:{};D.map!==null&&D.map.dispose(),D.map=new Rn(s.x,s.y,W),D.map.texture.name=J.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();const j=D.getViewportCount();for(let W=0;W<j;W++){const xe=D.getViewport(W);a.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),I.viewport(a),D.updateMatrices(J,W),i=D.getFrustum(),_(P,C,D.camera,J,this.type)}D.isPointLightShadow!==!0&&this.type===Yn&&M(D,C),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,S,T)};function M(A,P){const C=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Rn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,C,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,C,f,v,null)}function y(A,P,C,x){let S=null;const T=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)S=T;else if(S=C.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const I=S.uuid,N=P.uuid;let O=c[I];O===void 0&&(O={},c[I]=O);let H=O[N];H===void 0&&(H=S.clone(),O[N]=H,P.addEventListener("dispose",w)),S=H}if(S.visible=P.visible,S.wireframe=P.wireframe,x===Yn?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=n.properties.get(S);I.light=C}return S}function _(A,P,C,x,S){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Yn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const N=e.update(A),O=A.material;if(Array.isArray(O)){const H=N.groups;for(let X=0,J=H.length;X<J;X++){const D=H[X],te=O[D.materialIndex];if(te&&te.visible){const j=y(A,te,x,S);A.onBeforeShadow(n,A,P,C,N,j,D),n.renderBufferDirect(C,null,N,j,A,D),A.onAfterShadow(n,A,P,C,N,j,D)}}}else if(O.visible){const H=y(A,O,x,S);A.onBeforeShadow(n,A,P,C,N,H,null),n.renderBufferDirect(C,null,N,H,A,null),A.onAfterShadow(n,A,P,C,N,H,null)}}const I=A.children;for(let N=0,O=I.length;N<O;N++)_(I[N],P,C,x,S)}function w(A){A.target.removeEventListener("dispose",w);for(const C in c){const x=c[C],S=A.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}const av={[uo]:fo,[po]:vo,[mo]:_o,[gs]:go,[fo]:uo,[vo]:po,[_o]:mo,[go]:gs};function ov(n,e){function t(){let F=!1;const fe=new Lt;let _e=null;const Pe=new Lt(0,0,0,0);return{setMask:function(he){_e!==he&&!F&&(n.colorMask(he,he,he,he),_e=he)},setLocked:function(he){F=he},setClear:function(he,re,Ne,tt,St){St===!0&&(he*=tt,re*=tt,Ne*=tt),fe.set(he,re,Ne,tt),Pe.equals(fe)===!1&&(n.clearColor(he,re,Ne,tt),Pe.copy(fe))},reset:function(){F=!1,_e=null,Pe.set(-1,0,0,0)}}}function i(){let F=!1,fe=!1,_e=null,Pe=null,he=null;return{setReversed:function(re){if(fe!==re){const Ne=e.get("EXT_clip_control");re?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),fe=re;const tt=he;he=null,this.setClear(tt)}},getReversed:function(){return fe},setTest:function(re){re?ne(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(re){_e!==re&&!F&&(n.depthMask(re),_e=re)},setFunc:function(re){if(fe&&(re=av[re]),Pe!==re){switch(re){case uo:n.depthFunc(n.NEVER);break;case fo:n.depthFunc(n.ALWAYS);break;case po:n.depthFunc(n.LESS);break;case gs:n.depthFunc(n.LEQUAL);break;case mo:n.depthFunc(n.EQUAL);break;case go:n.depthFunc(n.GEQUAL);break;case vo:n.depthFunc(n.GREATER);break;case _o:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=re}},setLocked:function(re){F=re},setClear:function(re){he!==re&&(fe&&(re=1-re),n.clearDepth(re),he=re)},reset:function(){F=!1,_e=null,Pe=null,he=null,fe=!1}}}function s(){let F=!1,fe=null,_e=null,Pe=null,he=null,re=null,Ne=null,tt=null,St=null;return{setTest:function(pt){F||(pt?ne(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(pt){fe!==pt&&!F&&(n.stencilMask(pt),fe=pt)},setFunc:function(pt,Hn,Cn){(_e!==pt||Pe!==Hn||he!==Cn)&&(n.stencilFunc(pt,Hn,Cn),_e=pt,Pe=Hn,he=Cn)},setOp:function(pt,Hn,Cn){(re!==pt||Ne!==Hn||tt!==Cn)&&(n.stencilOp(pt,Hn,Cn),re=pt,Ne=Hn,tt=Cn)},setLocked:function(pt){F=pt},setClear:function(pt){St!==pt&&(n.clearStencil(pt),St=pt)},reset:function(){F=!1,fe=null,_e=null,Pe=null,he=null,re=null,Ne=null,tt=null,St=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,y=null,_=null,w=null,A=null,P=new Se(0,0,0),C=0,x=!1,S=null,T=null,I=null,N=null,O=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,J=0;const D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(D)[1]),X=J>=1):D.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),X=J>=2);let te=null,j={};const W=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),Te=new Lt().fromArray(W),ze=new Lt().fromArray(xe);function De(F,fe,_e,Pe){const he=new Uint8Array(4),re=n.createTexture();n.bindTexture(F,re),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<_e;Ne++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(fe+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return re}const $={};$[n.TEXTURE_2D]=De(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=De(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=De(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=De(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(n.DEPTH_TEST),a.setFunc(gs),Q(!1),ee(ql),ne(n.CULL_FACE),se(Jn);function ne(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function ve(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function be(F,fe){return u[F]!==fe?(n.bindFramebuffer(F,fe),u[F]=fe,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=fe),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function Me(F,fe){let _e=f,Pe=!1;if(F){_e=d.get(fe),_e===void 0&&(_e=[],d.set(fe,_e));const he=F.textures;if(_e.length!==he.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Ne=he.length;re<Ne;re++)_e[re]=n.COLOR_ATTACHMENT0+re;_e.length=he.length,Pe=!0}}else _e[0]!==n.BACK&&(_e[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(_e)}function We(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const it={[wi]:n.FUNC_ADD,[Ou]:n.FUNC_SUBTRACT,[zu]:n.FUNC_REVERSE_SUBTRACT};it[Bu]=n.MIN,it[ku]=n.MAX;const L={[Hu]:n.ZERO,[Gu]:n.ONE,[Vu]:n.SRC_COLOR,[co]:n.SRC_ALPHA,[Zu]:n.SRC_ALPHA_SATURATE,[Yu]:n.DST_COLOR,[Xu]:n.DST_ALPHA,[Wu]:n.ONE_MINUS_SRC_COLOR,[ho]:n.ONE_MINUS_SRC_ALPHA,[$u]:n.ONE_MINUS_DST_COLOR,[qu]:n.ONE_MINUS_DST_ALPHA,[Ku]:n.CONSTANT_COLOR,[Ju]:n.ONE_MINUS_CONSTANT_COLOR,[ju]:n.CONSTANT_ALPHA,[Qu]:n.ONE_MINUS_CONSTANT_ALPHA};function se(F,fe,_e,Pe,he,re,Ne,tt,St,pt){if(F===Jn){v===!0&&(ve(n.BLEND),v=!1);return}if(v===!1&&(ne(n.BLEND),v=!0),F!==Fu){if(F!==m||pt!==x){if((p!==wi||_!==wi)&&(n.blendEquation(n.FUNC_ADD),p=wi,_=wi),pt)switch(F){case ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Di:n.blendFunc(n.ONE,n.ONE);break;case Yl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $l:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Di:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,y=null,w=null,A=null,P.set(0,0,0),C=0,m=F,x=pt}return}he=he||fe,re=re||_e,Ne=Ne||Pe,(fe!==p||he!==_)&&(n.blendEquationSeparate(it[fe],it[he]),p=fe,_=he),(_e!==M||Pe!==y||re!==w||Ne!==A)&&(n.blendFuncSeparate(L[_e],L[Pe],L[re],L[Ne]),M=_e,y=Pe,w=re,A=Ne),(tt.equals(P)===!1||St!==C)&&(n.blendColor(tt.r,tt.g,tt.b,St),P.copy(tt),C=St),m=F,x=!1}function ie(F,fe){F.side===jt?ve(n.CULL_FACE):ne(n.CULL_FACE);let _e=F.side===Qt;fe&&(_e=!_e),Q(_e),F.blending===ds&&F.transparent===!1?se(Jn):se(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const Pe=F.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),oe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(F){S!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),S=F)}function ee(F){F!==Uu?(ne(n.CULL_FACE),F!==T&&(F===ql?n.cullFace(n.BACK):F===Nu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),T=F}function de(F){F!==I&&(X&&n.lineWidth(F),I=F)}function oe(F,fe,_e){F?(ne(n.POLYGON_OFFSET_FILL),(N!==fe||O!==_e)&&(n.polygonOffset(fe,_e),N=fe,O=_e)):ve(n.POLYGON_OFFSET_FILL)}function pe(F){F?ne(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function Qe(F){F===void 0&&(F=n.TEXTURE0+H-1),te!==F&&(n.activeTexture(F),te=F)}function Ke(F,fe,_e){_e===void 0&&(te===null?_e=n.TEXTURE0+H-1:_e=te);let Pe=j[_e];Pe===void 0&&(Pe={type:void 0,texture:void 0},j[_e]=Pe),(Pe.type!==F||Pe.texture!==fe)&&(te!==_e&&(n.activeTexture(_e),te=_e),n.bindTexture(F,fe||$[F]),Pe.type=F,Pe.texture=fe)}function R(){const F=j[te];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function me(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(F){Te.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Te.copy(F))}function Ze(F){ze.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ze.copy(F))}function Oe(F,fe){let _e=c.get(fe);_e===void 0&&(_e=new WeakMap,c.set(fe,_e));let Pe=_e.get(F);Pe===void 0&&(Pe=n.getUniformBlockIndex(fe,F.name),_e.set(F,Pe))}function Ee(F,fe){const Pe=c.get(fe).get(F);l.get(fe)!==Pe&&(n.uniformBlockBinding(fe,Pe,F.__bindingPointIndex),l.set(fe,Pe))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},te=null,j={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,y=null,_=null,w=null,A=null,P=new Se(0,0,0),C=0,x=!1,S=null,T=null,I=null,N=null,O=null,Te.set(0,0,n.canvas.width,n.canvas.height),ze.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:ve,bindFramebuffer:be,drawBuffers:Me,useProgram:We,setBlending:se,setMaterial:ie,setFlipSided:Q,setCullFace:ee,setLineWidth:de,setPolygonOffset:oe,setScissorTest:pe,activeTexture:Qe,bindTexture:Ke,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Ue,texImage3D:ce,updateUBOMapping:Oe,uniformBlockBinding:Ee,texStorage2D:me,texStorage3D:Ie,texSubImage2D:Z,texSubImage3D:ae,compressedTexSubImage2D:K,compressedTexSubImage3D:Fe,scissor:Ae,viewport:Ze,reset:st}}function lv(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):ta("canvas")}function v(R,b,V){let Z=1;const ae=Ke(R);if((ae.width>V||ae.height>V)&&(Z=V/Math.max(ae.width,ae.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor(Z*ae.width),Fe=Math.floor(Z*ae.height);u===void 0&&(u=g(K,Fe));const me=b?g(K,Fe):u;return me.width=K,me.height=Fe,me.getContext("2d").drawImage(R,0,0,K,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+K+"x"+Fe+")."),me}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,b,V,Z,ae=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=b;if(b===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),b===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),b===n.RGBA){const Fe=ae?Qr:ht.getTransfer(Z);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=Fe===mt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(R,b){let V;return R?b===null||b===Ui||b===Js?V=n.DEPTH24_STENCIL8:b===Un?V=n.DEPTH32F_STENCIL8:b===Ks&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ui||b===Js?V=n.DEPTH_COMPONENT24:b===Un?V=n.DEPTH_COMPONENT32F:b===Ks&&(V=n.DEPTH_COMPONENT16),V}function w(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==In?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){const b=R.target;b.removeEventListener("dispose",A),C(b),b.isVideoTexture&&h.delete(b)}function P(R){const b=R.target;b.removeEventListener("dispose",P),S(b)}function C(R){const b=i.get(R);if(b.__webglInit===void 0)return;const V=R.source,Z=d.get(V);if(Z){const ae=Z[b.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&x(R),Object.keys(Z).length===0&&d.delete(V)}i.remove(R)}function x(R){const b=i.get(R);n.deleteTexture(b.__webglTexture);const V=R.source,Z=d.get(V);delete Z[b.__cacheKey],a.memory.textures--}function S(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let ae=0;ae<b.__webglFramebuffer[Z].length;ae++)n.deleteFramebuffer(b.__webglFramebuffer[Z][ae]);else n.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)n.deleteFramebuffer(b.__webglFramebuffer[Z]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=R.textures;for(let Z=0,ae=V.length;Z<ae;Z++){const K=i.get(V[Z]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(V[Z])}i.remove(R)}let T=0;function I(){T=0}function N(){const R=T;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),T+=1,R}function O(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function H(R,b){const V=i.get(R);if(R.isVideoTexture&&pe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,R,b);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function X(R,b){const V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){$(V,R,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function J(R,b){const V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){$(V,R,b);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function D(R,b){const V=i.get(R);if(R.version>0&&V.__version!==R.version){ne(V,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}const te={[xs]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[yo]:n.MIRRORED_REPEAT},j={[cn]:n.NEAREST,[nf]:n.NEAREST_MIPMAP_NEAREST,[ur]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[Ma]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},W={[of]:n.NEVER,[df]:n.ALWAYS,[lf]:n.LESS,[Nh]:n.LEQUAL,[cf]:n.EQUAL,[ff]:n.GEQUAL,[hf]:n.GREATER,[uf]:n.NOTEQUAL};function xe(R,b){if(b.type===Un&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===In||b.magFilter===Ma||b.magFilter===ur||b.magFilter===Li||b.minFilter===In||b.minFilter===Ma||b.minFilter===ur||b.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,te[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,te[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,te[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,j[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,j[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,W[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===cn||b.minFilter!==ur&&b.minFilter!==Li||b.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Te(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));const Z=b.source;let ae=d.get(Z);ae===void 0&&(ae={},d.set(Z,ae));const K=O(b);if(K!==R.__cacheKey){ae[K]===void 0&&(ae[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ae[K].usedTimes++;const Fe=ae[R.__cacheKey];Fe!==void 0&&(ae[R.__cacheKey].usedTimes--,Fe.usedTimes===0&&x(b)),R.__cacheKey=K,R.__webglTexture=ae[K].texture}return V}function ze(R,b,V){return Math.floor(Math.floor(R/V)/b)}function De(R,b,V,Z){const K=R.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,Z,b.data);else{K.sort((ce,Ae)=>ce.start-Ae.start);let Fe=0;for(let ce=1;ce<K.length;ce++){const Ae=K[Fe],Ze=K[ce],Oe=Ae.start+Ae.count,Ee=ze(Ze.start,b.width,4),st=ze(Ae.start,b.width,4);Ze.start<=Oe+1&&Ee===st&&ze(Ze.start+Ze.count-1,b.width,4)===Ee?Ae.count=Math.max(Ae.count,Ze.start+Ze.count-Ae.start):(++Fe,K[Fe]=Ze)}K.length=Fe+1;const me=n.getParameter(n.UNPACK_ROW_LENGTH),Ie=n.getParameter(n.UNPACK_SKIP_PIXELS),Ue=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ce=0,Ae=K.length;ce<Ae;ce++){const Ze=K[ce],Oe=Math.floor(Ze.start/4),Ee=Math.ceil(Ze.count/4),st=Oe%b.width,F=Math.floor(Oe/b.width),fe=Ee,_e=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,st),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,st,F,fe,_e,V,Z,b.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,me),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ue)}}function $(R,b,V){let Z=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=n.TEXTURE_3D);const ae=Te(R,b),K=b.source;t.bindTexture(Z,R.__webglTexture,n.TEXTURE0+V);const Fe=i.get(K);if(K.version!==Fe.__version||ae===!0){t.activeTexture(n.TEXTURE0+V);const me=ht.getPrimaries(ht.workingColorSpace),Ie=b.colorSpace===fi?null:ht.getPrimaries(b.colorSpace),Ue=b.colorSpace===fi||me===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ce=v(b.image,!1,s.maxTextureSize);ce=Qe(b,ce);const Ae=r.convert(b.format,b.colorSpace),Ze=r.convert(b.type);let Oe=y(b.internalFormat,Ae,Ze,b.colorSpace,b.isVideoTexture);xe(Z,b);let Ee;const st=b.mipmaps,F=b.isVideoTexture!==!0,fe=Fe.__version===void 0||ae===!0,_e=K.dataReady,Pe=w(b,ce);if(b.isDepthTexture)Oe=_(b.format===Qs,b.type),fe&&(F?t.texStorage2D(n.TEXTURE_2D,1,Oe,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Oe,ce.width,ce.height,0,Ae,Ze,null));else if(b.isDataTexture)if(st.length>0){F&&fe&&t.texStorage2D(n.TEXTURE_2D,Pe,Oe,st[0].width,st[0].height);for(let he=0,re=st.length;he<re;he++)Ee=st[he],F?_e&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ee.width,Ee.height,Ae,Ze,Ee.data):t.texImage2D(n.TEXTURE_2D,he,Oe,Ee.width,Ee.height,0,Ae,Ze,Ee.data);b.generateMipmaps=!1}else F?(fe&&t.texStorage2D(n.TEXTURE_2D,Pe,Oe,ce.width,ce.height),_e&&De(b,ce,Ae,Ze)):t.texImage2D(n.TEXTURE_2D,0,Oe,ce.width,ce.height,0,Ae,Ze,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Oe,st[0].width,st[0].height,ce.depth);for(let he=0,re=st.length;he<re;he++)if(Ee=st[he],b.format!==wn)if(Ae!==null)if(F){if(_e)if(b.layerUpdates.size>0){const Ne=Lc(Ee.width,Ee.height,b.format,b.type);for(const tt of b.layerUpdates){const St=Ee.data.subarray(tt*Ne/Ee.data.BYTES_PER_ELEMENT,(tt+1)*Ne/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,tt,Ee.width,Ee.height,1,Ae,St)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,ce.depth,Ae,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,Oe,Ee.width,Ee.height,ce.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,ce.depth,Ae,Ze,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,Oe,Ee.width,Ee.height,ce.depth,0,Ae,Ze,Ee.data)}else{F&&fe&&t.texStorage2D(n.TEXTURE_2D,Pe,Oe,st[0].width,st[0].height);for(let he=0,re=st.length;he<re;he++)Ee=st[he],b.format!==wn?Ae!==null?F?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,he,Oe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?_e&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ee.width,Ee.height,Ae,Ze,Ee.data):t.texImage2D(n.TEXTURE_2D,he,Oe,Ee.width,Ee.height,0,Ae,Ze,Ee.data)}else if(b.isDataArrayTexture)if(F){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Oe,ce.width,ce.height,ce.depth),_e)if(b.layerUpdates.size>0){const he=Lc(ce.width,ce.height,b.format,b.type);for(const re of b.layerUpdates){const Ne=ce.data.subarray(re*he/ce.data.BYTES_PER_ELEMENT,(re+1)*he/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,ce.width,ce.height,1,Ae,Ze,Ne)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ae,Ze,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,ce.width,ce.height,ce.depth,0,Ae,Ze,ce.data);else if(b.isData3DTexture)F?(fe&&t.texStorage3D(n.TEXTURE_3D,Pe,Oe,ce.width,ce.height,ce.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ae,Ze,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,ce.width,ce.height,ce.depth,0,Ae,Ze,ce.data);else if(b.isFramebufferTexture){if(fe)if(F)t.texStorage2D(n.TEXTURE_2D,Pe,Oe,ce.width,ce.height);else{let he=ce.width,re=ce.height;for(let Ne=0;Ne<Pe;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,Oe,he,re,0,Ae,Ze,null),he>>=1,re>>=1}}else if(st.length>0){if(F&&fe){const he=Ke(st[0]);t.texStorage2D(n.TEXTURE_2D,Pe,Oe,he.width,he.height)}for(let he=0,re=st.length;he<re;he++)Ee=st[he],F?_e&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ae,Ze,Ee):t.texImage2D(n.TEXTURE_2D,he,Oe,Ae,Ze,Ee);b.generateMipmaps=!1}else if(F){if(fe){const he=Ke(ce);t.texStorage2D(n.TEXTURE_2D,Pe,Oe,he.width,he.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,Ze,ce)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Ae,Ze,ce);m(b)&&p(Z),Fe.__version=K.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ne(R,b,V){if(b.image.length!==6)return;const Z=Te(R,b),ae=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);const K=i.get(ae);if(ae.version!==K.__version||Z===!0){t.activeTexture(n.TEXTURE0+V);const Fe=ht.getPrimaries(ht.workingColorSpace),me=b.colorSpace===fi?null:ht.getPrimaries(b.colorSpace),Ie=b.colorSpace===fi||Fe===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const Ue=b.isCompressedTexture||b.image[0].isCompressedTexture,ce=b.image[0]&&b.image[0].isDataTexture,Ae=[];for(let re=0;re<6;re++)!Ue&&!ce?Ae[re]=v(b.image[re],!0,s.maxCubemapSize):Ae[re]=ce?b.image[re].image:b.image[re],Ae[re]=Qe(b,Ae[re]);const Ze=Ae[0],Oe=r.convert(b.format,b.colorSpace),Ee=r.convert(b.type),st=y(b.internalFormat,Oe,Ee,b.colorSpace),F=b.isVideoTexture!==!0,fe=K.__version===void 0||Z===!0,_e=ae.dataReady;let Pe=w(b,Ze);xe(n.TEXTURE_CUBE_MAP,b);let he;if(Ue){F&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,st,Ze.width,Ze.height);for(let re=0;re<6;re++){he=Ae[re].mipmaps;for(let Ne=0;Ne<he.length;Ne++){const tt=he[Ne];b.format!==wn?Oe!==null?F?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,0,0,tt.width,tt.height,Oe,tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,st,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,0,0,tt.width,tt.height,Oe,Ee,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,st,tt.width,tt.height,0,Oe,Ee,tt.data)}}}else{if(he=b.mipmaps,F&&fe){he.length>0&&Pe++;const re=Ke(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,st,re.width,re.height)}for(let re=0;re<6;re++)if(ce){F?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ae[re].width,Ae[re].height,Oe,Ee,Ae[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,st,Ae[re].width,Ae[re].height,0,Oe,Ee,Ae[re].data);for(let Ne=0;Ne<he.length;Ne++){const St=he[Ne].image[re].image;F?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,0,0,St.width,St.height,Oe,Ee,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,st,St.width,St.height,0,Oe,Ee,St.data)}}else{F?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Oe,Ee,Ae[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,st,Oe,Ee,Ae[re]);for(let Ne=0;Ne<he.length;Ne++){const tt=he[Ne];F?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,0,0,Oe,Ee,tt.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,st,Oe,Ee,tt.image[re])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),K.__version=ae.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ve(R,b,V,Z,ae,K){const Fe=r.convert(V.format,V.colorSpace),me=r.convert(V.type),Ie=y(V.internalFormat,Fe,me,V.colorSpace),Ue=i.get(b),ce=i.get(V);if(ce.__renderTarget=b,!Ue.__hasExternalTextures){const Ae=Math.max(1,b.width>>K),Ze=Math.max(1,b.height>>K);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,K,Ie,Ae,Ze,b.depth,0,Fe,me,null):t.texImage2D(ae,K,Ie,Ae,Ze,0,Fe,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),oe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ae,ce.__webglTexture,0,de(b)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ae,ce.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(R,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){const Z=b.depthTexture,ae=Z&&Z.isDepthTexture?Z.type:null,K=_(b.stencilBuffer,ae),Fe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=de(b);oe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,K,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,R)}else{const Z=b.textures;for(let ae=0;ae<Z.length;ae++){const K=Z[ae],Fe=r.convert(K.format,K.colorSpace),me=r.convert(K.type),Ie=y(K.internalFormat,Fe,me,K.colorSpace),Ue=de(b);V&&oe(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,Ie,b.width,b.height):oe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,Ie,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);const ae=Z.__webglTexture,K=de(b);if(b.depthTexture.format===js)oe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(b.depthTexture.format===Qs)oe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function We(R){const b=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const ae=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",ae)};Z.addEventListener("dispose",ae),b.__depthDisposeCallback=ae}b.__boundDepthTexture=Z}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Z=R.texture.mipmaps;Z&&Z.length>0?Me(b.__webglFramebuffer[0],R):Me(b.__webglFramebuffer,R)}else if(V){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=n.createRenderbuffer(),be(b.__webglDepthbuffer[Z],R,!1);else{const ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,K)}}else{const Z=R.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),be(b.__webglDepthbuffer,R,!1);else{const ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(R,b,V){const Z=i.get(R);b!==void 0&&ve(Z.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&We(R)}function L(R){const b=R.texture,V=i.get(R),Z=i.get(b);R.addEventListener("dispose",P);const ae=R.textures,K=R.isWebGLCubeRenderTarget===!0,Fe=ae.length>1;if(Fe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=b.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[me]=[];for(let Ie=0;Ie<b.mipmaps.length;Ie++)V.__webglFramebuffer[me][Ie]=n.createFramebuffer()}else V.__webglFramebuffer[me]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let me=0;me<b.mipmaps.length;me++)V.__webglFramebuffer[me]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let me=0,Ie=ae.length;me<Ie;me++){const Ue=i.get(ae[me]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&oe(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let me=0;me<ae.length;me++){const Ie=ae[me];V.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[me]);const Ue=r.convert(Ie.format,Ie.colorSpace),ce=r.convert(Ie.type),Ae=y(Ie.internalFormat,Ue,ce,Ie.colorSpace,R.isXRRenderTarget===!0),Ze=de(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,Ae,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,V.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),be(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),xe(n.TEXTURE_CUBE_MAP,b);for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)ve(V.__webglFramebuffer[me][Ie],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie);else ve(V.__webglFramebuffer[me],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let me=0,Ie=ae.length;me<Ie;me++){const Ue=ae[me],ce=i.get(Ue);let Ae=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ae=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ce.__webglTexture),xe(Ae,Ue),ve(V.__webglFramebuffer,R,Ue,n.COLOR_ATTACHMENT0+me,Ae,0),m(Ue)&&p(Ae)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,Z.__webglTexture),xe(me,b),b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)ve(V.__webglFramebuffer[Ie],R,b,n.COLOR_ATTACHMENT0,me,Ie);else ve(V.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,me,0);m(b)&&p(me),t.unbindTexture()}R.depthBuffer&&We(R)}function se(R){const b=R.textures;for(let V=0,Z=b.length;V<Z;V++){const ae=b[V];if(m(ae)){const K=M(R),Fe=i.get(ae).__webglTexture;t.bindTexture(K,Fe),p(K),t.unbindTexture()}}}const ie=[],Q=[];function ee(R){if(R.samples>0){if(oe(R)===!1){const b=R.textures,V=R.width,Z=R.height;let ae=n.COLOR_BUFFER_BIT;const K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(R),me=b.length>1;if(me)for(let Ue=0;Ue<b.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const Ie=R.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ue=0;Ue<b.length;Ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);const ce=i.get(b[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,V,Z,0,0,V,Z,ae,n.NEAREST),l===!0&&(ie.length=0,Q.length=0,ie.push(n.COLOR_ATTACHMENT0+Ue),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ie.push(K),Q.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let Ue=0;Ue<b.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);const ce=i.get(b[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function de(R){return Math.min(s.maxSamples,R.samples)}function oe(R){const b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function pe(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Qe(R,b){const V=R.colorSpace,Z=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Ms&&V!==fi&&(ht.getTransfer(V)===mt?(Z!==wn||ae!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Ke(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=H,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=D,this.rebindTextures=it,this.setupRenderTarget=L,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=oe}function cv(n,e){function t(i,s=fi){let r;const a=ht.getTransfer(s);if(i===Bn)return n.UNSIGNED_BYTE;if(i===_l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ph)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ah)return n.BYTE;if(i===Rh)return n.SHORT;if(i===Ks)return n.UNSIGNED_SHORT;if(i===vl)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===jn)return n.HALF_FLOAT;if(i===Lh)return n.ALPHA;if(i===Dh)return n.RGB;if(i===wn)return n.RGBA;if(i===js)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===Ml)return n.RED;if(i===yl)return n.RED_INTEGER;if(i===Ih)return n.RG;if(i===Sl)return n.RG_INTEGER;if(i===bl)return n.RGBA_INTEGER;if(i===Yr||i===$r||i===Zr||i===Kr)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===So||i===bo||i===Eo||i===To)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===So)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===To)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wo||i===Ao||i===Ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wo||i===Ao)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ro)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Co||i===Po||i===Lo||i===Do||i===Io||i===Uo||i===No||i===Fo||i===Oo||i===zo||i===Bo||i===ko||i===Ho||i===Go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Co)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Po)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Do)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Io)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===No)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ko)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ho)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Go)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vo||i===Wo||i===Xo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vo)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qo||i===Yo||i===$o||i===Zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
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

}`;class fv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Jh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new qt({vertexShader:hv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dv extends ws{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new fv,p={},M=t.getContextAttributes();let y=null,_=null;const w=[],A=[],P=new le;let C=null;const x=new mn;x.viewport=new Lt;const S=new mn;S.viewport=new Lt;const T=[x,S],I=new Id;let N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=w[$];return ne===void 0&&(ne=new Va,w[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=w[$];return ne===void 0&&(ne=new Va,w[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=w[$];return ne===void 0&&(ne=new Va,w[$]=ne),ne.getHandSpace()};function H($){const ne=A.indexOf($.inputSource);if(ne===-1)return;const ve=w[ne];ve!==void 0&&(ve.update($.inputSource,$.frame,c||a),ve.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",J);for(let $=0;$<w.length;$++){const ne=A[$];ne!==null&&(A[$]=null,w[$].disconnect(ne))}N=null,O=null,m.reset();for(const $ in p)delete p[$];e.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",X),s.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,be=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=M.stencil?Qs:js,be=M.stencil?Js:Ui);const We={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Rn(d.textureWidth,d.textureHeight,{format:wn,type:Bn,depthTexture:new Kh(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ve={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Rn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J($){for(let ne=0;ne<$.removed.length;ne++){const ve=$.removed[ne],be=A.indexOf(ve);be>=0&&(A[be]=null,w[be].disconnect(ve))}for(let ne=0;ne<$.added.length;ne++){const ve=$.added[ne];let be=A.indexOf(ve);if(be===-1){for(let We=0;We<w.length;We++)if(We>=A.length){A.push(ve),be=We;break}else if(A[We]===null){A[We]=ve,be=We;break}if(be===-1)break}const Me=w[be];Me&&Me.connect(ve)}}const D=new U,te=new U;function j($,ne,ve){D.setFromMatrixPosition(ne.matrixWorld),te.setFromMatrixPosition(ve.matrixWorld);const be=D.distanceTo(te),Me=ne.projectionMatrix.elements,We=ve.projectionMatrix.elements,it=Me[14]/(Me[10]-1),L=Me[14]/(Me[10]+1),se=(Me[9]+1)/Me[5],ie=(Me[9]-1)/Me[5],Q=(Me[8]-1)/Me[0],ee=(We[8]+1)/We[0],de=it*Q,oe=it*ee,pe=be/(-Q+ee),Qe=pe*-Q;if(ne.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Qe),$.translateZ(pe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Me[10]===-1)$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Ke=it+pe,R=L+pe,b=de-Qe,V=oe+(be-Qe),Z=se*L/R*Ke,ae=ie*L/R*Ke;$.projectionMatrix.makePerspective(b,V,Z,ae,Ke,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function W($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ne=$.near,ve=$.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),I.near=S.near=x.near=ne,I.far=S.far=x.far=ve,(N!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,O=I.far),I.layers.mask=$.layers.mask|6,x.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const be=$.parent,Me=I.cameras;W(I,be);for(let We=0;We<Me.length;We++)W(Me[We],be);Me.length===2?j(I,x,S):I.projectionMatrix.copy(x.projectionMatrix),xe($,I,be)};function xe($,ne,ve){ve===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(ve.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Jo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return p[$]};let Te=null;function ze($,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){const ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let be=!1;ve.length!==I.cameras.length&&(I.cameras.length=0,be=!0);for(let L=0;L<ve.length;L++){const se=ve[L];let ie=null;if(f!==null)ie=f.getViewport(se);else{const ee=u.getViewSubImage(d,se);ie=ee.viewport,L===0&&(e.setRenderTargetTextures(_,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(_))}let Q=T[L];Q===void 0&&(Q=new mn,Q.layers.enable(L),Q.viewport=new Lt,T[L]=Q),Q.matrix.fromArray(se.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(se.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ie.x,ie.y,ie.width,ie.height),L===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),be===!0&&I.cameras.push(Q)}const Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const L=u.getDepthInformation(ve[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let L=0;L<ve.length;L++){const se=ve[L].camera;if(se){let ie=p[se];ie||(ie=new Jh,p[se]=ie);const Q=u.getCameraImage(se);ie.sourceTexture=Q}}}}for(let ve=0;ve<w.length;ve++){const be=A[ve],Me=w[ve];be!==null&&Me!==void 0&&Me.update(be,ne,c||a)}Te&&Te($,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const De=new lu;De.setAnimationLoop(ze),this.setAnimationLoop=function($){Te=$},this.dispose=function(){}}}const Si=new nn,pv=new dt;function mv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Vh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),y=M.envMap,_=M.envMapRotation;y&&(m.envMap.value=y,Si.copy(_),Si.x*=-1,Si.y*=-1,Si.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(Si)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gv(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const _=y.program;i.uniformBlockBinding(M,_)}function c(M,y){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const w=y.program;i.updateUBOMapping(M,w);const A=e.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){const y=u();M.__bindingPointIndex=y;const _=n.createBuffer(),w=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=s[M.id],_=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,P=_.length;A<P;A++){const C=Array.isArray(_[A])?_[A]:[_[A]];for(let x=0,S=C.length;x<S;x++){const T=C[x];if(f(T,A,x,w)===!0){const I=T.__offset,N=Array.isArray(T.value)?T.value:[T.value];let O=0;for(let H=0;H<N.length;H++){const X=N[H],J=v(X);typeof X=="number"||typeof X=="boolean"?(T.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,I+O,T.__data)):X.isMatrix3?(T.__data[0]=X.elements[0],T.__data[1]=X.elements[1],T.__data[2]=X.elements[2],T.__data[3]=0,T.__data[4]=X.elements[3],T.__data[5]=X.elements[4],T.__data[6]=X.elements[5],T.__data[7]=0,T.__data[8]=X.elements[6],T.__data[9]=X.elements[7],T.__data[10]=X.elements[8],T.__data[11]=0):(X.toArray(T.__data,O),O+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,y,_,w){const A=M.value,P=y+"_"+_;if(w[P]===void 0)return typeof A=="number"||typeof A=="boolean"?w[P]=A:w[P]=A.clone(),!0;{const C=w[P];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return w[P]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(M){const y=M.uniforms;let _=0;const w=16;for(let P=0,C=y.length;P<C;P++){const x=Array.isArray(y[P])?y[P]:[y[P]];for(let S=0,T=x.length;S<T;S++){const I=x[S],N=Array.isArray(I.value)?I.value:[I.value];for(let O=0,H=N.length;O<H;O++){const X=N[O],J=v(X),D=_%w,te=D%J.boundary,j=D+te;_+=te,j!==0&&w-j<J.storage&&(_+=w-j),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=J.storage}}}const A=_%w;return A>0&&(_+=w-A),M.__size=_,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class vv{constructor(e={}){const{canvas:t=mf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let w=!1;this._outputColorSpace=tn;let A=0,P=0,C=null,x=-1,S=null;const T=new Lt,I=new Lt;let N=null;const O=new Se(0);let H=0,X=t.width,J=t.height,D=1,te=null,j=null;const W=new Lt(0,0,X,J),xe=new Lt(0,0,X,J);let Te=!1;const ze=new Al;let De=!1,$=!1;const ne=new dt,ve=new U,be=new Lt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function it(){return C===null?D:1}let L=i;function se(E,B){return t.getContext(E,B)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ml}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",he,!1),L===null){const B="webgl2";if(L=se(B,E),L===null)throw se(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ie,Q,ee,de,oe,pe,Qe,Ke,R,b,V,Z,ae,K,Fe,me,Ie,Ue,ce,Ae,Ze,Oe,Ee,st;function F(){ie=new Am(L),ie.init(),Oe=new cv(L,ie),Q=new Mm(L,ie,e,Oe),ee=new ov(L,ie),Q.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),de=new Pm(L),oe=new $g,pe=new lv(L,ie,ee,oe,Q,Oe,de),Qe=new Sm(_),Ke=new wm(_),R=new Fd(L),Ee=new _m(L,R),b=new Rm(L,R,de,Ee),V=new Dm(L,b,R,de),ce=new Lm(L,Q,pe),me=new ym(oe),Z=new Yg(_,Qe,Ke,ie,Q,Ee,me),ae=new mv(_,oe),K=new Kg,Fe=new nv(ie),Ue=new vm(_,Qe,Ke,ee,V,f,l),Ie=new rv(_,V,Q),st=new gv(L,de,Q,ee),Ae=new xm(L,ie,de),Ze=new Cm(L,ie,de),de.programs=Z.programs,_.capabilities=Q,_.extensions=ie,_.properties=oe,_.renderLists=K,_.shadowMap=Ie,_.state=ee,_.info=de}F();const fe=new dv(_,L);this.xr=fe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(E){E!==void 0&&(D=E,this.setSize(X,J,!1))},this.getSize=function(E){return E.set(X,J)},this.setSize=function(E,B,q=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,J=B,t.width=Math.floor(E*D),t.height=Math.floor(B*D),q===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(X*D,J*D).floor()},this.setDrawingBufferSize=function(E,B,q){X=E,J=B,D=q,t.width=Math.floor(E*q),t.height=Math.floor(B*q),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(T)},this.getViewport=function(E){return E.copy(W)},this.setViewport=function(E,B,q,Y){E.isVector4?W.set(E.x,E.y,E.z,E.w):W.set(E,B,q,Y),ee.viewport(T.copy(W).multiplyScalar(D).round())},this.getScissor=function(E){return E.copy(xe)},this.setScissor=function(E,B,q,Y){E.isVector4?xe.set(E.x,E.y,E.z,E.w):xe.set(E,B,q,Y),ee.scissor(I.copy(xe).multiplyScalar(D).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(E){ee.setScissorTest(Te=E)},this.setOpaqueSort=function(E){te=E},this.setTransparentSort=function(E){j=E},this.getClearColor=function(E){return E.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,q=!0){let Y=0;if(E){let k=!1;if(C!==null){const ue=C.texture.format;k=ue===bl||ue===Sl||ue===yl}if(k){const ue=C.texture.type,we=ue===Bn||ue===Ui||ue===Ks||ue===Js||ue===_l||ue===xl,Le=Ue.getClearColor(),Ce=Ue.getClearAlpha(),qe=Le.r,Je=Le.g,ke=Le.b;we?(g[0]=qe,g[1]=Je,g[2]=ke,g[3]=Ce,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=qe,v[1]=Je,v[2]=ke,v[3]=Ce,L.clearBufferiv(L.COLOR,0,v))}else Y|=L.COLOR_BUFFER_BIT}B&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ue.dispose(),K.dispose(),Fe.dispose(),oe.dispose(),Qe.dispose(),Ke.dispose(),V.dispose(),Ee.dispose(),st.dispose(),Z.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Cn),fe.removeEventListener("sessionend",kl),mi.stop()};function _e(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=de.autoReset,B=Ie.enabled,q=Ie.autoUpdate,Y=Ie.needsUpdate,k=Ie.type;F(),de.autoReset=E,Ie.enabled=B,Ie.autoUpdate=q,Ie.needsUpdate=Y,Ie.type=k}function he(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function re(E){const B=E.target;B.removeEventListener("dispose",re),Ne(B)}function Ne(E){tt(E),oe.remove(E)}function tt(E){const B=oe.get(E).programs;B!==void 0&&(B.forEach(function(q){Z.releaseProgram(q)}),E.isShaderMaterial&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,q,Y,k,ue){B===null&&(B=Me);const we=k.isMesh&&k.matrixWorld.determinant()<0,Le=Ru(E,B,q,Y,k);ee.setMaterial(Y,we);let Ce=q.index,qe=1;if(Y.wireframe===!0){if(Ce=b.getWireframeAttribute(q),Ce===void 0)return;qe=2}const Je=q.drawRange,ke=q.attributes.position;let ct=Je.start*qe,vt=(Je.start+Je.count)*qe;ue!==null&&(ct=Math.max(ct,ue.start*qe),vt=Math.min(vt,(ue.start+ue.count)*qe)),Ce!==null?(ct=Math.max(ct,0),vt=Math.min(vt,Ce.count)):ke!=null&&(ct=Math.max(ct,0),vt=Math.min(vt,ke.count));const Ct=vt-ct;if(Ct<0||Ct===1/0)return;Ee.setup(k,Y,Le,q,Ce);let bt,yt=Ae;if(Ce!==null&&(bt=R.get(Ce),yt=Ze,yt.setIndex(bt)),k.isMesh)Y.wireframe===!0?(ee.setLineWidth(Y.wireframeLinewidth*it()),yt.setMode(L.LINES)):yt.setMode(L.TRIANGLES);else if(k.isLine){let Ge=Y.linewidth;Ge===void 0&&(Ge=1),ee.setLineWidth(Ge*it()),k.isLineSegments?yt.setMode(L.LINES):k.isLineLoop?yt.setMode(L.LINE_LOOP):yt.setMode(L.LINE_STRIP)}else k.isPoints?yt.setMode(L.POINTS):k.isSprite&&yt.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))yt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ge=k._multiDrawStarts,Tt=k._multiDrawCounts,ft=k._multiDrawCount,sn=Ce?R.get(Ce).bytesPerElement:1,Gi=oe.get(Y).currentProgram.getUniforms();for(let rn=0;rn<ft;rn++)Gi.setValue(L,"_gl_DrawID",rn),yt.render(Ge[rn]/sn,Tt[rn])}else if(k.isInstancedMesh)yt.renderInstances(ct,Ct,k.count);else if(q.isInstancedBufferGeometry){const Ge=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Tt=Math.min(q.instanceCount,Ge);yt.renderInstances(ct,Ct,Tt)}else yt.render(ct,Ct)};function St(E,B,q){E.transparent===!0&&E.side===jt&&E.forceSinglePass===!1?(E.side=Qt,E.needsUpdate=!0,hr(E,B,q),E.side=pi,E.needsUpdate=!0,hr(E,B,q),E.side=jt):hr(E,B,q)}this.compile=function(E,B,q=null){q===null&&(q=E),p=Fe.get(q),p.init(B),y.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==q&&E.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const Y=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ue=k.material;if(ue)if(Array.isArray(ue))for(let we=0;we<ue.length;we++){const Le=ue[we];St(Le,q,k),Y.add(Le)}else St(ue,q,k),Y.add(ue)}),p=y.pop(),Y},this.compileAsync=function(E,B,q=null){const Y=this.compile(E,B,q);return new Promise(k=>{function ue(){if(Y.forEach(function(we){oe.get(we).currentProgram.isReady()&&Y.delete(we)}),Y.size===0){k(E);return}setTimeout(ue,10)}ie.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let pt=null;function Hn(E){pt&&pt(E)}function Cn(){mi.stop()}function kl(){mi.start()}const mi=new lu;mi.setAnimationLoop(Hn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(E){pt=E,fe.setAnimationLoop(E),E===null?mi.stop():mi.start()},fe.addEventListener("sessionstart",Cn),fe.addEventListener("sessionend",kl),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(B),B=fe.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,B,C),p=Fe.get(E,y.length),p.init(B),y.push(p),ne.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ze.setFromProjectionMatrix(ne,Nn,B.reversedDepth),$=this.localClippingEnabled,De=me.init(this.clippingPlanes,$),m=K.get(E,M.length),m.init(),M.push(m),fe.enabled===!0&&fe.isPresenting===!0){const ue=_.xr.getDepthSensingMesh();ue!==null&&_a(ue,B,-1/0,_.sortObjects)}_a(E,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(te,j),We=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,We&&Ue.addToRenderList(m,E),this.info.render.frame++,De===!0&&me.beginShadows();const q=p.state.shadowsArray;Ie.render(q,E,B),De===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ue=B.cameras;if(k.length>0)for(let we=0,Le=ue.length;we<Le;we++){const Ce=ue[we];Gl(Y,k,E,Ce)}We&&Ue.render(E);for(let we=0,Le=ue.length;we<Le;we++){const Ce=ue[we];Hl(m,E,Ce,Ce.viewport)}}else k.length>0&&Gl(Y,k,E,B),We&&Ue.render(E),Hl(m,E,B);C!==null&&P===0&&(pe.updateMultisampleRenderTarget(C),pe.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(_,E,B),Ee.resetDefaultState(),x=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],De===!0&&me.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function _a(E,B,q,Y){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ze.intersectsSprite(E)){Y&&be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ne);const we=V.update(E),Le=E.material;Le.visible&&m.push(E,we,Le,q,be.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ze.intersectsObject(E))){const we=V.update(E),Le=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),be.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),be.copy(we.boundingSphere.center)),be.applyMatrix4(E.matrixWorld).applyMatrix4(ne)),Array.isArray(Le)){const Ce=we.groups;for(let qe=0,Je=Ce.length;qe<Je;qe++){const ke=Ce[qe],ct=Le[ke.materialIndex];ct&&ct.visible&&m.push(E,we,ct,q,be.z,ke)}}else Le.visible&&m.push(E,we,Le,q,be.z,null)}}const ue=E.children;for(let we=0,Le=ue.length;we<Le;we++)_a(ue[we],B,q,Y)}function Hl(E,B,q,Y){const k=E.opaque,ue=E.transmissive,we=E.transparent;p.setupLightsView(q),De===!0&&me.setGlobalState(_.clippingPlanes,q),Y&&ee.viewport(T.copy(Y)),k.length>0&&cr(k,B,q),ue.length>0&&cr(ue,B,q),we.length>0&&cr(we,B,q),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Gl(E,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Rn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?jn:Bn,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const ue=p.state.transmissionRenderTarget[Y.id],we=Y.viewport||T;ue.setSize(we.z*_.transmissionResolutionScale,we.w*_.transmissionResolutionScale);const Le=_.getRenderTarget(),Ce=_.getActiveCubeFace(),qe=_.getActiveMipmapLevel();_.setRenderTarget(ue),_.getClearColor(O),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),We&&Ue.render(q);const Je=_.toneMapping;_.toneMapping=di;const ke=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),De===!0&&me.setGlobalState(_.clippingPlanes,Y),cr(E,q,Y),pe.updateMultisampleRenderTarget(ue),pe.updateRenderTargetMipmap(ue),ie.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let vt=0,Ct=B.length;vt<Ct;vt++){const bt=B[vt],yt=bt.object,Ge=bt.geometry,Tt=bt.material,ft=bt.group;if(Tt.side===jt&&yt.layers.test(Y.layers)){const sn=Tt.side;Tt.side=Qt,Tt.needsUpdate=!0,Vl(yt,q,Y,Ge,Tt,ft),Tt.side=sn,Tt.needsUpdate=!0,ct=!0}}ct===!0&&(pe.updateMultisampleRenderTarget(ue),pe.updateRenderTargetMipmap(ue))}_.setRenderTarget(Le,Ce,qe),_.setClearColor(O,H),ke!==void 0&&(Y.viewport=ke),_.toneMapping=Je}function cr(E,B,q){const Y=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ue=E.length;k<ue;k++){const we=E[k],Le=we.object,Ce=we.geometry,qe=we.group;let Je=we.material;Je.allowOverride===!0&&Y!==null&&(Je=Y),Le.layers.test(q.layers)&&Vl(Le,B,q,Ce,Je,qe)}}function Vl(E,B,q,Y,k,ue){E.onBeforeRender(_,B,q,Y,k,ue),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(_,B,q,Y,E,ue),k.transparent===!0&&k.side===jt&&k.forceSinglePass===!1?(k.side=Qt,k.needsUpdate=!0,_.renderBufferDirect(q,B,Y,k,E,ue),k.side=pi,k.needsUpdate=!0,_.renderBufferDirect(q,B,Y,k,E,ue),k.side=jt):_.renderBufferDirect(q,B,Y,k,E,ue),E.onAfterRender(_,B,q,Y,k,ue)}function hr(E,B,q){B.isScene!==!0&&(B=Me);const Y=oe.get(E),k=p.state.lights,ue=p.state.shadowsArray,we=k.state.version,Le=Z.getParameters(E,k.state,ue,B,q),Ce=Z.getProgramCacheKey(Le);let qe=Y.programs;Y.environment=E.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(E.isMeshStandardMaterial?Ke:Qe).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",re),qe=new Map,Y.programs=qe);let Je=qe.get(Ce);if(Je!==void 0){if(Y.currentProgram===Je&&Y.lightsStateVersion===we)return Xl(E,Le),Je}else Le.uniforms=Z.getUniforms(E),E.onBeforeCompile(Le,_),Je=Z.acquireProgram(Le,Ce),qe.set(Ce,Je),Y.uniforms=Le.uniforms;const ke=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=me.uniform),Xl(E,Le),Y.needsLights=Pu(E),Y.lightsStateVersion=we,Y.needsLights&&(ke.ambientLightColor.value=k.state.ambient,ke.lightProbe.value=k.state.probe,ke.directionalLights.value=k.state.directional,ke.directionalLightShadows.value=k.state.directionalShadow,ke.spotLights.value=k.state.spot,ke.spotLightShadows.value=k.state.spotShadow,ke.rectAreaLights.value=k.state.rectArea,ke.ltc_1.value=k.state.rectAreaLTC1,ke.ltc_2.value=k.state.rectAreaLTC2,ke.pointLights.value=k.state.point,ke.pointLightShadows.value=k.state.pointShadow,ke.hemisphereLights.value=k.state.hemi,ke.directionalShadowMap.value=k.state.directionalShadowMap,ke.directionalShadowMatrix.value=k.state.directionalShadowMatrix,ke.spotShadowMap.value=k.state.spotShadowMap,ke.spotLightMatrix.value=k.state.spotLightMatrix,ke.spotLightMap.value=k.state.spotLightMap,ke.pointShadowMap.value=k.state.pointShadowMap,ke.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Je,Y.uniformsList=null,Je}function Wl(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=Jr.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Xl(E,B){const q=oe.get(E);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Ru(E,B,q,Y,k){B.isScene!==!0&&(B=Me),pe.resetTextureUnits();const ue=B.fog,we=Y.isMeshStandardMaterial?B.environment:null,Le=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ms,Ce=(Y.isMeshStandardMaterial?Ke:Qe).get(Y.envMap||we),qe=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Je=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ke=!!q.morphAttributes.position,ct=!!q.morphAttributes.normal,vt=!!q.morphAttributes.color;let Ct=di;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ct=_.toneMapping);const bt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yt=bt!==void 0?bt.length:0,Ge=oe.get(Y),Tt=p.state.lights;if(De===!0&&($===!0||E!==S)){const $t=E===S&&Y.id===x;me.setState(Y,E,$t)}let ft=!1;Y.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Tt.state.version||Ge.outputColorSpace!==Le||k.isBatchedMesh&&Ge.batching===!1||!k.isBatchedMesh&&Ge.batching===!0||k.isBatchedMesh&&Ge.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ge.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ge.instancing===!1||!k.isInstancedMesh&&Ge.instancing===!0||k.isSkinnedMesh&&Ge.skinning===!1||!k.isSkinnedMesh&&Ge.skinning===!0||k.isInstancedMesh&&Ge.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ge.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ge.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ge.instancingMorph===!1&&k.morphTexture!==null||Ge.envMap!==Ce||Y.fog===!0&&Ge.fog!==ue||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==me.numPlanes||Ge.numIntersection!==me.numIntersection)||Ge.vertexAlphas!==qe||Ge.vertexTangents!==Je||Ge.morphTargets!==ke||Ge.morphNormals!==ct||Ge.morphColors!==vt||Ge.toneMapping!==Ct||Ge.morphTargetsCount!==yt)&&(ft=!0):(ft=!0,Ge.__version=Y.version);let sn=Ge.currentProgram;ft===!0&&(sn=hr(Y,B,k));let Gi=!1,rn=!1,Ps=!1;const wt=sn.getUniforms(),un=Ge.uniforms;if(ee.useProgram(sn.program)&&(Gi=!0,rn=!0,Ps=!0),Y.id!==x&&(x=Y.id,rn=!0),Gi||S!==E){ee.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),wt.setValue(L,"projectionMatrix",E.projectionMatrix),wt.setValue(L,"viewMatrix",E.matrixWorldInverse);const en=wt.map.cameraPosition;en!==void 0&&en.setValue(L,ve.setFromMatrixPosition(E.matrixWorld)),Q.logarithmicDepthBuffer&&wt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&wt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,rn=!0,Ps=!0)}if(k.isSkinnedMesh){wt.setOptional(L,k,"bindMatrix"),wt.setOptional(L,k,"bindMatrixInverse");const $t=k.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),wt.setValue(L,"boneTexture",$t.boneTexture,pe))}k.isBatchedMesh&&(wt.setOptional(L,k,"batchingTexture"),wt.setValue(L,"batchingTexture",k._matricesTexture,pe),wt.setOptional(L,k,"batchingIdTexture"),wt.setValue(L,"batchingIdTexture",k._indirectTexture,pe),wt.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&wt.setValue(L,"batchingColorTexture",k._colorsTexture,pe));const fn=q.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&ce.update(k,q,sn),(rn||Ge.receiveShadow!==k.receiveShadow)&&(Ge.receiveShadow=k.receiveShadow,wt.setValue(L,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(un.envMap.value=Ce,un.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(un.envMapIntensity.value=B.environmentIntensity),rn&&(wt.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&Cu(un,Ps),ue&&Y.fog===!0&&ae.refreshFogUniforms(un,ue),ae.refreshMaterialUniforms(un,Y,D,J,p.state.transmissionRenderTarget[E.id]),Jr.upload(L,Wl(Ge),un,pe)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Jr.upload(L,Wl(Ge),un,pe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&wt.setValue(L,"center",k.center),wt.setValue(L,"modelViewMatrix",k.modelViewMatrix),wt.setValue(L,"normalMatrix",k.normalMatrix),wt.setValue(L,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const $t=Y.uniformsGroups;for(let en=0,xa=$t.length;en<xa;en++){const gi=$t[en];st.update(gi,sn),st.bind(gi,sn)}}return sn}function Cu(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Pu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,B,q){const Y=oe.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),oe.get(E.texture).__webglTexture=B,oe.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const q=oe.get(E);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};const Lu=L.createFramebuffer();this.setRenderTarget=function(E,B=0,q=0){C=E,A=B,P=q;let Y=!0,k=null,ue=!1,we=!1;if(E){const Ce=oe.get(E);if(Ce.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Ce.__webglFramebuffer===void 0)pe.setupRenderTarget(E);else if(Ce.__hasExternalTextures)pe.rebindTextures(E,oe.get(E.texture).__webglTexture,oe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ke=E.depthTexture;if(Ce.__boundDepthTexture!==ke){if(ke!==null&&oe.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(E)}}const qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(we=!0);const Je=oe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[B])?k=Je[B][q]:k=Je[B],ue=!0):E.samples>0&&pe.useMultisampledRTT(E)===!1?k=oe.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?k=Je[q]:k=Je,T.copy(E.viewport),I.copy(E.scissor),N=E.scissorTest}else T.copy(W).multiplyScalar(D).floor(),I.copy(xe).multiplyScalar(D).floor(),N=Te;if(q!==0&&(k=Lu),ee.bindFramebuffer(L.FRAMEBUFFER,k)&&Y&&ee.drawBuffers(E,k),ee.viewport(T),ee.scissor(I),ee.setScissorTest(N),ue){const Ce=oe.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ce.__webglTexture,q)}else if(we){const Ce=B;for(let qe=0;qe<E.textures.length;qe++){const Je=oe.get(E.textures[qe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+qe,Je.__webglTexture,q,Ce)}}else if(E!==null&&q!==0){const Ce=oe.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ce.__webglTexture,q)}x=-1},this.readRenderTargetPixels=function(E,B,q,Y,k,ue,we,Le=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce){ee.bindFramebuffer(L.FRAMEBUFFER,Ce);try{const qe=E.textures[Le],Je=qe.format,ke=qe.type;if(!Q.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-Y&&q>=0&&q<=E.height-k&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Le),L.readPixels(B,q,Y,k,Oe.convert(Je),Oe.convert(ke),ue))}finally{const qe=C!==null?oe.get(C).__webglFramebuffer:null;ee.bindFramebuffer(L.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(E,B,q,Y,k,ue,we,Le=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce)if(B>=0&&B<=E.width-Y&&q>=0&&q<=E.height-k){ee.bindFramebuffer(L.FRAMEBUFFER,Ce);const qe=E.textures[Le],Je=qe.format,ke=qe.type;if(!Q.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.bufferData(L.PIXEL_PACK_BUFFER,ue.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Le),L.readPixels(B,q,Y,k,Oe.convert(Je),Oe.convert(ke),0);const vt=C!==null?oe.get(C).__webglFramebuffer:null;ee.bindFramebuffer(L.FRAMEBUFFER,vt);const Ct=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await gf(L,Ct,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ue),L.deleteBuffer(ct),L.deleteSync(Ct),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,q=0){const Y=Math.pow(2,-q),k=Math.floor(E.image.width*Y),ue=Math.floor(E.image.height*Y),we=B!==null?B.x:0,Le=B!==null?B.y:0;pe.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,we,Le,k,ue),ee.unbindTexture()};const Du=L.createFramebuffer(),Iu=L.createFramebuffer();this.copyTextureToTexture=function(E,B,q=null,Y=null,k=0,ue=null){ue===null&&(k!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=k,k=0):ue=0);let we,Le,Ce,qe,Je,ke,ct,vt,Ct;const bt=E.isCompressedTexture?E.mipmaps[ue]:E.image;if(q!==null)we=q.max.x-q.min.x,Le=q.max.y-q.min.y,Ce=q.isBox3?q.max.z-q.min.z:1,qe=q.min.x,Je=q.min.y,ke=q.isBox3?q.min.z:0;else{const fn=Math.pow(2,-k);we=Math.floor(bt.width*fn),Le=Math.floor(bt.height*fn),E.isDataArrayTexture?Ce=bt.depth:E.isData3DTexture?Ce=Math.floor(bt.depth*fn):Ce=1,qe=0,Je=0,ke=0}Y!==null?(ct=Y.x,vt=Y.y,Ct=Y.z):(ct=0,vt=0,Ct=0);const yt=Oe.convert(B.format),Ge=Oe.convert(B.type);let Tt;B.isData3DTexture?(pe.setTexture3D(B,0),Tt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(pe.setTexture2DArray(B,0),Tt=L.TEXTURE_2D_ARRAY):(pe.setTexture2D(B,0),Tt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const ft=L.getParameter(L.UNPACK_ROW_LENGTH),sn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Gi=L.getParameter(L.UNPACK_SKIP_PIXELS),rn=L.getParameter(L.UNPACK_SKIP_ROWS),Ps=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,bt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ke);const wt=E.isDataArrayTexture||E.isData3DTexture,un=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const fn=oe.get(E),$t=oe.get(B),en=oe.get(fn.__renderTarget),xa=oe.get($t.__renderTarget);ee.bindFramebuffer(L.READ_FRAMEBUFFER,en.__webglFramebuffer),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,xa.__webglFramebuffer);for(let gi=0;gi<Ce;gi++)wt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,oe.get(E).__webglTexture,k,ke+gi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,oe.get(B).__webglTexture,ue,Ct+gi)),L.blitFramebuffer(qe,Je,we,Le,ct,vt,we,Le,L.DEPTH_BUFFER_BIT,L.NEAREST);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||oe.has(E)){const fn=oe.get(E),$t=oe.get(B);ee.bindFramebuffer(L.READ_FRAMEBUFFER,Du),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,Iu);for(let en=0;en<Ce;en++)wt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fn.__webglTexture,k,ke+en):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fn.__webglTexture,k),un?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$t.__webglTexture,ue,Ct+en):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$t.__webglTexture,ue),k!==0?L.blitFramebuffer(qe,Je,we,Le,ct,vt,we,Le,L.COLOR_BUFFER_BIT,L.NEAREST):un?L.copyTexSubImage3D(Tt,ue,ct,vt,Ct+en,qe,Je,we,Le):L.copyTexSubImage2D(Tt,ue,ct,vt,qe,Je,we,Le);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else un?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Tt,ue,ct,vt,Ct,we,Le,Ce,yt,Ge,bt.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Tt,ue,ct,vt,Ct,we,Le,Ce,yt,bt.data):L.texSubImage3D(Tt,ue,ct,vt,Ct,we,Le,Ce,yt,Ge,bt):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ue,ct,vt,we,Le,yt,Ge,bt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ue,ct,vt,bt.width,bt.height,yt,bt.data):L.texSubImage2D(L.TEXTURE_2D,ue,ct,vt,we,Le,yt,Ge,bt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ft),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,sn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gi),L.pixelStorei(L.UNPACK_SKIP_ROWS,rn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ps),ue===0&&B.generateMipmaps&&L.generateMipmap(Tt),ee.unbindTexture()},this.initRenderTarget=function(E){oe.get(E).__webglFramebuffer===void 0&&pe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?pe.setTextureCube(E,0):E.isData3DTexture?pe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?pe.setTexture2DArray(E,0):pe.setTexture2D(E,0),ee.unbindTexture()},this.resetState=function(){A=0,P=0,C=null,ee.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}const jr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Cs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _v=new Dl(-1,1,1,-1,0,1);class xv extends kt{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}}const Mv=new xv;class Ul{constructor(e){this._mesh=new Xe(Mv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_v)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class yv extends Cs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=tr.clone(e.uniforms),this.material=new qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ul(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class th extends Cs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Sv extends Cs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class bv{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new le);this._width=i.width,this._height=i.height,t=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yv(jr),this.copyPass.material.blending=Jn,this.clock=new Ud}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}th!==void 0&&(a instanceof th?i=!0:a instanceof Sv&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ev extends Cs{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Se}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Tv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ts extends Cs{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new Se(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,a,{type:jn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Rn(r,a,{type:jn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Rn(r,a,{type:jn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=Tv;this.highPassUniforms=tr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=tr.clone(jr.uniforms),this.blendMaterial=new qt({uniforms:this.copyUniforms,vertexShader:jr.vertexShader,fragmentShader:jr.fragmentShader,blending:Di,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Se,this._oldClearAlpha=1,this._basic=new Fn,this._fsQuad=new Ul(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new qt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ts.BlurDirectionX=new le(1,0);Ts.BlurDirectionY=new le(0,1);const Hr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class wv extends Cs{constructor(){super(),this.uniforms=tr.clone(Hr.uniforms),this.material=new Ad({name:Hr.name,uniforms:this.uniforms,vertexShader:Hr.vertexShader,fragmentShader:Hr.fragmentShader}),this._fsQuad=new Ul(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Mh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Sh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Eh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Th?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===bh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function il(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new kt;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=nh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);const g=nh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function nh(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Ot(a,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const Be={size:2800,driveRadius:980,hub:{x:-15,z:28},village:{x:468,z:-168,radius:96},chateau:{x:-312,z:-352},lake:{x:-112,z:364,radius:58}},zn=[{id:"lavenderA",type:"lavender",name:"Plateau de Lavande",x:-350,z:62,w:176,d:112,rot:.1},{id:"lavenderB",type:"lavender",name:"Champs Mauves",x:-108,z:252,w:146,d:80,rot:-.06},{id:"vineyardA",type:"vineyard",name:"Clos des Lumières",x:306,z:48,w:162,d:122,rot:.05},{id:"sunflower",type:"sunflower",name:"Champ de Tournesols",x:172,z:304,w:120,d:78,rot:-.08}],Av=[{x:210,z:455,w:190,d:100,rot:.15,color:"#c8a152"},{x:-420,z:420,w:190,d:120,rot:-.2,color:"#b89345"},{x:655,z:310,w:150,d:120,rot:.25,color:"#c7ad62"},{x:60,z:620,w:220,d:130,rot:.05,color:"#7d8a41"},{x:-650,z:280,w:130,d:170,rot:.1,color:"#bca258"},{x:-170,z:-520,w:170,d:100,rot:.3,color:"#8b8b4c"},{x:440,z:520,w:160,d:95,rot:-.1,color:"#ba9c52"}],pa=[{id:"circuit",name:"Route des Lavandes",closed:!0,width:11,surface:"asphalt",points:[[10,118],[-60,128],[-132,110],[-186,62],[-202,0],[-170,-58],[-110,-92],[-40,-96],[35,-112],[112,-112],[170,-72],[188,-10],[170,55],[110,100]]},{id:"grand",name:"Route de la Vallée",closed:!0,width:11.5,surface:"asphalt",points:[[50,125],[140,165],[250,205],[380,225],[510,190],[600,110],[630,0],[610,-90],[545,-160],[455,-185],[360,-215],[250,-265],[120,-300],[-20,-320],[-150,-320],[-270,-290],[-380,-240],[-470,-160],[-520,-40],[-505,80],[-440,160],[-340,200],[-220,205],[-120,185],[-40,150]]},{id:"hill",name:"Route du Mont",closed:!1,width:9.5,surface:"asphalt",points:[[78,-112],[64,-160],[22,-205],[-28,-252],[-18,-300],[18,-350],[78,-405],[100,-475],[62,-545],[-8,-598],[-42,-660],[-8,-720],[52,-770],[58,-840]]},{id:"drive",name:"Allée du Château",closed:!1,width:7,surface:"gravel",points:[[-283,-286],[-290,-305],[-300,-325],[-312,-342]]}],_n=[{id:"lavender-circuit",name:"Lavender Circuit",tag:"ROAD RACING",type:"circuit",route:"circuit",laps:2,rivals:3,startAnchor:[10,118],icon:"circuit",accent:"#ffd24a",reward:3500,desc:"Two laps of the classic lavender loop. Fast sweepers, a tight village-free rhythm and a festival crowd waiting on the start straight.",carClass:"A 800"},{id:"village-sprint",name:"Village Sprint",tag:"SPRINT",type:"sprint",route:"grand",laps:1,rivals:3,startAnchor:[50,125],endAnchor:[350,-220],icon:"sprint",accent:"#ff8b4a",reward:4200,desc:"Launch from the Festival and blast east through sunflowers and vineyards before threading the stone streets of Lumière.",carClass:"A 800"},{id:"vineyard-rush",name:"Vineyard Rush",tag:"SPRINT",type:"sprint",route:"grand",laps:1,rivals:3,startAnchor:[380,225],endAnchor:[-255,-298],icon:"sprint",accent:"#ffb347",reward:5e3,desc:"A high-speed dash from the vineyards, through the village and across the northern ridge to the gates of the Château.",carClass:"A 800"},{id:"mont-ventoux",name:"Mont Ventoux Hillclimb",tag:"HILLCLIMB",type:"hillclimb",route:"hill",laps:1,rivals:0,startAnchor:[64,-160],endAnchor:[58,-835],icon:"hill",accent:"#d7a4ff",reward:3e3,desc:"A solitary charge up the mountain road. Carry speed through the switchbacks and beat the clock to earn gold.",carClass:"TIME ATTACK",targets:{gold:52,silver:62,bronze:76}},{id:"lavender-drift",name:"Lavender Drift",tag:"DRIFT ZONE",type:"drift",route:"circuit",laps:1,rivals:0,startAnchor:[-190,52],endAnchor:[-28,-98],icon:"drift",accent:"#ff6ba8",reward:2800,desc:"Slide through the sweeping curves west of the Festival. Hold a clean angle, string drifts together and bank 28,000 points for gold.",carClass:"STYLE",duration:65,targets:{gold:28e3,silver:16e3,bronze:8e3}},{id:"vallee-speed",name:"Vallée Speed Zone",tag:"SPEED ZONE",type:"speed",route:"grand",laps:1,rivals:0,startAnchor:[140,165],endAnchor:[600,110],icon:"speed",accent:"#4ad9ff",reward:2600,desc:"Flat out from the Festival through the southern sweepers. Average 138 km/h across the zone to take gold.",carClass:"SPEED",targets:{gold:138,silver:120,bronze:102}}],Rv={player:{name:"DH GT 512",color:1525704,stripe:16052712,accent:14956335}},du=[{x:-15,z:28,r:205,name:"Festival de la Lumière"},{x:-350,z:62,r:220,name:"Plateau de Lavande"},{x:306,z:48,r:220,name:"Clos des Lumières"},{x:468,z:-168,r:145,name:"Lumière-sur-Vallée"},{x:-312,z:-352,r:170,name:"Château d’Aurore"},{x:-112,z:364,r:150,name:"Lac des Reflets"},{x:30,z:-560,r:260,name:"Mont Ventoux"}],$e=(n,e,t)=>Math.min(t,Math.max(e,n)),At=(n,e,t)=>n+(e-n)*t,Et=(n,e,t)=>{const i=$e((t-n)/(e-n),0,1);return i*i*(3-2*i)},Ut=(n,e,t,i)=>At(n,e,1-Math.exp(-t*i)),Jt=Math.PI*2;function ra(n,e){let t=(e-n)%Jt;return t>Math.PI&&(t-=Jt),t<-Math.PI&&(t+=Jt),t}function hn(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Gr(n,e){let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}function pu(n,e){const t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*(3-2*s),o=r*r*(3-2*r),l=Gr(t,i),c=Gr(t+1,i),h=Gr(t,i+1),u=Gr(t+1,i+1);return At(At(l,c,a),At(h,u,a),o)}function An(n,e,t=4,i=2.03,s=.5){let r=.5,a=1,o=0,l=0;for(let c=0;c<t;c++)o+=r*pu(n*a,e*a),l+=r,r*=s,a*=i;return o/l}function ms(n){if(n==null||!isFinite(n))return"--:--.---";const e=Math.floor(n/60),t=Math.floor(n%60),i=Math.floor(n%1*1e3);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}.${String(i).padStart(3,"0")}`}function ar(n){if(n==null||!isFinite(n))return"--";const e=Math.floor(n/60),t=(n%60).toFixed(2).padStart(5,"0");return e>0?`${e}:${t}`:`${t}s`}function aa(n){return Math.round(n).toLocaleString("en-US")}function oa(n,e){let t=4.2*Math.sin(n*.0041+1.3)*Math.cos(e*.0037-.5)+2.8*Math.sin((n+e)*.0029+.7)+(An(n*.0042+11.3,e*.0042+4.7,4)-.5)*11;const i=Et(300,1180,-e);t+=Math.pow(i,1.65)*108+i*28*(An(n*.0026+3.1,e*.0026+8.2,4)-.25);const s=Et(560,1250,e);t+=s*s*74+s*16*An(n*.003+2,e*.003,3);const r=Et(690,1280,Math.abs(n));return t+=r*r*64+r*18*An(n*.003+7,e*.003+3,3),t+=Et(-140,-520,e)*Et(-120,-420,n)*-4,t+1}zn.forEach(n=>{n.base=oa(n.x,n.z)});function ma(n,e,t){const i=e-n.x,s=t-n.z,r=Math.cos(n.rot),a=Math.sin(n.rot);return{u:i*r+s*a,v:-i*a+s*r}}function io(n,e,t,i,s,r,a,o){const l=Math.hypot(e-i,t-s),c=1-Et(r,r+a,l);return At(n,o,c)}const so={hub:.6,village:oa(Be.village.x,Be.village.z-8),chateau:oa(Be.chateau.x-10,Be.chateau.z+6)};function nt(n,e){let t=oa(n,e);t=io(t,n,e,Be.hub.x,Be.hub.z,150,110,so.hub),t=io(t,n,e,Be.village.x,Be.village.z,Be.village.radius*.72,85,so.village),t=io(t,n,e,Be.chateau.x,Be.chateau.z,46,55,so.chateau);for(const s of zn){const{u:r,v:a}=ma(s,n,e),o=Math.abs(r)-s.w/2,l=Math.abs(a)-s.d/2,c=Math.max(o,l);if(c<26){const h=1-Et(0,26,c),u=r*.008*Math.sin(s.rot)+a*.004*Math.sin(s.rot+1.2);t=At(t,s.base+.25+u,h)}}const i=Math.hypot(n-Be.lake.x,e-Be.lake.z);if(i<Be.lake.radius+42){const s=1-Et(Be.lake.radius-8,Be.lake.radius+38,i);t=At(t,-4.2+Et(Be.lake.radius-18,Be.lake.radius+24,i)*2.2,s)}return t}function Cv(n,e,t=1.2){const i=nt(n+t,e)-nt(n-t,e),s=nt(n,e+t)-nt(n,e-t),r=-i,a=2*t,o=-s,l=Math.hypot(r,a,o);return{x:r/l,y:a/l,z:o/l}}function Pv(n,e){if(Math.hypot(n-Be.lake.x,e-Be.lake.z)<Be.lake.radius-2)return{type:"water",grip:.55,drag:2.8,rough:1.4};for(const i of zn){const{u:s,v:r}=ma(i,n,e);if(Math.abs(s)<=i.w/2+2&&Math.abs(r)<=i.d/2+2)return i.type==="lavender"?{type:"lavender",grip:.78,drag:.9,rough:1}:i.type==="vineyard"?{type:"vineyard",grip:.72,drag:1.2,rough:1.4}:{type:"field",grip:.7,drag:1.1,rough:1.2}}return{type:"grass",grip:.68,drag:1.35,rough:.9}}function mu(n,e){for(const t of du)if(Math.hypot(n-t.x,e-t.z)<t.r)return t.name;return"Vallée de Lumière"}function Lv(n,e){for(const t of Av){const i=n-t.x,s=e-t.z,r=Math.cos(t.rot),a=Math.sin(t.rot),o=i*r+s*a,l=-i*a+s*r;if(Math.abs(o)<t.w/2&&Math.abs(l)<t.d/2)return t}return null}const rr='"Bebas Neue", "Arial Narrow", sans-serif',Ii='"Manrope", "Helvetica Neue", sans-serif';function Nt(n,e,t,{repeat:i=!1,srgb:s=!0,anisotropy:r=8}={}){const a=document.createElement("canvas");a.width=n,a.height=e;const o=a.getContext("2d");t(o,n,e);const l=new $f(a);return s&&(l.colorSpace=tn),i&&(l.wrapS=xs,l.wrapT=xs),l.anisotropy=r,l.needsUpdate=!0,l}function Oi(n,e,t,i,s,r,a=[1,2.4],o=[.15,.5]){for(let l=0;l<s;l++){n.fillStyle=r[Math.floor(i()*r.length)],n.globalAlpha=o[0]+i()*(o[1]-o[0]);const c=a[0]+i()*(a[1]-a[0]);n.fillRect(i()*e,i()*t,c,c*(.5+i()))}n.globalAlpha=1}function Dv(){return Nt(512,1024,(n,e,t)=>{const i=hn(11);n.fillStyle="#27292d",n.fillRect(0,0,e,t);for(const[a,o,l,c]of[[0,e,"#34373b",.5],[e*.22,e*.4,"#1c1e21",.35],[e*.6,e*.78,"#1c1e21",.35],[0,24,"#3a3b3c",.5],[e-24,e,"#3a3b3c",.5]])n.globalAlpha=c,n.fillStyle=l,n.fillRect(a,0,o-a,t);n.globalAlpha=1,Oi(n,e,t,i,26e3,["#4b4e52","#191b1e","#5d6064","#35383c"],[1,2.2],[.15,.55]),n.strokeStyle="rgba(12,13,15,0.5)",n.lineWidth=1.2;for(let a=0;a<8;a++){let o=i()*e,l=i()*t;n.beginPath(),n.moveTo(o,l);for(let c=0;c<7;c++)o+=(i()-.5)*34,l+=i()*26+5,n.lineTo(o,l);n.stroke()}const s=a=>{n.fillStyle="rgba(238,235,222,0.88)",n.fillRect(a,0,13,t),n.fillStyle="rgba(255,250,235,0.25)",n.fillRect(a+3,0,4,t)};s(14),s(e-27),n.fillStyle="rgba(240,236,222,0.92)",n.fillRect(e/2-7,48,14,352),n.fillStyle="rgba(255,252,240,0.45)",n.fillRect(e/2-2,48,4,352),Oi(n,e,t,i,5e3,["#2b2d30","#3a3c40"],[1,2],[.05,.3]);const r=n.createLinearGradient(0,0,e,0);r.addColorStop(0,"rgba(0,0,0,0.22)"),r.addColorStop(.12,"rgba(0,0,0,0)"),r.addColorStop(.88,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,0.22)"),n.fillStyle=r,n.fillRect(0,0,e,t)},{repeat:!0})}function Iv(){return Nt(512,512,(n,e,t)=>{const i=hn(47);n.fillStyle="#a58e6c",n.fillRect(0,0,e,t),Oi(n,e,t,i,18e3,["#d6c39f","#7b674d","#bfa883","#8e7a5e","#e6d6b5"],[1,3],[.25,.8]),n.globalAlpha=.35,n.fillStyle="#bca98a",n.fillRect(20,0,12,t),n.fillRect(e-32,0,12,t),n.globalAlpha=1},{repeat:!0})}function Uv(){return Nt(512,512,(n,e,t)=>{const i=hn(5);n.fillStyle="#deded6",n.fillRect(0,0,e,t),Oi(n,e,t,i,15e3,["#b9b9ad","#efefdf","#c8c7b5","#f6f3e2"],[2,8],[.08,.35]),Oi(n,e,t,i,9e3,["#a7a792","#f4f1dc"],[1,2.5],[.15,.45]),n.strokeStyle="rgba(120,125,95,0.18)",n.lineWidth=1;for(let s=0;s<1400;s++){const r=i()*e,a=i()*t;n.beginPath(),n.moveTo(r,a),n.lineTo(r+(i()-.5)*5,a-4-i()*5),n.stroke()}},{repeat:!0})}function gu({seed:n,size:e=512,rows:t,bg:i,palette:s,highlight:r,flower:a=!0}){return Nt(e,e,(o,l,c)=>{const h=hn(n);o.fillStyle=i[0],o.fillRect(0,0,l,c),Oi(o,l,c,h,6e3,i,[1,4],[.15,.55]);const u=c/t;for(let d=0;d<t;d++){const f=d*u;o.fillStyle="rgba(20,16,12,0.35)",o.fillRect(0,f+u*.78,l,u*.2);const g=a?u*.66:u*.8;o.fillStyle=s[0],o.fillRect(0,f+u*.18,l,g);for(let v=0;v<420;v++){const m=h()*l,p=f+u*.16+h()*g,M=(a?2.2:3.2)+h()*(a?5.5:5);o.fillStyle=s[Math.floor(h()*s.length)],o.globalAlpha=.35+h()*.55,o.beginPath(),a?o.ellipse(m,p,M*.55,M,h()*.8-.4,0,Math.PI*2):o.ellipse(m,p,M*1.6,M,0,0,Math.PI*2),o.fill()}if(o.globalAlpha=1,r){o.fillStyle=r,o.globalAlpha=.3;for(let v=0;v<90;v++)o.fillRect(h()*l,f+u*.18+h()*g*.5,4+h()*8,1.5);o.globalAlpha=1}}},{repeat:!0})}function Nv(){return gu({seed:21,rows:9,bg:["#5f5646","#756a52","#4a4337","#8a7b5d"],palette:["#4e3786","#6b4bb0","#8e64d8","#a87ff0","#c19bff","#5d4199","#3f4a45","#5c7a52"],highlight:"#e3c8ff",flower:!0})}function Fv(){return gu({seed:33,rows:8,bg:["#8e7c61","#6f604c","#b09b78","#5c4f3e"],palette:["#324a22","#45642c","#5c7d34","#73933d","#2d3f22","#89a04b","#5e7a30"],highlight:"#b7d06a",flower:!1})}function Ov(){return Nt(512,512,(n,e,t)=>{const i=hn(51);n.fillStyle="#445b28",n.fillRect(0,0,e,t),Oi(n,e,t,i,5e3,["#385022","#577035","#2d401c","#6b7d3d"],[2,7],[.2,.6]);for(let s=0;s<9;s++){const r=(s+.5)*t/9;for(let a=0;a<52;a++){const o=(a+(i()-.5)*.5)*e/52,l=6+i()*6;n.fillStyle=i()>.5?"#4c742e":"#6a8f38",n.beginPath(),n.ellipse(o+(i()-.5)*16,r+10+i()*10,l*1.3,l*.6,i()*3,0,6.3),n.fill(),n.fillStyle=i()>.35?"#ffc928":"#ffb01f";for(let c=0;c<9;c++){const h=c/9*Math.PI*2;n.beginPath(),n.ellipse(o+Math.cos(h)*l*.8,r+Math.sin(h)*l*.8,l*.62,l*.34,h,0,6.3),n.fill()}n.fillStyle="#3b2612",n.beginPath(),n.arc(o,r,l*.55,0,6.3),n.fill(),n.fillStyle="#5c3c1a",n.beginPath(),n.arc(o-l*.1,r-l*.12,l*.3,0,6.3),n.fill()}}},{repeat:!0})}function zv(){return Nt(256,256,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,8,e/2,t/2,e/2);i.addColorStop(0,"rgba(255,255,255,0.9)"),i.addColorStop(.35,"rgba(255,245,230,0.45)"),i.addColorStop(.7,"rgba(255,235,215,0.1)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)})}function Bv(){return Nt(128,128,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);i.addColorStop(0,"rgba(255,255,255,0.85)"),i.addColorStop(.4,"rgba(255,250,245,0.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)})}function kv(){return Nt(256,256,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);i.addColorStop(0,"rgba(255,245,220,1)"),i.addColorStop(.12,"rgba(255,220,160,0.75)"),i.addColorStop(.35,"rgba(255,170,90,0.22)"),i.addColorStop(.7,"rgba(255,130,70,0.05)"),i.addColorStop(1,"rgba(255,120,60,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)})}function Hv(n=1){const e=[["#e63946","#f4f1e8","#1d4ed8","#ffd166","#f4f1e8","#2a9d8f"],["#ff8c42","#ffd166","#ef476f","#f7f3e8","#7b2cbf","#f4a261"],["#2ec4b6","#f1faee","#ff9f1c","#e71d36","#f1faee","#3a86ff"]],t=e[n%e.length];return Nt(512,512,(i,s,r)=>{const a=t.length*2;for(let l=0;l<a;l++)i.fillStyle=t[l%t.length],i.fillRect(l*s/a,0,s/a+1,r);const o=i.createLinearGradient(0,0,0,r);o.addColorStop(0,"rgba(255,255,255,0.25)"),o.addColorStop(.45,"rgba(0,0,0,0)"),o.addColorStop(.8,"rgba(0,0,0,0.25)"),o.addColorStop(1,"rgba(0,0,0,0.45)"),i.fillStyle=o,i.fillRect(0,0,s,r),i.fillStyle="rgba(20,15,10,0.85)",i.fillRect(0,r*.16,s,5),i.fillRect(0,r*.82,s,4)})}function Gv({lines:n,width:e=1024,height:t=256,bg:i="#0d1424",fg:s="#ffffff",accent:r="#ffd24a",stripe:a=!0,border:o=!0}){return Nt(e,t,(l,c,h)=>{l.fillStyle=i,l.fillRect(0,0,c,h);const u=l.createLinearGradient(0,0,c,h);u.addColorStop(0,"rgba(255,255,255,0.10)"),u.addColorStop(.5,"rgba(255,255,255,0)"),u.addColorStop(1,"rgba(0,0,0,0.25)"),l.fillStyle=u,l.fillRect(0,0,c,h),a&&(l.fillStyle="#1d4ed8",l.fillRect(0,0,c*.045,h),l.fillStyle="#f4f1e8",l.fillRect(c*.045,0,c*.022,h),l.fillStyle="#e63946",l.fillRect(c*.067,0,c*.045,h)),o&&(l.strokeStyle=r,l.lineWidth=6,l.strokeRect(8,8,c-16,h-16)),l.textAlign="left",l.textBaseline="middle";const d=a?c*.14:c*.05;let f=h*(n.length>1?.3:.5);for(let g=0;g<n.length;g++){const v=n[g];if(l.font=`${v.italic?"italic ":""}${v.weight||400} ${v.size||80}px ${v.font||rr}`,l.fillStyle=v.color||s,v.spacing)try{l.letterSpacing=`${v.spacing}px`}catch{}l.fillText(v.text,d,f),f+=(v.size||80)*.92+(v.gap||0)}})}function ih(n,{bg:e="#1f4f9a",fg:t="#f7f5ef",border:i="#f7f5ef",width:s=512,height:r=256,font:a=72,arrow:o=!1}={}){return Nt(s,r,(l,c,h)=>{l.fillStyle=e,l.fillRect(0,0,c,h),l.strokeStyle=i,l.lineWidth=10,l.strokeRect(10,10,c-20,h-20),l.fillStyle=t,l.textAlign="center",l.textBaseline="middle";const u=o?70:0;Array.isArray(n)||(n=[n]);const d=h*.8/n.length;n.forEach((f,g)=>{l.font=`${a}px ${Ii}`;let v=a;for(;l.measureText(f).width>c-70-u&&v>20;)v-=2,l.font=`700 ${v}px ${Ii}`;l.fillText(f,c/2-u/2,h*.1+d*(g+.5))}),o&&(l.beginPath(),l.moveTo(c-72,34),l.lineTo(c-30,h/2),l.lineTo(c-72,h-34),l.lineTo(c-72,h/2+24),l.lineTo(c-108,h/2+24),l.lineTo(c-108,h/2-24),l.lineTo(c-72,h/2-24),l.closePath(),l.fill())})}function Vv(){return Nt(1024,512,(n,e,t)=>{const i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#0b2a6f"),i.addColorStop(.45,"#7a3fb8"),i.addColorStop(.75,"#ff7a45"),i.addColorStop(1,"#ffd166"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="rgba(255,240,190,0.9)",n.beginPath(),n.arc(e*.72,t*.62,130,0,6.3),n.fill(),n.fillStyle="rgba(20,12,50,0.55)",n.beginPath(),n.moveTo(0,t),n.lineTo(0,t*.78),n.quadraticCurveTo(e*.2,t*.5,e*.45,t*.76),n.quadraticCurveTo(e*.65,t*.92,e,t*.66),n.lineTo(e,t),n.fill(),n.textAlign="left",n.fillStyle="#ffffff",n.font=`900 92px ${rr}`,n.fillText("DRIVING HORIZONS",46,110),n.font=`900 170px ${rr}`,n.fillStyle="#ffe08a",n.fillText("FRANCE",42,270),n.font=`700 34px ${Ii}`,n.fillStyle="rgba(255,255,255,0.9)",n.fillText("FESTIVAL DE LA LUMIÈRE  ·  LIVE NOW",48,330),n.fillStyle="#1d4ed8",n.fillRect(46,360,60,18),n.fillStyle="#f4f1e8",n.fillRect(106,360,60,18),n.fillStyle="#e63946",n.fillRect(166,360,60,18)})}function Hs({centerX:n,centerZ:e,width:t,depth:i,maxHeight:s,seed:r,rotY:a=0,snow:o=.62,cols:l=84,rows:c=14}){const h=new Gt(t,i,l,c);h.rotateX(-Math.PI/2);const u=h.attributes.position,d=new Float32Array(u.count*3),f=new Se,g=new Se(3820373),v=new Se(5660780),m=new Se(8354951),p=new Se(15791359),M=r*13.7;for(let w=0;w<u.count;w++){const A=u.getX(w),P=u.getZ(w),C=A/(t/2);let x=.5-P/i;const S=Math.pow(Math.max(0,1-C*C),.55),T=Et(.02,.42,x),I=1-Et(.86,1,x)*.25,N=An(A*.0016+M,3.7,5,2.05,.52),O=An(A*.006+M,x*2.2+8.3,4),H=Math.pow($e(N*1.25+O*.22-.22,0,1),1.25),X=.55+.45*An(A*9e-4+M*2.1,.9,3);let J=-18+s*S*X*T*I*(.25+H*1.35);J+=(An(A*.011+M,x*6+2,3)-.5)*36*S*T,u.setY(w,J);const D=$e(J/s,0,1.2);f.copy(g).lerp(v,Et(.1,.45,D)),f.lerp(m,Et(.38,.7,D)),D>o&&f.lerp(p,Et(o,o+.16,D)*(.65+.35*O)),f.lerp(new Se(12034446),Et(.3,.8,D)*.16),d[w*3]=f.r,d[w*3+1]=f.g,d[w*3+2]=f.b}h.setAttribute("color",new Ot(d,3)),h.computeVertexNormals();const y=new Mt({vertexColors:!0,roughness:1,metalness:0,flatShading:!0,envMapIntensity:.35}),_=new Xe(h,y);return _.position.set(n,0,e),_.rotation.y=a,_.matrixAutoUpdate=!1,_.updateMatrix(),_}function Wv(n){const e=new ln;e.add(Hs({centerX:-100,centerZ:-1960,width:5600,depth:1150,maxHeight:720,seed:3,snow:.58,cols:110,rows:18})),e.add(Hs({centerX:450,centerZ:-1780,width:3200,depth:800,maxHeight:470,seed:8,snow:.68,cols:70,rows:12})),e.add(Hs({centerX:-2080,centerZ:-100,width:3100,depth:950,maxHeight:460,seed:14,rotY:Math.PI/2,snow:.7})),e.add(Hs({centerX:2120,centerZ:100,width:3100,depth:950,maxHeight:430,seed:21,rotY:-Math.PI/2,snow:.72})),e.add(Hs({centerX:0,centerZ:2100,width:4600,depth:950,maxHeight:300,seed:27,rotY:Math.PI,snow:.95})),n.scene.add(e),n.mountains=e}class Xt{constructor(){this.buckets=new Map,this.stack=[new dt]}get current(){return this.stack[this.stack.length-1]}push(e,t,i,s=0,r=0,a=0){const o=new dt().compose(new U(e,t,i),new ti().setFromEuler(new nn(r,s,a,"YXZ")),new U(1,1,1));return this.stack.push(this.current.clone().multiply(o)),this}pop(){return this.stack.pop(),this}add(e,t,i=0,s=0,r=0,a=0,o=0,l=0){let c=t.index?t.toNonIndexed():t.clone();for(const d of Object.keys(c.attributes))["position","normal","uv"].includes(d)||c.deleteAttribute(d);c.attributes.uv||c.setAttribute("uv",new Ot(new Float32Array(c.attributes.position.count*2),2));const h=new dt().compose(new U(i,s,r),new ti().setFromEuler(new nn(a,o,l,"YXZ")),new U(1,1,1));c.applyMatrix4(h),c.applyMatrix4(this.current);let u=this.buckets.get(e);return u||(u=[],this.buckets.set(e,u)),u.push(c),t.dispose(),this}box(e,t,i,s,r=0,a=0,o=0,l=0,c=0,h=0){return this.add(e,new ii(t,i,s),r,a,o,l,c,h)}cyl(e,t,i,s,r,a=0,o=0,l=0,c=0,h=0,u=0){return this.add(e,new Pt(t,i,s,r),a,o,l,c,h,u)}cone(e,t,i,s,r=0,a=0,o=0,l=0,c=0,h=0){return this.add(e,new On(t,i,s),r,a,o,l,c,h)}sphere(e,t,i,s,r=0,a=0,o=0){return this.add(e,new Es(t,i,s),r,a,o)}build(e,t,{cast:i=!0,receive:s=!0,maxAnisotropy:r=8}={}){const a=[];for(const[o,l]of this.buckets){if(!l.length)continue;const c=l.length===1?l[0]:il(l,!1);if(!c){console.warn("merge failed",o);continue}const h=t[o];if(!h){console.warn("missing material",o);continue}const u=new Xe(c,h);u.castShadow=i&&!["glass","glassLit","lampGlow","water"].includes(o),u.receiveShadow=s,u.matrixAutoUpdate=!1,e.add(u),a.push(u),l.length>1&&l.forEach(d=>d.dispose())}return this.buckets.clear(),a}}function Xv(n,e,t){const i=new Ll;i.moveTo(-e/2,0),i.lineTo(e/2,0),i.lineTo(0,t),i.closePath();const s=new fa(i,{depth:n,bevelEnabled:!1});return s.translate(0,0,-n/2),s.rotateY(Math.PI/2),s}function qv(n,e,t){const i=new Ll;i.moveTo(-n/2,0),i.lineTo(n/2,0),i.lineTo(0,e),i.closePath();const s=new fa(i,{depth:t,bevelEnabled:!1});return s.translate(0,0,-t/2),s}function Kn(n,e,t,i,s,r,a,o,l,c=.55){n.add(t,Xv(i,s,l),r,a,o);const h=s/2+c,u=Math.hypot(h,l)+.15,d=Math.atan2(l,h);for(const f of[1,-1])n.box(e,i+c*2,.16,u,r,a+l/2+.02,o+f*(s/4+c/2),f*d,0,0);n.box(e,i+c*2+.1,.16,.3,r,a+l+.08,o)}function Yv(n){new Xt;const e=n.scene,t=n.materials,i=hn(101),s=n.routes.circuit,r=n.nearestOnRoute("circuit",10,118).idx,a=s.points[r],o=Math.atan2(s.tx[r],s.tz[r]),l=s.width/2,c=nt(a.x,a.z),h=new ln;h.position.set(a.x,c,a.z),h.rotation.y=o,e.add(h);const u=new Xt,d=l+1.35;for(const D of[-1,1])u.box("fabricNavy",.72,7.6,.72,D*d,3.8,0),u.box("fabricYellow",.78,.46,.78,D*d,.4,0),u.box("fabricRed",.78,.24,.78,D*d,.78,0),u.box("iron",1.25,.3,1.25,D*d,.15,0),u.box("lampGlow",.34,.14,.34,D*d,7.35,.38),u.box("lampGlow",.34,.14,.34,D*d,7.05,-.38),["fabricBlue","whiteFabric","fabricRed"].forEach((te,j)=>{for(const W of[.37,-.37])u.box(te,.76,1.15,.035,D*d,6+j*1.15-1.9,W)}),n.colliders.push({x:a.x+s.lx[r]*D*d,z:a.z+s.lz[r]*D*d,r:.75,kind:"gantry"});u.box("fabricNavy",d*2+.75,.62,.62,0,7.55,0),u.box("fabricYellow",d*2+.2,.13,.66,0,7.2,0);for(let D=-5;D<=5;D++)u.box("iron",.09,.86,.09,D*1.25,6.45,.28,0,0,(D%2?1:-1)*.62);u.box("iron",d*2-.5,.09,.09,0,6.1,.28),u.build(h,t,{cast:!0,receive:!1});const f=Gv({lines:[{text:"HORIZON FESTIVAL",size:118,weight:700,spacing:5,color:"#ffffff",font:rr,gap:2},{text:"DRIVING HORIZONS  ·  FRANCE  ·  VALLEY OF LIGHT",size:31,weight:800,color:"#ffd24a",font:Ii,spacing:2}],width:1280,height:220,bg:"#0b1326",stripe:!0,border:!1});f.anisotropy=8;const g=new Fn({map:f,color:new Se(1.35,1.3,1.2)}),v=new Gt(2*d-.55,2.02);for(const D of[1,-1]){const te=new Xe(v,g);te.position.set(0,5.4,D*.36),te.rotation.y=D===1?0:Math.PI,h.add(te)}const m=Nt(512,64,(D,te,j)=>{for(let xe=0;xe<24;xe++)for(let Te=0;Te<2;Te++)D.fillStyle=(xe+Te)%2?"#f4f1e8":"#11141a",D.fillRect(xe*te/24,Te*j/2,te/24,j/2)});m.wrapS=m.wrapT=xs,m.repeat.set(1,1);const p=new Xe(new Gt(s.width-.6,1.4),new Mt({map:m,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-4}));p.rotation.x=-Math.PI/2,p.position.set(0,.145,0),p.receiveShadow=!0,h.add(p);const M={x:10,z:54},y=nt(M.x,M.z),_=new Xt;_.push(M.x,y,M.z,0),_.box("fabricNavy",27,1.25,11.5,0,.62,0),_.box("woodDark",26.2,.16,10.6,0,1.3,0),_.box("fabricYellow",27.1,.18,.2,0,.52,5.82),_.box("fabricRed",27.1,.18,.2,0,.74,5.82);for(const D of[-12.8,12.8])for(const te of[-4.6,4.2]){_.box("iron",.36,10.2,.36,D,6.2,te);for(let j=0;j<5;j++)_.box("iron",.12,1.1,.12,D,2.3+j*2.05,te,0,0,(j%2?1:-1)*.75)}_.box("fabricNavy",28.2,.42,12.6,0,11.15,-.2,-.045,0,0),_.box("fabricYellow",28.4,.14,.25,0,10.93,6.02,-.045,0,0);for(let D=-6;D<=6;D++)_.box("iron",.1,.55,12,D*2.1,10.65,-.2);for(const D of[-10.6,10.6])_.box("iron",2,3.2,1.7,D,3,3.9),_.box("iron",2,3.2,1.7,D,3,-.1),_.cyl("iron",.5,.5,.2,14,D,3.6,4.78,Math.PI/2,0,0),_.cyl("iron",.36,.36,.2,14,D,2.5,4.78,Math.PI/2,0,0);for(let D=-5;D<=5;D++)_.box("lampGlow",.38,.38,.38,D*2.25,10.2,5.85),_.box("iron",.5,.26,.5,D*2.25,10.48,5.8);for(let D=0;D<4;D++)_.box("woodDark",8,.28,.55,0,1.12-D*.28,6.05+D*.52);_.pop(),_.build(e,t,{cast:!0,receive:!0});const w=Vv(),A=new Fn({map:w,color:new Se(1.55,1.42,1.3)}),P=new Xe(new Gt(18.4,9.2),A);P.position.set(M.x,y+6.55,M.z-4.2),e.add(P);const C=new Xe(new ii(19.3,10.1,.4),t.iron);C.position.set(M.x,y+6.55,M.z-4.45),C.castShadow=!0,e.add(C);for(const D of[-9,0,9])n.colliders.push({x:M.x+D,z:M.z,r:5.6,kind:"stage"});const x=new Xt;x.push(M.x,y,M.z,0);for(const D of[-14.4,14.4])x.box("fabricBlue",1.1,8.5,.16,D,5,-4.1),x.box("whiteFabric",1.1,8.5,.17,D,5,-4.02),x.box("fabricRed",1.1,8.5,.16,D+(D>0?1.1:-1.1),5,-4.1);x.pop(),x.build(e,t,{cast:!0,receive:!1});const S=[{x:-58,z:92,roof:"fabricRed",wall:"whiteFabric",s:3.6},{x:-92,z:68,roof:"fabricBlue",wall:"whiteFabric",s:3.4},{x:62,z:95,roof:"fabricYellow",wall:"whiteFabric",s:3.7},{x:92,z:70,roof:"fabricRed",wall:"whiteFabric",s:3.2},{x:-128,z:88,roof:"fabricYellow",wall:"whiteFabric",s:3.2}];for(const D of S){const te=nt(D.x,D.z),j=new Xt;j.push(D.x,te,D.z,i()*.5),j.box("stone",D.s*2+.3,.25,D.s*2+.3,0,.1,0);for(const W of[-1,1])for(const xe of[-1,1])j.cyl("whiteFabric",.06,.07,2.5,6,W*D.s,1.35,xe*D.s),j.box(D.wall,.06,2.1,D.s*2,W*D.s,1.15,0),j.box(D.wall,D.s*2,2.1,.06,0,1.15,xe*D.s);j.box(D.roof,D.s*2+.5,.18,D.s*2+.5,0,2.62,0),j.add(D.roof,new On(D.s*2.9,2.7,4),0,2.7+1.35,0,0,Math.PI/4,0),j.box("whiteFabric",D.s*1.1,.85,1.6,0,.65,0),j.box("fabricRed",2.6,.08,1.7,0,1.1,.05),j.pop(),j.build(e,t,{cast:!0,receive:!0}),n.colliders.push({x:D.x,z:D.z,r:D.s*.62,kind:"tent"})}const T=new Xt,I=s.count;for(let D=-22;D<=20;D+=6){const te=((r+D)%I+I)%I,j=s.points[te];for(const W of[-1,1]){if(Math.abs(D)<2)continue;const xe=l+2.9,Te=j.x+s.lx[te]*xe*W,ze=j.z+s.lz[te]*xe*W,De=nt(Te,ze);T.push(Te,De,ze,0),T.cyl("whiteFabric",.065,.085,6.4,6,0,3.2,0),T.sphere("gold",.12,8,6,0,6.48,0);const $=5.85;T.box("fabricBlue",.62,.95,.05,.38,$,0),T.box("whiteFabric",.62,.95,.05,1,$,0),T.box("fabricRed",.62,.95,.05,1.62,$,0),T.pop()}}T.build(e,t,{cast:!0,receive:!1});const N=new Xt;for(const D of[-16,-10,10,16]){const te=((r+D)%I+I)%I,j=s.points[te],W=nt(j.x,j.z)+6.05,xe=l+2.9,Te=j.x+s.lx[te]*xe,ze=j.z+s.lz[te]*xe,De=j.x-s.lx[te]*xe,$=j.z-s.lz[te]*xe,ne=["fabricBlue","whiteFabric","fabricRed","fabricYellow"],ve=13;for(let be=1;be<ve;be++){const Me=be/ve,We=Te+(De-Te)*Me,it=ze+($-ze)*Me,L=Math.sin(Me*Math.PI)*.85,se=W-L-.35;N.box(ne[be%ne.length],.52,.62,.035,We,se,it,0,Math.atan2(De-Te,$-ze),0)}for(let be=0;be<ve-1;be++){const Me=be/ve,We=(be+1)/ve,it=Te+(De-Te)*Me,L=ze+($-ze)*Me,se=W-Math.sin(Me*Math.PI)*.85,ie=Te+(De-Te)*We,Q=ze+($-ze)*We,ee=W-Math.sin(We*Math.PI)*.85,de=ie-it,oe=Q-L,pe=Math.hypot(de,oe);N.box("iron",.025,.025,pe,(it+ie)/2,(se+ee)/2+.05,(L+Q)/2,-.02,Math.atan2(de,oe),0)}}N.build(e,t,{cast:!1,receive:!1});const O=new Xt,H=148,X=132,J=nt(H,X);O.push(H,J,X,-1.2),O.cyl("whiteFabric",.11,.14,9.5,8,0,4.75,0),O.box("fabricNavy",.12,2.3,4.4,0,7.95,2.15,0,Math.PI/2,0),O.box("fabricBlue",.14,2.2,1.42,0,7.95,.75,0,Math.PI/2,0),O.box("whiteFabric",.14,2.2,1.42,0,7.95,2.17,0,Math.PI/2,0),O.box("fabricRed",.14,2.2,1.42,0,7.95,3.59,0,Math.PI/2,0),O.pop(),O.build(e,t,{cast:!0,receive:!1}),n.festival={stagePos:M,gantryPos:{x:a.x,z:a.z}}}function hi(n,e,t,i,s=1,r={}){const a=r.w??.95,o=r.h??1.45,l=r.shutter??"shutterBlue",c=r.lit?"glassLit":"glass",h=r.shutters!==!1,u=i+s*.03;if(n.box(c,a,o,.08,e,t,u),n.box("trim",a+.24,.11,.14,e,t+o/2+.07,u+s*.02),n.box("trim",a+.24,.11,.14,e,t-o/2-.07,u+s*.02),n.box("trim",.11,o+.1,.14,e-a/2-.07,t,u+s*.02),n.box("trim",.11,o+.1,.14,e+a/2+.07,t,u+s*.02),n.box("trim",.055,o,.12,e,t,u+s*.045),n.box("trim",a,.05,.12,e,t+o*.12,u+s*.045),h){const d=a*.46;for(const f of[-1,1])n.box(l,d,o+.12,.085,e+f*(a/2+d/2+.3),t,u+s*.025,0,0,0),n.box("iron",d*.8,.035,.03,e+f*(a/2+d/2+.3),t+o*.25,u+s*.075),n.box("iron",d*.8,.035,.03,e+f*(a/2+d/2+.3),t-o*.25,u+s*.075)}}function $v(n,e,t,i={}){const s=i.w??2.4,r=i.h??2,a=t+.03;n.box(i.lit===!1?"glass":"glassLit",s,r,.08,e,1.55,a),n.box("woodDark",s+.25,.16,.2,e,.5,a+.04),n.box("woodDark",s+.25,.14,.2,e,2.62,a+.04),n.box("woodDark",.13,r,.2,e-s/2-.06,1.55,a+.04),n.box("woodDark",.13,r,.2,e+s/2+.06,1.55,a+.04);const o=7,l=(s+.7)/o;for(let c=0;c<o;c++){const h=c%2===0?i.awningA??"fabricRed":i.awningB??"whiteFabric";n.box(h,l+.01,.07,1.9,e-(s+.7)/2+l*(c+.5),3.05,a+.85,.32,0,0)}}function sl(n,e){const{x:t,z:i,ry:s=0,w:r=11,d:a=9,h:o=7.2,floors:l=2,baseY:c,wall:h="wallCream",roof:u="roofTerracotta",shutter:d="shutterBlue",chimney:f=!0,door:g="doorGreen",litProb:v=.35,rng:m,shop:p=null,sign:M=null}=e,y=c??0;n.push(t,y,i,s),n.box("stone",r+.24,3.2,a+.24,0,-1.25,0),n.box(h,r,o,a,0,.3+o/2,0);const _=.3+o,w=2+(m?m()*.9:.4);if(Kn(n,u,h,r,a,0,_,0,w,.5),n.box("trim",r+.14,.18,a+.14,0,_-.04,0),f){const T=(m?m()-.5:.2)*r*.55;n.box("stone",.72,2.1,.72,T,_+w*.55+.55,-.35),n.box("stoneDark",.9,.18,.9,T,_+w*.55+1.62,-.35)}const A=o/l,P=r>11.5?3:2,C=P===3?[-r*.31,0,r*.31]:[-r*.25,r*.25],x=a/2,S=(m?m()-.5:-.2)*r*.25;n.box("trim",1.36,2.5,.14,S,1.55,x+.04),n.box(g,1.04,2.26,.1,S,1.44,x+.09),n.box("gold",.08,.08,.06,S+.32,1.48,x+.16),n.box("stone",1.6,.2,.55,S,.26,x+.3);for(let T=0;T<l;T++){const I=.3+A*(T+.5)+.28;for(let N=0;N<P;N++){if(T===0&&Math.abs(C[N]-S)<1.35)continue;const O=m?m()<v:!1;hi(n,C[N],I,x,1,{shutter:d,lit:O,w:.95,h:1.38})}if(T<2)for(const N of[-r*.24,r*.24]){const O=m?m()<v*.6:!1;hi(n,N,I,-a/2,-1,{shutter:d,lit:O,w:.9,h:1.3,shutters:!1})}}p&&$v(n,p.x??-r*.12,x,p);for(const T of[-1,1])for(let I=0;I<l;I++){const N=.3+A*(I+.5)+.28;for(const O of[-a*.2,a*.2]){const H=O,X=T*(r/2)+T*.03;n.box("glass",.08,1.25,.8,X,N,H),n.box("trim",.13,.09,.95,X+T*.01,N+.69,H),n.box("trim",.13,.09,.95,X+T*.01,N-.69,H),n.box(d,.075,1.33,.36,X+T*.04,N,H-.61),n.box(d,.075,1.33,.36,X+T*.04,N,H+.61)}}n.pop()}function ro(n,e,t,i,s,{bg:r="#1f3f7a",fg:a="#fff8e7",accent:o="#ffd24a",width:l=2.6,height:c=1.3,postH:h=3.4}={}){const u=new Xt,d=Zv(e,t);u.push(e,d,t,i),u.cyl("iron",.07,.09,h,8,-l/2-.15,h/2,0),u.box("iron",l+.5,.07,.07,0,h-.2,0),u.sphere("gold",.12,10,8,-l/2-.15,h+.08,0),u.pop(),u.build(n.scene,n.materials,{cast:!0,receive:!1});const f=Nt(768,384,(M,y,_)=>{M.fillStyle=r,M.fillRect(0,0,y,_),M.strokeStyle=o,M.lineWidth=12,M.strokeRect(10,10,y-20,_-20),M.strokeStyle="rgba(255,255,255,0.35)",M.lineWidth=3,M.strokeRect(26,26,y-52,_-52),M.textAlign="center",M.textBaseline="middle",M.fillStyle=a,M.font='700 104px "Bebas Neue", sans-serif',s.forEach((w,A)=>{M.font=A===0?`700 ${s.length>1?128:148}px "Bebas Neue", sans-serif`:'600 44px "Manrope", sans-serif',M.fillStyle=A===0&&s.length>1?a:o,M.fillText(w,y/2,s.length>1?A===0?_*.42:_*.76:_*.5)})}),g=new Mt({map:f,roughness:.55,metalness:.1,side:jt,emissive:16777215,emissiveMap:f,emissiveIntensity:.35}),v=new Xe(new Gt(l,c),g),m=Math.cos(i),p=Math.sin(i);v.position.set(e-p*.25,d+h-.85,t+m*.25),v.rotation.y=i,v.castShadow=!0,n.scene.add(v)}function Zv(n,e){return nt(n,e)}function Kv(){return Nt(512,512,(n,e,t)=>{const i=hn(303);n.fillStyle="#b8a487",n.fillRect(0,0,e,t);const s=8,r=8;for(let a=0;a<s;a++)for(let o=0;o<r+1;o++){const l=a%2*(e/r/2),c=o*e/r-l,h=a*t/s,u=165+Math.floor(i()*45);n.fillStyle=`rgb(${u+12},${u},${u-22})`,n.fillRect(c+2,h+2,e/r-4,t/s-4),n.fillStyle="rgba(255,240,210,0.12)",n.fillRect(c+4,h+4,e/r-8,3)}for(let a=0;a<9e3;a++)n.fillStyle=i()>.5?"rgba(70,55,40,0.16)":"rgba(255,240,215,0.12)",n.fillRect(i()*e,i()*t,1+i()*2,1+i()*2);for(let a=0;a<60;a++)n.fillStyle="rgba(92,105,58,0.18)",n.beginPath(),n.ellipse(i()*e,i()*t,4+i()*10,2+i()*5,i()*3,0,6.3),n.fill()},{repeat:!0})}function Jv(n,e,t,i,s){const r=nt(t,i);e.push(t,r,i,s),e.box("stone",13.2,3.4,20.4,0,-1.2,-1),e.box("wallBeige",12.4,9.2,19.6,0,4.6,-1),Kn(e,"roofTerracottaDark","wallBeige",12.4,19.6,0,9.2,-1,3.6,.5);for(const g of[-1,1])for(let v=0;v<5;v++)e.box("stone",.85,6.8,1,g*6.55,3.4,-9.2+v*4.1),e.box("stone",.6,1.8,.9,g*6.55,7.6,-9.2+v*4.1);for(const g of[-1,1])for(let v=0;v<4;v++){const m=-7.2+v*4.1;e.box(v%2?"glassLit":"glass",.1,2.6,.85,g*6.23,5.8,m),e.box("trim",.16,2.9,.14,g*6.25,5.8,m-.52),e.box("trim",.16,2.9,.14,g*6.25,5.8,m+.52)}const a=8.82;e.box("trim",2.9,3.9,.2,1,2.2,a),e.box("woodDark",2.2,3.5,.16,1,2.05,a+.1),e.box("gold",.12,.12,.08,1.55,2,a+.2),e.add("stone",new Pt(1.55,1.55,.32,18,1,!1,0,Math.PI),1,4.1,a+.02,Math.PI/2,Math.PI/2,0),e.cyl("trim",1.85,1.85,.16,24,1,7.4,a+.06,Math.PI/2,0,0),e.cyl("glassLit",1.42,1.42,.18,24,1,7.4,a+.11,Math.PI/2,0,0);for(let g=0;g<8;g++)e.box("stoneDark",.09,2.85,.1,1,7.4,a+.23,0,0,g*Math.PI/8),e.box("stoneDark",.09,2.85,.1,1,7.4,a+.24,0,0,g*Math.PI/8+Math.PI/2);const o=-6.9,l=6.2;e.box("stone",5.9,3.4,5.9,o,-1.2,l),e.box("wallBeige",5.2,19,5.2,o,9.5,l),e.box("trim",5.7,.42,5.7,o,18.85,l),e.box("trim",5.6,.3,5.6,o,13.2,l);for(const g of[-1,1])e.box("iron",1.3,2.7,.16,o+g*2.62,16.5,l),e.box("iron",.16,2.7,1.3,o,16.5,l+g*2.62),e.add("trim",new Pt(.65,.65,.18,14,1,!1,0,Math.PI),o+g*2.64,17.85,l,Math.PI/2,Math.PI/2,0),e.add("trim",new Pt(.65,.65,.18,14,1,!1,0,Math.PI),o,17.85,l+g*2.64,Math.PI/2,0,0);e.box("roofSlateDark",5.6,.35,5.6,o,19.15,l),e.add("roofSlate",new On(4.25,8.6,4),o,19.3+4.3,l,0,Math.PI/4,0),e.box("gold",.13,1.9,.13,o,28.3,l),e.box("gold",.8,.13,.13,o,28.55,l),e.sphere("gold",.25,10,8,o,27.5,l),e.pop();const c=Math.cos(s),h=Math.sin(s),u=(g,v)=>({x:t+g*c+v*h,z:i-g*h+v*c}),d=u(0,-1);n.colliders.push({x:d.x,z:d.z,r:9.2,kind:"church"});const f=u(o,l);n.colliders.push({x:f.x,z:f.z,r:3.8,kind:"tower"})}function jv(n,e,t,i){const s=nt(t,i);e.push(t,s,i,0),e.cyl("stone",3.15,3.3,.95,28,0,.45,0),e.cyl("stoneDark",3.4,3.4,.16,28,0,.08,0),e.cyl("stone",2.82,2.82,.2,28,0,.9,0),e.cyl("stone",.55,.75,2,12,0,1.65,0),e.cyl("stone",1.55,1.15,.4,20,0,2.75,0),e.cyl("stone",.3,.45,1.4,10,0,3.45,0),e.sphere("gold",.28,12,10,0,4.28,0),e.cyl("gold",.06,.1,.7,8,0,4.75,0),e.pop();const r=n.materials.water,a=new Xe(new Ss(2.86,32),r);a.rotation.x=-Math.PI/2,a.position.set(t,s+.97,i);const o=new Xe(new Ss(1.42,24),r);o.rotation.x=-Math.PI/2,o.position.set(t,s+2.98,i),n.scene.add(a,o),n.colliders.push({x:t,z:i,r:3.7,kind:"fountain"})}function Qv(n,e,t,i=0,s=4.6){const r=nt(e,t);n.push(e,r,t,i),n.cyl("iron",.07,.12,s,8,0,s/2,0),n.cyl("iron",.2,.28,.35,10,0,.17,0),n.box("iron",.9,.08,.08,.4,s-.1,0),n.box("iron",.3,.1,.3,.82,s-.25,0),n.box("lampGlow",.26,.46,.26,.82,s-.52,0),n.box("iron",.38,.08,.38,.82,s-.79,0),n.pop()}function e_(n){const e=new Xt,t=hn(4242),i=n.routes.grand,s=i.count,r=n.nearestOnRoute("grand",556,-155).idx,a=Math.max(1,Math.round(14.3/i.step)),o=["wallCream","wallOchre","wallRose","wallWhite","wallBeige","wallOchre"],l=["shutterBlue","shutterSage","shutterBlue","shutterRed","shutterLav","shutterSage"],c=["doorGreen","doorRed","wood","doorGreen"],h=["roofTerracotta","roofTerracottaDark","roofTerracotta","roofTerracotta"];n.materials.plaza=new Mt({map:Kv(),roughness:.9,metalness:0,envMapIntensity:.4}),n.materials.plaza.map.repeat.set(9,4.4);const u={x:481,z:-156.5},d=nt(u.x,u.z),f=new Xe(new Gt(96,44,1,1),n.materials.plaza);f.rotation.x=-Math.PI/2,f.position.set(u.x,d+.075,u.z),f.receiveShadow=!0,n.scene.add(f);let g=!1,v=!1;for(let M=0;M<46;M++){const _=((r+M*a)%s+s)%s,w=i.points[_],A=i.tx[_],P=i.tz[_],C=i.lx[_],x=i.lz[_],S=Math.atan2(A,P);if(w.x>562)continue;if(w.x<364)break;const T=w.x>431&&w.x<531;for(const I of[-1,1]){if(I===-1&&T||M%7===3&&I===1)continue;const O=10.2+t()*2.3,H=8.4+t()*1.4,X=t()>.72?3:2,J=X===3?8.6+t()*.5:6.2+t()*1,te=3.9+t()*.7+H/2,j=w.x+C*te*I,W=w.z+x*te*I,xe=S+(I===1?-Math.PI/2:Math.PI/2),Te=o[Math.floor(t()*o.length)],ze=l[Math.floor(t()*l.length)],De=h[Math.floor(t()*h.length)],$=c[Math.floor(t()*c.length)];let ne=null;!g&&w.x<442&&w.x>392?(ne={x:-O*.12,awningA:"fabricRed",awningB:"whiteFabric",w:3.6},g=!0):!v&&w.x>530&&w.x<560?(ne={x:O*.1,awningA:"fabricBlue",awningB:"whiteFabric",w:3.3},v=!0):t()<.18&&(ne={x:(t()-.5)*O*.25,awningA:t()>.5?"fabricYellow":"shutterSage",awningB:"whiteFabric",w:2.8}),sl(e,{x:j,z:W,ry:xe,w:O,d:H,h:J,floors:X,baseY:nt(j,W),wall:Te,roof:De,shutter:ze,door:$,rng:t,litProb:.42,shop:ne}),n.colliders.push({x:j,z:W,r:Math.max(O,H)*.47,kind:"house"})}}Jv(n,e,510.5,-148.5,.1),jv(n,e,479,-157.5);const m=[[442,-176,0],[466,-168,0],[494,-169,0],[520,-176,0],[447,-142,Math.PI],[469,-137,Math.PI],[514,-133,Math.PI],[538,-181,Math.PI/2],[414,-186,-Math.PI/2],[567,-166,.4],[386,-196,.2],[491,-186,Math.PI]];for(const[M,y,_]of m)Qv(e,M,y,_);for(let M=0;M<9;M++){const y=438+M*10.2;for(const _ of[-177.5,-135.2]){if(_<-170&&y>452&&y<470)continue;const w=nt(y,_);e.cyl("stoneDark",.2,.25,.85,8,y,w+.42,_),e.sphere("stoneDark",.24,8,6,y,w+.9,_)}}e.build(n.scene,n.materials,{cast:!0,receive:!0}),ro(n,439.5,-175.5,.06,["BOULANGERIE","ARTISAN · DEPUIS 1926"],{bg:"#173a6b",accent:"#ffd24a",postH:3.6}),ro(n,523.5,-175,-.06,["CAFÉ DE LA PLACE","CAFÉ · GLACES · APÉRO"],{bg:"#6a1c24",accent:"#ffe2a8",postH:3.6}),ro(n,577,-142,-.5,["LUMIÈRE-SUR-VALLÉE","Village fleuri · 1 240 hab."],{bg:"#f3efe2",fg:"#1b2a46",accent:"#1f4fd8",postH:2.9,width:3,height:1.3});const p=new Xt;for(const[M,y]of[[-10,-7],[10,-7],[-10,9],[10,9]]){const _=479+M,w=-157.5+y,A=nt(_,w);p.box("stone",2.4,.7,.9,_,A+.38,w),p.box("soil",2.15,.12,.68,_,A+.76,w);for(let P=0;P<7;P++)p.sphere(P%2?"flowerPurple":"flowerPink",.24,7,6,_-.85+P*.28,A+.95+P%3*.06,w+Math.sin(P*3)*.16)}p.build(n.scene,n.materials,{cast:!0,receive:!1}),n.villageInfo={plazaCenter:u,plazaY:d}}function t_(n,e,t,i,s=3.4){n.cyl("wood",.09,.12,1,6,e,i+.5,t),n.cone("hedge",.78,s,8,e,i+1+s/2,t),n.sphere("hedge",.5,8,6,e,i+1.05,t)}function sh(n,e,t,i){n.box("stone",13.4,.14,13.4,e,i+.12,t),n.box("hedge",13,.72,.52,e,i+.55,t-6.2),n.box("hedge",13,.72,.52,e,i+.55,t+6.2),n.box("hedge",.52,.72,12,e-6.2,i+.55,t),n.box("hedge",.52,.72,12,e+6.2,i+.55,t);for(const s of[1,-1])n.box("hedge",.44,.5,7.2,e,i+.42,t,0,0,s*.78),n.box("hedgeLight",.44,.5,7.2,e,i+.42,t,0,s*Math.PI/2,s*.78);for(const s of[-1,1])for(const r of[-1,1])n.box("flowerPurple",2.6,.28,2.6,e+s*3.2,i+.32,t+r*3.2,0,Math.PI/4,0),n.box("hedgeLight",.28,.5,5,e+s*3.45,i+.55,t,0,0,0);for(const s of[-1,1])for(const r of[-1,1])t_(n,e+s*5.3,t+r*5.3,i+.18,3.2);n.cyl("stone",.42,.3,.9,10,e,i+.7,t),n.sphere("flowerPink",.5,10,8,e,i+1.35,t)}function n_(n){const e=new Xt,t=hn(909),{x:i,z:s}=Be.chateau,r=-.12,a=nt(i,s),o=n.materials,l=(p=.45)=>t()<p;e.push(i,a,s,r),e.box("stone",76,3.4,16.4,0,-1.2,0),e.box("stone",76,.5,16.4,0,.55,0),e.box("trim",76.4,.16,16.8,0,.82,0),e.box("stone",13.5,.28,1.9,0,.66,8.75),e.box("stone",15.5,.28,1.6,0,.42,9.8),e.box("stone",18,.28,1.5,0,.18,10.8),e.box("trim",18.3,.09,.22,0,.36,10.1);const c=13.2;e.box("chateauStone",30,12.4,12,0,.8+6.2,-2),e.box("trim",30.3,.34,12.3,0,.8+.17,-2),e.box("trim",30.25,.32,12.25,0,c-.18,-2),Kn(e,"roofSlate","chateauStone",30,12,0,c,-2,4.8,.55);const h=10.8;for(const p of[-1,1])e.box("chateauStone",11,10,10,p*20.5,.8+5,-1.5),e.box("trim",11.2,.3,10.2,p*20.5,h-.15,-1.5),Kn(e,"roofSlateDark","chateauStone",11,10,p*20.5,h,-1.5,3.4,.5);const u=14;for(const p of[-1,1])e.box("chateauStone",10,13.2,12,p*30.8,.8+6.6,-1.2),e.box("trim",10.25,.34,12.25,p*30.8,u-.17,-1.2),Kn(e,"roofSlate","chateauStone",10,12,p*30.8,u,-1.2,4.4,.6);for(const p of[-1,1]){const M=p*37.2,y=1.6;e.cyl("chateauStone",3.2,3.55,15.2,18,M,.8+7.6,y),e.cyl("trim",3.55,3.55,.42,18,M,.92,y),e.cyl("trim",3.5,3.35,.4,18,M,15.95,y),e.cyl("roofSlateDark",3.95,3.55,.5,18,M,16.4,y),e.add("roofSlate",new On(4.15,7.2,18),M,16.65+3.6,y),e.sphere("gold",.3,12,10,M,23.95,y),e.cyl("gold",.05,.07,1,6,M,24.5,y);for(const[_,w]of[[5.4,!0],[9.4,!1],[13.2,!0]])hi(e,M-p*.35,_,y+3.3,1,{w:.85,h:1.6,shutters:!1,lit:w})}for(const p of[-8.3,-2.8,2.8,8.3])e.box("trim",1.05,.34,1.05,p,.97,5.3),e.cyl("chateauStone",.34,.4,9.9,14,p,.8+.34+4.95,5.3),e.box("trim",.98,.3,.98,p,11.2,5.3),e.box("trim",1.14,.18,1.14,p,11.43,5.3);e.box("chateauStone",21.4,.72,2.2,0,11.86,4.65),e.box("trim",21.8,.2,2.6,0,12.32,4.65),e.box("trim",21.7,.16,.3,0,13.22,5.8);for(let p=0;p<=20;p++)e.box("trim",.14,.72,.14,-10.2+p*1.02,12.82,5.8);for(const p of[-10.3,10.3])e.box("trim",.5,.95,.5,p,12.86,5.8);e.add("chateauStone",qv(19.2,3.3,.85),0,13.3,4.15);for(const p of[-1,1])e.box("trim",10.6,.24,1.05,p*4.72,14.88,4.15,0,0,-p*Math.atan2(3.3,9.6));e.box("trim",19.8,.3,1.05,0,13.34,4.15),e.cyl("gold",.78,.78,.2,24,0,14.62,4.66,Math.PI/2,0,0),e.add("gold",new Fi(.92,.1,8,28),0,14.62,4.72),e.sphere("gold",.34,12,10,0,14.62,4.8);const d=4.02;for(const p of[-12.2,12.2,-4.1,4.1])for(const[M,y,_]of[[3.6,2.5,.55],[8,2.5,.5],[11.1,1.35,.35]])hi(e,p,M,d,1,{w:p===4.1||p===-4.1?1.15:1.28,h:y,lit:l(_),shutter:"shutterBlue"});e.box("trim",3.5,4.5,.26,0,.8+2.3,d+.02),e.cyl("trim",1.75,1.75,.26,24,0,.8+4.55,d+.03,Math.PI/2,0,0),e.box("woodDark",2.7,4.1,.2,0,.8+2.1,d+.15),e.cyl("woodDark",1.35,1.35,.2,24,0,.8+4.15,d+.16,Math.PI/2,0,0),e.box("glassLit",1.2,1,.1,0,.8+5,d+.29),e.box("gold",.1,.55,.1,-.35,.8+2.15,d+.3),e.box("gold",.1,.55,.1,.35,.8+2.15,d+.3),e.box("trim",4.6,.3,.8,0,.8+6.38,d+.35);for(const p of[-1,1]){for(const M of[18.2,23])for(const[y,_]of[[3.8,.5],[8.1,.45]])hi(e,p*M,y,3.52,1,{w:1.1,h:2.25,lit:l(_),shutter:"shutterBlue"});for(const M of[28.2,33.2])for(const[y,_]of[[3.8,.5],[7.8,.45],[11.3,.35]])hi(e,p*M,y,4.82,1,{w:1.1,h:2.2,lit:l(_),shutter:"shutterBlue"})}for(const p of[-1,1])for(const M of[19.5,23])hi(e,p*M,4,-6.52,-1,{w:1,h:1.8,lit:l(.35),shutter:"shutterBlue",shutters:!1});for(const p of[-9.5,-3.2,3.2,9.5])e.box("chateauStone",2.2,2.1,2.4,p,c+2.1,1.55),Kn(e,"roofSlateDark","chateauStone",2.4,2.4,p,c+3.15,1.55,1.2,.3),hi(e,p,c+2.2,2.77,1,{w:.78,h:1.15,lit:l(.5),shutters:!1});for(const[p,M]of[[-11.5,-3.6],[11.5,-3.6],[0,-5.5]])e.box("chateauStone",1.15,3.1,1.15,p,c+5.2,M),e.box("trim",1.4,.24,1.4,p,c+6.82,M);for(const p of[-12.5,0,12.5]){const M=p===0?c+4.8:c+3.6;e.cyl("trim",.06,.08,4,6,p,M+2,-2),e.sphere("gold",.16,8,6,p,M+4.05,-2);const y=M+3.4;e.box("fabricBlue",.5,.8,.05,p+.32,y,-2),e.box("whiteFabric",.5,.8,.05,p+.82,y,-2),e.box("fabricRed",.5,.8,.05,p+1.32,y,-2)}sh(e,-27,24.5,.08),sh(e,27,24.5,.08);for(const p of[-1,1])e.box("stone",1.5,1.2,1.5,p*10.3,.62,11),e.box("trim",1.7,.16,1.7,p*10.3,1.26,11),e.cyl("stone",.55,.32,.9,12,p*10.3,1.8,11),e.sphere("flowerPink",.62,10,8,p*10.3,2.55,11),e.sphere("hedgeLight",.48,8,6,p*10.3+.35,2.35,11.25);for(const p of[-1,1]){e.box("stone",1.6,4.4,1.6,p*7.4,2.1,40),e.box("trim",1.9,.3,1.9,p*7.4,4.4,40),e.sphere("stone",.55,12,10,p*7.4,4.95,40),e.box("iron",.14,3,5.4,p*10.3,1.65,38.4,0,p*.7,0);for(let M=0;M<5;M++)e.box("iron",.08,3.2,.08,p*(8.3+M*.78),1.95,37+M*.86,0,p*.7,0)}e.pop(),e.build(n.scene,o,{cast:!0,receive:!0});const f=Math.cos(r),g=Math.sin(r),v=(p,M)=>({x:i+p*f+M*g,z:s-p*g+M*f});{const p=new Gt(35,34,14,12);p.rotateX(-Math.PI/2);const M=p.attributes.position,y=p.attributes.uv;for(let w=0;w<M.count;w++){const A=M.getX(w),C=M.getZ(w)+24.5,x=v(A,C);M.setXYZ(w,A,nt(x.x,x.z)+.085-a,C),y.setXY(w,A/9,C/9)}p.computeVertexNormals();const _=new Xe(p,o.gravel);_.position.set(i,a,s),_.rotation.y=r,_.receiveShadow=!0,n.scene.add(_)}const m=(p,M,y,_="chateau")=>{const w=v(p,M);n.colliders.push({x:w.x,z:w.z,r:y,kind:_})};m(0,-2,12.5),m(-19,-1.5,6.2),m(19,-1.5,6.2),m(-30.8,-1.2,6.4),m(30.8,-1.2,6.4),m(-37.2,1.6,4.1),m(37.2,1.6,4.1),m(-7.4,40,1.2),m(7.4,40,1.2),n.chateauInfo={x:i,z:s,ry:r,baseY:a}}function i_(n){const i=nt(-248,146),s=new Xt,r=n.materials;s.push(-248,i,146,.45),s.cyl("stone",2.5,3.3,2.4,18,0,.2,0),s.cyl("chateauStone",1.95,2.8,10.4,18,0,5.6,0),s.cyl("stoneDark",1.98,2.05,.35,18,0,4.7,0),s.cyl("stone",3.5,3.5,.16,20,0,4.9,0);for(let l=0;l<16;l++){const c=l/16*Math.PI*2;s.box("woodDark",.1,.9,.1,Math.cos(c)*3.35,5.35,Math.sin(c)*3.35)}s.add("wood",new Fi(3.35,.07,6,36),0,5.8,0,Math.PI/2,0,0),s.box("woodDark",1.35,2.4,.28,0,1.9,2.72),s.box("stone",1.7,.25,.5,0,.75,2.95);for(const[l,c,h]of[[0,7.3,2.32],[0,10.5,1.96]])s.box("glass",.7,1.05,.22,l,c,h),s.box("woodDark",.95,.14,.28,l,c+.6,h),s.box("woodDark",.95,.14,.28,l,c-.6,h);s.cyl("stoneDark",2.35,2.25,.4,18,0,10.9,0),s.add("roofTerracottaDark",new On(2.5,3.1,18),0,12.15,0),s.sphere("gold",.22,10,8,0,13.82,0),s.pop(),s.build(n.scene,r,{cast:!0,receive:!0});const a=new ln,o=new Xt;o.cyl("woodDark",.42,.5,1.4,10,0,0,-.4,Math.PI/2,0,0);for(let l=0;l<4;l++){const c=new Xt;c.cyl("woodDark",.14,.18,8.8,8,0,4.1,0),c.box("wood",1.55,5.3,.09,.95,4.75,.12);for(let h=0;h<6;h++)c.box("woodDark",1.7,.07,.12,.95,2.4+h*.95,.19);c.box("woodDark",.09,5.3,.12,.2,4.75,.19),c.box("woodDark",.09,5.3,.12,1.7,4.75,.19),c.pushes=null;for(const[h,u]of c.buckets)for(const d of u){d.rotateZ(l*Math.PI/2);let f=o.buckets.get(h);f||(f=[],o.buckets.set(h,f)),f.push(d)}c.buckets.clear()}o.build(a,n.materials,{cast:!0,receive:!1}),a.position.set(-248+Math.sin(.45)*2.6,i+11.5,146+Math.cos(.45)*2.6),a.rotation.y=.45,n.scene.add(a),n.animated.push(l=>{a.rotation.z-=l*.55}),n.colliders.push({x:-248,z:146,r:3.7,kind:"windmill"})}function s_(n){const e=new Xt,t=hn(5151),i={x:426,z:24,ry:.35};sl(e,{...i,w:17,d:10,h:8.2,floors:2,baseY:nt(i.x,i.z),wall:"wallBeige",roof:"roofTerracottaDark",shutter:"shutterSage",door:"doorGreen",rng:t,litProb:.5}),n.colliders.push({x:i.x,z:i.z,r:9.5,kind:"farmhouse"});const s={x:440,z:44,ry:.35},r=nt(s.x,s.z);e.push(s.x,r,s.z,s.ry),e.box("stone",8.3,3,15.3,0,-1.2,0),e.box("stone",8,6,15,0,3,0),Kn(e,"roofTerracotta","stone",8,15,0,6,0,3.4,.6),e.box("woodDark",3,3.8,.2,0,1.9,7.56),e.box("wood",3.4,.22,.26,0,3.86,7.62),e.box("wood",.22,3.8,.26,0,1.9,7.62),e.pop(),n.colliders.push({x:s.x,z:s.z,r:8.3,kind:"barn"});const a={x:44,z:238,ry:-.4};sl(e,{...a,w:15,d:9.2,h:7.6,floors:2,baseY:nt(a.x,a.z),wall:"wallOchre",roof:"roofTerracotta",shutter:"shutterBlue",door:"doorRed",rng:t,litProb:.45}),n.colliders.push({x:a.x,z:a.z,r:8.5,kind:"farmhouse"});const o={x:61,z:228,ry:-.4},l=nt(o.x,o.z);e.push(o.x,l,o.z,o.ry),e.box("stone",6.4,2.4,9.4,0,-1,0),e.box("wallBeige",6,4.4,9,0,2.2,0),Kn(e,"roofTerracottaDark","wallBeige",6,9,0,4.4,0,2.5,.5),e.box("woodDark",2.4,2.8,.18,0,1.4,4.56),e.pop(),n.colliders.push({x:o.x,z:o.z,r:5.5,kind:"shed"});const c={x:-396,z:66,ry:.35},h=nt(c.x,c.z);e.push(c.x,h,c.z,c.ry),e.box("stone",5.4,2.2,4.4,0,-1,0),e.box("stone",5,3.4,4,0,1.7,0),Kn(e,"roofTerracottaDark","stone",5,4,0,3.4,0,1.8,.4),e.box("woodDark",1.2,2,.16,.6,1,2.06),e.box("glass",.7,.8,.14,-1.2,2.1,2.06),e.pop(),n.colliders.push({x:c.x,z:c.z,r:3.4,kind:"cabanon"}),e.build(n.scene,n.materials,{cast:!0,receive:!0});const u=new Pt(.78,.78,1.3,14);u.rotateZ(Math.PI/2);const d=new Mt({color:14267228,roughness:.95,metalness:0}),f=[],g=[[52,258],[58,263],[34,254],[408,40],[415,48],[432,60],[100,231],[106,227],[-390,52],[-200,290],[180,350],[190,356],[300,400],[-50,300]];for(const[y,_]of g)f.push([y,_,t()*3]),f.push([y+1.2+t(),_+.9+t(),t()*3]);const v=new $h(u,d,f.length),m=new dt,p=new ti,M=new nn;f.forEach(([y,_,w],A)=>{M.set(0,w,0),p.setFromEuler(M),m.compose(new U(y,nt(y,_)+.76,_),p,new U(1,1,1)),v.setMatrixAt(A,m)}),v.castShadow=!0,v.receiveShadow=!0,n.scene.add(v)}function Vr(n,{x:e,z:t,alt:i,scale:s=1,seed:r=0,phase:a=0}){const o=new ln,l=Hv(r),c=new Mt({map:l,roughness:.65,metalness:0,envMapIntensity:.6}),h=new Xe(new Es(8.5,28,22),c);h.scale.set(1,1.22,1),h.position.y=2,h.castShadow=!1,o.add(h);const u=new Xe(new Pt(2.3,1.5,2.6,16,1,!0),new Mt({color:2828851,roughness:.8,side:jt}));u.position.y=-8.9,o.add(u);const d=new Xe(new Pt(.45,.3,.7,10),new Fn({color:new Se(4,1.8,.5)}));d.position.y=-10.3,o.add(d);const f=new Xe(new ii(2,1.5,2),new Mt({color:7227946,roughness:.9}));f.position.y=-12.2,f.castShadow=!1,o.add(f);const g=new kt,v=[];for(const[p,M]of[[-.85,-.85],[.85,-.85],[.85,.85],[-.85,.85]])v.push(p,-11.5,M,p*2,-8.1,M*2);g.setAttribute("position",new gt(v,3)),o.add(new Yf(g,new Zh({color:2760728})));const m=nt(e,t)+i;o.position.set(e,m,t),o.scale.setScalar(s),o.rotation.y=a,n.scene.add(o),n.animated.push((p,M,y)=>{o.position.y=m+Math.sin(M*.32+a)*1.7,o.position.x=e+Math.sin(M*.055+a)*9,o.position.z=t+Math.cos(M*.047+a*1.3)*7,o.rotation.y=a+Math.sin(M*.08+a)*.25})}function bi(n,e,t,i,s,r={}){const a=n.routes[e],l=n.nearestOnRoute(e,t[0],t[1]).idx,c=a.points[l],h=a.width/2+2.6,u=c.x+a.lx[l]*h*i,d=c.z+a.lz[l]*h*i,f=nt(u,d),g=Math.atan2(a.tx[l],a.tz[l]),v=ih(s,{bg:r.bg||"#1d4b8f",fg:r.fg||"#f7f3e8",border:r.border||"#f7f3e8",width:768,height:320,font:r.font||72,arrow:r.arrow??!1}),m=new Mt({map:v,roughness:.55,metalness:.1,side:jt}),p=r.w||2.7,M=r.h||1.12,y=new Xe(new Gt(p,M),m),_=g+Math.PI;y.position.set(u,f+2.7,d),y.rotation.y=_,y.castShadow=!0,n.scene.add(y);const w=new Xe(new Pt(.055,.07,2.8,8),n.materials.iron);if(w.position.set(u,f+1.4,d),w.castShadow=!0,n.scene.add(w),r.second){const A=ih(r.second,{bg:r.bg||"#1d4b8f",fg:r.fg||"#f7f3e8",border:r.border||"#f7f3e8",width:768,height:320,font:62,arrow:!0}),P=new Xe(new Gt(p,M),new Mt({map:A,roughness:.55,side:jt}));P.position.set(u,f+2.7+M+.12,d),P.rotation.y=_,P.castShadow=!0,n.scene.add(P)}}function r_(n){i_(n),s_(n),Vr(n,{x:-135,z:-25,alt:74,scale:.85,seed:0,phase:.2}),Vr(n,{x:-310,z:105,alt:112,scale:1.05,seed:1,phase:1.4}),Vr(n,{x:225,z:165,alt:88,scale:.95,seed:2,phase:2.2}),Vr(n,{x:-40,z:-360,alt:165,scale:1.1,seed:0,phase:3.1}),bi(n,"grand",[112,150],1,["LUMIÈRE-SUR-VALLÉE","CHÂTEAU D’AURORE · 2,4 km"],{second:["A7 · NICE","SORTIE 24"],arrow:!0}),bi(n,"circuit",[112,108],-1,["FESTIVAL DE LA LUMIÈRE","PLATEAU DE LAVANDE"],{bg:"#7c4a2b",arrow:!0,font:60}),bi(n,"hill",[63,-164],1,["MONT VENTOUX","BELVÉDÈRE · 2,5 km"],{bg:"#7c4a2b",arrow:!0,font:70}),bi(n,"grand",[250,205],-1,["CLOS DES LUMIÈRES","DÉGUSTATION · VISITES"],{bg:"#5b2b3a",font:64}),bi(n,"grand",[-388,-236],1,["CHÂTEAU D’AURORE","MONUMENT HISTORIQUE"],{bg:"#6b4a25",arrow:!0,font:64}),bi(n,"circuit",[-178,-45],-1,["LAC DES REFLETS","BASE NAUTIQUE · 900 m"],{bg:"#1f5d5a",arrow:!0,font:64}),bi(n,"grand",[470,-183],-1,["LUMIÈRE-SUR-VALLÉE","CENTRE HISTORIQUE"],{bg:"#7c4a2b",font:64})}function a_(){return Nt(32,256,(n,e,t)=>{const i=n.createLinearGradient(0,t,0,0);i.addColorStop(0,"rgba(255,255,255,0.95)"),i.addColorStop(.22,"rgba(255,255,255,0.5)"),i.addColorStop(.65,"rgba(255,255,255,0.14)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,t);for(let s=0;s<10;s++)n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(s*4+1,0,1,t)},{srgb:!1})}function o_(n){return Nt(1024,256,(e,t,i)=>{e.beginPath(),e.moveTo(44,18),e.lineTo(t-36-8,18),e.quadraticCurveTo(t-8,18,t-8,54),e.lineTo(t-8,i-18-36),e.quadraticCurveTo(t-8,i-18,t-36-8,i-18),e.lineTo(44,i-18),e.quadraticCurveTo(8,i-18,8,i-18-36),e.lineTo(8,54),e.quadraticCurveTo(8,18,44,18),e.closePath();const r=e.createLinearGradient(0,0,t,i);r.addColorStop(0,"rgba(8,14,28,0.94)"),r.addColorStop(1,"rgba(14,22,40,0.88)"),e.fillStyle=r,e.fill(),e.strokeStyle="rgba(255,255,255,0.16)",e.lineWidth=3,e.stroke(),e.fillStyle=n.accent,e.fillRect(30,36,16,i-72),e.textBaseline="middle",e.textAlign="left",e.font=`800 34px ${Ii}`,e.fillStyle=n.accent;try{e.letterSpacing="5px"}catch{}e.fillText(n.tag,72,78),e.font=`400 100px ${rr}`,e.fillStyle="#ffffff";try{e.letterSpacing="2px"}catch{}e.fillText(n.name.toUpperCase(),68,152),e.font=`700 30px ${Ii}`,e.fillStyle="rgba(255,255,255,0.62)";try{e.letterSpacing="2px"}catch{}e.fillText("DRIVE IN  ·  PRESS  E",72,214),e.fillStyle=n.accent,e.beginPath(),e.roundRect(t-170,48,110,110,22),e.fill(),e.fillStyle="#0a1020",e.font=`800 78px ${Ii}`,e.textAlign="center",e.fillText("E",t-115,106)})}function l_(){return Nt(256,256,(n,e,t)=>{const i=n.createRadialGradient(e/2,t/2,20,e/2,t/2,e/2);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.62,"rgba(255,255,255,0)"),i.addColorStop(.78,"rgba(255,255,255,0.75)"),i.addColorStop(.86,"rgba(255,255,255,0.2)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)},{srgb:!1})}function c_(n){n.eventMarkers={};const e=a_(),t=l_();for(const i of _n){const s=n.nearestOnRoute(i.route,i.startAnchor[0],i.startAnchor[1]),r=n.routes[i.route],a=r.points[s.idx],o=Math.atan2(r.tx[s.idx],r.tz[s.idx]),l=nt(a.x,a.z);n.eventStartInfo=n.eventStartInfo||{},n.eventStartInfo[i.id]={x:a.x,z:a.z,y:l,heading:o,idx:s.idx,cum:s.cum};const c=new ln;c.position.set(a.x,l+.08,a.z);const h=new Se(i.accent),u=new Fn({map:e,color:h.clone().multiplyScalar(2.2),transparent:!0,opacity:.62,blending:Di,depthWrite:!1,side:jt,fog:!1}),d=new Xe(new Pt(1.5,2.1,26,20,1,!0),u);d.position.y=13,d.renderOrder=5,c.add(d);const f=new Xe(new Gt(11,11),new Fn({map:t,color:h.clone().multiplyScalar(2),transparent:!0,opacity:.95,blending:Di,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-6}));f.rotation.x=-Math.PI/2,f.position.y=.05,f.renderOrder=4,c.add(f);const g=new Xe(new Fi(3.35,.075,8,56),new Fn({color:h.clone().multiplyScalar(2.8),transparent:!0,opacity:.85,blending:Di,depthWrite:!1,fog:!1}));g.rotation.x=Math.PI/2,g.position.y=.06,c.add(g);const v=o_(i),m=new ua({map:v,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1}),p=new wl(m);p.scale.set(12.2,3.05,1),p.position.y=7.6,p.renderOrder=8,c.add(p),n.scene.add(c),n.eventMarkers[i.id]={group:c,beam:d,ring:g,halo:f,label:p,color:h,baseY:l+.08}}}function h_(n){Yv(n),e_(n),n_(n),r_(n),c_(n)}const u_=n=>n.index?n.toNonIndexed():n;function Sn(n){let e=u_(n);for(const t of Object.keys(e.attributes))["position","normal","uv"].includes(t)||e.deleteAttribute(t);return e.attributes.uv||e.setAttribute("uv",new Ot(new Float32Array(e.attributes.position.count*2),2)),e}function Gs(n,e,t,i,s=null){const r=new $h(n,e,t.length),a=new dt,o=new ti,l=new nn,c=new U,h=new U;return t.forEach((u,d)=>{i(u,c,h,l,a,o),r.setMatrixAt(d,a),s&&r.setColorAt(d,s(u,d))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=!0,r.receiveShadow=!0,r}function f_(n){const e=hn(987654),t=Object.values(n.routes),i=[[426,24,26],[440,44,20],[44,238,24],[61,228,16],[-248,146,13],[-396,66,11],[-312,-352,72],[481,-156,0]],s=(x,S,T,I={})=>{if(Math.hypot(x,S)>1120||n.roadInfo(x,S).dist<5.75+T)return!1;for(const O of zn){const{u:H,v:X}=ma(O,x,S);if(Math.abs(H)<O.w/2+4&&Math.abs(X)<O.d/2+4)return!1}if(Math.hypot(x-Be.lake.x,S-Be.lake.z)<Be.lake.radius+6||Math.hypot(x-Be.village.x,S-Be.village.z)<118||Math.hypot(x- -15,S-28)<168)return!1;for(const[O,H,X]of i)if(X>0&&Math.hypot(x-O,S-H)<X)return!1;return!0},r=(x,S)=>{const T=t[Math.floor(e()*t.length)],I=Math.floor(e()*T.count),N=e()>.5?1:-1,O=T.width/2+x+e()*(S-x);return{x:T.points[I].x+T.lx[I]*O*N,z:T.points[I].z+T.lz[I]*O*N}},a=[],o=[],l=[],c=["#2f4a2a","#37552f","#2a4230","#3f5c33","#314d2c","#44603a"],h=["#4d6b35","#5b7a3b","#6b8742","#496334","#7a8c45","#58723a","#91933f"],u=["#b8862e","#c99536","#d1a03e","#a87a2b"],d=["#566b39","#6d7c43","#7f8548","#4a5e34","#9a8f50","#6f7f52"];let f=0;for(;o.length<235&&f++<12e3;){const x=e()<.48?r(5.5,24):{x:(e()*2-1)*1040,z:(e()*2-1)*1040};if(!s(x.x,x.z,4.2)||o.some(T=>Math.hypot(T.x-x.x,T.z-x.z)<5.5))continue;const S=e()<.14;o.push({x:x.x,z:x.z,s:.82+e()*.62,yScale:.86+e()*.38,rot:e()*6.28,palette:S?u:h})}for(const[x,S]of[[441,-150],[518,-169],[498,-136],[459,-135],[568,-150],[391,-181]])o.push({x,z:S,s:.95+e()*.18,yScale:.95,rot:e()*6.28,palette:h});for(let x=0;x<12;x++){const S=2.1+x*.37,T=Be.lake.radius+11+e()*9,I=Be.lake.x+Math.cos(S)*T,N=Be.lake.z+Math.sin(S)*T;s(I,N,3.5)&&o.push({x:I,z:N,s:.9+e()*.25,yScale:1.25+e()*.25,rot:e()*6.28,palette:e()>.5?u:h})}for(f=0;a.length<180&&f++<12e3;){let x;const S=e();if(S<.3)x=r(4.5,11);else if(S<.52){const T=zn[0],I=e()>.5?1:-1,N=(e()*2-1)*(T.w/2+14),O=I*(T.d/2+5+e()*16),H=Math.cos(T.rot),X=Math.sin(T.rot);x={x:T.x+N*H-O*X,z:T.z+N*X+O*H}}else x={x:(e()*2-1)*1040,z:(e()*2-1)*1040};s(x.x,x.z,3.2)&&(a.some(T=>Math.hypot(T.x-x.x,T.z-x.z)<3.2)||a.push({x:x.x,z:x.z,s:.72+e()*.55,yScale:.9+e()*.45,rot:e()*6.28}))}{const x=zn[0],S=Math.cos(x.rot),T=Math.sin(x.rot);for(let I=0;I<13;I++){const N=-x.w/2-4+I*(x.w+8)/12,O=-x.d/2-5.5+(e()-.5)*2.2;a.push({x:x.x+N*S-O*T,z:x.z+N*T+O*S,s:.82+e()*.3,yScale:1+e()*.3,rot:e()*6.28})}for(const[I,N]of[[x.w/2+5,x.d/2+4],[x.w/2+5,x.d/2+12],[-x.w/2-5,-x.d/2-5]])a.push({x:x.x+I*S-N*T,z:x.z+I*T+N*S,s:.86,yScale:1.1,rot:1})}{const x=n.routes.drive;for(let S=2;S<x.count-1;S+=3){const T=x.points[S];for(const I of[-1,1]){const N=7+S%2*.5,O=T.x+x.lx[S]*N*I,H=T.z+x.lz[S]*N*I;a.push({x:O,z:H,s:.62+e()*.12,yScale:.8+e()*.12,rot:e()*6.28})}}}{const{x,z:S,ry:T}=n.chateauInfo||{x:-312,z:-352,ry:-.12},I=Math.cos(T),N=Math.sin(T);for(const O of[-19.6,19.6])for(const H of[13,21.5,30,38])a.push({x:x+O*I+H*N,z:S-O*N+H*I,s:.66+e()*.1,yScale:.95+e()*.15,rot:e()*6.28})}for(f=0;l.length<420&&f++<9e3;){const x=e()<.45?r(3,18):{x:(e()*2-1)*1120,z:(e()*2-1)*1120};s(x.x,x.z,1.5)&&l.push({x:x.x,z:x.z,s:.6+e()*1.25,rot:e()*6.28})}const g=il([Sn(new On(1,4.6,7).translate(0,3.5,0)),Sn(new On(.78,3.4,7).translate(0,5.8,0)),Sn(new On(.5,2.5,7).translate(0,7.6,0)),Sn(new Pt(.55,.95,1.2,7).translate(0,1.4,0))]),v=Sn(new Pt(.16,.24,1.8,6).translate(0,.9,0)),m=il([Sn(new Ai(2.35,1).scale(1.15,.9,1.15).translate(0,5.25,0)),Sn(new Ai(1.75,1).scale(1.05,.92,1).translate(1.55,4.55,.45)),Sn(new Ai(1.65,1).scale(1.05,.88,1.1).translate(-1.45,4.65,-.55)),Sn(new Ai(1.5,1).translate(.15,6.65,-.3))]),p=Sn(new Pt(.25,.42,3.6,8).translate(0,1.8,0)),M=Sn(new Ai(.95,1).scale(1.15,.72,1.1).translate(0,.55,0)),y=new Mt({color:16777215,roughness:.94,metalness:0,envMapIntensity:.3}),_=new Mt({color:5192489,roughness:.95}),w=new Mt({color:16777215,roughness:1}),A=x=>nt(x.x,x.z),P=(x,S,T,I,N,O,H=0)=>{I.set(0,x.rot,0),O.setFromEuler(I),S.set(x.x,A(x)+H,x.z),T.set(x.s,x.s*(x.yScale||1),x.s),N.compose(S,O,T)};n.scene.add(Gs(g,y,a,P,x=>new Se(c[Math.floor(e()*c.length)]))),n.scene.add(Gs(v,_,a,(x,S,T,I,N,O)=>P(x,S,T,I,N,O,-.05),null)),n.scene.add(Gs(m,y,o,P,x=>new Se(x.palette[Math.floor(e()*x.palette.length)]))),n.scene.add(Gs(p,_,o,(x,S,T,I,N,O)=>P(x,S,T,I,N,O,-.05),null));const C=Gs(M,w,l,P,x=>new Se(d[Math.floor(e()*d.length)]));C.castShadow=!1,n.scene.add(C),n.treeCount=a.length+o.length}const d_=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,p_=`
precision highp float;
uniform vec3 sunDir;
uniform vec3 sunColor;
uniform vec3 zenith;
uniform vec3 horizon;
uniform vec3 groundCol;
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
    float cloud = smoothstep(0.50, 0.78, density);
    // wispy streaks higher up
    float streak = smoothstep(0.56, 0.8, fbm(vec2(cuv.x * 0.7 + wind.x, cuv.y * 2.6 + 4.0)));
    cloud = max(cloud, streak * 0.5 * smoothstep(0.6, 0.25, abs(h - 0.32)));
    vec3 cloudDark = vec3(0.46, 0.46, 0.62);
    vec3 cloudLit = vec3(1.34, 0.94, 0.70);
    vec3 ccol = mix(cloudDark, cloudLit, 0.35 + 0.65 * pow(sd, 2.2) + 0.35 * (density - 0.5));
    ccol += vec3(1.2, 0.58, 0.28) * pow(sd, 7.0) * 1.4;
    float fade = smoothstep(0.015, 0.17, h);
    col = mix(col, ccol, cloud * fade * 0.86);
  }

  // HDR sun disc
  float disc = smoothstep(0.99962, 0.99988, dot(dir, normalize(sunDir)));
  col += sunColor * disc;

  // Below horizon haze
  if (h < 0.0) {
    col = mix(horizon * 0.72, groundCol, smoothstep(0.0, -0.12, h));
  }
  gl_FragColor = vec4(col, 1.0);
}`;function rh(n){return new qt({uniforms:n,vertexShader:d_,fragmentShader:p_,side:Qt,depthWrite:!1,fog:!1})}class m_{constructor(e,t){this.scene=e,this.renderer=t,this.animated=[],this.colliders=[],this.routes={},this.sampleGrid=new Map,this.sunDir=new U(-.84,.205,.31).normalize(),this.rng=hn(20260714),this.textures=this.makeTextures(),this.materials=this.makeMaterials(),this.buildSkyAndLights(),this.buildTerrain(),this.buildRoads(),this.buildFields(),this.buildLake(),Wv(this),h_(this),f_(this),this.buildEnvironment()}makeTextures(){const e={};return e.asphalt=Dv(),e.gravel=Iv(),e.terrain=Uv(),e.terrain.repeat.set(96,96),e.lavender=Nv(),e.vineyard=Fv(),e.sunflower=Ov(),e.flare=kv(),e.smoke=Bv(),e.cloud=zv(),e}makeMaterials(){const e=s=>new Mt(s),t=s=>new hs(s),i={};return i.asphalt=e({map:this.textures.asphalt,roughness:.82,metalness:.02,envMapIntensity:.55}),i.gravel=e({map:this.textures.gravel,roughness:.95,metalness:0,envMapIntensity:.35}),i.shoulder=e({color:9403745,roughness:1,metalness:0}),i.terrain=e({map:this.textures.terrain,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.45}),i.lavender=e({map:this.textures.lavender,roughness:.96,metalness:0,envMapIntensity:.25}),i.vineyard=e({map:this.textures.vineyard,roughness:.96,metalness:0,envMapIntensity:.25}),i.sunflower=e({map:this.textures.sunflower,roughness:.95,metalness:0,envMapIntensity:.25}),i.wallCream=e({color:15786692,roughness:.92}),i.wallOchre=e({color:15122823,roughness:.92}),i.wallRose=e({color:15319980,roughness:.92}),i.wallWhite=e({color:15985369,roughness:.9}),i.wallBeige=e({color:14600612,roughness:.92}),i.chateauStone=e({color:15655624,roughness:.82,envMapIntensity:.5}),i.stone=e({color:11838860,roughness:.95}),i.stoneDark=e({color:8484202,roughness:.95}),i.roofTerracotta=e({color:12739389,roughness:.82,envMapIntensity:.35}),i.roofTerracottaDark=e({color:10899248,roughness:.85}),i.roofSlate=e({color:4346731,roughness:.62,metalness:.12,envMapIntensity:.8}),i.roofSlateDark=e({color:3095634,roughness:.6,metalness:.15,envMapIntensity:.8}),i.trim=e({color:16183263,roughness:.8}),i.wood=e({color:6044710,roughness:.85}),i.woodDark=e({color:3877405,roughness:.85}),i.doorGreen=e({color:3364938,roughness:.75}),i.doorRed=e({color:8007466,roughness:.75}),i.shutterBlue=e({color:4157344,roughness:.8}),i.shutterSage=e({color:7770492,roughness:.82}),i.shutterRed=e({color:10242621,roughness:.82}),i.shutterLav=e({color:8219299,roughness:.82}),i.iron=e({color:2106411,roughness:.42,metalness:.8,envMapIntensity:1}),i.gold=e({color:14856266,roughness:.25,metalness:.95,envMapIntensity:1.4}),i.glass=e({color:1450543,roughness:.12,metalness:.55,envMapIntensity:1.3}),i.glassLit=e({color:4927768,emissive:16757850,emissiveIntensity:2.8,roughness:.3}),i.lampGlow=e({color:16769184,emissive:16761962,emissiveIntensity:5,roughness:.4}),i.hedge=e({color:3099178,roughness:1}),i.hedgeLight=e({color:4744762,roughness:1}),i.whiteFabric=e({color:16117988,roughness:.8}),i.fabricBlue=e({color:2052056,roughness:.75}),i.fabricRed=e({color:14826556,roughness:.75}),i.fabricYellow=e({color:16764735,roughness:.7}),i.fabricNavy=e({color:1055283,roughness:.8}),i.water=t({color:1726064,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.9,envMapIntensity:1.5,side:jt}),i.water.normalMap=this.makeWaterNormal(),i.water.normalScale.set(.35,.35),i.water.normalMap.repeat.set(9,9),i.soil=e({color:7166529,roughness:1}),i.flowerPurple=e({color:8017352,roughness:.9,emissive:3808368,emissiveIntensity:.25}),i.flowerPink=e({color:14708891,roughness:.9}),i.slateBlue=e({color:5598088,roughness:.7}),i}makeWaterNormal(){return Nt(256,256,(e,t,i)=>{const s=hn(77);e.fillStyle="#8080ff",e.fillRect(0,0,t,i);for(let r=0;r<900;r++){const a=s()*t,o=s()*i,l=4+s()*16,c=e.createRadialGradient(a-l*.3,o-l*.3,0,a,o,l);c.addColorStop(0,"rgba(210,210,255,0.35)"),c.addColorStop(1,"rgba(128,128,255,0)"),e.fillStyle=c,e.fillRect(a-l,o-l,l*2,l*2)}},{repeat:!0,srgb:!1})}buildSkyAndLights(){const e={sunDir:{value:this.sunDir.clone()},sunColor:{value:new Se(38,26,13)},zenith:{value:new Se(.025,.105,.36)},horizon:{value:new Se(1.12,.58,.31)},groundCol:{value:new Se(.2,.16,.13)},cloudShift:{value:0}};this.skyUniforms=e,this.skyMat=rh(e),this.skyMesh=new Xe(new Es(4200,40,24),this.skyMat),this.skyMesh.frustumCulled=!1,this.skyMesh.renderOrder=-10,this.scene.add(this.skyMesh),this.scene.fog=new Tl(13081469,46e-5);const t=new Pd(10470655,7231035,.9);this.scene.add(t);const i=new Pc(16765088,3.7);i.castShadow=!0;const s=/SwiftShader|llvmpipe|Software/i.test(this.renderer.getContext().getParameter(this.renderer.getContext().RENDERER)||"");this.isSoftware=s,i.shadow.mapSize.set(s?1024:2048,s?1024:2048),i.shadow.camera.left=-62,i.shadow.camera.right=62,i.shadow.camera.top=62,i.shadow.camera.bottom=-62,i.shadow.camera.near=20,i.shadow.camera.far=520,i.shadow.bias=-35e-5,i.shadow.normalBias=.035,this.scene.add(i),this.scene.add(i.target),this.sun=i;const r=new Pc(8365823,.55);r.position.set(120,80,-160),this.scene.add(r);const a=new ua({map:this.textures.flare,color:new Se(2,1.3,.7),transparent:!0,blending:Di,depthWrite:!1,depthTest:!0,opacity:.9,fog:!1});this.flare=new wl(a),this.flare.scale.set(420,420,1),this.scene.add(this.flare)}buildEnvironment(){const e=new tl(this.renderer),t=new qh,i=rh({sunDir:{value:this.sunDir.clone()},sunColor:{value:new Se(60,42,22)},zenith:{value:this.skyUniforms.zenith.value.clone()},horizon:{value:this.skyUniforms.horizon.value.clone()},groundCol:{value:new Se(.1,.09,.07)},cloudShift:{value:0}}),s=new Xe(new Es(100,32,20),i);t.add(s);const r=new Xe(new Ss(120,24),new Fn({color:4997170}));r.rotation.x=-Math.PI/2,r.position.y=-4,t.add(r);const a=e.fromScene(t,.02,.1,500);this.scene.environment=a.texture,this.scene.environmentIntensity=.75,e.dispose(),i.dispose()}buildTerrain(){const e=Be.size,t=this.isSoftware?180:240,i=new Gt(e,e,t,t);i.rotateX(-Math.PI/2);const s=i.attributes.position,r=new Float32Array(s.count*3),a=new Se,o=new Se(7306813),l=new Se(9147723);new Se(10853204);const c=new Se(5992765),h=new Se(12165215),u=new Se(9207918),d=new Se(10129796),f=new Se(13679757),g=new Se(6706239),v=new Se;for(let p=0;p<s.count;p++){const M=s.getX(p),y=s.getZ(p),_=nt(M,y);s.setY(p,_);const w=An(M*.011+4,y*.011+9,3),A=An(M*.0038+1,y*.0038+2,3),P=pu(M*.06,y*.06);a.copy(o).lerp(l,Et(.3,.7,w)).lerp(c,Et(.35,.75,A)*.55),A>.58&&a.lerp(h,Et(.58,.78,A)*.55);const C=Lv(M,y);C&&(v.set(C.color),a.lerp(v,.82+(P-.5)*.14));for(const T of zn){const{u:I,v:N}=ma(T,M,y);if(Math.abs(I)<T.w/2+3&&Math.abs(N)<T.d/2+3){a.copy(g).lerp(o,.18);break}}const x=Math.hypot(M-Be.lake.x,y-Be.lake.z);x<Be.lake.radius+16&&a.lerp(f,(1-Et(Be.lake.radius-6,Be.lake.radius+16,x))*.9),a.lerp(v.set(9079386),Et(38,62,_)*.55),a.lerp(u,Et(62,88,_)*.7),a.lerp(d,Et(88,120,_)*.65);const S=.92+(An(M*.017+20,y*.017+5,2)-.5)*.28;r[p*3]=a.r*S*1.16,r[p*3+1]=a.g*S*1.16,r[p*3+2]=a.b*S*1.16}i.setAttribute("color",new Ot(r,3)),i.computeVertexNormals();const m=new Xe(i,this.materials.terrain);m.receiveShadow=!0,m.matrixAutoUpdate=!1,this.terrain=m,this.scene.add(m)}buildRoads(){for(const e of pa)this.createRoute(e)}createRoute(e){const t=e.points.map(([C,x])=>new U(C,0,x)),i=new jh(t,e.closed,"centripetal",.5),s=i.getLength(),r=Math.round(s/3.5),a=i.getSpacedPoints(r);e.closed&&a.pop();const o=[],l=[],c=[],h=[];let u=0;for(let C=0;C<a.length;C++){const x=a[C];C>0&&(u+=Math.hypot(x.x-a[C-1].x,x.z-a[C-1].z)),o.push(x.x),l.push(x.z),c.push(nt(x.x,x.z)),h.push(u)}let d=u;e.closed&&(d+=Math.hypot(a[0].x-a[a.length-1].x,a[0].z-a[a.length-1].z));const f=o.length,g=new Float32Array(f),v=new Float32Array(f),m=new Float32Array(f),p=new Float32Array(f);for(let C=0;C<f;C++){const x=e.closed?(C-1+f)%f:Math.max(0,C-1),S=e.closed?(C+1)%f:Math.min(f-1,C+1);let T=o[S]-o[x],I=l[S]-l[x];const N=Math.hypot(T,I)||1;T/=N,I/=N,g[C]=T,v[C]=I,m[C]=I,p[C]=-T}const M={id:e.id,name:e.name,closed:e.closed,width:e.width,surface:e.surface,points:a.map((C,x)=>({x:o[x],z:l[x],y:c[x]})),count:f,length:d,cum:h,tx:g,tz:v,lx:m,lz:p,step:d/f,curve:i};this.routes[e.id]=M;const y=24;for(let C=0;C<f;C++){const x=`${Math.floor(o[C]/y)},${Math.floor(l[C]/y)}`;let S=this.sampleGrid.get(x);S||(S=[],this.sampleGrid.set(x,S)),S.push(e.id,C)}const _=e.width/2,w=(C,x,S,T)=>{const I=e.closed?f+1:f,N=new Float32Array(I*2*3),O=new Float32Array(I*2*2),H=[];for(let D=0;D<I;D++){const te=D%f,j=o[te],W=l[te],xe=c[te]+x+(D===f&&e.closed?nt(j,W)-c[te]:0),Te=m[te],ze=p[te];N[D*6+0]=j+Te*C,N[D*6+1]=xe,N[D*6+2]=W+ze*C,N[D*6+3]=j-Te*C,N[D*6+4]=xe,N[D*6+5]=W-ze*C;const De=(h[te]+(D===f&&e.closed?d-h[te]:0))/T;if(O[D*4+0]=0,O[D*4+1]=De,O[D*4+2]=1,O[D*4+3]=De,D<I-1){const $=D*2,ne=D*2+1,ve=(D+1)*2,be=(D+1)*2+1;H.push($,ne,ve,ne,be,ve)}}const X=new kt;X.setAttribute("position",new Ot(N,3)),X.setAttribute("uv",new Ot(O,2)),X.setIndex(H),X.computeVertexNormals();const J=new Xe(X,S);return J.receiveShadow=!0,J.renderOrder=1,J},A=w(_+1.4,.055,this.materials.shoulder,10),P=w(_,.115,e.surface==="gravel"?this.materials.gravel:this.materials.asphalt,9);this.scene.add(A,P),M.roadMesh=P;for(let C=0;C<f;C++)c[C]+=.115;return M}buildFields(){for(const e of zn){const t=e.type==="vineyard",i=e.type==="lavender"?this.materials.lavender:t?this.materials.vineyard:this.materials.sunflower,s=new Gt(e.w-2,e.d-2,26,16);s.rotateX(-Math.PI/2);const r=s.attributes.position,a=s.attributes.uv,o=Math.cos(e.rot),l=Math.sin(e.rot);for(let h=0;h<r.count;h++){const u=r.getX(h),d=r.getZ(h),f=e.x+u*o+d*l,g=e.z-u*l+d*o;r.setY(h,nt(f,g)+.055),t?a.setXY(h,d/12,u/12):a.setXY(h,u/12,d/12)}s.computeVertexNormals();const c=new Xe(s,i);c.position.set(e.x,0,e.z),c.rotation.y=e.rot,c.receiveShadow=!0,this.scene.add(c),e.mesh=c}}buildLake(){const e=Be.lake,t=new Xe(new Ss(e.radius+6,72),this.materials.water);t.rotation.x=-Math.PI/2,t.position.set(e.x,-1.35,e.z),t.receiveShadow=!0,this.scene.add(t),this.lake=t,this.depth=0}roadInfo(e,t){const s=Math.floor(e/24),r=Math.floor(t/24);let a=null,o=1e12;for(let y=-2;y<=2;y++)for(let _=-2;_<=2;_++){const w=this.sampleGrid.get(`${s+y},${r+_}`);if(w)for(let A=0;A<w.length;A+=2){const P=this.routes[w[A]],C=w[A+1],x=P.points[C],S=e-x.x,T=t-x.z,I=S*S+T*T;I<o&&(o=I,a={r:P,i:C})}}if(!a)return{onRoad:!1,dist:999,route:null,idx:0,lateral:0,type:null};const{r:l,i:c}=a,h=l.points[c],u=Math.sqrt(o),d=e-h.x,f=t-h.z,g=d*l.lx[c]+f*l.lz[c],v=d*l.tx[c]+f*l.tz[c],m=l.width/2,p=u<=m+.9;let M=(l.cum[c]+v)/l.length;return l.closed&&(M=(M%1+1)%1),{onRoad:p,dist:u,route:l,idx:c,lateral:g,along:v,t:M,rawDist:u,heading:Math.atan2(l.tx[c],l.tz[c])}}nearestOnRoute(e,t,i,s=null,r=null){const a=this.routes[e],o=a.count;let l=0,c=o-1;if(s!=null)l=s-r,c=s+r;else{let M=0,y=1e12;for(let _=0;_<o;_+=6){const w=a.points[_],A=t-w.x,P=i-w.z,C=A*A+P*P;C<y&&(y=C,M=_)}l=M-8,c=M+8}let h=0,u=1e12;for(let M=l;M<=c;M++){let y=M;a.closed?y=(y%o+o)%o:y=Math.max(0,Math.min(o-1,y));const _=a.points[y],w=t-_.x,A=i-_.z,P=w*w+A*A;P<u&&(u=P,h=y)}const d=a.points[h],f=t-d.x,g=i-d.z,v=f*a.lx[h]+g*a.lz[h],m=f*a.tx[h]+g*a.tz[h];let p=a.cum[h]+m;return a.closed?p=(p%a.length+a.length)%a.length:p=$e(p,0,a.length),{idx:h,dist:Math.sqrt(u),lateral:v,cum:p,heading:Math.atan2(a.tx[h],a.tz[h]),route:a}}surfaceAtCar(e,t){const i=this.roadInfo(e,t);return i.onRoad?i.route.surface==="gravel"?{type:"gravel",grip:.9,drag:.35,rough:.85,onRoad:!0,route:i.route}:{type:"asphalt",grip:1,drag:0,rough:.12,onRoad:!0,route:i.route}:{...Pv(e,t),onRoad:!1}}update(e,t,i,s){this.skyMesh.position.copy(i.position),this.skyUniforms.cloudShift.value=t*.006,this.lake&&this.materials.water.normalMap.offset.set(t*.012,t*.007);for(const r of this.animated)r(e,t,i);s&&(this.sun.position.copy(s).addScaledVector(this.sunDir,260),this.sun.target.position.copy(s),this.sun.target.updateMatrixWorld())}}const Vs=new U;function pn(n,e,t,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Vs.copy(e),Vs[i]=0,Vs.normalize();const c=.5*a/(a+o),h=1-Vs.angleTo(n)/l;return Math.sign(Vs[t])===1?h*c:o/(a+o)+c+c*(1-h)}class Nl extends ii{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new U,c=new U,h=new U(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new U,m=.5/a;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[M+0]=pn(v,c,"z","y",r,i),f[M+1]=1-pn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[M+0]=1-pn(v,c,"z","y",r,i),f[M+1]=1-pn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[M+0]=1-pn(v,c,"x","z",r,e),f[M+1]=pn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),f[M+0]=1-pn(v,c,"x","z",r,e),f[M+1]=1-pn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),f[M+0]=1-pn(v,c,"x","y",r,e),f[M+1]=1-pn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[M+0]=pn(v,c,"x","y",r,e),f[M+1]=1-pn(v,c,"y","x",r,t);break}}static fromJSON(e){return new Nl(e.width,e.height,e.depth,e.segments,e.radius)}}function Ye(n,e,t,i=.08,s=4){return new Nl(n,e,t,s,i)}function Ve(n,e,t,i=0,s=0,r=0,a=0,o=0,l=0,c=!0){const h=new Xe(n,e);return h.position.set(i,s,r),h.rotation.set(a,o,l),h.castShadow=c,h.receiveShadow=!1,t.add(h),h}function g_({color:n=1525704,stripe:e=16052712,accent:t=14956335,plate:i="DH 512 · FR",simple:s=!1}={}){const r=new ln,a=new ln;a.position.y=0,r.add(a);const o=new hs({color:n,metalness:.66,roughness:.24,clearcoat:1,clearcoatRoughness:.045,envMapIntensity:1.5}),l=new hs({color:new Se(n).multiplyScalar(.55),metalness:.7,roughness:.3,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3}),c=new hs({color:e,metalness:.35,roughness:.3,clearcoat:.9,clearcoatRoughness:.08,envMapIntensity:1.2}),h=new hs({color:t,metalness:.4,roughness:.3,clearcoat:.9,envMapIntensity:1.2}),u=new Mt({color:855827,metalness:.5,roughness:.34,envMapIntensity:1.2}),d=new Mt({color:658189,metalness:.1,roughness:.66,envMapIntensity:.7}),f=new Mt({color:723724,metalness:0,roughness:.9}),g=new Mt({color:14278374,metalness:1,roughness:.12,envMapIntensity:1.8}),v=new Mt({color:1777188,metalness:.85,roughness:.3,envMapIntensity:1.3}),m=new Mt({color:13094101,metalness:.95,roughness:.2,envMapIntensity:1.6}),p=new Mt({color:14692907,metalness:.3,roughness:.4,emissive:3802628,emissiveIntensity:.4}),M=new hs({color:661282,metalness:.55,roughness:.045,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.9}),y=new Mt({color:15266559,emissive:13624575,emissiveIntensity:5.2,roughness:.25,metalness:.2}),_=new Mt({color:16777215,emissive:14478591,emissiveIntensity:6.5,roughness:.3}),w=new Mt({color:5899782,emissive:16718354,emissiveIntensity:2.6,roughness:.3}),A=new Mt({color:14540253,emissive:16777215,emissiveIntensity:.2,roughness:.3}),P=Nt(512,128,(W,xe,Te)=>{W.fillStyle="#f3f1ea",W.fillRect(0,0,xe,Te),W.strokeStyle="#20242c",W.lineWidth=8,W.strokeRect(6,6,xe-12,Te-12),W.fillStyle="#1b3fa0",W.fillRect(6,6,58,Te-12),W.fillStyle="#f3f1ea",W.font='700 34px "Manrope", sans-serif',W.textAlign="center",W.textBaseline="middle",W.fillText("F",35,Te/2+2),W.fillStyle="#15181d",W.font='800 72px "Manrope", sans-serif',W.fillText(i,xe/2+26,Te/2+4),W.fillStyle="#c02424",W.fillRect(xe-58,6,52,Te-12)}),C=new Mt({map:P,roughness:.55,metalness:.15});Ve(Ye(1.8,.22,4.3,.09,4),u,a,0,.36,0),Ve(Ye(1.91,.48,4.38,.19,6),o,a,0,.665,0),Ve(Ye(.12,.14,2.3,.05,3),u,a,.95,.4,0),Ve(Ye(.12,.14,2.3,.05,3),u,a,-.95,.4,0),Ve(Ye(1.84,.34,.62,.16,5),o,a,0,.67,2.05),Ve(Ye(1.66,.22,1.42,.11,5),o,a,0,.9,1.35,.035,0,0),Ve(Ye(.05,.025,1.28,.012,2),l,a,.36,1.012,1.32,.035,0,0),Ve(Ye(.05,.025,1.28,.012,2),l,a,-.36,1.012,1.32,.035,0,0),Ve(Ye(1.9,.065,.58,.03,3),u,a,0,.365,2.1),Ve(Ye(.22,.04,.34,.02,2),u,a,.91,.5,2.08),Ve(Ye(.22,.04,.34,.02,2),u,a,-.91,.5,2.08),Ve(Ye(1.02,.2,.1,.045,3),d,a,0,.59,2.325);for(let W=0;W<5;W++)Ve(Ye(.96,.018,.03,.005,2),u,a,0,.52+W*.035,2.38);Ve(Ye(.38,.16,.1,.04,3),d,a,.68,.63,2.31,0,.32,0),Ve(Ye(.38,.16,.1,.04,3),d,a,-.68,.63,2.31,0,-.32,0);const x=Ve(new Pt(.06,.06,.025,6),new Mt({color:15843662,metalness:.95,roughness:.22,envMapIntensity:1.6}),a,0,.775,2.365,Math.PI/2,0,0);x.castShadow=!1;for(const W of[1,-1])Ve(Ye(.46,.095,.16,.04,3),y,a,W*.6,.815,2.23,0,W*.26,W*-.1,!1),Ve(Ye(.3,.035,.07,.015,2),_,a,W*.63,.742,2.315,0,W*.26,W*-.08,!1),Ve(Ye(.07,.19,.08,.025,2),_,a,W*.83,.77,2.17,0,W*.4,0,!1),Ve(Ye(.36,.06,.12,.025,3),u,a,W*.6,.86,2.24,.02,W*.26,W*-.1);if(Ve(Ye(1.52,.46,2.02,.22,6),o,a,0,1.1,-.34),Ve(Ye(1.28,.11,1.42,.055,5),o,a,0,1.385,-.4),!s){Ve(Ye(1.43,.76,.055,.045,4),M,a,0,1.185,.635,-.86,0,0,!1),Ve(Ye(1.3,.6,.055,.045,4),M,a,0,1.22,-1.26,.98,0,0,!1);for(const W of[1,-1])Ve(Ye(.045,.29,1.36,.05,4),M,a,W*.752,1.205,-.3,0,0,W*-.12,!1),Ve(Ye(.06,.34,.1,.025,2),u,a,W*.765,1.19,-.36,0,0,W*-.12),Ve(Ye(.075,.075,1.32,.03,3),o,a,W*.655,1.415,-.42)}if(!s){for(const W of[1,-1])Ve(Ye(.2,.03,1.35,.012,2),c,a,W*.235,1.018,1.35,.035,0,0,!1),Ve(Ye(.2,.025,1.34,.012,2),c,a,W*.235,1.447,-.4,0,0,0,!1),Ve(Ye(.2,.03,.9,.012,2),c,a,W*.235,.94,-1.72,.07,0,0,!1);for(const W of[1,-1])Ve(Ye(.03,.055,.36,.012,2),c,a,W*.958,.78,-.92,0,0,0,!1),Ve(Ye(.03,.055,.2,.012,2),h,a,W*.958,.73,-.96,0,0,0,!1);for(const W of[1,-1])Ve(Ye(.32,.09,.06,.03,2),u,a,W*.97,1,.46),Ve(Ye(.2,.13,.16,.05,3),o,a,W*1.08,1.035,.48);for(const W of[1,-1])Ve(Ye(.035,.035,.24,.012,2),u,a,W*.958,.9,-.2),Ve(Ye(.07,.34,.05,.02,2),u,a,W*.77,.96,.62,-.55,0,0)}Ve(Ye(1.79,.2,1.15,.1,4),o,a,0,.915,-1.64,-.025,0,0),Ve(Ye(1.68,.06,.36,.03,3),u,a,0,1.085,-2.08,.12,0,0);for(const W of[1,-1])Ve(Ye(.065,.19,.24,.025,2),u,a,W*.64,1.005,-2.08),Ve(Ye(.045,.11,.38,.02,2),h,a,W*.86,1.085,-2.08,.12,0,0);Ve(Ye(1.84,.32,.32,.13,4),l,a,0,.58,-2.1),Ve(Ye(1.56,.18,.28,.05,3),u,a,0,.41,-2.1);for(let W=-3;W<=3;W++)Ve(Ye(.045,.2,.36,.015,2),u,a,W*.2,.38,-2.16);for(const W of[1,-1])Ve(new Pt(.075,.085,.26,16,1,!0),g,a,W*.46,.47,-2.23,Math.PI/2,0,0),Ve(new Pt(.058,.07,.12,16),d,a,W*.46,.47,-2.25,Math.PI/2,0,0);Ve(Ye(1.5,.075,.09,.03,3),w,a,0,.855,-2.285,0,0,0,!1);for(const W of[1,-1])Ve(Ye(.1,.22,.09,.035,3),w,a,W*.73,.78,-2.27,0,W*-.25,.15,!1),Ve(Ye(.16,.06,.07,.02,2),A,a,W*.42,.66,-2.295,0,0,0,!1);Ve(new Gt(.6,.15),C,a,0,.655,-2.321,0,Math.PI,0,!1);for(const W of[1,-1])for(const xe of[1.36,-1.36])Ve(Ye(.2,.28,1.02,.11,4),o,a,W*.925,.72,xe),Ve(Ye(.24,.42,.86,.16,4),d,a,W*.9,.46,xe);const S=[],T=.35,I=.28,N=new Pt(T,T,I,28,1,!1);N.rotateZ(Math.PI/2);const O=new Fi(T-.055,.052,8,30);O.rotateY(Math.PI/2);const H=new Pt(.25,.25,I+.014,24,1,!0);H.rotateZ(Math.PI/2);const X=new Pt(.252,.252,.035,24);X.rotateZ(Math.PI/2);const J=new Fi(.252,.022,8,30);J.rotateY(Math.PI/2);const D=new Pt(.07,.075,.06,14);D.rotateZ(Math.PI/2);const te=Ye(.05,.425,.058,.018,2),j=(W,xe,Te)=>{const ze=new ln;ze.position.set(W,T,xe),r.add(ze);const De=new ln;ze.add(De);const $=new Xe(N,f);$.castShadow=!0,De.add($);for(const it of[-1,1]){const L=new Xe(O,f);L.position.x=it*(I/2-.018),De.add(L)}const ne=new Xe(H,v);ne.castShadow=!1,De.add(ne);const ve=new Xe(X,v);ve.position.x=Te*.129,De.add(ve);const be=new Xe(J,g);be.position.x=Te*.146,De.add(be);const Me=new Xe(D,g);Me.position.x=Te*.155,De.add(Me);for(let it=0;it<5;it++){const L=it*Math.PI*2/5,se=new Xe(te,m);se.position.set(Te*.152,Math.cos(L)*.137,Math.sin(L)*.137),se.rotation.x=-L,De.add(se);for(const ie of[-1,1]){const Q=new Xe(te,m),ee=L+ie*.15;Q.position.set(Te*.145,Math.cos(ee)*.13,Math.sin(ee)*.13),Q.rotation.x=-ee,Q.scale.set(.7,.78,.8),De.add(Q)}}const We=new Xe(Ye(.075,.17,.11,.03,2),p);return We.position.set(Te*.09,.04,-.165),ze.add(We),S.push({pivot:ze,spin:De,outer:Te,front:xe>0}),ze};return j(.865,1.36,1),j(-.865,1.36,-1),j(.865,-1.36,1),j(-.865,-1.36,-1),{root:r,body:a,wheels:S,mats:{paint:o,tailMat:w,reverseMat:A,headMat:y,drlMat:_,glass:M,accentMat:h},dims:{length:4.62,width:1.98,height:1.46}}}const vu={wheelbase:2.72,a:1.24,b:1.48,muFront:1.34,muRear:1.38,topSpeed:64,gearTopKmh:[52,88,126,164,202,252]},Wr=vu.gearTopKmh;class v_{constructor(){this.x=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.speed=0,this.vLong=0,this.vLat=0,this.gear=1,this.rpm=950,this.shiftTimer=0,this.throttle=0,this.brake=0,this.handbrake=0,this.steerInput=0,this.longAccel=0,this.latAccel=0,this.bodyPitch=0,this.bodyRoll=0,this.slipAngle=0,this.slipRear=0,this.slipFront=0,this.drifting=!1,this.driftIntensity=0,this.tireSmoke=0,this.wheelSpin=0,this.onRoad=!1,this.surface={type:"asphalt",grip:1,drag:0,rough:0},this.reverse=!1,this.airTime=0}reset(e,t,i){this.x=e,this.z=t,this.yaw=i,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.speed=0,this.vLong=0,this.vLat=0,this.gear=1,this.rpm=950,this.shiftTimer=0,this.throttle=0,this.brake=0,this.handbrake=0,this.steerInput=0,this.longAccel=0,this.latAccel=0,this.bodyPitch=0,this.bodyRoll=0,this.slipAngle=0,this.slipRear=0,this.slipFront=0,this.drifting=!1,this.driftIntensity=0,this.tireSmoke=0,this.wheelSpin=0}step(e,t,i,s){if(e=Math.min(e,.05),e<=0)return;s||(s={gx:0,gz:0}),s.gx=s.gx||0,s.gz=s.gz||0;const r=vu;this.surface=i;const a=i.grip??1,o=$e(t.throttle||0,0,1),l=$e(t.brake||0,0,1),c=$e(t.handbrake||0,0,1),h=$e(t.steer||0,-1,1);this.throttle=Ut(this.throttle,o,10,e),this.brake=Ut(this.brake,l,14,e),this.handbrake=Ut(this.handbrake,c,16,e),this.steerInput=h;const u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=Math.cos(this.yaw),g=-Math.sin(this.yaw);let v=this.vx*u+this.vz*d,m=this.vx*f+this.vz*g;const p=Math.hypot(v,m),M=.56/(1+p*.052)+.028,y=h*M,_=Math.abs(y)<Math.abs(this.steer)?5.4:3.9;this.steer+=$e(y-this.steer,-_*e,_*e);const w=Math.abs(v)*3.6;this.shiftTimer>0&&(this.shiftTimer-=e),this.gear<6&&w>Wr[this.gear-1]-2&&o>.25?(this.gear++,this.shiftTimer=.16):this.gear>1&&w<Wr[this.gear-2]-12&&(this.gear--,this.shiftTimer=.1);const A=this.gear===1?0:Wr[this.gear-2]-8,P=Wr[this.gear-1];let C=950+$e((w-A)/(P-A),0,1.08)*6500;p<3&&(C=950+o*2400),w>250&&(C=7600*$e(w/255,.9,1.02)),this.rpm=Ut(this.rpm,$e(C,900,7900),9,e);const x=$e(Math.abs(v)/(r.topSpeed*1.12),0,1);let S=o*12.4*Math.pow(1-x,.72);o<.05&&Math.abs(v)>.5&&(S-=Math.sign(v)*.85),this.shiftTimer>0&&(S*=.25);let T=0,I=0,N=!1;l>.01&&(v>.45?T=l*16.5:v>-13&&o<.2?(I=-l*5.8,N=!0):v<=-.45&&(T=-l*13)),o>.01&&v<-.5&&(T=-o*12,S=0,I=0),this.reverse=N||v<-.3&&l>.1;const O=$e(this.longAccel/9.81,-1.15,1.15),H=$e(.5-O*.105,.24,.76),X=1-H,J=r.muFront*H*9.81*a,D=r.muRear*X*9.81*a;if(S>0){const R=D*.94;S>R?(this.wheelSpin=$e((S-R)/5,0,1),S=R):this.wheelSpin=Ut(this.wheelSpin,0,5,e)}else this.wheelSpin=Ut(this.wheelSpin,0,4,e);const te=.016+(i.drag||0)*.035;let j=S+I-Math.sign(v)*T;c>.05&&Math.abs(v)>.2&&(j-=Math.sign(v)*c*5.2),j-=48e-5*v*Math.abs(v),j-=te*v,j-=Math.sign(v)*(.16+(i.drag||0)*.26)*$e(Math.abs(v)/.8,0,1);const W=s.gx*u+s.gz*d,xe=Math.abs(v)+.75,Te=v>=0?1:-1,ze=Math.atan2(m+this.yawRate*r.a,xe)-this.steer*Te,De=Math.atan2(m-this.yawRate*r.b,xe);this.slipFront=ze,this.slipRear=De;const $=$e(Math.abs(S-Math.sign(v)*(T*.35+c*4))/Math.max(D,1),0,1.15);let ne=D*Math.sqrt(Math.max(.1,1-.78*$*$));c>.05&&(ne*=At(1,.3,c)),ne*=this.rearGripMul??1,i.grip<.8&&(ne*=.97);const ve=J*Math.sqrt(Math.max(.2,1-.28*$e(T*.55/Math.max(J,1),0,1)**2)),be=Et(.2,2.6,p);let Me=$e(-82*ze,-ve,ve)*be,We=$e(-98*De,-ne,ne)*be;N&&(Me=-Me*.7,We=-We*.7);const it=Me*Math.cos(this.steer)+We;let L=u*j+f*it-9.81*s.gx*.92,se=d*j+g*it-9.81*s.gz*.92;Math.abs(v)<.4&&o<.02&&l>.02&&Math.abs(T)>Math.abs(-9.81*W)*1.2&&(L=0,se=0),this.vx+=L*e,this.vz+=se*e,Math.hypot(this.vx,this.vz)<.06&&o<.02&&(this.vx=0,this.vz=0);const Q=(r.a*Me*Math.cos(this.steer)-r.b*We)/(r.a*r.a+r.b*r.b);this.yawRate+=Q*e,this.yawRate*=Math.exp(-(.35+(i.type==="grass"?.5:0))*e);const ee=1-Et(2.5,9,p);if(ee>0&&!this.drifting){const R=v/r.wheelbase*Math.tan(this.steer);this.yawRate=At(this.yawRate,R,ee*.2)}this.yawRate=$e(this.yawRate,-2.7,2.7),this.yaw+=this.yawRate*e,this.x+=this.vx*e,this.z+=this.vz*e,this.vLong=this.vx*u+this.vz*d,this.vLat=this.vx*f+this.vz*g,this.speed=Math.hypot(this.vx,this.vz),this.slipAngle=Math.atan2(this.vLat,Math.abs(this.vLong)+.4),this.longAccel=Ut(this.longAccel,this.vLong>.2?L*u+se*d:j,6,e),this.latAccel=Ut(this.latAccel,it,7,e);const de=this.speed>6.5&&Math.abs(this.slipAngle)>.115&&(Math.abs(this.yawRate)>.14||c>.25);this.drifting=de,this.driftIntensity=de?$e((Math.abs(this.slipAngle)-.08)/.55,0,1.5)*$e(this.speed/16,.2,1.25):0;const oe=Math.max(Math.abs(De)-.13,0)+Math.max(Math.abs(ze)-.16,0)*.6,pe=c>.4&&this.speed>4?.35:0;this.tireSmoke=$e(oe*3.2+pe+this.wheelSpin*.55,0,1),this.screech=$e(oe*4.2+pe*.8,0,1);const Qe=$e(-this.longAccel*.0065,-.06,.07),Ke=$e(this.latAccel*.0075,-.085,.085);this.bodyPitch=Ut(this.bodyPitch,Qe,7,e),this.bodyRoll=Ut(this.bodyRoll,Ke,7,e)}}class _u{constructor(e,t={}){this.physics=new v_,this.model=g_(t),this.root=this.model.root,this.scene=e,e.add(this.root),this.wheelSpin=0,this.bodyY=0,this.isPlayer=t.isPlayer!==!1,this.simple=!!t.simple}reset(e,t,i){this.physics.reset(e,t,i),this.sync(0,!0)}sync(e,t=!1){const i=this.physics,s=nt(i.x,i.z);this.root.position.set(i.x,s+(this.yOffset??.015),i.z),this.root.rotation.y=i.yaw;const r=this.model.body;r.rotation.x=Ut(r.rotation.x,i.bodyPitch,14,e||1),r.rotation.z=Ut(r.rotation.z,i.bodyRoll,14,e||1);const a=-Math.abs(i.longAccel)*.0022-Math.abs(i.latAccel)*.0012;this.bodyY=Ut(this.bodyY,a,8,e||1),r.position.y=this.bodyY+.012,this.wheelSpin+=i.vLong/.35*(e||0)*(1+i.wheelSpin*.6),this.wheelSpin>Math.PI*200&&(this.wheelSpin-=Math.PI*200);for(const c of this.model.wheels)c.front&&(c.pivot.rotation.y=i.steer*.92),c.spin.rotation.x=this.wheelSpin*(c.front?1:1+i.wheelSpin*.5),c.front&&(c.pivot.rotation.z=-i.bodyRoll*.4);const o=this.model.mats,l=i.brake>.08&&i.vLong>.3;o.tailMat.emissiveIntensity=l?9:2.8,o.reverseMat.emissiveIntensity=i.vLong<-.25?4:.15}get pos(){return this.physics}}class __{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.volume=.8}init(){if(this.ready){this.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{const t=new e;this.ctx=t;const i=t.createGain();i.gain.value=this.volume,i.connect(t.destination),this.master=i;const s=t.createGain();s.gain.value=0;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=700,r.Q.value=3.5;const a=t.createWaveShaper(),o=new Float32Array(1024);for(let d=0;d<1024;d++){const f=d/512-1;o[d]=Math.tanh(f*2.2)*.8}a.curve=o,r.connect(a),a.connect(s),s.connect(i);const l=(d,f,g=0)=>{const v=t.createOscillator();v.type=d,v.detune.value=g;const m=t.createGain();return m.gain.value=f,v.connect(m),m.connect(r),v.start(),{o:v,g:m}};this.osc1=l("sawtooth",.55),this.osc2=l("square",.3,-1400),this.osc3=l("sawtooth",.22,1200),this.osc4=l("sine",.5,0),this.engineGain=s,this.engineFilter=r;const c=t.createBuffer(1,t.sampleRate*2,t.sampleRate),h=c.getChannelData(0);for(let d=0;d<h.length;d++)h[d]=Math.random()*2-1;this.noiseBuf=c;const u=(d,f,g,v)=>{const m=t.createBufferSource();m.buffer=c,m.loop=!0;const p=t.createBiquadFilter();p.type=d,p.frequency.value=f,p.Q.value=g;const M=t.createGain();return M.gain.value=v,m.connect(p),p.connect(M),M.connect(i),m.start(),{src:m,f:p,g:M}};this.squeal=u("bandpass",2e3,7,0),this.wind=u("lowpass",520,.8,0),this.rumble=u("lowpass",150,1,0),this.ready=!0}catch(t){console.warn("Audio init failed",t)}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:this.volume,this.ctx.currentTime,.05)}update({rpm:e=950,throttle:t=0,speed:i=0,screech:s=0,offroad:r=0,active:a=!0,gear:o=1}){if(!this.ready)return;const l=this.ctx,c=l.currentTime;if(!a){this.engineGain.gain.setTargetAtTime(0,c,.15),this.squeal.g.gain.setTargetAtTime(0,c,.1),this.wind.g.gain.setTargetAtTime(0,c,.2),this.rumble.g.gain.setTargetAtTime(0,c,.1);return}const h=Math.min(1.2,e/7800),u=42+e*.04;this.osc1.o.frequency.setTargetAtTime(u,c,.03),this.osc2.o.frequency.setTargetAtTime(u*.5,c,.03),this.osc3.o.frequency.setTargetAtTime(u*1.51,c,.03),this.osc4.o.frequency.setTargetAtTime(u*.25,c,.03);const d=380+t*1700+h*1400;this.engineFilter.frequency.setTargetAtTime(d,c,.05);const f=.035+t*.075+Math.min(.035,i*.0012);this.engineGain.gain.setTargetAtTime(f,c,.06),this.squeal.g.gain.setTargetAtTime(Math.min(.16,s*.15),c,.05),this.squeal.f.frequency.setTargetAtTime(1700+i*16,c,.08);const g=Math.min(1,i/62);this.wind.g.gain.setTargetAtTime(g*g*.16,c,.15),this.wind.f.frequency.setTargetAtTime(350+g*800,c,.2),this.rumble.g.gain.setTargetAtTime(Math.min(.2,r*Math.min(1,i/20)*.2),c,.08)}beep(e=620,t=.14,i=.18,s="sine"){if(!this.ready||this.muted)return;const r=this.ctx,a=r.currentTime,o=r.createOscillator();o.type=s,o.frequency.value=e;const l=r.createGain();l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(i,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(this.master),o.start(a),o.stop(a+t+.03)}chord(e,t=.6,i=.1,s=.06){e.forEach((r,a)=>setTimeout(()=>this.beep(r,t,i,"triangle"),a*s*1e3))}click(){this.beep(520,.05,.08,"triangle"),this.beep(780,.07,.06,"sine")}countdown(e=!1){e?this.beep(980,.45,.2,"triangle"):this.beep(520,.18,.16,"triangle")}success(){this.chord([523.25,659.25,783.99,1046.5],.55,.11,.09)}fail(){this.chord([330,277,220],.5,.1,.12)}}function or(n,e,t=0){const i=n.length;let s=e;n.closed?s=(e%i+i)%i:s=$e(e,0,i);const r=n.cum;let a=0,o=n.count-1;for(;a<o;){const y=a+o+1>>1;r[y]<=s?a=y:o=y-1}const l=a,c=n.closed?(l+1)%n.count:Math.min(n.count-1,l+1);let h=n.closed&&c===0?n.length-r[l]:r[c]-r[l];!n.closed&&l===n.count-1&&(h=1);const u=h>.001?$e((s-r[l])/h,0,1.4):0,d=n.points[l];n.points[c];let f=At(n.tx[l],n.tx[c],Math.min(u,1)),g=At(n.tz[l],n.tz[c],Math.min(u,1));const v=Math.hypot(f,g)||1;f/=v,g/=v;const m=g,p=-f,M=Math.max(0,s-r[l]);return{x:d.x+f*M+m*t,z:d.z+g*M+p*t,heading:Math.atan2(f,g),tx:f,tz:g,lx:m,lz:p}}function x_(n,e,t,i){return((n-e)%t+t)%t}function Ws(n,e,t,i){const s=n.count,r=[];if(i==="loop")for(let u=0;u<s;u++)r.push((e+u)%s);else{let u=e;r.push(u);let d=0;for(;u!==t&&d++<s+2&&(u=n.closed?(u+1)%s:Math.min(s-1,u+1),r.push(u),!(!n.closed&&u===s-1)););}const a=r.map(u=>({x:n.points[u].x,z:n.points[u].z,idx:u})),o=[0];for(let u=1;u<a.length;u++)o.push(o[u-1]+Math.hypot(a[u].x-a[u-1].x,a[u].z-a[u-1].z));let l=o[o.length-1];const c=i==="loop";c&&(l+=Math.hypot(a[0].x-a[a.length-1].x,a[0].z-a[a.length-1].z));const h=a.length;for(let u=0;u<h;u++){const d=c?(u-1+h)%h:Math.max(0,u-1),f=c?(u+1)%h:Math.min(h-1,u+1);let g=a[f].x-a[d].x,v=a[f].z-a[d].z;const m=Math.hypot(g,v)||1;a[u].tx=g/m,a[u].tz=v/m,a[u].lx=v/m,a[u].lz=-g/m,a[u].heading=Math.atan2(a[u].tx,a[u].tz)}return{pts:a,s:o,pathLen:l,closed:c,mode:i}}function la(n,e,t=0){const{pts:i,s,pathLen:r,closed:a}=n;let o=e;a?o=(o%r+r)%r:o=$e(o,0,r-1e-4);const l=i.length;let c=0,h=l-1;for(;c<h;){const C=c+h+1>>1;s[C]<=o?c=C:h=C-1}const u=c,d=a?(u+1)%l:Math.min(l-1,u+1);let f=a&&d===0?r-s[u]:s[d]-s[u];f<1e-4&&(f=1e-4);const g=$e((o-s[u])/f,0,1.2),v=i[u],m=i[d],p=At(v.x,m.x,Math.min(g,1)),M=At(v.z,m.z,Math.min(g,1));let y=At(v.tx,m.tx,Math.min(g,1)),_=At(v.tz,m.tz,Math.min(g,1));const w=Math.hypot(y,_)||1;y/=w,_/=w;const A=_,P=-y;return{x:p+A*t,z:M+P*t,heading:Math.atan2(y,_),tx:y,tz:_,lx:A,lz:P}}function M_(n,{vMax:e=40,aLat:t=8.2,aBrake:i=11}){const{pts:s,s:r,pathLen:a,closed:o}=n,l=s.length,c=new Float32Array(l);for(let d=0;d<l;d++){const f=o?(d-1+l)%l:Math.max(0,d-1),g=o?(d+1)%l:Math.min(l-1,d+1),v=Math.hypot(s[g].x-s[f].x,s[g].z-s[f].z),m=Math.abs(ra(s[f].heading,s[g].heading)),p=v>.1?m/v:0;c[d]=Math.min(e,Math.sqrt(t/Math.max(p,5e-4)))}const h=new Float32Array(l);for(let d=0;d<l;d++){const f=o?(d-1+l)%l:Math.max(0,d-1),g=o?(d+1)%l:Math.min(l-1,d+1);h[d]=Math.min(c[d],(c[f]+c[d]*2+c[g])/4+.15)}c.set(h);const u=o?3:1;for(let d=0;d<u;d++){for(let f=l-2;f>=0;f--){const g=Math.max(.5,r[f+1]-r[f]);c[f]=Math.min(c[f],Math.sqrt(c[f+1]*c[f+1]+2*i*g))}if(o){const f=Math.max(.5,a-r[l-1]);c[l-1]=Math.min(c[l-1],Math.sqrt(c[0]*c[0]+2*i*f))}}return c}function y_(n){const e={};for(const t of _n){const i=n.routes[t.route],s=n.nearestOnRoute(t.route,t.startAnchor[0],t.startAnchor[1]);let r=null;t.endAnchor&&(r=n.nearestOnRoute(t.route,t.endAnchor[0],t.endAnchor[1]));let a,o=null;t.type==="circuit"?(a=Ws(i,s.idx,null,"loop"),o=s.cum):t.type==="drift"?(a=Ws(i,s.idx,r.idx,i.closed?"slice":"open"),o=r.cum):t.route==="hill"?(a=Ws(i,s.idx,r.idx,"open"),o=r.cum):(a=Ws(i,s.idx,r.idx,i.closed?"slice":"open"),o=r.cum);const l=i.closed;let c;t.type==="circuit"?c=i.length:l?c=x_(o,s.cum,i.length):c=o-s.cum;const h=t.type==="circuit"?t.laps||2:1,u=c*h,d=t.type==="circuit"?a:Ws(i,s.idx,r.idx,i.closed?"slice":"open"),f=t.type==="circuit"?38.5:41,g=t.rivals>0?M_(d,{vMax:f,aLat:8.4,aBrake:11.5}):null;e[t.id]={event:t,route:i,startInfo:s,endInfo:r,path:a,aiPath:d,speedProfile:g,startCum:s.cum,endCum:o,sliceLen:c,laps:h,totalLen:u,routeClosed:l,driftLen:a.pathLen,pathLen:a.pathLen}}return e}function S_(n,e){const{aiPath:t,speedProfile:i}=n;if(!i)return 35;const s=t.pts.length;let r=e;t.closed?r=(r%t.pathLen+t.pathLen)%t.pathLen:r=$e(r,0,t.pathLen-.001);let a=0,o=s-1;for(;a<o;){const c=a+o+1>>1;t.s[c]<=r?a=c:o=c-1}const l=t.closed?(a+1)%s:Math.min(s-1,a+1);return Math.min(i[a],i[l])}const Re=n=>document.getElementById(n),at=(n,e)=>n&&n.classList.toggle("hidden",!e),ni=n=>Math.round(n).toLocaleString("en-US"),Fl={circuit:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4a8 8 0 1 0 8 8h-3a5 5 0 1 1-5-5V4Z" fill="currentColor"/></svg>',sprint:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h12l-4-4 1.6-1.6L20 12l-6.4 5.6L12 16l4-4H4Z" fill="currentColor"/></svg>',hill:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 19 10 6l4 7 2-3 5 9H3Z" fill="currentColor"/></svg>',drift:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 17c0-6 4-9 9-9 2 0 3 .4 4 1.2V6l3 3.6-3 3.6V10c-1-.7-2.3-1-4-1-3.6 0-6 2.3-6 8H5Z" fill="currentColor"/></svg>',speed:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4a8 8 0 0 0-8 8h2.2a5.8 5.8 0 0 1 11.6 0H20a8 8 0 0 0-8-8Zm.7 5.3-3.8 5.1a1.2 1.2 0 1 0 1.9 1.4l4.4-4.6-2.5-1.9Z" fill="currentColor"/></svg>'},b_={asphalt:"ASPHALT",gravel:"GRAVEL",grass:"GRASS",lavender:"LAVENDER",vineyard:"VINEYARD",field:"CROP FIELD",water:"WATER"},ah=[{name:"Élodie Martin",color:14236475,stripe:16117988,accent:1842210},{name:"Luc Moreau",color:15118908,stripe:1842210,accent:1842210},{name:"Camille Laurent",color:3116907,stripe:16117988,accent:1118481},{name:"Théo Girard",color:8017609,stripe:16117988,accent:1118481}],G={loader:Re("loader"),fatal:Re("fatal"),hud:Re("hud"),menu:Re("menu"),speed:Re("speed-val"),gear:Re("gear-val"),rpm:Re("rpm-val"),rpmArc:Re("rpm-arc"),rpmTicks:Re("rpm-ticks"),surface:Re("surface-val"),region:Re("region-name"),credits:Re("credits-val"),freePanel:Re("free-panel"),racePanel:Re("race-panel"),eventHud:Re("event-hud"),raceTag:Re("race-tag"),raceName:Re("race-name"),raceLap:Re("race-lap"),raceTime:Re("race-time"),nextEvent:Re("next-event"),neDist:Re("ne-dist"),neIcon:Re("ne-icon"),neName:Re("ne-name"),neTag:Re("ne-tag"),neArrow:Re("ne-arrow"),skillMult:Re("skill-mult"),skillScore:Re("skill-score"),skillSub:Re("skill-sub"),skillChain:Re("skill-chain"),leaderboard:Re("leaderboard"),targets:Re("targets"),minimap:Re("minimap"),prompt:Re("prompt"),promptEvent:Re("prompt-event"),countdown:Re("countdown"),toasts:Re("toasts"),audioBtn:Re("audio-btn"),mapBtn:Re("map-btn"),startBtn:Re("start-btn"),menuMapBtn:Re("menu-map-btn"),mapOverlay:Re("map-overlay"),mapClose:Re("map-close"),eventList:Re("event-list"),mapCanvas:Re("map-canvas"),eventDetail:Re("event-detail"),mapWrap:document.querySelector(".map-canvas-wrap"),pauseOverlay:Re("pause-overlay"),resumeBtn:Re("resume-btn"),restartBtn:Re("restart-btn"),pauseMapBtn:Re("pause-map-btn"),quitBtn:Re("quit-event-btn"),resultsOverlay:Re("results-overlay"),resultsKicker:Re("results-kicker"),resultsTitle:Re("results-title"),resultsMedal:Re("results-medal"),resultsHeadline:Re("results-headline"),resultStats:Re("result-stats"),resultReward:Re("result-reward"),resultContinue:Re("result-continue"),resultRetry:Re("result-retry"),resultMap:Re("result-map"),touchLeft:Re("touch-left"),touchRight:Re("touch-right"),touchHandbrake:Re("touch-handbrake"),touchBrake:Re("touch-brake"),touchThrottle:Re("touch-throttle")},ut=new __,En={keys:new Set,touch:{left:!1,right:!1,throttle:!1,brake:!1,handbrake:!1}},ge={mode:"loading",paused:!1,credits:12500,ready:!1,time:0,eventData:null,nearestEvent:null,regionName:""},_t={active:!1,chain:0,base:0,grace:0,bankedAt:-10,lastBanked:0,mult:1};let z=null,Dt=null,je=null,$n=null;const He={mode:0,yaw:0,pos:new U,look:new U,shake:0,orbit:.9,fov:58,snap:!0},rl=[{name:"Chase",dist:7.4,height:2.75,ahead:2.4,fov:58,side:0},{name:"Close",dist:5.3,height:2.05,ahead:1.8,fov:64,side:0},{name:"Hood",dist:0,height:0,ahead:0,fov:72,side:0}];function ca(n,e=!1){const t=G.countdown;t.textContent=n,t.classList.remove("hidden","go","pop"),e&&t.classList.add("go"),t.offsetWidth,t.classList.add("pop")}function zi(){G.countdown.classList.add("hidden"),G.countdown.classList.remove("pop")}function Hi(n,e="",t="#ffd24a",i=2600){const s=document.createElement("div");for(s.className="toast",s.style.setProperty("--accent",t),s.innerHTML=`<i></i><div><b>${n}</b>${e?`<span>${e}</span>`:""}</div>`,G.toasts.appendChild(s);G.toasts.children.length>4;)G.toasts.firstChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),380)},i)}function Zn(){ut.ready||ut.init(),ut.resume()}const Xr=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function E_(){try{const n=document.querySelector("#loader .loader-bar i");n&&(n.style.width="22%"),await Xr(),await Xr();const e=Re("game-canvas"),t=new vv({canvas:e,antialias:!0,powerPreference:"high-performance",stencil:!1}),i=Math.min(window.devicePixelRatio||1,1.5);t.setPixelRatio(i),t.setSize(window.innerWidth,window.innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=_h,t.toneMapping=gl,t.toneMappingExposure=1.02,t.outputColorSpace=tn,$n=new qh;const s=new mn(52,window.innerWidth/window.innerHeight,.1,6e3);n&&(n.style.width="45%"),await Xr(),Dt=new m_($n,t),ge.eventData=y_(Dt),n&&(n.style.width="78%"),await Xr();const r=Rv.player;je=new _u($n,{color:r.color,stripe:r.stripe,accent:r.accent,plate:"DH 512 · FR",isPlayer:!0}),je.yOffset=.13;const a=Dt.routes.grand,o=Dt.nearestOnRoute("grand",46,128),l=or(a,o.cum,-2.2);lr(l.x,l.z,l.heading,0,!0),T_(t,$n,s),w_(),W_(),J_(),rx(t,s),n&&(n.style.width="100%"),He.orbit=.9,yu(0,!0),ge.mode="menu",ge.ready=!0,at(G.menu,!0),at(G.hud,!1),G.loader.classList.add("done"),setTimeout(()=>{G.loader.style.display="none"},700),hx(t,$n,s)}catch(n){console.error(n),G.fatal.textContent="Unable to start Driving Horizons: "+(n&&n.message?n.message:n),G.fatal.classList.remove("hidden"),G.loader.classList.add("done"),setTimeout(()=>{G.loader.style.display="none"},300)}}let Tn=null,oh=null;function T_(n,e,t){Tn=new bv(n),Tn.setPixelRatio(n.getPixelRatio()),Tn.setSize(window.innerWidth,window.innerHeight),Tn.addPass(new Ev(e,t)),oh=new Ts(new le(window.innerWidth,window.innerHeight),.34,.55,.92),Tn.addPass(oh),Tn.addPass(new wv)}let Ol=[];function w_(){const n=Dt.textures.smoke;for(let e=0;e<42;e++){const t=new ua({map:n,color:15920092,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),i=new wl(t);i.visible=!1,i.frustumCulled=!1,$n.add(i),Ol.push({sp:i,mat:t,life:0,max:1,vel:new U,active:!1,grow:1})}}function A_(n,e,t,i,s,r,a){const o=Ol.find(l=>!l.active);o&&(o.active=!0,o.life=0,o.max=.75+Math.random()*.5,o.sp.position.set(n+(Math.random()-.5)*.4,e,t+(Math.random()-.5)*.4),o.vel.set(i*.35+(Math.random()-.5)*1.4,.7+Math.random()*.9,s*.35+(Math.random()-.5)*1.4),o.mat.color.setHex(r),o.mat.opacity=.34*a,o.sp.scale.setScalar(.7+Math.random()*.4),o.grow=2.4+Math.random()*1.6,o.sp.visible=!0)}function ls(n){for(const e of Ol){if(!e.active)continue;e.life+=n;const t=e.life/e.max;if(t>=1){e.active=!1,e.sp.visible=!1;continue}e.sp.position.addScaledVector(e.vel,n),e.vel.multiplyScalar(1-1.2*n),e.sp.scale.setScalar(.7+t*e.grow),e.mat.opacity=Math.max(0,.34*(1-t)*(1-t*.4))}}function lr(n,e,t,i=0,s=!0){if(je.physics.reset(n,e,t),i>0){const r=je.physics;r.vx=Math.sin(t)*i,r.vz=Math.cos(t)*i,r.speed=i,r.vLong=i}je.wheelSpin=0,je.sync(0,!0),s&&(He.yaw=t,He.snap=!0)}function xu(n,e,t=null){let i=null;for(const s of pa){if(t&&s.id!==t)continue;const r=Dt.nearestOnRoute(s.id,n,e);(!i||r.dist<i.dist)&&(i={...r,routeId:s.id})}return i}function R_(){const n=z&&ge.mode==="event"?z.ev.route:null,e=xu(je.physics.x,je.physics.z,n);if(!e)return;const t=or(Dt.routes[e.routeId],e.cum,0),i=ge.mode==="free"?0:Math.min(18,Math.abs(je.physics.vLong)*.25);lr(t.x,t.z,t.heading,i,!0),Hi("Back on the road",e.routeId==="hill"?"Route du Mont":e.routeId==="drive"?"Allée du Château":e.routeId==="circuit"?"Route des Lavandes":"Route de la Vallée","#4ad9ff",1600)}function Mu(n,e){const t=je.physics,i=Dt.surfaceAtCar(t.x,t.z),s=Cv(t.x,t.z,1.5),r={gx:s.x/s.y,gz:s.z/s.y};t.step(n,e,i,r);const a=t.x-Be.hub.x,o=t.z-Be.hub.z,l=Math.hypot(a,o);if(l>Be.driveRadius){const h=a/l,u=o/l;t.x=Be.hub.x+h*Be.driveRadius,t.z=Be.hub.z+u*Be.driveRadius;const d=t.vx*h+t.vz*u;d>0&&(t.vx-=h*d,t.vz-=u*d)}const c=Math.hypot(t.x-Be.lake.x,t.z-Be.lake.z);if(c<Be.lake.radius-4){const h=$e((Be.lake.radius-4-c)/6,0,1);t.vx=At(t.vx,0,h*.06),t.vz=At(t.vz,0,h*.06)}return i}function C_(){const n=En.keys,e=En.touch,t=n.has("KeyW")||n.has("ArrowUp")||e.throttle?1:0,i=n.has("KeyS")||n.has("ArrowDown")||e.brake?1:0,s=n.has("KeyA")||n.has("ArrowLeft")||e.left?1:0,r=n.has("KeyD")||n.has("ArrowRight")||e.right?1:0,a=n.has("Space")||e.handbrake?1:0;return{throttle:t,brake:i,steer:r-s,handbrake:a}}const ui={throttle:0,brake:0,steer:0,handbrake:0};function lh(n){const e=C_();ui.throttle=e.throttle,ui.brake=e.brake,ui.steer=Ut(ui.steer,e.steer,e.steer===0?12:9,n),ui.handbrake=e.handbrake;const t=Math.max(1,Math.ceil(n/(1/120))),i=n/t;let s=null;for(let r=0;r<t;r++)s=Mu(i,ui);return je.sync(n),s||je.physics.surface}const P_=new U;new U;function yu(n,e=!1){const t=je.physics;He.orbit+=n*.1;const i=.82+Math.sin(He.orbit*.7)*.22,s=7.9,r=nt(t.x,t.z)+.7,a=t.x+Math.cos(i)*s,o=t.z+Math.sin(i)*s;let l=r+1.08+Math.sin(He.orbit*.5)*.12;l=Math.max(l,nt(a,o)+.9),He.pos.set(a,l,o);const c=t.x-a,h=t.z-o,u=Math.hypot(c,h)||1,d=-h/u,f=c/u;He.look.set(t.x-d*2.1,r+.12,t.z-f*2.1),al(n,46,e)}function Xs(n,e){const t=je.physics,i=rl[He.mode],s=nt(t.x,t.z)+.14,r=t.speed,a=$e(r/64,0,1);if(i.dist===0){const m=Math.sin(t.yaw),p=Math.cos(t.yaw);He.pos.set(t.x+m*.55,s+1.26-Math.abs(t.longAccel)*.001,t.z+p*.55),He.look.set(t.x+m*24,s+1,t.z+p*24),al(n,i.fov+a*9,!0);return}let o=t.yaw;if(r>3.5){const m=Math.atan2(t.vx,t.vz);o=t.yaw+ra(t.yaw,m)*.42}e||(o=t.yaw),He.yaw+=ra(He.yaw,o)*(1-Math.exp(-n*(e?4.6:2.6)));const l=Math.sin(He.yaw),c=Math.cos(He.yaw),h=i.dist+a*1.35,u=i.height+a*.25;let d=t.x-l*h,f=t.z-c*h,g=s+u;const v=nt(d,f);if(g<v+.95&&(g=v+.95),He.snap)He.pos.set(d,g,f),He.look.set(t.x+Math.sin(t.yaw)*i.ahead,s+1,t.z+Math.cos(t.yaw)*i.ahead),He.snap=!1;else{const m=1-Math.exp(-n*7.5);He.pos.x=At(He.pos.x,d,m),He.pos.y=At(He.pos.y,g,1-Math.exp(-n*5.5)),He.pos.z=At(He.pos.z,f,m);const p=1-Math.exp(-n*9);He.look.x=At(He.look.x,t.x+Math.sin(t.yaw)*i.ahead,p),He.look.y=At(He.look.y,s+1,p),He.look.z=At(He.look.z,t.z+Math.cos(t.yaw)*i.ahead,p)}al(n,i.fov+a*9.5,!1)}function al(n,e,t=!1){const i=vn;if(!i)return;He.fov=t?e:Ut(He.fov,e,4.5,n),Math.abs(i.fov-He.fov)>.01&&(i.fov=He.fov,i.updateProjectionMatrix());const s=je.physics;let r=0,a=0;if(!t&&ge.mode!=="menu"){const l=.006+(je.physics.surface&&!je.physics.surface.onRoad?$e(s.speed/40,0,1):0)*.035+$e(s.speed/64,0,1)*.008;r=Math.sin(ge.time*47.3)*l,a=Math.cos(ge.time*39.1)*l*.8}i.position.set(He.pos.x+r,He.pos.y+a,He.pos.z),i.lookAt(He.look)}let vn=null;function L_(n,e){const t=[],i=e.aiPath.closed;for(let s=0;s<n.rivals;s++){const r=ah[s%ah.length],a=new _u($n,{color:r.color,stripe:r.stripe,accent:r.accent,plate:`DH ${200+s*37} · FR`,simple:!0,isPlayer:!1});let o=0,l;i?(l=s%2===0?1.8:-1.8,o=-(7+s*7)):(l=[.4,2.4,4,-.8][s]??.4,o=0);const c={name:r.name,color:r.color,vehicle:a,dist:o,lateral:l,baseLateral:l,speed:0,finished:!1,finishTime:0,phase:s*1.7+.6,skill:.97+s*.012};t.push(c),ol(c,e,0,!0)}return t}function ol(n,e,t,i=!1){const s=e.aiPath.closed?Math.sin(ge.time*.7+n.phase)*.55:0,r=n.lateral+s,a=la(e.aiPath,Math.max(0,n.dist),r);if(i&&n.dist<0){const h=la(e.aiPath,n.dist,r);a.x=h.x,a.z=h.z,a.heading=h.heading}const o=n.vehicle;o.root.position.set(a.x,nt(a.x,a.z)+.03,a.z),o.root.rotation.y=a.heading;const l=o.model.body;l.rotation.z=Ut(l.rotation.z,$e(Math.sin(ge.time*1.3+n.phase)*.02,-.04,.04),5,t||1),o.wheelSpin+=n.speed/.35*(t||0);for(const h of o.model.wheels)h.spin.rotation.x=o.wheelSpin,h.front&&(h.pivot.rotation.y=Math.sin(ge.time*.9+n.phase)*.04);const c=o.model.mats;c.tailMat.emissiveIntensity=n.speed>1?3.2:6}function ch(n){if(!z||!z.rivals)return;const e=z.ed,t=e.totalLen;for(const i of z.rivals){if(i.finished){i.speed=Ut(i.speed,0,1.5,n),i.dist+=i.speed*n*.25,ol(i,e,n);continue}const s=z.playerDist-i.dist;let r=$e(1+s*.0021,.9,1.055)*i.skill;z.phase==="finished"&&(r=.96);const a=S_(e,Math.max(0,i.dist))*r,o=a>i.speed?6.8:13.5;i.speed+=$e(a-i.speed,-o*n,o*n),i.dist+=i.speed*n;const l=je.physics,c=la(e.aiPath,Math.max(0,i.dist),i.lateral),h=c.x-l.x,u=c.z-l.z;if(h*h+u*u<36&&Math.abs(i.lateral)<3.6){const f=-u*Math.cos(c.heading)+h*Math.sin(c.heading)>=0?1:-1;i.lateral=$e(i.lateral-f*n*1.8,-3.8,3.8)}else i.lateral=Ut(i.lateral,i.baseLateral,1.2,n);i.dist>=t&&(i.finished=!0,i.finishTime=z.raceTime,i.dist=t),ol(i,e,n)}}function zl(){if(!(!z||!z.rivals)){for(const n of z.rivals)$n.remove(n.vehicle.root),n.vehicle.root.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material){const t=Array.isArray(e.material)?e.material:[e.material];for(const i of t)i.dispose()}});z.rivals=null}}function D_(n){if(n.targets){const e=t=>n.type==="speed"?`${t} km/h`:n.type==="hillclimb"?ar(t):`${aa(t)} pts`;return["gold","silver","bronze"].map(t=>`<div class="target-row ${t}" data-tier="${t}"><i></i><span class="tr-name">${t.toUpperCase()}</span><span class="tr-need">${e(n.targets[t])}</span><span class="tr-cur">—</span></div>`).join("")}return`
    <div class="target-row gold" data-tier="gold"><i></i><span class="tr-name">WIN</span><span class="tr-need">1st place</span><span class="tr-cur">—</span></div>
    <div class="target-row silver" data-tier="silver"><i></i><span class="tr-name">PODIUM</span><span class="tr-need">Top 3</span><span class="tr-cur">—</span></div>
    <div class="target-row bronze" data-tier="bronze"><i></i><span class="tr-name">FINISH</span><span class="tr-need">${n.type==="circuit"?n.laps+" laps":"Sprint"}</span><span class="tr-cur">—</span></div>`}function I_(n,e){n.type;const t=n.rivals>0?-2.2:0;return or(e.route,e.startCum,t)}function ga(n){const e=_n.find(r=>r.id===n);if(!e)return;const t=ge.eventData[e.id];z&&zl(),z_(!0),Zn(),ut.click(),ge.mode="event",ge.paused=!1,at(G.menu,!1),at(G.hud,!0),at(G.resultsOverlay,!1),at(G.pauseOverlay,!1),at(G.freePanel,!1),at(G.racePanel,!0),at(G.eventHud,!0),G.prompt.classList.add("hidden"),Ci(!1,!0),z={ev:e,ed:t,phase:"countdown",countdownT:3,countdownLast:null,goT:0,raceTime:0,playerDist:0,lastCum:t.startCum,lapsDone:0,bestLap:null,lapStart:0,topSpeed:0,rivals:null,playerRank:null,playerFinishTime:null,finishDelay:0,resultsShown:!1,driftScore:0,driftStreak:0,driftCombo:1,driftGrace:0};const i=I_(e,t),s=e.type==="speed"||e.type==="drift";lr(i.x,i.z,i.heading,s?23:0,!0),e.rivals>0&&(z.rivals=L_(e,t)),G.raceTag.textContent=e.tag,G.raceTag.style.setProperty("--accent",e.accent),G.raceName.textContent=e.name,G.eventHud.style.setProperty("--accent",e.accent),G.racePanel.style.setProperty("--accent",e.accent),G.eventHud.classList.remove("hidden"),G.eventHud.style.display="",G.leaderboard.innerHTML="",G.leaderboard.classList.toggle("hidden",!(e.rivals>0)),G.targets.innerHTML=D_(e),G.targets.dataset.event=e.id,z.uiAcc=0,ca("3"),z.countdownLast=3,ut.countdown(!1),_t.active=!1,_t.chain=0,_t.base=0,He.mode=0,He.yaw=i.heading,He.snap=!0,zi(),ca("3"),Hi(e.name,`${e.tag} · ${e.carClass}`,e.accent,2400)}function U_(n){if(z.countdownT-=n,z.countdownT<=0){z.phase="racing",z.raceTime=0,z.goT=.95,z.lastCum=Dt.nearestOnRoute(z.ev.route,je.physics.x,je.physics.z).cum,ca("GO!",!0),ut.countdown(!0),He.snap=!1;return}const e=Math.max(1,Math.ceil(z.countdownT));e!==z.countdownLast&&(z.countdownLast=e,ca(String(e)),ut.countdown(!1))}function N_(){const n=je.physics,e=z.ed,t=Dt.nearestOnRoute(z.ev.route,n.x,n.z),i=e.route.length;let s=t.cum-z.lastCum;if(e.route.closed&&(s>i/2?s-=i:s<-i/2&&(s+=i)),z.lastCum=t.cum,Math.abs(s)<60&&(z.playerDist+=s),e.route.closed?z.playerDist=$e(z.playerDist,0,e.totalLen):z.playerDist=$e(z.playerDist,0,e.totalLen+80),z.ev.type==="circuit"){const r=Math.floor(z.playerDist/i+1e-6);if(r>z.lapsDone){const a=z.raceTime-z.lapStart;z.lapStart=z.raceTime,z.lapsDone=r,z.bestLap=z.bestLap==null?a:Math.min(z.bestLap,a),r<z.ev.laps&&(Hi(`LAP ${r+1} / ${z.ev.laps}`,`Lap time ${ms(a)}`,z.ev.accent,2200),ut.beep(880,.12,.1,"triangle"))}}}function hh(){z.phase="finished",z.playerFinishTime=z.raceTime,z.finishDelay=1.15,z.ev.rivals>0&&(z.playerRank=1+z.rivals.filter(n=>n.finished).length),zi(),(z.ev.type==="drift"||z.ev.type==="speed"||z.ev.type==="hillclimb")&&ut.success(),En.keys.clear()}function F_(n,e){const t=n.targets;return t?n.type==="hillclimb"?e<=t.gold?{tier:"gold"}:e<=t.silver?{tier:"silver"}:e<=t.bronze?{tier:"bronze"}:{tier:null}:e>=t.gold?{tier:"gold"}:e>=t.silver?{tier:"silver"}:e>=t.bronze?{tier:"bronze"}:{tier:null}:{tier:null}}function ll(){return z?z.ev.type==="drift"?z.driftScore:z.ev.type==="speed"?z.raceTime>.25?z.ed.sliceLen/z.raceTime*3.6:0:z.ev.type==="hillclimb"?z.raceTime:0:0}function O_(){if(!z||z.resultsShown)return;z.resultsShown=!0;const n=z.ev;ge.mode="results",ge.paused=!1,zi();let e=null,t=null,i="",s="",r="",a=0,o=[];if(n.rivals>0){t=$e(z.playerRank||4,1,n.rivals+1),e=t===1?"gold":t===2?"silver":t===3?"bronze":null;const l=t===1?1:t===2?.7:t===3?.5:.3;a=Math.round(n.reward*l),i=t===1?"Victory in the valley.":t===2?"So close — second across the line.":t===3?"On the podium in Provence.":"Points finish — the podium slipped away.",s=String(t),r="PLACE",o.push(["FINISH TIME",ms(z.playerFinishTime??z.raceTime)]),n.type==="circuit"&&z.bestLap!=null&&o.push(["BEST LAP",ms(z.bestLap)]),o.push(["TOP SPEED",`${Math.round(z.topSpeed)} km/h`]),o.push(["GRID",`${t} of ${n.rivals+1}`])}else{const l=ll();e=F_(n,l).tier;const c=e==="gold"?1:e==="silver"?.7:e==="bronze"?.5:.25;if(a=Math.round(n.reward*c),s=e==="gold"?"I":e==="silver"?"II":e==="bronze"?"III":"—",r=e?e.toUpperCase():"FINISH",n.type==="hillclimb")i=e==="gold"?"The mountain bowed to you.":e==="silver"?"A strong climb up Ventoux.":e==="bronze"?"Bronze on the slopes.":"The mountain wins this time.",o.push(["CLIMB TIME",ms(z.raceTime)]),o.push(["TOP SPEED",`${Math.round(z.topSpeed)} km/h`]),o.push(["GOLD TARGET",ar(n.targets.gold)]);else if(n.type==="speed"){const h=ll();i=e==="gold"?"Flat out and flawless.":e==="silver"?"Quick, but there is more pace.":e==="bronze"?"Bronze through the speed zone.":"Not quick enough this run.",o.push(["AVERAGE SPEED",`${h.toFixed(1)} km/h`]),o.push(["TOP SPEED",`${Math.round(z.topSpeed)} km/h`]),o.push(["GOLD TARGET",`${n.targets.gold} km/h`])}else n.type==="drift"&&(i=e==="gold"?"Sideways and spectacular.":e==="silver"?"A stylish slide through the lavender.":e==="bronze"?"Bronze in the drift zone.":"More angle, more points next time.",o.push(["DRIFT SCORE",aa(z.driftScore)]),o.push(["TOP SPEED",`${Math.round(z.topSpeed)} km/h`]),o.push(["GOLD TARGET",`${aa(n.targets.gold)} pts`]))}ge.credits+=a,Bl(),G.resultsKicker.innerHTML=`<span class="tricolor"></span> ${e?e.toUpperCase()+" FINISH":"EVENT COMPLETE"} · ${n.tag}`,G.resultsTitle.textContent=n.name,G.resultsHeadline.textContent=i,G.resultsMedal.className="medal "+(e||"none"),G.resultsMedal.innerHTML=`<span class="medal-ring"></span><b>${s}</b><small>${r}</small>`,G.resultStats.innerHTML=o.map(([l,c])=>`<div class="rstat"><small>${l}</small><b>${c}</b></div>`).join(""),G.resultReward.innerHTML=a>0?`+ ${ni(a)} <small>CR</small>`:"No reward this run",G.resultRetry.textContent="Retry Event",at(G.resultsOverlay,!0),at(G.eventHud,!1),at(G.racePanel,!1),ut.success(),Hi(e?`${e.toUpperCase()} · ${n.name}`:`${n.name} complete`,`+ ${ni(a)} CR`,n.accent,3200)}function z_(n=!1){at(G.resultsOverlay,!1)}function cl(){if(!z)return;if(zl(),z=null,ge.mode="free",ge.paused=!1,at(G.resultsOverlay,!1),at(G.racePanel,!1),at(G.eventHud,!1),at(G.freePanel,!0),at(G.hud,!0),zi(),!je.physics.surface||!je.physics.surface.onRoad){const e=xu(je.physics.x,je.physics.z,"grand");if(e&&e.dist>25){const t=or(Dt.routes[e.routeId],e.cum,0);lr(t.x,t.z,t.heading,0,!0)}}const n=je.physics;n.vx*=.35,n.vz*=.35,ut.click()}function B_(){if(!z)return;const n=z.ev.id;at(G.resultsOverlay,!1),ga(n)}function k_(){ge.paused=!1,at(G.pauseOverlay,!1),z&&(zl(),z=null),zi(),ge.mode="free",at(G.resultsOverlay,!1),at(G.eventHud,!1),at(G.racePanel,!1),at(G.freePanel,!0),at(G.hud,!0);const n=Dt.routes.grand,e=Dt.nearestOnRoute("grand",46,128),t=or(n,e.cum,-2.2);lr(t.x,t.z,t.heading,0,!0),_t.active=!1,ut.click()}function hl(){ge.mode==="menu"&&(Zn(),ut.click(),ge.mode="free",at(G.menu,!1),at(G.hud,!0),at(G.freePanel,!0),He.mode=0,He.yaw=je.physics.yaw,He.snap=!0,_t.active=!1,Hi("Bienvenue en Vallée de Lumière","Free roam · drive to a glowing event marker and press E","#ffd24a",4200))}function H_(n,e){const t=je.physics;if(t.drifting&&t.speed>7){_t.active=!0,_t.chain+=n,_t.grace=1.5;const s=Math.min(5,1+Math.floor(_t.chain/3.5)*.5);_t.mult=s;const r=e&&e.type==="asphalt"?1:.55;_t.base+=n*170*(.55+t.driftIntensity*1.25)*r}else if(_t.active&&(_t.grace-=n,_t.grace<=0)){const s=Math.round(_t.base*_t.mult);if(s>20){const r=Math.max(5,Math.round(s*.07));ge.credits+=r,_t.lastBanked=r,_t.bankedAt=ge.time,Bl(),Hi(`Skill chain +${ni(s)}`,`+ ${ni(r)} CR banked`,"#ffd24a",2400),ut.beep(1040,.12,.1,"triangle"),ut.beep(1320,.16,.08,"triangle")}_t.active=!1,_t.chain=0,_t.base=0,_t.mult=1}}function G_(){return _t.base*_t.mult}function V_(){const n=je.physics;_t.active?(G.skillMult.textContent=`x${_t.mult.toFixed(1)}`,G.skillScore.textContent=ni(G_()),G.skillSub.textContent="DRIFTING · HOLD THE ANGLE",G.skillChain.classList.add("active")):ge.time-_t.bankedAt<2.4?(G.skillMult.textContent="x1.0",G.skillScore.textContent="0",G.skillSub.textContent=`CHAIN BANKED · +${ni(_t.lastBanked)} CR`,G.skillChain.classList.remove("active")):(G.skillMult.textContent="x1.0",G.skillScore.textContent="0",G.skillSub.textContent="DRIFT TO BUILD A CHAIN",G.skillChain.classList.remove("active"));const e=ge.nearestEvent;if(e){const t=e.ev,i=e.dist;G.neDist.textContent=i>950?`${(i/1e3).toFixed(2)} km`:`${Math.round(i)} m`,G.neName.textContent=t.name,G.neTag.textContent=`${t.tag} · ${t.type==="circuit"?t.laps+" LAPS":t.type==="drift"?t.duration+" SEC":"SPRINT"}`,G.neIcon.innerHTML=Fl[t.icon]||"",G.neIcon.style.color=t.accent,G.neIcon.style.background=t.accent+"22",G.neIcon.style.borderColor=t.accent+"66",G.nextEvent.style.setProperty("--accent",t.accent);const s=Math.atan2(e.x-n.x,e.z-n.z),r=ra(n.yaw,s);G.neArrow.style.transform=`rotate(${r}rad)`,G.neArrow.style.color=t.accent}}const uh={},ul=(()=>{try{return G.rpmArc.getTotalLength()}catch{return 314.16}})();function W_(){const n="http://www.w3.org/2000/svg";for(let s=0;s<=8;s++){const r=Math.PI-s/8*Math.PI,a=Math.cos(r),o=Math.sin(r),l=s%2===0,c=97,h=100-(l?11:7),u=document.createElementNS(n,"line");if(u.setAttribute("x1",130+a*c),u.setAttribute("y1",134-o*c),u.setAttribute("x2",130+a*h),u.setAttribute("y2",134-o*h),u.setAttribute("stroke",s>=7?"#ff5c4a":"rgba(255,255,255,0.42)"),u.setAttribute("stroke-width",l?1.8:1.1),G.rpmTicks.appendChild(u),l){const d=document.createElementNS(n,"text");d.setAttribute("x",130+a*79),d.setAttribute("y",134-o*79+3),d.setAttribute("text-anchor","middle"),d.setAttribute("font-size","9"),d.setAttribute("font-weight","700"),d.setAttribute("fill",s>=7?"#ff8b7a":"rgba(255,255,255,0.5)"),d.textContent=String(s),G.rpmTicks.appendChild(d)}}G.rpmArc.style.strokeDasharray=`${ul}`,G.rpmArc.style.strokeDashoffset=`${ul}`}function bn(n,e,t){uh[e]!==t&&(uh[e]=t,n.textContent=t)}function Bl(){G.credits.textContent=ni(ge.credits)}function X_(n){const e=je.physics,t=Math.max(0,Math.round(Math.abs(e.vLong)*3.6));bn(G.speed,"speed",String(t)),bn(G.gear,"gear",e.reverse?"R":String(e.gear)),bn(G.rpm,"rpm",String(Math.round(e.rpm)));const i=$e((e.rpm-800)/7100,0,1);G.rpmArc.style.strokeDashoffset=`${ul*(1-i)}`;const s=Dt.surfaceAtCar(e.x,e.z);bn(G.surface,"surface",b_[s.type]||s.type.toUpperCase());const r=mu(e.x,e.z);if(r!==ge.regionName&&(ge.regionName=r,G.region.textContent=r),ge.mode==="free"){let a=null;for(const l of _n){const c=Dt.eventStartInfo[l.id],h=Math.hypot(c.x-e.x,c.z-e.z);(!a||h<a.dist)&&(a={ev:l,dist:h,x:c.x,z:c.z})}ge.nearestEvent=a,a&&a.dist<19&&e.speed<9?(at(G.prompt,!0),bn(G.promptEvent,"promptEvent",a.ev.name),G.prompt.style.setProperty("--accent",a.ev.accent)):at(G.prompt,!1),V_()}else if(ge.mode==="event"&&z){const a=z.ev,o=Math.min(a.laps||1,z.lapsDone+1);a.type==="circuit"?bn(G.raceLap,"raceLap",`LAP ${o}/${a.laps}`):a.type==="drift"?bn(G.raceLap,"raceLap",`DRIFT · ${Math.max(0,Math.ceil(a.duration-z.raceTime))}s`):a.type==="hillclimb"?bn(G.raceLap,"raceLap","TIME ATTACK"):a.type==="speed"?bn(G.raceLap,"raceLap","SPEED ZONE"):bn(G.raceLap,"raceLap","SPRINT"),bn(G.raceTime,"raceTime",ms(z.phase==="countdown"?0:z.raceTime)),z.uiAcc+=n,z.uiAcc>.12&&(z.uiAcc=0,q_())}}function q_(){if(!z)return;const n=z.ev;if(je.physics,G.targets.dataset.event===n.id)if(n.targets){const e=ll();G.targets.querySelectorAll(".target-row").forEach(i=>{const s=i.dataset.tier,r=n.targets[s];let a,o;n.type==="hillclimb"?(a=e>0&&e<=r,o=e>0?ar(e):"—"):n.type==="speed"?(a=e>=r,o=e>0?`${e.toFixed(0)}`:"—"):(a=e>=r,o=ni(e)),i.classList.toggle("reached",a);const l=i.querySelector(".tr-cur");l.textContent!==o&&(l.textContent=o)})}else{const e=G.targets.querySelectorAll(".target-row"),t=z.phase==="finished"?z.playerRank||4:Y_(),i=t?`P${t}`:"—";e.forEach(s=>{const r=s.dataset.tier,a=r==="gold"?t===1:r==="silver"?t<=3:!0;s.classList.toggle("reached",a&&(z.phase==="finished"||r==="bronze"));const o=s.querySelector(".tr-cur");o.textContent!==i&&(o.textContent=i)})}if(z.rivals){const e=[{name:"YOU",isPlayer:!0,color:4905471,dist:z.playerDist,finished:z.phase==="finished",finishTime:z.playerFinishTime}];for(const s of z.rivals)e.push({name:s.name,isPlayer:!1,color:s.color,dist:s.dist,finished:s.finished,finishTime:s.finishTime});const t=s=>s.finished?z.ed.totalLen+1e5-s.finishTime:s.dist;e.sort((s,r)=>t(r)-t(s));const i=t(e[0]);G.leaderboard.innerHTML=e.map((s,r)=>{let a;s.finished?a=ms(s.finishTime):r===0?a="LEADER":a=`+${Math.max(1,Math.round(i-t(s)))}m`;const o="#"+s.color.toString(16).padStart(6,"0");return`<div class="lb-row${s.isPlayer?" me":""}"><span class="lb-pos">${r+1}</span><i class="lb-dot" style="background:${o}"></i><span class="lb-name">${s.name}</span><span class="lb-gap">${a}</span></div>`}).join("")}}function Y_(){if(!z||!z.rivals)return z&&z.playerRank?z.playerRank:1;let n=0;for(const e of z.rivals)(e.finished||e.dist>z.playerDist)&&n++;return 1+n}const $_=G.minimap.getContext("2d"),ao={size:440,radius:210,scale:.6};function Z_(){const n=$_,e=ao.size,t=e/2,i=e/2,s=ao.radius,r=ao.scale,a=je.physics;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e,e),n.save(),n.beginPath(),n.arc(t,i,s,0,Jt),n.clip();const o=n.createRadialGradient(t,i,20,t,i,s);o.addColorStop(0,"rgba(22,36,60,0.96)"),o.addColorStop(1,"rgba(7,14,28,0.96)"),n.fillStyle=o,n.fillRect(0,0,e,e),n.translate(t,i),n.scale(r,r),n.translate(-a.x,-a.z);const l=s/r+20;for(const h of zn)Math.abs(h.x-a.x)>l+h.w||Math.abs(h.z-a.z)>l+h.d||(n.save(),n.translate(h.x,h.z),n.rotate(-h.rot),n.fillStyle=h.type==="lavender"?"rgba(150,110,235,0.24)":h.type==="vineyard"?"rgba(130,170,80,0.22)":"rgba(240,200,70,0.22)",n.fillRect(-h.w/2,-h.d/2,h.w,h.d),n.restore());n.beginPath(),n.arc(Be.lake.x,Be.lake.z,Be.lake.radius,0,Jt),n.fillStyle="rgba(70,150,200,0.35)",n.fill();const c=pa;n.lineJoin="round",n.lineCap="round";for(const h of c){const u=Dt.routes[h.id];Math.hypot((h.closed,0),0),n.beginPath();const d=u.count;for(let f=0;f<=d;f+=2){const g=f%d,v=u.points[g];f===0?n.moveTo(v.x,v.z):n.lineTo(v.x,v.z)}h.closed&&n.closePath(),n.strokeStyle="rgba(6,10,18,0.95)",n.lineWidth=(h.width+3)/r*.95,n.stroke(),n.strokeStyle=h.surface==="gravel"?"#b49d78":"#e2d3b3",n.lineWidth=h.width/r*.62,n.stroke()}if(z){const h=z.ev,u=z.ed;n.beginPath();const d=u.aiPath.pts;for(let f=0;f<d.length;f+=2)f===0?n.moveTo(d[f].x,d[f].z):n.lineTo(d[f].x,d[f].z);u.aiPath.closed&&n.closePath(),n.strokeStyle=h.accent,n.lineWidth=5/r,n.globalAlpha=.85,n.stroke(),n.globalAlpha=1}for(const h of _n){const u=Dt.eventStartInfo[h.id],d=u.x-a.x,f=u.z-a.z,g=Math.hypot(d,f);if(g>l){const p=l*.86/g,M=a.x+d*p,y=a.z+f*p;n.beginPath(),n.arc(M,y,9/r,0,Jt),n.fillStyle=h.accent+"88",n.fill();continue}if(z&&z.ev.id===h.id)continue;const v=15/r;n.beginPath(),n.arc(u.x,u.z,v,0,Jt),n.fillStyle=h.accent,n.shadowColor=h.accent,n.shadowBlur=12,n.fill(),n.shadowBlur=0,n.strokeStyle="rgba(8,12,22,0.9)",n.lineWidth=3/r,n.stroke(),n.fillStyle="#0a1020",n.font=`800 ${18/r*1.3}px Manrope, sans-serif`,n.textAlign="center",n.textBaseline="middle";const m=h.type==="hillclimb"?"▲":h.type==="speed"?"»":h.type==="drift"?"◇":h.type==="circuit"?"○":"➤";n.fillText(m,u.x,u.z+1/r)}if(z&&z.rivals)for(const h of z.rivals){const u=la(z.ed.aiPath,Math.max(0,h.dist),h.lateral);Math.hypot(u.x-a.x,u.z-a.z)>l||(n.beginPath(),n.arc(u.x,u.z,11/r,0,Jt),n.fillStyle="#"+h.color.toString(16).padStart(6,"0"),n.fill(),n.strokeStyle="rgba(255,255,255,0.7)",n.lineWidth=2/r,n.stroke())}n.restore(),n.save(),n.translate(t,i),n.rotate(Math.PI-a.yaw),n.beginPath(),n.moveTo(0,-17),n.lineTo(11,12),n.lineTo(0,6),n.lineTo(-11,12),n.closePath(),n.fillStyle="#4ad9ff",n.shadowColor="#4ad9ff",n.shadowBlur=14,n.fill(),n.shadowBlur=0,n.strokeStyle="#ffffff",n.lineWidth=2.5,n.stroke(),n.restore(),n.beginPath(),n.arc(t,i,s-3,0,Jt),n.strokeStyle="rgba(255,255,255,0.12)",n.lineWidth=2,n.stroke()}const et={open:!1,selected:_n[0].id,pins:[],transform:null,dpr:1,w:0,h:0,pausedGame:!1,returnToResults:!1},K_=G.mapCanvas.getContext("2d");function J_(){G.eventList.innerHTML=_n.map(n=>{const e=n.type==="circuit"?`${n.laps} laps · ${n.carClass}`:n.type==="drift"?`${n.duration}s · ${n.carClass}`:n.type==="hillclimb"?`${n.carClass} · ${n.targets?"Gold "+ar(n.targets.gold):""}`:n.type==="speed"?`${n.carClass} · Gold ${n.targets.gold} km/h`:`${n.carClass} · Sprint`;return`<button class="ev-card" data-id="${n.id}" style="--accent:${n.accent}">
      <span class="ev-ico">${Fl[n.icon]||""}</span>
      <span class="ev-body"><span class="ev-tag">${n.tag}</span><b>${n.name}</b><small>${e}</small></span>
      <span class="ev-arrow"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </button>`}).join("")}function Su(){for(const n of G.eventList.children)n.classList.toggle("selected",n.dataset.id===et.selected)}function j_(n){if(!n.targets)return"";const e=t=>n.type==="speed"?`${t} km/h`:n.type==="hillclimb"?ar(t):`${aa(t)} pts`;return["gold","silver","bronze"].map(t=>`<div class="ed-target ${t}"><i></i><span>${t.toUpperCase()}</span><b>${e(n.targets[t])}</b></div>`).join("")}function bu(){const n=_n.find(s=>s.id===et.selected)||_n[0],e=ge.eventData[n.id],t=((n.type==="circuit"?e.sliceLen*n.laps:e.sliceLen)/1e3).toFixed(1);G.eventDetail.style.setProperty("--accent",n.accent),G.eventDetail.innerHTML=`
    <div class="ed-top">
      <span class="ed-icon">${Fl[n.icon]||""}</span>
      <div><div class="ed-tag">${n.tag}</div><h3>${n.name}</h3></div>
    </div>
    <p class="ed-desc">${n.desc}</p>
    <div class="ed-meta">
      <div><small>CLASS</small><b>${n.carClass}</b></div>
      <div><small>ROUTE</small><b>${t} km</b></div>
      <div><small>REWARD</small><b>${ni(n.reward)} CR</b></div>
    </div>
    ${n.targets?`<div class="ed-targets-head">MEDAL TARGETS</div><div class="ed-targets">${j_(n)}</div>`:`<div class="ed-targets-head">GRID</div><div class="ed-grid-note">${n.rivals} rivals · ${n.type==="circuit"?n.laps+" laps":"point to point"} · finish on the podium for the full reward</div>`}
    <div class="ed-route-name"><i></i>${e.route.name}</div>
    <button class="btn-primary ed-enter" id="ed-enter"><span>Enter Event</span><svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12h12m-5-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  `;const i=document.getElementById("ed-enter");i&&i.addEventListener("click",()=>{Zn(),ut.click(),Eu(n.id)})}function fl(n){et.selected=n,Su(),bu(),va()}function cs(){et.open||(et.open=!0,ge.mode==="results"?(et.returnToResults=!0,at(G.resultsOverlay,!1)):et.returnToResults=!1,ge.mode==="event"&&(et.pausedGame=!0,ge.paused=!0),ge.mode==="free"&&ge.nearestEvent&&(et.selected=ge.nearestEvent.ev.id),at(G.mapOverlay,!0),Su(),bu(),requestAnimationFrame(()=>{Tu(),va()}))}function Ci(n=!0,e=!1){et.open&&(et.open=!1,at(G.mapOverlay,!1),et.pausedGame&&(et.pausedGame=!1,ge.mode==="event"&&z&&z.phase!=="finished"&&!document.querySelector("#pause-overlay:not(.hidden)")&&(ge.paused=!1)),n&&et.returnToResults&&ge.mode==="results"&&at(G.resultsOverlay,!0),et.returnToResults=!1,e||ut.click())}function Eu(n){et.returnToResults=!1,Ci(!1,!0),at(G.resultsOverlay,!1),ge.mode==="menu"&&hl(),(ge.mode==="results"||z&&z.phase==="finished")&&cl(),ge.paused&&(ge.paused=!1,at(G.pauseOverlay,!1)),ga(n)}function Tu(){const e=G.mapWrap.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,2);et.dpr=t,et.w=Math.max(200,e.width),et.h=Math.max(200,e.height),G.mapCanvas.width=Math.round(et.w*t),G.mapCanvas.height=Math.round(et.h*t),G.mapCanvas.style.width=et.w+"px",G.mapCanvas.style.height=et.h+"px"}const Ln={minX:-730,maxX:790,minZ:-930,maxZ:690};function Q_(){const n=et.w,e=et.h,t=34,i=Ln.maxX-Ln.minX,s=Ln.maxZ-Ln.minZ,r=(n-t*2)/i,a=(e-t*2)/s,o=Math.min(r,a),l=(n-i*o)/2-Ln.minX*o,c=(e-s*o)/2-Ln.minZ*o;return{sc:o,ox:l,oy:c}}function va(){if(!et.open||!et.w)return;const n=K_,e=et.dpr,t=et.w,i=et.h;n.setTransform(e,0,0,e,0,0),n.clearRect(0,0,t,i);const{sc:s,ox:r,oy:a}=Q_();et.transform={sc:s,ox:r,oy:a};const o=f=>r+f*s,l=f=>a+f*s,c=n.createLinearGradient(0,0,t,i);c.addColorStop(0,"#0a1324"),c.addColorStop(.55,"#0e1c31"),c.addColorStop(1,"#0a1426"),n.fillStyle=c,n.fillRect(0,0,t,i),n.strokeStyle="rgba(120,160,220,0.055)",n.lineWidth=1;for(let f=-600;f<=800;f+=200)n.beginPath(),n.moveTo(o(f),l(Ln.minZ)),n.lineTo(o(f),l(Ln.maxZ)),n.stroke();for(let f=-800;f<=600;f+=200)n.beginPath(),n.moveTo(o(Ln.minX),l(f)),n.lineTo(o(Ln.maxX),l(f)),n.stroke();const h=(f,g,v,m)=>{const p=n.createRadialGradient(o(f),l(g),0,o(f),l(g),v*s);p.addColorStop(0,m),p.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=p,n.beginPath(),n.arc(o(f),l(g),v*s,0,Jt),n.fill()};h(-15,28,330,"rgba(70,120,100,0.18)"),h(-350,62,260,"rgba(140,100,230,0.2)"),h(306,48,240,"rgba(120,160,60,0.16)"),h(30,-760,330,"rgba(120,130,150,0.2)"),h(-312,-352,160,"rgba(200,160,90,0.16)"),n.strokeStyle="rgba(160,180,210,0.12)",n.lineWidth=1.2;for(let f=0;f<4;f++)n.beginPath(),n.ellipse(o(30),l(-760),(110+f*70)*s,(80+f*48)*s,-.12,0,Jt),n.stroke();n.beginPath(),n.arc(o(Be.lake.x),l(Be.lake.z),Be.lake.radius*s,0,Jt),n.fillStyle="rgba(50,130,180,0.5)",n.fill(),n.strokeStyle="rgba(130,210,255,0.55)",n.lineWidth=1.5,n.stroke();for(const f of zn){n.save(),n.translate(o(f.x),l(f.z)),n.rotate(-f.rot),n.fillStyle=f.type==="lavender"?"rgba(150,110,235,0.34)":f.type==="vineyard"?"rgba(130,175,75,0.3)":"rgba(240,200,70,0.3)",n.strokeStyle=f.type==="lavender"?"rgba(180,140,255,0.65)":f.type==="vineyard"?"rgba(160,210,100,0.6)":"rgba(255,220,100,0.65)",n.lineWidth=1.2;const g=f.w*s,v=f.d*s;n.beginPath(),n.roundRect(-g/2,-v/2,g,v,6),n.fill(),n.stroke(),n.fillStyle="rgba(255,255,255,0.55)",n.font="700 10px Manrope, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(f.type==="lavender"?"LAVENDER":f.type==="vineyard"?"VINEYARD":"SUNFLOWERS",0,0),n.restore()}{const f=Be.village;n.beginPath(),n.arc(o(f.x),l(f.z),f.radius*s,0,Jt),n.fillStyle="rgba(240,190,130,0.12)",n.fill(),n.setLineDash([4,4]),n.strokeStyle="rgba(240,200,150,0.4)",n.lineWidth=1.2,n.stroke(),n.setLineDash([])}n.lineJoin="round",n.lineCap="round";for(const f of pa){const g=Dt.routes[f.id];n.beginPath();for(let v=0;v<g.count;v++){const m=g.points[v];v===0?n.moveTo(o(m.x),l(m.z)):n.lineTo(o(m.x),l(m.z))}f.closed&&n.closePath(),n.strokeStyle="rgba(5,9,17,0.95)",n.lineWidth=Math.max(8,f.width*s*1.3),n.stroke(),n.strokeStyle=f.surface==="gravel"?"#c2a982":"#eddcc0",n.lineWidth=Math.max(4.5,f.width*s*.78),n.stroke()}const u=_n.find(f=>f.id===et.selected);if(u){const f=ge.eventData[u.id],g=f.aiPath.pts;n.beginPath();for(let v=0;v<g.length;v++)v===0?n.moveTo(o(g[v].x),l(g[v].z)):n.lineTo(o(g[v].x),l(g[v].z));f.aiPath.closed&&n.closePath(),n.strokeStyle=u.accent,n.lineWidth=3.2,n.globalAlpha=.92,n.setLineDash([10,7]),n.shadowColor=u.accent,n.shadowBlur=10,n.stroke(),n.setLineDash([]),n.shadowBlur=0,n.globalAlpha=1}n.textAlign="center",n.textBaseline="middle";const d=(f,g,v,m="rgba(255,255,255,0.42)",p=10.5,M=800,y=0)=>{n.font=`${M} ${p}px Manrope, sans-serif`,n.lineWidth=3,n.strokeStyle="rgba(6,11,20,0.75)",n.strokeText(f,o(g),l(v)+y),n.fillStyle=m,n.fillText(f,o(g),l(v)+y)};for(const f of du){const g=f.name==="Festival de la Lumière"?30:f.name==="Château d’Aurore"?-26:f.name==="Lumière-sur-Vallée"?24:f.name==="Lac des Reflets"?22:0;d(f.name.toUpperCase(),f.x,f.z,"rgba(255,255,255,0.5)",10,800,g)}et.pins=[];for(const f of _n){const g=Dt.eventStartInfo[f.id],v=o(g.x),m=l(g.z);et.pins.push({id:f.id,x:v,y:m});const p=et.selected===f.id;p&&(n.beginPath(),n.arc(v,m,23,0,Jt),n.strokeStyle=f.accent,n.lineWidth=2,n.globalAlpha=.7,n.stroke(),n.globalAlpha=1),n.beginPath(),n.arc(v,m,p?16:13,0,Jt),n.fillStyle=f.accent,n.shadowColor=f.accent,n.shadowBlur=p?20:10,n.fill(),n.shadowBlur=0,n.strokeStyle="#0a1020",n.lineWidth=2.5,n.stroke(),n.fillStyle="#0a1020",n.font="800 13px Manrope, sans-serif",n.textAlign="center",n.textBaseline="middle";const M=f.type==="hillclimb"?"▲":f.type==="speed"?"»":f.type==="drift"?"◇":f.type==="circuit"?"○":"➤";n.fillText(M,v,m+1),n.measureText(f.name).width,n.font=`800 ${p?12:11}px Manrope, sans-serif`;const y=n.measureText(f.name.toUpperCase()).width+14;let _=m+31;_>i-26&&(_=m-31),n.fillStyle=p?"rgba(8,14,28,0.92)":"rgba(8,14,28,0.7)",n.beginPath(),n.roundRect(v-y/2,_-10,y,20,6),n.fill(),n.strokeStyle=p?f.accent:"rgba(255,255,255,0.14)",n.lineWidth=1.2,n.stroke(),n.fillStyle=p?"#fff":"rgba(255,255,255,0.82)",n.fillText(f.name.toUpperCase(),v,_+.5)}{const f=je.physics,g=o(f.x),v=l(f.z);n.save(),n.translate(g,v),n.rotate(Math.PI-f.yaw),n.beginPath(),n.moveTo(0,-12),n.lineTo(8,8),n.lineTo(0,4),n.lineTo(-8,8),n.closePath(),n.fillStyle="#ffffff",n.shadowColor="#4ad9ff",n.shadowBlur=14,n.fill(),n.shadowBlur=0,n.strokeStyle="#0a1020",n.lineWidth=2,n.stroke(),n.restore(),n.font="800 10px Manrope, sans-serif",n.textAlign="center",n.fillStyle="#9fe4ff",n.strokeStyle="rgba(6,11,20,0.85)",n.lineWidth=3;const m=v-20;n.strokeText("YOU",g,m),n.fillText("YOU",g,m)}}function ex(n){const e=G.mapCanvas.getBoundingClientRect(),t=n.clientX-e.left,i=n.clientY-e.top;let s=null;for(const r of et.pins){const a=Math.hypot(r.x-t,r.y-i);a<26&&(!s||a<s.d)&&(s={id:r.id,d:a})}s&&(fl(s.id),ut.click())}function tx(){if(ge.paused||ge.mode==="menu"||ge.mode==="results"||et.open)return;ge.paused=!0;const n=ge.mode==="event"&&z&&z.phase!=="finished";G.restartBtn.disabled=!n,G.restartBtn.style.display=n?"":"none",G.quitBtn.style.display=n?"":"none",at(G.pauseOverlay,!0),ut.beep(440,.08,.06,"triangle")}function wu(){ge.paused&&(ge.paused=!1,at(G.pauseOverlay,!1))}function nx(){ge.paused?wu():tx()}function ix(){if(!z)return;const n=z.ev.id;ge.paused=!1,at(G.pauseOverlay,!1),ga(n)}function sx(){ge.paused=!1,at(G.pauseOverlay,!1),k_()}function rx(n,e){vn=e;const t=()=>{Zn(),window.removeEventListener("pointerdown",t),window.removeEventListener("keydown",t)};window.addEventListener("pointerdown",t),window.addEventListener("keydown",t),window.addEventListener("keydown",s=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&s.preventDefault(),!s.repeat){if(En.keys.add(s.code),s.code==="KeyV"){dh();return}if(s.code==="KeyM"){et.open?Ci():ge.paused||cs();return}if(s.code==="Escape"){if(et.open){Ci();return}if(ge.mode==="menu")return;if(ge.mode==="results"){cl();return}nx();return}if(!(ge.paused||et.open)){if(ge.mode==="menu"){(s.code==="Enter"||s.code==="NumpadEnter")&&hl();return}if(s.code==="KeyC"){He.mode=(He.mode+1)%rl.length,He.snap=!0,Hi(`Camera · ${rl[He.mode].name}`,"","#4ad9ff",1200),ut.click();return}if(s.code==="KeyR"){R_();return}s.code==="KeyE"&&ge.mode==="free"&&ge.nearestEvent&&ge.nearestEvent.dist<19&&(Zn(),ga(ge.nearestEvent.ev.id))}}}),window.addEventListener("keyup",s=>En.keys.delete(s.code)),window.addEventListener("blur",()=>{En.keys.clear(),fh()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(En.keys.clear(),fh())});const i=(s,r)=>{if(!s)return;const a=l=>{l.preventDefault(),En.touch[r]=!0,s.classList.add("pressed"),Zn();try{s.setPointerCapture(l.pointerId)}catch{}},o=l=>{En.touch[r]=!1,s.classList.remove("pressed")};s.addEventListener("pointerdown",a),s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("lostpointercapture",o),s.addEventListener("contextmenu",l=>l.preventDefault())};i(G.touchLeft,"left"),i(G.touchRight,"right"),i(G.touchThrottle,"throttle"),i(G.touchBrake,"brake"),i(G.touchHandbrake,"handbrake"),G.startBtn.addEventListener("click",()=>{hl()}),G.menuMapBtn.addEventListener("click",()=>{Zn(),ut.click(),cs()}),G.mapBtn.addEventListener("click",()=>{et.open?Ci():cs()}),G.audioBtn.addEventListener("click",dh),G.mapClose.addEventListener("click",()=>Ci()),G.mapOverlay.addEventListener("pointerdown",s=>{s.target===G.mapOverlay&&Ci()}),G.mapCanvas.addEventListener("click",ex),G.eventList.addEventListener("click",s=>{const r=s.target.closest(".ev-card");r&&(Zn(),ut.click(),fl(r.dataset.id))}),G.eventList.addEventListener("dblclick",s=>{const r=s.target.closest(".ev-card");r&&Eu(r.dataset.id)}),G.nextEvent.addEventListener("click",()=>{ge.mode!=="free"||ge.paused||(cs(),ge.nearestEvent&&fl(ge.nearestEvent.ev.id),ut.click())}),G.resumeBtn.addEventListener("click",wu),G.restartBtn.addEventListener("click",ix),G.pauseMapBtn.addEventListener("click",()=>{at(G.pauseOverlay,!1),ge.paused=!1,cs()}),G.quitBtn.addEventListener("click",sx),G.resultContinue.addEventListener("click",()=>{cl(),ut.click()}),G.resultRetry.addEventListener("click",()=>{B_()}),G.resultMap.addEventListener("click",()=>{ut.click(),cs()}),window.addEventListener("resize",ph),window.addEventListener("orientationchange",()=>setTimeout(ph,150))}function fh(){for(const n of Object.keys(En.touch))En.touch[n]=!1;for(const n of[G.touchLeft,G.touchRight,G.touchThrottle,G.touchBrake,G.touchHandbrake])n&&n.classList.remove("pressed")}function dh(){Zn(),ut.setMuted(!ut.muted),G.audioBtn.classList.toggle("muted",ut.muted),G.audioBtn.setAttribute("aria-pressed",String(ut.muted)),ut.muted||ut.click()}function ph(){if(!vn)return;const n=window.innerWidth,e=window.innerHeight;vn.aspect=n/e,vn.updateProjectionMatrix(),Tn&&Tn.setSize(n,e),et.open&&(Tu(),va())}let dl=performance.now(),oo=0;function ax(n){const e=ge.time;ge.time+=n,Dt.update(n,e,vn,P_.set(je.physics.x,nt(je.physics.x,je.physics.z)+.8,je.physics.z));let t=0;for(const i of _n){const s=Dt.eventMarkers[i.id];if(!s)continue;const r=z&&z.ev.id===i.id,a=.5+.5*Math.sin(e*2.2+t*1.3);s.beam.material.opacity=r?.1:.45+a*.25,s.ring.material.opacity=r?.25:.55+a*.35,s.ring.scale.setScalar(1+a*.06),s.ring.rotation.z=e*.25+t,s.label.position.y=7.6+Math.sin(e*1.4+t)*.15,s.label.material.opacity=r?.15:.96,t++}if(ge.paused){ox();return}if(ge.mode==="menu"){yu(n),je.sync(n,!0),ls(n);return}if(ge.mode==="free"){const i=lh(n);H_(n,i),Xs(n,!0),gh(n,i),ls(n);return}if(ge.mode==="event"&&z){if(z.phase==="countdown"){U_(n);const i=je.physics;i.throttle=Ut(i.throttle,ui.throttle,10,n),i.rpm=Ut(i.rpm,950+ui.throttle*3200,6,n),Xs(n,!1),ls(n);return}if(z.phase==="racing"){z.raceTime+=n,z.goT>0&&(z.goT-=n,z.goT<=0&&zi());const i=lh(n);z.topSpeed=Math.max(z.topSpeed,je.physics.speed*3.6),N_(),lx(n),ch(n),gh(n,i),ls(n),Xs(n,!0),z.ev.type==="drift"?z.raceTime>=z.ev.duration&&hh():z.playerDist>=z.ed.totalLen-.5&&hh();return}if(z.phase==="finished"){z.goT>0&&(z.goT-=n,z.goT<=0&&zi()),mh(n),ch(n),ls(n),Xs(n,!1),z.finishDelay-=n,z.finishDelay<=0&&!z.resultsShown&&O_();return}}if(ge.mode==="results"){mh(n),ls(n),Xs(n,!1);return}}function ox(n){vn&&(vn.position.copy(He.pos),vn.lookAt(He.look))}const lo={throttle:0,brake:0,steer:0,handbrake:0};function mh(n){lo.brake=$e(je.physics.vLong/14,0,.55),lo.steer=0;const e=Math.max(1,Math.ceil(n/(1/120))),t=n/e;for(let i=0;i<e;i++)Mu(t,lo);je.sync(n)}function lx(n){if(!z||z.ev.type!=="drift"||z.phase!=="racing")return;const e=je.physics;e.drifting&&e.speed>6.5?(z.driftStreak+=n,z.driftGrace=1.1,z.driftCombo=Math.min(4,1+Math.floor(z.driftStreak/2.4)*.5),z.driftScore+=n*200*(.55+e.driftIntensity*1.3)*z.driftCombo):z.driftGrace>0&&(z.driftGrace-=n,z.driftGrace<=0&&(z.driftStreak=0,z.driftCombo=1))}let qr=0;function gh(n,e){const t=je.physics,i=e&&!e.onRoad?$e(t.speed/14,0,1):0,s=t.tireSmoke,r=$e(s*1.1+i*.55,0,1.2);if(r<.12){qr=0;return}qr+=n;const a=s>.3?.028:.06,o=Math.sin(t.yaw),l=Math.cos(t.yaw),c=Math.cos(t.yaw),h=-Math.sin(t.yaw),u=nt(t.x,t.z);for(;qr>a;){qr-=a;const d=Math.random()<.5?-1:1,f=t.x-o*1.45+c*d*.86,g=t.z-l*1.45+h*d*.86,v=s>.3?15722973:e&&e.type==="lavender"?12166112:13151614;A_(f,u+.22,g,t.vx-o*4+(Math.random()-.5)*2,t.vz-l*4+(Math.random()-.5)*2,v,Math.min(1,r))}}function cx(){if(!ut.ready)return;const n=je.physics,e=!ge.paused&&!et.open&&(ge.mode==="free"||ge.mode==="event"&&z&&z.phase!=="countdown"),t=n.surface&&n.surface.onRoad===!1?$e(n.speed/16,0,1):0;ut.update({rpm:n.rpm,throttle:n.throttle,speed:n.speed,screech:n.screech||0,offroad:t,active:e,gear:n.gear})}function Au(n){if(requestAnimationFrame(Au),!ge.ready)return;let e=(n-dl)/1e3;dl=n,e>0||(e=1/60),e=Math.min(e,.05),ax(e),X_(e),cx(),Z_(),et.open&&(oo+=e,oo>.2&&(oo=0,va())),Tn?Tn.render():vn&&pl&&pl.render($n,vn)}let pl=null;function hx(n,e,t){pl=n,vn=t,dl=performance.now(),Bl(),G.region.textContent=mu(je.physics.x,je.physics.z),requestAnimationFrame(Au),Tn.render()}E_();
