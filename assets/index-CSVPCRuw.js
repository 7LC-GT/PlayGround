(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Ml="180",Dd=0,oh=1,Nd=2,ef=1,tf=2,ui=3,Mi=0,ln=1,Zt=2,vi=0,Ns=1,rs=2,ch=3,lh=4,Ud=5,ts=100,Fd=101,kd=102,Od=103,zd=104,Bd=200,Hd=201,Gd=202,Vd=203,gc=204,bc=205,Wd=206,Xd=207,jd=208,qd=209,Yd=210,Kd=211,Jd=212,$d=213,Zd=214,xc=0,vc=1,_c=2,zs=3,yc=4,Mc=5,Sc=6,wc=7,nf=0,Qd=1,ep=2,Bi=0,sf=1,rf=2,af=3,Sl=4,of=5,cf=6,lf=7,hh="attached",tp="detached",hf=300,Bs=301,Hs=302,Tc=303,Ec=304,ao=306,Si=1e3,zi=1001,Ja=1002,hn=1003,uf=1004,wr=1005,yn=1006,Ga=1007,di=1008,ti=1009,ff=1010,df=1011,Nr=1012,wl=1013,os=1014,Gn=1015,_i=1016,Tl=1017,El=1018,Ur=1020,pf=35902,mf=35899,gf=1021,bf=1022,Ln=1023,Fr=1026,kr=1027,Al=1028,Rl=1029,xf=1030,Cl=1031,Pl=1033,Va=33776,Wa=33777,Xa=33778,ja=33779,Ac=35840,Rc=35841,Cc=35842,Pc=35843,Lc=36196,Ic=37492,Dc=37496,Nc=37808,Uc=37809,Fc=37810,kc=37811,Oc=37812,zc=37813,Bc=37814,Hc=37815,Gc=37816,Vc=37817,Wc=37818,Xc=37819,jc=37820,qc=37821,Yc=36492,Kc=36494,Jc=36495,$c=36283,Zc=36284,Qc=36285,el=36286,Or=2300,zr=2301,yo=2302,uh=2400,fh=2401,dh=2402,np=2500,ip=0,vf=1,tl=2,sp=3200,rp=3201,_f=0,ap=1,ki="",Gt="srgb",fn="srgb-linear",$a="linear",vt="srgb",us=7680,ph=519,op=512,cp=513,lp=514,yf=515,hp=516,up=517,fp=518,dp=519,nl=35044,pp=35048,mh="300 es",Zn=2e3,Za=2001;class Qs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gh=1234567;const Ar=Math.PI/180,Gs=180/Math.PI;function Dn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Ll(i,e){return(i%e+e)%e}function mp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function gp(i,e,t){return i!==e?(t-i)/(e-i):0}function Rr(i,e,t){return(1-t)*i+t*e}function bp(i,e,t,n){return Rr(i,e,1-Math.exp(-t*n))}function xp(i,e=1){return e-Math.abs(Ll(i,e*2)-e)}function vp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mp(i,e){return i+Math.random()*(e-i)}function Sp(i){return i*(.5-Math.random())}function wp(i){i!==void 0&&(gh=i);let e=gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tp(i){return i*Ar}function Ep(i){return i*Gs}function Ap(i){return(i&i-1)===0&&i!==0}function Rp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pp(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Lp={DEG2RAD:Ar,RAD2DEG:Gs,generateUUID:Dn,clamp:lt,euclideanModulo:Ll,mapLinear:mp,inverseLerp:gp,lerp:Rr,damp:bp,pingpong:xp,smoothstep:vp,smootherstep:_p,randInt:yp,randFloat:Mp,randFloatSpread:Sp,seededRandom:wp,degToRad:Tp,radToDeg:Ep,isPowerOfTwo:Ap,ceilPowerOfTwo:Rp,floorPowerOfTwo:Cp,setQuaternionFromProperEuler:Pp,normalize:yt,denormalize:Hn};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=b;return}if(u!==b||c!==d||l!==f||h!==g){let m=1-o;const p=c*d+l*f+h*g+u*b,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const S=Math.sqrt(_),T=Math.atan2(S,p*v);m=Math.sin(m*T)/S,o=Math.sin(o*T)/S}const x=o*v;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+b*x,m===1-o){const S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mo.copy(this).projectOnVector(e),this.sub(Mo)}reflect(e){return this.sub(Mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mo=new D,bh=new Nn;class at{constructor(e,t,n,s,r,a,o,c,l){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],b=s[0],m=s[3],p=s[6],v=s[1],_=s[4],x=s[7],S=s[2],T=s[5],R=s[8];return r[0]=a*b+o*v+c*S,r[3]=a*m+o*_+c*T,r[6]=a*p+o*x+c*R,r[1]=l*b+h*v+u*S,r[4]=l*m+h*_+u*T,r[7]=l*p+h*x+u*R,r[2]=d*b+f*v+g*S,r[5]=d*m+f*_+g*T,r[8]=d*p+f*x+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(So.makeScale(e,t)),this}rotate(e){return this.premultiply(So.makeRotation(-e)),this}translate(e,t){return this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const So=new at;function Mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ip(){const i=Br("canvas");return i.style.display="block",i}const xh={};function Hr(i){i in xh||(xh[i]=!0,console.warn(i))}function Dp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const vh=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){const i={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?$a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fn]:{primaries:e,whitePoint:n,transfer:$a,toXYZ:vh,fromXYZ:_h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:vh,fromXYZ:_h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}const mt=Np();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let fs;class Up{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Br("canvas")),fs.width=e.width,fs.height=e.height;const s=fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Br("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fp=0;class Il{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wo(s[a].image)):r.push(wo(s[a]))}else r=wo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Up.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kp=0;const To=new D;class Vt extends Qs{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=zi,s=zi,r=yn,a=di,o=Ln,c=ti,l=Vt.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Dn(),this.name="",this.source=new Il(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(To).x}get height(){return this.source.getSize(To).y}get depth(){return this.source.getSize(To).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=hf;Vt.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,n=0,s=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,x=(f+1)/2,S=(p+1)/2,T=(h+d)/4,R=(u+b)/4,C=(g+m)/4;return _>x&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=R/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=C/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=R/r,s=C/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-b)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Op extends Qs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Vt(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Il(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends Op{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Sf extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zp extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ei{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),ta.subVectors(this.max,ar),ds.subVectors(e.a,ar),ps.subVectors(e.b,ar),ms.subVectors(e.c,ar),Ri.subVectors(ps,ds),Ci.subVectors(ms,ps),Vi.subVectors(ds,ms);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Vi.z,Vi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Vi.z,0,-Vi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Vi.y,Vi.x,0];return!Eo(t,ds,ps,ms,ta)||(t=[1,0,0,0,1,0,0,0,1],!Eo(t,ds,ps,ms,ta))?!1:(na.crossVectors(Ri,Ci),t=[na.x,na.y,na.z],Eo(t,ds,ps,ms,ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ri=[new D,new D,new D,new D,new D,new D,new D,new D],Un=new D,ea=new Ei,ds=new D,ps=new D,ms=new D,Ri=new D,Ci=new D,Vi=new D,ar=new D,ta=new D,na=new D,Wi=new D;function Eo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);const o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),c=e.dot(Wi),l=t.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Bp=new Ei,or=new D,Ao=new D;class ni{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Bp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);const t=or.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(Ao)),this.expandByPoint(or.copy(e.center).sub(Ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ai=new D,Ro=new D,ia=new D,Pi=new D,Co=new D,sa=new D,Po=new D;class oo{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ro.copy(e).add(t).multiplyScalar(.5),ia.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(Ro);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ia),o=Pi.dot(this.direction),c=-Pi.dot(ia),l=Pi.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ro).addScaledVector(ia,d),f}intersectSphere(e,t){ai.subVectors(e.center,this.origin);const n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){Co.subVectors(t,e),sa.subVectors(n,e),Po.crossVectors(Co,sa);let a=this.direction.dot(Po),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pi.subVectors(this.origin,e);const c=o*this.direction.dot(sa.crossVectors(Pi,sa));if(c<0)return null;const l=o*this.direction.dot(Co.cross(Pi));if(l<0||c+l>a)return null;const h=-o*Pi.dot(Po);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,g,b,m){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,b,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d+b*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-b*u}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hp,e,Gp)}lookAt(e,t,n){const s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Li.crossVectors(n,bn),Li.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Li.crossVectors(n,bn)),Li.normalize(),ra.crossVectors(bn,Li),s[0]=Li.x,s[4]=ra.x,s[8]=bn.x,s[1]=Li.y,s[5]=ra.y,s[9]=bn.y,s[2]=Li.z,s[6]=ra.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],b=n[6],m=n[10],p=n[14],v=n[3],_=n[7],x=n[11],S=n[15],T=s[0],R=s[4],C=s[8],y=s[12],M=s[1],E=s[5],N=s[9],U=s[13],k=s[2],z=s[6],W=s[10],q=s[14],I=s[3],ee=s[7],te=s[11],pe=s[15];return r[0]=a*T+o*M+c*k+l*I,r[4]=a*R+o*E+c*z+l*ee,r[8]=a*C+o*N+c*W+l*te,r[12]=a*y+o*U+c*q+l*pe,r[1]=h*T+u*M+d*k+f*I,r[5]=h*R+u*E+d*z+f*ee,r[9]=h*C+u*N+d*W+f*te,r[13]=h*y+u*U+d*q+f*pe,r[2]=g*T+b*M+m*k+p*I,r[6]=g*R+b*E+m*z+p*ee,r[10]=g*C+b*N+m*W+p*te,r[14]=g*y+b*U+m*q+p*pe,r[3]=v*T+_*M+x*k+S*I,r[7]=v*R+_*E+x*z+S*ee,r[11]=v*C+_*N+x*W+S*te,r[15]=v*y+_*U+x*q+S*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+b*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],b=e[13],m=e[14],p=e[15],v=u*m*l-b*d*l+b*c*f-o*m*f-u*c*p+o*d*p,_=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,x=h*b*l-g*u*l+g*o*f-a*b*f-h*o*p+a*u*p,S=g*u*c-h*b*c-g*o*d+a*b*d+h*o*m-a*u*m,T=t*v+n*_+s*x+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=v*R,e[1]=(b*d*r-u*m*r-b*s*f+n*m*f+u*s*p-n*d*p)*R,e[2]=(o*m*r-b*c*r+b*s*l-n*m*l-o*s*p+n*c*p)*R,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*R,e[4]=_*R,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*R,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*R,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*R,e[8]=x*R,e[9]=(g*u*r-h*b*r-g*n*f+t*b*f+h*n*p-t*u*p)*R,e[10]=(a*b*r-g*o*r+g*n*l-t*b*l-a*n*p+t*o*p)*R,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*R,e[12]=S*R,e[13]=(h*b*s-g*u*s+g*n*d-t*b*d-h*n*m+t*u*m)*R,e[14]=(g*o*s-a*b*s-g*n*c+t*b*c+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,b=a*h,m=a*u,p=o*u,v=c*l,_=c*h,x=c*u,S=n.x,T=n.y,R=n.z;return s[0]=(1-(b+p))*S,s[1]=(f+x)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(d+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+_)*R,s[9]=(m-v)*R,s[10]=(1-(d+b))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=gs.set(s[0],s[1],s[2]).length();const a=gs.set(s[4],s[5],s[6]).length(),o=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);const l=1/r,h=1/a,u=1/o;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Zn,c=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,b;if(c)g=r/(a-r),b=a*r/(a-r);else if(o===Zn)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Za)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zn,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,b;if(c)g=1/(a-r),b=a/(a-r);else if(o===Zn)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===Za)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gs=new D,Fn=new nt,Hp=new D(0,0,0),Gp=new D(1,1,1),Li=new D,ra=new D,bn=new D,yh=new nt,Mh=new Nn;class pn{constructor(e=0,t=0,n=0,s=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class wf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vp=0;const Sh=new D,bs=new Nn,oi=new nt,aa=new D,cr=new D,Wp=new D,Xp=new Nn,wh=new D(1,0,0),Th=new D(0,1,0),Eh=new D(0,0,1),Ah={type:"added"},jp={type:"removed"},xs={type:"childadded",child:null},Lo={type:"childremoved",child:null};class It extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new D,t=new pn,n=new Nn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new at}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(wh,e)}rotateY(e){return this.rotateOnAxis(Th,e)}rotateZ(e){return this.rotateOnAxis(Eh,e)}translateOnAxis(e,t){return Sh.copy(e).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wh,e)}translateY(e){return this.translateOnAxis(Th,e)}translateZ(e){return this.translateOnAxis(Eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(cr,aa,this.up):oi.lookAt(aa,cr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(oi),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ah),xs.child=e,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jp),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ah),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,Wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}It.DEFAULT_UP=new D(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new D,ci=new D,Io=new D,li=new D,vs=new D,_s=new D,Rh=new D,Do=new D,No=new D,Uo=new D,Fo=new bt,ko=new bt,Oo=new bt;class Pn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),ci.subVectors(n,t),Io.subVectors(e,t);const a=kn.dot(kn),o=kn.dot(ci),c=kn.dot(Io),l=ci.dot(ci),h=ci.dot(Io),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(a,li.y),c.addScaledVector(o,li.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Fo.setScalar(0),ko.setScalar(0),Oo.setScalar(0),Fo.fromBufferAttribute(e,t),ko.fromBufferAttribute(e,n),Oo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Fo,r.x),a.addScaledVector(ko,r.y),a.addScaledVector(Oo,r.z),a}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),ci.subVectors(e,t),kn.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),kn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Pn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;vs.subVectors(s,n),_s.subVectors(r,n),Do.subVectors(e,n);const c=vs.dot(Do),l=_s.dot(Do);if(c<=0&&l<=0)return t.copy(n);No.subVectors(e,s);const h=vs.dot(No),u=_s.dot(No);if(h>=0&&u<=h)return t.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(vs,a);Uo.subVectors(e,r);const f=vs.dot(Uo),g=_s.dot(Uo);if(g>=0&&f<=g)return t.copy(r);const b=f*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(_s,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Rh.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Rh,o);const p=1/(m+b+d);return a=b*p,o=d*p,t.copy(n).addScaledVector(vs,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},oa={h:0,s:0,l:0};function zo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Ll(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zo(a,r,e+1/3),this.g=zo(a,r,e),this.b=zo(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return mt.workingToColorSpace(Jt.copy(this),e),Math.round(lt(Jt.r*255,0,255))*65536+Math.round(lt(Jt.g*255,0,255))*256+Math.round(lt(Jt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Jt.copy(this),t);const n=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Gt){mt.workingToColorSpace(Jt.copy(this),e);const t=Jt.r,n=Jt.g,s=Jt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(oa);const n=Rr(Ii.h,oa.h,t),s=Rr(Ii.s,oa.s,t),r=Rr(Ii.l,oa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new xe;xe.NAMES=Tf;let qp=0;class Xn extends Qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=Ns,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=bc,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gc&&(n.blendSrc=this.blendSrc),this.blendDst!==bc&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class cn extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zt=new D,ca=new le;let Yp=0;class Dt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nl,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nl&&(e.usage=this.usage),e}}class Ef extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Af extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class wt extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Kp=0;const An=new nt,Bo=new It,ys=new D,xn=new Ei,lr=new Ei,jt=new D;class Ot extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?Af:Ef)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Bo.lookAt(e),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(xn.min,lr.min),xn.expandByPoint(jt),jt.addVectors(xn.max,lr.max),xn.expandByPoint(jt)):(xn.expandByPoint(lr.min),xn.expandByPoint(lr.max))}xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)jt.fromBufferAttribute(o,l),c&&(ys.fromBufferAttribute(e,l),jt.add(ys)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new D,c[C]=new D;const l=new D,h=new D,u=new D,d=new le,f=new le,g=new le,b=new D,m=new D;function p(C,y,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),o[C].add(b),o[y].add(b),o[M].add(b),c[C].add(m),c[y].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,y=v.length;C<y;++C){const M=v[C],E=M.start,N=M.count;for(let U=E,k=E+N;U<k;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const _=new D,x=new D,S=new D,T=new D;function R(C){S.fromBufferAttribute(s,C),T.copy(S);const y=o[C];_.copy(y),_.sub(S.multiplyScalar(S.dot(y))).normalize(),x.crossVectors(T,y);const E=x.dot(c[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,E)}for(let C=0,y=v.length;C<y;++C){const M=v[C],E=M.start,N=M.count;for(let U=E,k=E+N;U<k;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Dt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ch=new nt,Xi=new oo,la=new ni,Ph=new D,ha=new D,ua=new D,fa=new D,Ho=new D,da=new D,Lh=new D,pa=new D;class Be extends It{constructor(e=new Ot,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){da.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Ho.fromBufferAttribute(u,e),a?da.addScaledVector(Ho,h):da.addScaledVector(Ho.sub(t),h))}t.add(da)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(la.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(la,Ph)===null||Xi.origin.distanceToSquared(Ph)>(e.far-e.near)**2))&&(Ch.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){const m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,S=_;x<S;x+=3){const T=o.getX(x),R=o.getX(x+1),C=o.getX(x+2);s=ma(this,p,e,n,l,h,u,T,R,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){const v=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=ma(this,a,e,n,l,h,u,v,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){const m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,S=_;x<S;x+=3){const T=x,R=x+1,C=x+2;s=ma(this,p,e,n,l,h,u,T,R,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){const v=m,_=m+1,x=m+2;s=ma(this,a,e,n,l,h,u,v,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Jp(i,e,t,n,s,r,a,o){let c;if(e.side===ln?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Mi,o),c===null)return null;pa.copy(o),pa.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(pa);return l<t.near||l>t.far?null:{distance:l,point:pa.clone(),object:i}}function ma(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ha),i.getVertexPosition(c,ua),i.getVertexPosition(l,fa);const h=Jp(i,e,t,n,ha,ua,fa,Lh);if(h){const u=new D;Pn.getBarycoord(Lh,ha,ua,fa,u),s&&(h.uv=Pn.getInterpolatedAttribute(s,o,c,l,u,new le)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,o,c,l,u,new le)),a&&(h.normal=Pn.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new D,materialIndex:0};Pn.getNormal(ha,ua,fa,d.normal),h.face=d,h.barycoord=u}return h}class Ai extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2));function g(b,m,p,v,_,x,S,T,R,C,y){const M=x/R,E=S/C,N=x/2,U=S/2,k=T/2,z=R+1,W=C+1;let q=0,I=0;const ee=new D;for(let te=0;te<W;te++){const pe=te*E-U;for(let Le=0;Le<z;Le++){const Oe=Le*M-N;ee[b]=Oe*v,ee[m]=pe*_,ee[p]=k,l.push(ee.x,ee.y,ee.z),ee[b]=0,ee[m]=0,ee[p]=T>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(Le/R),u.push(1-te/C),q+=1}}for(let te=0;te<C;te++)for(let pe=0;pe<R;pe++){const Le=d+pe+z*te,Oe=d+pe+z*(te+1),Xe=d+(pe+1)+z*(te+1),je=d+(pe+1)+z*te;c.push(Le,Oe,je),c.push(Oe,Xe,je),I+=6}o.addGroup(f,I,y),f+=I,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){const e={};for(let t=0;t<i.length;t++){const n=Vs(i[t]);for(const s in n)e[s]=n[s]}return e}function $p(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Gr={clone:Vs,merge:rn};var Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=$p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Cf extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new D,Ih=new le,Dh=new le;class on extends Cf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Ih,Dh),t.subVectors(Dh,Ih)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ms=-90,Ss=1;class e0 extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(Ms,Ss,e,t);s.layers=this.layers,this.add(s);const r=new on(Ms,Ss,e,t);r.layers=this.layers,this.add(r);const a=new on(Ms,Ss,e,t);a.layers=this.layers,this.add(a);const o=new on(Ms,Ss,e,t);o.layers=this.layers,this.add(o);const c=new on(Ms,Ss,e,t);c.layers=this.layers,this.add(c);const l=new on(Ms,Ss,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Za)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Pf extends Vt{constructor(e=[],t=Bs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class t0 extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:vi});r.uniforms.tEquirect.value=t;const a=new Be(s,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=yn),new e0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class tn extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const n0={type:"move"};class Go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Dl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new Dl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Lf extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class If{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nl,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new D;class Vr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Vr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class co extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ws;const hr=new D,Ts=new D,Es=new D,As=new le,ur=new le,Df=new nt,ga=new D,fr=new D,ba=new D,Nh=new le,Vo=new le,Uh=new le;class Nl extends It{constructor(e=new co){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new Ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new If(t,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new Vr(n,3,0,!1)),ws.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=ws,this.material=e,this.center=new le(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),Df.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-Es.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;xa(ga.set(-.5,-.5,0),Es,a,Ts,s,r),xa(fr.set(.5,-.5,0),Es,a,Ts,s,r),xa(ba.set(.5,.5,0),Es,a,Ts,s,r),Nh.set(0,0),Vo.set(1,0),Uh.set(1,1);let o=e.ray.intersectTriangle(ga,fr,ba,!1,hr);if(o===null&&(xa(fr.set(-.5,.5,0),Es,a,Ts,s,r),Vo.set(0,1),o=e.ray.intersectTriangle(ga,ba,fr,!1,hr),o===null))return;const c=e.ray.origin.distanceTo(hr);c<e.near||c>e.far||t.push({distance:c,point:hr.clone(),uv:Pn.getInterpolation(hr,ga,fr,ba,Nh,Vo,Uh,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function xa(i,e,t,n,s,r){As.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ur.x=r*As.x-s*As.y,ur.y=s*As.x+r*As.y):ur.copy(As),i.copy(e),i.x+=ur.x,i.y+=ur.y,i.applyMatrix4(Df)}const Fh=new D,kh=new bt,Oh=new bt,i0=new D,zh=new nt,va=new D,Wo=new ni,Bh=new nt,Xo=new oo;class s0 extends Be{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hh,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ei),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,va),this.boundingBox.expandByPoint(va)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,va),this.boundingSphere.expandByPoint(va)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(s),e.ray.intersectsSphere(Wo)!==!1&&(Bh.copy(s).invert(),Xo.copy(e.ray).applyMatrix4(Bh),!(this.boundingBox!==null&&Xo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;kh.fromBufferAttribute(s.attributes.skinIndex,e),Oh.fromBufferAttribute(s.attributes.skinWeight,e),Fh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Oh.getComponent(r);if(a!==0){const o=kh.getComponent(r);zh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(i0.copy(Fh).applyMatrix4(zh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Nf extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Uf extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=hn,h=hn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hh=new nt,r0=new nt;class Ul{constructor(e=[],t=[]){this.uuid=Dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:r0;Hh.multiplyMatrices(o,t[r]),Hh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ul(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Uf(t,e,e,Ln,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Nf),this.bones.push(a),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class il extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Rs=new nt,Gh=new nt,_a=[],Vh=new Ei,a0=new nt,dr=new Be,pr=new ni;class Fl extends Be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,a0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),Vh.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Vh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),pr.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),Gh.multiplyMatrices(n,Rs),dr.matrixWorld=Gh,dr.raycast(e,_a);for(let a=0,o=_a.length;a<o;a++){const c=_a[a];c.instanceId=r,c.object=this,t.push(c)}_a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uf(new Float32Array(s*this.count),s,this.count,Al,Gn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const jo=new D,o0=new D,c0=new at;class Zi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=jo.subVectors(n,t).cross(o0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(jo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||c0.getNormalMatrix(e),s=this.coplanarPoint(jo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new ni,l0=new le(.5,.5),ya=new D;class kl{constructor(e=new Zi,t=new Zi,n=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],b=r[9],m=r[10],p=r[11],v=r[12],_=r[13],x=r[14],S=r[15];if(s[0].setComponents(l-a,f-h,p-g,S-v).normalize(),s[1].setComponents(l+a,f+h,p+g,S+v).normalize(),s[2].setComponents(l+o,f+u,p+b,S+_).normalize(),s[3].setComponents(l-o,f-u,p-b,S-_).normalize(),n)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,f-d,p-m,S-x).normalize();else if(s[4].setComponents(l-c,f-d,p-m,S-x).normalize(),t===Zn)s[5].setComponents(l+c,f+d,p+m,S+x).normalize();else if(t===Za)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);const t=l0.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lo extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qa=new D,eo=new D,Wh=new nt,mr=new oo,Ma=new ni,qo=new D,Xh=new D;class Ol extends It{constructor(e=new Ot,t=new lo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Qa.fromBufferAttribute(t,s-1),eo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qa.distanceTo(eo);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,e.ray.intersectsSphere(Ma)===!1)return;Wh.copy(s).invert(),mr.copy(e.ray).applyMatrix4(Wh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){const p=h.getX(b),v=h.getX(b+1),_=Sa(this,e,mr,c,p,v,b);_&&t.push(_)}if(this.isLineLoop){const b=h.getX(g-1),m=h.getX(f),p=Sa(this,e,mr,c,b,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){const p=Sa(this,e,mr,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){const b=Sa(this,e,mr,c,g-1,f,g-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Sa(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Qa.fromBufferAttribute(o,s),eo.fromBufferAttribute(o,r),t.distanceSqToSegment(Qa,eo,qo,Xh)>n)return;qo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(qo);if(!(l<e.near||l>e.far))return{distance:l,point:Xh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const jh=new D,qh=new D;class zl extends Ol{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)jh.fromBufferAttribute(t,s),qh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jh.distanceTo(qh);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class h0 extends Ol{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ff extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yh=new nt,sl=new oo,wa=new ni,Ta=new D;class u0 extends It{constructor(e=new Ot,t=new Ff){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;Yh.copy(s).invert(),sl.copy(e.ray).applyMatrix4(Yh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,b=f;g<b;g++){const m=l.getX(g);Ta.fromBufferAttribute(u,m),Kh(Ta,m,c,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,b=f;g<b;g++)Ta.fromBufferAttribute(u,g),Kh(Ta,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Kh(i,e,t,n,s,r,a){const o=sl.distanceSqToPoint(i);if(o<t){const c=new D;sl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class f0 extends Vt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kf extends Vt{constructor(e,t,n=os,s,r,a,o=hn,c=hn,l,h=Fr,u=1){if(h!==Fr&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Il(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Of extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ws extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new D,h=new le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Et extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const b=[],m=n/2;let p=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(f,2));function v(){const x=new D,S=new D;let T=0;const R=(t-e)/n;for(let C=0;C<=r;C++){const y=[],M=C/r,E=M*(t-e)+e;for(let N=0;N<=s;N++){const U=N/s,k=U*c+o,z=Math.sin(k),W=Math.cos(k);S.x=E*z,S.y=-M*n+m,S.z=E*W,u.push(S.x,S.y,S.z),x.set(z,R,W).normalize(),d.push(x.x,x.y,x.z),f.push(U,1-M),y.push(g++)}b.push(y)}for(let C=0;C<s;C++)for(let y=0;y<r;y++){const M=b[y][C],E=b[y+1][C],N=b[y+1][C+1],U=b[y][C+1];(e>0||y!==0)&&(h.push(M,E,U),T+=3),(t>0||y!==r-1)&&(h.push(E,N,U),T+=3)}l.addGroup(p,T,0),p+=T}function _(x){const S=g,T=new le,R=new D;let C=0;const y=x===!0?e:t,M=x===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const E=g;for(let N=0;N<=s;N++){const k=N/s*c+o,z=Math.cos(k),W=Math.sin(k);R.x=y*W,R.y=m*M,R.z=y*z,u.push(R.x,R.y,R.z),d.push(0,M,0),T.x=z*.5+.5,T.y=W*.5*M+.5,f.push(T.x,T.y),g++}for(let N=0;N<s;N++){const U=S+N,k=E+N;x===!0?h.push(k,k+1,U):h.push(k+1,k,U),C+=3}l.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jn extends Et{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new jn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bl extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const _=new D,x=new D,S=new D;for(let T=0;T<t.length;T+=3)f(t[T+0],_),f(t[T+1],x),f(t[T+2],S),c(_,x,S,v)}function c(v,_,x,S){const T=S+1,R=[];for(let C=0;C<=T;C++){R[C]=[];const y=v.clone().lerp(x,C/T),M=_.clone().lerp(x,C/T),E=T-C;for(let N=0;N<=E;N++)N===0&&C===T?R[C][N]=y:R[C][N]=y.clone().lerp(M,N/E)}for(let C=0;C<T;C++)for(let y=0;y<2*(T-C)-1;y++){const M=Math.floor(y/2);y%2===0?(d(R[C][M+1]),d(R[C+1][M]),d(R[C][M])):(d(R[C][M+1]),d(R[C+1][M+1]),d(R[C+1][M]))}}function l(v){const _=new D;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(v),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){const v=new D;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];const x=m(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;a.push(x,1-S)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const _=a[v+0],x=a[v+2],S=a[v+4],T=Math.max(_,x,S),R=Math.min(_,x,S);T>.9&&R<.1&&(_<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){const x=v*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){const v=new D,_=new D,x=new D,S=new D,T=new le,R=new le,C=new le;for(let y=0,M=0;y<r.length;y+=9,M+=6){v.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),T.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),C.set(a[M+4],a[M+5]),S.copy(v).add(_).add(x).divideScalar(3);const E=m(S);b(T,M+0,v,E),b(R,M+2,_,E),b(C,M+4,x,E)}}function b(v,_,x,S){S<0&&v.x===1&&(a[_]=v.x-1),x.x===0&&x.z===0&&(a[_]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.vertices,e.indices,e.radius,e.details)}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new le:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,s=[],r=[],a=[],o=new D,c=new nt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Hl extends ii{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class d0 extends Hl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Gl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Ea=new D,Yo=new Gl,Ko=new Gl,Jo=new Gl;class zf extends ii{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ea.subVectors(s[0],s[1]).add(s[0]),l=Ea);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ea),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Yo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,b,m),Ko.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,b,m),Jo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Yo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ko.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Jo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Yo.calc(c),Ko.calc(c),Jo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Jh(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function p0(i,e){const t=1-i;return t*t*e}function m0(i,e){return 2*(1-i)*i*e}function g0(i,e){return i*i*e}function Cr(i,e,t,n){return p0(i,e)+m0(i,t)+g0(i,n)}function b0(i,e){const t=1-i;return t*t*t*e}function x0(i,e){const t=1-i;return 3*t*t*i*e}function v0(i,e){return 3*(1-i)*i*i*e}function _0(i,e){return i*i*i*e}function Pr(i,e,t,n,s){return b0(i,e)+x0(i,t)+v0(i,n)+_0(i,s)}class Bf extends ii{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(e,s.x,r.x,a.x,o.x),Pr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class y0 extends ii{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(e,s.x,r.x,a.x,o.x),Pr(e,s.y,r.y,a.y,o.y),Pr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hf extends ii{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class M0 extends ii{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gf extends ii{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(e,s.x,r.x,a.x),Cr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class S0 extends ii{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(e,s.x,r.x,a.x),Cr(e,s.y,r.y,a.y),Cr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vf extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Jh(o,c.x,l.x,h.x,u.x),Jh(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new le().fromArray(s))}return this}}var rl=Object.freeze({__proto__:null,ArcCurve:d0,CatmullRomCurve3:zf,CubicBezierCurve:Bf,CubicBezierCurve3:y0,EllipseCurve:Hl,LineCurve:Hf,LineCurve3:M0,QuadraticBezierCurve:Gf,QuadraticBezierCurve3:S0,SplineCurve:Vf});class w0 extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new rl[s.type]().fromJSON(s))}return this}}class $h extends w0{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Hf(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Gf(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Bf(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Vf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new Hl(e,t,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Vl extends $h{constructor(e){super(e),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new $h().fromJSON(s))}return this}}function T0(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Wf(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=P0(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){const f=i[d],g=i[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Wr(r,a,t,o,c,l,0),a}function Wf(i,e,t,n,s){let r;if(s===H0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Zh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Zh(a/n|0,i[a],i[a+1],r);return r&&Xs(r,r.next)&&(jr(r),r=r.next),r}function cs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xs(t,t.next)||Ft(t.prev,t,t.next)===0)){if(jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&U0(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?A0(i,n,s,r):E0(i)){e.push(c.i,i.i,l.i),jr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=R0(cs(i),e),Wr(i,e,t,n,s,r,2)):a===2&&C0(i,e,t,n,s,r):Wr(cs(i),e,t,n,s,r,1);break}}}function E0(i){const e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Tr(s,o,r,c,a,l,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function A0(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Ft(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(h,u,d),b=Math.max(o,c,l),m=Math.max(h,u,d),p=al(f,g,e,t,n),v=al(b,m,e,t,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=v;){if(_.x>=f&&_.x<=b&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Tr(o,h,c,u,l,d,_.x,_.y)&&Ft(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Tr(o,h,c,u,l,d,x.x,x.y)&&Ft(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=b&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Tr(o,h,c,u,l,d,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=v;){if(x.x>=f&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Tr(o,h,c,u,l,d,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function R0(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Xs(n,s)&&jf(n,t,t.next,s)&&Xr(n,s)&&Xr(s,n)&&(e.push(n.i,t.i,s.i),jr(t),jr(t.next),t=i=s),t=t.next}while(t!==i);return cs(t)}function C0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&O0(a,o)){let c=qf(a,o);a=cs(a,a.next),c=cs(c,c.next),Wr(a,e,t,n,s,r,0),Wr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function P0(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Wf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(k0(l))}s.sort(L0);for(let r=0;r<s.length;r++)t=I0(s[r],t);return t}function L0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function I0(i,e){const t=D0(i,e);if(!t)return e;const n=qf(t,i);return cs(n,n.next),cs(t,t.next)}function D0(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Xs(i,t))return t;do{if(Xs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Xf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);Xr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&N0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function N0(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function U0(i,e,t,n){let s=i;do s.z===0&&(s.z=al(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,F0(s)}function F0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function al(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function k0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Tr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Xf(i,e,t,n,s,r,a,o)}function O0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!z0(i,e)&&(Xr(i,e)&&Xr(e,i)&&B0(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||Xs(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xs(i,e){return i.x===e.x&&i.y===e.y}function jf(i,e,t,n){const s=Ra(Ft(i,e,t)),r=Ra(Ft(i,e,n)),a=Ra(Ft(t,n,i)),o=Ra(Ft(t,n,e));return!!(s!==r&&a!==o||s===0&&Aa(i,t,e)||r===0&&Aa(i,n,e)||a===0&&Aa(t,i,n)||o===0&&Aa(t,e,n))}function Aa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ra(i){return i>0?1:i<0?-1:0}function z0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xr(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function B0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qf(i,e){const t=ol(i.i,i.x,i.y),n=ol(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Zh(i,e,t,n){const s=ol(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ol(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function H0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class G0{static triangulate(e,t,n=2){return T0(e,t,n)}}class Is{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Is.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Qh(e),eu(n,e);let a=e.length;t.forEach(Qh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,eu(n,t[c]);const o=G0.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Qh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function eu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ho extends Ot{constructor(e=new Vl([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:V0;let _,x=!1,S,T,R,C;p&&(_=p.getSpacedPoints(h),x=!0,d=!1,S=p.computeFrenetFrames(h,!1),T=new D,R=new D,C=new D),d||(m=0,f=0,g=0,b=0);const y=o.extractPoints(l);let M=y.shape;const E=y.holes;if(!Is.isClockWise(M)){M=M.reverse();for(let Q=0,se=E.length;Q<se;Q++){const K=E[Q];Is.isClockWise(K)&&(E[Q]=K.reverse())}}function U(Q){const K=10000000000000001e-36;let ne=Q[0];for(let fe=1;fe<=Q.length;fe++){const ce=fe%Q.length,me=Q[ce],Qe=me.x-ne.x,$e=me.y-ne.y,P=Qe*Qe+$e*$e,w=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(ne.x),Math.abs(ne.y)),V=K*w*w;if(P<=V){Q.splice(ce,1),fe--;continue}ne=me}}U(M),E.forEach(U);const k=E.length,z=M;for(let Q=0;Q<k;Q++){const se=E[Q];M=M.concat(se)}function W(Q,se,K){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(se,K)}const q=M.length;function I(Q,se,K){let ne,fe,ce;const me=Q.x-se.x,Qe=Q.y-se.y,$e=K.x-Q.x,P=K.y-Q.y,w=me*me+Qe*Qe,V=me*P-Qe*$e;if(Math.abs(V)>Number.EPSILON){const Y=Math.sqrt(w),ae=Math.sqrt($e*$e+P*P),J=se.x-Qe/Y,Ee=se.y+me/Y,ge=K.x-P/ae,Fe=K.y+$e/ae,De=((ge-J)*P-(Fe-Ee)*$e)/(me*P-Qe*$e);ne=J+me*De-Q.x,fe=Ee+Qe*De-Q.y;const he=ne*ne+fe*fe;if(he<=2)return new le(ne,fe);ce=Math.sqrt(he/2)}else{let Y=!1;me>Number.EPSILON?$e>Number.EPSILON&&(Y=!0):me<-Number.EPSILON?$e<-Number.EPSILON&&(Y=!0):Math.sign(Qe)===Math.sign(P)&&(Y=!0),Y?(ne=-Qe,fe=me,ce=Math.sqrt(w)):(ne=me,fe=Qe,ce=Math.sqrt(w/2))}return new le(ne/ce,fe/ce)}const ee=[];for(let Q=0,se=z.length,K=se-1,ne=Q+1;Q<se;Q++,K++,ne++)K===se&&(K=0),ne===se&&(ne=0),ee[Q]=I(z[Q],z[K],z[ne]);const te=[];let pe,Le=ee.concat();for(let Q=0,se=k;Q<se;Q++){const K=E[Q];pe=[];for(let ne=0,fe=K.length,ce=fe-1,me=ne+1;ne<fe;ne++,ce++,me++)ce===fe&&(ce=0),me===fe&&(me=0),pe[ne]=I(K[ne],K[ce],K[me]);te.push(pe),Le=Le.concat(pe)}let Oe;if(m===0)Oe=Is.triangulateShape(z,E);else{const Q=[],se=[];for(let K=0;K<m;K++){const ne=K/m,fe=f*Math.cos(ne*Math.PI/2),ce=g*Math.sin(ne*Math.PI/2)+b;for(let me=0,Qe=z.length;me<Qe;me++){const $e=W(z[me],ee[me],ce);we($e.x,$e.y,-fe),ne===0&&Q.push($e)}for(let me=0,Qe=k;me<Qe;me++){const $e=E[me];pe=te[me];const P=[];for(let w=0,V=$e.length;w<V;w++){const Y=W($e[w],pe[w],ce);we(Y.x,Y.y,-fe),ne===0&&P.push(Y)}ne===0&&se.push(P)}}Oe=Is.triangulateShape(Q,se)}const Xe=Oe.length,je=g+b;for(let Q=0;Q<q;Q++){const se=d?W(M[Q],Le[Q],je):M[Q];x?(R.copy(S.normals[0]).multiplyScalar(se.x),T.copy(S.binormals[0]).multiplyScalar(se.y),C.copy(_[0]).add(R).add(T),we(C.x,C.y,C.z)):we(se.x,se.y,0)}for(let Q=1;Q<=h;Q++)for(let se=0;se<q;se++){const K=d?W(M[se],Le[se],je):M[se];x?(R.copy(S.normals[Q]).multiplyScalar(K.x),T.copy(S.binormals[Q]).multiplyScalar(K.y),C.copy(_[Q]).add(R).add(T),we(C.x,C.y,C.z)):we(K.x,K.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){const se=Q/m,K=f*Math.cos(se*Math.PI/2),ne=g*Math.sin(se*Math.PI/2)+b;for(let fe=0,ce=z.length;fe<ce;fe++){const me=W(z[fe],ee[fe],ne);we(me.x,me.y,u+K)}for(let fe=0,ce=E.length;fe<ce;fe++){const me=E[fe];pe=te[fe];for(let Qe=0,$e=me.length;Qe<$e;Qe++){const P=W(me[Qe],pe[Qe],ne);x?we(P.x,P.y+_[h-1].y,_[h-1].x+K):we(P.x,P.y,u+K)}}}$(),ie();function $(){const Q=s.length/3;if(d){let se=0,K=q*se;for(let ne=0;ne<Xe;ne++){const fe=Oe[ne];ye(fe[2]+K,fe[1]+K,fe[0]+K)}se=h+m*2,K=q*se;for(let ne=0;ne<Xe;ne++){const fe=Oe[ne];ye(fe[0]+K,fe[1]+K,fe[2]+K)}}else{for(let se=0;se<Xe;se++){const K=Oe[se];ye(K[2],K[1],K[0])}for(let se=0;se<Xe;se++){const K=Oe[se];ye(K[0]+q*h,K[1]+q*h,K[2]+q*h)}}n.addGroup(Q,s.length/3-Q,0)}function ie(){const Q=s.length/3;let se=0;ve(z,se),se+=z.length;for(let K=0,ne=E.length;K<ne;K++){const fe=E[K];ve(fe,se),se+=fe.length}n.addGroup(Q,s.length/3-Q,1)}function ve(Q,se){let K=Q.length;for(;--K>=0;){const ne=K;let fe=K-1;fe<0&&(fe=Q.length-1);for(let ce=0,me=h+m*2;ce<me;ce++){const Qe=q*ce,$e=q*(ce+1),P=se+ne+Qe,w=se+fe+Qe,V=se+fe+$e,Y=se+ne+$e;qe(P,w,V,Y)}}}function we(Q,se,K){c.push(Q),c.push(se),c.push(K)}function ye(Q,se,K){Z(Q),Z(se),Z(K);const ne=s.length/3,fe=v.generateTopUV(n,s,ne-3,ne-2,ne-1);L(fe[0]),L(fe[1]),L(fe[2])}function qe(Q,se,K,ne){Z(Q),Z(se),Z(ne),Z(se),Z(K),Z(ne);const fe=s.length/3,ce=v.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);L(ce[0]),L(ce[1]),L(ce[3]),L(ce[1]),L(ce[2]),L(ce[3])}function Z(Q){s.push(c[Q*3+0]),s.push(c[Q*3+1]),s.push(c[Q*3+2])}function L(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return W0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rl[s.type]().fromJSON(s)),new ho(n,e.options)}}const V0={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,c),new le(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],b=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new le(a,1-c),new le(l,1-u),new le(d,1-g),new le(b,1-p)]:[new le(o,1-c),new le(h,1-u),new le(f,1-g),new le(m,1-p)]}};function W0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ns extends Bl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ns(e.radius,e.detail)}}class Yt extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],b=[],m=[];for(let p=0;p<h;p++){const v=p*d-a;for(let _=0;_<l;_++){const x=_*u-r;g.push(x,-v,0),b.push(0,0,1),m.push(_/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const _=v+l*p,x=v+l*(p+1),S=v+1+l*(p+1),T=v+1+l*p;f.push(_,x,T),f.push(x,S,T)}this.setIndex(f),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(b,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.width,e.height,e.widthSegments,e.heightSegments)}}class js extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new D,d=new D,f=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){const v=[],_=p/n;let x=0;p===0&&a===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const T=S/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(T+x,1-_),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const _=h[p][v+1],x=h[p][v],S=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&f.push(_,x,T),(p!==n-1||c<Math.PI)&&f.push(x,S,T)}this.setIndex(f),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(b,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pi extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const b=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(b),u.y=(e+t*Math.cos(m))*Math.sin(b),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const b=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;a.push(b,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class X0 extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ut extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_f,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qt extends ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class j0 extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class q0 extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ca(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function K0(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function tu(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Yf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Kr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class J0 extends Kr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fh:r=e,o=2*t-n;break;case dh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fh:a=e,c=2*n-t;break;case dh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,p=-d*m+2*d*b-d*g,v=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*b+.5*g,x=f*m-f*b;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+v*a[l+S]+_*a[c+S]+x*a[u+S];return r}}class $0 extends Kr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}}class Z0 extends Kr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class qn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Z0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new J0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case zr:t=this.InterpolantFactoryMethodLinear;break;case yo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return zr;case this.InterpolantFactoryMethodSmooth:return yo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Y0(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{const u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const b=t[u+g];if(b!==t[d+g]||b!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=zr;class er extends qn{constructor(e,t,n){super(e,t,n)}}er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Or;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;class Kf extends qn{constructor(e,t,n,s){super(e,t,n,s)}}Kf.prototype.ValueTypeName="color";class qs extends qn{constructor(e,t,n,s){super(e,t,n,s)}}qs.prototype.ValueTypeName="number";class Q0 extends Kr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let h=l+o;l!==h;l+=4)Nn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Ys extends qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Q0(this.times,this.values,this.getValueSize(),e)}}Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;class tr extends qn{constructor(e,t,n){super(e,t,n)}}tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Or;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ks extends qn{constructor(e,t,n,s){super(e,t,n,s)}}Ks.prototype.ValueTypeName="vector";class em{constructor(e="",t=-1,n=[],s=np){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(nm(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=K0(c);c=tu(c,1,h),l=tu(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new qs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,b){if(f.length!==0){const m=[],p=[];Yf(f,m,p,g),m.length!==0&&b.push(new u(d,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let b=0;b<d[g].morphTargets.length;b++)f[d[g].morphTargets[b]]=-1;for(const b in f){const m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){const _=d[g];m.push(_.time),p.push(_.morphTarget===b?1:0)}s.push(new qs(".morphTargetInfluence["+b+"]",m,p))}c=f.length*a}else{const f=".bones["+t[u].name+"]";n(Ks,f+".position",d,"pos",s),n(Ys,f+".quaternion",d,"rot",s),n(Ks,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function tm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qs;case"vector":case"vector2":case"vector3":case"vector4":return Ks;case"color":return Kf;case"quaternion":return Ys;case"bool":case"boolean":return er;case"string":return tr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function nm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=tm(i.type);if(i.times===void 0){const t=[],n=[];Yf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class im{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const sm=new im;class nr{constructor(e){this.manager=e!==void 0?e:sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}nr.DEFAULT_MATERIAL_NAME="__DEFAULT";const hi={};class rm extends Error{constructor(e,t){super(e),this.response=t}}class Jf extends nr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=mi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(hi[e]!==void 0){hi[e].push({onLoad:t,onProgress:n,onError:s});return}hi[e]=[],hi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=hi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let b=0;const m=new ReadableStream({start(p){v();function v(){u.read().then(({done:_,value:x})=>{if(_)p.close();else{b+=x.byteLength;const S=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:f});for(let T=0,R=h.length;T<R;T++){const C=h[T];C.onProgress&&C.onProgress(S)}p.enqueue(x),v()}},_=>{p.error(_)})}}});return new Response(m)}else throw new rm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{mi.add(`file:${e}`,l);const h=hi[e];delete hi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=hi[e];if(h===void 0)throw this.manager.itemError(e),l;delete hi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Cs=new WeakMap;class am extends nr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=mi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Cs.get(a);u===void 0&&(u=[],Cs.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Br("img");function c(){h(),t&&t(this);const u=Cs.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Cs.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),mi.remove(`image:${e}`);const d=Cs.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Cs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),mi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class om extends nr{constructor(e){super(e)}load(e,t,n,s){const r=new Vt,a=new am(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class uo extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class cm extends uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const $o=new nt,nu=new D,iu=new D;class Wl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kl,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(nu),iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(iu),t.updateMatrixWorld(),$o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class lm extends Wl{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class hm extends uo{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new lm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const su=new nt,gr=new D,Zo=new D;class um extends Wl{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gr.setFromMatrixPosition(e.matrixWorld),n.position.copy(gr),Zo.copy(n.position),Zo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zo),n.updateMatrixWorld(),s.makeTranslation(-gr.x,-gr.y,-gr.z),su.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(su,n.coordinateSystem,n.reversedDepth)}}class fm extends uo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new um}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class fo extends Cf{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class dm extends Wl{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cl extends uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new dm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Lr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Qo=new WeakMap;class pm extends nr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=mi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Qo.has(a)===!0)s&&s(Qo.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return mi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Qo.set(c,l),mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});mi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class mm extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class gm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Xl="\\[\\]\\.:\\/",bm=new RegExp("["+Xl+"]","g"),jl="[^"+Xl+"]",xm="[^"+Xl.replace("\\.","")+"]",vm=/((?:WC+[\/:])*)/.source.replace("WC",jl),_m=/(WCOD+)?/.source.replace("WCOD",xm),ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),Mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),Sm=new RegExp("^"+vm+_m+ym+Mm+"$"),wm=["material","materials","bones","map"];class Tm{constructor(e,t,n){const s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Mt{constructor(e,t,n){this.path=t,this.parsedPath=n||Mt.parseTrackName(t),this.node=Mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Mt.Composite(e,t,n):new Mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bm,"")}static parseTrackName(e){const t=Sm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Mt.Composite=Tm;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function ru(i,e,t,n){const s=Em(n);switch(t){case gf:return i*e;case Al:return i*e/s.components*s.byteLength;case Rl:return i*e/s.components*s.byteLength;case xf:return i*e*2/s.components*s.byteLength;case Cl:return i*e*2/s.components*s.byteLength;case bf:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case Pl:return i*e*4/s.components*s.byteLength;case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rc:case Pc:return Math.max(i,16)*Math.max(e,8)/4;case Ac:case Cc:return Math.max(i,8)*Math.max(e,8)/2;case Lc:case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yc:case Kc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $c:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qc:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Em(i){switch(i){case ti:case ff:return{byteLength:1,components:1};case Nr:case df:case _i:return{byteLength:2,components:1};case Tl:case El:return{byteLength:2,components:4};case os:case wl:case Gn:return{byteLength:4,components:1};case pf:case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ml);function $f(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Am(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],b=u[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const b=u[f];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,Um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hm=`#ifdef USE_IRIDESCENCE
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
#endif`,Gm=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,Zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qm=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Eg=`struct PhysicalMaterial {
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
}`,Ag=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`#ifdef USE_MORPHTARGETS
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
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ib=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ab=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ob=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ub=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fb=`float getShadowMask() {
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
}`,db=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pb=`#ifdef USE_SKINNING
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
#endif`,mb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gb=`#ifdef USE_SKINNING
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
#endif`,bb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_b=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yb=`#ifdef USE_TRANSMISSION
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
#endif`,Mb=`#ifdef USE_TRANSMISSION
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
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ab=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rb=`uniform sampler2D t2D;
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
}`,Cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ib=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Db=`#include <common>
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
}`,Nb=`#if DEPTH_PACKING == 3200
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
}`,Ub=`#define DISTANCE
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
}`,Fb=`#define DISTANCE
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
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zb=`uniform float scale;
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
}`,Bb=`uniform vec3 diffuse;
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
}`,Hb=`#include <common>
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Vb=`#define LAMBERT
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
}`,Wb=`#define LAMBERT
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
}`,Xb=`#define MATCAP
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
}`,jb=`#define MATCAP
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
}`,qb=`#define NORMAL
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
}`,Yb=`#define NORMAL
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
}`,Kb=`#define PHONG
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
}`,Jb=`#define PHONG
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
}`,$b=`#define STANDARD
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
}`,Zb=`#define STANDARD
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
}`,Qb=`#define TOON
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
}`,ex=`#define TOON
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
}`,tx=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Rm,alphahash_pars_fragment:Cm,alphamap_fragment:Pm,alphamap_pars_fragment:Lm,alphatest_fragment:Im,alphatest_pars_fragment:Dm,aomap_fragment:Nm,aomap_pars_fragment:Um,batching_pars_vertex:Fm,batching_vertex:km,begin_vertex:Om,beginnormal_vertex:zm,bsdfs:Bm,iridescence_fragment:Hm,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Wm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:jm,color_fragment:qm,color_pars_fragment:Ym,color_pars_vertex:Km,color_vertex:Jm,common:$m,cube_uv_reflection_fragment:Zm,defaultnormal_vertex:Qm,displacementmap_pars_vertex:eg,displacementmap_vertex:tg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:sg,colorspace_pars_fragment:rg,envmap_fragment:ag,envmap_common_pars_fragment:og,envmap_pars_fragment:cg,envmap_pars_vertex:lg,envmap_physical_pars_fragment:_g,envmap_vertex:hg,fog_vertex:ug,fog_pars_vertex:fg,fog_fragment:dg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:xg,lights_pars_begin:vg,lights_toon_fragment:yg,lights_toon_pars_fragment:Mg,lights_phong_fragment:Sg,lights_phong_pars_fragment:wg,lights_physical_fragment:Tg,lights_physical_pars_fragment:Eg,lights_fragment_begin:Ag,lights_fragment_maps:Rg,lights_fragment_end:Cg,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:Dg,map_fragment:Ng,map_pars_fragment:Ug,map_particle_fragment:Fg,map_particle_pars_fragment:kg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:zg,morphinstance_vertex:Bg,morphcolor_vertex:Hg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Vg,morphtarget_vertex:Wg,normal_fragment_begin:Xg,normal_fragment_maps:jg,normal_pars_fragment:qg,normal_pars_vertex:Yg,normal_vertex:Kg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:eb,opaque_fragment:tb,packing:nb,premultiplied_alpha_fragment:ib,project_vertex:sb,dithering_fragment:rb,dithering_pars_fragment:ab,roughnessmap_fragment:ob,roughnessmap_pars_fragment:cb,shadowmap_pars_fragment:lb,shadowmap_pars_vertex:hb,shadowmap_vertex:ub,shadowmask_pars_fragment:fb,skinbase_vertex:db,skinning_pars_vertex:pb,skinning_vertex:mb,skinnormal_vertex:gb,specularmap_fragment:bb,specularmap_pars_fragment:xb,tonemapping_fragment:vb,tonemapping_pars_fragment:_b,transmission_fragment:yb,transmission_pars_fragment:Mb,uv_pars_fragment:Sb,uv_pars_vertex:wb,uv_vertex:Tb,worldpos_vertex:Eb,background_vert:Ab,background_frag:Rb,backgroundCube_vert:Cb,backgroundCube_frag:Pb,cube_vert:Lb,cube_frag:Ib,depth_vert:Db,depth_frag:Nb,distanceRGBA_vert:Ub,distanceRGBA_frag:Fb,equirect_vert:kb,equirect_frag:Ob,linedashed_vert:zb,linedashed_frag:Bb,meshbasic_vert:Hb,meshbasic_frag:Gb,meshlambert_vert:Vb,meshlambert_frag:Wb,meshmatcap_vert:Xb,meshmatcap_frag:jb,meshnormal_vert:qb,meshnormal_frag:Yb,meshphong_vert:Kb,meshphong_frag:Jb,meshphysical_vert:$b,meshphysical_frag:Zb,meshtoon_vert:Qb,meshtoon_frag:ex,points_vert:tx,points_frag:nx,shadow_vert:ix,shadow_frag:sx,sprite_vert:rx,sprite_frag:ax},Se={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Jn={basic:{uniforms:rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new xe(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:rn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:rn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new xe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:rn([Se.points,Se.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:rn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:rn([Se.common,Se.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:rn([Se.sprite,Se.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:rn([Se.common,Se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:rn([Se.lights,Se.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Jn.physical={uniforms:rn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const Pa={r:0,b:0,g:0},qi=new pn,ox=new nt;function cx(i,e,t,n,s,r,a){const o=new xe(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function b(_){let x=!1;const S=g(_);S===null?p(o,c):S&&S.isColor&&(p(S,1),x=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){const S=g(x);S&&(S.isCubeTexture||S.mapping===ao)?(h===void 0&&(h=new Be(new Ai(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Vs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(x.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(qi)),h.material.toneMapped=mt.getTransfer(S.colorSpace)!==vt,(u!==S||d!==S.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Be(new Yt(2,2),new en({name:"BackgroundMaterial",uniforms:Vs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=mt.getTransfer(S.colorSpace)!==vt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(Pa,Rf(i)),n.buffers.color.setClear(Pa.r,Pa.g,Pa.b,x,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:b,addToRenderList:m,dispose:v}}function lx(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(M,E,N,U,k){let z=!1;const W=u(U,N,E);r!==W&&(r=W,l(r.object)),z=f(M,U,N,k),z&&g(M,U,N,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(M,E,N,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,E,N){const U=N.wireframe===!0;let k=n[M.id];k===void 0&&(k={},n[M.id]=k);let z=k[E.id];z===void 0&&(z={},k[E.id]=z);let W=z[U];return W===void 0&&(W=d(c()),z[U]=W),W}function d(M){const E=[],N=[],U=[];for(let k=0;k<t;k++)E[k]=0,N[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:U,object:M,attributes:{},index:null}}function f(M,E,N,U){const k=r.attributes,z=E.attributes;let W=0;const q=N.getAttributes();for(const I in q)if(q[I].location>=0){const te=k[I];let pe=z[I];if(pe===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),te===void 0||te.attribute!==pe||pe&&te.data!==pe.data)return!0;W++}return r.attributesNum!==W||r.index!==U}function g(M,E,N,U){const k={},z=E.attributes;let W=0;const q=N.getAttributes();for(const I in q)if(q[I].location>=0){let te=z[I];te===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(te=M.instanceColor));const pe={};pe.attribute=te,te&&te.data&&(pe.data=te.data),k[I]=pe,W++}r.attributes=k,r.attributesNum=W,r.index=U}function b(){const M=r.newAttributes;for(let E=0,N=M.length;E<N;E++)M[E]=0}function m(M){p(M,0)}function p(M,E){const N=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;N[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),k[M]!==E&&(i.vertexAttribDivisor(M,E),k[M]=E)}function v(){const M=r.newAttributes,E=r.enabledAttributes;for(let N=0,U=E.length;N<U;N++)E[N]!==M[N]&&(i.disableVertexAttribArray(N),E[N]=0)}function _(M,E,N,U,k,z,W){W===!0?i.vertexAttribIPointer(M,E,N,k,z):i.vertexAttribPointer(M,E,N,U,k,z)}function x(M,E,N,U){b();const k=U.attributes,z=N.getAttributes(),W=E.defaultAttributeValues;for(const q in z){const I=z[q];if(I.location>=0){let ee=k[q];if(ee===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor)),ee!==void 0){const te=ee.normalized,pe=ee.itemSize,Le=e.get(ee);if(Le===void 0)continue;const Oe=Le.buffer,Xe=Le.type,je=Le.bytesPerElement,$=Xe===i.INT||Xe===i.UNSIGNED_INT||ee.gpuType===wl;if(ee.isInterleavedBufferAttribute){const ie=ee.data,ve=ie.stride,we=ee.offset;if(ie.isInstancedInterleavedBuffer){for(let ye=0;ye<I.locationSize;ye++)p(I.location+ye,ie.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ye=0;ye<I.locationSize;ye++)m(I.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let ye=0;ye<I.locationSize;ye++)_(I.location+ye,pe/I.locationSize,Xe,te,ve*je,(we+pe/I.locationSize*ye)*je,$)}else{if(ee.isInstancedBufferAttribute){for(let ie=0;ie<I.locationSize;ie++)p(I.location+ie,ee.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ie=0;ie<I.locationSize;ie++)m(I.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let ie=0;ie<I.locationSize;ie++)_(I.location+ie,pe/I.locationSize,Xe,te,pe*je,pe/I.locationSize*ie*je,$)}}else if(W!==void 0){const te=W[q];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(I.location,te);break;case 3:i.vertexAttrib3fv(I.location,te);break;case 4:i.vertexAttrib4fv(I.location,te);break;default:i.vertexAttrib1fv(I.location,te)}}}}v()}function S(){C();for(const M in n){const E=n[M];for(const N in E){const U=E[N];for(const k in U)h(U[k].object),delete U[k];delete E[N]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const E=n[M.id];for(const N in E){const U=E[N];for(const k in U)h(U[k].object),delete U[k];delete E[N]}delete n[M.id]}function R(M){for(const E in n){const N=n[E];if(N[M.id]===void 0)continue;const U=N[M.id];for(const k in U)h(U[k].object),delete U[k];delete N[M.id]}}function C(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function hx(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*d[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ux(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Ln&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const C=R===_i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ti&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Gn&&!C)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:S,maxSamples:T}}function fx(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Zi,o=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const v=r?0:n,_=v*4;let x=p.clippingState||null;c.value=x,x=h(g,d,_,f);for(let S=0;S!==_;++S)x[S]=t[S];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const b=u!==null?u.length:0;let m=null;if(b!==0){if(m=c.value,g!==!0||m===null){const p=f+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=f;_!==b;++_,x+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function dx(i){let e=new WeakMap;function t(a,o){return o===Tc?a.mapping=Bs:o===Ec&&(a.mapping=Hs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Tc||o===Ec)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new t0(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ds=4,au=[.125,.215,.35,.446,.526,.582],is=20,ec=new fo,ou=new xe;let tc=null,nc=0,ic=0,sc=!1;const Qi=(1+Math.sqrt(5))/2,Ps=1/Qi,cu=[new D(-Qi,Ps,0),new D(Qi,Ps,0),new D(-Ps,0,Qi),new D(Ps,0,Qi),new D(0,Qi,-Ps),new D(0,Qi,Ps),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],px=new D;class ll{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=px}=r;tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=sc,e.scissorTest=!1,La(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:_i,format:Ln,colorSpace:fn,depthBuffer:!1},s=lu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mx(r)),this._blurMaterial=gx(r,e,t)}return s}_compileMaterial(e){const t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,n,s,r){const c=new on(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ou),u.toneMapping=Bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const b=new cn({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),m=new Be(new Ai,b);let p=!1;const v=e.background;v?v.isColor&&(b.color.copy(v),e.background=null,p=!0):(b.color.copy(ou),p=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));const S=this._cubeSize;La(s,x*S,_>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Bs||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;La(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ec)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=cu[(s-r-1)%cu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Be(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*is-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):is;m>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);const p=[];let v=0;for(let R=0;R<is;++R){const C=R/b,y=Math.exp(-C*C/2);p.push(y),R===0?v+=y:R<m&&(v+=2*y)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const x=this._sizeLods[s],S=3*x*(s>_-Ds?s-_+Ds:0),T=4*(this._cubeSize-x);La(t,S,T,3*x,2*x),c.setRenderTarget(t),c.render(u,ec)}}function mx(i){const e=[],t=[],n=[];let s=i;const r=i-Ds+1+au.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ds?c=au[a-i+Ds-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,b=3,m=2,p=1,v=new Float32Array(b*g*f),_=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){const R=T%3*2/3-1,C=T>2?0:-1,y=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];v.set(y,b*g*T),_.set(d,m*g*T);const M=[T,T,T,T,T,T];x.set(M,p*g*T)}const S=new Ot;S.setAttribute("position",new Dt(v,b)),S.setAttribute("uv",new Dt(_,m)),S.setAttribute("faceIndex",new Dt(x,p)),e.push(S),s>Ds&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lu(i,e,t){const n=new Wn(i,e,t);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function La(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function gx(i,e,t){const n=new Float32Array(is),s=new D(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ql(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function hu(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function uu(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function bx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Tc||c===Ec,h=c===Bs||c===Hs;if(l||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ll(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new ll(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function xx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vx(i,e,t,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let b=0;if(f!==null){const v=f.array;b=f.version;for(let _=0,x=v.length;_<x;_+=3){const S=v[_+0],T=v[_+1],R=v[_+2];d.push(S,T,T,R,R,S)}}else if(g!==void 0){const v=g.array;b=g.version;for(let _=0,x=v.length/3-1;_<x;_+=3){const S=_+0,T=_+1,R=_+2;d.push(S,T,T,R,R,S)}}else return;const m=new(Mf(d)?Af:Ef)(d,1);m.version=b;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function _x(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,b){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,b,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*b[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mx(i,e,t){const n=new WeakMap,s=new bt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),b===!0&&(x=2),m===!0&&(x=3);let S=o.attributes.position.count*x,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const R=new Float32Array(S*T*4*u),C=new Sf(R,S,T,u);C.type=Gn,C.needsUpdate=!0;const y=x*4;for(let E=0;E<u;E++){const N=p[E],U=v[E],k=_[E],z=S*T*4*E;for(let W=0;W<N.count;W++){const q=W*y;g===!0&&(s.fromBufferAttribute(N,W),R[z+q+0]=s.x,R[z+q+1]=s.y,R[z+q+2]=s.z,R[z+q+3]=0),b===!0&&(s.fromBufferAttribute(U,W),R[z+q+4]=s.x,R[z+q+5]=s.y,R[z+q+6]=s.z,R[z+q+7]=0),m===!0&&(s.fromBufferAttribute(k,W),R[z+q+8]=s.x,R[z+q+9]=s.y,R[z+q+10]=s.z,R[z+q+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new le(S,T)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const b=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Sx(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Zf=new Vt,fu=new kf(1,1),Qf=new Sf,ed=new zp,td=new Pf,du=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),bu=new Float32Array(4);function ir(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function po(i,e){let t=pu[e];t===void 0&&(t=new Int32Array(e),pu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Ex(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function Ax(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function Rx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),Xt(t,n)}}function Cx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;gu.set(n),i.uniformMatrix3fv(this.addr,!1,gu),Xt(t,n)}}function Px(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;mu.set(n),i.uniformMatrix4fv(this.addr,!1,mu),Xt(t,n)}}function Lx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ix(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function Dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function Nx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function Ux(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function kx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Ox(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function zx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fu.compareFunction=yf,r=fu):r=Zf,t.setTexture2D(e||r,s)}function Bx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ed,s)}function Hx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||td,s)}function Gx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qf,s)}function Vx(i){switch(i){case 5126:return wx;case 35664:return Tx;case 35665:return Ex;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Ix;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Fx;case 36295:return kx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Wx(i,e){i.uniform1fv(this.addr,e)}function Xx(i,e){const t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function jx(i,e){const t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function qx(i,e){const t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function Yx(i,e){const t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kx(i,e){const t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jx(i,e){const t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $x(i,e){i.uniform1iv(this.addr,e)}function Zx(i,e){i.uniform2iv(this.addr,e)}function Qx(i,e){i.uniform3iv(this.addr,e)}function ev(i,e){i.uniform4iv(this.addr,e)}function tv(i,e){i.uniform1uiv(this.addr,e)}function nv(i,e){i.uniform2uiv(this.addr,e)}function iv(i,e){i.uniform3uiv(this.addr,e)}function sv(i,e){i.uniform4uiv(this.addr,e)}function rv(i,e,t){const n=this.cache,s=e.length,r=po(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Zf,r[a])}function av(i,e,t){const n=this.cache,s=e.length,r=po(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ed,r[a])}function ov(i,e,t){const n=this.cache,s=e.length,r=po(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||td,r[a])}function cv(i,e,t){const n=this.cache,s=e.length,r=po(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qf,r[a])}function lv(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return jx;case 35666:return qx;case 35674:return Yx;case 35675:return Kx;case 35676:return Jx;case 5124:case 35670:return $x;case 35667:case 35671:return Zx;case 35668:case 35672:return Qx;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return cv}}class hv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vx(t.type)}}class uv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lv(t.type)}}class fv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const rc=/(\w+)(\])?(\[|\.)?/g;function xu(i,e){i.seq.push(e),i.map[e.id]=e}function dv(i,e,t){const n=i.name,s=n.length;for(rc.lastIndex=0;;){const r=rc.exec(n),a=rc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){xu(t,l===void 0?new hv(o,i,e):new uv(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new fv(o),xu(t,u)),t=u}}}class qa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);dv(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function vu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const pv=37297;let mv=0;function gv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const _u=new at;function bv(i){mt._getMatrix(_u,mt.workingColorSpace,i);const e=`mat3( ${_u.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case $a:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+gv(i.getShaderSource(e),o)}else return r}function xv(i,e){const t=bv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vv(i,e){let t;switch(e){case sf:t="Linear";break;case rf:t="Reinhard";break;case af:t="Cineon";break;case Sl:t="ACESFilmic";break;case cf:t="AgX";break;case lf:t="Neutral";break;case of:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ia=new D;function _v(){mt.getLuminanceCoefficients(Ia);const i=Ia.x.toFixed(4),e=Ia.y.toFixed(4),t=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function Mv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Er(i){return i!==""}function Mu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Su(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(wv,Ev)}const Tv=new Map;function Ev(i,e){let t=ct[e];if(t===void 0){const n=Tv.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hl(t)}const Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(i){return i.replace(Av,Rv)}function Rv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Cv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ef?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===tf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function Pv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bs:case Hs:e="ENVMAP_TYPE_CUBE";break;case ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hs&&(e="ENVMAP_MODE_REFRACTION"),e}function Iv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nf:e="ENVMAP_BLENDING_MULTIPLY";break;case Qd:e="ENVMAP_BLENDING_MIX";break;case ep:e="ENVMAP_BLENDING_ADD";break}return e}function Dv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Nv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Cv(t),l=Pv(t),h=Lv(t),u=Iv(t),d=Dv(t),f=yv(t),g=Mv(r),b=s.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Er).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Er).join(`
`),p.length>0&&(p+=`
`)):(m=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),p=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?ct.tonemapping_pars_fragment:"",t.toneMapping!==Bi?vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,xv("linearToOutputTexel",t.outputColorSpace),_v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Er).join(`
`)),a=hl(a),a=Mu(a,t),a=Su(a,t),o=hl(o),o=Mu(o,t),o=Su(o,t),a=wu(a),o=wu(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=v+m+a,x=v+p+o,S=vu(s,s.VERTEX_SHADER,_),T=vu(s,s.FRAGMENT_SHADER,x);s.attachShader(b,S),s.attachShader(b,T),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function R(E){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(b)||"",U=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(T)||"",z=N.trim(),W=U.trim(),q=k.trim();let I=!0,ee=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,S,T);else{const te=yu(s,S,"vertex"),pe=yu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+te+`
`+pe)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(W===""||q==="")&&(ee=!1);ee&&(E.diagnostics={runnable:I,programLog:z,vertexShader:{log:W,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(S),s.deleteShader(T),C=new qa(s,b),y=Sv(s,b)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(b,pv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=T,this}let Uv=0;class Fv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new kv(e),t.set(e,n)),n}}class kv{constructor(e){this.id=Uv++,this.code=e,this.usedTimes=0}}function Ov(i,e,t,n,s,r,a){const o=new wf,c=new Fv,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,E,N,U){const k=N.fog,z=U.geometry,W=y.isMeshStandardMaterial?N.environment:null,q=(y.isMeshStandardMaterial?t:e).get(y.envMap||W),I=q&&q.mapping===ao?q.image.height:null,ee=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const te=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,pe=te!==void 0?te.length:0;let Le=0;z.morphAttributes.position!==void 0&&(Le=1),z.morphAttributes.normal!==void 0&&(Le=2),z.morphAttributes.color!==void 0&&(Le=3);let Oe,Xe,je,$;if(ee){const xt=Jn[ee];Oe=xt.vertexShader,Xe=xt.fragmentShader}else Oe=y.vertexShader,Xe=y.fragmentShader,c.update(y),je=c.getVertexShaderID(y),$=c.getFragmentShaderID(y);const ie=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),we=U.isInstancedMesh===!0,ye=U.isBatchedMesh===!0,qe=!!y.map,Z=!!y.matcap,L=!!q,Q=!!y.aoMap,se=!!y.lightMap,K=!!y.bumpMap,ne=!!y.normalMap,fe=!!y.displacementMap,ce=!!y.emissiveMap,me=!!y.metalnessMap,Qe=!!y.roughnessMap,$e=y.anisotropy>0,P=y.clearcoat>0,w=y.dispersion>0,V=y.iridescence>0,Y=y.sheen>0,ae=y.transmission>0,J=$e&&!!y.anisotropyMap,Ee=P&&!!y.clearcoatMap,ge=P&&!!y.clearcoatNormalMap,Fe=P&&!!y.clearcoatRoughnessMap,De=V&&!!y.iridescenceMap,he=V&&!!y.iridescenceThicknessMap,Re=Y&&!!y.sheenColorMap,et=Y&&!!y.sheenRoughnessMap,He=!!y.specularMap,Te=!!y.specularColorMap,rt=!!y.specularIntensityMap,F=ae&&!!y.transmissionMap,be=ae&&!!y.thicknessMap,_e=!!y.gradientMap,Ue=!!y.alphaMap,ue=y.alphaTest>0,re=!!y.alphaHash,ze=!!y.extensions;let st=Bi;y.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(st=i.toneMapping);const Ct={shaderID:ee,shaderType:y.type,shaderName:y.name,vertexShader:Oe,fragmentShader:Xe,defines:y.defines,customVertexShaderID:je,customFragmentShaderID:$,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ye,batchingColor:ye&&U._colorsTexture!==null,instancing:we,instancingColor:we&&U.instanceColor!==null,instancingMorph:we&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:fn,alphaToCoverage:!!y.alphaToCoverage,map:qe,matcap:Z,envMap:L,envMapMode:L&&q.mapping,envMapCubeUVHeight:I,aoMap:Q,lightMap:se,bumpMap:K,normalMap:ne,displacementMap:d&&fe,emissiveMap:ce,normalMapObjectSpace:ne&&y.normalMapType===ap,normalMapTangentSpace:ne&&y.normalMapType===_f,metalnessMap:me,roughnessMap:Qe,anisotropy:$e,anisotropyMap:J,clearcoat:P,clearcoatMap:Ee,clearcoatNormalMap:ge,clearcoatRoughnessMap:Fe,dispersion:w,iridescence:V,iridescenceMap:De,iridescenceThicknessMap:he,sheen:Y,sheenColorMap:Re,sheenRoughnessMap:et,specularMap:He,specularColorMap:Te,specularIntensityMap:rt,transmission:ae,transmissionMap:F,thicknessMap:be,gradientMap:_e,opaque:y.transparent===!1&&y.blending===Ns&&y.alphaToCoverage===!1,alphaMap:Ue,alphaTest:ue,alphaHash:re,combine:y.combine,mapUv:qe&&b(y.map.channel),aoMapUv:Q&&b(y.aoMap.channel),lightMapUv:se&&b(y.lightMap.channel),bumpMapUv:K&&b(y.bumpMap.channel),normalMapUv:ne&&b(y.normalMap.channel),displacementMapUv:fe&&b(y.displacementMap.channel),emissiveMapUv:ce&&b(y.emissiveMap.channel),metalnessMapUv:me&&b(y.metalnessMap.channel),roughnessMapUv:Qe&&b(y.roughnessMap.channel),anisotropyMapUv:J&&b(y.anisotropyMap.channel),clearcoatMapUv:Ee&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:ge&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:et&&b(y.sheenRoughnessMap.channel),specularMapUv:He&&b(y.specularMap.channel),specularColorMapUv:Te&&b(y.specularColorMap.channel),specularIntensityMapUv:rt&&b(y.specularIntensityMap.channel),transmissionMapUv:F&&b(y.transmissionMap.channel),thicknessMapUv:be&&b(y.thicknessMap.channel),alphaMapUv:Ue&&b(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ne||$e),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(qe||Ue),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:qe&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===vt,decodeVideoTextureEmissive:ce&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Zt,flipSided:y.side===ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ze&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&y.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function p(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const E in y.defines)M.push(E),M.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(v(M,y),_(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const M=g[y.type];let E;if(M){const N=Jn[M];E=Gr.clone(N.uniforms)}else E=y.uniforms;return E}function S(y,M){let E;for(let N=0,U=h.length;N<U;N++){const k=h[N];if(k.cacheKey===M){E=k,++E.usedTimes;break}}return E===void 0&&(E=new Nv(i,M,y,r),h.push(E)),E}function T(y){if(--y.usedTimes===0){const M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function R(y){c.remove(y)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:S,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:C}}function zv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Bv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Eu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Au(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,g,b,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:b,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=b,p.group=m),e++,p}function o(u,d,f,g,b,m){const p=a(u,d,f,g,b,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,b,m){const p=a(u,d,f,g,b,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Bv),n.length>1&&n.sort(d||Eu),s.length>1&&s.sort(d||Eu)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Hv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Au,i.set(n,[a])):s>=r.length?(a=new Au,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new xe};break;case"SpotLight":t={position:new D,direction:new D,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Vv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Wv=0;function Xv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jv(i){const e=new Gv,t=Vv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new nt,a=new nt;function o(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,b=0,m=0,p=0,v=0,_=0,x=0,S=0,T=0,R=0;l.sort(Xv);for(let y=0,M=l.length;y<M;y++){const E=l[y],N=E.color,U=E.intensity,k=E.distance,z=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=N.r*U,u+=N.g*U,d+=N.b*U;else if(E.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(E.sh.coefficients[W],U);R++}else if(E.isDirectionalLight){const W=e.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const q=E.shadow,I=t.get(E);I.shadowIntensity=q.intensity,I.shadowBias=q.bias,I.shadowNormalBias=q.normalBias,I.shadowRadius=q.radius,I.shadowMapSize=q.mapSize,n.directionalShadow[f]=I,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=E.shadow.matrix,v++}n.directional[f]=W,f++}else if(E.isSpotLight){const W=e.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(N).multiplyScalar(U),W.distance=k,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,n.spot[b]=W;const q=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,q.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[b]=q.matrix,E.castShadow){const I=t.get(E);I.shadowIntensity=q.intensity,I.shadowBias=q.bias,I.shadowNormalBias=q.normalBias,I.shadowRadius=q.radius,I.shadowMapSize=q.mapSize,n.spotShadow[b]=I,n.spotShadowMap[b]=z,x++}b++}else if(E.isRectAreaLight){const W=e.get(E);W.color.copy(N).multiplyScalar(U),W.halfWidth.set(E.width*.5,0,0),W.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=W,m++}else if(E.isPointLight){const W=e.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),W.distance=E.distance,W.decay=E.decay,E.castShadow){const q=E.shadow,I=t.get(E);I.shadowIntensity=q.intensity,I.shadowBias=q.bias,I.shadowNormalBias=q.normalBias,I.shadowRadius=q.radius,I.shadowMapSize=q.mapSize,I.shadowCameraNear=q.camera.near,I.shadowCameraFar=q.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=E.shadow.matrix,_++}n.point[g]=W,g++}else if(E.isHemisphereLight){const W=e.get(E);W.skyColor.copy(E.color).multiplyScalar(U),W.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==b||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==S||C.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,C.directionalLength=f,C.pointLength=g,C.spotLength=b,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=S,C.numLightProbes=R,n.version=Wv++)}function c(l,h){let u=0,d=0,f=0,g=0,b=0;const m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const _=l[p];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(_.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const x=n.hemi[b];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function Ru(i){const e=new jv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function qv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ru(i),e.set(s,[o])):r>=a.length?(o=new Ru(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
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
}`;function Jv(i,e,t){let n=new kl;const s=new le,r=new le,a=new bt,o=new j0({depthPacking:rp}),c=new q0,l={},h=t.maxTextureSize,u={[Mi]:ln,[ln]:Mi,[Zt]:Zt},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Yv,fragmentShader:Kv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ot;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Be(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ef;let p=this.type;this.render=function(T,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const y=i.getRenderTarget(),M=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),N=i.state;N.setBlending(vi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const U=p!==ui&&this.type===ui,k=p===ui&&this.type!==ui;for(let z=0,W=T.length;z<W;z++){const q=T[z],I=q.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const ee=I.getFrameExtents();if(s.multiply(ee),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,I.mapSize.y=r.y)),I.map===null||U===!0||k===!0){const pe=this.type!==ui?{minFilter:hn,magFilter:hn}:{};I.map!==null&&I.map.dispose(),I.map=new Wn(s.x,s.y,pe),I.map.texture.name=q.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const te=I.getViewportCount();for(let pe=0;pe<te;pe++){const Le=I.getViewport(pe);a.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),N.viewport(a),I.updateMatrices(q,pe),n=I.getFrustum(),x(R,C,I.camera,q,this.type)}I.isPointLightShadow!==!0&&this.type===ui&&v(I,C),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,E)};function v(T,R){const C=e.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Wn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,C,d,b,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,C,f,b,null)}function _(T,R,C,y){let M=null;const E=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)M=E;else if(M=C.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=M.uuid,U=R.uuid;let k=l[N];k===void 0&&(k={},l[N]=k);let z=k[U];z===void 0&&(z=M.clone(),k[U]=z,R.addEventListener("dispose",S)),M=z}if(M.visible=R.visible,M.wireframe=R.wireframe,y===ui?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=i.properties.get(M);N.light=C}return M}function x(T,R,C,y,M){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ui)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const U=e.update(T),k=T.material;if(Array.isArray(k)){const z=U.groups;for(let W=0,q=z.length;W<q;W++){const I=z[W],ee=k[I.materialIndex];if(ee&&ee.visible){const te=_(T,ee,y,M);T.onBeforeShadow(i,T,R,C,U,te,I),i.renderBufferDirect(C,null,U,te,T,I),T.onAfterShadow(i,T,R,C,U,te,I)}}}else if(k.visible){const z=_(T,k,y,M);T.onBeforeShadow(i,T,R,C,U,z,null),i.renderBufferDirect(C,null,U,z,T,null),T.onAfterShadow(i,T,R,C,U,z,null)}}const N=T.children;for(let U=0,k=N.length;U<k;U++)x(N[U],R,C,y,M)}function S(T){T.target.removeEventListener("dispose",S);for(const C in l){const y=l[C],M=T.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const $v={[xc]:vc,[_c]:Sc,[yc]:wc,[zs]:Mc,[vc]:xc,[Sc]:_c,[wc]:yc,[Mc]:zs};function Zv(i,e){function t(){let F=!1;const be=new bt;let _e=null;const Ue=new bt(0,0,0,0);return{setMask:function(ue){_e!==ue&&!F&&(i.colorMask(ue,ue,ue,ue),_e=ue)},setLocked:function(ue){F=ue},setClear:function(ue,re,ze,st,Ct){Ct===!0&&(ue*=st,re*=st,ze*=st),be.set(ue,re,ze,st),Ue.equals(be)===!1&&(i.clearColor(ue,re,ze,st),Ue.copy(be))},reset:function(){F=!1,_e=null,Ue.set(-1,0,0,0)}}}function n(){let F=!1,be=!1,_e=null,Ue=null,ue=null;return{setReversed:function(re){if(be!==re){const ze=e.get("EXT_clip_control");re?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),be=re;const st=ue;ue=null,this.setClear(st)}},getReversed:function(){return be},setTest:function(re){re?ie(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(re){_e!==re&&!F&&(i.depthMask(re),_e=re)},setFunc:function(re){if(be&&(re=$v[re]),Ue!==re){switch(re){case xc:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=re}},setLocked:function(re){F=re},setClear:function(re){ue!==re&&(be&&(re=1-re),i.clearDepth(re),ue=re)},reset:function(){F=!1,_e=null,Ue=null,ue=null,be=!1}}}function s(){let F=!1,be=null,_e=null,Ue=null,ue=null,re=null,ze=null,st=null,Ct=null;return{setTest:function(xt){F||(xt?ie(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(xt){be!==xt&&!F&&(i.stencilMask(xt),be=xt)},setFunc:function(xt,si,Yn){(_e!==xt||Ue!==si||ue!==Yn)&&(i.stencilFunc(xt,si,Yn),_e=xt,Ue=si,ue=Yn)},setOp:function(xt,si,Yn){(re!==xt||ze!==si||st!==Yn)&&(i.stencilOp(xt,si,Yn),re=xt,ze=si,st=Yn)},setLocked:function(xt){F=xt},setClear:function(xt){Ct!==xt&&(i.clearStencil(xt),Ct=xt)},reset:function(){F=!1,be=null,_e=null,Ue=null,ue=null,re=null,ze=null,st=null,Ct=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,v=null,_=null,x=null,S=null,T=null,R=new xe(0,0,0),C=0,y=!1,M=null,E=null,N=null,U=null,k=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,q=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(I)[1]),W=q>=1):I.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),W=q>=2);let ee=null,te={};const pe=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Oe=new bt().fromArray(pe),Xe=new bt().fromArray(Le);function je(F,be,_e,Ue){const ue=new Uint8Array(4),re=i.createTexture();i.bindTexture(F,re),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<_e;ze++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(be,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(be+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return re}const $={};$[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(zs),K(!1),ne(oh),ie(i.CULL_FACE),Q(vi);function ie(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ve(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function we(F,be){return u[F]!==be?(i.bindFramebuffer(F,be),u[F]=be,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=be),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=be),!0):!1}function ye(F,be){let _e=f,Ue=!1;if(F){_e=d.get(be),_e===void 0&&(_e=[],d.set(be,_e));const ue=F.textures;if(_e.length!==ue.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let re=0,ze=ue.length;re<ze;re++)_e[re]=i.COLOR_ATTACHMENT0+re;_e.length=ue.length,Ue=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(_e)}function qe(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const Z={[ts]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};Z[Od]=i.MIN,Z[zd]=i.MAX;const L={[Bd]:i.ZERO,[Hd]:i.ONE,[Gd]:i.SRC_COLOR,[gc]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[jd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Vd]:i.ONE_MINUS_SRC_COLOR,[bc]:i.ONE_MINUS_SRC_ALPHA,[qd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[Kd]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[$d]:i.CONSTANT_ALPHA,[Zd]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(F,be,_e,Ue,ue,re,ze,st,Ct,xt){if(F===vi){b===!0&&(ve(i.BLEND),b=!1);return}if(b===!1&&(ie(i.BLEND),b=!0),F!==Ud){if(F!==m||xt!==y){if((p!==ts||x!==ts)&&(i.blendEquation(i.FUNC_ADD),p=ts,x=ts),xt)switch(F){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,_=null,S=null,T=null,R.set(0,0,0),C=0,m=F,y=xt}return}ue=ue||be,re=re||_e,ze=ze||Ue,(be!==p||ue!==x)&&(i.blendEquationSeparate(Z[be],Z[ue]),p=be,x=ue),(_e!==v||Ue!==_||re!==S||ze!==T)&&(i.blendFuncSeparate(L[_e],L[Ue],L[re],L[ze]),v=_e,_=Ue,S=re,T=ze),(st.equals(R)===!1||Ct!==C)&&(i.blendColor(st.r,st.g,st.b,Ct),R.copy(st),C=Ct),m=F,y=!1}function se(F,be){F.side===Zt?ve(i.CULL_FACE):ie(i.CULL_FACE);let _e=F.side===ln;be&&(_e=!_e),K(_e),F.blending===Ns&&F.transparent===!1?Q(vi):Q(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const Ue=F.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ce(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function ne(F){F!==Dd?(ie(i.CULL_FACE),F!==E&&(F===oh?i.cullFace(i.BACK):F===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),E=F}function fe(F){F!==N&&(W&&i.lineWidth(F),N=F)}function ce(F,be,_e){F?(ie(i.POLYGON_OFFSET_FILL),(U!==be||k!==_e)&&(i.polygonOffset(be,_e),U=be,k=_e)):ve(i.POLYGON_OFFSET_FILL)}function me(F){F?ie(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Qe(F){F===void 0&&(F=i.TEXTURE0+z-1),ee!==F&&(i.activeTexture(F),ee=F)}function $e(F,be,_e){_e===void 0&&(ee===null?_e=i.TEXTURE0+z-1:_e=ee);let Ue=te[_e];Ue===void 0&&(Ue={type:void 0,texture:void 0},te[_e]=Ue),(Ue.type!==F||Ue.texture!==be)&&(ee!==_e&&(i.activeTexture(_e),ee=_e),i.bindTexture(F,be||$[F]),Ue.type=F,Ue.texture=be)}function P(){const F=te[ee];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(F){Oe.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Oe.copy(F))}function et(F){Xe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Xe.copy(F))}function He(F,be){let _e=l.get(be);_e===void 0&&(_e=new WeakMap,l.set(be,_e));let Ue=_e.get(F);Ue===void 0&&(Ue=i.getUniformBlockIndex(be,F.name),_e.set(F,Ue))}function Te(F,be){const Ue=l.get(be).get(F);c.get(be)!==Ue&&(i.uniformBlockBinding(be,Ue,F.__bindingPointIndex),c.set(be,Ue))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ee=null,te={},u={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,v=null,_=null,x=null,S=null,T=null,R=new xe(0,0,0),C=0,y=!1,M=null,E=null,N=null,U=null,k=null,Oe.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:ve,bindFramebuffer:we,drawBuffers:ye,useProgram:qe,setBlending:Q,setMaterial:se,setFlipSided:K,setCullFace:ne,setLineWidth:fe,setPolygonOffset:ce,setScissorTest:me,activeTexture:Qe,bindTexture:$e,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:De,texImage3D:he,updateUBOMapping:He,uniformBlockBinding:Te,texStorage2D:ge,texStorage3D:Fe,texSubImage2D:Y,texSubImage3D:ae,compressedTexSubImage2D:J,compressedTexSubImage3D:Ee,scissor:Re,viewport:et,reset:rt}}function Qv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):Br("canvas")}function b(P,w,V){let Y=1;const ae=$e(P);if((ae.width>V||ae.height>V)&&(Y=V/Math.max(ae.width,ae.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(Y*ae.width),Ee=Math.floor(Y*ae.height);u===void 0&&(u=g(J,Ee));const ge=w?g(J,Ee):u;return ge.width=J,ge.height=Ee,ge.getContext("2d").drawImage(P,0,0,J,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+J+"x"+Ee+")."),ge}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,w,V,Y,ae=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=w;if(w===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),w===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),w===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),w===i.RGBA){const Ee=ae?$a:mt.getTransfer(Y);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Ee===vt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(P,w){let V;return P?w===null||w===os||w===Ur?V=i.DEPTH24_STENCIL8:w===Gn?V=i.DEPTH32F_STENCIL8:w===Nr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===os||w===Ur?V=i.DEPTH_COMPONENT24:w===Gn?V=i.DEPTH_COMPONENT32F:w===Nr&&(V=i.DEPTH_COMPONENT16),V}function S(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==hn&&P.minFilter!==yn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){const w=P.target;w.removeEventListener("dispose",T),C(w),w.isVideoTexture&&h.delete(w)}function R(P){const w=P.target;w.removeEventListener("dispose",R),M(w)}function C(P){const w=n.get(P);if(w.__webglInit===void 0)return;const V=P.source,Y=d.get(V);if(Y){const ae=Y[w.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&y(P),Object.keys(Y).length===0&&d.delete(V)}n.remove(P)}function y(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const V=P.source,Y=d.get(V);delete Y[w.__cacheKey],a.memory.textures--}function M(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let ae=0;ae<w.__webglFramebuffer[Y].length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[Y][ae]);else i.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)i.deleteFramebuffer(w.__webglFramebuffer[Y]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=P.textures;for(let Y=0,ae=V.length;Y<ae;Y++){const J=n.get(V[Y]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(V[Y])}n.remove(P)}let E=0;function N(){E=0}function U(){const P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function k(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function z(P,w){const V=n.get(P);if(P.isVideoTexture&&me(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){const Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,P,w);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function W(P,w){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){$(V,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function q(P,w){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){$(V,P,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function I(P,w){const V=n.get(P);if(P.version>0&&V.__version!==P.version){ie(V,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}const ee={[Si]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},te={[hn]:i.NEAREST,[uf]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},pe={[op]:i.NEVER,[dp]:i.ALWAYS,[cp]:i.LESS,[yf]:i.LEQUAL,[lp]:i.EQUAL,[fp]:i.GEQUAL,[hp]:i.GREATER,[up]:i.NOTEQUAL};function Le(P,w){if(w.type===Gn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===yn||w.magFilter===Ga||w.magFilter===wr||w.magFilter===di||w.minFilter===yn||w.minFilter===Ga||w.minFilter===wr||w.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ee[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ee[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ee[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,te[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,te[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,pe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===hn||w.minFilter!==wr&&w.minFilter!==di||w.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Oe(P,w){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));const Y=w.source;let ae=d.get(Y);ae===void 0&&(ae={},d.set(Y,ae));const J=k(w);if(J!==P.__cacheKey){ae[J]===void 0&&(ae[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ae[J].usedTimes++;const Ee=ae[P.__cacheKey];Ee!==void 0&&(ae[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&y(w)),P.__cacheKey=J,P.__webglTexture=ae[J].texture}return V}function Xe(P,w,V){return Math.floor(Math.floor(P/V)/w)}function je(P,w,V,Y){const J=P.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,V,Y,w.data);else{J.sort((he,Re)=>he.start-Re.start);let Ee=0;for(let he=1;he<J.length;he++){const Re=J[Ee],et=J[he],He=Re.start+Re.count,Te=Xe(et.start,w.width,4),rt=Xe(Re.start,w.width,4);et.start<=He+1&&Te===rt&&Xe(et.start+et.count-1,w.width,4)===Te?Re.count=Math.max(Re.count,et.start+et.count-Re.start):(++Ee,J[Ee]=et)}J.length=Ee+1;const ge=i.getParameter(i.UNPACK_ROW_LENGTH),Fe=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let he=0,Re=J.length;he<Re;he++){const et=J[he],He=Math.floor(et.start/4),Te=Math.ceil(et.count/4),rt=He%w.width,F=Math.floor(He/w.width),be=Te,_e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,rt,F,be,_e,V,Y,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function $(P,w,V){let Y=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=i.TEXTURE_3D);const ae=Oe(P,w),J=w.source;t.bindTexture(Y,P.__webglTexture,i.TEXTURE0+V);const Ee=n.get(J);if(J.version!==Ee.__version||ae===!0){t.activeTexture(i.TEXTURE0+V);const ge=mt.getPrimaries(mt.workingColorSpace),Fe=w.colorSpace===ki?null:mt.getPrimaries(w.colorSpace),De=w.colorSpace===ki||ge===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let he=b(w.image,!1,s.maxTextureSize);he=Qe(w,he);const Re=r.convert(w.format,w.colorSpace),et=r.convert(w.type);let He=_(w.internalFormat,Re,et,w.colorSpace,w.isVideoTexture);Le(Y,w);let Te;const rt=w.mipmaps,F=w.isVideoTexture!==!0,be=Ee.__version===void 0||ae===!0,_e=J.dataReady,Ue=S(w,he);if(w.isDepthTexture)He=x(w.format===kr,w.type),be&&(F?t.texStorage2D(i.TEXTURE_2D,1,He,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,He,he.width,he.height,0,Re,et,null));else if(w.isDataTexture)if(rt.length>0){F&&be&&t.texStorage2D(i.TEXTURE_2D,Ue,He,rt[0].width,rt[0].height);for(let ue=0,re=rt.length;ue<re;ue++)Te=rt[ue],F?_e&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Te.width,Te.height,Re,et,Te.data):t.texImage2D(i.TEXTURE_2D,ue,He,Te.width,Te.height,0,Re,et,Te.data);w.generateMipmaps=!1}else F?(be&&t.texStorage2D(i.TEXTURE_2D,Ue,He,he.width,he.height),_e&&je(w,he,Re,et)):t.texImage2D(i.TEXTURE_2D,0,He,he.width,he.height,0,Re,et,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,He,rt[0].width,rt[0].height,he.depth);for(let ue=0,re=rt.length;ue<re;ue++)if(Te=rt[ue],w.format!==Ln)if(Re!==null)if(F){if(_e)if(w.layerUpdates.size>0){const ze=ru(Te.width,Te.height,w.format,w.type);for(const st of w.layerUpdates){const Ct=Te.data.subarray(st*ze/Te.data.BYTES_PER_ELEMENT,(st+1)*ze/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,st,Te.width,Te.height,1,Re,Ct)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Te.width,Te.height,he.depth,Re,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,He,Te.width,Te.height,he.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Te.width,Te.height,he.depth,Re,et,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,He,Te.width,Te.height,he.depth,0,Re,et,Te.data)}else{F&&be&&t.texStorage2D(i.TEXTURE_2D,Ue,He,rt[0].width,rt[0].height);for(let ue=0,re=rt.length;ue<re;ue++)Te=rt[ue],w.format!==Ln?Re!==null?F?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Te.width,Te.height,Re,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,He,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?_e&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Te.width,Te.height,Re,et,Te.data):t.texImage2D(i.TEXTURE_2D,ue,He,Te.width,Te.height,0,Re,et,Te.data)}else if(w.isDataArrayTexture)if(F){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,He,he.width,he.height,he.depth),_e)if(w.layerUpdates.size>0){const ue=ru(he.width,he.height,w.format,w.type);for(const re of w.layerUpdates){const ze=he.data.subarray(re*ue/he.data.BYTES_PER_ELEMENT,(re+1)*ue/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,he.width,he.height,1,Re,et,ze)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Re,et,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,he.width,he.height,he.depth,0,Re,et,he.data);else if(w.isData3DTexture)F?(be&&t.texStorage3D(i.TEXTURE_3D,Ue,He,he.width,he.height,he.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Re,et,he.data)):t.texImage3D(i.TEXTURE_3D,0,He,he.width,he.height,he.depth,0,Re,et,he.data);else if(w.isFramebufferTexture){if(be)if(F)t.texStorage2D(i.TEXTURE_2D,Ue,He,he.width,he.height);else{let ue=he.width,re=he.height;for(let ze=0;ze<Ue;ze++)t.texImage2D(i.TEXTURE_2D,ze,He,ue,re,0,Re,et,null),ue>>=1,re>>=1}}else if(rt.length>0){if(F&&be){const ue=$e(rt[0]);t.texStorage2D(i.TEXTURE_2D,Ue,He,ue.width,ue.height)}for(let ue=0,re=rt.length;ue<re;ue++)Te=rt[ue],F?_e&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Re,et,Te):t.texImage2D(i.TEXTURE_2D,ue,He,Re,et,Te);w.generateMipmaps=!1}else if(F){if(be){const ue=$e(he);t.texStorage2D(i.TEXTURE_2D,Ue,He,ue.width,ue.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,et,he)}else t.texImage2D(i.TEXTURE_2D,0,He,Re,et,he);m(w)&&p(Y),Ee.__version=J.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ie(P,w,V){if(w.image.length!==6)return;const Y=Oe(P,w),ae=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const J=n.get(ae);if(ae.version!==J.__version||Y===!0){t.activeTexture(i.TEXTURE0+V);const Ee=mt.getPrimaries(mt.workingColorSpace),ge=w.colorSpace===ki?null:mt.getPrimaries(w.colorSpace),Fe=w.colorSpace===ki||Ee===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const De=w.isCompressedTexture||w.image[0].isCompressedTexture,he=w.image[0]&&w.image[0].isDataTexture,Re=[];for(let re=0;re<6;re++)!De&&!he?Re[re]=b(w.image[re],!0,s.maxCubemapSize):Re[re]=he?w.image[re].image:w.image[re],Re[re]=Qe(w,Re[re]);const et=Re[0],He=r.convert(w.format,w.colorSpace),Te=r.convert(w.type),rt=_(w.internalFormat,He,Te,w.colorSpace),F=w.isVideoTexture!==!0,be=J.__version===void 0||Y===!0,_e=ae.dataReady;let Ue=S(w,et);Le(i.TEXTURE_CUBE_MAP,w);let ue;if(De){F&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,rt,et.width,et.height);for(let re=0;re<6;re++){ue=Re[re].mipmaps;for(let ze=0;ze<ue.length;ze++){const st=ue[ze];w.format!==Ln?He!==null?F?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze,0,0,st.width,st.height,He,st.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze,rt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze,0,0,st.width,st.height,He,Te,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze,rt,st.width,st.height,0,He,Te,st.data)}}}else{if(ue=w.mipmaps,F&&be){ue.length>0&&Ue++;const re=$e(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,rt,re.width,re.height)}for(let re=0;re<6;re++)if(he){F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Re[re].width,Re[re].height,He,Te,Re[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,rt,Re[re].width,Re[re].height,0,He,Te,Re[re].data);for(let ze=0;ze<ue.length;ze++){const Ct=ue[ze].image[re].image;F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze+1,0,0,Ct.width,Ct.height,He,Te,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze+1,rt,Ct.width,Ct.height,0,He,Te,Ct.data)}}else{F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,He,Te,Re[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,rt,He,Te,Re[re]);for(let ze=0;ze<ue.length;ze++){const st=ue[ze];F?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze+1,0,0,He,Te,st.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze+1,rt,He,Te,st.image[re])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),J.__version=ae.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ve(P,w,V,Y,ae,J){const Ee=r.convert(V.format,V.colorSpace),ge=r.convert(V.type),Fe=_(V.internalFormat,Ee,ge,V.colorSpace),De=n.get(w),he=n.get(V);if(he.__renderTarget=w,!De.__hasExternalTextures){const Re=Math.max(1,w.width>>J),et=Math.max(1,w.height>>J);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,J,Fe,Re,et,w.depth,0,Ee,ge,null):t.texImage2D(ae,J,Fe,Re,et,0,Ee,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ce(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ae,he.__webglTexture,0,fe(w)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ae,he.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(P,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const Y=w.depthTexture,ae=Y&&Y.isDepthTexture?Y.type:null,J=x(w.stencilBuffer,ae),Ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=fe(w);ce(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,J,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,P)}else{const Y=w.textures;for(let ae=0;ae<Y.length;ae++){const J=Y[ae],Ee=r.convert(J.format,J.colorSpace),ge=r.convert(J.type),Fe=_(J.internalFormat,Ee,ge,J.colorSpace),De=fe(w);V&&ce(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Fe,w.width,w.height):ce(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Fe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);const ae=Y.__webglTexture,J=fe(w);if(w.depthTexture.format===Fr)ce(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(w.depthTexture.format===kr)ce(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function qe(P){const w=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const Y=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){const ae=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",ae)};Y.addEventListener("dispose",ae),w.__depthDisposeCallback=ae}w.__boundDepthTexture=Y}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Y=P.texture.mipmaps;Y&&Y.length>0?ye(w.__webglFramebuffer[0],P):ye(w.__webglFramebuffer,P)}else if(V){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=i.createRenderbuffer(),we(w.__webglDepthbuffer[Y],P,!1);else{const ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,J)}}else{const Y=P.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),we(w.__webglDepthbuffer,P,!1);else{const ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(P,w,V){const Y=n.get(P);w!==void 0&&ve(Y.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&qe(P)}function L(P){const w=P.texture,V=n.get(P),Y=n.get(w);P.addEventListener("dispose",R);const ae=P.textures,J=P.isWebGLCubeRenderTarget===!0,Ee=ae.length>1;if(Ee||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=w.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ge]=[];for(let Fe=0;Fe<w.mipmaps.length;Fe++)V.__webglFramebuffer[ge][Fe]=i.createFramebuffer()}else V.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)V.__webglFramebuffer[ge]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let ge=0,Fe=ae.length;ge<Fe;ge++){const De=n.get(ae[ge]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ce(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ge=0;ge<ae.length;ge++){const Fe=ae[ge];V.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ge]);const De=r.convert(Fe.format,Fe.colorSpace),he=r.convert(Fe.type),Re=_(Fe.internalFormat,De,he,Fe.colorSpace,P.isXRRenderTarget===!0),et=fe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,Re,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,V.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),we(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Le(i.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)ve(V.__webglFramebuffer[ge][Fe],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe);else ve(V.__webglFramebuffer[ge],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ge=0,Fe=ae.length;ge<Fe;ge++){const De=ae[ge],he=n.get(De);let Re=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Re=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,he.__webglTexture),Le(Re,De),ve(V.__webglFramebuffer,P,De,i.COLOR_ATTACHMENT0+ge,Re,0),m(De)&&p(Re)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ge=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Y.__webglTexture),Le(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)ve(V.__webglFramebuffer[Fe],P,w,i.COLOR_ATTACHMENT0,ge,Fe);else ve(V.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,ge,0);m(w)&&p(ge),t.unbindTexture()}P.depthBuffer&&qe(P)}function Q(P){const w=P.textures;for(let V=0,Y=w.length;V<Y;V++){const ae=w[V];if(m(ae)){const J=v(P),Ee=n.get(ae).__webglTexture;t.bindTexture(J,Ee),p(J),t.unbindTexture()}}}const se=[],K=[];function ne(P){if(P.samples>0){if(ce(P)===!1){const w=P.textures,V=P.width,Y=P.height;let ae=i.COLOR_BUFFER_BIT;const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(P),ge=w.length>1;if(ge)for(let De=0;De<w.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const Fe=P.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let De=0;De<w.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[De]);const he=n.get(w[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,ae,i.NEAREST),c===!0&&(se.length=0,K.length=0,se.push(i.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.resolveDepthBuffer===!1&&(se.push(J),K.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let De=0;De<w.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[De]);const he=n.get(w[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function fe(P){return Math.min(s.maxSamples,P.samples)}function ce(P){const w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function me(P){const w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Qe(P,w){const V=P.colorSpace,Y=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==fn&&V!==ki&&(mt.getTransfer(V)===vt?(Y!==Ln||ae!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function $e(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=W,this.setTexture3D=q,this.setTextureCube=I,this.rebindTextures=Z,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ce}function e_(i,e){function t(n,s=ki){let r;const a=mt.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ff)return i.BYTE;if(n===df)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===wl)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===gf)return i.ALPHA;if(n===bf)return i.RGB;if(n===Ln)return i.RGBA;if(n===Fr)return i.DEPTH_COMPONENT;if(n===kr)return i.DEPTH_STENCIL;if(n===Al)return i.RED;if(n===Rl)return i.RED_INTEGER;if(n===xf)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===Va||n===Wa||n===Xa||n===ja)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ac||n===Rc||n===Cc||n===Pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Ic||n===Dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Ic)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===Uc||n===Fc||n===kc||n===Oc||n===zc||n===Bc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===jc||n===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yc||n===Kc||n===Jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yc)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===Zc||n===Qc||n===el)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`;class i_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Of(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new en({vertexShader:t_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s_ extends Qs{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const b=typeof XRWebGLBinding<"u",m=new i_,p={},v=t.getContextAttributes();let _=null,x=null;const S=[],T=[],R=new le;let C=null;const y=new on;y.viewport=new bt;const M=new on;M.viewport=new bt;const E=[y,M],N=new mm;let U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ie=S[$];return ie===void 0&&(ie=new Go,S[$]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function($){let ie=S[$];return ie===void 0&&(ie=new Go,S[$]=ie),ie.getGripSpace()},this.getHand=function($){let ie=S[$];return ie===void 0&&(ie=new Go,S[$]=ie),ie.getHandSpace()};function z($){const ie=T.indexOf($.inputSource);if(ie===-1)return;const ve=S[ie];ve!==void 0&&(ve.update($.inputSource,$.frame,l||a),ve.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",q);for(let $=0;$<S.length;$++){const ie=T[$];ie!==null&&(T[$]=null,S[$].disconnect(ie))}U=null,k=null,m.reset();for(const $ in p)delete p[$];e.setRenderTarget(_),f=null,d=null,u=null,s=null,x=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,we=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?kr:Fr,we=v.stencil?Ur:os);const qe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Wn(d.textureWidth,d.textureHeight,{format:Ln,type:ti,depthTexture:new kf(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Wn(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q($){for(let ie=0;ie<$.removed.length;ie++){const ve=$.removed[ie],we=T.indexOf(ve);we>=0&&(T[we]=null,S[we].disconnect(ve))}for(let ie=0;ie<$.added.length;ie++){const ve=$.added[ie];let we=T.indexOf(ve);if(we===-1){for(let qe=0;qe<S.length;qe++)if(qe>=T.length){T.push(ve),we=qe;break}else if(T[qe]===null){T[qe]=ve,we=qe;break}if(we===-1)break}const ye=S[we];ye&&ye.connect(ve)}}const I=new D,ee=new D;function te($,ie,ve){I.setFromMatrixPosition(ie.matrixWorld),ee.setFromMatrixPosition(ve.matrixWorld);const we=I.distanceTo(ee),ye=ie.projectionMatrix.elements,qe=ve.projectionMatrix.elements,Z=ye[14]/(ye[10]-1),L=ye[14]/(ye[10]+1),Q=(ye[9]+1)/ye[5],se=(ye[9]-1)/ye[5],K=(ye[8]-1)/ye[0],ne=(qe[8]+1)/qe[0],fe=Z*K,ce=Z*ne,me=we/(-K+ne),Qe=me*-K;if(ie.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Qe),$.translateZ(me),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ye[10]===-1)$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const $e=Z+me,P=L+me,w=fe-Qe,V=ce+(we-Qe),Y=Q*L/P*$e,ae=se*L/P*$e;$.projectionMatrix.makePerspective(w,V,Y,ae,$e,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function pe($,ie){ie===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ie.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ie=$.near,ve=$.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),N.near=M.near=y.near=ie,N.far=M.far=y.far=ve,(U!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,k=N.far),N.layers.mask=$.layers.mask|6,y.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;const we=$.parent,ye=N.cameras;pe(N,we);for(let qe=0;qe<ye.length;qe++)pe(ye[qe],we);ye.length===2?te(N,y,M):N.projectionMatrix.copy(y.projectionMatrix),Le($,N,we)};function Le($,ie,ve){ve===null?$.matrix.copy(ie.matrixWorld):($.matrix.copy(ve.matrixWorld),$.matrix.invert(),$.matrix.multiply(ie.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Gs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return p[$]};let Oe=null;function Xe($,ie){if(h=ie.getViewerPose(l||a),g=ie,h!==null){const ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let we=!1;ve.length!==N.cameras.length&&(N.cameras.length=0,we=!0);for(let L=0;L<ve.length;L++){const Q=ve[L];let se=null;if(f!==null)se=f.getViewport(Q);else{const ne=u.getViewSubImage(d,Q);se=ne.viewport,L===0&&(e.setRenderTargetTextures(x,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(x))}let K=E[L];K===void 0&&(K=new on,K.layers.enable(L),K.viewport=new bt,E[L]=K),K.matrix.fromArray(Q.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Q.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(se.x,se.y,se.width,se.height),L===0&&(N.matrix.copy(K.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),we===!0&&N.cameras.push(K)}const ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();const L=u.getDepthInformation(ve[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(ye&&ye.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<ve.length;L++){const Q=ve[L].camera;if(Q){let se=p[Q];se||(se=new Of,p[Q]=se);const K=u.getCameraImage(Q);se.sourceTexture=K}}}}for(let ve=0;ve<S.length;ve++){const we=T[ve],ye=S[ve];we!==null&&ye!==void 0&&ye.update(we,ie,l||a)}Oe&&Oe($,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const je=new $f;je.setAnimationLoop(Xe),this.setAnimationLoop=function($){Oe=$},this.dispose=function(){}}}const Yi=new pn,r_=new nt;function a_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),_=v.envMap,x=v.envMapRotation;_&&(m.envMap.value=_,Yi.copy(x),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(r_.makeRotationFromEuler(Yi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o_(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){const x=_.program;n.uniformBlockBinding(v,x)}function l(v,_){let x=s[v.id];x===void 0&&(g(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",m));const S=_.program;n.updateUBOMapping(v,S);const T=e.render.frame;r[v.id]!==T&&(d(v),r[v.id]=T)}function h(v){const _=u();v.__bindingPointIndex=_;const x=i.createBuffer(),S=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const _=s[v.id],x=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,R=x.length;T<R;T++){const C=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,M=C.length;y<M;y++){const E=C[y];if(f(E,T,y,S)===!0){const N=E.__offset,U=Array.isArray(E.value)?E.value:[E.value];let k=0;for(let z=0;z<U.length;z++){const W=U[z],q=b(W);typeof W=="number"||typeof W=="boolean"?(E.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,N+k,E.__data)):W.isMatrix3?(E.__data[0]=W.elements[0],E.__data[1]=W.elements[1],E.__data[2]=W.elements[2],E.__data[3]=0,E.__data[4]=W.elements[3],E.__data[5]=W.elements[4],E.__data[6]=W.elements[5],E.__data[7]=0,E.__data[8]=W.elements[6],E.__data[9]=W.elements[7],E.__data[10]=W.elements[8],E.__data[11]=0):(W.toArray(E.__data,k),k+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,_,x,S){const T=v.value,R=_+"_"+x;if(S[R]===void 0)return typeof T=="number"||typeof T=="boolean"?S[R]=T:S[R]=T.clone(),!0;{const C=S[R];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return S[R]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(v){const _=v.uniforms;let x=0;const S=16;for(let R=0,C=_.length;R<C;R++){const y=Array.isArray(_[R])?_[R]:[_[R]];for(let M=0,E=y.length;M<E;M++){const N=y[M],U=Array.isArray(N.value)?N.value:[N.value];for(let k=0,z=U.length;k<z;k++){const W=U[k],q=b(W),I=x%S,ee=I%q.boundary,te=I+ee;x+=ee,te!==0&&S-te<q.storage&&(x+=S-te),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=q.storage}}}const T=x%S;return T>0&&(x+=S-T),v.__size=x,v.__cache={},this}function b(v){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){const _=v.target;_.removeEventListener("dispose",m);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class c_{constructor(e={}){const{canvas:t=Ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),b=new Int32Array(4);let m=null,p=null;const v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let S=!1;this._outputColorSpace=Gt;let T=0,R=0,C=null,y=-1,M=null;const E=new bt,N=new bt;let U=null;const k=new xe(0);let z=0,W=t.width,q=t.height,I=1,ee=null,te=null;const pe=new bt(0,0,W,q),Le=new bt(0,0,W,q);let Oe=!1;const Xe=new kl;let je=!1,$=!1;const ie=new nt,ve=new D,we=new bt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Z(){return C===null?I:1}let L=n;function Q(A,B){return t.getContext(A,B)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ml}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ue,!1),L===null){const B="webgl2";if(L=Q(B,A),L===null)throw Q(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let se,K,ne,fe,ce,me,Qe,$e,P,w,V,Y,ae,J,Ee,ge,Fe,De,he,Re,et,He,Te,rt;function F(){se=new xx(L),se.init(),He=new e_(L,se),K=new ux(L,se,e,He),ne=new Zv(L,se),K.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),fe=new yx(L),ce=new zv,me=new Qv(L,se,ne,ce,K,He,fe),Qe=new dx(x),$e=new bx(x),P=new Am(L),Te=new lx(L,P),w=new vx(L,P,fe,Te),V=new Sx(L,w,P,fe),he=new Mx(L,K,me),ge=new fx(ce),Y=new Ov(x,Qe,$e,se,K,Te,ge),ae=new a_(x,ce),J=new Hv,Ee=new qv(se),De=new cx(x,Qe,$e,ne,V,f,c),Fe=new Jv(x,V,K),rt=new o_(L,fe,K,ne),Re=new hx(L,se,fe),et=new _x(L,se,fe),fe.programs=Y.programs,x.capabilities=K,x.extensions=se,x.properties=ce,x.renderLists=J,x.shadowMap=Fe,x.state=ne,x.info=fe}F();const be=new s_(x,L);this.xr=be,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(A){A!==void 0&&(I=A,this.setSize(W,q,!1))},this.getSize=function(A){return A.set(W,q)},this.setSize=function(A,B,X=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,q=B,t.width=Math.floor(A*I),t.height=Math.floor(B*I),X===!0&&(t.style.width=A+"px",t.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(W*I,q*I).floor()},this.setDrawingBufferSize=function(A,B,X){W=A,q=B,I=X,t.width=Math.floor(A*X),t.height=Math.floor(B*X),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(pe)},this.setViewport=function(A,B,X,j){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,B,X,j),ne.viewport(E.copy(pe).multiplyScalar(I).round())},this.getScissor=function(A){return A.copy(Le)},this.setScissor=function(A,B,X,j){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,B,X,j),ne.scissor(N.copy(Le).multiplyScalar(I).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(A){ne.setScissorTest(Oe=A)},this.setOpaqueSort=function(A){ee=A},this.setTransparentSort=function(A){te=A},this.getClearColor=function(A){return A.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,X=!0){let j=0;if(A){let G=!1;if(C!==null){const de=C.texture.format;G=de===Pl||de===Cl||de===Rl}if(G){const de=C.texture.type,Ae=de===ti||de===os||de===Nr||de===Ur||de===Tl||de===El,ke=De.getClearColor(),Ne=De.getClearAlpha(),Ze=ke.r,tt=ke.g,Ve=ke.b;Ae?(g[0]=Ze,g[1]=tt,g[2]=Ve,g[3]=Ne,L.clearBufferuiv(L.COLOR,0,g)):(b[0]=Ze,b[1]=tt,b[2]=Ve,b[3]=Ne,L.clearBufferiv(L.COLOR,0,b))}else j|=L.COLOR_BUFFER_BIT}B&&(j|=L.DEPTH_BUFFER_BIT),X&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),De.dispose(),J.dispose(),Ee.dispose(),ce.dispose(),Qe.dispose(),$e.dispose(),V.dispose(),Te.dispose(),rt.dispose(),Y.dispose(),be.dispose(),be.removeEventListener("sessionstart",Yn),be.removeEventListener("sessionend",th),Hi.stop()};function _e(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=fe.autoReset,B=Fe.enabled,X=Fe.autoUpdate,j=Fe.needsUpdate,G=Fe.type;F(),fe.autoReset=A,Fe.enabled=B,Fe.autoUpdate=X,Fe.needsUpdate=j,Fe.type=G}function ue(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function re(A){const B=A.target;B.removeEventListener("dispose",re),ze(B)}function ze(A){st(A),ce.remove(A)}function st(A){const B=ce.get(A).programs;B!==void 0&&(B.forEach(function(X){Y.releaseProgram(X)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,X,j,G,de){B===null&&(B=ye);const Ae=G.isMesh&&G.matrixWorld.determinant()<0,ke=Ad(A,B,X,j,G);ne.setMaterial(j,Ae);let Ne=X.index,Ze=1;if(j.wireframe===!0){if(Ne=w.getWireframeAttribute(X),Ne===void 0)return;Ze=2}const tt=X.drawRange,Ve=X.attributes.position;let dt=tt.start*Ze,Tt=(tt.start+tt.count)*Ze;de!==null&&(dt=Math.max(dt,de.start*Ze),Tt=Math.min(Tt,(de.start+de.count)*Ze)),Ne!==null?(dt=Math.max(dt,0),Tt=Math.min(Tt,Ne.count)):Ve!=null&&(dt=Math.max(dt,0),Tt=Math.min(Tt,Ve.count));const kt=Tt-dt;if(kt<0||kt===1/0)return;Te.setup(G,j,ke,X,Ne);let Pt,At=Re;if(Ne!==null&&(Pt=P.get(Ne),At=et,At.setIndex(Pt)),G.isMesh)j.wireframe===!0?(ne.setLineWidth(j.wireframeLinewidth*Z()),At.setMode(L.LINES)):At.setMode(L.TRIANGLES);else if(G.isLine){let Je=j.linewidth;Je===void 0&&(Je=1),ne.setLineWidth(Je*Z()),G.isLineSegments?At.setMode(L.LINES):G.isLineLoop?At.setMode(L.LINE_LOOP):At.setMode(L.LINE_STRIP)}else G.isPoints?At.setMode(L.POINTS):G.isSprite&&At.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))At.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Je=G._multiDrawStarts,Nt=G._multiDrawCounts,gt=G._multiDrawCount,mn=Ne?P.get(Ne).bytesPerElement:1,hs=ce.get(j).currentProgram.getUniforms();for(let gn=0;gn<gt;gn++)hs.setValue(L,"_gl_DrawID",gn),At.render(Je[gn]/mn,Nt[gn])}else if(G.isInstancedMesh)At.renderInstances(dt,kt,G.count);else if(X.isInstancedBufferGeometry){const Je=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Nt=Math.min(X.instanceCount,Je);At.renderInstances(dt,kt,Nt)}else At.render(dt,kt)};function Ct(A,B,X){A.transparent===!0&&A.side===Zt&&A.forceSinglePass===!1?(A.side=ln,A.needsUpdate=!0,Qr(A,B,X),A.side=Mi,A.needsUpdate=!0,Qr(A,B,X),A.side=Zt):Qr(A,B,X)}this.compile=function(A,B,X=null){X===null&&(X=A),p=Ee.get(X),p.init(B),_.push(p),X.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),A!==X&&A.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const j=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const de=G.material;if(de)if(Array.isArray(de))for(let Ae=0;Ae<de.length;Ae++){const ke=de[Ae];Ct(ke,X,G),j.add(ke)}else Ct(de,X,G),j.add(de)}),p=_.pop(),j},this.compileAsync=function(A,B,X=null){const j=this.compile(A,B,X);return new Promise(G=>{function de(){if(j.forEach(function(Ae){ce.get(Ae).currentProgram.isReady()&&j.delete(Ae)}),j.size===0){G(A);return}setTimeout(de,10)}se.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let xt=null;function si(A){xt&&xt(A)}function Yn(){Hi.stop()}function th(){Hi.start()}const Hi=new $f;Hi.setAnimationLoop(si),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(A){xt=A,be.setAnimationLoop(A),A===null?Hi.stop():Hi.start()},be.addEventListener("sessionstart",Yn),be.addEventListener("sessionend",th),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(B),B=be.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,B,C),p=Ee.get(A,_.length),p.init(B),_.push(p),ie.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Xe.setFromProjectionMatrix(ie,Zn,B.reversedDepth),$=this.localClippingEnabled,je=ge.init(this.clippingPlanes,$),m=J.get(A,v.length),m.init(),v.push(m),be.enabled===!0&&be.isPresenting===!0){const de=x.xr.getDepthSensingMesh();de!==null&&vo(de,B,-1/0,x.sortObjects)}vo(A,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ee,te),qe=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,qe&&De.addToRenderList(m,A),this.info.render.frame++,je===!0&&ge.beginShadows();const X=p.state.shadowsArray;Fe.render(X,A,B),je===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,G=m.transmissive;if(p.setupLights(),B.isArrayCamera){const de=B.cameras;if(G.length>0)for(let Ae=0,ke=de.length;Ae<ke;Ae++){const Ne=de[Ae];ih(j,G,A,Ne)}qe&&De.render(A);for(let Ae=0,ke=de.length;Ae<ke;Ae++){const Ne=de[Ae];nh(m,A,Ne,Ne.viewport)}}else G.length>0&&ih(j,G,A,B),qe&&De.render(A),nh(m,A,B);C!==null&&R===0&&(me.updateMultisampleRenderTarget(C),me.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(x,A,B),Te.resetDefaultState(),y=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],je===!0&&ge.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function vo(A,B,X,j){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Xe.intersectsSprite(A)){j&&we.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ie);const Ae=V.update(A),ke=A.material;ke.visible&&m.push(A,Ae,ke,X,we.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Xe.intersectsObject(A))){const Ae=V.update(A),ke=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),we.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),we.copy(Ae.boundingSphere.center)),we.applyMatrix4(A.matrixWorld).applyMatrix4(ie)),Array.isArray(ke)){const Ne=Ae.groups;for(let Ze=0,tt=Ne.length;Ze<tt;Ze++){const Ve=Ne[Ze],dt=ke[Ve.materialIndex];dt&&dt.visible&&m.push(A,Ae,dt,X,we.z,Ve)}}else ke.visible&&m.push(A,Ae,ke,X,we.z,null)}}const de=A.children;for(let Ae=0,ke=de.length;Ae<ke;Ae++)vo(de[Ae],B,X,j)}function nh(A,B,X,j){const G=A.opaque,de=A.transmissive,Ae=A.transparent;p.setupLightsView(X),je===!0&&ge.setGlobalState(x.clippingPlanes,X),j&&ne.viewport(E.copy(j)),G.length>0&&Zr(G,B,X),de.length>0&&Zr(de,B,X),Ae.length>0&&Zr(Ae,B,X),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function ih(A,B,X,j){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Wn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?_i:ti,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const de=p.state.transmissionRenderTarget[j.id],Ae=j.viewport||E;de.setSize(Ae.z*x.transmissionResolutionScale,Ae.w*x.transmissionResolutionScale);const ke=x.getRenderTarget(),Ne=x.getActiveCubeFace(),Ze=x.getActiveMipmapLevel();x.setRenderTarget(de),x.getClearColor(k),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),qe&&De.render(X);const tt=x.toneMapping;x.toneMapping=Bi;const Ve=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),je===!0&&ge.setGlobalState(x.clippingPlanes,j),Zr(A,X,j),me.updateMultisampleRenderTarget(de),me.updateRenderTargetMipmap(de),se.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Tt=0,kt=B.length;Tt<kt;Tt++){const Pt=B[Tt],At=Pt.object,Je=Pt.geometry,Nt=Pt.material,gt=Pt.group;if(Nt.side===Zt&&At.layers.test(j.layers)){const mn=Nt.side;Nt.side=ln,Nt.needsUpdate=!0,sh(At,X,j,Je,Nt,gt),Nt.side=mn,Nt.needsUpdate=!0,dt=!0}}dt===!0&&(me.updateMultisampleRenderTarget(de),me.updateRenderTargetMipmap(de))}x.setRenderTarget(ke,Ne,Ze),x.setClearColor(k,z),Ve!==void 0&&(j.viewport=Ve),x.toneMapping=tt}function Zr(A,B,X){const j=B.isScene===!0?B.overrideMaterial:null;for(let G=0,de=A.length;G<de;G++){const Ae=A[G],ke=Ae.object,Ne=Ae.geometry,Ze=Ae.group;let tt=Ae.material;tt.allowOverride===!0&&j!==null&&(tt=j),ke.layers.test(X.layers)&&sh(ke,B,X,Ne,tt,Ze)}}function sh(A,B,X,j,G,de){A.onBeforeRender(x,B,X,j,G,de),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(x,B,X,j,A,de),G.transparent===!0&&G.side===Zt&&G.forceSinglePass===!1?(G.side=ln,G.needsUpdate=!0,x.renderBufferDirect(X,B,j,G,A,de),G.side=Mi,G.needsUpdate=!0,x.renderBufferDirect(X,B,j,G,A,de),G.side=Zt):x.renderBufferDirect(X,B,j,G,A,de),A.onAfterRender(x,B,X,j,G,de)}function Qr(A,B,X){B.isScene!==!0&&(B=ye);const j=ce.get(A),G=p.state.lights,de=p.state.shadowsArray,Ae=G.state.version,ke=Y.getParameters(A,G.state,de,B,X),Ne=Y.getProgramCacheKey(ke);let Ze=j.programs;j.environment=A.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(A.isMeshStandardMaterial?$e:Qe).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",re),Ze=new Map,j.programs=Ze);let tt=Ze.get(Ne);if(tt!==void 0){if(j.currentProgram===tt&&j.lightsStateVersion===Ae)return ah(A,ke),tt}else ke.uniforms=Y.getUniforms(A),A.onBeforeCompile(ke,x),tt=Y.acquireProgram(ke,Ne),Ze.set(Ne,tt),j.uniforms=ke.uniforms;const Ve=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ve.clippingPlanes=ge.uniform),ah(A,ke),j.needsLights=Cd(A),j.lightsStateVersion=Ae,j.needsLights&&(Ve.ambientLightColor.value=G.state.ambient,Ve.lightProbe.value=G.state.probe,Ve.directionalLights.value=G.state.directional,Ve.directionalLightShadows.value=G.state.directionalShadow,Ve.spotLights.value=G.state.spot,Ve.spotLightShadows.value=G.state.spotShadow,Ve.rectAreaLights.value=G.state.rectArea,Ve.ltc_1.value=G.state.rectAreaLTC1,Ve.ltc_2.value=G.state.rectAreaLTC2,Ve.pointLights.value=G.state.point,Ve.pointLightShadows.value=G.state.pointShadow,Ve.hemisphereLights.value=G.state.hemi,Ve.directionalShadowMap.value=G.state.directionalShadowMap,Ve.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ve.spotShadowMap.value=G.state.spotShadowMap,Ve.spotLightMatrix.value=G.state.spotLightMatrix,Ve.spotLightMap.value=G.state.spotLightMap,Ve.pointShadowMap.value=G.state.pointShadowMap,Ve.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=tt,j.uniformsList=null,tt}function rh(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=qa.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function ah(A,B){const X=ce.get(A);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Ad(A,B,X,j,G){B.isScene!==!0&&(B=ye),me.resetTextureUnits();const de=B.fog,Ae=j.isMeshStandardMaterial?B.environment:null,ke=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:fn,Ne=(j.isMeshStandardMaterial?$e:Qe).get(j.envMap||Ae),Ze=j.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ve=!!X.morphAttributes.position,dt=!!X.morphAttributes.normal,Tt=!!X.morphAttributes.color;let kt=Bi;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(kt=x.toneMapping);const Pt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,At=Pt!==void 0?Pt.length:0,Je=ce.get(j),Nt=p.state.lights;if(je===!0&&($===!0||A!==M)){const nn=A===M&&j.id===y;ge.setState(j,A,nn)}let gt=!1;j.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Nt.state.version||Je.outputColorSpace!==ke||G.isBatchedMesh&&Je.batching===!1||!G.isBatchedMesh&&Je.batching===!0||G.isBatchedMesh&&Je.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Je.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Je.instancing===!1||!G.isInstancedMesh&&Je.instancing===!0||G.isSkinnedMesh&&Je.skinning===!1||!G.isSkinnedMesh&&Je.skinning===!0||G.isInstancedMesh&&Je.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Je.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Je.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Je.instancingMorph===!1&&G.morphTexture!==null||Je.envMap!==Ne||j.fog===!0&&Je.fog!==de||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ge.numPlanes||Je.numIntersection!==ge.numIntersection)||Je.vertexAlphas!==Ze||Je.vertexTangents!==tt||Je.morphTargets!==Ve||Je.morphNormals!==dt||Je.morphColors!==Tt||Je.toneMapping!==kt||Je.morphTargetsCount!==At)&&(gt=!0):(gt=!0,Je.__version=j.version);let mn=Je.currentProgram;gt===!0&&(mn=Qr(j,B,G));let hs=!1,gn=!1,rr=!1;const Ut=mn.getUniforms(),Tn=Je.uniforms;if(ne.useProgram(mn.program)&&(hs=!0,gn=!0,rr=!0),j.id!==y&&(y=j.id,gn=!0),hs||M!==A){ne.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ut.setValue(L,"projectionMatrix",A.projectionMatrix),Ut.setValue(L,"viewMatrix",A.matrixWorldInverse);const dn=Ut.map.cameraPosition;dn!==void 0&&dn.setValue(L,ve.setFromMatrixPosition(A.matrixWorld)),K.logarithmicDepthBuffer&&Ut.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ut.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,gn=!0,rr=!0)}if(G.isSkinnedMesh){Ut.setOptional(L,G,"bindMatrix"),Ut.setOptional(L,G,"bindMatrixInverse");const nn=G.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ut.setValue(L,"boneTexture",nn.boneTexture,me))}G.isBatchedMesh&&(Ut.setOptional(L,G,"batchingTexture"),Ut.setValue(L,"batchingTexture",G._matricesTexture,me),Ut.setOptional(L,G,"batchingIdTexture"),Ut.setValue(L,"batchingIdTexture",G._indirectTexture,me),Ut.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&Ut.setValue(L,"batchingColorTexture",G._colorsTexture,me));const En=X.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&he.update(G,X,mn),(gn||Je.receiveShadow!==G.receiveShadow)&&(Je.receiveShadow=G.receiveShadow,Ut.setValue(L,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Tn.envMap.value=Ne,Tn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&B.environment!==null&&(Tn.envMapIntensity.value=B.environmentIntensity),gn&&(Ut.setValue(L,"toneMappingExposure",x.toneMappingExposure),Je.needsLights&&Rd(Tn,rr),de&&j.fog===!0&&ae.refreshFogUniforms(Tn,de),ae.refreshMaterialUniforms(Tn,j,I,q,p.state.transmissionRenderTarget[A.id]),qa.upload(L,rh(Je),Tn,me)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(qa.upload(L,rh(Je),Tn,me),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ut.setValue(L,"center",G.center),Ut.setValue(L,"modelViewMatrix",G.modelViewMatrix),Ut.setValue(L,"normalMatrix",G.normalMatrix),Ut.setValue(L,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const nn=j.uniformsGroups;for(let dn=0,_o=nn.length;dn<_o;dn++){const Gi=nn[dn];rt.update(Gi,mn),rt.bind(Gi,mn)}}return mn}function Rd(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Cd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,B,X){const j=ce.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ce.get(A.texture).__webglTexture=B,ce.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:X,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const X=ce.get(A);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};const Pd=L.createFramebuffer();this.setRenderTarget=function(A,B=0,X=0){C=A,T=B,R=X;let j=!0,G=null,de=!1,Ae=!1;if(A){const Ne=ce.get(A);if(Ne.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(Ne.__webglFramebuffer===void 0)me.setupRenderTarget(A);else if(Ne.__hasExternalTextures)me.rebindTextures(A,ce.get(A.texture).__webglTexture,ce.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ve=A.depthTexture;if(Ne.__boundDepthTexture!==Ve){if(Ve!==null&&ce.has(Ve)&&(A.width!==Ve.image.width||A.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(A)}}const Ze=A.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ae=!0);const tt=ce.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(tt[B])?G=tt[B][X]:G=tt[B],de=!0):A.samples>0&&me.useMultisampledRTT(A)===!1?G=ce.get(A).__webglMultisampledFramebuffer:Array.isArray(tt)?G=tt[X]:G=tt,E.copy(A.viewport),N.copy(A.scissor),U=A.scissorTest}else E.copy(pe).multiplyScalar(I).floor(),N.copy(Le).multiplyScalar(I).floor(),U=Oe;if(X!==0&&(G=Pd),ne.bindFramebuffer(L.FRAMEBUFFER,G)&&j&&ne.drawBuffers(A,G),ne.viewport(E),ne.scissor(N),ne.setScissorTest(U),de){const Ne=ce.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ne.__webglTexture,X)}else if(Ae){const Ne=B;for(let Ze=0;Ze<A.textures.length;Ze++){const tt=ce.get(A.textures[Ze]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ze,tt.__webglTexture,X,Ne)}}else if(A!==null&&X!==0){const Ne=ce.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ne.__webglTexture,X)}y=-1},this.readRenderTargetPixels=function(A,B,X,j,G,de,Ae,ke=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ne=Ne[Ae]),Ne){ne.bindFramebuffer(L.FRAMEBUFFER,Ne);try{const Ze=A.textures[ke],tt=Ze.format,Ve=Ze.type;if(!K.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-j&&X>=0&&X<=A.height-G&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ke),L.readPixels(B,X,j,G,He.convert(tt),He.convert(Ve),de))}finally{const Ze=C!==null?ce.get(C).__webglFramebuffer:null;ne.bindFramebuffer(L.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(A,B,X,j,G,de,Ae,ke=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ne=Ne[Ae]),Ne)if(B>=0&&B<=A.width-j&&X>=0&&X<=A.height-G){ne.bindFramebuffer(L.FRAMEBUFFER,Ne);const Ze=A.textures[ke],tt=Ze.format,Ve=Ze.type;if(!K.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,dt),L.bufferData(L.PIXEL_PACK_BUFFER,de.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ke),L.readPixels(B,X,j,G,He.convert(tt),He.convert(Ve),0);const Tt=C!==null?ce.get(C).__webglFramebuffer:null;ne.bindFramebuffer(L.FRAMEBUFFER,Tt);const kt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Dp(L,kt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,dt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,de),L.deleteBuffer(dt),L.deleteSync(kt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,X=0){const j=Math.pow(2,-X),G=Math.floor(A.image.width*j),de=Math.floor(A.image.height*j),Ae=B!==null?B.x:0,ke=B!==null?B.y:0;me.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Ae,ke,G,de),ne.unbindTexture()};const Ld=L.createFramebuffer(),Id=L.createFramebuffer();this.copyTextureToTexture=function(A,B,X=null,j=null,G=0,de=null){de===null&&(G!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=G,G=0):de=0);let Ae,ke,Ne,Ze,tt,Ve,dt,Tt,kt;const Pt=A.isCompressedTexture?A.mipmaps[de]:A.image;if(X!==null)Ae=X.max.x-X.min.x,ke=X.max.y-X.min.y,Ne=X.isBox3?X.max.z-X.min.z:1,Ze=X.min.x,tt=X.min.y,Ve=X.isBox3?X.min.z:0;else{const En=Math.pow(2,-G);Ae=Math.floor(Pt.width*En),ke=Math.floor(Pt.height*En),A.isDataArrayTexture?Ne=Pt.depth:A.isData3DTexture?Ne=Math.floor(Pt.depth*En):Ne=1,Ze=0,tt=0,Ve=0}j!==null?(dt=j.x,Tt=j.y,kt=j.z):(dt=0,Tt=0,kt=0);const At=He.convert(B.format),Je=He.convert(B.type);let Nt;B.isData3DTexture?(me.setTexture3D(B,0),Nt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(me.setTexture2DArray(B,0),Nt=L.TEXTURE_2D_ARRAY):(me.setTexture2D(B,0),Nt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const gt=L.getParameter(L.UNPACK_ROW_LENGTH),mn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),hs=L.getParameter(L.UNPACK_SKIP_PIXELS),gn=L.getParameter(L.UNPACK_SKIP_ROWS),rr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ve);const Ut=A.isDataArrayTexture||A.isData3DTexture,Tn=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const En=ce.get(A),nn=ce.get(B),dn=ce.get(En.__renderTarget),_o=ce.get(nn.__renderTarget);ne.bindFramebuffer(L.READ_FRAMEBUFFER,dn.__webglFramebuffer),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,_o.__webglFramebuffer);for(let Gi=0;Gi<Ne;Gi++)Ut&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(A).__webglTexture,G,Ve+Gi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(B).__webglTexture,de,kt+Gi)),L.blitFramebuffer(Ze,tt,Ae,ke,dt,Tt,Ae,ke,L.DEPTH_BUFFER_BIT,L.NEAREST);ne.bindFramebuffer(L.READ_FRAMEBUFFER,null),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||ce.has(A)){const En=ce.get(A),nn=ce.get(B);ne.bindFramebuffer(L.READ_FRAMEBUFFER,Ld),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,Id);for(let dn=0;dn<Ne;dn++)Ut?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,En.__webglTexture,G,Ve+dn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,En.__webglTexture,G),Tn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nn.__webglTexture,de,kt+dn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,nn.__webglTexture,de),G!==0?L.blitFramebuffer(Ze,tt,Ae,ke,dt,Tt,Ae,ke,L.COLOR_BUFFER_BIT,L.NEAREST):Tn?L.copyTexSubImage3D(Nt,de,dt,Tt,kt+dn,Ze,tt,Ae,ke):L.copyTexSubImage2D(Nt,de,dt,Tt,Ze,tt,Ae,ke);ne.bindFramebuffer(L.READ_FRAMEBUFFER,null),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Tn?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Nt,de,dt,Tt,kt,Ae,ke,Ne,At,Je,Pt.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Nt,de,dt,Tt,kt,Ae,ke,Ne,At,Pt.data):L.texSubImage3D(Nt,de,dt,Tt,kt,Ae,ke,Ne,At,Je,Pt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,de,dt,Tt,Ae,ke,At,Je,Pt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,de,dt,Tt,Pt.width,Pt.height,At,Pt.data):L.texSubImage2D(L.TEXTURE_2D,de,dt,Tt,Ae,ke,At,Je,Pt);L.pixelStorei(L.UNPACK_ROW_LENGTH,gt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,hs),L.pixelStorei(L.UNPACK_SKIP_ROWS,gn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,rr),de===0&&B.generateMipmaps&&L.generateMipmap(Nt),ne.unbindTexture()},this.initRenderTarget=function(A){ce.get(A).__webglFramebuffer===void 0&&me.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?me.setTextureCube(A,0):A.isData3DTexture?me.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?me.setTexture2DArray(A,0):me.setTexture2D(A,0),ne.unbindTexture()},this.resetState=function(){T=0,R=0,C=null,ne.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const Ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class sr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const l_=new fo(-1,1,1,-1,0,1);class h_ extends Ot{constructor(){super(),this.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new wt([0,2,0,0,2,0],2))}}const u_=new h_;class Yl{constructor(e){this._mesh=new Be(u_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,l_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class f_ extends sr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gr.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Yl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Cu extends sr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class d_ extends sr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class p_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new Wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_i}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new f_(Ya),this.copyPass.material.blending=vi,this.clock=new gm}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Cu!==void 0&&(a instanceof Cu?n=!0:a instanceof d_&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class m_ extends sr{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xe}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const g_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Js extends sr{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Wn(r,a,{type:_i}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Wn(r,a,{type:_i});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Wn(r,a,{type:_i});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=g_;this.highPassUniforms=Gr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gr.clone(Ya.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader,blending:rs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new cn,this._fsQuad=new Yl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Js.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Js.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new en({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Js.BlurDirectionX=new le(1,0);Js.BlurDirectionY=new le(0,1);const Da={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class b_ extends sr{constructor(){super(),this.uniforms=Gr.clone(Da.uniforms),this.material=new X0({name:Da.name,uniforms:this.uniforms,vertexShader:Da.vertexShader,fragmentShader:Da.fragmentShader}),this._fsQuad=new Yl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===af?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===cf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===of&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function to(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ot;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Pu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);const g=Pu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Pu(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Dt(a,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const b=h.getComponent(d,g);o.setComponent(d+u,g,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Lu(i,e){if(e===ip)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===tl||e===vf){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===tl)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const Ge={size:2800,driveRadius:980,hub:{x:-15,z:28},village:{x:468,z:-168,radius:96},chateau:{x:-312,z:-352},lake:{x:-112,z:364,radius:58}},Qn=[{id:"lavenderA",type:"lavender",name:"Plateau de Lavande",x:-350,z:62,w:176,d:112,rot:.1},{id:"lavenderB",type:"lavender",name:"Champs Mauves",x:-108,z:252,w:146,d:80,rot:-.06},{id:"vineyardA",type:"vineyard",name:"Clos des Lumières",x:306,z:48,w:162,d:122,rot:.05},{id:"sunflower",type:"sunflower",name:"Champ de Tournesols",x:172,z:304,w:120,d:78,rot:-.08}],x_=[{x:210,z:455,w:190,d:100,rot:.15,color:"#c8a152"},{x:-420,z:420,w:190,d:120,rot:-.2,color:"#b89345"},{x:655,z:310,w:150,d:120,rot:.25,color:"#c7ad62"},{x:60,z:620,w:220,d:130,rot:.05,color:"#7d8a41"},{x:-650,z:280,w:130,d:170,rot:.1,color:"#bca258"},{x:-170,z:-520,w:170,d:100,rot:.3,color:"#8b8b4c"},{x:440,z:520,w:160,d:95,rot:-.1,color:"#ba9c52"}],mo=[{id:"circuit",name:"Route des Lavandes",closed:!0,width:11,surface:"asphalt",points:[[10,118],[-60,128],[-132,110],[-186,62],[-202,0],[-170,-58],[-110,-92],[-40,-96],[35,-112],[112,-112],[170,-72],[188,-10],[170,55],[110,100]]},{id:"grand",name:"Route de la Vallée",closed:!0,width:11.5,surface:"asphalt",points:[[50,125],[140,165],[250,205],[380,225],[510,190],[600,110],[630,0],[610,-90],[545,-160],[455,-185],[360,-215],[250,-265],[120,-300],[-20,-320],[-150,-320],[-270,-290],[-380,-240],[-470,-160],[-520,-40],[-505,80],[-440,160],[-340,200],[-220,205],[-120,185],[-40,150]]},{id:"hill",name:"Route du Mont",closed:!1,width:9.5,surface:"asphalt",points:[[78,-112],[64,-160],[22,-205],[-28,-252],[-18,-300],[18,-350],[78,-405],[100,-475],[62,-545],[-8,-598],[-42,-660],[-8,-720],[52,-770],[58,-840]]},{id:"drive",name:"Allée du Château",closed:!1,width:7,surface:"gravel",points:[[-283,-286],[-290,-305],[-300,-325],[-312,-342]]}],Sn=[{id:"lavender-circuit",name:"Lavender Circuit",tag:"ROAD RACING",type:"circuit",route:"circuit",laps:2,rivals:3,startAnchor:[10,118],icon:"circuit",accent:"#ffd24a",reward:3500,desc:"Two laps of the classic lavender loop. Fast sweepers, a tight village-free rhythm and a festival crowd waiting on the start straight.",carClass:"A 800"},{id:"village-sprint",name:"Village Sprint",tag:"SPRINT",type:"sprint",route:"grand",laps:1,rivals:3,startAnchor:[50,125],endAnchor:[350,-220],icon:"sprint",accent:"#ff8b4a",reward:4200,desc:"Launch from the Festival and blast east through sunflowers and vineyards before threading the stone streets of Lumière.",carClass:"A 800"},{id:"vineyard-rush",name:"Vineyard Rush",tag:"SPRINT",type:"sprint",route:"grand",laps:1,rivals:3,startAnchor:[380,225],endAnchor:[-255,-298],icon:"sprint",accent:"#ffb347",reward:5e3,desc:"A high-speed dash from the vineyards, through the village and across the northern ridge to the gates of the Château.",carClass:"A 800"},{id:"mont-ventoux",name:"Mont Ventoux Hillclimb",tag:"HILLCLIMB",type:"hillclimb",route:"hill",laps:1,rivals:0,startAnchor:[64,-160],endAnchor:[58,-835],icon:"hill",accent:"#d7a4ff",reward:3e3,desc:"A solitary charge up the mountain road. Carry speed through the switchbacks and beat the clock to earn gold.",carClass:"TIME ATTACK",targets:{gold:52,silver:62,bronze:76}},{id:"lavender-drift",name:"Lavender Drift",tag:"DRIFT ZONE",type:"drift",route:"circuit",laps:1,rivals:0,startAnchor:[-190,52],endAnchor:[-28,-98],icon:"drift",accent:"#ff6ba8",reward:2800,desc:"Slide through the sweeping curves west of the Festival. Hold a clean angle, string drifts together and bank 28,000 points for gold.",carClass:"STYLE",duration:65,targets:{gold:28e3,silver:16e3,bronze:8e3}},{id:"vallee-speed",name:"Vallée Speed Zone",tag:"SPEED ZONE",type:"speed",route:"grand",laps:1,rivals:0,startAnchor:[140,165],endAnchor:[600,110],icon:"speed",accent:"#4ad9ff",reward:2600,desc:"Flat out from the Festival through the southern sweepers. Average 138 km/h across the zone to take gold.",carClass:"SPEED",targets:{gold:138,silver:120,bronze:102}}],v_={player:{name:"2017 Nocturne GT3",model:"nocturne-race",color:9048866,stripe:16052712,accent:14136685,plate:"NOCTURNE · FR"}},nd=[{x:-15,z:28,r:205,name:"Festival de la Lumière"},{x:-350,z:62,r:220,name:"Plateau de Lavande"},{x:306,z:48,r:220,name:"Clos des Lumières"},{x:468,z:-168,r:145,name:"Lumière-sur-Vallée"},{x:-312,z:-352,r:170,name:"Château d’Aurore"},{x:-112,z:364,r:150,name:"Lac des Reflets"},{x:30,z:-560,r:260,name:"Mont Ventoux"}],Pe=(i,e,t)=>Math.min(t,Math.max(e,i)),pt=(i,e,t)=>i+(e-i)*t,Lt=(i,e,t)=>{const n=Pe((t-i)/(e-i),0,1);return n*n*(3-2*n)},St=(i,e,t,n)=>pt(i,e,1-Math.exp(-t*n)),Ht=Math.PI*2;function ei(i,e){let t=(e-i)%Ht;return t>Math.PI&&(t-=Ht),t<-Math.PI&&(t+=Ht),t}function wn(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Na(i,e){let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}function id(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),c=Na(t,n),l=Na(t+1,n),h=Na(t,n+1),u=Na(t+1,n+1);return pt(pt(c,l,a),pt(h,u,a),o)}function Vn(i,e,t=4,n=2.03,s=.5){let r=.5,a=1,o=0,c=0;for(let l=0;l<t;l++)o+=r*id(i*a,e*a),c+=r,r*=s,a*=n;return o/c}function Fs(i){if(i==null||!isFinite(i))return"--:--.---";const e=Math.floor(i/60),t=Math.floor(i%60),n=Math.floor(i%1*1e3);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}.${String(n).padStart(3,"0")}`}function Jr(i){if(i==null||!isFinite(i))return"--";const e=Math.floor(i/60),t=(i%60).toFixed(2).padStart(5,"0");return e>0?`${e}:${t}`:`${t}s`}function no(i){return Math.round(i).toLocaleString("en-US")}function io(i,e){let t=4.2*Math.sin(i*.0041+1.3)*Math.cos(e*.0037-.5)+2.8*Math.sin((i+e)*.0029+.7)+(Vn(i*.0042+11.3,e*.0042+4.7,4)-.5)*11;const n=Lt(300,1180,-e);t+=Math.pow(n,1.65)*108+n*28*(Vn(i*.0026+3.1,e*.0026+8.2,4)-.25);const s=Lt(560,1250,e);t+=s*s*74+s*16*Vn(i*.003+2,e*.003,3);const r=Lt(690,1280,Math.abs(i));return t+=r*r*64+r*18*Vn(i*.003+7,e*.003+3,3),t+=Lt(-140,-520,e)*Lt(-120,-420,i)*-4,t+1}Qn.forEach(i=>{i.base=io(i.x,i.z)});function go(i,e,t){const n=e-i.x,s=t-i.z,r=Math.cos(i.rot),a=Math.sin(i.rot);return{u:n*r+s*a,v:-n*a+s*r}}function ac(i,e,t,n,s,r,a,o){const c=Math.hypot(e-n,t-s),l=1-Lt(r,r+a,c);return pt(i,o,l)}const oc={hub:.6,village:io(Ge.village.x,Ge.village.z-8),chateau:io(Ge.chateau.x-10,Ge.chateau.z+6)};function it(i,e){let t=io(i,e);t=ac(t,i,e,Ge.hub.x,Ge.hub.z,150,110,oc.hub),t=ac(t,i,e,Ge.village.x,Ge.village.z,Ge.village.radius*.72,85,oc.village),t=ac(t,i,e,Ge.chateau.x,Ge.chateau.z,46,55,oc.chateau);for(const s of Qn){const{u:r,v:a}=go(s,i,e),o=Math.abs(r)-s.w/2,c=Math.abs(a)-s.d/2,l=Math.max(o,c);if(l<26){const h=1-Lt(0,26,l),u=r*.008*Math.sin(s.rot)+a*.004*Math.sin(s.rot+1.2);t=pt(t,s.base+.25+u,h)}}const n=Math.hypot(i-Ge.lake.x,e-Ge.lake.z);if(n<Ge.lake.radius+42){const s=1-Lt(Ge.lake.radius-8,Ge.lake.radius+38,n);t=pt(t,-4.2+Lt(Ge.lake.radius-18,Ge.lake.radius+24,n)*2.2,s)}return t}function __(i,e,t=1.2){const n=it(i+t,e)-it(i-t,e),s=it(i,e+t)-it(i,e-t),r=-n,a=2*t,o=-s,c=Math.hypot(r,a,o);return{x:r/c,y:a/c,z:o/c}}function y_(i,e){if(Math.hypot(i-Ge.lake.x,e-Ge.lake.z)<Ge.lake.radius-2)return{type:"water",grip:.55,drag:2.8,rough:1.4};for(const n of Qn){const{u:s,v:r}=go(n,i,e);if(Math.abs(s)<=n.w/2+2&&Math.abs(r)<=n.d/2+2)return n.type==="lavender"?{type:"lavender",grip:.78,drag:.9,rough:1}:n.type==="vineyard"?{type:"vineyard",grip:.72,drag:1.2,rough:1.4}:{type:"field",grip:.7,drag:1.1,rough:1.2}}return{type:"grass",grip:.68,drag:1.35,rough:.9}}function sd(i,e){for(const t of nd)if(Math.hypot(i-t.x,e-t.z)<t.r)return t.name;return"Vallée de Lumière"}function M_(i,e){for(const t of x_){const n=i-t.x,s=e-t.z,r=Math.cos(t.rot),a=Math.sin(t.rot),o=n*r+s*a,c=-n*a+s*r;if(Math.abs(o)<t.w/2&&Math.abs(c)<t.d/2)return t}return null}const qr='"Bebas Neue", "Arial Narrow", sans-serif',as='"Manrope", "Helvetica Neue", sans-serif';function Bt(i,e,t,{repeat:n=!1,srgb:s=!0,anisotropy:r=8}={}){const a=document.createElement("canvas");a.width=i,a.height=e;const o=a.getContext("2d");t(o,i,e);const c=new f0(a);return s&&(c.colorSpace=Gt),n&&(c.wrapS=Si,c.wrapT=Si),c.anisotropy=r,c.needsUpdate=!0,c}function ls(i,e,t,n,s,r,a=[1,2.4],o=[.15,.5]){for(let c=0;c<s;c++){i.fillStyle=r[Math.floor(n()*r.length)],i.globalAlpha=o[0]+n()*(o[1]-o[0]);const l=a[0]+n()*(a[1]-a[0]);i.fillRect(n()*e,n()*t,l,l*(.5+n()))}i.globalAlpha=1}function S_(){return Bt(512,1024,(i,e,t)=>{const n=wn(11);i.fillStyle="#27292d",i.fillRect(0,0,e,t);for(const[a,o,c,l]of[[0,e,"#34373b",.5],[e*.22,e*.4,"#1c1e21",.35],[e*.6,e*.78,"#1c1e21",.35],[0,24,"#3a3b3c",.5],[e-24,e,"#3a3b3c",.5]])i.globalAlpha=l,i.fillStyle=c,i.fillRect(a,0,o-a,t);i.globalAlpha=1,ls(i,e,t,n,26e3,["#4b4e52","#191b1e","#5d6064","#35383c"],[1,2.2],[.15,.55]),i.strokeStyle="rgba(12,13,15,0.5)",i.lineWidth=1.2;for(let a=0;a<8;a++){let o=n()*e,c=n()*t;i.beginPath(),i.moveTo(o,c);for(let l=0;l<7;l++)o+=(n()-.5)*34,c+=n()*26+5,i.lineTo(o,c);i.stroke()}const s=a=>{i.fillStyle="rgba(238,235,222,0.88)",i.fillRect(a,0,13,t),i.fillStyle="rgba(255,250,235,0.25)",i.fillRect(a+3,0,4,t)};s(14),s(e-27),i.fillStyle="rgba(240,236,222,0.92)",i.fillRect(e/2-7,48,14,352),i.fillStyle="rgba(255,252,240,0.45)",i.fillRect(e/2-2,48,4,352),ls(i,e,t,n,5e3,["#2b2d30","#3a3c40"],[1,2],[.05,.3]);const r=i.createLinearGradient(0,0,e,0);r.addColorStop(0,"rgba(0,0,0,0.22)"),r.addColorStop(.12,"rgba(0,0,0,0)"),r.addColorStop(.88,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,0.22)"),i.fillStyle=r,i.fillRect(0,0,e,t)},{repeat:!0})}function w_(){return Bt(512,512,(i,e,t)=>{const n=wn(47);i.fillStyle="#a58e6c",i.fillRect(0,0,e,t),ls(i,e,t,n,18e3,["#d6c39f","#7b674d","#bfa883","#8e7a5e","#e6d6b5"],[1,3],[.25,.8]),i.globalAlpha=.35,i.fillStyle="#bca98a",i.fillRect(20,0,12,t),i.fillRect(e-32,0,12,t),i.globalAlpha=1},{repeat:!0})}function T_(){return Bt(512,512,(i,e,t)=>{const n=wn(5);i.fillStyle="#deded6",i.fillRect(0,0,e,t),ls(i,e,t,n,15e3,["#b9b9ad","#efefdf","#c8c7b5","#f6f3e2"],[2,8],[.08,.35]),ls(i,e,t,n,9e3,["#a7a792","#f4f1dc"],[1,2.5],[.15,.45]),i.strokeStyle="rgba(120,125,95,0.18)",i.lineWidth=1;for(let s=0;s<1400;s++){const r=n()*e,a=n()*t;i.beginPath(),i.moveTo(r,a),i.lineTo(r+(n()-.5)*5,a-4-n()*5),i.stroke()}},{repeat:!0})}function rd({seed:i,size:e=512,rows:t,bg:n,palette:s,highlight:r,flower:a=!0}){return Bt(e,e,(o,c,l)=>{const h=wn(i);o.fillStyle=n[0],o.fillRect(0,0,c,l),ls(o,c,l,h,6e3,n,[1,4],[.15,.55]);const u=l/t;for(let d=0;d<t;d++){const f=d*u;o.fillStyle="rgba(20,16,12,0.35)",o.fillRect(0,f+u*.78,c,u*.2);const g=a?u*.66:u*.8;o.fillStyle=s[0],o.fillRect(0,f+u*.18,c,g);for(let b=0;b<420;b++){const m=h()*c,p=f+u*.16+h()*g,v=(a?2.2:3.2)+h()*(a?5.5:5);o.fillStyle=s[Math.floor(h()*s.length)],o.globalAlpha=.35+h()*.55,o.beginPath(),a?o.ellipse(m,p,v*.55,v,h()*.8-.4,0,Math.PI*2):o.ellipse(m,p,v*1.6,v,0,0,Math.PI*2),o.fill()}if(o.globalAlpha=1,r){o.fillStyle=r,o.globalAlpha=.3;for(let b=0;b<90;b++)o.fillRect(h()*c,f+u*.18+h()*g*.5,4+h()*8,1.5);o.globalAlpha=1}}},{repeat:!0})}function E_(){return rd({seed:21,rows:9,bg:["#5f5646","#756a52","#4a4337","#8a7b5d"],palette:["#4e3786","#6b4bb0","#8e64d8","#a87ff0","#c19bff","#5d4199","#3f4a45","#5c7a52"],highlight:"#e3c8ff",flower:!0})}function A_(){return rd({seed:33,rows:8,bg:["#8e7c61","#6f604c","#b09b78","#5c4f3e"],palette:["#324a22","#45642c","#5c7d34","#73933d","#2d3f22","#89a04b","#5e7a30"],highlight:"#b7d06a",flower:!1})}function R_(){return Bt(512,512,(i,e,t)=>{const n=wn(51);i.fillStyle="#445b28",i.fillRect(0,0,e,t),ls(i,e,t,n,5e3,["#385022","#577035","#2d401c","#6b7d3d"],[2,7],[.2,.6]);for(let s=0;s<9;s++){const r=(s+.5)*t/9;for(let a=0;a<52;a++){const o=(a+(n()-.5)*.5)*e/52,c=6+n()*6;i.fillStyle=n()>.5?"#4c742e":"#6a8f38",i.beginPath(),i.ellipse(o+(n()-.5)*16,r+10+n()*10,c*1.3,c*.6,n()*3,0,6.3),i.fill(),i.fillStyle=n()>.35?"#ffc928":"#ffb01f";for(let l=0;l<9;l++){const h=l/9*Math.PI*2;i.beginPath(),i.ellipse(o+Math.cos(h)*c*.8,r+Math.sin(h)*c*.8,c*.62,c*.34,h,0,6.3),i.fill()}i.fillStyle="#3b2612",i.beginPath(),i.arc(o,r,c*.55,0,6.3),i.fill(),i.fillStyle="#5c3c1a",i.beginPath(),i.arc(o-c*.1,r-c*.12,c*.3,0,6.3),i.fill()}}},{repeat:!0})}function C_(){return Bt(256,256,(i,e,t)=>{const n=i.createRadialGradient(e/2,t/2,8,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.35,"rgba(255,245,230,0.45)"),n.addColorStop(.7,"rgba(255,235,215,0.1)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)})}function P_(){return Bt(128,128,(i,e,t)=>{const n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.85)"),n.addColorStop(.4,"rgba(255,250,245,0.35)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)})}function L_(){return Bt(256,256,(i,e,t)=>{const n=i.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,245,220,1)"),n.addColorStop(.12,"rgba(255,220,160,0.75)"),n.addColorStop(.35,"rgba(255,170,90,0.22)"),n.addColorStop(.7,"rgba(255,130,70,0.05)"),n.addColorStop(1,"rgba(255,120,60,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)})}function I_(i=1){const e=[["#e63946","#f4f1e8","#1d4ed8","#ffd166","#f4f1e8","#2a9d8f"],["#ff8c42","#ffd166","#ef476f","#f7f3e8","#7b2cbf","#f4a261"],["#2ec4b6","#f1faee","#ff9f1c","#e71d36","#f1faee","#3a86ff"]],t=e[i%e.length];return Bt(512,512,(n,s,r)=>{const a=t.length*2;for(let c=0;c<a;c++)n.fillStyle=t[c%t.length],n.fillRect(c*s/a,0,s/a+1,r);const o=n.createLinearGradient(0,0,0,r);o.addColorStop(0,"rgba(255,255,255,0.25)"),o.addColorStop(.45,"rgba(0,0,0,0)"),o.addColorStop(.8,"rgba(0,0,0,0.25)"),o.addColorStop(1,"rgba(0,0,0,0.45)"),n.fillStyle=o,n.fillRect(0,0,s,r),n.fillStyle="rgba(20,15,10,0.85)",n.fillRect(0,r*.16,s,5),n.fillRect(0,r*.82,s,4)})}function D_({lines:i,width:e=1024,height:t=256,bg:n="#0d1424",fg:s="#ffffff",accent:r="#ffd24a",stripe:a=!0,border:o=!0}){return Bt(e,t,(c,l,h)=>{c.fillStyle=n,c.fillRect(0,0,l,h);const u=c.createLinearGradient(0,0,l,h);u.addColorStop(0,"rgba(255,255,255,0.10)"),u.addColorStop(.5,"rgba(255,255,255,0)"),u.addColorStop(1,"rgba(0,0,0,0.25)"),c.fillStyle=u,c.fillRect(0,0,l,h),a&&(c.fillStyle="#1d4ed8",c.fillRect(0,0,l*.045,h),c.fillStyle="#f4f1e8",c.fillRect(l*.045,0,l*.022,h),c.fillStyle="#e63946",c.fillRect(l*.067,0,l*.045,h)),o&&(c.strokeStyle=r,c.lineWidth=6,c.strokeRect(8,8,l-16,h-16)),c.textAlign="left",c.textBaseline="middle";const d=a?l*.14:l*.05;let f=h*(i.length>1?.3:.5);for(let g=0;g<i.length;g++){const b=i[g];if(c.font=`${b.italic?"italic ":""}${b.weight||400} ${b.size||80}px ${b.font||qr}`,c.fillStyle=b.color||s,b.spacing)try{c.letterSpacing=`${b.spacing}px`}catch{}c.fillText(b.text,d,f),f+=(b.size||80)*.92+(b.gap||0)}})}function Iu(i,{bg:e="#1f4f9a",fg:t="#f7f5ef",border:n="#f7f5ef",width:s=512,height:r=256,font:a=72,arrow:o=!1}={}){return Bt(s,r,(c,l,h)=>{c.fillStyle=e,c.fillRect(0,0,l,h),c.strokeStyle=n,c.lineWidth=10,c.strokeRect(10,10,l-20,h-20),c.fillStyle=t,c.textAlign="center",c.textBaseline="middle";const u=o?70:0;Array.isArray(i)||(i=[i]);const d=h*.8/i.length;i.forEach((f,g)=>{c.font=`${a}px ${as}`;let b=a;for(;c.measureText(f).width>l-70-u&&b>20;)b-=2,c.font=`700 ${b}px ${as}`;c.fillText(f,l/2-u/2,h*.1+d*(g+.5))}),o&&(c.beginPath(),c.moveTo(l-72,34),c.lineTo(l-30,h/2),c.lineTo(l-72,h-34),c.lineTo(l-72,h/2+24),c.lineTo(l-108,h/2+24),c.lineTo(l-108,h/2-24),c.lineTo(l-72,h/2-24),c.closePath(),c.fill())})}function N_(){return Bt(1024,512,(i,e,t)=>{const n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#0b2a6f"),n.addColorStop(.45,"#7a3fb8"),n.addColorStop(.75,"#ff7a45"),n.addColorStop(1,"#ffd166"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="rgba(255,240,190,0.9)",i.beginPath(),i.arc(e*.72,t*.62,130,0,6.3),i.fill(),i.fillStyle="rgba(20,12,50,0.55)",i.beginPath(),i.moveTo(0,t),i.lineTo(0,t*.78),i.quadraticCurveTo(e*.2,t*.5,e*.45,t*.76),i.quadraticCurveTo(e*.65,t*.92,e,t*.66),i.lineTo(e,t),i.fill(),i.textAlign="left",i.fillStyle="#ffffff",i.font=`900 92px ${qr}`,i.fillText("DRIVING HORIZONS",46,110),i.font=`900 170px ${qr}`,i.fillStyle="#ffe08a",i.fillText("FRANCE",42,270),i.font=`700 34px ${as}`,i.fillStyle="rgba(255,255,255,0.9)",i.fillText("FESTIVAL DE LA LUMIÈRE  ·  LIVE NOW",48,330),i.fillStyle="#1d4ed8",i.fillRect(46,360,60,18),i.fillStyle="#f4f1e8",i.fillRect(106,360,60,18),i.fillStyle="#e63946",i.fillRect(166,360,60,18)})}function br({centerX:i,centerZ:e,width:t,depth:n,maxHeight:s,seed:r,rotY:a=0,snow:o=.62,cols:c=84,rows:l=14}){const h=new Yt(t,n,c,l);h.rotateX(-Math.PI/2);const u=h.attributes.position,d=new Float32Array(u.count*3),f=new xe,g=new xe(3820373),b=new xe(5660780),m=new xe(8354951),p=new xe(15791359),v=r*13.7;for(let S=0;S<u.count;S++){const T=u.getX(S),R=u.getZ(S),C=T/(t/2);let y=.5-R/n;const M=Math.pow(Math.max(0,1-C*C),.55),E=Lt(.02,.42,y),N=1-Lt(.86,1,y)*.25,U=Vn(T*.0016+v,3.7,5,2.05,.52),k=Vn(T*.006+v,y*2.2+8.3,4),z=Math.pow(Pe(U*1.25+k*.22-.22,0,1),1.25),W=.55+.45*Vn(T*9e-4+v*2.1,.9,3);let q=-18+s*M*W*E*N*(.25+z*1.35);q+=(Vn(T*.011+v,y*6+2,3)-.5)*36*M*E,u.setY(S,q);const I=Pe(q/s,0,1.2);f.copy(g).lerp(b,Lt(.1,.45,I)),f.lerp(m,Lt(.38,.7,I)),I>o&&f.lerp(p,Lt(o,o+.16,I)*(.65+.35*k)),f.lerp(new xe(12034446),Lt(.3,.8,I)*.16),d[S*3]=f.r,d[S*3+1]=f.g,d[S*3+2]=f.b}h.setAttribute("color",new Dt(d,3)),h.computeVertexNormals();const _=new ut({vertexColors:!0,roughness:1,metalness:0,flatShading:!0,envMapIntensity:.35}),x=new Be(h,_);return x.position.set(i,0,e),x.rotation.y=a,x.matrixAutoUpdate=!1,x.updateMatrix(),x}function U_(i){const e=new tn;e.add(br({centerX:-100,centerZ:-1960,width:5600,depth:1150,maxHeight:720,seed:3,snow:.58,cols:110,rows:18})),e.add(br({centerX:450,centerZ:-1780,width:3200,depth:800,maxHeight:470,seed:8,snow:.68,cols:70,rows:12})),e.add(br({centerX:-2080,centerZ:-100,width:3100,depth:950,maxHeight:460,seed:14,rotY:Math.PI/2,snow:.7})),e.add(br({centerX:2120,centerZ:100,width:3100,depth:950,maxHeight:430,seed:21,rotY:-Math.PI/2,snow:.72})),e.add(br({centerX:0,centerZ:2100,width:4600,depth:950,maxHeight:300,seed:27,rotY:Math.PI,snow:.95})),i.scene.add(e),i.mountains=e}class $t{constructor(){this.buckets=new Map,this.stack=[new nt]}get current(){return this.stack[this.stack.length-1]}push(e,t,n,s=0,r=0,a=0){const o=new nt().compose(new D(e,t,n),new Nn().setFromEuler(new pn(r,s,a,"YXZ")),new D(1,1,1));return this.stack.push(this.current.clone().multiply(o)),this}pop(){return this.stack.pop(),this}add(e,t,n=0,s=0,r=0,a=0,o=0,c=0){let l=t.index?t.toNonIndexed():t.clone();for(const d of Object.keys(l.attributes))["position","normal","uv"].includes(d)||l.deleteAttribute(d);l.attributes.uv||l.setAttribute("uv",new Dt(new Float32Array(l.attributes.position.count*2),2));const h=new nt().compose(new D(n,s,r),new Nn().setFromEuler(new pn(a,o,c,"YXZ")),new D(1,1,1));l.applyMatrix4(h),l.applyMatrix4(this.current);let u=this.buckets.get(e);return u||(u=[],this.buckets.set(e,u)),u.push(l),t.dispose(),this}box(e,t,n,s,r=0,a=0,o=0,c=0,l=0,h=0){return this.add(e,new Ai(t,n,s),r,a,o,c,l,h)}cyl(e,t,n,s,r,a=0,o=0,c=0,l=0,h=0,u=0){return this.add(e,new Et(t,n,s,r),a,o,c,l,h,u)}cone(e,t,n,s,r=0,a=0,o=0,c=0,l=0,h=0){return this.add(e,new jn(t,n,s),r,a,o,c,l,h)}sphere(e,t,n,s,r=0,a=0,o=0){return this.add(e,new js(t,n,s),r,a,o)}build(e,t,{cast:n=!0,receive:s=!0,maxAnisotropy:r=8}={}){const a=[];for(const[o,c]of this.buckets){if(!c.length)continue;const l=c.length===1?c[0]:to(c,!1);if(!l){console.warn("merge failed",o);continue}const h=t[o];if(!h){console.warn("missing material",o);continue}const u=new Be(l,h);u.castShadow=n&&!["glass","glassLit","lampGlow","water"].includes(o),u.receiveShadow=s,u.matrixAutoUpdate=!1,e.add(u),a.push(u),c.length>1&&c.forEach(d=>d.dispose())}return this.buckets.clear(),a}}function F_(i,e,t){const n=new Vl;n.moveTo(-e/2,0),n.lineTo(e/2,0),n.lineTo(0,t),n.closePath();const s=new ho(n,{depth:i,bevelEnabled:!1});return s.translate(0,0,-i/2),s.rotateY(Math.PI/2),s}function k_(i,e,t){const n=new Vl;n.moveTo(-i/2,0),n.lineTo(i/2,0),n.lineTo(0,e),n.closePath();const s=new ho(n,{depth:t,bevelEnabled:!1});return s.translate(0,0,-t/2),s}function gi(i,e,t,n,s,r,a,o,c,l=.55){i.add(t,F_(n,s,c),r,a,o);const h=s/2+l,u=Math.hypot(h,c)+.15,d=Math.atan2(c,h);for(const f of[1,-1])i.box(e,n+l*2,.16,u,r,a+c/2+.02,o+f*(s/4+l/2),f*d,0,0);i.box(e,n+l*2+.1,.16,.3,r,a+c+.08,o)}function O_(i){new $t;const e=i.scene,t=i.materials,n=wn(101),s=i.routes.circuit,r=i.nearestOnRoute("circuit",10,118).idx,a=s.points[r],o=Math.atan2(s.tx[r],s.tz[r]),c=s.width/2,l=it(a.x,a.z),h=new tn;h.position.set(a.x,l,a.z),h.rotation.y=o,e.add(h);const u=new $t,d=c+1.35;for(const I of[-1,1])u.box("fabricNavy",.72,7.6,.72,I*d,3.8,0),u.box("fabricYellow",.78,.46,.78,I*d,.4,0),u.box("fabricRed",.78,.24,.78,I*d,.78,0),u.box("iron",1.25,.3,1.25,I*d,.15,0),u.box("lampGlow",.34,.14,.34,I*d,7.35,.38),u.box("lampGlow",.34,.14,.34,I*d,7.05,-.38),["fabricBlue","whiteFabric","fabricRed"].forEach((ee,te)=>{for(const pe of[.37,-.37])u.box(ee,.76,1.15,.035,I*d,6+te*1.15-1.9,pe)}),i.colliders.push({x:a.x+s.lx[r]*I*d,z:a.z+s.lz[r]*I*d,r:.75,kind:"gantry"});u.box("fabricNavy",d*2+.75,.62,.62,0,7.55,0),u.box("fabricYellow",d*2+.2,.13,.66,0,7.2,0);for(let I=-5;I<=5;I++)u.box("iron",.09,.86,.09,I*1.25,6.45,.28,0,0,(I%2?1:-1)*.62);u.box("iron",d*2-.5,.09,.09,0,6.1,.28),u.build(h,t,{cast:!0,receive:!1});const f=D_({lines:[{text:"HORIZON FESTIVAL",size:118,weight:700,spacing:5,color:"#ffffff",font:qr,gap:2},{text:"DRIVING HORIZONS  ·  FRANCE  ·  VALLEY OF LIGHT",size:31,weight:800,color:"#ffd24a",font:as,spacing:2}],width:1280,height:220,bg:"#0b1326",stripe:!0,border:!1});f.anisotropy=8;const g=new cn({map:f,color:new xe(1.35,1.3,1.2)}),b=new Yt(2*d-.55,2.02);for(const I of[1,-1]){const ee=new Be(b,g);ee.position.set(0,5.4,I*.36),ee.rotation.y=I===1?0:Math.PI,h.add(ee)}const m=Bt(512,64,(I,ee,te)=>{for(let Le=0;Le<24;Le++)for(let Oe=0;Oe<2;Oe++)I.fillStyle=(Le+Oe)%2?"#f4f1e8":"#11141a",I.fillRect(Le*ee/24,Oe*te/2,ee/24,te/2)});m.wrapS=m.wrapT=Si,m.repeat.set(1,1);const p=new Be(new Yt(s.width-.6,1.4),new ut({map:m,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-4}));p.rotation.x=-Math.PI/2,p.position.set(0,.145,0),p.receiveShadow=!0,h.add(p);const v={x:10,z:54},_=it(v.x,v.z),x=new $t;x.push(v.x,_,v.z,0),x.box("fabricNavy",27,1.25,11.5,0,.62,0),x.box("woodDark",26.2,.16,10.6,0,1.3,0),x.box("fabricYellow",27.1,.18,.2,0,.52,5.82),x.box("fabricRed",27.1,.18,.2,0,.74,5.82);for(const I of[-12.8,12.8])for(const ee of[-4.6,4.2]){x.box("iron",.36,10.2,.36,I,6.2,ee);for(let te=0;te<5;te++)x.box("iron",.12,1.1,.12,I,2.3+te*2.05,ee,0,0,(te%2?1:-1)*.75)}x.box("fabricNavy",28.2,.42,12.6,0,11.15,-.2,-.045,0,0),x.box("fabricYellow",28.4,.14,.25,0,10.93,6.02,-.045,0,0);for(let I=-6;I<=6;I++)x.box("iron",.1,.55,12,I*2.1,10.65,-.2);for(const I of[-10.6,10.6])x.box("iron",2,3.2,1.7,I,3,3.9),x.box("iron",2,3.2,1.7,I,3,-.1),x.cyl("iron",.5,.5,.2,14,I,3.6,4.78,Math.PI/2,0,0),x.cyl("iron",.36,.36,.2,14,I,2.5,4.78,Math.PI/2,0,0);for(let I=-5;I<=5;I++)x.box("lampGlow",.38,.38,.38,I*2.25,10.2,5.85),x.box("iron",.5,.26,.5,I*2.25,10.48,5.8);for(let I=0;I<4;I++)x.box("woodDark",8,.28,.55,0,1.12-I*.28,6.05+I*.52);x.pop(),x.build(e,t,{cast:!0,receive:!0});const S=N_(),T=new cn({map:S,color:new xe(1.55,1.42,1.3)}),R=new Be(new Yt(18.4,9.2),T);R.position.set(v.x,_+6.55,v.z-4.2),e.add(R);const C=new Be(new Ai(19.3,10.1,.4),t.iron);C.position.set(v.x,_+6.55,v.z-4.45),C.castShadow=!0,e.add(C);for(const I of[-9,0,9])i.colliders.push({x:v.x+I,z:v.z,r:5.6,kind:"stage"});const y=new $t;y.push(v.x,_,v.z,0);for(const I of[-14.4,14.4])y.box("fabricBlue",1.1,8.5,.16,I,5,-4.1),y.box("whiteFabric",1.1,8.5,.17,I,5,-4.02),y.box("fabricRed",1.1,8.5,.16,I+(I>0?1.1:-1.1),5,-4.1);y.pop(),y.build(e,t,{cast:!0,receive:!1});const M=[{x:-58,z:92,roof:"fabricRed",wall:"whiteFabric",s:3.6},{x:-92,z:68,roof:"fabricBlue",wall:"whiteFabric",s:3.4},{x:62,z:95,roof:"fabricYellow",wall:"whiteFabric",s:3.7},{x:92,z:70,roof:"fabricRed",wall:"whiteFabric",s:3.2},{x:-128,z:88,roof:"fabricYellow",wall:"whiteFabric",s:3.2}];for(const I of M){const ee=it(I.x,I.z),te=new $t;te.push(I.x,ee,I.z,n()*.5),te.box("stone",I.s*2+.3,.25,I.s*2+.3,0,.1,0);for(const pe of[-1,1])for(const Le of[-1,1])te.cyl("whiteFabric",.06,.07,2.5,6,pe*I.s,1.35,Le*I.s),te.box(I.wall,.06,2.1,I.s*2,pe*I.s,1.15,0),te.box(I.wall,I.s*2,2.1,.06,0,1.15,Le*I.s);te.box(I.roof,I.s*2+.5,.18,I.s*2+.5,0,2.62,0),te.add(I.roof,new jn(I.s*2.9,2.7,4),0,2.7+1.35,0,0,Math.PI/4,0),te.box("whiteFabric",I.s*1.1,.85,1.6,0,.65,0),te.box("fabricRed",2.6,.08,1.7,0,1.1,.05),te.pop(),te.build(e,t,{cast:!0,receive:!0}),i.colliders.push({x:I.x,z:I.z,r:I.s*.62,kind:"tent"})}const E=new $t,N=s.count;for(let I=-22;I<=20;I+=6){const ee=((r+I)%N+N)%N,te=s.points[ee];for(const pe of[-1,1]){if(Math.abs(I)<2)continue;const Le=c+2.9,Oe=te.x+s.lx[ee]*Le*pe,Xe=te.z+s.lz[ee]*Le*pe,je=it(Oe,Xe);E.push(Oe,je,Xe,0),E.cyl("whiteFabric",.065,.085,6.4,6,0,3.2,0),E.sphere("gold",.12,8,6,0,6.48,0);const $=5.85;E.box("fabricBlue",.62,.95,.05,.38,$,0),E.box("whiteFabric",.62,.95,.05,1,$,0),E.box("fabricRed",.62,.95,.05,1.62,$,0),E.pop()}}E.build(e,t,{cast:!0,receive:!1});const U=new $t;for(const I of[-16,-10,10,16]){const ee=((r+I)%N+N)%N,te=s.points[ee],pe=it(te.x,te.z)+6.05,Le=c+2.9,Oe=te.x+s.lx[ee]*Le,Xe=te.z+s.lz[ee]*Le,je=te.x-s.lx[ee]*Le,$=te.z-s.lz[ee]*Le,ie=["fabricBlue","whiteFabric","fabricRed","fabricYellow"],ve=13;for(let we=1;we<ve;we++){const ye=we/ve,qe=Oe+(je-Oe)*ye,Z=Xe+($-Xe)*ye,L=Math.sin(ye*Math.PI)*.85,Q=pe-L-.35;U.box(ie[we%ie.length],.52,.62,.035,qe,Q,Z,0,Math.atan2(je-Oe,$-Xe),0)}for(let we=0;we<ve-1;we++){const ye=we/ve,qe=(we+1)/ve,Z=Oe+(je-Oe)*ye,L=Xe+($-Xe)*ye,Q=pe-Math.sin(ye*Math.PI)*.85,se=Oe+(je-Oe)*qe,K=Xe+($-Xe)*qe,ne=pe-Math.sin(qe*Math.PI)*.85,fe=se-Z,ce=K-L,me=Math.hypot(fe,ce);U.box("iron",.025,.025,me,(Z+se)/2,(Q+ne)/2+.05,(L+K)/2,-.02,Math.atan2(fe,ce),0)}}U.build(e,t,{cast:!1,receive:!1});const k=new $t,z=148,W=132,q=it(z,W);k.push(z,q,W,-1.2),k.cyl("whiteFabric",.11,.14,9.5,8,0,4.75,0),k.box("fabricNavy",.12,2.3,4.4,0,7.95,2.15,0,Math.PI/2,0),k.box("fabricBlue",.14,2.2,1.42,0,7.95,.75,0,Math.PI/2,0),k.box("whiteFabric",.14,2.2,1.42,0,7.95,2.17,0,Math.PI/2,0),k.box("fabricRed",.14,2.2,1.42,0,7.95,3.59,0,Math.PI/2,0),k.pop(),k.build(e,t,{cast:!0,receive:!1}),i.festival={stagePos:v,gantryPos:{x:a.x,z:a.z}}}function Ui(i,e,t,n,s=1,r={}){const a=r.w??.95,o=r.h??1.45,c=r.shutter??"shutterBlue",l=r.lit?"glassLit":"glass",h=r.shutters!==!1,u=n+s*.03;if(i.box(l,a,o,.08,e,t,u),i.box("trim",a+.24,.11,.14,e,t+o/2+.07,u+s*.02),i.box("trim",a+.24,.11,.14,e,t-o/2-.07,u+s*.02),i.box("trim",.11,o+.1,.14,e-a/2-.07,t,u+s*.02),i.box("trim",.11,o+.1,.14,e+a/2+.07,t,u+s*.02),i.box("trim",.055,o,.12,e,t,u+s*.045),i.box("trim",a,.05,.12,e,t+o*.12,u+s*.045),h){const d=a*.46;for(const f of[-1,1])i.box(c,d,o+.12,.085,e+f*(a/2+d/2+.3),t,u+s*.025,0,0,0),i.box("iron",d*.8,.035,.03,e+f*(a/2+d/2+.3),t+o*.25,u+s*.075),i.box("iron",d*.8,.035,.03,e+f*(a/2+d/2+.3),t-o*.25,u+s*.075)}}function z_(i,e,t,n={}){const s=n.w??2.4,r=n.h??2,a=t+.03;i.box(n.lit===!1?"glass":"glassLit",s,r,.08,e,1.55,a),i.box("woodDark",s+.25,.16,.2,e,.5,a+.04),i.box("woodDark",s+.25,.14,.2,e,2.62,a+.04),i.box("woodDark",.13,r,.2,e-s/2-.06,1.55,a+.04),i.box("woodDark",.13,r,.2,e+s/2+.06,1.55,a+.04);const o=7,c=(s+.7)/o;for(let l=0;l<o;l++){const h=l%2===0?n.awningA??"fabricRed":n.awningB??"whiteFabric";i.box(h,c+.01,.07,1.9,e-(s+.7)/2+c*(l+.5),3.05,a+.85,.32,0,0)}}function ul(i,e){const{x:t,z:n,ry:s=0,w:r=11,d:a=9,h:o=7.2,floors:c=2,baseY:l,wall:h="wallCream",roof:u="roofTerracotta",shutter:d="shutterBlue",chimney:f=!0,door:g="doorGreen",litProb:b=.35,rng:m,shop:p=null,sign:v=null}=e,_=l??0;i.push(t,_,n,s),i.box("stone",r+.24,3.2,a+.24,0,-1.25,0),i.box(h,r,o,a,0,.3+o/2,0);const x=.3+o,S=2+(m?m()*.9:.4);if(gi(i,u,h,r,a,0,x,0,S,.5),i.box("trim",r+.14,.18,a+.14,0,x-.04,0),f){const E=(m?m()-.5:.2)*r*.55;i.box("stone",.72,2.1,.72,E,x+S*.55+.55,-.35),i.box("stoneDark",.9,.18,.9,E,x+S*.55+1.62,-.35)}const T=o/c,R=r>11.5?3:2,C=R===3?[-r*.31,0,r*.31]:[-r*.25,r*.25],y=a/2,M=(m?m()-.5:-.2)*r*.25;i.box("trim",1.36,2.5,.14,M,1.55,y+.04),i.box(g,1.04,2.26,.1,M,1.44,y+.09),i.box("gold",.08,.08,.06,M+.32,1.48,y+.16),i.box("stone",1.6,.2,.55,M,.26,y+.3);for(let E=0;E<c;E++){const N=.3+T*(E+.5)+.28;for(let U=0;U<R;U++){if(E===0&&Math.abs(C[U]-M)<1.35)continue;const k=m?m()<b:!1;Ui(i,C[U],N,y,1,{shutter:d,lit:k,w:.95,h:1.38})}if(E<2)for(const U of[-r*.24,r*.24]){const k=m?m()<b*.6:!1;Ui(i,U,N,-a/2,-1,{shutter:d,lit:k,w:.9,h:1.3,shutters:!1})}}p&&z_(i,p.x??-r*.12,y,p);for(const E of[-1,1])for(let N=0;N<c;N++){const U=.3+T*(N+.5)+.28;for(const k of[-a*.2,a*.2]){const z=k,W=E*(r/2)+E*.03;i.box("glass",.08,1.25,.8,W,U,z),i.box("trim",.13,.09,.95,W+E*.01,U+.69,z),i.box("trim",.13,.09,.95,W+E*.01,U-.69,z),i.box(d,.075,1.33,.36,W+E*.04,U,z-.61),i.box(d,.075,1.33,.36,W+E*.04,U,z+.61)}}i.pop()}function cc(i,e,t,n,s,{bg:r="#1f3f7a",fg:a="#fff8e7",accent:o="#ffd24a",width:c=2.6,height:l=1.3,postH:h=3.4}={}){const u=new $t,d=B_(e,t);u.push(e,d,t,n),u.cyl("iron",.07,.09,h,8,-c/2-.15,h/2,0),u.box("iron",c+.5,.07,.07,0,h-.2,0),u.sphere("gold",.12,10,8,-c/2-.15,h+.08,0),u.pop(),u.build(i.scene,i.materials,{cast:!0,receive:!1});const f=Bt(768,384,(v,_,x)=>{v.fillStyle=r,v.fillRect(0,0,_,x),v.strokeStyle=o,v.lineWidth=12,v.strokeRect(10,10,_-20,x-20),v.strokeStyle="rgba(255,255,255,0.35)",v.lineWidth=3,v.strokeRect(26,26,_-52,x-52),v.textAlign="center",v.textBaseline="middle",v.fillStyle=a,v.font='700 104px "Bebas Neue", sans-serif',s.forEach((S,T)=>{v.font=T===0?`700 ${s.length>1?128:148}px "Bebas Neue", sans-serif`:'600 44px "Manrope", sans-serif',v.fillStyle=T===0&&s.length>1?a:o,v.fillText(S,_/2,s.length>1?T===0?x*.42:x*.76:x*.5)})}),g=new ut({map:f,roughness:.55,metalness:.1,side:Zt,emissive:16777215,emissiveMap:f,emissiveIntensity:.35}),b=new Be(new Yt(c,l),g),m=Math.cos(n),p=Math.sin(n);b.position.set(e-p*.25,d+h-.85,t+m*.25),b.rotation.y=n,b.castShadow=!0,i.scene.add(b)}function B_(i,e){return it(i,e)}function H_(){return Bt(512,512,(i,e,t)=>{const n=wn(303);i.fillStyle="#b8a487",i.fillRect(0,0,e,t);const s=8,r=8;for(let a=0;a<s;a++)for(let o=0;o<r+1;o++){const c=a%2*(e/r/2),l=o*e/r-c,h=a*t/s,u=165+Math.floor(n()*45);i.fillStyle=`rgb(${u+12},${u},${u-22})`,i.fillRect(l+2,h+2,e/r-4,t/s-4),i.fillStyle="rgba(255,240,210,0.12)",i.fillRect(l+4,h+4,e/r-8,3)}for(let a=0;a<9e3;a++)i.fillStyle=n()>.5?"rgba(70,55,40,0.16)":"rgba(255,240,215,0.12)",i.fillRect(n()*e,n()*t,1+n()*2,1+n()*2);for(let a=0;a<60;a++)i.fillStyle="rgba(92,105,58,0.18)",i.beginPath(),i.ellipse(n()*e,n()*t,4+n()*10,2+n()*5,n()*3,0,6.3),i.fill()},{repeat:!0})}function G_(i,e,t,n,s){const r=it(t,n);e.push(t,r,n,s),e.box("stone",13.2,3.4,20.4,0,-1.2,-1),e.box("wallBeige",12.4,9.2,19.6,0,4.6,-1),gi(e,"roofTerracottaDark","wallBeige",12.4,19.6,0,9.2,-1,3.6,.5);for(const g of[-1,1])for(let b=0;b<5;b++)e.box("stone",.85,6.8,1,g*6.55,3.4,-9.2+b*4.1),e.box("stone",.6,1.8,.9,g*6.55,7.6,-9.2+b*4.1);for(const g of[-1,1])for(let b=0;b<4;b++){const m=-7.2+b*4.1;e.box(b%2?"glassLit":"glass",.1,2.6,.85,g*6.23,5.8,m),e.box("trim",.16,2.9,.14,g*6.25,5.8,m-.52),e.box("trim",.16,2.9,.14,g*6.25,5.8,m+.52)}const a=8.82;e.box("trim",2.9,3.9,.2,1,2.2,a),e.box("woodDark",2.2,3.5,.16,1,2.05,a+.1),e.box("gold",.12,.12,.08,1.55,2,a+.2),e.add("stone",new Et(1.55,1.55,.32,18,1,!1,0,Math.PI),1,4.1,a+.02,Math.PI/2,Math.PI/2,0),e.cyl("trim",1.85,1.85,.16,24,1,7.4,a+.06,Math.PI/2,0,0),e.cyl("glassLit",1.42,1.42,.18,24,1,7.4,a+.11,Math.PI/2,0,0);for(let g=0;g<8;g++)e.box("stoneDark",.09,2.85,.1,1,7.4,a+.23,0,0,g*Math.PI/8),e.box("stoneDark",.09,2.85,.1,1,7.4,a+.24,0,0,g*Math.PI/8+Math.PI/2);const o=-6.9,c=6.2;e.box("stone",5.9,3.4,5.9,o,-1.2,c),e.box("wallBeige",5.2,19,5.2,o,9.5,c),e.box("trim",5.7,.42,5.7,o,18.85,c),e.box("trim",5.6,.3,5.6,o,13.2,c);for(const g of[-1,1])e.box("iron",1.3,2.7,.16,o+g*2.62,16.5,c),e.box("iron",.16,2.7,1.3,o,16.5,c+g*2.62),e.add("trim",new Et(.65,.65,.18,14,1,!1,0,Math.PI),o+g*2.64,17.85,c,Math.PI/2,Math.PI/2,0),e.add("trim",new Et(.65,.65,.18,14,1,!1,0,Math.PI),o,17.85,c+g*2.64,Math.PI/2,0,0);e.box("roofSlateDark",5.6,.35,5.6,o,19.15,c),e.add("roofSlate",new jn(4.25,8.6,4),o,19.3+4.3,c,0,Math.PI/4,0),e.box("gold",.13,1.9,.13,o,28.3,c),e.box("gold",.8,.13,.13,o,28.55,c),e.sphere("gold",.25,10,8,o,27.5,c),e.pop();const l=Math.cos(s),h=Math.sin(s),u=(g,b)=>({x:t+g*l+b*h,z:n-g*h+b*l}),d=u(0,-1);i.colliders.push({x:d.x,z:d.z,r:9.2,kind:"church"});const f=u(o,c);i.colliders.push({x:f.x,z:f.z,r:3.8,kind:"tower"})}function V_(i,e,t,n){const s=it(t,n);e.push(t,s,n,0),e.cyl("stone",3.15,3.3,.95,28,0,.45,0),e.cyl("stoneDark",3.4,3.4,.16,28,0,.08,0),e.cyl("stone",2.82,2.82,.2,28,0,.9,0),e.cyl("stone",.55,.75,2,12,0,1.65,0),e.cyl("stone",1.55,1.15,.4,20,0,2.75,0),e.cyl("stone",.3,.45,1.4,10,0,3.45,0),e.sphere("gold",.28,12,10,0,4.28,0),e.cyl("gold",.06,.1,.7,8,0,4.75,0),e.pop();const r=i.materials.water,a=new Be(new Ws(2.86,32),r);a.rotation.x=-Math.PI/2,a.position.set(t,s+.97,n);const o=new Be(new Ws(1.42,24),r);o.rotation.x=-Math.PI/2,o.position.set(t,s+2.98,n),i.scene.add(a,o),i.colliders.push({x:t,z:n,r:3.7,kind:"fountain"})}function W_(i,e,t,n=0,s=4.6){const r=it(e,t);i.push(e,r,t,n),i.cyl("iron",.07,.12,s,8,0,s/2,0),i.cyl("iron",.2,.28,.35,10,0,.17,0),i.box("iron",.9,.08,.08,.4,s-.1,0),i.box("iron",.3,.1,.3,.82,s-.25,0),i.box("lampGlow",.26,.46,.26,.82,s-.52,0),i.box("iron",.38,.08,.38,.82,s-.79,0),i.pop()}function X_(i){const e=new $t,t=wn(4242),n=i.routes.grand,s=n.count,r=i.nearestOnRoute("grand",556,-155).idx,a=Math.max(1,Math.round(14.3/n.step)),o=["wallCream","wallOchre","wallRose","wallWhite","wallBeige","wallOchre"],c=["shutterBlue","shutterSage","shutterBlue","shutterRed","shutterLav","shutterSage"],l=["doorGreen","doorRed","wood","doorGreen"],h=["roofTerracotta","roofTerracottaDark","roofTerracotta","roofTerracotta"];i.materials.plaza=new ut({map:H_(),roughness:.9,metalness:0,envMapIntensity:.4}),i.materials.plaza.map.repeat.set(9,4.4);const u={x:481,z:-156.5},d=it(u.x,u.z),f=new Be(new Yt(96,44,1,1),i.materials.plaza);f.rotation.x=-Math.PI/2,f.position.set(u.x,d+.075,u.z),f.receiveShadow=!0,i.scene.add(f);let g=!1,b=!1;for(let v=0;v<46;v++){const x=((r+v*a)%s+s)%s,S=n.points[x],T=n.tx[x],R=n.tz[x],C=n.lx[x],y=n.lz[x],M=Math.atan2(T,R);if(S.x>562)continue;if(S.x<364)break;const E=S.x>431&&S.x<531;for(const N of[-1,1]){if(N===-1&&E||v%7===3&&N===1)continue;const k=10.2+t()*2.3,z=8.4+t()*1.4,W=t()>.72?3:2,q=W===3?8.6+t()*.5:6.2+t()*1,ee=3.9+t()*.7+z/2,te=S.x+C*ee*N,pe=S.z+y*ee*N,Le=M+(N===1?-Math.PI/2:Math.PI/2),Oe=o[Math.floor(t()*o.length)],Xe=c[Math.floor(t()*c.length)],je=h[Math.floor(t()*h.length)],$=l[Math.floor(t()*l.length)];let ie=null;!g&&S.x<442&&S.x>392?(ie={x:-k*.12,awningA:"fabricRed",awningB:"whiteFabric",w:3.6},g=!0):!b&&S.x>530&&S.x<560?(ie={x:k*.1,awningA:"fabricBlue",awningB:"whiteFabric",w:3.3},b=!0):t()<.18&&(ie={x:(t()-.5)*k*.25,awningA:t()>.5?"fabricYellow":"shutterSage",awningB:"whiteFabric",w:2.8}),ul(e,{x:te,z:pe,ry:Le,w:k,d:z,h:q,floors:W,baseY:it(te,pe),wall:Oe,roof:je,shutter:Xe,door:$,rng:t,litProb:.42,shop:ie}),i.colliders.push({x:te,z:pe,r:Math.max(k,z)*.47,kind:"house"})}}G_(i,e,510.5,-148.5,.1),V_(i,e,479,-157.5);const m=[[442,-176,0],[466,-168,0],[494,-169,0],[520,-176,0],[447,-142,Math.PI],[469,-137,Math.PI],[514,-133,Math.PI],[538,-181,Math.PI/2],[414,-186,-Math.PI/2],[567,-166,.4],[386,-196,.2],[491,-186,Math.PI]];for(const[v,_,x]of m)W_(e,v,_,x);for(let v=0;v<9;v++){const _=438+v*10.2;for(const x of[-177.5,-135.2]){if(x<-170&&_>452&&_<470)continue;const S=it(_,x);e.cyl("stoneDark",.2,.25,.85,8,_,S+.42,x),e.sphere("stoneDark",.24,8,6,_,S+.9,x)}}e.build(i.scene,i.materials,{cast:!0,receive:!0}),cc(i,439.5,-175.5,.06,["BOULANGERIE","ARTISAN · DEPUIS 1926"],{bg:"#173a6b",accent:"#ffd24a",postH:3.6}),cc(i,523.5,-175,-.06,["CAFÉ DE LA PLACE","CAFÉ · GLACES · APÉRO"],{bg:"#6a1c24",accent:"#ffe2a8",postH:3.6}),cc(i,577,-142,-.5,["LUMIÈRE-SUR-VALLÉE","Village fleuri · 1 240 hab."],{bg:"#f3efe2",fg:"#1b2a46",accent:"#1f4fd8",postH:2.9,width:3,height:1.3});const p=new $t;for(const[v,_]of[[-10,-7],[10,-7],[-10,9],[10,9]]){const x=479+v,S=-157.5+_,T=it(x,S);p.box("stone",2.4,.7,.9,x,T+.38,S),p.box("soil",2.15,.12,.68,x,T+.76,S);for(let R=0;R<7;R++)p.sphere(R%2?"flowerPurple":"flowerPink",.24,7,6,x-.85+R*.28,T+.95+R%3*.06,S+Math.sin(R*3)*.16)}p.build(i.scene,i.materials,{cast:!0,receive:!1}),i.villageInfo={plazaCenter:u,plazaY:d}}function j_(i,e,t,n,s=3.4){i.cyl("wood",.09,.12,1,6,e,n+.5,t),i.cone("hedge",.78,s,8,e,n+1+s/2,t),i.sphere("hedge",.5,8,6,e,n+1.05,t)}function Du(i,e,t,n){i.box("stone",13.4,.14,13.4,e,n+.12,t),i.box("hedge",13,.72,.52,e,n+.55,t-6.2),i.box("hedge",13,.72,.52,e,n+.55,t+6.2),i.box("hedge",.52,.72,12,e-6.2,n+.55,t),i.box("hedge",.52,.72,12,e+6.2,n+.55,t);for(const s of[1,-1])i.box("hedge",.44,.5,7.2,e,n+.42,t,0,0,s*.78),i.box("hedgeLight",.44,.5,7.2,e,n+.42,t,0,s*Math.PI/2,s*.78);for(const s of[-1,1])for(const r of[-1,1])i.box("flowerPurple",2.6,.28,2.6,e+s*3.2,n+.32,t+r*3.2,0,Math.PI/4,0),i.box("hedgeLight",.28,.5,5,e+s*3.45,n+.55,t,0,0,0);for(const s of[-1,1])for(const r of[-1,1])j_(i,e+s*5.3,t+r*5.3,n+.18,3.2);i.cyl("stone",.42,.3,.9,10,e,n+.7,t),i.sphere("flowerPink",.5,10,8,e,n+1.35,t)}function q_(i){const e=new $t,t=wn(909),{x:n,z:s}=Ge.chateau,r=-.12,a=it(n,s),o=i.materials,c=(p=.45)=>t()<p;e.push(n,a,s,r),e.box("stone",76,3.4,16.4,0,-1.2,0),e.box("stone",76,.5,16.4,0,.55,0),e.box("trim",76.4,.16,16.8,0,.82,0),e.box("stone",13.5,.28,1.9,0,.66,8.75),e.box("stone",15.5,.28,1.6,0,.42,9.8),e.box("stone",18,.28,1.5,0,.18,10.8),e.box("trim",18.3,.09,.22,0,.36,10.1);const l=13.2;e.box("chateauStone",30,12.4,12,0,.8+6.2,-2),e.box("trim",30.3,.34,12.3,0,.8+.17,-2),e.box("trim",30.25,.32,12.25,0,l-.18,-2),gi(e,"roofSlate","chateauStone",30,12,0,l,-2,4.8,.55);const h=10.8;for(const p of[-1,1])e.box("chateauStone",11,10,10,p*20.5,.8+5,-1.5),e.box("trim",11.2,.3,10.2,p*20.5,h-.15,-1.5),gi(e,"roofSlateDark","chateauStone",11,10,p*20.5,h,-1.5,3.4,.5);const u=14;for(const p of[-1,1])e.box("chateauStone",10,13.2,12,p*30.8,.8+6.6,-1.2),e.box("trim",10.25,.34,12.25,p*30.8,u-.17,-1.2),gi(e,"roofSlate","chateauStone",10,12,p*30.8,u,-1.2,4.4,.6);for(const p of[-1,1]){const v=p*37.2,_=1.6;e.cyl("chateauStone",3.2,3.55,15.2,18,v,.8+7.6,_),e.cyl("trim",3.55,3.55,.42,18,v,.92,_),e.cyl("trim",3.5,3.35,.4,18,v,15.95,_),e.cyl("roofSlateDark",3.95,3.55,.5,18,v,16.4,_),e.add("roofSlate",new jn(4.15,7.2,18),v,16.65+3.6,_),e.sphere("gold",.3,12,10,v,23.95,_),e.cyl("gold",.05,.07,1,6,v,24.5,_);for(const[x,S]of[[5.4,!0],[9.4,!1],[13.2,!0]])Ui(e,v-p*.35,x,_+3.3,1,{w:.85,h:1.6,shutters:!1,lit:S})}for(const p of[-8.3,-2.8,2.8,8.3])e.box("trim",1.05,.34,1.05,p,.97,5.3),e.cyl("chateauStone",.34,.4,9.9,14,p,.8+.34+4.95,5.3),e.box("trim",.98,.3,.98,p,11.2,5.3),e.box("trim",1.14,.18,1.14,p,11.43,5.3);e.box("chateauStone",21.4,.72,2.2,0,11.86,4.65),e.box("trim",21.8,.2,2.6,0,12.32,4.65),e.box("trim",21.7,.16,.3,0,13.22,5.8);for(let p=0;p<=20;p++)e.box("trim",.14,.72,.14,-10.2+p*1.02,12.82,5.8);for(const p of[-10.3,10.3])e.box("trim",.5,.95,.5,p,12.86,5.8);e.add("chateauStone",k_(19.2,3.3,.85),0,13.3,4.15);for(const p of[-1,1])e.box("trim",10.6,.24,1.05,p*4.72,14.88,4.15,0,0,-p*Math.atan2(3.3,9.6));e.box("trim",19.8,.3,1.05,0,13.34,4.15),e.cyl("gold",.78,.78,.2,24,0,14.62,4.66,Math.PI/2,0,0),e.add("gold",new pi(.92,.1,8,28),0,14.62,4.72),e.sphere("gold",.34,12,10,0,14.62,4.8);const d=4.02;for(const p of[-12.2,12.2,-4.1,4.1])for(const[v,_,x]of[[3.6,2.5,.55],[8,2.5,.5],[11.1,1.35,.35]])Ui(e,p,v,d,1,{w:p===4.1||p===-4.1?1.15:1.28,h:_,lit:c(x),shutter:"shutterBlue"});e.box("trim",3.5,4.5,.26,0,.8+2.3,d+.02),e.cyl("trim",1.75,1.75,.26,24,0,.8+4.55,d+.03,Math.PI/2,0,0),e.box("woodDark",2.7,4.1,.2,0,.8+2.1,d+.15),e.cyl("woodDark",1.35,1.35,.2,24,0,.8+4.15,d+.16,Math.PI/2,0,0),e.box("glassLit",1.2,1,.1,0,.8+5,d+.29),e.box("gold",.1,.55,.1,-.35,.8+2.15,d+.3),e.box("gold",.1,.55,.1,.35,.8+2.15,d+.3),e.box("trim",4.6,.3,.8,0,.8+6.38,d+.35);for(const p of[-1,1]){for(const v of[18.2,23])for(const[_,x]of[[3.8,.5],[8.1,.45]])Ui(e,p*v,_,3.52,1,{w:1.1,h:2.25,lit:c(x),shutter:"shutterBlue"});for(const v of[28.2,33.2])for(const[_,x]of[[3.8,.5],[7.8,.45],[11.3,.35]])Ui(e,p*v,_,4.82,1,{w:1.1,h:2.2,lit:c(x),shutter:"shutterBlue"})}for(const p of[-1,1])for(const v of[19.5,23])Ui(e,p*v,4,-6.52,-1,{w:1,h:1.8,lit:c(.35),shutter:"shutterBlue",shutters:!1});for(const p of[-9.5,-3.2,3.2,9.5])e.box("chateauStone",2.2,2.1,2.4,p,l+2.1,1.55),gi(e,"roofSlateDark","chateauStone",2.4,2.4,p,l+3.15,1.55,1.2,.3),Ui(e,p,l+2.2,2.77,1,{w:.78,h:1.15,lit:c(.5),shutters:!1});for(const[p,v]of[[-11.5,-3.6],[11.5,-3.6],[0,-5.5]])e.box("chateauStone",1.15,3.1,1.15,p,l+5.2,v),e.box("trim",1.4,.24,1.4,p,l+6.82,v);for(const p of[-12.5,0,12.5]){const v=p===0?l+4.8:l+3.6;e.cyl("trim",.06,.08,4,6,p,v+2,-2),e.sphere("gold",.16,8,6,p,v+4.05,-2);const _=v+3.4;e.box("fabricBlue",.5,.8,.05,p+.32,_,-2),e.box("whiteFabric",.5,.8,.05,p+.82,_,-2),e.box("fabricRed",.5,.8,.05,p+1.32,_,-2)}Du(e,-27,24.5,.08),Du(e,27,24.5,.08);for(const p of[-1,1])e.box("stone",1.5,1.2,1.5,p*10.3,.62,11),e.box("trim",1.7,.16,1.7,p*10.3,1.26,11),e.cyl("stone",.55,.32,.9,12,p*10.3,1.8,11),e.sphere("flowerPink",.62,10,8,p*10.3,2.55,11),e.sphere("hedgeLight",.48,8,6,p*10.3+.35,2.35,11.25);for(const p of[-1,1]){e.box("stone",1.6,4.4,1.6,p*7.4,2.1,40),e.box("trim",1.9,.3,1.9,p*7.4,4.4,40),e.sphere("stone",.55,12,10,p*7.4,4.95,40),e.box("iron",.14,3,5.4,p*10.3,1.65,38.4,0,p*.7,0);for(let v=0;v<5;v++)e.box("iron",.08,3.2,.08,p*(8.3+v*.78),1.95,37+v*.86,0,p*.7,0)}e.pop(),e.build(i.scene,o,{cast:!0,receive:!0});const f=Math.cos(r),g=Math.sin(r),b=(p,v)=>({x:n+p*f+v*g,z:s-p*g+v*f});{const p=new Yt(35,34,14,12);p.rotateX(-Math.PI/2);const v=p.attributes.position,_=p.attributes.uv;for(let S=0;S<v.count;S++){const T=v.getX(S),C=v.getZ(S)+24.5,y=b(T,C);v.setXYZ(S,T,it(y.x,y.z)+.085-a,C),_.setXY(S,T/9,C/9)}p.computeVertexNormals();const x=new Be(p,o.gravel);x.position.set(n,a,s),x.rotation.y=r,x.receiveShadow=!0,i.scene.add(x)}const m=(p,v,_,x="chateau")=>{const S=b(p,v);i.colliders.push({x:S.x,z:S.z,r:_,kind:x})};m(0,-2,12.5),m(-19,-1.5,6.2),m(19,-1.5,6.2),m(-30.8,-1.2,6.4),m(30.8,-1.2,6.4),m(-37.2,1.6,4.1),m(37.2,1.6,4.1),m(-7.4,40,1.2),m(7.4,40,1.2),i.chateauInfo={x:n,z:s,ry:r,baseY:a}}function Y_(i){const n=it(-248,146),s=new $t,r=i.materials;s.push(-248,n,146,.45),s.cyl("stone",2.5,3.3,2.4,18,0,.2,0),s.cyl("chateauStone",1.95,2.8,10.4,18,0,5.6,0),s.cyl("stoneDark",1.98,2.05,.35,18,0,4.7,0),s.cyl("stone",3.5,3.5,.16,20,0,4.9,0);for(let c=0;c<16;c++){const l=c/16*Math.PI*2;s.box("woodDark",.1,.9,.1,Math.cos(l)*3.35,5.35,Math.sin(l)*3.35)}s.add("wood",new pi(3.35,.07,6,36),0,5.8,0,Math.PI/2,0,0),s.box("woodDark",1.35,2.4,.28,0,1.9,2.72),s.box("stone",1.7,.25,.5,0,.75,2.95);for(const[c,l,h]of[[0,7.3,2.32],[0,10.5,1.96]])s.box("glass",.7,1.05,.22,c,l,h),s.box("woodDark",.95,.14,.28,c,l+.6,h),s.box("woodDark",.95,.14,.28,c,l-.6,h);s.cyl("stoneDark",2.35,2.25,.4,18,0,10.9,0),s.add("roofTerracottaDark",new jn(2.5,3.1,18),0,12.15,0),s.sphere("gold",.22,10,8,0,13.82,0),s.pop(),s.build(i.scene,r,{cast:!0,receive:!0});const a=new tn,o=new $t;o.cyl("woodDark",.42,.5,1.4,10,0,0,-.4,Math.PI/2,0,0);for(let c=0;c<4;c++){const l=new $t;l.cyl("woodDark",.14,.18,8.8,8,0,4.1,0),l.box("wood",1.55,5.3,.09,.95,4.75,.12);for(let h=0;h<6;h++)l.box("woodDark",1.7,.07,.12,.95,2.4+h*.95,.19);l.box("woodDark",.09,5.3,.12,.2,4.75,.19),l.box("woodDark",.09,5.3,.12,1.7,4.75,.19),l.pushes=null;for(const[h,u]of l.buckets)for(const d of u){d.rotateZ(c*Math.PI/2);let f=o.buckets.get(h);f||(f=[],o.buckets.set(h,f)),f.push(d)}l.buckets.clear()}o.build(a,i.materials,{cast:!0,receive:!1}),a.position.set(-248+Math.sin(.45)*2.6,n+11.5,146+Math.cos(.45)*2.6),a.rotation.y=.45,i.scene.add(a),i.animated.push(c=>{a.rotation.z-=c*.55}),i.colliders.push({x:-248,z:146,r:3.7,kind:"windmill"})}function K_(i){const e=new $t,t=wn(5151),n={x:426,z:24,ry:.35};ul(e,{...n,w:17,d:10,h:8.2,floors:2,baseY:it(n.x,n.z),wall:"wallBeige",roof:"roofTerracottaDark",shutter:"shutterSage",door:"doorGreen",rng:t,litProb:.5}),i.colliders.push({x:n.x,z:n.z,r:9.5,kind:"farmhouse"});const s={x:440,z:44,ry:.35},r=it(s.x,s.z);e.push(s.x,r,s.z,s.ry),e.box("stone",8.3,3,15.3,0,-1.2,0),e.box("stone",8,6,15,0,3,0),gi(e,"roofTerracotta","stone",8,15,0,6,0,3.4,.6),e.box("woodDark",3,3.8,.2,0,1.9,7.56),e.box("wood",3.4,.22,.26,0,3.86,7.62),e.box("wood",.22,3.8,.26,0,1.9,7.62),e.pop(),i.colliders.push({x:s.x,z:s.z,r:8.3,kind:"barn"});const a={x:44,z:238,ry:-.4};ul(e,{...a,w:15,d:9.2,h:7.6,floors:2,baseY:it(a.x,a.z),wall:"wallOchre",roof:"roofTerracotta",shutter:"shutterBlue",door:"doorRed",rng:t,litProb:.45}),i.colliders.push({x:a.x,z:a.z,r:8.5,kind:"farmhouse"});const o={x:61,z:228,ry:-.4},c=it(o.x,o.z);e.push(o.x,c,o.z,o.ry),e.box("stone",6.4,2.4,9.4,0,-1,0),e.box("wallBeige",6,4.4,9,0,2.2,0),gi(e,"roofTerracottaDark","wallBeige",6,9,0,4.4,0,2.5,.5),e.box("woodDark",2.4,2.8,.18,0,1.4,4.56),e.pop(),i.colliders.push({x:o.x,z:o.z,r:5.5,kind:"shed"});const l={x:-396,z:66,ry:.35},h=it(l.x,l.z);e.push(l.x,h,l.z,l.ry),e.box("stone",5.4,2.2,4.4,0,-1,0),e.box("stone",5,3.4,4,0,1.7,0),gi(e,"roofTerracottaDark","stone",5,4,0,3.4,0,1.8,.4),e.box("woodDark",1.2,2,.16,.6,1,2.06),e.box("glass",.7,.8,.14,-1.2,2.1,2.06),e.pop(),i.colliders.push({x:l.x,z:l.z,r:3.4,kind:"cabanon"}),e.build(i.scene,i.materials,{cast:!0,receive:!0});const u=new Et(.78,.78,1.3,14);u.rotateZ(Math.PI/2);const d=new ut({color:14267228,roughness:.95,metalness:0}),f=[],g=[[52,258],[58,263],[34,254],[408,40],[415,48],[432,60],[100,231],[106,227],[-390,52],[-200,290],[180,350],[190,356],[300,400],[-50,300]];for(const[_,x]of g)f.push([_,x,t()*3]),f.push([_+1.2+t(),x+.9+t(),t()*3]);const b=new Fl(u,d,f.length),m=new nt,p=new Nn,v=new pn;f.forEach(([_,x,S],T)=>{v.set(0,S,0),p.setFromEuler(v),m.compose(new D(_,it(_,x)+.76,x),p,new D(1,1,1)),b.setMatrixAt(T,m)}),b.castShadow=!0,b.receiveShadow=!0,i.scene.add(b)}function Ua(i,{x:e,z:t,alt:n,scale:s=1,seed:r=0,phase:a=0}){const o=new tn,c=I_(r),l=new ut({map:c,roughness:.65,metalness:0,envMapIntensity:.6}),h=new Be(new js(8.5,28,22),l);h.scale.set(1,1.22,1),h.position.y=2,h.castShadow=!1,o.add(h);const u=new Be(new Et(2.3,1.5,2.6,16,1,!0),new ut({color:2828851,roughness:.8,side:Zt}));u.position.y=-8.9,o.add(u);const d=new Be(new Et(.45,.3,.7,10),new cn({color:new xe(4,1.8,.5)}));d.position.y=-10.3,o.add(d);const f=new Be(new Ai(2,1.5,2),new ut({color:7227946,roughness:.9}));f.position.y=-12.2,f.castShadow=!1,o.add(f);const g=new Ot,b=[];for(const[p,v]of[[-.85,-.85],[.85,-.85],[.85,.85],[-.85,.85]])b.push(p,-11.5,v,p*2,-8.1,v*2);g.setAttribute("position",new wt(b,3)),o.add(new zl(g,new lo({color:2760728})));const m=it(e,t)+n;o.position.set(e,m,t),o.scale.setScalar(s),o.rotation.y=a,i.scene.add(o),i.animated.push((p,v,_)=>{o.position.y=m+Math.sin(v*.32+a)*1.7,o.position.x=e+Math.sin(v*.055+a)*9,o.position.z=t+Math.cos(v*.047+a*1.3)*7,o.rotation.y=a+Math.sin(v*.08+a)*.25})}function Ki(i,e,t,n,s,r={}){const a=i.routes[e],c=i.nearestOnRoute(e,t[0],t[1]).idx,l=a.points[c],h=a.width/2+2.6,u=l.x+a.lx[c]*h*n,d=l.z+a.lz[c]*h*n,f=it(u,d),g=Math.atan2(a.tx[c],a.tz[c]),b=Iu(s,{bg:r.bg||"#1d4b8f",fg:r.fg||"#f7f3e8",border:r.border||"#f7f3e8",width:768,height:320,font:r.font||72,arrow:r.arrow??!1}),m=new ut({map:b,roughness:.55,metalness:.1,side:Zt}),p=r.w||2.7,v=r.h||1.12,_=new Be(new Yt(p,v),m),x=g+Math.PI;_.position.set(u,f+2.7,d),_.rotation.y=x,_.castShadow=!0,i.scene.add(_);const S=new Be(new Et(.055,.07,2.8,8),i.materials.iron);if(S.position.set(u,f+1.4,d),S.castShadow=!0,i.scene.add(S),r.second){const T=Iu(r.second,{bg:r.bg||"#1d4b8f",fg:r.fg||"#f7f3e8",border:r.border||"#f7f3e8",width:768,height:320,font:62,arrow:!0}),R=new Be(new Yt(p,v),new ut({map:T,roughness:.55,side:Zt}));R.position.set(u,f+2.7+v+.12,d),R.rotation.y=x,R.castShadow=!0,i.scene.add(R)}}function J_(i){Y_(i),K_(i),Ua(i,{x:-135,z:-25,alt:74,scale:.85,seed:0,phase:.2}),Ua(i,{x:-310,z:105,alt:112,scale:1.05,seed:1,phase:1.4}),Ua(i,{x:225,z:165,alt:88,scale:.95,seed:2,phase:2.2}),Ua(i,{x:-40,z:-360,alt:165,scale:1.1,seed:0,phase:3.1}),Ki(i,"grand",[112,150],1,["LUMIÈRE-SUR-VALLÉE","CHÂTEAU D’AURORE · 2,4 km"],{second:["A7 · NICE","SORTIE 24"],arrow:!0}),Ki(i,"circuit",[112,108],-1,["FESTIVAL DE LA LUMIÈRE","PLATEAU DE LAVANDE"],{bg:"#7c4a2b",arrow:!0,font:60}),Ki(i,"hill",[63,-164],1,["MONT VENTOUX","BELVÉDÈRE · 2,5 km"],{bg:"#7c4a2b",arrow:!0,font:70}),Ki(i,"grand",[250,205],-1,["CLOS DES LUMIÈRES","DÉGUSTATION · VISITES"],{bg:"#5b2b3a",font:64}),Ki(i,"grand",[-388,-236],1,["CHÂTEAU D’AURORE","MONUMENT HISTORIQUE"],{bg:"#6b4a25",arrow:!0,font:64}),Ki(i,"circuit",[-178,-45],-1,["LAC DES REFLETS","BASE NAUTIQUE · 900 m"],{bg:"#1f5d5a",arrow:!0,font:64}),Ki(i,"grand",[470,-183],-1,["LUMIÈRE-SUR-VALLÉE","CENTRE HISTORIQUE"],{bg:"#7c4a2b",font:64})}function $_(){return Bt(32,256,(i,e,t)=>{const n=i.createLinearGradient(0,t,0,0);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.22,"rgba(255,255,255,0.5)"),n.addColorStop(.65,"rgba(255,255,255,0.14)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t);for(let s=0;s<10;s++)i.fillStyle="rgba(0,0,0,0.08)",i.fillRect(s*4+1,0,1,t)},{srgb:!1})}function Z_(i){return Bt(1024,256,(e,t,n)=>{e.beginPath(),e.moveTo(44,18),e.lineTo(t-36-8,18),e.quadraticCurveTo(t-8,18,t-8,54),e.lineTo(t-8,n-18-36),e.quadraticCurveTo(t-8,n-18,t-36-8,n-18),e.lineTo(44,n-18),e.quadraticCurveTo(8,n-18,8,n-18-36),e.lineTo(8,54),e.quadraticCurveTo(8,18,44,18),e.closePath();const r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,"rgba(8,14,28,0.94)"),r.addColorStop(1,"rgba(14,22,40,0.88)"),e.fillStyle=r,e.fill(),e.strokeStyle="rgba(255,255,255,0.16)",e.lineWidth=3,e.stroke(),e.fillStyle=i.accent,e.fillRect(30,36,16,n-72),e.textBaseline="middle",e.textAlign="left",e.font=`800 34px ${as}`,e.fillStyle=i.accent;try{e.letterSpacing="5px"}catch{}e.fillText(i.tag,72,78),e.font=`400 100px ${qr}`,e.fillStyle="#ffffff";try{e.letterSpacing="2px"}catch{}e.fillText(i.name.toUpperCase(),68,152),e.font=`700 30px ${as}`,e.fillStyle="rgba(255,255,255,0.62)";try{e.letterSpacing="2px"}catch{}e.fillText("DRIVE IN  ·  PRESS  E",72,214),e.fillStyle=i.accent,e.beginPath(),e.roundRect(t-170,48,110,110,22),e.fill(),e.fillStyle="#0a1020",e.font=`800 78px ${as}`,e.textAlign="center",e.fillText("E",t-115,106)})}function Q_(){return Bt(256,256,(i,e,t)=>{const n=i.createRadialGradient(e/2,t/2,20,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.62,"rgba(255,255,255,0)"),n.addColorStop(.78,"rgba(255,255,255,0.75)"),n.addColorStop(.86,"rgba(255,255,255,0.2)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},{srgb:!1})}function e1(i){i.eventMarkers={};const e=$_(),t=Q_();for(const n of Sn){const s=i.nearestOnRoute(n.route,n.startAnchor[0],n.startAnchor[1]),r=i.routes[n.route],a=r.points[s.idx],o=Math.atan2(r.tx[s.idx],r.tz[s.idx]),c=it(a.x,a.z);i.eventStartInfo=i.eventStartInfo||{},i.eventStartInfo[n.id]={x:a.x,z:a.z,y:c,heading:o,idx:s.idx,cum:s.cum};const l=new tn;l.position.set(a.x,c+.08,a.z);const h=new xe(n.accent),u=new cn({map:e,color:h.clone().multiplyScalar(2.2),transparent:!0,opacity:.62,blending:rs,depthWrite:!1,side:Zt,fog:!1}),d=new Be(new Et(1.5,2.1,26,20,1,!0),u);d.position.y=13,d.renderOrder=5,l.add(d);const f=new Be(new Yt(11,11),new cn({map:t,color:h.clone().multiplyScalar(2),transparent:!0,opacity:.95,blending:rs,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-6}));f.rotation.x=-Math.PI/2,f.position.y=.05,f.renderOrder=4,l.add(f);const g=new Be(new pi(3.35,.075,8,56),new cn({color:h.clone().multiplyScalar(2.8),transparent:!0,opacity:.85,blending:rs,depthWrite:!1,fog:!1}));g.rotation.x=Math.PI/2,g.position.y=.06,l.add(g);const b=Z_(n),m=new co({map:b,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1}),p=new Nl(m);p.scale.set(12.2,3.05,1),p.position.y=7.6,p.renderOrder=8,l.add(p),i.scene.add(l),i.eventMarkers[n.id]={group:l,beam:d,ring:g,halo:f,label:p,color:h,baseY:c+.08}}}function t1(i){O_(i),X_(i),q_(i),J_(i),e1(i)}const n1=i=>i.index?i.toNonIndexed():i;function On(i){let e=n1(i);for(const t of Object.keys(e.attributes))["position","normal","uv"].includes(t)||e.deleteAttribute(t);return e.attributes.uv||e.setAttribute("uv",new Dt(new Float32Array(e.attributes.position.count*2),2)),e}function xr(i,e,t,n,s=null){const r=new Fl(i,e,t.length),a=new nt,o=new Nn,c=new pn,l=new D,h=new D;return t.forEach((u,d)=>{n(u,l,h,c,a,o),r.setMatrixAt(d,a),s&&r.setColorAt(d,s(u,d))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=!0,r.receiveShadow=!0,r}function i1(i){const e=wn(987654),t=Object.values(i.routes),n=[[426,24,26],[440,44,20],[44,238,24],[61,228,16],[-248,146,13],[-396,66,11],[-312,-352,72],[481,-156,0]],s=(y,M,E,N={})=>{if(Math.hypot(y,M)>1120||i.roadInfo(y,M).dist<5.75+E)return!1;for(const k of Qn){const{u:z,v:W}=go(k,y,M);if(Math.abs(z)<k.w/2+4&&Math.abs(W)<k.d/2+4)return!1}if(Math.hypot(y-Ge.lake.x,M-Ge.lake.z)<Ge.lake.radius+6||Math.hypot(y-Ge.village.x,M-Ge.village.z)<118||Math.hypot(y- -15,M-28)<168)return!1;for(const[k,z,W]of n)if(W>0&&Math.hypot(y-k,M-z)<W)return!1;return!0},r=(y,M)=>{const E=t[Math.floor(e()*t.length)],N=Math.floor(e()*E.count),U=e()>.5?1:-1,k=E.width/2+y+e()*(M-y);return{x:E.points[N].x+E.lx[N]*k*U,z:E.points[N].z+E.lz[N]*k*U}},a=[],o=[],c=[],l=["#2f4a2a","#37552f","#2a4230","#3f5c33","#314d2c","#44603a"],h=["#4d6b35","#5b7a3b","#6b8742","#496334","#7a8c45","#58723a","#91933f"],u=["#b8862e","#c99536","#d1a03e","#a87a2b"],d=["#566b39","#6d7c43","#7f8548","#4a5e34","#9a8f50","#6f7f52"];let f=0;for(;o.length<235&&f++<12e3;){const y=e()<.48?r(5.5,24):{x:(e()*2-1)*1040,z:(e()*2-1)*1040};if(!s(y.x,y.z,4.2)||o.some(E=>Math.hypot(E.x-y.x,E.z-y.z)<5.5))continue;const M=e()<.14;o.push({x:y.x,z:y.z,s:.82+e()*.62,yScale:.86+e()*.38,rot:e()*6.28,palette:M?u:h})}for(const[y,M]of[[441,-150],[518,-169],[498,-136],[459,-135],[568,-150],[391,-181]])o.push({x:y,z:M,s:.95+e()*.18,yScale:.95,rot:e()*6.28,palette:h});for(let y=0;y<12;y++){const M=2.1+y*.37,E=Ge.lake.radius+11+e()*9,N=Ge.lake.x+Math.cos(M)*E,U=Ge.lake.z+Math.sin(M)*E;s(N,U,3.5)&&o.push({x:N,z:U,s:.9+e()*.25,yScale:1.25+e()*.25,rot:e()*6.28,palette:e()>.5?u:h})}for(f=0;a.length<180&&f++<12e3;){let y;const M=e();if(M<.3)y=r(4.5,11);else if(M<.52){const E=Qn[0],N=e()>.5?1:-1,U=(e()*2-1)*(E.w/2+14),k=N*(E.d/2+5+e()*16),z=Math.cos(E.rot),W=Math.sin(E.rot);y={x:E.x+U*z-k*W,z:E.z+U*W+k*z}}else y={x:(e()*2-1)*1040,z:(e()*2-1)*1040};s(y.x,y.z,3.2)&&(a.some(E=>Math.hypot(E.x-y.x,E.z-y.z)<3.2)||a.push({x:y.x,z:y.z,s:.72+e()*.55,yScale:.9+e()*.45,rot:e()*6.28}))}{const y=Qn[0],M=Math.cos(y.rot),E=Math.sin(y.rot);for(let N=0;N<13;N++){const U=-y.w/2-4+N*(y.w+8)/12,k=-y.d/2-5.5+(e()-.5)*2.2;a.push({x:y.x+U*M-k*E,z:y.z+U*E+k*M,s:.82+e()*.3,yScale:1+e()*.3,rot:e()*6.28})}for(const[N,U]of[[y.w/2+5,y.d/2+4],[y.w/2+5,y.d/2+12],[-y.w/2-5,-y.d/2-5]])a.push({x:y.x+N*M-U*E,z:y.z+N*E+U*M,s:.86,yScale:1.1,rot:1})}{const y=i.routes.drive;for(let M=2;M<y.count-1;M+=3){const E=y.points[M];for(const N of[-1,1]){const U=7+M%2*.5,k=E.x+y.lx[M]*U*N,z=E.z+y.lz[M]*U*N;a.push({x:k,z,s:.62+e()*.12,yScale:.8+e()*.12,rot:e()*6.28})}}}{const{x:y,z:M,ry:E}=i.chateauInfo||{x:-312,z:-352,ry:-.12},N=Math.cos(E),U=Math.sin(E);for(const k of[-19.6,19.6])for(const z of[13,21.5,30,38])a.push({x:y+k*N+z*U,z:M-k*U+z*N,s:.66+e()*.1,yScale:.95+e()*.15,rot:e()*6.28})}for(f=0;c.length<420&&f++<9e3;){const y=e()<.45?r(3,18):{x:(e()*2-1)*1120,z:(e()*2-1)*1120};s(y.x,y.z,1.5)&&c.push({x:y.x,z:y.z,s:.6+e()*1.25,rot:e()*6.28})}const g=to([On(new jn(1,4.6,7).translate(0,3.5,0)),On(new jn(.78,3.4,7).translate(0,5.8,0)),On(new jn(.5,2.5,7).translate(0,7.6,0)),On(new Et(.55,.95,1.2,7).translate(0,1.4,0))]),b=On(new Et(.16,.24,1.8,6).translate(0,.9,0)),m=to([On(new ns(2.35,1).scale(1.15,.9,1.15).translate(0,5.25,0)),On(new ns(1.75,1).scale(1.05,.92,1).translate(1.55,4.55,.45)),On(new ns(1.65,1).scale(1.05,.88,1.1).translate(-1.45,4.65,-.55)),On(new ns(1.5,1).translate(.15,6.65,-.3))]),p=On(new Et(.25,.42,3.6,8).translate(0,1.8,0)),v=On(new ns(.95,1).scale(1.15,.72,1.1).translate(0,.55,0)),_=new ut({color:16777215,roughness:.94,metalness:0,envMapIntensity:.3}),x=new ut({color:5192489,roughness:.95}),S=new ut({color:16777215,roughness:1}),T=y=>it(y.x,y.z),R=(y,M,E,N,U,k,z=0)=>{N.set(0,y.rot,0),k.setFromEuler(N),M.set(y.x,T(y)+z,y.z),E.set(y.s,y.s*(y.yScale||1),y.s),U.compose(M,k,E)};i.scene.add(xr(g,_,a,R,y=>new xe(l[Math.floor(e()*l.length)]))),i.scene.add(xr(b,x,a,(y,M,E,N,U,k)=>R(y,M,E,N,U,k,-.05),null)),i.scene.add(xr(m,_,o,R,y=>new xe(y.palette[Math.floor(e()*y.palette.length)]))),i.scene.add(xr(p,x,o,(y,M,E,N,U,k)=>R(y,M,E,N,U,k,-.05),null));const C=xr(v,S,c,R,y=>new xe(d[Math.floor(e()*d.length)]));C.castShadow=!1,i.scene.add(C),i.treeCount=a.length+o.length}const s1=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,r1=`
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
}`;function Nu(i){return new en({uniforms:i,vertexShader:s1,fragmentShader:r1,side:ln,depthWrite:!1,fog:!1})}class a1{constructor(e,t){this.scene=e,this.renderer=t,this.animated=[],this.colliders=[],this.routes={},this.sampleGrid=new Map,this.sunDir=new D(-.84,.205,.31).normalize(),this.rng=wn(20260714),this.textures=this.makeTextures(),this.materials=this.makeMaterials(),this.buildSkyAndLights(),this.buildTerrain(),this.buildRoads(),this.buildFields(),this.buildLake(),U_(this),t1(this),i1(this),this.buildEnvironment()}makeTextures(){const e={};return e.asphalt=S_(),e.gravel=w_(),e.terrain=T_(),e.terrain.repeat.set(96,96),e.lavender=E_(),e.vineyard=A_(),e.sunflower=R_(),e.flare=L_(),e.smoke=P_(),e.cloud=C_(),e}makeMaterials(){const e=s=>new ut(s),t=s=>new qt(s),n={};return n.asphalt=e({map:this.textures.asphalt,roughness:.82,metalness:.02,envMapIntensity:.55}),n.gravel=e({map:this.textures.gravel,roughness:.95,metalness:0,envMapIntensity:.35}),n.shoulder=e({color:9403745,roughness:1,metalness:0}),n.terrain=e({map:this.textures.terrain,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.45}),n.lavender=e({map:this.textures.lavender,roughness:.96,metalness:0,envMapIntensity:.25}),n.vineyard=e({map:this.textures.vineyard,roughness:.96,metalness:0,envMapIntensity:.25}),n.sunflower=e({map:this.textures.sunflower,roughness:.95,metalness:0,envMapIntensity:.25}),n.wallCream=e({color:15786692,roughness:.92}),n.wallOchre=e({color:15122823,roughness:.92}),n.wallRose=e({color:15319980,roughness:.92}),n.wallWhite=e({color:15985369,roughness:.9}),n.wallBeige=e({color:14600612,roughness:.92}),n.chateauStone=e({color:15655624,roughness:.82,envMapIntensity:.5}),n.stone=e({color:11838860,roughness:.95}),n.stoneDark=e({color:8484202,roughness:.95}),n.roofTerracotta=e({color:12739389,roughness:.82,envMapIntensity:.35}),n.roofTerracottaDark=e({color:10899248,roughness:.85}),n.roofSlate=e({color:4346731,roughness:.62,metalness:.12,envMapIntensity:.8}),n.roofSlateDark=e({color:3095634,roughness:.6,metalness:.15,envMapIntensity:.8}),n.trim=e({color:16183263,roughness:.8}),n.wood=e({color:6044710,roughness:.85}),n.woodDark=e({color:3877405,roughness:.85}),n.doorGreen=e({color:3364938,roughness:.75}),n.doorRed=e({color:8007466,roughness:.75}),n.shutterBlue=e({color:4157344,roughness:.8}),n.shutterSage=e({color:7770492,roughness:.82}),n.shutterRed=e({color:10242621,roughness:.82}),n.shutterLav=e({color:8219299,roughness:.82}),n.iron=e({color:2106411,roughness:.42,metalness:.8,envMapIntensity:1}),n.gold=e({color:14856266,roughness:.25,metalness:.95,envMapIntensity:1.4}),n.glass=e({color:1450543,roughness:.12,metalness:.55,envMapIntensity:1.3}),n.glassLit=e({color:4927768,emissive:16757850,emissiveIntensity:2.8,roughness:.3}),n.lampGlow=e({color:16769184,emissive:16761962,emissiveIntensity:5,roughness:.4}),n.hedge=e({color:3099178,roughness:1}),n.hedgeLight=e({color:4744762,roughness:1}),n.whiteFabric=e({color:16117988,roughness:.8}),n.fabricBlue=e({color:2052056,roughness:.75}),n.fabricRed=e({color:14826556,roughness:.75}),n.fabricYellow=e({color:16764735,roughness:.7}),n.fabricNavy=e({color:1055283,roughness:.8}),n.water=t({color:1726064,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.9,envMapIntensity:1.5,side:Zt}),n.water.normalMap=this.makeWaterNormal(),n.water.normalScale.set(.35,.35),n.water.normalMap.repeat.set(9,9),n.soil=e({color:7166529,roughness:1}),n.flowerPurple=e({color:8017352,roughness:.9,emissive:3808368,emissiveIntensity:.25}),n.flowerPink=e({color:14708891,roughness:.9}),n.slateBlue=e({color:5598088,roughness:.7}),n}makeWaterNormal(){return Bt(256,256,(e,t,n)=>{const s=wn(77);e.fillStyle="#8080ff",e.fillRect(0,0,t,n);for(let r=0;r<900;r++){const a=s()*t,o=s()*n,c=4+s()*16,l=e.createRadialGradient(a-c*.3,o-c*.3,0,a,o,c);l.addColorStop(0,"rgba(210,210,255,0.35)"),l.addColorStop(1,"rgba(128,128,255,0)"),e.fillStyle=l,e.fillRect(a-c,o-c,c*2,c*2)}},{repeat:!0,srgb:!1})}buildSkyAndLights(){const e={sunDir:{value:this.sunDir.clone()},sunColor:{value:new xe(38,26,13)},zenith:{value:new xe(.025,.105,.36)},horizon:{value:new xe(1.12,.58,.31)},groundCol:{value:new xe(.2,.16,.13)},cloudDark:{value:new xe(.46,.46,.62)},cloudLit:{value:new xe(1.34,.94,.7)},cloudCover:{value:0},cloudOpacity:{value:.86},flash:{value:0},cloudShift:{value:0}};this.skyUniforms=e,this.skyMat=Nu(e),this.skyMesh=new Be(new js(4200,40,24),this.skyMat),this.skyMesh.frustumCulled=!1,this.skyMesh.renderOrder=-10,this.scene.add(this.skyMesh),this.scene.fog=new Dl(13081469,46e-5);const t=new cm(10470655,7231035,.9);this.scene.add(t),this.hemi=t;const n=new cl(16765088,3.7);n.castShadow=!0;const s=this.renderer.getContext(),r=s.getExtension("WEBGL_debug_renderer_info"),a=(r?s.getParameter(r.UNMASKED_RENDERER_WEBGL):s.getParameter(s.RENDERER))||"",o=/SwiftShader|llvmpipe|Software/i.test(a);this.isSoftware=o,this.rendererName=a,n.shadow.mapSize.set(o?1024:2048,o?1024:2048),n.shadow.camera.left=-62,n.shadow.camera.right=62,n.shadow.camera.top=62,n.shadow.camera.bottom=-62,n.shadow.camera.near=20,n.shadow.camera.far=520,n.shadow.bias=-35e-5,n.shadow.normalBias=.035,this.scene.add(n),this.scene.add(n.target),this.sun=n;const c=new cl(8365823,.55);c.position.set(120,80,-160),this.scene.add(c),this.rim=c;const l=new co({map:this.textures.flare,color:new xe(2,1.3,.7),transparent:!0,blending:rs,depthWrite:!1,depthTest:!0,opacity:.9,fog:!1});this.flare=new Nl(l),this.flare.scale.set(420,420,1),this.scene.add(this.flare)}buildEnvironment(){const e=new ll(this.renderer),t=new Lf,n=Nu({sunDir:{value:this.sunDir.clone()},sunColor:{value:new xe(60,42,22)},zenith:{value:this.skyUniforms.zenith.value.clone()},horizon:{value:this.skyUniforms.horizon.value.clone()},groundCol:{value:new xe(.1,.09,.07)},cloudDark:{value:new xe(.46,.46,.62)},cloudLit:{value:new xe(1.34,.94,.7)},cloudCover:{value:0},cloudOpacity:{value:.86},flash:{value:0},cloudShift:{value:0}}),s=new Be(new js(100,32,20),n);t.add(s);const r=new Be(new Ws(120,24),new cn({color:4997170}));r.rotation.x=-Math.PI/2,r.position.y=-4,t.add(r);const a=e.fromScene(t,.02,.1,500);this.scene.environment=a.texture,this.scene.environmentIntensity=.75,e.dispose(),n.dispose()}buildTerrain(){const e=Ge.size,t=this.isSoftware?180:240,n=new Yt(e,e,t,t);n.rotateX(-Math.PI/2);const s=n.attributes.position,r=new Float32Array(s.count*3),a=new xe,o=new xe(7306813),c=new xe(9147723);new xe(10853204);const l=new xe(5992765),h=new xe(12165215),u=new xe(9207918),d=new xe(10129796),f=new xe(13679757),g=new xe(6706239),b=new xe;for(let p=0;p<s.count;p++){const v=s.getX(p),_=s.getZ(p),x=it(v,_);s.setY(p,x);const S=Vn(v*.011+4,_*.011+9,3),T=Vn(v*.0038+1,_*.0038+2,3),R=id(v*.06,_*.06);a.copy(o).lerp(c,Lt(.3,.7,S)).lerp(l,Lt(.35,.75,T)*.55),T>.58&&a.lerp(h,Lt(.58,.78,T)*.55);const C=M_(v,_);C&&(b.set(C.color),a.lerp(b,.82+(R-.5)*.14));for(const E of Qn){const{u:N,v:U}=go(E,v,_);if(Math.abs(N)<E.w/2+3&&Math.abs(U)<E.d/2+3){a.copy(g).lerp(o,.18);break}}const y=Math.hypot(v-Ge.lake.x,_-Ge.lake.z);y<Ge.lake.radius+16&&a.lerp(f,(1-Lt(Ge.lake.radius-6,Ge.lake.radius+16,y))*.9),a.lerp(b.set(9079386),Lt(38,62,x)*.55),a.lerp(u,Lt(62,88,x)*.7),a.lerp(d,Lt(88,120,x)*.65);const M=.92+(Vn(v*.017+20,_*.017+5,2)-.5)*.28;r[p*3]=a.r*M*1.16,r[p*3+1]=a.g*M*1.16,r[p*3+2]=a.b*M*1.16}n.setAttribute("color",new Dt(r,3)),n.computeVertexNormals();const m=new Be(n,this.materials.terrain);m.receiveShadow=!0,m.matrixAutoUpdate=!1,this.terrain=m,this.scene.add(m)}buildRoads(){for(const e of mo)this.createRoute(e)}createRoute(e){const t=e.points.map(([C,y])=>new D(C,0,y)),n=new zf(t,e.closed,"centripetal",.5),s=n.getLength(),r=Math.round(s/3.5),a=n.getSpacedPoints(r);e.closed&&a.pop();const o=[],c=[],l=[],h=[];let u=0;for(let C=0;C<a.length;C++){const y=a[C];C>0&&(u+=Math.hypot(y.x-a[C-1].x,y.z-a[C-1].z)),o.push(y.x),c.push(y.z),l.push(it(y.x,y.z)),h.push(u)}let d=u;e.closed&&(d+=Math.hypot(a[0].x-a[a.length-1].x,a[0].z-a[a.length-1].z));const f=o.length,g=new Float32Array(f),b=new Float32Array(f),m=new Float32Array(f),p=new Float32Array(f);for(let C=0;C<f;C++){const y=e.closed?(C-1+f)%f:Math.max(0,C-1),M=e.closed?(C+1)%f:Math.min(f-1,C+1);let E=o[M]-o[y],N=c[M]-c[y];const U=Math.hypot(E,N)||1;E/=U,N/=U,g[C]=E,b[C]=N,m[C]=N,p[C]=-E}const v={id:e.id,name:e.name,closed:e.closed,width:e.width,surface:e.surface,points:a.map((C,y)=>({x:o[y],z:c[y],y:l[y]})),count:f,length:d,cum:h,tx:g,tz:b,lx:m,lz:p,step:d/f,curve:n};this.routes[e.id]=v;const _=24;for(let C=0;C<f;C++){const y=`${Math.floor(o[C]/_)},${Math.floor(c[C]/_)}`;let M=this.sampleGrid.get(y);M||(M=[],this.sampleGrid.set(y,M)),M.push(e.id,C)}const x=e.width/2,S=(C,y,M,E)=>{const N=e.closed?f+1:f,U=new Float32Array(N*2*3),k=new Float32Array(N*2*2),z=[];for(let I=0;I<N;I++){const ee=I%f,te=o[ee],pe=c[ee],Le=l[ee]+y+(I===f&&e.closed?it(te,pe)-l[ee]:0),Oe=m[ee],Xe=p[ee];U[I*6+0]=te+Oe*C,U[I*6+1]=Le,U[I*6+2]=pe+Xe*C,U[I*6+3]=te-Oe*C,U[I*6+4]=Le,U[I*6+5]=pe-Xe*C;const je=(h[ee]+(I===f&&e.closed?d-h[ee]:0))/E;if(k[I*4+0]=0,k[I*4+1]=je,k[I*4+2]=1,k[I*4+3]=je,I<N-1){const $=I*2,ie=I*2+1,ve=(I+1)*2,we=(I+1)*2+1;z.push($,ie,ve,ie,we,ve)}}const W=new Ot;W.setAttribute("position",new Dt(U,3)),W.setAttribute("uv",new Dt(k,2)),W.setIndex(z),W.computeVertexNormals();const q=new Be(W,M);return q.receiveShadow=!0,q.renderOrder=1,q},T=S(x+1.4,.055,this.materials.shoulder,10),R=S(x,.115,e.surface==="gravel"?this.materials.gravel:this.materials.asphalt,9);this.scene.add(T,R),v.roadMesh=R;for(let C=0;C<f;C++)l[C]+=.115;return v}buildFields(){for(const e of Qn){const t=e.type==="vineyard",n=e.type==="lavender"?this.materials.lavender:t?this.materials.vineyard:this.materials.sunflower,s=new Yt(e.w-2,e.d-2,26,16);s.rotateX(-Math.PI/2);const r=s.attributes.position,a=s.attributes.uv,o=Math.cos(e.rot),c=Math.sin(e.rot);for(let h=0;h<r.count;h++){const u=r.getX(h),d=r.getZ(h),f=e.x+u*o+d*c,g=e.z-u*c+d*o;r.setY(h,it(f,g)+.055),t?a.setXY(h,d/12,u/12):a.setXY(h,u/12,d/12)}s.computeVertexNormals();const l=new Be(s,n);l.position.set(e.x,0,e.z),l.rotation.y=e.rot,l.receiveShadow=!0,this.scene.add(l),e.mesh=l}}buildLake(){const e=Ge.lake,t=new Be(new Ws(e.radius+6,72),this.materials.water);t.rotation.x=-Math.PI/2,t.position.set(e.x,-1.35,e.z),t.receiveShadow=!0,this.scene.add(t),this.lake=t,this.depth=0}roadInfo(e,t){const s=Math.floor(e/24),r=Math.floor(t/24);let a=null,o=1e12;for(let _=-2;_<=2;_++)for(let x=-2;x<=2;x++){const S=this.sampleGrid.get(`${s+_},${r+x}`);if(S)for(let T=0;T<S.length;T+=2){const R=this.routes[S[T]],C=S[T+1],y=R.points[C],M=e-y.x,E=t-y.z,N=M*M+E*E;N<o&&(o=N,a={r:R,i:C})}}if(!a)return{onRoad:!1,dist:999,route:null,idx:0,lateral:0,type:null};const{r:c,i:l}=a,h=c.points[l],u=Math.sqrt(o),d=e-h.x,f=t-h.z,g=d*c.lx[l]+f*c.lz[l],b=d*c.tx[l]+f*c.tz[l],m=c.width/2,p=u<=m+.9;let v=(c.cum[l]+b)/c.length;return c.closed&&(v=(v%1+1)%1),{onRoad:p,dist:u,route:c,idx:l,lateral:g,along:b,t:v,rawDist:u,heading:Math.atan2(c.tx[l],c.tz[l])}}nearestOnRoute(e,t,n,s=null,r=null){const a=this.routes[e],o=a.count;let c=0,l=o-1;if(s!=null)c=s-r,l=s+r;else{let v=0,_=1e12;for(let x=0;x<o;x+=6){const S=a.points[x],T=t-S.x,R=n-S.z,C=T*T+R*R;C<_&&(_=C,v=x)}c=v-8,l=v+8}let h=0,u=1e12;for(let v=c;v<=l;v++){let _=v;a.closed?_=(_%o+o)%o:_=Math.max(0,Math.min(o-1,_));const x=a.points[_],S=t-x.x,T=n-x.z,R=S*S+T*T;R<u&&(u=R,h=_)}const d=a.points[h],f=t-d.x,g=n-d.z,b=f*a.lx[h]+g*a.lz[h],m=f*a.tx[h]+g*a.tz[h];let p=a.cum[h]+m;return a.closed?p=(p%a.length+a.length)%a.length:p=Pe(p,0,a.length),{idx:h,dist:Math.sqrt(u),lateral:b,cum:p,heading:Math.atan2(a.tx[h],a.tz[h]),route:a}}surfaceAtCar(e,t){const n=this.roadInfo(e,t);return n.onRoad?n.route.surface==="gravel"?{type:"gravel",grip:.9,drag:.35,rough:.85,onRoad:!0,route:n.route}:{type:"asphalt",grip:1,drag:0,rough:.12,onRoad:!0,route:n.route}:{...y_(e,t),onRoad:!1}}setWetness(e){const t=Pe(e,0,1),n=this.materials;if(!n)return;n.asphalt.roughness=pt(.82,.27,t),n.asphalt.color.setScalar(pt(1,.72,t)),n.asphalt.envMapIntensity=pt(.55,1.42,t),n.gravel.roughness=pt(.95,.66,t),n.gravel.color.setScalar(pt(1,.8,t)),n.gravel.envMapIntensity=pt(.35,.72,t),n.terrain.roughness=pt(1,.84,t),n.terrain.color.setScalar(pt(1,.82,t)),n.terrain.envMapIntensity=pt(.45,.72,t);const s=pt(1,.86,t);n.lavender.color.setScalar(s),n.vineyard.color.setScalar(s),n.sunflower.color.setScalar(s),n.shoulder.color.setScalar(pt(1,.8,t)),this.water&&(n.water.roughness=pt(.06,.04,t))}update(e,t,n,s){this.skyMesh.position.copy(n.position),this.cloudShiftAcc=(this.cloudShiftAcc||0)+e*.006*(this.windSpeed??1),this.skyUniforms.cloudShift.value=this.cloudShiftAcc,this.flare&&this.flare.position.copy(n.position).addScaledVector(this.sunDir,1150),this.lake&&this.materials.water.normalMap.offset.set(t*.012,t*.007);for(const r of this.animated)r(e,t,n);s&&(this.sun.position.copy(s).addScaledVector(this.sunDir,260),this.sun.target.position.copy(s),this.sun.target.updateMatrixWorld())}}const vr=new D;function Rn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;vr.copy(e),vr[n]=0,vr.normalize();const l=.5*a/(a+o),h=1-vr.angleTo(i)/c;return Math.sign(vr[t])===1?h*l:o/(a+o)+l+l*(1-h)}class Kl extends Ai{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new D,l=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,b=new D,m=.5/a;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:b.set(1,0,0),f[v+0]=Rn(b,l,"z","y",r,n),f[v+1]=1-Rn(b,l,"y","z",r,t);break;case 1:b.set(-1,0,0),f[v+0]=1-Rn(b,l,"z","y",r,n),f[v+1]=1-Rn(b,l,"y","z",r,t);break;case 2:b.set(0,1,0),f[v+0]=1-Rn(b,l,"x","z",r,e),f[v+1]=Rn(b,l,"z","x",r,n);break;case 3:b.set(0,-1,0),f[v+0]=1-Rn(b,l,"x","z",r,e),f[v+1]=1-Rn(b,l,"z","x",r,n);break;case 4:b.set(0,0,1),f[v+0]=1-Rn(b,l,"x","y",r,e),f[v+1]=1-Rn(b,l,"y","x",r,t);break;case 5:b.set(0,0,-1),f[v+0]=Rn(b,l,"x","y",r,e),f[v+1]=1-Rn(b,l,"y","x",r,t);break}}static fromJSON(e){return new Kl(e.width,e.height,e.depth,e.segments,e.radius)}}class o1 extends nr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new f1(t)}),this.register(function(t){return new d1(t)}),this.register(function(t){return new M1(t)}),this.register(function(t){return new S1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new m1(t)}),this.register(function(t){return new g1(t)}),this.register(function(t){return new b1(t)}),this.register(function(t){return new x1(t)}),this.register(function(t){return new u1(t)}),this.register(function(t){return new v1(t)}),this.register(function(t){return new p1(t)}),this.register(function(t){return new y1(t)}),this.register(function(t){return new _1(t)}),this.register(function(t){return new l1(t)}),this.register(function(t){return new T1(t)}),this.register(function(t){return new E1(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Lr.extractUrlBase(e);a=Lr.resolveURL(l,this.path)}else a=Lr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Jf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ad){try{a[ft.KHR_BINARY_GLTF]=new A1(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new B1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:a[u]=new h1;break;case ft.KHR_DRACO_MESH_COMPRESSION:a[u]=new R1(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:a[u]=new C1;break;case ft.KHR_MESH_QUANTIZATION:a[u]=new P1;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function c1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class l1{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new xe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],fn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new cl(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new fm(h),l.distance=u;break;case"spot":l=new hm(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Kn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class h1{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return cn}extendParams(e,t,n){const s=[];e.color=new xe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Gt))}return Promise.all(s)}}class u1{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class f1{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(o,o)}return Promise.all(r)}}class d1{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class p1{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class m1{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],fn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Gt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class g1{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class b1{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(o[0],o[1],o[2],fn),Promise.all(r)}}class x1{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class v1{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(o[0],o[1],o[2],fn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Gt)),Promise.all(r)}}class _1{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class y1{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class M1{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class S1{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class w1{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class T1{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}}class E1{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Cn.TRIANGLES&&l.mode!==Cn.TRIANGLE_STRIP&&l.mode!==Cn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const g of u){const b=new nt,m=new D,p=new Nn,v=new D(1,1,1),_=new Fl(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&v.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,b.compose(m,p,v));for(const x in c)if(x==="_COLOR_0"){const S=c[x];_.instanceColor=new il(S.array,S.itemSize,S.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);It.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const ad="glTF",_r=12,Uu={JSON:1313821514,BIN:5130562};class A1{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,_r),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ad)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-_r,r=new DataView(e,_r);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Uu.JSON){const l=new Uint8Array(e,_r+a,o);this.content=n.decode(l)}else if(c===Uu.BIN){const l=_r+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class R1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const u=fl[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=fl[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=ks[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(const g in f.attributes){const b=f.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}u(f)},o,l,fn,d)})})}}class C1{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class P1{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}}class od extends Kr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,b=g-l,m=-2*f+3*d,p=f-d,v=1-m,_=p-d+u;for(let x=0;x!==o;x++){const S=a[b+x+o],T=a[b+x+c]*h,R=a[g+x+o],C=a[g+x]*h;r[x]=v*S+_*T+m*R+p*C}return r}}const L1=new Nn;class I1 extends od{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return L1.fromArray(r).normalize().toArray(r),r}}const Cn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ks={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fu={9728:hn,9729:yn,9984:uf,9985:Ga,9986:wr,9987:di},ku={33071:zi,33648:Ja,10497:Si},lc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},fl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},D1={CUBICSPLINE:void 0,LINEAR:zr,STEP:Or},hc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function N1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),i.DefaultMaterial}function Ji(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Kn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function U1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function F1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function k1(i){let e;const t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+uc(t.attributes):e=i.indices+":"+uc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+uc(i.targets[n]);return e}function uc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function dl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function O1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const z1=new nt;class B1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new c1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new om(this.options.manager):this.textureLoader=new pm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ji(r,o,s),Kn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Lr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=lc[s.type],o=ks[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Dt(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=lc[s.type],l=ks[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let b,m;if(f&&f!==u){const p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let _=t.cache.get(v);_||(b=new l(o,p*f,s.count*f/h),_=new If(b,f/h),t.cache.add(v,_)),m=new Vr(_,c,d%f/h,g)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),m=new Dt(b,c,g);if(s.sparse!==void 0){const p=lc.SCALAR,v=ks[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,S=new v(a[1],_,s.sparse.count*p),T=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,C=S.length;R<C;R++){const y=S[R];if(m.setX(y,T[R*c]),c>=2&&m.setY(y,T[R*c+1]),c>=3&&m.setZ(y,T[R*c+2]),c>=4&&m.setW(y,T[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Fu[d.magFilter]||yn,h.minFilter=Fu[d.minFilter]||di,h.wrapS=ku[d.wrapS]||Si,h.wrapT=ku[d.wrapT]||Si,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==hn&&h.minFilter!==yn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){const m=new Vt(b);m.needsUpdate=!0,d(m)}),t.load(Lr.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Kn(u,a),u.userData.mimeType=a.mimeType||O1(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Ff,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new lo,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ut}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[ft.KHR_MATERIALS_UNLIT]){const u=s[ft.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new xe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],fn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Gt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Zt);const h=r.alphaMode||hc.OPAQUE;if(h===hc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===hc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==cn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==cn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==cn){const u=r.emissiveFactor;o.emissive=new xe().setRGB(u[0],u[1],u[2],fn)}return r.emissiveTexture!==void 0&&a!==cn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Gt)),Promise.all(l).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Kn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ji(s,u,r),u})}createUniqueName(e){const t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Ou(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=k1(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Ou(new Ot,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?N1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const b=h[f],m=a[f];let p;const v=l[f];if(m.mode===Cn.TRIANGLES||m.mode===Cn.TRIANGLE_STRIP||m.mode===Cn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new s0(b,v):new Be(b,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Cn.TRIANGLE_STRIP?p.geometry=Lu(p.geometry,vf):m.mode===Cn.TRIANGLE_FAN&&(p.geometry=Lu(p.geometry,tl));else if(m.mode===Cn.LINES)p=new zl(b,v);else if(m.mode===Cn.LINE_STRIP)p=new Ol(b,v);else if(m.mode===Cn.LINE_LOOP)p=new h0(b,v);else if(m.mode===Cn.POINTS)p=new u0(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&F1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Kn(p,r),m.extensions&&Ji(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ji(s,u[0],r),u[0];const d=new tn;r.extensions&&Ji(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(Lp.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new fo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Kn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const u=a[l];if(u){o.push(u);const d=new nt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ul(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){const f=s.channels[u],g=s.samplers[f.sampler],b=f.target,m=b.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],b=u[3],m=u[4],p=[];for(let _=0,x=d.length;_<x;_++){const S=d[_],T=f[_],R=g[_],C=b[_],y=m[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const M=n._createAnimationTracks(S,T,R,C,y);if(M)for(let E=0;E<M.length;E++)p.push(M[E])}const v=new em(r,void 0,p);return Kn(v,s),v})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,z1)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Nf:l.length>1?h=new tn:l.length===1?h=l[0]:h=new It,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Kn(h,r),r.extensions&&Ji(n,h,r),r.matrix!==void 0){const u=new nt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new tn;n.name&&(r.name=s.createUniqueName(n.name)),Kn(r,n),n.extensions&&Ji(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of s.associations)(d instanceof Xn||d instanceof Vt)&&u.set(d,f);return h.traverse(d=>{const f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];Ni[r.path]===Ni.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Ni[r.path]){case Ni.weights:l=qs;break;case Ni.rotation:l=Ys;break;case Ni.translation:case Ni.scale:l=Ks;break;default:n.itemSize===1?l=qs:l=Ks;break}const h=s.interpolation!==void 0?D1[s.interpolation]:zr,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+Ni[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=dl(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Ys?I1:od;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function H1(i,e,t){const n=e.attributes,s=new Ei;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){const h=dl(ks[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new D,c=new D;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const b=dl(ks[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new ni;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Ou(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=fl[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return mt.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Kn(i,e),H1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?U1(i,e.targets,t):i})}var G1=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),_=0;_<p.length;++_){var x=p.charCodeAt(_);v[_]=x>96?x-97:x>64?x-39:x+4}for(var S=0,_=0;_<p.length;++_)v[S++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,S)}function c(p,v,_,x,S,T,R){var C=p.exports.sbrk,y=x+3&-4,M=C(y*S),E=C(T.length),N=new Uint8Array(p.exports.memory.buffer);N.set(T,E);var U=v(M,x,S,E,T.length);if(U==0&&R&&R(M,y,S),_.set(N.subarray(M,M+x*S)),C(M-C(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(_){var x=_.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function g(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(_),S=u.length;S<p;++S)u[S]=f(x);for(var S=p;S<u.length;++S)u[S].object.postMessage({});u.length=p,URL.revokeObjectURL(x)}function b(p,v,_,x,S){for(var T=u[0],R=1;R<u.length;++R)u[R].pending<T.pending&&(T=u[R]);return new Promise(function(C,y){var M=new Uint8Array(_),E=++d;T.pending+=p,T.requests[E]={resolve:C,reject:y},T.object.postMessage({id:E,count:p,size:v,source:M,mode:x,filter:S},[M.buffer])})}function m(p){var v=p.data;if(!v.id)return self.close();self.ready.then(function(_){try{var x=new Uint8Array(v.count*v.size);c(_,_.exports[v.mode],x,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(S){self.postMessage({id:v.id,count:v.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,_,x,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,v,_,x,r.exports[l[S]])},decodeIndexBuffer:function(p,v,_,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,v,_,x)},decodeIndexSequence:function(p,v,_,x){c(r,r.exports.meshopt_decodeIndexSequence,p,v,_,x)},decodeGltfBuffer:function(p,v,_,x,S,T){c(r,r.exports[h[S]],p,v,_,x,r.exports[l[T]])},decodeGltfBufferAsync:function(p,v,_,x,S){return u.length>0?b(p,v,_,h[x],l[S]):a.then(function(){var T=new Uint8Array(p*v);return c(r,r.exports[h[x]],T,p,v,_,r.exports[l[S]]),T})}}})();const V1={"nocturne-race":"models/nocturne-race.glb","nocturne-street":"models/nocturne-street.glb"},cd=new Map;let Fa=null;function W1(){return Fa||(Fa=(async()=>{const i=new o1;i.setMeshoptDecoder(G1);const e="./",t=Object.entries(V1).map(async([n,s])=>{try{const r=await i.loadAsync(`${e}${s}`);cd.set(n,{scene:r.scene})}catch(r){console.warn(`[Nocturne GT3] Could not load ${n}, using fallback model.`,r)}});await Promise.all(t)})(),Fa)}function X1(i,e={}){const{color:t=1525704}=e,n=i.scene.clone(!0),s=new Map;i.scene.traverse(p=>{p.isMesh&&p.material&&!s.has(p.material.name)&&s.set(p.material.name,p.material)});const r=s.get("Paint")?.clone()||new qt({color:t,metalness:.72,roughness:.22,clearcoat:1});r.color.set(t);const a=s.get("Glass")||new qt({color:661028,metalness:.55,roughness:.05}),o=s.get("Headlight")?.clone()||new ut({color:15266559,emissive:13624575}),c=s.get("Taillight")?.clone()||new ut({color:6948616,emissive:16718354}),l=s.get("Indicator")?.clone()||new ut({color:16754234,emissive:16742938});o.emissiveIntensity=5.2,c.emissiveIntensity=2.8,l.emissiveIntensity=1.7;const h=s.get("Caliper")||r,u=new ut({color:0,roughness:.4}),d=new ut({color:0,roughness:.4}),f={Paint:r,Headlight:o,Taillight:c,Indicator:l};n.traverse(p=>{if(!p.isMesh)return;const v=p.material?.name;v&&f[v]&&(p.material=f[v]),p.castShadow=!0,p.receiveShadow=!1,(v==="LightGlass"||v==="Glass")&&(p.renderOrder=2)});const g=n.getObjectByName("Body")||n,b=[],m=[["FL",!0,-1],["FR",!0,1],["RL",!1,-1],["RR",!1,1]];for(const[p,v,_]of m){const x=n.getObjectByName(`Wheel${p}`),S=n.getObjectByName(`Wheel${p}_Spin`);x&&S&&b.push({pivot:x,spin:S,outer:_,front:v})}return{root:n,body:g,wheels:b,mats:{paint:r,tailMat:c,reverseMat:d,headMat:o,drlMat:u,glass:a,accentMat:h,amberMat:l},dims:{length:4.68,width:2.18,height:1.12}}}function j1(i={}){const e=cd.get(i.model);return e?X1(e,i):q1(i)}function Ie(i,e,t,n=.08,s=4){return new Kl(i,e,t,s,n)}function Me(i,e,t,n=0,s=0,r=0,a=0,o=0,c=0,l=!0){const h=new Be(i,e);return h.position.set(n,s,r),h.rotation.set(a,o,c),h.castShadow=l,h.receiveShadow=!1,t.add(h),h}function zu(i){const e=new Map;for(const t of[...i.children]){if(!t.isMesh)continue;t.updateMatrix();let n=t.geometry.clone();if(n.applyMatrix4(t.matrix),n.index){const r=n.toNonIndexed();n.dispose(),n=r}n.clearGroups();for(const r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&n.deleteAttribute(r);n.attributes.normal||n.computeVertexNormals(),n.attributes.uv||n.setAttribute("uv",new Dt(new Float32Array(n.attributes.position.count*2),2));let s=e.get(t.material);s||(s={cast:!1,geos:[],fallback:t},e.set(t.material,s)),s.cast=s.cast||t.castShadow,s.geos.push(n),i.remove(t)}for(const[t,n]of e){let s;if(n.geos.length===1)s=n.geos[0];else{s=to(n.geos,!1);for(const a of n.geos)a.dispose();s||(s=n.geos[0])}const r=new Be(s,t);r.castShadow=n.cast,r.receiveShadow=!1,i.add(r)}}function q1({color:i=1525704,stripe:e=16052712,accent:t=14956335,plate:n="DH 512 · FR",simple:s=!1}={}){const r=new tn,a=new tn;a.position.y=0,r.add(a);const o=new qt({color:i,metalness:.7,roughness:.22,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.55}),c=new qt({color:new xe(i).multiplyScalar(.52),metalness:.72,roughness:.28,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3}),l=new qt({color:e,metalness:.35,roughness:.28,clearcoat:.95,clearcoatRoughness:.07,envMapIntensity:1.25}),h=new qt({color:t,metalness:.45,roughness:.28,clearcoat:.95,envMapIntensity:1.25}),u=new ut({color:855827,metalness:.55,roughness:.32,envMapIntensity:1.2}),d=new ut({color:592396,metalness:.1,roughness:.68,envMapIntensity:.65}),f=new ut({color:723724,metalness:0,roughness:.9}),g=new ut({color:14278374,metalness:1,roughness:.12,envMapIntensity:1.8}),b=new ut({color:1711395,metalness:.86,roughness:.3,envMapIntensity:1.3}),m=new ut({color:13094101,metalness:.95,roughness:.2,envMapIntensity:1.6}),p=new ut({color:14692907,metalness:.3,roughness:.4,emissive:3802628,emissiveIntensity:.4}),v=new ut({color:9278364,metalness:.9,roughness:.34,envMapIntensity:1.5}),_=new ut({color:15843662,metalness:.95,roughness:.22,envMapIntensity:1.6}),x=new qt({color:661282,metalness:.55,roughness:.045,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.95}),S=new ut({color:15266559,emissive:13624575,emissiveIntensity:5.2,roughness:.25,metalness:.2}),T=new ut({color:16777215,emissive:14478591,emissiveIntensity:6.5,roughness:.3}),R=new ut({color:4850692,emissive:16718354,emissiveIntensity:2.6,roughness:.3}),C=new ut({color:14540253,emissive:16777215,emissiveIntensity:.2,roughness:.3}),y=new ut({color:16754234,emissive:16742938,emissiveIntensity:1.7,roughness:.35}),M=new ut({color:15196886,roughness:.65,metalness:.05}),E=Bt(512,128,(Z,L,Q)=>{Z.fillStyle="#f3f1ea",Z.fillRect(0,0,L,Q),Z.strokeStyle="#20242c",Z.lineWidth=8,Z.strokeRect(6,6,L-12,Q-12),Z.fillStyle="#1b3fa0",Z.fillRect(6,6,58,Q-12),Z.fillStyle="#f3f1ea",Z.font='700 34px "Manrope", sans-serif',Z.textAlign="center",Z.textBaseline="middle",Z.fillText("F",35,Q/2+2),Z.fillStyle="#15181d",Z.font='800 72px "Manrope", sans-serif',Z.fillText(n,L/2+26,Q/2+4),Z.fillStyle="#c02424",Z.fillRect(L-58,6,52,Q-12)}),N=new ut({map:E,roughness:.55,metalness:.15});Me(Ie(1.72,.08,3.78,.035,3),d,a,0,.25,0),Me(Ie(1.8,.22,4.3,.09,4),u,a,0,.36,0),Me(Ie(1.91,.48,4.38,.19,6),o,a,0,.665,0);for(const Z of[1,-1])Me(Ie(.12,.14,2.3,.05,3),u,a,Z*.95,.4,0),Me(Ie(.035,.04,1.72,.015,2),h,a,Z*.985,.43,0);Me(Ie(1.84,.34,.62,.16,5),o,a,0,.67,2.05),Me(Ie(1.66,.22,1.42,.11,5),o,a,0,.9,1.35,.035,0,0);for(const Z of[1,-1])if(Me(Ie(.05,.025,1.28,.012,2),c,a,Z*.4,1.012,1.32,.035,0,0),!s){Me(Ie(.34,.02,.27,.014,3),u,a,Z*.31,1.014,1.22,.035,0,0,!1);for(let L=-1;L<=1;L++)Me(Ie(.29,.014,.03,.006,2),c,a,Z*.31,1.026,1.22+L*.075,.035,0,0,!1)}Me(Ie(1.9,.065,.58,.03,3),u,a,0,.365,2.1);for(const Z of[1,-1])Me(Ie(.035,.13,.48,.015,2),u,a,Z*.93,.44,2.09),Me(Ie(.22,.04,.34,.02,2),u,a,Z*.91,.5,2.08),Me(Ie(.06,.03,.26,.01,2),h,a,Z*1.01,.5,2.06,0,0,0,!1);Me(Ie(1.02,.2,.1,.045,3),d,a,0,.59,2.325),Me(Ie(.9,.165,.03,.012,2),u,a,0,.59,2.382,0,0,0,!1);for(let Z=0;Z<5;Z++)Me(Ie(.9,.016,.03,.005,2),u,a,0,.525+Z*.033,2.392,0,0,0,!1);for(const Z of[1,-1])Me(Ie(.38,.16,.1,.04,3),d,a,Z*.68,.63,2.31,0,Z*.32,0),Me(Ie(.28,.1,.03,.015,2),u,a,Z*.7,.63,2.365,0,Z*.32,0,!1);const U=Me(new Et(.06,.06,.025,6),_,a,0,.775,2.365,Math.PI/2,0,0);U.castShadow=!1,Me(Ie(.54,.15,.035,.012,2),u,a,0,.47,2.36),Me(new Yt(.47,.115),N,a,0,.47,2.381,0,0,0,!1);for(const Z of[1,-1])Me(Ie(.5,.12,.08,.035,3),d,a,Z*.6,.82,2.242,0,Z*.26,Z*-.1,!1),Me(Ie(.44,.085,.14,.035,3),S,a,Z*.6,.82,2.252,0,Z*.26,Z*-.1,!1),Me(new Et(.052,.052,.12,14),S,a,Z*.62,.822,2.275,Math.PI/2,0,0,!1),Me(Ie(.3,.032,.07,.014,2),T,a,Z*.63,.748,2.322,0,Z*.26,Z*-.08,!1),Me(Ie(.07,.19,.08,.025,2),T,a,Z*.835,.77,2.17,0,Z*.4,0,!1),Me(Ie(.38,.06,.12,.025,3),u,a,Z*.6,.872,2.235,.02,Z*.26,Z*-.1),Me(Ie(.035,.035,.18,.012,2),y,a,Z*.952,.72,.66,0,0,0,!1);Me(Ie(1.52,.46,2.02,.22,6),o,a,0,1.1,-.34),Me(Ie(1.28,.11,1.42,.055,5),o,a,0,1.385,-.4);const k=s?3:4;Me(Ie(1.43,.76,.055,.045,k),x,a,0,1.185,.635,-.86,0,0,!1),Me(Ie(1.3,.6,.055,.045,k),x,a,0,1.22,-1.26,.98,0,0,!1);for(const Z of[1,-1])Me(Ie(.045,.29,1.36,.05,k),x,a,Z*.752,1.205,-.3,0,0,Z*-.12,!1),Me(Ie(.06,.34,.1,.025,2),u,a,Z*.765,1.19,-.36,0,0,Z*-.12),Me(Ie(.075,.075,1.32,.03,3),o,a,Z*.655,1.415,-.42);for(const Z of[1,-1])Me(Ie(.2,.03,1.35,.012,2),l,a,Z*.235,1.018,1.35,.035,0,0,!1),Me(Ie(.2,.025,1.34,.012,2),l,a,Z*.235,1.447,-.4,0,0,0,!1),Me(Ie(.2,.03,.9,.012,2),l,a,Z*.235,.94,-1.72,.07,0,0,!1);for(const Z of[1,-1])Me(Ie(.32,.085,.06,.028,2),u,a,Z*.97,1,.46),Me(Ie(.2,.13,.16,.05,3),o,a,Z*1.08,1.035,.48),Me(Ie(.14,.022,.025,.008,2),y,a,Z*1.08,1.045,.565,0,0,0,!1);if(!s){for(const L of[1,-1])Me(Ie(.03,.055,.36,.012,2),l,a,L*.958,.78,-.92,0,0,0,!1),Me(Ie(.03,.055,.2,.012,2),h,a,L*.958,.73,-.96,0,0,0,!1),Me(Ie(.035,.035,.24,.012,2),u,a,L*.958,.9,-.2),Me(Ie(.07,.34,.05,.02,2),u,a,L*.77,.96,.62,-.55,0,0),Me(Ie(.035,.13,.3,.015,2),u,a,L*.955,.79,.82,0,0,0,!1),Me(Ie(.04,.028,.24,.01,2),h,a,L*.966,.825,.82,0,0,0,!1),Me(Ie(.04,.028,.24,.01,2),h,a,L*.966,.755,.82,0,0,0,!1);const Z=Me(new Et(.075,.075,.02,18),u,a,-.957,.8,-1.2,0,0,Math.PI/2,!1);Z.castShadow=!1,Me(new jn(.055,.17,6),u,a,0,1.52,-.98,-.25,0,0,!1)}Me(Ie(1.79,.2,1.15,.1,4),o,a,0,.915,-1.64,-.025,0,0),Me(Ie(1.72,.05,.34,.022,3),u,a,0,1.085,-2.12,.13,0,0),Me(Ie(1.56,.018,.055,.008,2),h,a,0,1.085,-2.285,.13,0,0,!1);for(const Z of[1,-1])Me(Ie(.035,.16,.44,.018,2),h,a,Z*.865,1.06,-2.1,.04,0,0),Me(Ie(.06,.18,.22,.025,2),u,a,Z*.56,1,-2.1);Me(Ie(.07,.035,.05,.012,2),R,a,0,1.03,-2.165,0,0,0,!1),Me(Ie(1.84,.32,.32,.13,4),c,a,0,.58,-2.1),Me(Ie(1.56,.18,.28,.05,3),u,a,0,.41,-2.1);for(let Z=-3;Z<=3;Z++)Me(Ie(.045,.2,.36,.015,2),u,a,Z*.2,.38,-2.16);for(const Z of[1,-1])Me(new Et(.075,.085,.26,16,1,!0),g,a,Z*.46,.47,-2.23,Math.PI/2,0,0),Me(new Et(.058,.07,.12,16),d,a,Z*.46,.47,-2.28,Math.PI/2,0,0);Me(Ie(1.64,.1,.03,.02,2),u,a,0,.856,-2.275,0,0,0,!1),Me(Ie(1.5,.058,.09,.025,3),R,a,0,.86,-2.292,0,0,0,!1);for(const Z of[1,-1])Me(Ie(.085,.21,.09,.03,3),R,a,Z*.74,.785,-2.275,0,Z*-.25,.15,!1),Me(Ie(.16,.055,.07,.02,2),C,a,Z*.42,.665,-2.296,0,0,0,!1),Me(Ie(.1,.04,.04,.015,2),y,a,Z*.84,.6,-2.265,0,0,0,!1),Me(Ie(.06,.035,.03,.012,2),R,a,Z*.83,.52,-2.27,0,0,0,!1);const z=Me(new Et(.045,.045,.02,6),_,a,0,.78,-2.305,Math.PI/2,0,0,!1);z.castShadow=!1,Me(Ie(.68,.2,.025,.01,2),u,a,0,.655,-2.305),Me(new Yt(.6,.15),N,a,0,.655,-2.322,0,Math.PI,0,!1);for(const Z of[1,-1])Me(Ie(.14,.022,.03,.008,2),T,a,Z*.22,.755,-2.3,0,0,0,!1);Me(Ie(.04,.04,.16,.012,2),h,a,.62,.43,-2.27,0,0,0,!1);for(const Z of[1,-1])for(const L of[1.36,-1.36])Me(Ie(.2,.28,1.02,.11,4),o,a,Z*.925,.72,L),Me(Ie(.24,.42,.86,.16,4),d,a,Z*.9,.46,L);const W=[],q=.35,I=.28,ee=new Et(q,q,I,30,1,!0);ee.rotateZ(Math.PI/2);const te=new pi(q-.055,.052,8,30);te.rotateY(Math.PI/2);const pe=new Et(.25,.25,I+.006,26,1,!0);pe.rotateZ(Math.PI/2);const Le=new Et(.238,.238,.016,22);Le.rotateZ(Math.PI/2);const Oe=new Et(.2,.2,.028,22);Oe.rotateZ(Math.PI/2);const Xe=new Et(.09,.09,.035,16);Xe.rotateZ(Math.PI/2);const je=new pi(.252,.022,8,30);je.rotateY(Math.PI/2);const $=new Et(.064,.07,.055,14);$.rotateZ(Math.PI/2);const ie=new Et(.042,.042,.022,12);ie.rotateZ(Math.PI/2);const ve=Ie(.045,.225,.054,.014,2),we=new pi(q-.072,.006,5,34);we.rotateY(Math.PI/2);const ye=new pi(q-.006,.007,4,32);ye.rotateY(Math.PI/2);const qe=(Z,L,Q)=>{const se=new tn;se.position.set(Z,q,L),r.add(se);const K=new tn;se.add(K);const ne=new Be(ee,f);ne.castShadow=!0,K.add(ne);for(const J of[-1,1]){const Ee=new Be(te,f);Ee.position.x=J*(I/2-.016),Ee.castShadow=!0,K.add(Ee)}const fe=new Be(we,M);if(fe.position.x=Q*(I/2+.038),fe.castShadow=!1,K.add(fe),!s)for(const J of[-.075,0,.075]){const Ee=new Be(ye,f);Ee.position.x=J,Ee.castShadow=!1,K.add(Ee)}const ce=new Be(Le,d);ce.position.x=-Q*.115,K.add(ce);const me=new Be(Oe,v);me.position.x=Q*.105,me.castShadow=!1,K.add(me);const Qe=new Be(Xe,b);Qe.position.x=Q*.11,K.add(Qe);const $e=new Be(pe,b);$e.castShadow=!1,K.add($e);const P=new Be(je,g);P.position.x=Q*.142,K.add(P);const w=new Be($,m);w.position.x=Q*.155,K.add(w);const V=new Be(ie,_);V.position.x=Q*.172,V.castShadow=!1,K.add(V);const Y=5;for(let J=0;J<Y;J++){const Ee=J*Math.PI*2/Y,ge=new Be(ve,m);if(ge.position.set(Q*.152,Math.cos(Ee)*.136,Math.sin(Ee)*.136),ge.rotation.x=-Ee,ge.castShadow=!1,K.add(ge),!s)for(const Fe of[-1,1]){const De=new Be(ve,m),he=Ee+Fe*.16;De.position.set(Q*.145,Math.cos(he)*.132,Math.sin(he)*.132),De.rotation.x=-he,De.scale.set(.68,.74,.8),De.castShadow=!1,K.add(De)}}const ae=new Be(Ie(.06,.18,.1,.028,2),p);return ae.position.set(Q*.13,.035,-.155),ae.castShadow=!1,se.add(ae),zu(K),W.push({pivot:se,spin:K,outer:Q,front:L>0}),se};return qe(.865,1.36,1),qe(-.865,1.36,-1),qe(.865,-1.36,1),qe(-.865,-1.36,-1),zu(a),{root:r,body:a,wheels:W,mats:{paint:o,tailMat:R,reverseMat:C,headMat:S,drlMat:T,glass:x,accentMat:h,amberMat:y},dims:{length:4.62,width:1.98,height:1.46}}}const ld={wheelbase:2.72,a:1.24,b:1.48,muFront:1.34,muRear:1.38,topSpeed:64,gearTopKmh:[52,88,126,164,202,252]},ka=ld.gearTopKmh;class Y1{constructor(){this.x=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.speed=0,this.vLong=0,this.vLat=0,this.gear=1,this.rpm=950,this.shiftTimer=0,this.throttle=0,this.brake=0,this.handbrake=0,this.steerInput=0,this.longAccel=0,this.latAccel=0,this.bodyPitch=0,this.bodyRoll=0,this.slipAngle=0,this.slipRear=0,this.slipFront=0,this.drifting=!1,this.driftIntensity=0,this.tireSmoke=0,this.wheelSpin=0,this.onRoad=!1,this.surface={type:"asphalt",grip:1,drag:0,rough:0},this.reverse=!1,this.airTime=0}reset(e,t,n){this.x=e,this.z=t,this.yaw=n,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.speed=0,this.vLong=0,this.vLat=0,this.gear=1,this.rpm=950,this.shiftTimer=0,this.throttle=0,this.brake=0,this.handbrake=0,this.steerInput=0,this.longAccel=0,this.latAccel=0,this.bodyPitch=0,this.bodyRoll=0,this.slipAngle=0,this.slipRear=0,this.slipFront=0,this.drifting=!1,this.driftIntensity=0,this.tireSmoke=0,this.wheelSpin=0}step(e,t,n,s){if(e=Math.min(e,.05),e<=0)return;s||(s={gx:0,gz:0}),s.gx=s.gx||0,s.gz=s.gz||0;const r=ld;this.surface=n;const a=n.grip??1,o=Pe(t.throttle||0,0,1),c=Pe(t.brake||0,0,1),l=Pe(t.handbrake||0,0,1),h=Pe(t.steer||0,-1,1);this.throttle=St(this.throttle,o,10,e),this.brake=St(this.brake,c,14,e),this.handbrake=St(this.handbrake,l,16,e),this.steerInput=h;const u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=Math.cos(this.yaw),g=-Math.sin(this.yaw);let b=this.vx*u+this.vz*d,m=this.vx*f+this.vz*g;const p=Math.hypot(b,m),v=.56/(1+p*.052)+.028,_=h*v,x=Math.abs(_)<Math.abs(this.steer)?5.4:3.9;this.steer+=Pe(_-this.steer,-x*e,x*e);const S=Math.abs(b)*3.6;this.shiftTimer>0&&(this.shiftTimer-=e),this.gear<6&&S>ka[this.gear-1]-2&&o>.25?(this.gear++,this.shiftTimer=.16):this.gear>1&&S<ka[this.gear-2]-12&&(this.gear--,this.shiftTimer=.1);const T=this.gear===1?0:ka[this.gear-2]-8,R=ka[this.gear-1];let C=950+Pe((S-T)/(R-T),0,1.08)*6500;p<3&&(C=950+o*2400),S>250&&(C=7600*Pe(S/255,.9,1.02)),this.rpm=St(this.rpm,Pe(C,900,7900),9,e);const y=Pe(Math.abs(b)/(r.topSpeed*1.12),0,1);let M=o*12.4*Math.pow(1-y,.72);o<.05&&Math.abs(b)>.5&&(M-=Math.sign(b)*.85),this.shiftTimer>0&&(M*=.25);let E=0,N=0,U=!1;c>.01&&(b>.45?E=c*16.5:b>-13&&o<.2?(N=-c*5.8,U=!0):b<=-.45&&(E=-c*13)),o>.01&&b<-.5&&(E=-o*12,M=0,N=0),this.reverse=U||b<-.3&&c>.1;const k=Pe(this.longAccel/9.81,-1.15,1.15),z=Pe(.5-k*.105,.24,.76),W=1-z,q=r.muFront*z*9.81*a,I=r.muRear*W*9.81*a;if(M>0){const P=I*.94;M>P?(this.wheelSpin=Pe((M-P)/5,0,1),M=P):this.wheelSpin=St(this.wheelSpin,0,5,e)}else this.wheelSpin=St(this.wheelSpin,0,4,e);const ee=.016+(n.drag||0)*.035;let te=M+N-Math.sign(b)*E;l>.05&&Math.abs(b)>.2&&(te-=Math.sign(b)*l*5.2),te-=48e-5*b*Math.abs(b),te-=ee*b,te-=Math.sign(b)*(.16+(n.drag||0)*.26)*Pe(Math.abs(b)/.8,0,1);const pe=s.gx*u+s.gz*d,Le=Math.abs(b)+.75,Oe=b>=0?1:-1,Xe=Math.atan2(m+this.yawRate*r.a,Le)-this.steer*Oe,je=Math.atan2(m-this.yawRate*r.b,Le);this.slipFront=Xe,this.slipRear=je;const $=Pe(Math.abs(M-Math.sign(b)*(E*.35+l*4))/Math.max(I,1),0,1.15);let ie=I*Math.sqrt(Math.max(.1,1-.78*$*$));l>.05&&(ie*=pt(1,.3,l)),ie*=this.rearGripMul??1,n.grip<.8&&(ie*=.97);const ve=q*Math.sqrt(Math.max(.2,1-.28*Pe(E*.55/Math.max(q,1),0,1)**2)),we=Lt(.2,2.6,p);let ye=Pe(-82*Xe,-ve,ve)*we,qe=Pe(-98*je,-ie,ie)*we;U&&(ye=-ye*.7,qe=-qe*.7);const Z=ye*Math.cos(this.steer)+qe;let L=u*te+f*Z-9.81*s.gx*.92,Q=d*te+g*Z-9.81*s.gz*.92;Math.abs(b)<.4&&o<.02&&c>.02&&Math.abs(E)>Math.abs(-9.81*pe)*1.2&&(L=0,Q=0),this.vx+=L*e,this.vz+=Q*e,Math.hypot(this.vx,this.vz)<.06&&o<.02&&(this.vx=0,this.vz=0);const K=(r.a*ye*Math.cos(this.steer)-r.b*qe)/(r.a*r.a+r.b*r.b);this.yawRate+=K*e,this.yawRate*=Math.exp(-(.35+(n.type==="grass"?.5:0))*e);const ne=1-Lt(2.5,9,p);if(ne>0&&!this.drifting){const P=b/r.wheelbase*Math.tan(this.steer);this.yawRate=pt(this.yawRate,P,ne*.2)}this.yawRate=Pe(this.yawRate,-2.7,2.7),this.yaw+=this.yawRate*e,this.x+=this.vx*e,this.z+=this.vz*e,this.vLong=this.vx*u+this.vz*d,this.vLat=this.vx*f+this.vz*g,this.speed=Math.hypot(this.vx,this.vz),this.slipAngle=Math.atan2(this.vLat,Math.abs(this.vLong)+.4),this.longAccel=St(this.longAccel,this.vLong>.2?L*u+Q*d:te,6,e),this.latAccel=St(this.latAccel,Z,7,e);const fe=this.speed>6.5&&Math.abs(this.slipAngle)>.115&&(Math.abs(this.yawRate)>.14||l>.25);this.drifting=fe,this.driftIntensity=fe?Pe((Math.abs(this.slipAngle)-.08)/.55,0,1.5)*Pe(this.speed/16,.2,1.25):0;const ce=Math.max(Math.abs(je)-.13,0)+Math.max(Math.abs(Xe)-.16,0)*.6,me=l>.4&&this.speed>4?.35:0;this.tireSmoke=Pe(ce*3.2+me+this.wheelSpin*.55,0,1),this.screech=Pe(ce*4.2+me*.8,0,1);const Qe=Pe(-this.longAccel*.0065,-.06,.07),$e=Pe(this.latAccel*.0075,-.085,.085);this.bodyPitch=St(this.bodyPitch,Qe,7,e),this.bodyRoll=St(this.bodyRoll,$e,7,e)}}class bo{constructor(e,t={}){this.physics=new Y1,this.model=j1(t),this.root=this.model.root,this.scene=e,e.add(this.root),this.wheelSpin=0,this.bodyY=0,this.isPlayer=t.isPlayer!==!1,this.simple=!!t.simple}reset(e,t,n){this.physics.reset(e,t,n),this.sync(0,!0)}sync(e,t=!1){const n=this.physics,s=it(n.x,n.z);this.root.position.set(n.x,s+(this.yOffset??.015),n.z),this.root.rotation.y=n.yaw;const r=this.model.body;r.rotation.x=St(r.rotation.x,n.bodyPitch,14,e||1),r.rotation.z=St(r.rotation.z,n.bodyRoll,14,e||1);const a=-Math.abs(n.longAccel)*.0022-Math.abs(n.latAccel)*.0012;this.bodyY=St(this.bodyY,a,8,e||1),r.position.y=this.bodyY+.012,this.wheelSpin+=n.vLong/.35*(e||0)*(1+n.wheelSpin*.6),this.wheelSpin>Math.PI*200&&(this.wheelSpin-=Math.PI*200);for(const h of this.model.wheels)h.front&&(h.pivot.rotation.y=n.steer*.92),h.spin.rotation.x=this.wheelSpin*(h.front?1:1+n.wheelSpin*.5),h.front&&(h.pivot.rotation.z=-n.bodyRoll*.4);const o=this.model.mats,c=this.lightBoost??0,l=n.brake>.08&&n.vLong>.3;o.headMat.emissiveIntensity=5.2+c*3.8,o.drlMat.emissiveIntensity=6.5+c*2,o.tailMat.emissiveIntensity=l?9+c*2:2.8+c*1.4,o.reverseMat.emissiveIntensity=n.vLong<-.25?4:.15}get pos(){return this.physics}}class K1{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.volume=.8}init(){if(this.ready){this.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{const t=new e;this.ctx=t;const n=t.createGain();n.gain.value=this.volume,n.connect(t.destination),this.master=n;const s=t.createGain();s.gain.value=0;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=700,r.Q.value=3.5;const a=t.createWaveShaper(),o=new Float32Array(1024);for(let d=0;d<1024;d++){const f=d/512-1;o[d]=Math.tanh(f*2.2)*.8}a.curve=o,r.connect(a),a.connect(s),s.connect(n);const c=(d,f,g=0)=>{const b=t.createOscillator();b.type=d,b.detune.value=g;const m=t.createGain();return m.gain.value=f,b.connect(m),m.connect(r),b.start(),{o:b,g:m}};this.osc1=c("sawtooth",.55),this.osc2=c("square",.3,-1400),this.osc3=c("sawtooth",.22,1200),this.osc4=c("sine",.5,0),this.engineGain=s,this.engineFilter=r;const l=t.createBuffer(1,t.sampleRate*2,t.sampleRate),h=l.getChannelData(0);for(let d=0;d<h.length;d++)h[d]=Math.random()*2-1;this.noiseBuf=l;const u=(d,f,g,b)=>{const m=t.createBufferSource();m.buffer=l,m.loop=!0;const p=t.createBiquadFilter();p.type=d,p.frequency.value=f,p.Q.value=g;const v=t.createGain();return v.gain.value=b,m.connect(p),p.connect(v),v.connect(n),m.start(),{src:m,f:p,g:v}};this.squeal=u("bandpass",2e3,7,0),this.wind=u("lowpass",520,.8,0),this.rumble=u("lowpass",150,1,0),this.rain=u("bandpass",1400,.45,0),this.ready=!0}catch(t){console.warn("Audio init failed",t)}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:this.volume,this.ctx.currentTime,.05)}setRain(e,t=!0){if(!this.ready)return;const n=this.ctx,s=n.currentTime,r=t?Math.max(0,Math.min(1,e)):0;this.rain.g.gain.setTargetAtTime(r*.13,s,.6),this.rain.f.frequency.setTargetAtTime(950+r*850,s,.5)}update({rpm:e=950,throttle:t=0,speed:n=0,screech:s=0,offroad:r=0,active:a=!0,gear:o=1}){if(!this.ready)return;const c=this.ctx,l=c.currentTime;if(!a){this.engineGain.gain.setTargetAtTime(0,l,.15),this.squeal.g.gain.setTargetAtTime(0,l,.1),this.wind.g.gain.setTargetAtTime(0,l,.2),this.rumble.g.gain.setTargetAtTime(0,l,.1);return}const h=Math.min(1.2,e/7800),u=42+e*.04;this.osc1.o.frequency.setTargetAtTime(u,l,.03),this.osc2.o.frequency.setTargetAtTime(u*.5,l,.03),this.osc3.o.frequency.setTargetAtTime(u*1.51,l,.03),this.osc4.o.frequency.setTargetAtTime(u*.25,l,.03);const d=380+t*1700+h*1400;this.engineFilter.frequency.setTargetAtTime(d,l,.05);const f=.035+t*.075+Math.min(.035,n*.0012);this.engineGain.gain.setTargetAtTime(f,l,.06),this.squeal.g.gain.setTargetAtTime(Math.min(.16,s*.15),l,.05),this.squeal.f.frequency.setTargetAtTime(1700+n*16,l,.08);const g=Math.min(1,n/62);this.wind.g.gain.setTargetAtTime(g*g*.16,l,.15),this.wind.f.frequency.setTargetAtTime(350+g*800,l,.2),this.rumble.g.gain.setTargetAtTime(Math.min(.2,r*Math.min(1,n/20)*.2),l,.08)}beep(e=620,t=.14,n=.18,s="sine"){if(!this.ready||this.muted)return;const r=this.ctx,a=r.currentTime,o=r.createOscillator();o.type=s,o.frequency.value=e;const c=r.createGain();c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(n,a+.012),c.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(c),c.connect(this.master),o.start(a),o.stop(a+t+.03)}chord(e,t=.6,n=.1,s=.06){e.forEach((r,a)=>setTimeout(()=>this.beep(r,t,n,"triangle"),a*s*1e3))}click(){this.beep(520,.05,.08,"triangle"),this.beep(780,.07,.06,"sine")}countdown(e=!1){e?this.beep(980,.45,.2,"triangle"):this.beep(520,.18,.16,"triangle")}success(){this.chord([523.25,659.25,783.99,1046.5],.55,.11,.09)}fail(){this.chord([330,277,220],.5,.1,.12)}thunder(){if(!this.ready||this.muted||!this.noiseBuf)return;const e=this.ctx,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(260,t),s.frequency.exponentialRampToValueAtTime(55,t+1.5);const r=e.createGain();r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.32,t+.05),r.gain.exponentialRampToValueAtTime(.001,t+1.7),n.connect(s),s.connect(r),r.connect(this.master),n.start(t),n.stop(t+1.8)}}const $i=(i,e,t)=>new xe(i,e,t),Oa=i=>new xe(i),J1=[{id:"golden",label:"Golden Hour",icon:"☀",blurb:"Clear skies · warm evening light",accent:"#ffd24a",hold:42,transition:9,sky:{zenith:[.025,.105,.36],horizon:[1.12,.58,.31],ground:[.2,.16,.13],sunDisc:[38,26,13],cloudCover:0,cloudDark:[.46,.46,.62],cloudLit:[1.34,.94,.7],cloudOpacity:.86},sun:{color:16765088,intensity:3.7},hemi:{sky:10470655,ground:7231035,intensity:.9},rim:.55,fog:{color:13081469,density:46e-5},exposure:1.02,env:.75,flare:{color:[2,1.3,.7],opacity:.9},rain:0,wet:0,grip:1,wind:1},{id:"breezy",label:"Breezy Sunshine",icon:"⛅",blurb:"Sun and drifting clouds over the valley",accent:"#ffb347",hold:36,transition:9,sky:{zenith:[.03,.13,.4],horizon:[.82,.64,.5],ground:[.18,.16,.14],sunDisc:[30,23,15],cloudCover:.26,cloudDark:[.5,.52,.66],cloudLit:[1.25,1,.82],cloudOpacity:.9},sun:{color:16773596,intensity:3.4},hemi:{sky:11128063,ground:7363394,intensity:.98},rim:.5,fog:{color:12891810,density:55e-5},exposure:1.04,env:.8,flare:{color:[1.9,1.35,.85],opacity:.72},rain:0,wet:0,grip:1,wind:1.7},{id:"overcast",label:"Overcast",icon:"☁",blurb:"Clouds rolling over the vineyards",accent:"#b9c6d6",hold:32,transition:9,sky:{zenith:[.1,.13,.19],horizon:[.44,.47,.52],ground:[.15,.16,.17],sunDisc:[5,5,5.2],cloudCover:.86,cloudDark:[.28,.31,.37],cloudLit:[.62,.65,.7],cloudOpacity:.96},sun:{color:14213614,intensity:1.25},hemi:{sky:11846873,ground:6118229,intensity:1.35},rim:.35,fog:{color:9082276,density:.00105},exposure:.98,env:.55,flare:{color:[1.3,1.2,1.05],opacity:.06},rain:0,wet:.12,grip:.985,wind:2.1},{id:"rain",label:"Rain",icon:"☂",blurb:"Wet roads · reduced grip · headlights on",accent:"#6fb7ff",hold:40,transition:9,sky:{zenith:[.04,.07,.11],horizon:[.24,.29,.36],ground:[.08,.1,.12],sunDisc:[1.5,1.6,1.8],cloudCover:1,cloudDark:[.16,.2,.26],cloudLit:[.38,.45,.54],cloudOpacity:.98},sun:{color:11451600,intensity:.55},hemi:{sky:9348029,ground:3948613,intensity:1.08},rim:.25,fog:{color:5794172,density:.00175},exposure:.94,env:.42,flare:{color:[.6,.65,.75],opacity:0},rain:1,wet:1,grip:.84,wind:2.6},{id:"mist",label:"Valley Mist",icon:"≋",blurb:"Fog lifting over the lavender fields",accent:"#d9c7b0",hold:30,transition:9,sky:{zenith:[.12,.2,.34],horizon:[.82,.75,.68],ground:[.24,.23,.22],sunDisc:[12,8.5,5],cloudCover:.4,cloudDark:[.48,.48,.56],cloudLit:[1.15,.92,.78],cloudOpacity:.8},sun:{color:16769474,intensity:1.85},hemi:{sky:13818092,ground:7693909,intensity:1.18},rim:.38,fog:{color:13879226,density:.0022},exposure:.99,env:.6,flare:{color:[1.8,1.25,.85],opacity:.3},rain:0,wet:.42,grip:.92,wind:1.2}];function $1(i){const e=i.sky;return{id:i.id,label:i.label,icon:i.icon,blurb:i.blurb,accent:i.accent,hold:i.hold,transition:i.transition,zenith:$i(...e.zenith),horizon:$i(...e.horizon),ground:$i(...e.ground),sunDisc:$i(...e.sunDisc),cloudCover:e.cloudCover,cloudDark:$i(...e.cloudDark),cloudLit:$i(...e.cloudLit),cloudOpacity:e.cloudOpacity,sunColor:Oa(i.sun.color),sunIntensity:i.sun.intensity,hemiSky:Oa(i.hemi.sky),hemiGround:Oa(i.hemi.ground),hemiIntensity:i.hemi.intensity,rim:i.rim,fogColor:Oa(i.fog.color),fogDensity:i.fog.density,exposure:i.exposure,env:i.env,flareColor:$i(...i.flare.color),flareOpacity:i.flare.opacity,rain:i.rain,wet:i.wet,grip:i.grip,wind:i.wind}}class Z1{constructor(e,t,n,s={}){this.world=e,this.scene=t,this.renderer=n,this.states=J1.map($1),this.byId=new Map(this.states.map(r=>[r.id,r])),this.from=this.states[0],this.to=this.states[0],this.index=0,this.phase="hold",this.k=1,this.timer=this.to.hold,this.transitionDur=this.to.transition,this.auto=!0,this.flash=0,this.lightningT=6+Math.random()*5,this.rain=0,this.wet=0,this.grip=1,this.headlights=0,this.wind=1,this.onChange=s.onChange||null,this.onLightning=s.onLightning||null,this._rainAlive=!1,this._buildRain(),this._apply(1)}get label(){return this.to.label}_buildRain(){const e=this.world.isSoftware?320:900;this._rainCount=e,this._rainData=new Float32Array(e*4);const t=new Float32Array(e*6);for(let a=0;a<e;a++){const o=a*4;this._rainData[o]=(Math.random()-.5)*72,this._rainData[o+1]=-12+Math.random()*38,this._rainData[o+2]=(Math.random()-.5)*72,this._rainData[o+3]=17+Math.random()*13}const n=new Ot,s=new Dt(t,3);s.setUsage(pp),n.setAttribute("position",s);const r=new lo({color:12835314,transparent:!0,opacity:0,depthWrite:!1,fog:!1});this._rainMat=r,this._rainMesh=new zl(n,r),this._rainMesh.frustumCulled=!1,this._rainMesh.visible=!1,this._rainMesh.renderOrder=5,this.scene.add(this._rainMesh)}_seedRain(e,t,n){const s=this._rainData;for(let r=0;r<this._rainCount;r++){const a=r*4;s[a]=e+(Math.random()-.5)*76,s[a+1]=t-14+Math.random()*40,s[a+2]=n+(Math.random()-.5)*76,s[a+3]=17+Math.random()*13}this._rainCx=e,this._rainCy=t,this._rainCz=n}_updateRain(e,t){if(!t)return;const n=this.rain;if(n<=.004){this._rainMesh.visible&&(this._rainMesh.visible=!1),this._rainAlive=!1;return}this._rainMesh.visible=!0;const s=t.position.x,r=t.position.y,a=t.position.z;(!this._rainAlive||Math.abs(s-this._rainCx)>48||Math.abs(r-this._rainCy)>30||Math.abs(a-this._rainCz)>48)&&(this._seedRain(s,r,a),this._rainAlive=!0);const o=this._rainData,c=this._rainMesh.geometry.attributes.position,l=c.array,h=3*this.wind,u=1*this.wind;for(let d=0;d<this._rainCount;d++){const f=d*4;let g=o[f],b=o[f+1],m=o[f+2];const p=o[f+3];b-=p*e,g+=h*e,m+=u*e;const v=g-s,_=m-a;v<-38?g+=76:v>38&&(g-=76),_<-38?m+=76:_>38&&(m-=76),b<r-16&&(b+=40),o[f]=g,o[f+1]=b,o[f+2]=m;const x=d*6,S=.065;l[x]=g,l[x+1]=b,l[x+2]=m,l[x+3]=g-h*S,l[x+4]=b+p*S,l[x+5]=m-u*S}c.needsUpdate=!0,this._rainMat.opacity=Pe(n,0,1)*.52}_beginTransition(e,t){const n=this.states[e];n&&(this.from=this.to,this.to=n,this.index=e,this.k=0,this.phase="transition",this.transitionDur=Math.max(.01,t),this.timer=this.transitionDur,n.id==="rain"&&(this.lightningT=2.5+Math.random()*3),this.onChange&&this.onChange(n))}force(e,t=1.5){const n=this.states.findIndex(s=>s.id===e);n<0||(t<=0?(this.index=n,this.from=this.to=this.states[n],this.k=1,this.phase="hold",this.timer=this.to.hold,this.transitionDur=this.to.transition,this._apply(1),this.onChange&&this.onChange(this.to)):this._beginTransition(n,t))}next(){const e=(this.index+1)%this.states.length;this._beginTransition(e,this.states[e].transition)}setAuto(e){this.auto=!!e}getHud(){const e=this.phase==="transition";return{id:this.to.id,label:this.to.label,icon:this.to.icon,accent:this.to.accent,blurb:this.to.blurb,phase:this.phase,timer:e?Math.max(0,(1-this.k)*this.transitionDur):this.timer,auto:this.auto,rain:this.rain,wet:this.wet,grip:this.grip,headlights:this.headlights}}update(e,t){if(e>0){if(this.phase==="hold"){if(this.auto&&(this.timer-=e,this.timer<=0)){const s=(this.index+1)%this.states.length;this._beginTransition(s,this.states[s].transition)}}else this.k=Math.min(1,this.k+e/Math.max(.001,this.transitionDur)),this.timer=Math.max(0,(1-this.k)*this.transitionDur),this.k>=.999&&(this.from=this.to,this.k=1,this.phase="hold",this.timer=this.to.hold,this.index=this.states.indexOf(this.to));this.flash=Math.max(0,this.flash-e*4.2),this.to.id==="rain"&&this.k>.55&&(this.lightningT-=e,this.lightningT<=0&&(this.lightningT=5+Math.random()*6,this.flash=1,this.onLightning&&this.onLightning()))}const n=this.phase==="hold"?1:Lt(0,1,this.k);this._apply(n),this._updateRain(e,t)}_apply(e){const t=this.from,n=this.to,s=(h,u)=>h+(u-h)*e,r=this.world,a=r.skyUniforms;a.zenith.value.lerpColors(t.zenith,n.zenith,e),a.horizon.value.lerpColors(t.horizon,n.horizon,e),a.groundCol.value.lerpColors(t.ground,n.ground,e),a.sunColor.value.copy(t.sunDisc).lerp(n.sunDisc,e),a.cloudCover.value=s(t.cloudCover,n.cloudCover),a.cloudDark.value.lerpColors(t.cloudDark,n.cloudDark,e),a.cloudLit.value.lerpColors(t.cloudLit,n.cloudLit,e),a.cloudOpacity.value=s(t.cloudOpacity,n.cloudOpacity);const o=this.flash;a.flash&&(a.flash.value=o),r.sun.color.lerpColors(t.sunColor,n.sunColor,e),r.hemi.color.lerpColors(t.hemiSky,n.hemiSky,e),r.hemi.groundColor.lerpColors(t.hemiGround,n.hemiGround,e),r.sun.intensity=s(t.sunIntensity,n.sunIntensity)+o*3,r.hemi.intensity=s(t.hemiIntensity,n.hemiIntensity)+o*2.2,r.rim.intensity=s(t.rim,n.rim)+o*.8,r.scene.fog.color.lerpColors(t.fogColor,n.fogColor,e),r.scene.fog.density=s(t.fogDensity,n.fogDensity),r.scene.environmentIntensity=s(t.env,n.env),r.flare.material.opacity=Pe(s(t.flareOpacity,n.flareOpacity),0,1),r.flare.material.color.lerpColors(t.flareColor,n.flareColor,e),r.windSpeed=s(t.wind,n.wind),this.wind=r.windSpeed,this.renderer.toneMappingExposure=s(t.exposure,n.exposure),this.rain=s(t.rain,n.rain),this.wet=s(t.wet,n.wet),this.grip=s(t.grip,n.grip);const c=s(t.sunIntensity,n.sunIntensity),l=s(t.fogDensity,n.fogDensity);this.headlights=Pe((1-c/3.7)*1.05+this.rain*.95+(l-46e-5)*260,0,1),r.setWetness(this.wet)}}function In(i,e,t=0){const n=i.length;let s=e;i.closed?s=(e%n+n)%n:s=Pe(e,0,n);const r=i.cum;let a=0,o=i.count-1;for(;a<o;){const _=a+o+1>>1;r[_]<=s?a=_:o=_-1}const c=a,l=i.closed?(c+1)%i.count:Math.min(i.count-1,c+1);let h=i.closed&&l===0?i.length-r[c]:r[l]-r[c];!i.closed&&c===i.count-1&&(h=1);const u=h>.001?Pe((s-r[c])/h,0,1.4):0,d=i.points[c];i.points[l];let f=pt(i.tx[c],i.tx[l],Math.min(u,1)),g=pt(i.tz[c],i.tz[l],Math.min(u,1));const b=Math.hypot(f,g)||1;f/=b,g/=b;const m=g,p=-f,v=Math.max(0,s-r[c]);return{x:d.x+f*v+m*t,z:d.z+g*v+p*t,heading:Math.atan2(f,g),tx:f,tz:g,lx:m,lz:p}}function Q1(i,e,t,n){return((i-e)%t+t)%t}function yr(i,e,t,n){const s=i.count,r=[];if(n==="loop")for(let u=0;u<s;u++)r.push((e+u)%s);else{let u=e;r.push(u);let d=0;for(;u!==t&&d++<s+2&&(u=i.closed?(u+1)%s:Math.min(s-1,u+1),r.push(u),!(!i.closed&&u===s-1)););}const a=r.map(u=>({x:i.points[u].x,z:i.points[u].z,idx:u})),o=[0];for(let u=1;u<a.length;u++)o.push(o[u-1]+Math.hypot(a[u].x-a[u-1].x,a[u].z-a[u-1].z));let c=o[o.length-1];const l=n==="loop";l&&(c+=Math.hypot(a[0].x-a[a.length-1].x,a[0].z-a[a.length-1].z));const h=a.length;for(let u=0;u<h;u++){const d=l?(u-1+h)%h:Math.max(0,u-1),f=l?(u+1)%h:Math.min(h-1,u+1);let g=a[f].x-a[d].x,b=a[f].z-a[d].z;const m=Math.hypot(g,b)||1;a[u].tx=g/m,a[u].tz=b/m,a[u].lx=b/m,a[u].lz=-g/m,a[u].heading=Math.atan2(a[u].tx,a[u].tz)}return{pts:a,s:o,pathLen:c,closed:l,mode:n}}function Ir(i,e,t=0){const{pts:n,s,pathLen:r,closed:a}=i;let o=e;a?o=(o%r+r)%r:o=Pe(o,0,r-1e-4);const c=n.length;let l=0,h=c-1;for(;l<h;){const C=l+h+1>>1;s[C]<=o?l=C:h=C-1}const u=l,d=a?(u+1)%c:Math.min(c-1,u+1);let f=a&&d===0?r-s[u]:s[d]-s[u];f<1e-4&&(f=1e-4);const g=Pe((o-s[u])/f,0,1.2),b=n[u],m=n[d],p=pt(b.x,m.x,Math.min(g,1)),v=pt(b.z,m.z,Math.min(g,1));let _=pt(b.tx,m.tx,Math.min(g,1)),x=pt(b.tz,m.tz,Math.min(g,1));const S=Math.hypot(_,x)||1;_/=S,x/=S;const T=x,R=-_;return{x:p+T*t,z:v+R*t,heading:Math.atan2(_,x),tx:_,tz:x,lx:T,lz:R}}function ey(i,{vMax:e=40,aLat:t=8.2,aBrake:n=11}){const{pts:s,s:r,pathLen:a,closed:o}=i,c=s.length,l=new Float32Array(c);for(let d=0;d<c;d++){const f=o?(d-1+c)%c:Math.max(0,d-1),g=o?(d+1)%c:Math.min(c-1,d+1),b=Math.hypot(s[g].x-s[f].x,s[g].z-s[f].z),m=Math.abs(ei(s[f].heading,s[g].heading)),p=b>.1?m/b:0;l[d]=Math.min(e,Math.sqrt(t/Math.max(p,5e-4)))}const h=new Float32Array(c);for(let d=0;d<c;d++){const f=o?(d-1+c)%c:Math.max(0,d-1),g=o?(d+1)%c:Math.min(c-1,d+1);h[d]=Math.min(l[d],(l[f]+l[d]*2+l[g])/4+.15)}l.set(h);const u=o?3:1;for(let d=0;d<u;d++){for(let f=c-2;f>=0;f--){const g=Math.max(.5,r[f+1]-r[f]);l[f]=Math.min(l[f],Math.sqrt(l[f+1]*l[f+1]+2*n*g))}if(o){const f=Math.max(.5,a-r[c-1]);l[c-1]=Math.min(l[c-1],Math.sqrt(l[0]*l[0]+2*n*f))}}return l}function ty(i){const e={};for(const t of Sn){const n=i.routes[t.route],s=i.nearestOnRoute(t.route,t.startAnchor[0],t.startAnchor[1]);let r=null;t.endAnchor&&(r=i.nearestOnRoute(t.route,t.endAnchor[0],t.endAnchor[1]));let a,o=null;t.type==="circuit"?(a=yr(n,s.idx,null,"loop"),o=s.cum):t.type==="drift"?(a=yr(n,s.idx,r.idx,n.closed?"slice":"open"),o=r.cum):t.route==="hill"?(a=yr(n,s.idx,r.idx,"open"),o=r.cum):(a=yr(n,s.idx,r.idx,n.closed?"slice":"open"),o=r.cum);const c=n.closed;let l;t.type==="circuit"?l=n.length:c?l=Q1(o,s.cum,n.length):l=o-s.cum;const h=t.type==="circuit"?t.laps||2:1,u=l*h,d=t.type==="circuit"?a:yr(n,s.idx,r.idx,n.closed?"slice":"open"),f=t.type==="circuit"?38.5:41,g=t.rivals>0?ey(d,{vMax:f,aLat:8.4,aBrake:11.5}):null;e[t.id]={event:t,route:n,startInfo:s,endInfo:r,path:a,aiPath:d,speedProfile:g,startCum:s.cum,endCum:o,sliceLen:l,laps:h,totalLen:u,routeClosed:c,driftLen:a.pathLen,pathLen:a.pathLen}}return e}function ny(i,e){const{aiPath:t,speedProfile:n}=i;if(!n)return 35;const s=t.pts.length;let r=e;t.closed?r=(r%t.pathLen+t.pathLen)%t.pathLen:r=Pe(r,0,t.pathLen-.001);let a=0,o=s-1;for(;a<o;){const l=a+o+1>>1;t.s[l]<=r?a=l:o=l-1}const c=t.closed?(a+1)%s:Math.min(s-1,a+1);return Math.min(n[a],n[c])}const Bu=[{name:"Manon Dubois",route:"grand",start:.16,color:14236475,stripe:16117988,accent:1316380,pace:.9,lane:-1.7},{name:"Jules Bernard",route:"grand",start:.54,color:15118908,stripe:1710618,accent:1710618,pace:.84,lane:-1.6},{name:"Inès Petit",route:"circuit",start:.12,color:3116907,stripe:16117988,accent:1118481,pace:.88,lane:-1.5},{name:"Hugo Leroy",route:"grand",start:.82,color:8017609,stripe:16117988,accent:1118481,pace:.94,lane:-1.8}];class iy{constructor(e,t){this.scene=e,this.world=t,this.items=[],this.visible=!1;for(let n=0;n<Bu.length;n++){const s=Bu[n],r=t.routes[s.route];if(!r)continue;const a=new bo(e,{color:s.color,stripe:s.stripe,accent:s.accent,plate:`DH ${310+n*41} · FR`,model:"nocturne-street",simple:!0,isPlayer:!1});a.root.visible=!1,a.root.traverse(c=>{c.isMesh&&(c.castShadow=!1)});const o={name:s.name,route:r,vehicle:a,color:s.color,lane:s.lane,pace:s.pace,cum:r.length*s.start,lateral:s.lane,avoid:0,speed:13,wobble:n*1.9+.7,x:0,z:0,heading:0,steer:0,braking:!1,roll:0,spin:0};this.items.push(o),this._place(o,0,!0)}}setVisible(e){if(this.visible!==e){this.visible=e;for(const t of this.items)t.vehicle.root.visible=e}}update(e,t,n,s=0,r=null){if(this.visible)for(const a of this.items){const o=a.route,c=o.length,l=In(o,a.cum,a.lateral),h=In(o,a.cum+10,a.lateral),u=In(o,a.cum+30,a.lateral),d=ei(h.heading,u.heading),f=ei(l.heading,h.heading),g=Math.abs(d)/20;let b=Pe(Math.sqrt(6/Math.max(g,.0012)),10,30)*a.pace,m=0,p=!1;if(n){const x=n.x-l.x,S=n.z-l.z;if(Math.hypot(x,S)<14){const R=Math.sin(l.heading),C=Math.cos(l.heading),y=x*R+S*C,M=x*Math.cos(l.heading)-S*Math.sin(l.heading);y>-2&&y<15&&Math.abs(M)<4.4&&(m=M>=0?-2.5:2.5,y>0&&y<10&&Math.abs(M)<2.6&&(b=Math.min(b,Math.max(3.5,Math.abs(n.speed||0)*.55)),p=!0))}}if(r&&r.visible){const x=Math.sin(l.heading),S=Math.cos(l.heading);for(const T of r.items){const R=T.x-l.x,C=T.z-l.z;if(Math.abs(R)>26||Math.abs(C)>26)continue;const y=R*x+C*S;if(y<.5||y>24)continue;const M=R*Math.cos(l.heading)-C*Math.sin(l.heading);if(Math.abs(M)>3.4)continue;Math.abs(ei(l.heading,T.heading))>Math.PI/2?y<14&&(b=Math.min(b,Math.max(4,T.speed*.7)),p=!0):(b=Math.min(b,Math.max(3,T.speed*.9)),y<12&&(p=!0))}}a.braking=p,a.avoid=St(a.avoid,m,2.2,e);const v=a.lane+a.avoid+Math.sin(t*.45+a.wobble)*.22;a.lateral=St(a.lateral,v,1.5,e);const _=b>a.speed?4.2:8.5;if(a.speed+=Pe(b-a.speed,-_*e,_*e),a.cum+=a.speed*e,o.closed?a.cum=(a.cum%c+c)%c:a.cum=Pe(a.cum,0,c),a.steerTarget=Pe(f*1.6,-.5,.5),a.rollTarget=Pe(f*1.6,-.055,.055),this._place(a,e,!1,s),n){const x=a.x-n.x,S=a.z-n.z;a.vehicle.root.visible=this.visible&&x*x+S*S<550*550}}}_place(e,t,n,s=0){const r=In(e.route,e.cum,e.lateral),a=e.vehicle;e.x=r.x,e.z=r.z,e.heading=r.heading,a.root.position.set(r.x,it(r.x,r.z)+.03,r.z),a.root.rotation.y=r.heading,n||(e.roll=St(e.roll,e.rollTarget||0,4.5,t),e.steer=St(e.steer,e.steerTarget||0,6,t),e.spin+=e.speed/.35*t,e.spin>Math.PI*200&&(e.spin-=Math.PI*200));const o=a.model.body;o.rotation.z=e.roll;for(const l of a.model.wheels)l.front&&(l.pivot.rotation.y=e.steer),l.spin.rotation.x=e.spin;const c=a.model.mats;c.headMat.emissiveIntensity=5.2+s*3.8,c.drlMat.emissiveIntensity=6.5+s*2,c.tailMat.emissiveIntensity=e.braking?9+s*2:3.2+s*1.5,a.root.visible=this.visible}}const Hu=1.75,Gu=[{route:"grand",start:.08,dir:1,color:14672872,stripe:2435634,accent:2435634,pace:.9,plate:"DH 204 · FR"},{route:"grand",start:.36,dir:-1,color:9345963,stripe:1975341,accent:1975341,pace:.84,plate:"DH 417 · FR"},{route:"grand",start:.62,dir:1,color:9057344,stripe:15525850,accent:2759710,pace:.94,plate:"DH 532 · FR"},{route:"grand",start:.87,dir:-1,color:4612692,stripe:15131350,accent:1844255,pace:.8,plate:"DH 688 · FR"},{route:"circuit",start:.06,dir:1,color:13944226,stripe:3814184,accent:3814184,pace:.86,plate:"DH 731 · FR"},{route:"circuit",start:.56,dir:-1,color:6121592,stripe:14278115,accent:2106411,pace:.9,plate:"DH 846 · FR"}];class sy{constructor(e,t){this.scene=e,this.world=t,this.items=[],this.visible=!1;for(let n=0;n<Gu.length;n++){const s=Gu[n],r=t.routes[s.route];if(!r)continue;const a=new bo(e,{color:s.color,stripe:s.stripe,accent:s.accent,plate:s.plate,model:"nocturne-street",simple:!0,isPlayer:!1});a.root.visible=!1,a.root.traverse(h=>{h.isMesh&&(h.castShadow=!1)});const o=s.dir||1,c=o>0?-Hu:Hu,l={route:r,dir:o,vehicle:a,color:s.color,lane:c,pace:s.pace,cum:r.length*s.start,lateral:c,avoid:0,speed:10,wobble:n*1.7+.4,x:0,z:0,vx:0,vz:0,heading:0,steer:0,steerTarget:0,roll:0,rollTarget:0,braking:!1,spin:0,contactCooldown:0};this.items.push(l),this._place(l,0,!0)}}setVisible(e){if(this.visible!==e){this.visible=e;for(const t of this.items)t.vehicle.root.visible=e}}update(e,t,n,s=0,r=null){if(!this.visible)return;const a=[];if(n&&a.push({x:n.x,z:n.z,speed:Math.abs(n.speed||0),vx:n.vx||0,vz:n.vz||0}),r)for(const o of r.items)a.push({x:o.x,z:o.z,speed:o.speed,vx:o.speed*Math.sin(o.heading),vz:o.speed*Math.cos(o.heading)});for(const o of this.items)a.push({x:o.x,z:o.z,speed:o.speed,vx:o.vx,vz:o.vz,self:o});for(const o of this.items){o.contactCooldown=Math.max(0,(o.contactCooldown||0)-e);const c=o.route,l=c.length,h=o.dir,u=h<0?Math.PI:0,d=In(c,o.cum,o.lateral),f=In(c,o.cum+h*8,o.lateral),g=In(c,o.cum+h*26,o.lateral),b=d.heading+u,m=f.heading+u,p=g.heading+u,v=ei(p,m),_=ei(m,b),x=Math.abs(v)/18;let S=Pe(Math.sqrt(5.8/Math.max(x,.0012)),6.5,17.5)*o.pace,T=0,R=!1;const C=Math.sin(b),y=Math.cos(b),M=Math.cos(b),E=-Math.sin(b);for(const k of a){if(k.self===o)continue;const z=k.x-d.x,W=k.z-d.z;if(Math.abs(z)>22||Math.abs(W)>22)continue;const q=z*C+W*y;if(q<.6||q>20)continue;const I=z*M+W*E;if(!(Math.abs(I)>4.4))if(Math.abs(I)<2.9){const ee=(I>=0?-1:1)*h;T+=ee*1.7,q<6.5?(S=Math.min(S,Math.max(1.8,(k.speed||0)*.55)),R=!0):q<13?(S=Math.min(S,Math.max(3.2,(k.speed||0)*.88)),R=!0):q<18&&(S*=.84)}else q<10&&(T+=(I>=0?-1:1)*h*.55)}T=Pe(T,-1.7,1.7),o.braking=R,o.avoid=St(o.avoid,T,2.6,e);const N=o.lane+o.avoid+Math.sin(t*.42+o.wobble)*.16;o.lateral=Pe(St(o.lateral,N,1.8,e),-c.width/2+1.05,c.width/2-1.05);const U=S>o.speed?2.2:6.2;if(o.speed+=Pe(S-o.speed,-U*e,U*e),o.cum+=h*o.speed*e,c.closed?o.cum=(o.cum%l+l)%l:o.cum=Pe(o.cum,0,l),o.steerTarget=Pe(_*1.5,-.42,.42),o.rollTarget=Pe(_*1.4,-.05,.05),this._place(o,e,!1,s),n){const k=o.x-n.x,z=o.z-n.z;o.vehicle.root.visible=this.visible&&k*k+z*z<550*550}}}collidePlayer(e){if(!this.visible)return!1;let t=!1;for(const n of this.items){const s=e.x-n.x,r=e.z-n.z;if(Math.abs(s)>6||Math.abs(r)>6)continue;const a=n.heading,o=Math.sin(a),c=Math.cos(a),l=Math.cos(a),h=-Math.sin(a),u=s*o+r*c,d=s*l+r*h,f=2.45,g=1.12,b=f-Math.abs(u),m=g-Math.abs(d);if(b<=0||m<=0)continue;let p,v,_;if(m<b){const R=d>=0?1:-1;p=l*R,v=h*R,_=m}else{const R=u>=0?1:-1;p=o*R,v=c*R,_=b}e.x+=p*(_+.02),e.z+=v*(_+.02);const x=e.vx-n.vx,S=e.vz-n.vz,T=x*p+S*v;if(T<0&&n.contactCooldown<=0){const R=-1.22*T;e.vx+=p*R,e.vz+=v*R,e.vx*=.86,e.vz*=.86,n.speed*=.72,n.contactCooldown=.35,t=!0}}return t}_place(e,t,n,s=0){const r=In(e.route,e.cum,e.lateral),a=r.heading+(e.dir<0?Math.PI:0),o=e.vehicle;e.x=r.x,e.z=r.z,e.heading=a,e.vx=e.speed*Math.sin(a),e.vz=e.speed*Math.cos(a),o.root.position.set(r.x,it(r.x,r.z)+.03,r.z),o.root.rotation.y=a,n||(e.roll=St(e.roll,e.rollTarget||0,4.5,t),e.steer=St(e.steer,e.steerTarget||0,6,t),e.spin+=e.speed/.35*t,e.spin>Math.PI*200&&(e.spin-=Math.PI*200));const c=o.model.body;c.rotation.z=e.roll;for(const h of o.model.wheels)h.front&&(h.pivot.rotation.y=e.steer),h.spin.rotation.x=e.spin;const l=o.model.mats;l.headMat.emissiveIntensity=4.6+s*3.4,l.drlMat.emissiveIntensity=5.8+s*1.8,l.tailMat.emissiveIntensity=e.braking?7.6+s*1.8:2.6+s*1.2,l.reverseMat.emissiveIntensity=.15,o.root.visible=this.visible}}const Ce=i=>document.getElementById(i),Vu=i=>typeof window.matchMedia=="function"?window.matchMedia(i).matches:!1,hd=Vu("(pointer: coarse)")||(navigator.maxTouchPoints||0)>0&&Vu("(hover: none)"),ud=hd;hd&&document.documentElement.classList.add("touch-ui");const ot=(i,e)=>i&&i.classList.toggle("hidden",!e),wi=i=>Math.round(i).toLocaleString("en-US"),Jl={circuit:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4a8 8 0 1 0 8 8h-3a5 5 0 1 1-5-5V4Z" fill="currentColor"/></svg>',sprint:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h12l-4-4 1.6-1.6L20 12l-6.4 5.6L12 16l4-4H4Z" fill="currentColor"/></svg>',hill:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 19 10 6l4 7 2-3 5 9H3Z" fill="currentColor"/></svg>',drift:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 17c0-6 4-9 9-9 2 0 3 .4 4 1.2V6l3 3.6-3 3.6V10c-1-.7-2.3-1-4-1-3.6 0-6 2.3-6 8H5Z" fill="currentColor"/></svg>',speed:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4a8 8 0 0 0-8 8h2.2a5.8 5.8 0 0 1 11.6 0H20a8 8 0 0 0-8-8Zm.7 5.3-3.8 5.1a1.2 1.2 0 1 0 1.9 1.4l4.4-4.6-2.5-1.9Z" fill="currentColor"/></svg>'},ry={asphalt:"ASPHALT",gravel:"GRAVEL",grass:"GRASS",lavender:"LAVENDER",vineyard:"VINEYARD",field:"CROP FIELD",water:"WATER"},Wu=[{name:"Élodie Martin",color:14236475,stripe:16117988,accent:1842210},{name:"Luc Moreau",color:15118908,stripe:1842210,accent:1842210},{name:"Camille Laurent",color:3116907,stripe:16117988,accent:1118481},{name:"Théo Girard",color:8017609,stripe:16117988,accent:1118481}],O={loader:Ce("loader"),fatal:Ce("fatal"),hud:Ce("hud"),menu:Ce("menu"),speed:Ce("speed-val"),gear:Ce("gear-val"),rpm:Ce("rpm-val"),rpmArc:Ce("rpm-arc"),rpmTicks:Ce("rpm-ticks"),surface:Ce("surface-val"),region:Ce("region-name"),credits:Ce("credits-val"),freePanel:Ce("free-panel"),racePanel:Ce("race-panel"),eventHud:Ce("event-hud"),raceTag:Ce("race-tag"),raceName:Ce("race-name"),raceLap:Ce("race-lap"),raceTime:Ce("race-time"),nextEvent:Ce("next-event"),neDist:Ce("ne-dist"),neIcon:Ce("ne-icon"),neName:Ce("ne-name"),neTag:Ce("ne-tag"),neArrow:Ce("ne-arrow"),skillMult:Ce("skill-mult"),skillScore:Ce("skill-score"),skillSub:Ce("skill-sub"),skillChain:Ce("skill-chain"),leaderboard:Ce("leaderboard"),targets:Ce("targets"),minimap:Ce("minimap"),prompt:Ce("prompt"),promptEvent:Ce("prompt-event"),promptKey:Ce("prompt-key"),countdown:Ce("countdown"),toasts:Ce("toasts"),audioBtn:Ce("audio-btn"),mapBtn:Ce("map-btn"),startBtn:Ce("start-btn"),menuMapBtn:Ce("menu-map-btn"),weatherChip:Ce("weather-chip"),weatherIcon:Ce("weather-icon"),weatherName:Ce("weather-name"),weatherNext:Ce("weather-next"),mapOverlay:Ce("map-overlay"),mapClose:Ce("map-close"),eventList:Ce("event-list"),mapCanvas:Ce("map-canvas"),eventDetail:Ce("event-detail"),mapWrap:document.querySelector(".map-canvas-wrap"),pauseOverlay:Ce("pause-overlay"),resumeBtn:Ce("resume-btn"),restartBtn:Ce("restart-btn"),pauseMapBtn:Ce("pause-map-btn"),quitBtn:Ce("quit-event-btn"),resultsOverlay:Ce("results-overlay"),resultsKicker:Ce("results-kicker"),resultsTitle:Ce("results-title"),resultsMedal:Ce("results-medal"),resultsHeadline:Ce("results-headline"),resultStats:Ce("result-stats"),resultReward:Ce("result-reward"),resultContinue:Ce("result-continue"),resultRetry:Ce("result-retry"),resultMap:Ce("result-map"),touchLeft:Ce("touch-left"),touchRight:Ce("touch-right"),touchHandbrake:Ce("touch-handbrake"),touchBrake:Ce("touch-brake"),touchThrottle:Ce("touch-throttle")},ht=new K1,vn={keys:new Set,touch:{left:!1,right:!1,throttle:!1,brake:!1,handbrake:!1}},oe={mode:"loading",paused:!1,credits:12500,ready:!1,time:0,eventData:null,nearestEvent:null,regionName:""},_t={active:!1,chain:0,base:0,grace:0,bankedAt:-10,lastBanked:0,mult:1};let H=null,Rt=null,Ke=null,an=null,Qt=null,bi=null,Mn=null;const We={mode:0,yaw:0,pos:new D,look:new D,shake:0,orbit:.9,fov:58,snap:!0},pl=[{name:"Chase",dist:7.4,height:2.75,ahead:2.4,fov:58,side:0},{name:"Close",dist:5.3,height:2.05,ahead:1.8,fov:64,side:0},{name:"Hood",dist:0,height:0,ahead:0,fov:72,side:0}];function ml(i,e=!1){const t=O.countdown;t.textContent=i,t.classList.remove("hidden","go","pop"),e&&t.classList.add("go"),t.offsetWidth,t.classList.add("pop")}function $s(){O.countdown.classList.add("hidden"),O.countdown.classList.remove("pop")}function Ti(i,e="",t="#ffd24a",n=2600){const s=document.createElement("div");for(s.className="toast",s.style.setProperty("--accent",t),s.innerHTML=`<i></i><div><b>${i}</b>${e?`<span>${e}</span>`:""}</div>`,O.toasts.appendChild(s);O.toasts.children.length>4;)O.toasts.firstChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),380)},n)}function xi(){ht.ready||ht.init(),ht.resume()}const za=()=>new Promise(i=>requestAnimationFrame(()=>i()));async function ay(){try{const i=document.querySelector("#loader .loader-bar i");i&&(i.style.width="22%"),await za(),await za();const e=Ce("game-canvas"),t=new c_({canvas:e,antialias:!0,powerPreference:"high-performance",stencil:!1}),n=t.getContext(),s=n.getExtension("WEBGL_debug_renderer_info"),r=(s?n.getParameter(s.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER))||"",o=/SwiftShader|llvmpipe|Software/i.test(r)?1:Math.min(window.devicePixelRatio||1,1.5);t.setPixelRatio(o),t.setSize(window.innerWidth,window.innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=tf,t.toneMapping=Sl,t.toneMappingExposure=1.02,t.outputColorSpace=Gt,an=new Lf;const c=new on(52,window.innerWidth/window.innerHeight,.1,6e3);i&&(i.style.width="45%"),await za(),Rt=new a1(an,t),oe.eventData=ty(Rt),Qt=new Z1(Rt,an,t,{onChange:u=>{(oe.mode==="free"||oe.mode==="event"||oe.mode==="results")&&(Ti(`Weather · ${u.label}`,u.blurb,u.accent,3e3),ht.ready&&!ht.muted&&ht.beep(740,.18,.06,"sine"))},onLightning:()=>{ht.thunder()}}),i&&(i.style.width="78%"),await za(),await W1();const l=v_.player;Ke=new bo(an,{color:l.color,stripe:l.stripe,accent:l.accent,plate:l.plate,model:l.model,isPlayer:!0}),Ke.yOffset=.02,bi=new iy(an,Rt),Mn=new sy(an,Rt);const h=fd();Zs(h.x,h.z,h.heading,0,!0),Os=!!Rt.isSoftware,oy(t,an,c),Os&&_n.setPixelRatio(1),cy(),Ty(),Ly(),Oy(t,c),i&&(i.style.width="100%"),We.orbit=.9,md(0,!0),oe.mode="menu",oe.ready=!0,ot(O.menu,!0),ot(O.hud,!1),O.loader.classList.add("done"),setTimeout(()=>{O.loader.style.display="none"},700),Vy(t,an,c),window.__DH={game:oe,world:Rt,player:Ke,cam:We,renderer:t,scene:an,camera:c,startGame:ro,startEvent:$r,openMap:es,closeMap:Oi,togglePause:wd,goTo:(u,d,f=0)=>Zs(u,d,f,0,!0),tick:(u=1/60,d=1)=>{for(let f=0;f<d;f++)Td(u);bd(0),xd()},setWeather:(u,d=0)=>Qt.force(u,d),weather:Qt,ambientRacers:bi,traffic:Mn,toast:Ti,continueDriving:so,exitToFestival:gd,get race(){return H},get input(){return vn},get skill(){return _t},get software(){return Os},get composer(){return _n},get audio(){return ht}}}catch(i){console.error(i),O.fatal.textContent="Unable to start Driving Horizons: "+(i&&i.message?i.message:i),O.fatal.classList.remove("hidden"),O.loader.classList.add("done"),setTimeout(()=>{O.loader.style.display="none"},300)}}let _n=null,Xu=null;function oy(i,e,t){_n=new p_(i),_n.setPixelRatio(i.getPixelRatio()),_n.setSize(window.innerWidth,window.innerHeight),_n.addPass(new m_(e,t)),Xu=new Js(new le(window.innerWidth,window.innerHeight),.34,.55,.92),_n.addPass(Xu),_n.addPass(new b_)}let $l=[];function cy(){const i=Rt.textures.smoke;for(let e=0;e<42;e++){const t=new co({map:i,color:15920092,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),n=new Nl(t);n.visible=!1,n.frustumCulled=!1,an.add(n),$l.push({sp:n,mat:t,life:0,max:1,vel:new D,active:!1,grow:1})}}function ly(i,e,t,n,s,r,a){const o=$l.find(c=>!c.active);o&&(o.active=!0,o.life=0,o.max=.75+Math.random()*.5,o.sp.position.set(i+(Math.random()-.5)*.4,e,t+(Math.random()-.5)*.4),o.vel.set(n*.35+(Math.random()-.5)*1.4,.7+Math.random()*.9,s*.35+(Math.random()-.5)*1.4),o.mat.color.setHex(r),o.mat.opacity=.34*a,o.sp.scale.setScalar(.7+Math.random()*.4),o.grow=2.4+Math.random()*1.6,o.sp.visible=!0)}function Ls(i){for(const e of $l){if(!e.active)continue;e.life+=i;const t=e.life/e.max;if(t>=1){e.active=!1,e.sp.visible=!1;continue}e.sp.position.addScaledVector(e.vel,i),e.vel.multiplyScalar(1-1.2*i),e.sp.scale.setScalar(.7+t*e.grow),e.mat.opacity=Math.max(0,.34*(1-t)*(1-t*.4))}}function Zs(i,e,t,n=0,s=!0){if(Ke.physics.reset(i,e,t),n>0){const r=Ke.physics;r.vx=Math.sin(t)*n,r.vz=Math.cos(t)*n,r.speed=n,r.vLong=n}Ke.wheelSpin=0,Ke.sync(0,!0),s&&(We.yaw=t,We.snap=!0)}function fd(){const i=Rt.nearestOnRoute("grand",-120,185);return In(Rt.routes.grand,i.cum,-2.4)}function dd(i,e,t=null){let n=null;for(const s of mo){if(t&&s.id!==t)continue;const r=Rt.nearestOnRoute(s.id,i,e);(!n||r.dist<n.dist)&&(n={...r,routeId:s.id})}return n}function hy(){const i=H&&oe.mode==="event"?H.ev.route:null,e=dd(Ke.physics.x,Ke.physics.z,i);if(!e)return;const t=In(Rt.routes[e.routeId],e.cum,0),n=oe.mode==="free"?0:Math.min(18,Math.abs(Ke.physics.vLong)*.25);Zs(t.x,t.z,t.heading,n,!0),Ti("Back on the road",e.routeId==="hill"?"Route du Mont":e.routeId==="drive"?"Allée du Château":e.routeId==="circuit"?"Route des Lavandes":"Route de la Vallée","#4ad9ff",1600)}function pd(i,e){const t=Ke.physics,n=Rt.surfaceAtCar(t.x,t.z);Qt&&(n.grip=(n.grip??1)*Qt.grip);const s=__(t.x,t.z,1.5),r={gx:s.x/s.y,gz:s.z/s.y};t.step(i,e,n,r);const a=t.x-Ge.hub.x,o=t.z-Ge.hub.z,c=Math.hypot(a,o);if(c>Ge.driveRadius){const h=a/c,u=o/c;t.x=Ge.hub.x+h*Ge.driveRadius,t.z=Ge.hub.z+u*Ge.driveRadius;const d=t.vx*h+t.vz*u;d>0&&(t.vx-=h*d,t.vz-=u*d)}const l=Math.hypot(t.x-Ge.lake.x,t.z-Ge.lake.z);if(l<Ge.lake.radius-4){const h=Pe((Ge.lake.radius-4-l)/6,0,1);t.vx=pt(t.vx,0,h*.06),t.vz=pt(t.vz,0,h*.06)}return Mn&&Mn.collidePlayer(t),n}function uy(){const i=vn.keys,e=vn.touch,t=i.has("KeyW")||i.has("ArrowUp")||e.throttle?1:0,n=i.has("KeyS")||i.has("ArrowDown")||e.brake?1:0,s=i.has("KeyA")||i.has("ArrowLeft")||e.left?1:0,r=i.has("KeyD")||i.has("ArrowRight")||e.right?1:0,a=i.has("Space")||e.handbrake?1:0;return{throttle:t,brake:n,steer:r-s,handbrake:a}}const Fi={throttle:0,brake:0,steer:0,handbrake:0};function ju(i){const e=uy();Fi.throttle=e.throttle,Fi.brake=e.brake,Fi.steer=St(Fi.steer,e.steer,e.steer===0?12:9,i),Fi.handbrake=e.handbrake;const t=Math.max(1,Math.ceil(i/(1/120))),n=i/t;let s=null;for(let r=0;r<t;r++)s=pd(n,Fi);return Ke.sync(i),s||Ke.physics.surface}const fy=new D;new D;function md(i,e=!1){const t=Ke.physics;We.orbit+=i*.1;const n=.82+Math.sin(We.orbit*.7)*.22,s=7.9,r=it(t.x,t.z)+.7,a=t.x+Math.cos(n)*s,o=t.z+Math.sin(n)*s;let c=r+1.08+Math.sin(We.orbit*.5)*.12;c=Math.max(c,it(a,o)+.9),We.pos.set(a,c,o);const l=t.x-a,h=t.z-o,u=Math.hypot(l,h)||1,d=-h/u,f=l/u;We.look.set(t.x-d*2.1,r+.12,t.z-f*2.1),gl(i,46,e)}function Mr(i,e){const t=Ke.physics,n=pl[We.mode],s=it(t.x,t.z)+.14,r=t.speed,a=Pe(r/64,0,1);if(n.dist===0){const m=Math.sin(t.yaw),p=Math.cos(t.yaw);We.pos.set(t.x+m*.55,s+1.26-Math.abs(t.longAccel)*.001,t.z+p*.55),We.look.set(t.x+m*24,s+1,t.z+p*24),gl(i,n.fov+a*9,!0);return}let o=t.yaw;if(r>3.5){const m=Math.atan2(t.vx,t.vz);o=t.yaw+ei(t.yaw,m)*.42}e||(o=t.yaw),We.yaw+=ei(We.yaw,o)*(1-Math.exp(-i*(e?4.6:2.6)));const c=Math.sin(We.yaw),l=Math.cos(We.yaw),h=n.dist+a*1.35,u=n.height+a*.25;let d=t.x-c*h,f=t.z-l*h,g=s+u;const b=it(d,f);if(g<b+.95&&(g=b+.95),We.snap)We.pos.set(d,g,f),We.look.set(t.x+Math.sin(t.yaw)*n.ahead,s+1,t.z+Math.cos(t.yaw)*n.ahead),We.snap=!1;else{const m=1-Math.exp(-i*7.5);We.pos.x=pt(We.pos.x,d,m),We.pos.y=pt(We.pos.y,g,1-Math.exp(-i*5.5)),We.pos.z=pt(We.pos.z,f,m);const p=1-Math.exp(-i*9);We.look.x=pt(We.look.x,t.x+Math.sin(t.yaw)*n.ahead,p),We.look.y=pt(We.look.y,s+1,p),We.look.z=pt(We.look.z,t.z+Math.cos(t.yaw)*n.ahead,p)}gl(i,n.fov+a*9.5,!1)}function gl(i,e,t=!1){const n=un;if(!n)return;We.fov=t?e:St(We.fov,e,4.5,i),Math.abs(n.fov-We.fov)>.01&&(n.fov=We.fov,n.updateProjectionMatrix());const s=Ke.physics;let r=0,a=0;if(!t&&oe.mode!=="menu"){const c=.006+(Ke.physics.surface&&!Ke.physics.surface.onRoad?Pe(s.speed/40,0,1):0)*.035+Pe(s.speed/64,0,1)*.008;r=Math.sin(oe.time*47.3)*c,a=Math.cos(oe.time*39.1)*c*.8}n.position.set(We.pos.x+r,We.pos.y+a,We.pos.z),n.lookAt(We.look)}let un=null;function dy(i,e){const t=[],n=e.aiPath.closed;for(let s=0;s<i.rivals;s++){const r=Wu[s%Wu.length],a=new bo(an,{color:r.color,stripe:r.stripe,accent:r.accent,plate:`DH ${200+s*37} · FR`,simple:!0,isPlayer:!1});let o=0,c;n?(c=s%2===0?1.8:-1.8,o=-(7+s*7)):(c=[.4,2.4,4,-.8][s]??.4,o=0);const l={name:r.name,color:r.color,vehicle:a,dist:o,lateral:c,baseLateral:c,speed:0,finished:!1,finishTime:0,phase:s*1.7+.6,skill:.97+s*.012,steer:0,braking:!1};t.push(l),bl(l,e,0,!0)}return t}function bl(i,e,t,n=!1){const s=e.aiPath.closed?Math.sin(oe.time*.7+i.phase)*.55:0,r=i.lateral+s,a=Ir(e.aiPath,Math.max(0,i.dist),r);if(n&&i.dist<0){const f=Ir(e.aiPath,i.dist,r);a.x=f.x,a.z=f.z,a.heading=f.heading}const o=Ir(e.aiPath,Math.max(0,i.dist+5),r),c=ei(a.heading,o.heading),l=i.vehicle;l.root.position.set(a.x,it(a.x,a.z)+.03,a.z),l.root.rotation.y=a.heading;const h=l.model.body;h.rotation.z=St(h.rotation.z,Pe(c*.9,-.055,.055),5,t||1),i.steer=St(i.steer||0,Pe(c*2.4,-.55,.55),8,t||1),l.wheelSpin+=i.speed/.35*(t||0);for(const f of l.model.wheels)f.spin.rotation.x=l.wheelSpin,f.front&&(f.pivot.rotation.y=i.steer);const u=Qt?Qt.headlights:0,d=l.model.mats;d.tailMat.emissiveIntensity=i.braking?9+u*2:3.2+u*1.4,d.headMat.emissiveIntensity=5.2+u*3.8,d.drlMat.emissiveIntensity=6.5+u*2}function qu(i){if(!H||!H.rivals)return;const e=H.ed,t=e.totalLen;for(const n of H.rivals){if(n.finished){n.speed=St(n.speed,0,1.5,i),n.dist+=n.speed*i*.25,n.braking=!0,bl(n,e,i);continue}const s=H.playerDist-n.dist;let r=Pe(1+s*.0021,.9,1.055)*n.skill;Qt&&(r*=.92+.08*Qt.grip),H.phase==="finished"&&(r=.96);const a=ny(e,Math.max(0,n.dist))*r;n.braking=a<n.speed-.25;const o=a>n.speed?6:12.5;n.speed+=Pe(a-n.speed,-o*i,o*i),n.dist+=n.speed*i;const c=Ke.physics,l=Ir(e.aiPath,Math.max(0,n.dist),n.lateral),h=l.x-c.x,u=l.z-c.z;if(h*h+u*u<36&&Math.abs(n.lateral)<3.6){const f=-u*Math.cos(l.heading)+h*Math.sin(l.heading)>=0?1:-1;n.lateral=Pe(n.lateral-f*i*1.8,-3.8,3.8)}else n.lateral=St(n.lateral,n.baseLateral,1.2,i);n.dist>=t&&(n.finished=!0,n.finishTime=H.raceTime,n.dist=t),bl(n,e,i)}}function Zl(){if(!(!H||!H.rivals)){for(const i of H.rivals)an.remove(i.vehicle.root),i.vehicle.root.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material){const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t)n.dispose()}});H.rivals=null}}function py(i){if(i.targets){const e=t=>i.type==="speed"?`${t} km/h`:i.type==="hillclimb"?Jr(t):`${no(t)} pts`;return["gold","silver","bronze"].map(t=>`<div class="target-row ${t}" data-tier="${t}"><i></i><span class="tr-name">${t.toUpperCase()}</span><span class="tr-need">${e(i.targets[t])}</span><span class="tr-cur">—</span></div>`).join("")}return`
    <div class="target-row gold" data-tier="gold"><i></i><span class="tr-name">WIN</span><span class="tr-need">1st place</span><span class="tr-cur">—</span></div>
    <div class="target-row silver" data-tier="silver"><i></i><span class="tr-name">PODIUM</span><span class="tr-need">Top 3</span><span class="tr-cur">—</span></div>
    <div class="target-row bronze" data-tier="bronze"><i></i><span class="tr-name">FINISH</span><span class="tr-need">${i.type==="circuit"?i.laps+" laps":"Sprint"}</span><span class="tr-cur">—</span></div>`}function my(i,e){i.type;const t=i.rivals>0?-2.2:0;return In(e.route,e.startCum,t)}function $r(i){const e=Sn.find(r=>r.id===i);if(!e)return;const t=oe.eventData[e.id];H&&Zl(),_y(!0),xi(),ht.click(),oe.mode="event",oe.paused=!1,ot(O.menu,!1),ot(O.hud,!0),ot(O.resultsOverlay,!1),ot(O.pauseOverlay,!1),ot(O.freePanel,!1),ot(O.racePanel,!0),ot(O.eventHud,!0),O.prompt.classList.add("hidden"),Oi(!1,!0),H={ev:e,ed:t,phase:"countdown",countdownT:3,countdownLast:null,goT:0,raceTime:0,playerDist:0,lastCum:t.startCum,lapsDone:0,bestLap:null,lapStart:0,topSpeed:0,rivals:null,playerRank:null,playerFinishTime:null,finishDelay:0,resultsShown:!1,driftScore:0,driftStreak:0,driftCombo:1,driftGrace:0};const n=my(e,t),s=e.type==="speed"||e.type==="drift";Zs(n.x,n.z,n.heading,s?23:0,!0),e.rivals>0&&(H.rivals=dy(e,t)),O.raceTag.textContent=e.tag,O.raceTag.style.setProperty("--accent",e.accent),O.raceName.textContent=e.name,O.eventHud.style.setProperty("--accent",e.accent),O.racePanel.style.setProperty("--accent",e.accent),O.eventHud.classList.remove("hidden"),O.eventHud.style.display="",O.leaderboard.innerHTML="",O.leaderboard.classList.toggle("hidden",!(e.rivals>0)),O.targets.innerHTML=py(e),O.targets.dataset.event=e.id,H.uiAcc=0,H.countdownLast=3,ht.countdown(!1),_t.active=!1,_t.chain=0,_t.base=0,We.mode=0,We.yaw=n.heading,We.snap=!0,ml("3"),Ti(e.name,`${e.tag} · ${e.carClass}`,e.accent,2400)}function gy(i){if(H.countdownT-=i,H.countdownT<=0){H.phase="racing",H.raceTime=0,H.goT=.95,H.lastCum=Rt.nearestOnRoute(H.ev.route,Ke.physics.x,Ke.physics.z).cum,ml("GO!",!0),ht.countdown(!0),We.snap=!1;return}const e=Math.max(1,Math.ceil(H.countdownT));e!==H.countdownLast&&(H.countdownLast=e,ml(String(e)),ht.countdown(!1))}function by(){const i=Ke.physics,e=H.ed,t=Rt.nearestOnRoute(H.ev.route,i.x,i.z),n=e.route.length;let s=t.cum-H.lastCum;if(e.route.closed&&(s>n/2?s-=n:s<-n/2&&(s+=n)),H.lastCum=t.cum,Math.abs(s)<60&&(H.playerDist+=s),e.route.closed?H.playerDist=Pe(H.playerDist,0,e.totalLen):H.playerDist=Pe(H.playerDist,0,e.totalLen+80),H.ev.type==="circuit"){const r=Math.floor(H.playerDist/n+1e-6);if(r>H.lapsDone){const a=H.raceTime-H.lapStart;H.lapStart=H.raceTime,H.lapsDone=r,H.bestLap=H.bestLap==null?a:Math.min(H.bestLap,a),r<H.ev.laps&&(Ti(`LAP ${r+1} / ${H.ev.laps}`,`Lap time ${Fs(a)}`,H.ev.accent,2200),ht.beep(880,.12,.1,"triangle"))}}}function Yu(){H.phase="finished",H.playerFinishTime=H.raceTime,H.finishDelay=1.15,H.ev.rivals>0&&(H.playerRank=1+H.rivals.filter(i=>i.finished).length),$s(),(H.ev.type==="drift"||H.ev.type==="speed"||H.ev.type==="hillclimb")&&ht.success(),vn.keys.clear()}function xy(i,e){const t=i.targets;return t?i.type==="hillclimb"?e<=t.gold?{tier:"gold"}:e<=t.silver?{tier:"silver"}:e<=t.bronze?{tier:"bronze"}:{tier:null}:e>=t.gold?{tier:"gold"}:e>=t.silver?{tier:"silver"}:e>=t.bronze?{tier:"bronze"}:{tier:null}:{tier:null}}function xl(){return H?H.ev.type==="drift"?H.driftScore:H.ev.type==="speed"?H.raceTime>.25?H.ed.sliceLen/H.raceTime*3.6:0:H.ev.type==="hillclimb"?H.raceTime:0:0}function vy(){if(!H||H.resultsShown)return;H.resultsShown=!0,eh(Yr());const i=H.ev;oe.mode="results",oe.paused=!1,$s();let e=null,t=null,n="",s="",r="",a=0,o=[];if(i.rivals>0){t=Pe(H.playerRank||4,1,i.rivals+1),e=t===1?"gold":t===2?"silver":t===3?"bronze":null;const c=t===1?1:t===2?.7:t===3?.5:.3;a=Math.round(i.reward*c),n=t===1?"Victory in the valley.":t===2?"So close — second across the line.":t===3?"On the podium in Provence.":"Points finish — the podium slipped away.",s=String(t),r="PLACE",o.push(["FINISH TIME",Fs(H.playerFinishTime??H.raceTime)]),i.type==="circuit"&&H.bestLap!=null&&o.push(["BEST LAP",Fs(H.bestLap)]),o.push(["TOP SPEED",`${Math.round(H.topSpeed)} km/h`]),o.push(["GRID",`${t} of ${i.rivals+1}`])}else{const c=xl();e=xy(i,c).tier;const l=e==="gold"?1:e==="silver"?.7:e==="bronze"?.5:.25;if(a=Math.round(i.reward*l),s=e==="gold"?"I":e==="silver"?"II":e==="bronze"?"III":"—",r=e?e.toUpperCase():"FINISH",i.type==="hillclimb")n=e==="gold"?"The mountain bowed to you.":e==="silver"?"A strong climb up Ventoux.":e==="bronze"?"Bronze on the slopes.":"The mountain wins this time.",o.push(["CLIMB TIME",Fs(H.raceTime)]),o.push(["TOP SPEED",`${Math.round(H.topSpeed)} km/h`]),o.push(["GOLD TARGET",Jr(i.targets.gold)]);else if(i.type==="speed"){const h=xl();n=e==="gold"?"Flat out and flawless.":e==="silver"?"Quick, but there is more pace.":e==="bronze"?"Bronze through the speed zone.":"Not quick enough this run.",o.push(["AVERAGE SPEED",`${h.toFixed(1)} km/h`]),o.push(["TOP SPEED",`${Math.round(H.topSpeed)} km/h`]),o.push(["GOLD TARGET",`${i.targets.gold} km/h`])}else i.type==="drift"&&(n=e==="gold"?"Sideways and spectacular.":e==="silver"?"A stylish slide through the lavender.":e==="bronze"?"Bronze in the drift zone.":"More angle, more points next time.",o.push(["DRIFT SCORE",no(H.driftScore)]),o.push(["TOP SPEED",`${Math.round(H.topSpeed)} km/h`]),o.push(["GOLD TARGET",`${no(i.targets.gold)} pts`]))}oe.credits+=a,Ql(),O.resultsKicker.innerHTML=`<span class="tricolor"></span> ${e?e.toUpperCase()+" FINISH":"EVENT COMPLETE"} · ${i.tag}`,O.resultsTitle.textContent=i.name,O.resultsHeadline.textContent=n,O.resultsMedal.className="medal "+(e||"none"),O.resultsMedal.innerHTML=`<span class="medal-ring"></span><b>${s}</b><small>${r}</small>`,O.resultStats.innerHTML=o.map(([c,l])=>`<div class="rstat"><small>${c}</small><b>${l}</b></div>`).join(""),O.resultReward.innerHTML=a>0?`+ ${wi(a)} <small>CR</small>`:"No reward this run",O.resultRetry.textContent="Retry Event",ot(O.resultsOverlay,!0),ot(O.eventHud,!1),ot(O.racePanel,!1),ht.success(),Ti(e?`${e.toUpperCase()} · ${i.name}`:`${i.name} complete`,`+ ${wi(a)} CR`,i.accent,3200)}function _y(i=!1){ot(O.resultsOverlay,!1)}function so(){if(!H)return;if(Zl(),H=null,oe.mode="free",oe.paused=!1,ot(O.resultsOverlay,!1),ot(O.racePanel,!1),ot(O.eventHud,!1),ot(O.freePanel,!0),ot(O.hud,!0),$s(),!Ke.physics.surface||!Ke.physics.surface.onRoad){const e=dd(Ke.physics.x,Ke.physics.z,"grand");if(e&&e.dist>25){const t=In(Rt.routes[e.routeId],e.cum,0);Zs(t.x,t.z,t.heading,0,!0)}}const i=Ke.physics;i.vx*=.35,i.vz*=.35,ht.click()}function yy(){if(!H)return;const i=H.ev.id;ot(O.resultsOverlay,!1),$r(i)}function gd(){oe.paused=!1,ot(O.pauseOverlay,!1),H&&(Zl(),H=null),$s(),oe.mode="free",ot(O.resultsOverlay,!1),ot(O.eventHud,!1),ot(O.racePanel,!1),ot(O.freePanel,!0),ot(O.hud,!0);const i=fd();Zs(i.x,i.z,i.heading,0,!0),_t.active=!1,ht.click()}function ro(){oe.mode==="menu"&&(xi(),ht.click(),oe.mode="free",ot(O.menu,!1),ot(O.hud,!0),ot(O.freePanel,!0),We.mode=0,We.yaw=Ke.physics.yaw,We.snap=!0,_t.active=!1,Ti("Bienvenue en Vallée de Lumière",ud?"Free roam · drive to a glowing event marker and tap Enter, or open the map to pick a race":"Free roam · rival racers and local traffic are cruising the valley · drive to a glowing event marker and press E","#ffd24a",4600))}function Ku(){oe.mode!=="free"||oe.paused||Ye.open||oe.nearestEvent&&oe.nearestEvent.dist<19&&(xi(),$r(oe.nearestEvent.ev.id))}function My(i,e){const t=Ke.physics;if(t.drifting&&t.speed>7){_t.active=!0,_t.chain+=i,_t.grace=1.5;const s=Math.min(5,1+Math.floor(_t.chain/3.5)*.5);_t.mult=s;const r=e&&e.type==="asphalt"?1:.55;_t.base+=i*170*(.55+t.driftIntensity*1.25)*r}else if(_t.active&&(_t.grace-=i,_t.grace<=0)){const s=Math.round(_t.base*_t.mult);if(s>20){const r=Math.max(5,Math.round(s*.07));oe.credits+=r,_t.lastBanked=r,_t.bankedAt=oe.time,Ql(),Ti(`Skill chain +${wi(s)}`,`+ ${wi(r)} CR banked`,"#ffd24a",2400),ht.beep(1040,.12,.1,"triangle"),ht.beep(1320,.16,.08,"triangle")}_t.active=!1,_t.chain=0,_t.base=0,_t.mult=1}}function Sy(){return _t.base*_t.mult}function wy(){const i=Ke.physics;_t.active?(O.skillMult.textContent=`x${_t.mult.toFixed(1)}`,O.skillScore.textContent=wi(Sy()),O.skillSub.textContent="DRIFTING · HOLD THE ANGLE",O.skillChain.classList.add("active")):oe.time-_t.bankedAt<2.4?(O.skillMult.textContent="x1.0",O.skillScore.textContent="0",O.skillSub.textContent=`CHAIN BANKED · +${wi(_t.lastBanked)} CR`,O.skillChain.classList.remove("active")):(O.skillMult.textContent="x1.0",O.skillScore.textContent="0",O.skillSub.textContent="DRIFT TO BUILD A CHAIN",O.skillChain.classList.remove("active"));const e=oe.nearestEvent;if(e){const t=e.ev,n=e.dist;O.neDist.textContent=n>950?`${(n/1e3).toFixed(2)} km`:`${Math.round(n)} m`,O.neName.textContent=t.name,O.neTag.textContent=`${t.tag} · ${t.type==="circuit"?t.laps+" LAPS":t.type==="drift"?t.duration+" SEC":"SPRINT"}`,O.neIcon.innerHTML=Jl[t.icon]||"",O.neIcon.style.color=t.accent,O.neIcon.style.background=t.accent+"22",O.neIcon.style.borderColor=t.accent+"66",O.nextEvent.style.setProperty("--accent",t.accent);const s=Math.atan2(e.x-i.x,e.z-i.z),r=ei(i.yaw,s);O.neArrow.style.transform=`rotate(${r}rad)`,O.neArrow.style.color=t.accent}}const ss={},vl=(()=>{try{return O.rpmArc.getTotalLength()}catch{return 314.16}})();function Ty(){const i="http://www.w3.org/2000/svg";for(let s=0;s<=8;s++){const r=Math.PI-s/8*Math.PI,a=Math.cos(r),o=Math.sin(r),c=s%2===0,l=97,h=100-(c?11:7),u=document.createElementNS(i,"line");if(u.setAttribute("x1",130+a*l),u.setAttribute("y1",134-o*l),u.setAttribute("x2",130+a*h),u.setAttribute("y2",134-o*h),u.setAttribute("stroke",s>=7?"#ff5c4a":"rgba(255,255,255,0.42)"),u.setAttribute("stroke-width",c?1.8:1.1),O.rpmTicks.appendChild(u),c){const d=document.createElementNS(i,"text");d.setAttribute("x",130+a*79),d.setAttribute("y",134-o*79+3),d.setAttribute("text-anchor","middle"),d.setAttribute("font-size","9"),d.setAttribute("font-weight","700"),d.setAttribute("fill",s>=7?"#ff8b7a":"rgba(255,255,255,0.5)"),d.textContent=String(s),O.rpmTicks.appendChild(d)}}O.rpmArc.style.strokeDasharray=`${vl}`,O.rpmArc.style.strokeDashoffset=`${vl}`}function zn(i,e,t){ss[e]!==t&&(ss[e]=t,i.textContent=t)}let fc=0;function Ey(i=0){if(!Qt||!O.weatherChip)return;fc+=i;const e=Qt.getHud(),t=e.id+e.phase;if(ss.weatherKey!==t&&(ss.weatherKey=t,O.weatherName.textContent=e.label,O.weatherIcon.textContent=e.icon,O.weatherChip.dataset.state=e.id,O.weatherChip.classList.toggle("changing",e.phase==="transition"),O.weatherChip.title=e.blurb),fc>=.2||!ss.weatherNextText){fc=0;const n=Math.max(0,Math.ceil(e.timer)),s=e.phase==="transition"?"CHANGING…":e.auto?`AUTO · 0:${String(n).padStart(2,"0")}`:"MANUAL";ss.weatherNextText!==s&&(ss.weatherNextText=s,O.weatherNext.textContent=s)}}function Ql(){O.credits.textContent=wi(oe.credits)}function bd(i){Ey(i),O.hud.dataset.mode!==oe.mode&&(O.hud.dataset.mode=oe.mode);const e=Ke.physics,t=Math.max(0,Math.round(Math.abs(e.vLong)*3.6));zn(O.speed,"speed",String(t)),zn(O.gear,"gear",e.reverse?"R":String(e.gear)),zn(O.rpm,"rpm",String(Math.round(e.rpm)));const n=Pe((e.rpm-800)/7100,0,1);O.rpmArc.style.strokeDashoffset=`${vl*(1-n)}`;const s=Rt.surfaceAtCar(e.x,e.z);zn(O.surface,"surface",ry[s.type]||s.type.toUpperCase());const r=sd(e.x,e.z);if(r!==oe.regionName&&(oe.regionName=r,O.region.textContent=r),oe.mode==="free"){let a=null;for(const c of Sn){const l=Rt.eventStartInfo[c.id],h=Math.hypot(l.x-e.x,l.z-e.z);(!a||h<a.dist)&&(a={ev:c,dist:h,x:l.x,z:l.z})}oe.nearestEvent=a,a&&a.dist<19&&e.speed<9?(ot(O.prompt,!0),zn(O.promptEvent,"promptEvent",a.ev.name),O.prompt.style.setProperty("--accent",a.ev.accent)):ot(O.prompt,!1),wy()}else if(oe.mode==="event"&&H){const a=H.ev,o=Math.min(a.laps||1,H.lapsDone+1);a.type==="circuit"?zn(O.raceLap,"raceLap",`LAP ${o}/${a.laps}`):a.type==="drift"?zn(O.raceLap,"raceLap",`DRIFT · ${Math.max(0,Math.ceil(a.duration-H.raceTime))}s`):a.type==="hillclimb"?zn(O.raceLap,"raceLap","TIME ATTACK"):a.type==="speed"?zn(O.raceLap,"raceLap","SPEED ZONE"):zn(O.raceLap,"raceLap","SPRINT"),zn(O.raceTime,"raceTime",Fs(H.phase==="countdown"?0:H.raceTime)),H.uiAcc+=i,H.uiAcc>.12&&(H.uiAcc=0,Ay())}}function Ay(){if(!H)return;const i=H.ev;if(Ke.physics,O.targets.dataset.event===i.id)if(i.targets){const e=xl();O.targets.querySelectorAll(".target-row").forEach(n=>{const s=n.dataset.tier,r=i.targets[s];let a,o;i.type==="hillclimb"?(a=e>0&&e<=r,o=e>0?Jr(e):"—"):i.type==="speed"?(a=e>=r,o=e>0?`${e.toFixed(0)}`:"—"):(a=e>=r,o=wi(e)),n.classList.toggle("reached",a);const c=n.querySelector(".tr-cur");c.textContent!==o&&(c.textContent=o)})}else{const e=O.targets.querySelectorAll(".target-row"),t=H.phase==="finished"?H.playerRank||4:Ry(),n=t?`P${t}`:"—";e.forEach(s=>{const r=s.dataset.tier,a=r==="gold"?t===1:r==="silver"?t<=3:!0;s.classList.toggle("reached",a&&(H.phase==="finished"||r==="bronze"));const o=s.querySelector(".tr-cur");o.textContent!==n&&(o.textContent=n)})}if(H.rivals){const e=[{name:"YOU",isPlayer:!0,color:4905471,dist:H.playerDist,finished:H.phase==="finished",finishTime:H.playerFinishTime}];for(const s of H.rivals)e.push({name:s.name,isPlayer:!1,color:s.color,dist:s.dist,finished:s.finished,finishTime:s.finishTime});const t=s=>s.finished?H.ed.totalLen+1e5-s.finishTime:s.dist;e.sort((s,r)=>t(r)-t(s));const n=t(e[0]);O.leaderboard.innerHTML=e.map((s,r)=>{let a;s.finished?a=Fs(s.finishTime):r===0?a="LEADER":a=`+${Math.max(1,Math.round(n-t(s)))}m`;const o="#"+s.color.toString(16).padStart(6,"0");return`<div class="lb-row${s.isPlayer?" me":""}"><span class="lb-pos">${r+1}</span><i class="lb-dot" style="background:${o}"></i><span class="lb-name">${s.name}</span><span class="lb-gap">${a}</span></div>`}).join("")}}function Ry(){if(!H||!H.rivals)return H&&H.playerRank?H.playerRank:1;let i=0;for(const e of H.rivals)(e.finished||e.dist>H.playerDist)&&i++;return 1+i}const Cy=O.minimap.getContext("2d"),Dr={size:300,radius:142,scale:.42};O.minimap.width=Dr.size;O.minimap.height=Dr.size;let dc=0;function xd(){const i=Cy,e=Dr.size,t=e/2,n=e/2,s=Dr.radius,r=Dr.scale,a=Ke.physics;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,e,e),i.save(),i.beginPath(),i.arc(t,n,s,0,Ht),i.clip(),i.fillStyle="rgba(11, 21, 40, 0.96)",i.fillRect(0,0,e,e),i.beginPath(),i.arc(t,n,s*.82,0,Ht),i.fillStyle="rgba(26, 42, 70, 0.45)",i.fill(),i.translate(t,n),i.scale(r,r),i.translate(-a.x,-a.z);const o=s/r+20;for(const l of Qn)Math.abs(l.x-a.x)>o+l.w||Math.abs(l.z-a.z)>o+l.d||(i.save(),i.translate(l.x,l.z),i.rotate(-l.rot),i.fillStyle=l.type==="lavender"?"rgba(150,110,235,0.24)":l.type==="vineyard"?"rgba(130,170,80,0.22)":"rgba(240,200,70,0.22)",i.fillRect(-l.w/2,-l.d/2,l.w,l.d),i.restore());i.beginPath(),i.arc(Ge.lake.x,Ge.lake.z,Ge.lake.radius,0,Ht),i.fillStyle="rgba(70,150,200,0.35)",i.fill();const c=mo;i.lineJoin="round",i.lineCap="round";for(const l of c){const h=Rt.routes[l.id];Math.hypot((l.closed,0),0),i.beginPath();const u=h.count;for(let d=0;d<=u;d+=3){const f=d%u,g=h.points[f];d===0?i.moveTo(g.x,g.z):i.lineTo(g.x,g.z)}l.closed&&i.closePath(),i.strokeStyle="rgba(6,10,18,0.95)",i.lineWidth=(l.width+3)/r*.95,i.stroke(),i.strokeStyle=l.surface==="gravel"?"#b49d78":"#e2d3b3",i.lineWidth=l.width/r*.62,i.stroke()}if(H){const l=H.ev,h=H.ed;i.beginPath();const u=h.aiPath.pts;for(let d=0;d<u.length;d+=2)d===0?i.moveTo(u[d].x,u[d].z):i.lineTo(u[d].x,u[d].z);h.aiPath.closed&&i.closePath(),i.strokeStyle=l.accent,i.lineWidth=5/r,i.globalAlpha=.85,i.stroke(),i.globalAlpha=1}for(const l of Sn){const h=Rt.eventStartInfo[l.id],u=h.x-a.x,d=h.z-a.z,f=Math.hypot(u,d);if(f>o){const m=o*.86/f,p=a.x+u*m,v=a.z+d*m;i.beginPath(),i.arc(p,v,9/r,0,Ht),i.fillStyle=l.accent+"88",i.fill();continue}if(H&&H.ev.id===l.id)continue;const g=13/r;i.beginPath(),i.arc(h.x,h.z,g,0,Ht),i.fillStyle=l.accent,i.fill(),i.strokeStyle="rgba(8,12,22,0.9)",i.lineWidth=2.5/r,i.stroke(),i.fillStyle="#0a1020",i.font=`800 ${13/r}px Manrope, sans-serif`,i.textAlign="center",i.textBaseline="middle";const b=l.type==="hillclimb"?"▲":l.type==="speed"?"»":l.type==="drift"?"◇":l.type==="circuit"?"○":"➤";i.fillText(b,h.x,h.z+1/r)}if(H&&H.rivals)for(const l of H.rivals){const h=Ir(H.ed.aiPath,Math.max(0,l.dist),l.lateral);Math.hypot(h.x-a.x,h.z-a.z)>o||(i.beginPath(),i.arc(h.x,h.z,11/r,0,Ht),i.fillStyle="#"+l.color.toString(16).padStart(6,"0"),i.fill(),i.strokeStyle="rgba(255,255,255,0.7)",i.lineWidth=2/r,i.stroke())}if(bi&&bi.visible)for(const l of bi.items)Math.hypot(l.x-a.x,l.z-a.z)>o||(i.beginPath(),i.arc(l.x,l.z,8/r,0,Ht),i.fillStyle="#"+l.color.toString(16).padStart(6,"0"),i.fill(),i.strokeStyle="rgba(255,255,255,0.65)",i.lineWidth=1.6/r,i.stroke());if(Mn&&Mn.visible)for(const l of Mn.items)Math.hypot(l.x-a.x,l.z-a.z)>o||(i.beginPath(),i.arc(l.x,l.z,6/r,0,Ht),i.fillStyle="#"+l.color.toString(16).padStart(6,"0"),i.fill(),i.strokeStyle="rgba(255,255,255,0.8)",i.lineWidth=1.4/r,i.stroke());i.restore(),i.save(),i.translate(t,n),i.rotate(Math.PI-a.yaw),i.beginPath(),i.moveTo(0,-14),i.lineTo(9,10),i.lineTo(0,5),i.lineTo(-9,10),i.closePath(),i.fillStyle="#4ad9ff",i.fill(),i.strokeStyle="#ffffff",i.lineWidth=2,i.stroke(),i.restore(),i.beginPath(),i.arc(t,n,s-3,0,Ht),i.strokeStyle="rgba(255,255,255,0.12)",i.lineWidth=2,i.stroke()}const Ye={open:!1,selected:Sn[0].id,pins:[],transform:null,dpr:1,w:0,h:0,pausedGame:!1,returnToResults:!1},Py=O.mapCanvas.getContext("2d");function Ly(){O.eventList.innerHTML=Sn.map(i=>{const e=i.type==="circuit"?`${i.laps} laps · ${i.carClass}`:i.type==="drift"?`${i.duration}s · ${i.carClass}`:i.type==="hillclimb"?`${i.carClass} · ${i.targets?"Gold "+Jr(i.targets.gold):""}`:i.type==="speed"?`${i.carClass} · Gold ${i.targets.gold} km/h`:`${i.carClass} · Sprint`;return`<button class="ev-card" data-id="${i.id}" style="--accent:${i.accent}">
      <span class="ev-ico">${Jl[i.icon]||""}</span>
      <span class="ev-body"><span class="ev-tag">${i.tag}</span><b>${i.name}</b><small>${e}</small></span>
      <span class="ev-arrow"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </button>`}).join("")}function vd(){for(const i of O.eventList.children)i.classList.toggle("selected",i.dataset.id===Ye.selected)}function Iy(i){if(!i.targets)return"";const e=t=>i.type==="speed"?`${t} km/h`:i.type==="hillclimb"?Jr(t):`${no(t)} pts`;return["gold","silver","bronze"].map(t=>`<div class="ed-target ${t}"><i></i><span>${t.toUpperCase()}</span><b>${e(i.targets[t])}</b></div>`).join("")}function _d(){const i=Sn.find(s=>s.id===Ye.selected)||Sn[0],e=oe.eventData[i.id],t=((i.type==="circuit"?e.sliceLen*i.laps:e.sliceLen)/1e3).toFixed(1);O.eventDetail.style.setProperty("--accent",i.accent),O.eventDetail.innerHTML=`
    <div class="ed-top">
      <span class="ed-icon">${Jl[i.icon]||""}</span>
      <div><div class="ed-tag">${i.tag}</div><h3>${i.name}</h3></div>
    </div>
    <p class="ed-desc">${i.desc}</p>
    <div class="ed-meta">
      <div><small>CLASS</small><b>${i.carClass}</b></div>
      <div><small>ROUTE</small><b>${t} km</b></div>
      <div><small>REWARD</small><b>${wi(i.reward)} CR</b></div>
    </div>
    ${i.targets?`<div class="ed-targets-head">MEDAL TARGETS</div><div class="ed-targets">${Iy(i)}</div>`:`<div class="ed-targets-head">GRID</div><div class="ed-grid-note">${i.rivals} rivals · ${i.type==="circuit"?i.laps+" laps":"point to point"} · finish on the podium for the full reward</div>`}
    <div class="ed-route-name"><i></i>${e.route.name}</div>
    <button class="btn-primary ed-enter" id="ed-enter"><span>Enter Event</span><svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12h12m-5-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  `;const n=document.getElementById("ed-enter");n&&n.addEventListener("click",()=>{xi(),ht.click(),yd(i.id)})}function _l(i){Ye.selected=i,vd(),_d(),xo()}function es(){Ye.open||(eh(Yr()),Ye.open=!0,oe.mode==="results"?(Ye.returnToResults=!0,ot(O.resultsOverlay,!1)):Ye.returnToResults=!1,Ye.pausedGame=!1,(oe.mode==="event"||oe.mode==="free")&&(oe.paused||(Ye.pausedGame=!0,oe.paused=!0)),oe.mode==="free"&&oe.nearestEvent&&(Ye.selected=oe.nearestEvent.ev.id),ot(O.mapOverlay,!0),vd(),_d(),requestAnimationFrame(()=>{Md(),xo()}))}function Oi(i=!0,e=!1){Ye.open&&(Ye.open=!1,ot(O.mapOverlay,!1),Ye.pausedGame&&(Ye.pausedGame=!1,(oe.mode==="event"||oe.mode==="free")&&!document.querySelector("#pause-overlay:not(.hidden)")&&(oe.paused=!1)),i&&Ye.returnToResults&&oe.mode==="results"&&ot(O.resultsOverlay,!0),Ye.returnToResults=!1,e||ht.click())}function yd(i){Ye.returnToResults=!1,Oi(!1,!0),ot(O.resultsOverlay,!1),oe.mode==="menu"&&ro(),(oe.mode==="results"||H&&H.phase==="finished")&&so(),oe.paused&&(oe.paused=!1,ot(O.pauseOverlay,!1)),$r(i)}function Md(){const e=O.mapWrap.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,2);Ye.dpr=t,Ye.w=Math.max(200,e.width),Ye.h=Math.max(200,e.height),O.mapCanvas.width=Math.round(Ye.w*t),O.mapCanvas.height=Math.round(Ye.h*t),O.mapCanvas.style.width=Ye.w+"px",O.mapCanvas.style.height=Ye.h+"px"}const $n={minX:-600,maxX:700,minZ:-900,maxZ:380},Ju={"lavender-circuit":[-84,36],"village-sprint":[66,48],"vineyard-rush":[14,66],"mont-ventoux":[74,-32],"lavender-drift":[-76,-14],"vallee-speed":[84,6]};function Dy(){const i=Ye.w,e=Ye.h,t=34,n=$n.maxX-$n.minX,s=$n.maxZ-$n.minZ,r=(i-t*2)/n,a=(e-t*2)/s,o=Math.min(r,a),c=(i-n*o)/2-$n.minX*o,l=(e-s*o)/2-$n.minZ*o;return{sc:o,ox:c,oy:l}}function xo(){if(!Ye.open||!Ye.w)return;const i=Py,e=Ye.dpr,t=Ye.w,n=Ye.h;i.setTransform(e,0,0,e,0,0),i.clearRect(0,0,t,n);const{sc:s,ox:r,oy:a}=Dy();Ye.transform={sc:s,ox:r,oy:a};const o=f=>r+f*s,c=f=>a+f*s,l=i.createLinearGradient(0,0,t,n);l.addColorStop(0,"#0a1324"),l.addColorStop(.55,"#0e1c31"),l.addColorStop(1,"#0a1426"),i.fillStyle=l,i.fillRect(0,0,t,n),i.strokeStyle="rgba(120,160,220,0.055)",i.lineWidth=1;for(let f=-600;f<=800;f+=200)i.beginPath(),i.moveTo(o(f),c($n.minZ)),i.lineTo(o(f),c($n.maxZ)),i.stroke();for(let f=-800;f<=600;f+=200)i.beginPath(),i.moveTo(o($n.minX),c(f)),i.lineTo(o($n.maxX),c(f)),i.stroke();const h=(f,g,b,m)=>{const p=i.createRadialGradient(o(f),c(g),0,o(f),c(g),b*s);p.addColorStop(0,m),p.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=p,i.beginPath(),i.arc(o(f),c(g),b*s,0,Ht),i.fill()};h(-15,28,330,"rgba(70,120,100,0.18)"),h(-350,62,260,"rgba(140,100,230,0.2)"),h(306,48,240,"rgba(120,160,60,0.16)"),h(30,-760,330,"rgba(120,130,150,0.2)"),h(-312,-352,160,"rgba(200,160,90,0.16)"),i.strokeStyle="rgba(160,180,210,0.12)",i.lineWidth=1.2;for(let f=0;f<4;f++)i.beginPath(),i.ellipse(o(30),c(-760),(110+f*70)*s,(80+f*48)*s,-.12,0,Ht),i.stroke();i.beginPath(),i.arc(o(Ge.lake.x),c(Ge.lake.z),Ge.lake.radius*s,0,Ht),i.fillStyle="rgba(50,130,180,0.5)",i.fill(),i.strokeStyle="rgba(130,210,255,0.55)",i.lineWidth=1.5,i.stroke();for(const f of Qn){i.save(),i.translate(o(f.x),c(f.z)),i.rotate(-f.rot),i.fillStyle=f.type==="lavender"?"rgba(150,110,235,0.34)":f.type==="vineyard"?"rgba(130,175,75,0.3)":"rgba(240,200,70,0.3)",i.strokeStyle=f.type==="lavender"?"rgba(180,140,255,0.65)":f.type==="vineyard"?"rgba(160,210,100,0.6)":"rgba(255,220,100,0.65)",i.lineWidth=1.2;const g=f.w*s,b=f.d*s;i.beginPath(),i.roundRect(-g/2,-b/2,g,b,6),i.fill(),i.stroke(),i.fillStyle="rgba(255,255,255,0.55)",i.font="700 10px Manrope, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(f.type==="lavender"?"LAVENDER":f.type==="vineyard"?"VINEYARD":"SUNFLOWERS",0,0),i.restore()}{const f=Ge.village;i.beginPath(),i.arc(o(f.x),c(f.z),f.radius*s,0,Ht),i.fillStyle="rgba(240,190,130,0.12)",i.fill(),i.setLineDash([4,4]),i.strokeStyle="rgba(240,200,150,0.4)",i.lineWidth=1.2,i.stroke(),i.setLineDash([])}i.lineJoin="round",i.lineCap="round";for(const f of mo){const g=Rt.routes[f.id];i.beginPath();for(let b=0;b<g.count;b++){const m=g.points[b];b===0?i.moveTo(o(m.x),c(m.z)):i.lineTo(o(m.x),c(m.z))}f.closed&&i.closePath(),i.strokeStyle="rgba(5,9,17,0.95)",i.lineWidth=Math.max(8,f.width*s*1.3),i.stroke(),i.strokeStyle=f.surface==="gravel"?"#c2a982":"#eddcc0",i.lineWidth=Math.max(4.5,f.width*s*.78),i.stroke()}const u=Sn.find(f=>f.id===Ye.selected);if(u){const f=oe.eventData[u.id],g=f.aiPath.pts;i.beginPath();for(let b=0;b<g.length;b++)b===0?i.moveTo(o(g[b].x),c(g[b].z)):i.lineTo(o(g[b].x),c(g[b].z));f.aiPath.closed&&i.closePath(),i.strokeStyle=u.accent,i.lineWidth=3.2,i.globalAlpha=.92,i.setLineDash([10,7]),i.shadowColor=u.accent,i.shadowBlur=10,i.stroke(),i.setLineDash([]),i.shadowBlur=0,i.globalAlpha=1}i.textAlign="center",i.textBaseline="middle";const d=(f,g,b,m="rgba(255,255,255,0.42)",p=10.5,v=800,_=0)=>{i.font=`${v} ${p}px Manrope, sans-serif`,i.lineWidth=3,i.strokeStyle="rgba(6,11,20,0.75)",i.strokeText(f,o(g),c(b)+_),i.fillStyle=m,i.fillText(f,o(g),c(b)+_)};for(const f of nd){const g={"Festival de la Lumière":[0,26],"Plateau de Lavande":[-20,0],"Clos des Lumières":[24,-4],"Lumière-sur-Vallée":[30,6],"Château d’Aurore":[-6,-20],"Lac des Reflets":[4,22],"Mont Ventoux":[0,-28]}[f.name]||[0,0];d(f.name.toUpperCase(),f.x+g[0]/s,f.z+g[1]/s,"rgba(255,255,255,0.34)",9.5,800,0)}if(Mn&&oe.mode==="free")for(const f of Mn.items)i.beginPath(),i.arc(o(f.x),c(f.z),4,0,Ht),i.fillStyle="#"+f.color.toString(16).padStart(6,"0"),i.fill(),i.strokeStyle="rgba(8,12,22,0.85)",i.lineWidth=1.4,i.stroke();Ye.pins=[];for(const f of Sn){const g=Rt.eventStartInfo[f.id],b=o(g.x),m=c(g.z);Ye.pins.push({id:f.id,x:b,y:m});const p=Ye.selected===f.id,v=Ju[f.id]||[0,32],_=Pe(b+v[0],72,t-72),x=Pe(m+v[1],20,n-20);i.beginPath(),i.moveTo(b,m),i.lineTo(_,x),i.strokeStyle=p?f.accent:"rgba(255,255,255,0.22)",i.lineWidth=p?1.6:1,i.stroke(),p&&(i.beginPath(),i.arc(b,m,22,0,Ht),i.strokeStyle=f.accent,i.lineWidth=2,i.globalAlpha=.75,i.stroke(),i.globalAlpha=1),i.beginPath(),i.arc(b,m,p?15:12,0,Ht),i.fillStyle=f.accent,p&&(i.shadowColor=f.accent,i.shadowBlur=18),i.fill(),i.shadowBlur=0,i.strokeStyle="#0a1020",i.lineWidth=2.5,i.stroke(),i.fillStyle="#0a1020",i.font="800 12.5px Manrope, sans-serif",i.textAlign="center",i.textBaseline="middle";const S=f.type==="hillclimb"?"▲":f.type==="speed"?"»":f.type==="drift"?"◇":f.type==="circuit"?"○":"➤";i.fillText(S,b,m+1)}for(const f of Sn){const g=Rt.eventStartInfo[f.id],b=o(g.x),m=c(g.z),p=Ye.selected===f.id,v=Ju[f.id]||[0,32],_=Pe(b+v[0],72,t-72),x=Pe(m+v[1],20,n-20);i.font=`800 ${p?10.5:9.5}px Manrope, sans-serif`;const S=i.measureText(f.name.toUpperCase()).width+14;i.fillStyle=p?"rgba(8,14,28,0.95)":"rgba(8,14,28,0.82)",i.beginPath(),i.roundRect(_-S/2,x-9.5,S,19,6),i.fill(),i.strokeStyle=p?f.accent:"rgba(255,255,255,0.16)",i.lineWidth=p?1.4:1,i.stroke(),i.fillStyle=p?"#fff":"rgba(255,255,255,0.84)",i.fillText(f.name.toUpperCase(),_,x+.5)}{const f=Ke.physics,g=o(f.x),b=c(f.z);i.save(),i.translate(g,b),i.rotate(Math.PI-f.yaw),i.beginPath(),i.moveTo(0,-12),i.lineTo(8,8),i.lineTo(0,4),i.lineTo(-8,8),i.closePath(),i.fillStyle="#ffffff",i.shadowColor="#4ad9ff",i.shadowBlur=14,i.fill(),i.shadowBlur=0,i.strokeStyle="#0a1020",i.lineWidth=2,i.stroke(),i.restore()}}function Ny(i){const e=O.mapCanvas.getBoundingClientRect(),t=i.clientX-e.left,n=i.clientY-e.top;let s=null;for(const r of Ye.pins){const a=Math.hypot(r.x-t,r.y-n);a<26&&(!s||a<s.d)&&(s={id:r.id,d:a})}s&&(_l(s.id),ht.click())}function Uy(){if(oe.paused||oe.mode==="menu"||oe.mode==="results"||Ye.open)return;eh(Yr()),oe.paused=!0;const i=oe.mode==="event"&&H&&H.phase!=="finished";O.restartBtn.disabled=!i,O.restartBtn.style.display=i?"":"none",O.quitBtn.style.display=i?"":"none",ot(O.pauseOverlay,!0),ht.beep(440,.08,.06,"triangle")}function Sd(){oe.paused&&(oe.paused=!1,ot(O.pauseOverlay,!1))}function wd(){oe.paused?Sd():Uy()}function Fy(){if(!H)return;const i=H.ev.id;oe.paused=!1,ot(O.pauseOverlay,!1),$r(i)}function ky(){oe.paused=!1,ot(O.pauseOverlay,!1),gd()}function Oy(i,e){un=e;const t=()=>{xi(),window.removeEventListener("pointerdown",t),window.removeEventListener("keydown",t)};window.addEventListener("pointerdown",t),window.addEventListener("keydown",t),window.addEventListener("keydown",s=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&s.preventDefault(),!s.repeat){if(vn.keys.add(s.code),s.code==="KeyV"){$u();return}if(s.code==="KeyM"){Ye.open?Oi():oe.paused||es();return}if(s.code==="Escape"){if(Ye.open){Oi();return}if(oe.mode==="menu")return;if(oe.mode==="results"){so();return}wd();return}if(!(oe.paused||Ye.open)){if(oe.mode==="menu"){(s.code==="Enter"||s.code==="NumpadEnter")&&ro();return}if(s.code==="KeyC"){We.mode=(We.mode+1)%pl.length,We.snap=!0,Ti(`Camera · ${pl[We.mode].name}`,"","#4ad9ff",1200),ht.click();return}if(s.code==="KeyR"){hy();return}if(s.code==="KeyE"){Ku();return}}}}),window.addEventListener("keyup",s=>vn.keys.delete(s.code)),window.addEventListener("blur",()=>{vn.keys.clear(),Yr()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(vn.keys.clear(),Yr())});const n=(s,r)=>{if(!s)return;const a=c=>{c.preventDefault(),vn.touch[r]=!0,s.classList.add("pressed"),xi();try{s.setPointerCapture(c.pointerId)}catch{}},o=c=>{vn.touch[r]=!1,s.classList.remove("pressed")};s.addEventListener("pointerdown",a),s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("lostpointercapture",o),s.addEventListener("contextmenu",c=>c.preventDefault())};n(O.touchLeft,"left"),n(O.touchRight,"right"),n(O.touchThrottle,"throttle"),n(O.touchBrake,"brake"),n(O.touchHandbrake,"handbrake");for(const s of[O.mapOverlay,O.pauseOverlay,O.resultsOverlay])for(const r of["pointerdown","pointerup","click"])s.addEventListener(r,a=>{performance.now()<Ka&&(a.stopPropagation(),a.preventDefault())},!0);ud&&O.promptKey&&(O.promptKey.textContent="GO"),O.prompt.addEventListener("click",Ku),O.startBtn.addEventListener("click",()=>{ro()}),O.menuMapBtn.addEventListener("click",()=>{xi(),ht.click(),es()}),O.mapBtn.addEventListener("click",()=>{Ye.open?Oi():es()}),O.audioBtn.addEventListener("click",$u),O.mapClose.addEventListener("click",()=>Oi()),O.mapOverlay.addEventListener("pointerdown",s=>{s.target===O.mapOverlay&&Oi()}),O.mapCanvas.addEventListener("click",Ny),O.eventList.addEventListener("click",s=>{const r=s.target.closest(".ev-card");r&&(xi(),ht.click(),_l(r.dataset.id))}),O.eventList.addEventListener("dblclick",s=>{const r=s.target.closest(".ev-card");r&&yd(r.dataset.id)}),O.nextEvent.addEventListener("click",()=>{oe.mode!=="free"||oe.paused||(es(),oe.nearestEvent&&_l(oe.nearestEvent.ev.id),ht.click())}),O.resumeBtn.addEventListener("click",Sd),O.restartBtn.addEventListener("click",Fy),O.pauseMapBtn.addEventListener("click",()=>{ot(O.pauseOverlay,!1),oe.paused=!1,es()}),O.quitBtn.addEventListener("click",ky),O.resultContinue.addEventListener("click",()=>{so(),ht.click()}),O.resultRetry.addEventListener("click",()=>{yy()}),O.resultMap.addEventListener("click",()=>{ht.click(),es()}),window.addEventListener("resize",Sr),window.addEventListener("orientationchange",()=>{Sr(),setTimeout(Sr,120),setTimeout(Sr,450)}),window.visualViewport&&window.visualViewport.addEventListener("resize",Sr)}function Yr(){let i=!1;for(const e of Object.keys(vn.touch))vn.touch[e]&&(i=!0),vn.touch[e]=!1;for(const e of[O.touchLeft,O.touchRight,O.touchThrottle,O.touchBrake,O.touchHandbrake])e&&e.classList.remove("pressed");return i}let Ka=0;function eh(i){if(!i)return;Ka=performance.now()+450;const e=()=>{Ka=Math.max(Ka,performance.now()+220),window.removeEventListener("pointerup",e,!0),window.removeEventListener("pointercancel",e,!0),window.removeEventListener("touchend",e,!0)};window.addEventListener("pointerup",e,!0),window.addEventListener("pointercancel",e,!0),window.addEventListener("touchend",e,!0)}function $u(){xi(),ht.setMuted(!ht.muted),O.audioBtn.classList.toggle("muted",ht.muted),O.audioBtn.setAttribute("aria-pressed",String(ht.muted)),ht.muted||ht.click()}let Ba=0;function zy(){if(!un)return;const i=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);un.aspect=i/e,un.updateProjectionMatrix(),fi&&fi.setSize(i,e),_n&&_n.setSize(i,e),Ye.open&&(Md(),xo())}function Sr(){un&&(Ba&&cancelAnimationFrame(Ba),Ba=requestAnimationFrame(()=>{Ba=0,zy()}))}let yl=performance.now(),pc=0;const Bn={frames:0,time:0,low:!1,lower:!1};function Td(i){const e=oe.time;if(oe.time+=i,Rt.update(i,e,un,fy.set(Ke.physics.x,it(Ke.physics.x,Ke.physics.z)+.8,Ke.physics.z)),Qt.update(oe.paused?0:i,un),ht.setRain(Qt.rain,oe.mode!=="menu"&&oe.mode!=="loading"),Ke.lightBoost=Qt.headlights,bi){const n=oe.mode==="free";bi.setVisible(n),n&&!oe.paused&&bi.update(i,e,Ke.physics,Qt.headlights,Mn)}if(Mn){const n=oe.mode==="free";Mn.setVisible(n),n&&!oe.paused&&Mn.update(i,e,Ke.physics,Qt.headlights,bi)}let t=0;for(const n of Sn){const s=Rt.eventMarkers[n.id];if(!s)continue;const r=H&&H.ev.id===n.id,a=.5+.5*Math.sin(e*2.2+t*1.3);s.beam.material.opacity=r?.1:.45+a*.25,s.ring.material.opacity=r?.25:.55+a*.35,s.ring.scale.setScalar(1+a*.06),s.ring.rotation.z=e*.25+t,s.label.position.y=7.6+Math.sin(e*1.4+t)*.15,s.label.material.opacity=r?.15:.96,t++}if(oe.paused){By();return}if(oe.mode==="menu"){md(i),Ke.sync(i,!0),Ls(i);return}if(oe.mode==="free"){const n=ju(i);My(i,n),Mr(i,!0),Qu(i,n),Ls(i);return}if(oe.mode==="event"&&H){if(H.phase==="countdown"){gy(i);const n=Ke.physics;n.throttle=St(n.throttle,Fi.throttle,10,i),n.rpm=St(n.rpm,950+Fi.throttle*3200,6,i),Mr(i,!1),Ls(i);return}if(H.phase==="racing"){H.raceTime+=i,H.goT>0&&(H.goT-=i,H.goT<=0&&$s());const n=ju(i);H.topSpeed=Math.max(H.topSpeed,Ke.physics.speed*3.6),by(),Hy(i),qu(i),Qu(i,n),Ls(i),Mr(i,!0),H.ev.type==="drift"?H.raceTime>=H.ev.duration&&Yu():H.playerDist>=H.ed.totalLen-.5&&Yu();return}if(H.phase==="finished"){H.goT>0&&(H.goT-=i,H.goT<=0&&$s()),Zu(i),qu(i),Ls(i),Mr(i,!1),H.finishDelay-=i,H.finishDelay<=0&&!H.resultsShown&&vy();return}}if(oe.mode==="results"){Zu(i),Ls(i),Mr(i,!1);return}}function By(i){un&&(un.position.copy(We.pos),un.lookAt(We.look))}const mc={throttle:0,brake:0,steer:0,handbrake:0};function Zu(i){mc.brake=Pe(Ke.physics.vLong/14,0,.55),mc.steer=0;const e=Math.max(1,Math.ceil(i/(1/120))),t=i/e;for(let n=0;n<e;n++)pd(t,mc);Ke.sync(i)}function Hy(i){if(!H||H.ev.type!=="drift"||H.phase!=="racing")return;const e=Ke.physics;e.drifting&&e.speed>6.5?(H.driftStreak+=i,H.driftGrace=1.1,H.driftCombo=Math.min(4,1+Math.floor(H.driftStreak/2.4)*.5),H.driftScore+=i*200*(.55+e.driftIntensity*1.3)*H.driftCombo):H.driftGrace>0&&(H.driftGrace-=i,H.driftGrace<=0&&(H.driftStreak=0,H.driftCombo=1))}let Ha=0;function Qu(i,e){const t=Ke.physics,n=e&&!e.onRoad?Pe(t.speed/14,0,1):0,s=t.tireSmoke,r=Pe(s*1.1+n*.55,0,1.2);if(r<.12){Ha=0;return}Ha+=i;const a=s>.3?.028:.06,o=Math.sin(t.yaw),c=Math.cos(t.yaw),l=Math.cos(t.yaw),h=-Math.sin(t.yaw),u=it(t.x,t.z);for(;Ha>a;){Ha-=a;const d=Math.random()<.5?-1:1,f=t.x-o*1.45+l*d*.86,g=t.z-c*1.45+h*d*.86,b=s>.3?15722973:e&&e.type==="lavender"?12166112:13151614;ly(f,u+.22,g,t.vx-o*4+(Math.random()-.5)*2,t.vz-c*4+(Math.random()-.5)*2,b,Math.min(1,r))}}function Gy(){if(!ht.ready)return;const i=Ke.physics,e=!oe.paused&&!Ye.open&&(oe.mode==="free"||oe.mode==="event"&&H&&H.phase!=="countdown"),t=i.surface&&i.surface.onRoad===!1?Pe(i.speed/16,0,1):0;ht.update({rpm:i.rpm,throttle:i.throttle,speed:i.speed,screech:i.screech||0,offroad:t,active:e,gear:i.gear})}function Ed(i){if(requestAnimationFrame(Ed),!oe.ready)return;let e=(i-yl)/1e3;yl=i,e>0||(e=1/60);let t=Math.min(e,.05);if(Td(t),oe.mode!=="menu"&&oe.mode!=="loading"&&(bd(t),dc+=t,dc>=.09&&(dc=0,xd())),Gy(),Ye.open&&(pc+=t,pc>.45)){pc=0;const n=Ke.physics;(!Ye.lastPx||Math.hypot(n.x-Ye.lastPx,n.z-Ye.lastPz)>1.5)&&(Ye.lastPx=n.x,Ye.lastPz=n.z,xo())}if(Os&&oe.mode!=="menu"&&(Bn.frames++,Bn.time+=e,Bn.frames>=8)){const n=Bn.frames/Math.max(.001,Bn.time);Bn.frames=0,Bn.time=0,n<24&&!Bn.low?(Bn.low=!0,fi.setPixelRatio(.68),fi.setSize(window.innerWidth,window.innerHeight),fi.shadowMap.enabled=!1,Rt.sun&&(Rt.sun.castShadow=!1)):n<10&&!Bn.lower&&(Bn.lower=!0,fi.setPixelRatio(.5),fi.setSize(window.innerWidth,window.innerHeight))}_n&&!Os&&un&&an?_n.render():un&&an&&fi.render(an,un)}let Os=!1,fi=null;function Vy(i,e,t){fi=i,un=t,yl=performance.now(),Ql(),O.region.textContent=sd(Ke.physics.x,Ke.physics.z),requestAnimationFrame(Ed),Os?i.render(e,t):_n.render()}ay();
