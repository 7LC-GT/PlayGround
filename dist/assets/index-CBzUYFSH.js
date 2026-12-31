(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Pl="180",cf=0,cc=1,hf=2,Oh=1,Bh=2,Qn=3,Ei=0,tn=1,en=2,ri=0,ys=1,Wi=2,hc=3,uc=4,uf=5,Oi=100,ff=101,df=102,pf=103,mf=104,gf=200,vf=201,xf=202,_f=203,Ra=204,Ca=205,Mf=206,yf=207,Sf=208,bf=209,Ef=210,wf=211,Tf=212,Af=213,Rf=214,Pa=0,La=1,Da=2,ws=3,Ia=4,Ua=5,Na=6,Fa=7,kh=0,Cf=1,Pf=2,bi=0,Hh=1,Gh=2,Vh=3,Ll=4,Wh=5,Xh=6,qh=7,Yh=300,Ts=301,As=302,za=303,Oa=304,Ro=306,Rs=1e3,Gi=1001,Ba=1002,mn=1003,Lf=1004,wr=1005,Bn=1006,Oo=1007,Vi=1008,Xn=1009,$h=1010,Zh=1011,hr=1012,Dl=1013,qi=1014,kn=1015,oi=1016,Il=1017,Ul=1018,ur=1020,Kh=35902,Jh=35899,jh=1021,Qh=1022,Ln=1023,fr=1026,dr=1027,Nl=1028,Fl=1029,eu=1030,zl=1031,Ol=1033,co=33776,ho=33777,uo=33778,fo=33779,ka=35840,Ha=35841,Ga=35842,Va=35843,Wa=36196,Xa=37492,qa=37496,Ya=37808,$a=37809,Za=37810,Ka=37811,Ja=37812,ja=37813,Qa=37814,el=37815,tl=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,al=36492,ll=36494,cl=36495,hl=36283,ul=36284,fl=36285,dl=36286,Df=3200,If=3201,tu=0,Uf=1,yi="",rn="srgb",Cs="srgb-linear",vo="linear",vt="srgb",ji=7680,fc=519,Nf=512,Ff=513,zf=514,nu=515,Of=516,Bf=517,kf=518,Hf=519,pl=35044,Gf=35048,dc="300 es",Hn=2e3,xo=2001;class zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bo=Math.PI/180,ml=180/Math.PI;function ai(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Vf(i,e){return(i%e+e)%e}function ko(i,e,t){return(1-t)*i+t*e}function On(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ce{constructor(e=0,t=0){ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ci{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),A=Math.atan2(E,p*M);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}const x=a*M;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ho.copy(this).projectOnVector(e),this.sub(Ho)}reflect(e){return this.sub(Ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ho=new U,pc=new ci;class rt{constructor(e,t,n,s,r,o,a,l,c){rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],y=s[4],x=s[7],E=s[2],A=s[5],R=s[8];return r[0]=o*v+a*M+l*E,r[3]=o*m+a*y+l*A,r[6]=o*p+a*x+l*R,r[1]=c*v+h*M+u*E,r[4]=c*m+h*y+u*A,r[7]=c*p+h*x+u*R,r[2]=d*v+f*M+g*E,r[5]=d*m+f*y+g*A,r[8]=d*p+f*x+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Go.makeScale(e,t)),this}rotate(e){return this.premultiply(Go.makeRotation(-e)),this}translate(e,t){return this.premultiply(Go.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Go=new rt;function iu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){const i=_o("canvas");return i.style.display="block",i}const mc={};function pr(i){i in mc||(mc[i]=!0,console.warn(i))}function Xf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const gc=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vc=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qf(){const i={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cs]:{primaries:e,whitePoint:n,transfer:vo,toXYZ:gc,fromXYZ:vc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:gc,fromXYZ:vc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}const ft=qf();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Qi;class Yf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qi===void 0&&(Qi=_o("canvas")),Qi.width=e.width,Qi.height=e.height;const s=Qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_o("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $f=0;class Bl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vo(s[o].image)):r.push(Vo(s[o]))}else r=Vo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Vo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zf=0;const Wo=new U;class Zt extends zs{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,n=Gi,s=Gi,r=Bn,o=Vi,a=Ln,l=Xn,c=Zt.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ai(),this.name="",this.source=new Bl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rs:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rs:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Yh;Zt.DEFAULT_ANISOTROPY=1;class It{constructor(e=0,t=0,n=0,s=1){It.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(f+1)/2,E=(p+1)/2,A=(h+d)/4,R=(u+v)/4,P=(g+m)/4;return y>x&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=R/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=P/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=R/r,s=P/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kf extends zs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Zt(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends Kf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class su extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jf extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zi{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(e.matrixWorld),this.union(Tr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gs),Ar.subVectors(this.max,Gs),es.subVectors(e.a,Gs),ts.subVectors(e.b,Gs),ns.subVectors(e.c,Gs),di.subVectors(ts,es),pi.subVectors(ns,ts),Ai.subVectors(es,ns);let t=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ai.z,Ai.y,di.z,0,-di.x,pi.z,0,-pi.x,Ai.z,0,-Ai.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ai.y,Ai.x,0];return!Xo(t,es,ts,ns,Ar)||(t=[1,0,0,0,1,0,0,0,1],!Xo(t,es,ts,ns,Ar))?!1:(Rr.crossVectors(di,pi),t=[Rr.x,Rr.y,Rr.z],Xo(t,es,ts,ns,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $n=[new U,new U,new U,new U,new U,new U,new U,new U],wn=new U,Tr=new Zi,es=new U,ts=new U,ns=new U,di=new U,pi=new U,Ai=new U,Gs=new U,Ar=new U,Rr=new U,Ri=new U;function Xo(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ri.fromArray(i,r);const a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const jf=new Zi,Vs=new U,qo=new U;class Os{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):jf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);const t=Vs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(qo)),this.expandByPoint(Vs.copy(e.center).sub(qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Zn=new U,Yo=new U,Cr=new U,mi=new U,$o=new U,Pr=new U,Zo=new U;class ru{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yo.copy(e).add(t).multiplyScalar(.5),Cr.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(Yo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Cr),a=mi.dot(this.direction),l=-mi.dot(Cr),c=mi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yo).addScaledVector(Cr,d),f}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){$o.subVectors(t,e),Pr.subVectors(n,e),Zo.crossVectors($o,Pr);let o=this.direction.dot(Zo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,e);const l=a*this.direction.dot(Pr.crossVectors(mi,Pr));if(l<0)return null;const c=a*this.direction.dot($o.cross(mi));if(c<0||l+c>o)return null;const h=-a*mi.dot(Zo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,v,m){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,v,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),o=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qf,e,ed)}lookAt(e,t,n){const s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),gi.crossVectors(n,cn),gi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),gi.crossVectors(n,cn)),gi.normalize(),Lr.crossVectors(cn,gi),s[0]=gi.x,s[4]=Lr.x,s[8]=cn.x,s[1]=gi.y,s[5]=Lr.y,s[9]=cn.y,s[2]=gi.z,s[6]=Lr.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],y=n[7],x=n[11],E=n[15],A=s[0],R=s[4],P=s[8],_=s[12],S=s[1],T=s[5],I=s[9],N=s[13],z=s[2],B=s[6],W=s[10],Y=s[14],D=s[3],ee=s[7],te=s[11],pe=s[15];return r[0]=o*A+a*S+l*z+c*D,r[4]=o*R+a*T+l*B+c*ee,r[8]=o*P+a*I+l*W+c*te,r[12]=o*_+a*N+l*Y+c*pe,r[1]=h*A+u*S+d*z+f*D,r[5]=h*R+u*T+d*B+f*ee,r[9]=h*P+u*I+d*W+f*te,r[13]=h*_+u*N+d*Y+f*pe,r[2]=g*A+v*S+m*z+p*D,r[6]=g*R+v*T+m*B+p*ee,r[10]=g*P+v*I+m*W+p*te,r[14]=g*_+v*N+m*Y+p*pe,r[3]=M*A+y*S+x*z+E*D,r[7]=M*R+y*T+x*B+E*ee,r[11]=M*P+y*I+x*W+E*te,r[15]=M*_+y*N+x*Y+E*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,y=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,x=h*v*c-g*u*c+g*a*f-o*v*f-h*a*p+o*u*p,E=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,A=t*M+n*y+s*x+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=M*R,e[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*R,e[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*R,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*R,e[4]=y*R,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*R,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*R,e[8]=x*R,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*R,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*R,e[12]=E*R,e[13]=(h*v*s-g*u*s+g*n*d-t*v*d-h*n*m+t*u*m)*R,e[14]=(g*a*s-o*v*s-g*n*l+t*v*l+o*n*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,M=l*c,y=l*h,x=l*u,E=n.x,A=n.y,R=n.z;return s[0]=(1-(v+p))*E,s[1]=(f+x)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(d+p))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+y)*R,s[9]=(m-M)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=is.set(s[0],s[1],s[2]).length();const o=is.set(s[4],s[5],s[6]).length(),a=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Tn.copy(this);const c=1/r,h=1/o,u=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,t.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Hn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Hn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===xo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hn,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Hn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===xo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const is=new U,Tn=new pt,Qf=new U(0,0,0),ed=new U(1,1,1),gi=new U,Lr=new U,cn=new U,xc=new pt,_c=new ci;class on{constructor(e=0,t=0,n=0,s=on.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _c.setFromEuler(this),this.setFromQuaternion(_c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class ou{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let td=0;const Mc=new U,ss=new ci,Kn=new pt,Dr=new U,Ws=new U,nd=new U,id=new ci,yc=new U(1,0,0),Sc=new U(0,1,0),bc=new U(0,0,1),Ec={type:"added"},sd={type:"removed"},rs={type:"childadded",child:null},Ko={type:"childremoved",child:null};class Bt extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new U,t=new on,n=new ci,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new rt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ou,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(yc,e)}rotateY(e){return this.rotateOnAxis(Sc,e)}rotateZ(e){return this.rotateOnAxis(bc,e)}translateOnAxis(e,t){return Mc.copy(e).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yc,e)}translateY(e){return this.translateOnAxis(Sc,e)}translateZ(e){return this.translateOnAxis(bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Ws,Dr,this.up):Kn.lookAt(Dr,Ws,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Kn),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ec),rs.child=e,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sd),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ec),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Bt.DEFAULT_UP=new U(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new U,Jn=new U,Jo=new U,jn=new U,os=new U,as=new U,wc=new U,jo=new U,Qo=new U,ea=new U,ta=new It,na=new It,ia=new It;class bn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){An.subVectors(s,t),Jn.subVectors(n,t),Jo.subVectors(e,t);const o=An.dot(An),a=An.dot(Jn),l=An.dot(Jo),c=Jn.dot(Jn),h=Jn.dot(Jo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(o,jn.y),l.addScaledVector(a,jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ta.setScalar(0),na.setScalar(0),ia.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ta,r.x),o.addScaledVector(na,r.y),o.addScaledVector(ia,r.z),o}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),Jn.subVectors(e,t),An.cross(Jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),An.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;os.subVectors(s,n),as.subVectors(r,n),jo.subVectors(e,n);const l=os.dot(jo),c=as.dot(jo);if(l<=0&&c<=0)return t.copy(n);Qo.subVectors(e,s);const h=os.dot(Qo),u=as.dot(Qo);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(os,o);ea.subVectors(e,r);const f=os.dot(ea),g=as.dot(ea);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(as,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return wc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(wc,a);const p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(os,o).addScaledVector(as,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function sa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Vf(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=sa(o,r,e+1/3),this.g=sa(o,r,e),this.b=sa(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){const n=au[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return ft.workingToColorSpace(Xt.copy(this),e),Math.round(ct(Xt.r*255,0,255))*65536+Math.round(ct(Xt.g*255,0,255))*256+Math.round(ct(Xt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Xt.copy(this),t);const n=Xt.r,s=Xt.g,r=Xt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=rn){ft.workingToColorSpace(Xt.copy(this),e);const t=Xt.r,n=Xt.g,s=Xt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Ir);const n=ko(vi.h,Ir.h,t),s=ko(vi.s,Ir.s,t),r=ko(vi.l,Ir.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new xe;xe.NAMES=au;let rd=0;class Ki extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=ys,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Ca,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Gn extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new U,Ur=new ce;let od=0;class Ut{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}}class lu extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class cu extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Mt extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ad=0;const Mn=new pt,ra=new Bt,ls=new U,hn=new Zi,Xs=new Zi,Gt=new U;class Ft extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iu(e)?cu:lu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return ra.lookAt(e),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(hn.min,Xs.min),hn.expandByPoint(Gt),Gt.addVectors(hn.max,Xs.max),hn.expandByPoint(Gt)):(hn.expandByPoint(Xs.min),hn.expandByPoint(Xs.max))}hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gt.fromBufferAttribute(a,c),l&&(ls.fromBufferAttribute(e,c),Gt.add(ls)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new U,l[P]=new U;const c=new U,h=new U,u=new U,d=new ce,f=new ce,g=new ce,v=new U,m=new U;function p(P,_,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,_),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(T),a[P].add(v),a[_].add(v),a[S].add(v),l[P].add(m),l[_].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,_=M.length;P<_;++P){const S=M[P],T=S.start,I=S.count;for(let N=T,z=T+I;N<z;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new U,x=new U,E=new U,A=new U;function R(P){E.fromBufferAttribute(s,P),A.copy(E);const _=a[P];y.copy(_),y.sub(E.multiplyScalar(E.dot(_))).normalize(),x.crossVectors(A,_);const T=x.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,T)}for(let P=0,_=M.length;P<_;++P){const S=M[P],T=S.start,I=S.count;for(let N=T,z=T+I;N<z;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ut(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tc=new pt,Ci=new ru,Nr=new Os,Ac=new U,Fr=new U,zr=new U,Or=new U,oa=new U,Br=new U,Rc=new U,kr=new U;class He extends Bt{constructor(e=new Ft,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(oa.fromBufferAttribute(u,e),o?Br.addScaledVector(oa,h):Br.addScaledVector(oa.sub(t),h))}t.add(Br)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(Nr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Nr,Ac)===null||Ci.origin.distanceToSquared(Ac)>(e.far-e.near)**2))&&(Tc.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(Tc),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,E=y;x<E;x+=3){const A=a.getX(x),R=a.getX(x+1),P=a.getX(x+2);s=Hr(this,p,e,n,c,h,u,A,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=Hr(this,o,e,n,c,h,u,M,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,E=y;x<E;x+=3){const A=x,R=x+1,P=x+2;s=Hr(this,p,e,n,c,h,u,A,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,y=m+1,x=m+2;s=Hr(this,o,e,n,c,h,u,M,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function ld(i,e,t,n,s,r,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ei,a),l===null)return null;kr.copy(a),kr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(kr);return c<t.near||c>t.far?null:{distance:c,point:kr.clone(),object:i}}function Hr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Fr),i.getVertexPosition(l,zr),i.getVertexPosition(c,Or);const h=ld(i,e,t,n,Fr,zr,Or,Rc);if(h){const u=new U;bn.getBarycoord(Rc,Fr,zr,Or,u),s&&(h.uv=bn.getInterpolatedAttribute(s,a,l,c,u,new ce)),r&&(h.uv1=bn.getInterpolatedAttribute(r,a,l,c,u,new ce)),o&&(h.normal=bn.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new U,materialIndex:0};bn.getNormal(Fr,zr,Or,d.normal),h.face=d,h.barycoord=u}return h}class fi extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(u,2));function g(v,m,p,M,y,x,E,A,R,P,_){const S=x/R,T=E/P,I=x/2,N=E/2,z=A/2,B=R+1,W=P+1;let Y=0,D=0;const ee=new U;for(let te=0;te<W;te++){const pe=te*T-N;for(let Le=0;Le<B;Le++){const Oe=Le*S-I;ee[v]=Oe*M,ee[m]=pe*y,ee[p]=z,c.push(ee.x,ee.y,ee.z),ee[v]=0,ee[m]=0,ee[p]=A>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(Le/R),u.push(1-te/P),Y+=1}}for(let te=0;te<P;te++)for(let pe=0;pe<R;pe++){const Le=d+pe+B*te,Oe=d+pe+B*(te+1),Xe=d+(pe+1)+B*(te+1),qe=d+(pe+1)+B*te;l.push(Le,Oe,qe),l.push(Oe,Xe,qe),D+=6}a.addGroup(f,D,_),f+=D,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ps(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function jt(i){const e={};for(let t=0;t<i.length;t++){const n=Ps(i[t]);for(const s in n)e[s]=n[s]}return e}function cd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const mr={clone:Ps,merge:jt};var hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $t extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hd,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=cd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class uu extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new U,Cc=new ce,Pc=new ce;class Sn extends uu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ml*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,Cc,Pc),t.subVectors(Pc,Cc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const cs=-90,hs=1;class fd extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(cs,hs,e,t);s.layers=this.layers,this.add(s);const r=new Sn(cs,hs,e,t);r.layers=this.layers,this.add(r);const o=new Sn(cs,hs,e,t);o.layers=this.layers,this.add(o);const a=new Sn(cs,hs,e,t);a.layers=this.layers,this.add(a);const l=new Sn(cs,hs,e,t);l.layers=this.layers,this.add(l);const c=new Sn(cs,hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class fu extends Zt{constructor(e=[],t=Ts,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dd extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ri});r.uniforms.tEquirect.value=t;const o=new He(s,r),a=t.minFilter;return t.minFilter===Vi&&(t.minFilter=Bn),new fd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class dn extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pd={type:"move"};class aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class kl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new kl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class du extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class md{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Jt=new U;class Mo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Mo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Co extends Ki{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let us;const qs=new U,fs=new U,ds=new U,ps=new ce,Ys=new ce,pu=new pt,Gr=new U,$s=new U,Vr=new U,Lc=new ce,la=new ce,Dc=new ce;class Hl extends Bt{constructor(e=new Co){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new Ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new md(t,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new Mo(n,3,0,!1)),us.setAttribute("uv",new Mo(n,2,3,!1))}this.geometry=us,this.material=e,this.center=new ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),pu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ds.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Wr(Gr.set(-.5,-.5,0),ds,o,fs,s,r),Wr($s.set(.5,-.5,0),ds,o,fs,s,r),Wr(Vr.set(.5,.5,0),ds,o,fs,s,r),Lc.set(0,0),la.set(1,0),Dc.set(1,1);let a=e.ray.intersectTriangle(Gr,$s,Vr,!1,qs);if(a===null&&(Wr($s.set(-.5,.5,0),ds,o,fs,s,r),la.set(0,1),a=e.ray.intersectTriangle(Gr,Vr,$s,!1,qs),a===null))return;const l=e.ray.origin.distanceTo(qs);l<e.near||l>e.far||t.push({distance:l,point:qs.clone(),uv:bn.getInterpolation(qs,Gr,$s,Vr,Lc,la,Dc,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Wr(i,e,t,n,s,r){ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ys.x=r*ps.x-s*ps.y,Ys.y=s*ps.x+r*ps.y):Ys.copy(ps),i.copy(e),i.x+=Ys.x,i.y+=Ys.y,i.applyMatrix4(pu)}class gd extends Zt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=mn,h=mn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ic extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ms=new pt,Uc=new pt,Xr=[],Nc=new Zi,vd=new pt,Zs=new He,Ks=new Os;class mu extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),Nc.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(Nc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),Ks.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),e.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),Uc.multiplyMatrices(n,ms),Zs.matrixWorld=Uc,Zs.raycast(e,Xr);for(let o=0,a=Xr.length;o<a;o++){const l=Xr[o];l.instanceId=r,l.object=this,t.push(l)}Xr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gd(new Float32Array(s*this.count),s,this.count,Nl,kn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ca=new U,xd=new U,_d=new rt;class Ni{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ca.subVectors(n,t).cross(xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||_d.getNormalMatrix(e),s=this.coplanarPoint(ca).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new Os,Md=new ce(.5,.5),qr=new U;class Gl{constructor(e=new Ni,t=new Ni,n=new Ni,s=new Ni,r=new Ni,o=new Ni){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],y=r[13],x=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,p-g,E-M).normalize(),s[1].setComponents(c+o,f+h,p+g,E+M).normalize(),s[2].setComponents(c+a,f+u,p+v,E+y).normalize(),s[3].setComponents(c-a,f-u,p-v,E-y).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,E-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,E-x).normalize(),t===Hn)s[5].setComponents(c+l,f+d,p+m,E+x).normalize();else if(t===xo)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);const t=Md.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(qr.x=s.normal.x>0?e.max.x:e.min.x,qr.y=s.normal.y>0?e.max.y:e.min.y,qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vl extends Ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const yo=new U,So=new U,Fc=new pt,Js=new ru,Yr=new Os,ha=new U,zc=new U;class yd extends Bt{constructor(e=new Ft,t=new Vl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)yo.fromBufferAttribute(t,s-1),So.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=yo.distanceTo(So);e.setAttribute("lineDistance",new Mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,e.ray.intersectsSphere(Yr)===!1)return;Fc.copy(s).invert(),Js.copy(e.ray).applyMatrix4(Fc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),M=h.getX(v+1),y=$r(this,e,Js,l,p,M,v);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=$r(this,e,Js,l,v,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=$r(this,e,Js,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=$r(this,e,Js,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $r(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(yo.fromBufferAttribute(a,s),So.fromBufferAttribute(a,r),t.distanceSqToSegment(yo,So,ha,zc)>n)return;ha.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ha);if(!(c<e.near||c>e.far))return{distance:c,point:zc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Oc=new U,Bc=new U;class gu extends yd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Oc.fromBufferAttribute(t,s),Bc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Oc.distanceTo(Bc);e.setAttribute("lineDistance",new Mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Sd extends Zt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vu extends Zt{constructor(e,t,n=qi,s,r,o,a=mn,l=mn,c,h=fr,u=1){if(h!==fr&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class xu extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ls extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new U,h=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bt extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(f,2));function M(){const x=new U,E=new U;let A=0;const R=(t-e)/n;for(let P=0;P<=r;P++){const _=[],S=P/r,T=S*(t-e)+e;for(let I=0;I<=s;I++){const N=I/s,z=N*l+a,B=Math.sin(z),W=Math.cos(z);E.x=T*B,E.y=-S*n+m,E.z=T*W,u.push(E.x,E.y,E.z),x.set(B,R,W).normalize(),d.push(x.x,x.y,x.z),f.push(N,1-S),_.push(g++)}v.push(_)}for(let P=0;P<s;P++)for(let _=0;_<r;_++){const S=v[_][P],T=v[_+1][P],I=v[_+1][P+1],N=v[_][P+1];(e>0||_!==0)&&(h.push(S,T,N),A+=3),(t>0||_!==r-1)&&(h.push(T,I,N),A+=3)}c.addGroup(p,A,0),p+=A}function y(x){const E=g,A=new ce,R=new U;let P=0;const _=x===!0?e:t,S=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const T=g;for(let I=0;I<=s;I++){const z=I/s*l+a,B=Math.cos(z),W=Math.sin(z);R.x=_*W,R.y=m*S,R.z=_*B,u.push(R.x,R.y,R.z),d.push(0,S,0),A.x=B*.5+.5,A.y=W*.5*S+.5,f.push(A.x,A.y),g++}for(let I=0;I<s;I++){const N=E+I,z=T+I;x===!0?h.push(z,z+1,N):h.push(z+1,z,N),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Un extends bt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Un(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wl extends Ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new U,x=new U,E=new U;for(let A=0;A<t.length;A+=3)f(t[A+0],y),f(t[A+1],x),f(t[A+2],E),l(y,x,E,M)}function l(M,y,x,E){const A=E+1,R=[];for(let P=0;P<=A;P++){R[P]=[];const _=M.clone().lerp(x,P/A),S=y.clone().lerp(x,P/A),T=A-P;for(let I=0;I<=T;I++)I===0&&P===A?R[P][I]=_:R[P][I]=_.clone().lerp(S,I/T)}for(let P=0;P<A;P++)for(let _=0;_<2*(A-P)-1;_++){const S=Math.floor(_/2);_%2===0?(d(R[P][S+1]),d(R[P+1][S]),d(R[P][S])):(d(R[P][S+1]),d(R[P+1][S+1]),d(R[P+1][S]))}}function c(M){const y=new U;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const M=new U;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const x=m(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;o.push(x,1-E)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const y=o[M+0],x=o[M+2],E=o[M+4],A=Math.max(y,x,E),R=Math.min(y,x,E);A>.9&&R<.1&&(y<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){const x=M*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const M=new U,y=new U,x=new U,E=new U,A=new ce,R=new ce,P=new ce;for(let _=0,S=0;_<r.length;_+=9,S+=6){M.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),x.set(r[_+6],r[_+7],r[_+8]),A.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),E.copy(M).add(y).add(x).divideScalar(3);const T=m(E);v(A,S+0,M,T),v(R,S+2,y,T),v(P,S+4,x,T)}}function v(M,y,x,E){E<0&&M.x===1&&(o[y]=M.x-1),x.x===0&&x.z===0&&(o[y]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wl(e.vertices,e.indices,e.radius,e.details)}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ce:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,s=[],r=[],o=[],a=new U,l=new pt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Xl extends qn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class bd extends Xl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ql(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Zr=new U,ua=new ql,fa=new ql,da=new ql;class _u extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Zr.subVectors(s[0],s[1]).add(s[0]),c=Zr);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ua.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),fa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),da.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ua.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),da.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ua.calc(l),fa.calc(l),da.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function kc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Ed(i,e){const t=1-i;return t*t*e}function wd(i,e){return 2*(1-i)*i*e}function Td(i,e){return i*i*e}function or(i,e,t,n){return Ed(i,e)+wd(i,t)+Td(i,n)}function Ad(i,e){const t=1-i;return t*t*t*e}function Rd(i,e){const t=1-i;return 3*t*t*i*e}function Cd(i,e){return 3*(1-i)*i*i*e}function Pd(i,e){return i*i*i*e}function ar(i,e,t,n,s){return Ad(i,e)+Rd(i,t)+Cd(i,n)+Pd(i,s)}class Mu extends qn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(e,s.x,r.x,o.x,a.x),ar(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ld extends qn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ar(e,s.x,r.x,o.x,a.x),ar(e,s.y,r.y,o.y,a.y),ar(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yu extends qn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dd extends qn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Su extends qn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(or(e,s.x,r.x,o.x),or(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Id extends qn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(or(e,s.x,r.x,o.x),or(e,s.y,r.y,o.y),or(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bu extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(kc(a,l.x,c.x,h.x,u.x),kc(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ce().fromArray(s))}return this}}var gl=Object.freeze({__proto__:null,ArcCurve:bd,CatmullRomCurve3:_u,CubicBezierCurve:Mu,CubicBezierCurve3:Ld,EllipseCurve:Xl,LineCurve:yu,LineCurve3:Dd,QuadraticBezierCurve:Su,QuadraticBezierCurve3:Id,SplineCurve:bu});class Ud extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new gl[s.type]().fromJSON(s))}return this}}class Hc extends Ud{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new yu(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Su(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Mu(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new bu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new Xl(e,t,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Yl extends Hc{constructor(e){super(e),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Hc().fromJSON(s))}return this}}function Nd(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Eu(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=kd(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){const f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return gr(r,o,t,a,l,c,0),o}function Eu(i,e,t,n,s){let r;if(s===Jd(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Gc(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Gc(o/n|0,i[o],i[o+1],r);return r&&Ds(r,r.next)&&(xr(r),r=r.next),r}function Yi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ds(t,t.next)||Lt(t.prev,t,t.next)===0)){if(xr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function gr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Xd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?zd(i,n,s,r):Fd(i)){e.push(l.i,i.i,c.i),xr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Od(Yi(i),e),gr(i,e,t,n,s,r,2)):o===2&&Bd(i,e,t,n,s,r):gr(Yi(i),e,t,n,s,r,1);break}}}function Fd(i){const e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&sr(s,a,r,l,o,c,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zd(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Lt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),v=Math.max(a,l,c),m=Math.max(h,u,d),p=vl(f,g,e,t,n),M=vl(v,m,e,t,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&sr(a,h,l,u,c,d,y.x,y.y)&&Lt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&sr(a,h,l,u,c,d,x.x,x.y)&&Lt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&sr(a,h,l,u,c,d,y.x,y.y)&&Lt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&sr(a,h,l,u,c,d,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Od(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ds(n,s)&&Tu(n,t,t.next,s)&&vr(n,s)&&vr(s,n)&&(e.push(n.i,t.i,s.i),xr(t),xr(t.next),t=i=s),t=t.next}while(t!==i);return Yi(t)}function Bd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$d(o,a)){let l=Au(o,a);o=Yi(o,o.next),l=Yi(l,l.next),gr(o,e,t,n,s,r,0),gr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function kd(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Eu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Yd(c))}s.sort(Hd);for(let r=0;r<s.length;r++)t=Gd(s[r],t);return t}function Hd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Gd(i,e){const t=Vd(i,e);if(!t)return e;const n=Au(t,i);return Yi(n,n.next),Yi(t,t.next)}function Vd(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Ds(i,t))return t;do{if(Ds(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&wu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);vr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Wd(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Wd(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function Xd(i,e,t,n){let s=i;do s.z===0&&(s.z=vl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qd(s)}function qd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function vl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function sr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&wu(i,e,t,n,s,r,o,a)}function $d(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zd(i,e)&&(vr(i,e)&&vr(e,i)&&Kd(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||Ds(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ds(i,e){return i.x===e.x&&i.y===e.y}function Tu(i,e,t,n){const s=Jr(Lt(i,e,t)),r=Jr(Lt(i,e,n)),o=Jr(Lt(t,n,i)),a=Jr(Lt(t,n,e));return!!(s!==r&&o!==a||s===0&&Kr(i,t,e)||r===0&&Kr(i,n,e)||o===0&&Kr(t,i,n)||a===0&&Kr(t,e,n))}function Kr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jr(i){return i>0?1:i<0?-1:0}function Zd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Tu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vr(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function Kd(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Au(i,e){const t=xl(i.i,i.x,i.y),n=xl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gc(i,e,t,n){const s=xl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jd(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class jd{static triangulate(e,t,n=2){return Nd(e,t,n)}}class _s{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return _s.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Vc(e),Wc(n,e);let o=e.length;t.forEach(Vc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Wc(n,t[l]);const a=jd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Vc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Wc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Po extends Ft{constructor(e=new Yl([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Qd;let y,x=!1,E,A,R,P;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,E=p.computeFrenetFrames(h,!1),A=new U,R=new U,P=new U),d||(m=0,f=0,g=0,v=0);const _=a.extractPoints(c);let S=_.shape;const T=_.holes;if(!_s.isClockWise(S)){S=S.reverse();for(let Q=0,se=T.length;Q<se;Q++){const Z=T[Q];_s.isClockWise(Z)&&(T[Q]=Z.reverse())}}function N(Q){const Z=10000000000000001e-36;let ne=Q[0];for(let fe=1;fe<=Q.length;fe++){const le=fe%Q.length,me=Q[le],Qe=me.x-ne.x,Je=me.y-ne.y,C=Qe*Qe+Je*Je,b=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(ne.x),Math.abs(ne.y)),V=Z*b*b;if(C<=V){Q.splice(le,1),fe--;continue}ne=me}}N(S),T.forEach(N);const z=T.length,B=S;for(let Q=0;Q<z;Q++){const se=T[Q];S=S.concat(se)}function W(Q,se,Z){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(se,Z)}const Y=S.length;function D(Q,se,Z){let ne,fe,le;const me=Q.x-se.x,Qe=Q.y-se.y,Je=Z.x-Q.x,C=Z.y-Q.y,b=me*me+Qe*Qe,V=me*C-Qe*Je;if(Math.abs(V)>Number.EPSILON){const $=Math.sqrt(b),oe=Math.sqrt(Je*Je+C*C),K=se.x-Qe/$,Te=se.y+me/$,ge=Z.x-C/oe,Fe=Z.y+Je/oe,Ie=((ge-K)*C-(Fe-Te)*Je)/(me*C-Qe*Je);ne=K+me*Ie-Q.x,fe=Te+Qe*Ie-Q.y;const he=ne*ne+fe*fe;if(he<=2)return new ce(ne,fe);le=Math.sqrt(he/2)}else{let $=!1;me>Number.EPSILON?Je>Number.EPSILON&&($=!0):me<-Number.EPSILON?Je<-Number.EPSILON&&($=!0):Math.sign(Qe)===Math.sign(C)&&($=!0),$?(ne=-Qe,fe=me,le=Math.sqrt(b)):(ne=me,fe=Qe,le=Math.sqrt(b/2))}return new ce(ne/le,fe/le)}const ee=[];for(let Q=0,se=B.length,Z=se-1,ne=Q+1;Q<se;Q++,Z++,ne++)Z===se&&(Z=0),ne===se&&(ne=0),ee[Q]=D(B[Q],B[Z],B[ne]);const te=[];let pe,Le=ee.concat();for(let Q=0,se=z;Q<se;Q++){const Z=T[Q];pe=[];for(let ne=0,fe=Z.length,le=fe-1,me=ne+1;ne<fe;ne++,le++,me++)le===fe&&(le=0),me===fe&&(me=0),pe[ne]=D(Z[ne],Z[le],Z[me]);te.push(pe),Le=Le.concat(pe)}let Oe;if(m===0)Oe=_s.triangulateShape(B,T);else{const Q=[],se=[];for(let Z=0;Z<m;Z++){const ne=Z/m,fe=f*Math.cos(ne*Math.PI/2),le=g*Math.sin(ne*Math.PI/2)+v;for(let me=0,Qe=B.length;me<Qe;me++){const Je=W(B[me],ee[me],le);Ee(Je.x,Je.y,-fe),ne===0&&Q.push(Je)}for(let me=0,Qe=z;me<Qe;me++){const Je=T[me];pe=te[me];const C=[];for(let b=0,V=Je.length;b<V;b++){const $=W(Je[b],pe[b],le);Ee($.x,$.y,-fe),ne===0&&C.push($)}ne===0&&se.push(C)}}Oe=_s.triangulateShape(Q,se)}const Xe=Oe.length,qe=g+v;for(let Q=0;Q<Y;Q++){const se=d?W(S[Q],Le[Q],qe):S[Q];x?(R.copy(E.normals[0]).multiplyScalar(se.x),A.copy(E.binormals[0]).multiplyScalar(se.y),P.copy(y[0]).add(R).add(A),Ee(P.x,P.y,P.z)):Ee(se.x,se.y,0)}for(let Q=1;Q<=h;Q++)for(let se=0;se<Y;se++){const Z=d?W(S[se],Le[se],qe):S[se];x?(R.copy(E.normals[Q]).multiplyScalar(Z.x),A.copy(E.binormals[Q]).multiplyScalar(Z.y),P.copy(y[Q]).add(R).add(A),Ee(P.x,P.y,P.z)):Ee(Z.x,Z.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){const se=Q/m,Z=f*Math.cos(se*Math.PI/2),ne=g*Math.sin(se*Math.PI/2)+v;for(let fe=0,le=B.length;fe<le;fe++){const me=W(B[fe],ee[fe],ne);Ee(me.x,me.y,u+Z)}for(let fe=0,le=T.length;fe<le;fe++){const me=T[fe];pe=te[fe];for(let Qe=0,Je=me.length;Qe<Je;Qe++){const C=W(me[Qe],pe[Qe],ne);x?Ee(C.x,C.y+y[h-1].y,y[h-1].x+Z):Ee(C.x,C.y,u+Z)}}}J(),ie();function J(){const Q=s.length/3;if(d){let se=0,Z=Y*se;for(let ne=0;ne<Xe;ne++){const fe=Oe[ne];ye(fe[2]+Z,fe[1]+Z,fe[0]+Z)}se=h+m*2,Z=Y*se;for(let ne=0;ne<Xe;ne++){const fe=Oe[ne];ye(fe[0]+Z,fe[1]+Z,fe[2]+Z)}}else{for(let se=0;se<Xe;se++){const Z=Oe[se];ye(Z[2],Z[1],Z[0])}for(let se=0;se<Xe;se++){const Z=Oe[se];ye(Z[0]+Y*h,Z[1]+Y*h,Z[2]+Y*h)}}n.addGroup(Q,s.length/3-Q,0)}function ie(){const Q=s.length/3;let se=0;_e(B,se),se+=B.length;for(let Z=0,ne=T.length;Z<ne;Z++){const fe=T[Z];_e(fe,se),se+=fe.length}n.addGroup(Q,s.length/3-Q,1)}function _e(Q,se){let Z=Q.length;for(;--Z>=0;){const ne=Z;let fe=Z-1;fe<0&&(fe=Q.length-1);for(let le=0,me=h+m*2;le<me;le++){const Qe=Y*le,Je=Y*(le+1),C=se+ne+Qe,b=se+fe+Qe,V=se+fe+Je,$=se+ne+Je;Ye(C,b,V,$)}}}function Ee(Q,se,Z){l.push(Q),l.push(se),l.push(Z)}function ye(Q,se,Z){j(Q),j(se),j(Z);const ne=s.length/3,fe=M.generateTopUV(n,s,ne-3,ne-2,ne-1);L(fe[0]),L(fe[1]),L(fe[2])}function Ye(Q,se,Z,ne){j(Q),j(se),j(ne),j(se),j(Z),j(ne);const fe=s.length/3,le=M.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);L(le[0]),L(le[1]),L(le[3]),L(le[1]),L(le[2]),L(le[3])}function j(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function L(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ep(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gl[s.type]().fromJSON(s)),new Po(n,e.options)}}const Qd={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,o),new ce(a,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ce(o,1-l),new ce(c,1-u),new ce(d,1-g),new ce(v,1-p)]:[new ce(a,1-l),new ce(h,1-u),new ce(f,1-g),new ce(m,1-p)]}};function ep(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Bi extends Wl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bi(e.radius,e.detail)}}class Vt extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*d-o;for(let y=0;y<c;y++){const x=y*u-r;g.push(x,-M,0),v.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const y=M+c*p,x=M+c*(p+1),E=M+1+c*(p+1),A=M+1+c*p;f.push(y,x,A),f.push(x,E,A)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(v,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Is extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new U,d=new U,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){const A=E/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+x,1-y),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const y=h[p][M+1],x=h[p][M],E=h[p+1][M],A=h[p+1][M+1];(p!==0||o>0)&&f.push(y,x,A),(p!==n-1||l<Math.PI)&&f.push(x,E,A)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(v,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ti extends Ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class tp extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mt extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tu,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xs extends mt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class np extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ip extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ru extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class sp extends Ru{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const pa=new pt,Xc=new U,qc=new U;class rp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gl,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Xc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xc),qc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qc),t.updateMatrixWorld(),pa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class $l extends uu{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class op extends rp{constructor(){super(new $l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yc extends Ru{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new op}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ap extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class lp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function $c(i,e,t,n){const s=cp(n);switch(t){case jh:return i*e;case Nl:return i*e/s.components*s.byteLength;case Fl:return i*e/s.components*s.byteLength;case eu:return i*e*2/s.components*s.byteLength;case zl:return i*e*2/s.components*s.byteLength;case Qh:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case Ol:return i*e*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:case Va:return Math.max(i,16)*Math.max(e,8)/4;case ka:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case al:case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fl:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cp(i){switch(i){case Xn:case $h:return{byteLength:1,components:1};case hr:case Zh:case oi:return{byteLength:2,components:1};case Il:case Ul:return{byteLength:2,components:4};case qi:case Dl:case kn:return{byteLength:4,components:1};case Kh:case Jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pl);function Cu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hp(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fp=`#ifdef USE_ALPHAHASH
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
#endif`,dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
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
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,wp=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Up=`#define PI 3.141592653589793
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
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jp=`#ifdef USE_GRADIENTMAP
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
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,c0=`struct PhysicalMaterial {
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
}`,h0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,_m=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,wm=`uniform vec3 diffuse;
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
}`,Tm=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define PHONG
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
}`,Im=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,Nm=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,zm=`#define TOON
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
}`,Om=`uniform float size;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:up,alphahash_pars_fragment:fp,alphamap_fragment:dp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:vp,aomap_pars_fragment:xp,batching_pars_vertex:_p,batching_vertex:Mp,begin_vertex:yp,beginnormal_vertex:Sp,bsdfs:bp,iridescence_fragment:Ep,bumpmap_pars_fragment:wp,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Rp,clipping_planes_vertex:Cp,color_fragment:Pp,color_pars_fragment:Lp,color_pars_vertex:Dp,color_vertex:Ip,common:Up,cube_uv_reflection_fragment:Np,defaultnormal_vertex:Fp,displacementmap_pars_vertex:zp,displacementmap_vertex:Op,emissivemap_fragment:Bp,emissivemap_pars_fragment:kp,colorspace_fragment:Hp,colorspace_pars_fragment:Gp,envmap_fragment:Vp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:Xp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:i0,envmap_vertex:Yp,fog_vertex:$p,fog_pars_vertex:Zp,fog_fragment:Kp,fog_pars_fragment:Jp,gradientmap_pars_fragment:jp,lightmap_pars_fragment:Qp,lights_lambert_fragment:e0,lights_lambert_pars_fragment:t0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:o0,lights_phong_pars_fragment:a0,lights_physical_fragment:l0,lights_physical_pars_fragment:c0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:f0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:v0,map_pars_fragment:x0,map_particle_fragment:_0,map_particle_pars_fragment:M0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:S0,morphinstance_vertex:b0,morphcolor_vertex:E0,morphnormal_vertex:w0,morphtarget_pars_vertex:T0,morphtarget_vertex:A0,normal_fragment_begin:R0,normal_fragment_maps:C0,normal_pars_fragment:P0,normal_pars_vertex:L0,normal_vertex:D0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:z0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:k0,project_vertex:H0,dithering_fragment:G0,dithering_pars_fragment:V0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Y0,shadowmap_vertex:$0,shadowmask_pars_fragment:Z0,skinbase_vertex:K0,skinning_pars_vertex:J0,skinning_vertex:j0,skinnormal_vertex:Q0,specularmap_fragment:em,specularmap_pars_fragment:tm,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:om,uv_pars_vertex:am,uv_vertex:lm,worldpos_vertex:cm,background_vert:hm,background_frag:um,backgroundCube_vert:fm,backgroundCube_frag:dm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:vm,distanceRGBA_vert:xm,distanceRGBA_frag:_m,equirect_vert:Mm,equirect_frag:ym,linedashed_vert:Sm,linedashed_frag:bm,meshbasic_vert:Em,meshbasic_frag:wm,meshlambert_vert:Tm,meshlambert_frag:Am,meshmatcap_vert:Rm,meshmatcap_frag:Cm,meshnormal_vert:Pm,meshnormal_frag:Lm,meshphong_vert:Dm,meshphong_frag:Im,meshphysical_vert:Um,meshphysical_frag:Nm,meshtoon_vert:Fm,meshtoon_frag:zm,points_vert:Om,points_frag:Bm,shadow_vert:km,shadow_frag:Hm,sprite_vert:Gm,sprite_frag:Vm},be={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Fn={basic:{uniforms:jt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:jt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new xe(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:jt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:jt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:jt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new xe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:jt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:jt([be.points,be.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:jt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:jt([be.common,be.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:jt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:jt([be.sprite,be.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:jt([be.common,be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:jt([be.lights,be.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Fn.physical={uniforms:jt([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const jr={r:0,b:0,g:0},Li=new on,Wm=new pt;function Xm(i,e,t,n,s,r,o){const a=new xe(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1;const E=g(y);E===null?p(a,l):E&&E.isColor&&(p(E,1),x=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){const E=g(x);E&&(E.isCubeTexture||E.mapping===Ro)?(h===void 0&&(h=new He(new fi(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Ps(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Li.copy(x.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(Li)),h.material.toneMapped=ft.getTransfer(E.colorSpace)!==vt,(u!==E||d!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new He(new Vt(2,2),new $t({name:"BackgroundMaterial",uniforms:Ps(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ft.getTransfer(E.colorSpace)!==vt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(jr,hu(i)),n.buffers.color.setClear(jr.r,jr.g,jr.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:m,dispose:M}}function qm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(S,T,I,N,z){let B=!1;const W=u(N,I,T);r!==W&&(r=W,c(r.object)),B=f(S,N,I,z),B&&g(S,N,I,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(S,T,I,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,T,I){const N=I.wireframe===!0;let z=n[S.id];z===void 0&&(z={},n[S.id]=z);let B=z[T.id];B===void 0&&(B={},z[T.id]=B);let W=B[N];return W===void 0&&(W=d(l()),B[N]=W),W}function d(S){const T=[],I=[],N=[];for(let z=0;z<t;z++)T[z]=0,I[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,T,I,N){const z=r.attributes,B=T.attributes;let W=0;const Y=I.getAttributes();for(const D in Y)if(Y[D].location>=0){const te=z[D];let pe=B[D];if(pe===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor)),te===void 0||te.attribute!==pe||pe&&te.data!==pe.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function g(S,T,I,N){const z={},B=T.attributes;let W=0;const Y=I.getAttributes();for(const D in Y)if(Y[D].location>=0){let te=B[D];te===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(te=S.instanceColor));const pe={};pe.attribute=te,te&&te.data&&(pe.data=te.data),z[D]=pe,W++}r.attributes=z,r.attributesNum=W,r.index=N}function v(){const S=r.newAttributes;for(let T=0,I=S.length;T<I;T++)S[T]=0}function m(S){p(S,0)}function p(S,T){const I=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;I[S]=1,N[S]===0&&(i.enableVertexAttribArray(S),N[S]=1),z[S]!==T&&(i.vertexAttribDivisor(S,T),z[S]=T)}function M(){const S=r.newAttributes,T=r.enabledAttributes;for(let I=0,N=T.length;I<N;I++)T[I]!==S[I]&&(i.disableVertexAttribArray(I),T[I]=0)}function y(S,T,I,N,z,B,W){W===!0?i.vertexAttribIPointer(S,T,I,z,B):i.vertexAttribPointer(S,T,I,N,z,B)}function x(S,T,I,N){v();const z=N.attributes,B=I.getAttributes(),W=T.defaultAttributeValues;for(const Y in B){const D=B[Y];if(D.location>=0){let ee=z[Y];if(ee===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor)),ee!==void 0){const te=ee.normalized,pe=ee.itemSize,Le=e.get(ee);if(Le===void 0)continue;const Oe=Le.buffer,Xe=Le.type,qe=Le.bytesPerElement,J=Xe===i.INT||Xe===i.UNSIGNED_INT||ee.gpuType===Dl;if(ee.isInterleavedBufferAttribute){const ie=ee.data,_e=ie.stride,Ee=ee.offset;if(ie.isInstancedInterleavedBuffer){for(let ye=0;ye<D.locationSize;ye++)p(D.location+ye,ie.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ye=0;ye<D.locationSize;ye++)m(D.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let ye=0;ye<D.locationSize;ye++)y(D.location+ye,pe/D.locationSize,Xe,te,_e*qe,(Ee+pe/D.locationSize*ye)*qe,J)}else{if(ee.isInstancedBufferAttribute){for(let ie=0;ie<D.locationSize;ie++)p(D.location+ie,ee.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ie=0;ie<D.locationSize;ie++)m(D.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let ie=0;ie<D.locationSize;ie++)y(D.location+ie,pe/D.locationSize,Xe,te,pe*qe,pe/D.locationSize*ie*qe,J)}}else if(W!==void 0){const te=W[Y];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(D.location,te);break;case 3:i.vertexAttrib3fv(D.location,te);break;case 4:i.vertexAttrib4fv(D.location,te);break;default:i.vertexAttrib1fv(D.location,te)}}}}M()}function E(){P();for(const S in n){const T=n[S];for(const I in T){const N=T[I];for(const z in N)h(N[z].object),delete N[z];delete T[I]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const T=n[S.id];for(const I in T){const N=T[I];for(const z in N)h(N[z].object),delete N[z];delete T[I]}delete n[S.id]}function R(S){for(const T in n){const I=n[T];if(I[S.id]===void 0)continue;const N=I[S.id];for(const z in N)h(N[z].object),delete N[z];delete I[S.id]}}function P(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Ym(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $m(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Ln&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const P=R===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Xn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==kn&&!P)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:A}}function Zm(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Ni,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,y=M*4;let x=p.clippingState||null;l.value=x,x=h(g,d,y,f);for(let E=0;E!==y;++E)x[E]=t[E];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Km(i){let e=new WeakMap;function t(o,a){return a===za?o.mapping=Ts:a===Oa&&(o.mapping=As),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===za||a===Oa)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new dd(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ms=4,Zc=[.125,.215,.35,.446,.526,.582],ki=20,ma=new $l,Kc=new xe;let ga=null,va=0,xa=0,_a=!1;const Fi=(1+Math.sqrt(5))/2,gs=1/Fi,Jc=[new U(-Fi,gs,0),new U(Fi,gs,0),new U(-gs,0,Fi),new U(gs,0,Fi),new U(0,Fi,-gs),new U(0,Fi,gs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Jm=new U;class _l{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=Jm}=r;ga=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ga,va,xa),this._renderer.xr.enabled=_a,e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ga=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:oi,format:Ln,colorSpace:Cs,depthBuffer:!1},s=jc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jm(r)),this._blurMaterial=Qm(r,e,t)}return s}_compileMaterial(e){const t=new He(this._lodPlanes[0],e);this._renderer.compile(t,ma)}_sceneToCubeUV(e,t,n,s,r){const l=new Sn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Kc),u.toneMapping=bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new Gn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new He(new fi,v);let p=!1;const M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,p=!0):(v.color.copy(Kc),p=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const E=this._cubeSize;Qr(s,x*E,y>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ts||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Qr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ma)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jc[(s-r-1)%Jc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new He(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ki-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);const p=[];let M=0;for(let R=0;R<ki;++R){const P=R/v,_=Math.exp(-P*P/2);p.push(_),R===0?M+=_:R<m&&(M+=2*_)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const x=this._sizeLods[s],E=3*x*(s>y-Ms?s-y+Ms:0),A=4*(this._cubeSize-x);Qr(t,E,A,3*x,2*x),l.setRenderTarget(t),l.render(u,ma)}}function jm(i){const e=[],t=[],n=[];let s=i;const r=i-Ms+1+Zc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ms?l=Zc[o-i+Ms-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,P=A>2?0:-1,_=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];M.set(_,v*g*A),y.set(d,m*g*A);const S=[A,A,A,A,A,A];x.set(S,p*g*A)}const E=new Ft;E.setAttribute("position",new Ut(M,v)),E.setAttribute("uv",new Ut(y,m)),E.setAttribute("faceIndex",new Ut(x,p)),e.push(E),s>Ms&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jc(i,e,t){const n=new In(i,e,t);return n.texture.mapping=Ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Qm(i,e,t){const n=new Float32Array(ki),s=new U(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Qc(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function eh(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Zl(){return`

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
	`}function eg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===za||l===Oa,h=l===Ts||l===As;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new _l(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new _l(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function tg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ng(i,e,t,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let y=0,x=M.length;y<x;y+=3){const E=M[y+0],A=M[y+1],R=M[y+2];d.push(E,A,A,R,R,E)}}else if(g!==void 0){const M=g.array;v=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const E=y+0,A=y+1,R=y+2;d.push(E,A,A,R,R,E)}}else return;const m=new(iu(d)?cu:lu)(d,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ig(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rg(i,e,t){const n=new WeakMap,s=new It;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let E=a.attributes.position.count*x,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const R=new Float32Array(E*A*4*u),P=new su(R,E,A,u);P.type=kn,P.needsUpdate=!0;const _=x*4;for(let T=0;T<u;T++){const I=p[T],N=M[T],z=y[T],B=E*A*4*T;for(let W=0;W<I.count;W++){const Y=W*_;g===!0&&(s.fromBufferAttribute(I,W),R[B+Y+0]=s.x,R[B+Y+1]=s.y,R[B+Y+2]=s.z,R[B+Y+3]=0),v===!0&&(s.fromBufferAttribute(N,W),R[B+Y+4]=s.x,R[B+Y+5]=s.y,R[B+Y+6]=s.z,R[B+Y+7]=0),m===!0&&(s.fromBufferAttribute(z,W),R[B+Y+8]=s.x,R[B+Y+9]=s.y,R[B+Y+10]=s.z,R[B+Y+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new ce(E,A)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function og(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Pu=new Zt,th=new vu(1,1),Lu=new su,Du=new Jf,Iu=new fu,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),oh=new Float32Array(4);function Bs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=nh[s];if(r===void 0&&(r=new Float32Array(s),nh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lo(i,e){let t=ih[e];t===void 0&&(t=new Int32Array(e),ih[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ag(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function ug(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,n))return;oh.set(n),i.uniformMatrix2fv(this.addr,!1,oh),Ht(t,n)}}function fg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,n))return;rh.set(n),i.uniformMatrix3fv(this.addr,!1,rh),Ht(t,n)}}function dg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,n))return;sh.set(n),i.uniformMatrix4fv(this.addr,!1,sh),Ht(t,n)}}function pg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function xg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function Sg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(th.compareFunction=nu,r=th):r=Pu,t.setTexture2D(e||r,s)}function bg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Du,s)}function Eg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Iu,s)}function wg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lu,s)}function Tg(i){switch(i){case 5126:return ag;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return fg;case 35676:return dg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return xg;case 36294:return _g;case 36295:return Mg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return wg}}function Ag(i,e){i.uniform1fv(this.addr,e)}function Rg(i,e){const t=Bs(e,this.size,2);i.uniform2fv(this.addr,t)}function Cg(i,e){const t=Bs(e,this.size,3);i.uniform3fv(this.addr,t)}function Pg(i,e){const t=Bs(e,this.size,4);i.uniform4fv(this.addr,t)}function Lg(i,e){const t=Bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dg(i,e){const t=Bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ig(i,e){const t=Bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ug(i,e){i.uniform1iv(this.addr,e)}function Ng(i,e){i.uniform2iv(this.addr,e)}function Fg(i,e){i.uniform3iv(this.addr,e)}function zg(i,e){i.uniform4iv(this.addr,e)}function Og(i,e){i.uniform1uiv(this.addr,e)}function Bg(i,e){i.uniform2uiv(this.addr,e)}function kg(i,e){i.uniform3uiv(this.addr,e)}function Hg(i,e){i.uniform4uiv(this.addr,e)}function Gg(i,e,t){const n=this.cache,s=e.length,r=Lo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Pu,r[o])}function Vg(i,e,t){const n=this.cache,s=e.length,r=Lo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Du,r[o])}function Wg(i,e,t){const n=this.cache,s=e.length,r=Lo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Iu,r[o])}function Xg(i,e,t){const n=this.cache,s=e.length,r=Lo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Lu,r[o])}function qg(i){switch(i){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Lg;case 35675:return Dg;case 35676:return Ig;case 5124:case 35670:return Ug;case 35667:case 35671:return Ng;case 35668:case 35672:return Fg;case 35669:case 35673:return zg;case 5125:return Og;case 36294:return Bg;case 36295:return kg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}class Yg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tg(t.type)}}class $g{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}}class Zg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Ma=/(\w+)(\])?(\[|\.)?/g;function ah(i,e){i.seq.push(e),i.map[e.id]=e}function Kg(i,e,t){const n=i.name,s=n.length;for(Ma.lastIndex=0;;){const r=Ma.exec(n),o=Ma.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ah(t,c===void 0?new Yg(a,i,e):new $g(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Zg(a),ah(t,u)),t=u}}}class po{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Kg(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function lh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Jg=37297;let jg=0;function Qg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ch=new rt;function ev(i){ft._getMatrix(ch,ft.workingColorSpace,i);const e=`mat3( ${ch.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case vo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Qg(i.getShaderSource(e),a)}else return r}function tv(i,e){const t=ev(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nv(i,e){let t;switch(e){case Hh:t="Linear";break;case Gh:t="Reinhard";break;case Vh:t="Cineon";break;case Ll:t="ACESFilmic";break;case Xh:t="AgX";break;case qh:t="Neutral";break;case Wh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const eo=new U;function iv(){ft.getLuminanceCoefficients(eo);const i=eo.x.toFixed(4),e=eo.y.toFixed(4),t=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function rv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ov(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function rr(i){return i!==""}function uh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const av=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(i){return i.replace(av,cv)}const lv=new Map;function cv(i,e){let t=at[e];if(t===void 0){const n=lv.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ml(t)}const hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(i){return i.replace(hv,uv)}function uv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ph(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function fv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function dv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ts:case As:e="ENVMAP_TYPE_CUBE";break;case Ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===As&&(e="ENVMAP_MODE_REFRACTION"),e}function mv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case kh:e="ENVMAP_BLENDING_MULTIPLY";break;case Cf:e="ENVMAP_BLENDING_MIX";break;case Pf:e="ENVMAP_BLENDING_ADD";break}return e}function gv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function vv(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=fv(t),c=dv(t),h=pv(t),u=mv(t),d=gv(t),f=sv(t),g=rv(r),v=s.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(m=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?at.tonemapping_pars_fragment:"",t.toneMapping!==bi?nv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,tv("linearToOutputTexel",t.outputColorSpace),iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),o=Ml(o),o=uh(o,t),o=fh(o,t),a=Ml(a),a=uh(a,t),a=fh(a,t),o=dh(o),a=dh(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+o,x=M+p+a,E=lh(s,s.VERTEX_SHADER,y),A=lh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,E),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(T){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(E)||"",z=s.getShaderInfoLog(A)||"",B=I.trim(),W=N.trim(),Y=z.trim();let D=!0,ee=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,A);else{const te=hh(s,E,"vertex"),pe=hh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+te+`
`+pe)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(W===""||Y==="")&&(ee=!1);ee&&(T.diagnostics={runnable:D,programLog:B,vertexShader:{log:W,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(E),s.deleteShader(A),P=new po(s,v),_=ov(s,v)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Jg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=A,this}let xv=0;class _v{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Mv(e),t.set(e,n)),n}}class Mv{constructor(e){this.id=xv++,this.code=e,this.usedTimes=0}}function yv(i,e,t,n,s,r,o){const a=new ou,l=new _v,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,S,T,I,N){const z=I.fog,B=N.geometry,W=_.isMeshStandardMaterial?I.environment:null,Y=(_.isMeshStandardMaterial?t:e).get(_.envMap||W),D=Y&&Y.mapping===Ro?Y.image.height:null,ee=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const te=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pe=te!==void 0?te.length:0;let Le=0;B.morphAttributes.position!==void 0&&(Le=1),B.morphAttributes.normal!==void 0&&(Le=2),B.morphAttributes.color!==void 0&&(Le=3);let Oe,Xe,qe,J;if(ee){const gt=Fn[ee];Oe=gt.vertexShader,Xe=gt.fragmentShader}else Oe=_.vertexShader,Xe=_.fragmentShader,l.update(_),qe=l.getVertexShaderID(_),J=l.getFragmentShaderID(_);const ie=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ee=N.isInstancedMesh===!0,ye=N.isBatchedMesh===!0,Ye=!!_.map,j=!!_.matcap,L=!!Y,Q=!!_.aoMap,se=!!_.lightMap,Z=!!_.bumpMap,ne=!!_.normalMap,fe=!!_.displacementMap,le=!!_.emissiveMap,me=!!_.metalnessMap,Qe=!!_.roughnessMap,Je=_.anisotropy>0,C=_.clearcoat>0,b=_.dispersion>0,V=_.iridescence>0,$=_.sheen>0,oe=_.transmission>0,K=Je&&!!_.anisotropyMap,Te=C&&!!_.clearcoatMap,ge=C&&!!_.clearcoatNormalMap,Fe=C&&!!_.clearcoatRoughnessMap,Ie=V&&!!_.iridescenceMap,he=V&&!!_.iridescenceThicknessMap,Re=$&&!!_.sheenColorMap,et=$&&!!_.sheenRoughnessMap,ke=!!_.specularMap,we=!!_.specularColorMap,st=!!_.specularIntensityMap,F=oe&&!!_.transmissionMap,ve=oe&&!!_.thicknessMap,Me=!!_.gradientMap,Ne=!!_.alphaMap,ue=_.alphaTest>0,re=!!_.alphaHash,Be=!!_.extensions;let it=bi;_.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(it=i.toneMapping);const Tt={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Oe,fragmentShader:Xe,defines:_.defines,customVertexShaderID:qe,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:ye,batchingColor:ye&&N._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&N.instanceColor!==null,instancingMorph:Ee&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Cs,alphaToCoverage:!!_.alphaToCoverage,map:Ye,matcap:j,envMap:L,envMapMode:L&&Y.mapping,envMapCubeUVHeight:D,aoMap:Q,lightMap:se,bumpMap:Z,normalMap:ne,displacementMap:d&&fe,emissiveMap:le,normalMapObjectSpace:ne&&_.normalMapType===Uf,normalMapTangentSpace:ne&&_.normalMapType===tu,metalnessMap:me,roughnessMap:Qe,anisotropy:Je,anisotropyMap:K,clearcoat:C,clearcoatMap:Te,clearcoatNormalMap:ge,clearcoatRoughnessMap:Fe,dispersion:b,iridescence:V,iridescenceMap:Ie,iridescenceThicknessMap:he,sheen:$,sheenColorMap:Re,sheenRoughnessMap:et,specularMap:ke,specularColorMap:we,specularIntensityMap:st,transmission:oe,transmissionMap:F,thicknessMap:ve,gradientMap:Me,opaque:_.transparent===!1&&_.blending===ys&&_.alphaToCoverage===!1,alphaMap:Ne,alphaTest:ue,alphaHash:re,combine:_.combine,mapUv:Ye&&v(_.map.channel),aoMapUv:Q&&v(_.aoMap.channel),lightMapUv:se&&v(_.lightMap.channel),bumpMapUv:Z&&v(_.bumpMap.channel),normalMapUv:ne&&v(_.normalMap.channel),displacementMapUv:fe&&v(_.displacementMap.channel),emissiveMapUv:le&&v(_.emissiveMap.channel),metalnessMapUv:me&&v(_.metalnessMap.channel),roughnessMapUv:Qe&&v(_.roughnessMap.channel),anisotropyMapUv:K&&v(_.anisotropyMap.channel),clearcoatMapUv:Te&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:ge&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:et&&v(_.sheenRoughnessMap.channel),specularMapUv:ke&&v(_.specularMap.channel),specularColorMapUv:we&&v(_.specularColorMap.channel),specularIntensityMapUv:st&&v(_.specularIntensityMap.channel),transmissionMapUv:F&&v(_.transmissionMap.channel),thicknessMapUv:ve&&v(_.thicknessMap.channel),alphaMapUv:Ne&&v(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ne||Je),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Ye||Ne),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ye&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:le&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===en,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Be&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&_.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function p(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)S.push(T),S.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(M(S,_),y(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function M(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function y(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){const S=g[_.type];let T;if(S){const I=Fn[S];T=mr.clone(I.uniforms)}else T=_.uniforms;return T}function E(_,S){let T;for(let I=0,N=h.length;I<N;I++){const z=h[I];if(z.cacheKey===S){T=z,++T.usedTimes;break}}return T===void 0&&(T=new vv(i,S,_,r),h.push(T)),T}function A(_){if(--_.usedTimes===0){const S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),_.destroy()}}function R(_){l.remove(_)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:E,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:P}}function Sv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function bv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||bv),n.length>1&&n.sort(d||mh),s.length>1&&s.sort(d||mh)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ev(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new gh,i.set(n,[o])):s>=r.length?(o=new gh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function wv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new xe};break;case"SpotLight":t={position:new U,direction:new U,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Tv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Av=0;function Rv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Cv(i){const e=new wv,t=Tv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const s=new U,r=new pt,o=new pt;function a(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,y=0,x=0,E=0,A=0,R=0;c.sort(Rv);for(let _=0,S=c.length;_<S;_++){const T=c[_],I=T.color,N=T.intensity,z=T.distance,B=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=I.r*N,u+=I.g*N,d+=I.b*N;else if(T.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(T.sh.coefficients[W],N);R++}else if(T.isDirectionalLight){const W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const Y=T.shadow,D=t.get(T);D.shadowIntensity=Y.intensity,D.shadowBias=Y.bias,D.shadowNormalBias=Y.normalBias,D.shadowRadius=Y.radius,D.shadowMapSize=Y.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=T.shadow.matrix,M++}n.directional[f]=W,f++}else if(T.isSpotLight){const W=e.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(I).multiplyScalar(N),W.distance=z,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[v]=W;const Y=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,Y.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[v]=Y.matrix,T.castShadow){const D=t.get(T);D.shadowIntensity=Y.intensity,D.shadowBias=Y.bias,D.shadowNormalBias=Y.normalBias,D.shadowRadius=Y.radius,D.shadowMapSize=Y.mapSize,n.spotShadow[v]=D,n.spotShadowMap[v]=B,x++}v++}else if(T.isRectAreaLight){const W=e.get(T);W.color.copy(I).multiplyScalar(N),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=W,m++}else if(T.isPointLight){const W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){const Y=T.shadow,D=t.get(T);D.shadowIntensity=Y.intensity,D.shadowBias=Y.bias,D.shadowNormalBias=Y.normalBias,D.shadowRadius=Y.radius,D.shadowMapSize=Y.mapSize,D.shadowCameraNear=Y.camera.near,D.shadowCameraFar=Y.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=T.shadow.matrix,y++}n.point[g]=W,g++}else if(T.isHemisphereLight){const W=e.get(T);W.skyColor.copy(T.color).multiplyScalar(N),W.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==E||P.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=E,P.numLightProbes=R,n.version=Av++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function vh(i){const e=new Cv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Pv(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new vh(i),e.set(s,[a])):r>=o.length?(a=new vh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`;function Iv(i,e,t){let n=new Gl;const s=new ce,r=new ce,o=new It,a=new np({depthPacking:If}),l=new ip,c={},h=t.maxTextureSize,u={[Ei]:tn,[tn]:Ei,[en]:en},d=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ft;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new He(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let p=this.type;this.render=function(A,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const _=i.getRenderTarget(),S=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ri),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=p!==Qn&&this.type===Qn,z=p===Qn&&this.type!==Qn;for(let B=0,W=A.length;B<W;B++){const Y=A[B],D=Y.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const ee=D.getFrameExtents();if(s.multiply(ee),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,D.mapSize.y=r.y)),D.map===null||N===!0||z===!0){const pe=this.type!==Qn?{minFilter:mn,magFilter:mn}:{};D.map!==null&&D.map.dispose(),D.map=new In(s.x,s.y,pe),D.map.texture.name=Y.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();const te=D.getViewportCount();for(let pe=0;pe<te;pe++){const Le=D.getViewport(pe);o.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),I.viewport(o),D.updateMatrices(Y,pe),n=D.getFrustum(),x(R,P,D.camera,Y,this.type)}D.isPointLightShadow!==!0&&this.type===Qn&&M(D,P),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,S,T)};function M(A,R){const P=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new In(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,P,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,P,f,v,null)}function y(A,R,P,_){let S=null;const T=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)S=T;else if(S=P.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const I=S.uuid,N=R.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let B=z[N];B===void 0&&(B=S.clone(),z[N]=B,R.addEventListener("dispose",E)),S=B}if(S.visible=R.visible,S.wireframe=R.wireframe,_===Qn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=i.properties.get(S);I.light=P}return S}function x(A,R,P,_,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Qn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const N=e.update(A),z=A.material;if(Array.isArray(z)){const B=N.groups;for(let W=0,Y=B.length;W<Y;W++){const D=B[W],ee=z[D.materialIndex];if(ee&&ee.visible){const te=y(A,ee,_,S);A.onBeforeShadow(i,A,R,P,N,te,D),i.renderBufferDirect(P,null,N,te,A,D),A.onAfterShadow(i,A,R,P,N,te,D)}}}else if(z.visible){const B=y(A,z,_,S);A.onBeforeShadow(i,A,R,P,N,B,null),i.renderBufferDirect(P,null,N,B,A,null),A.onAfterShadow(i,A,R,P,N,B,null)}}const I=A.children;for(let N=0,z=I.length;N<z;N++)x(I[N],R,P,_,S)}function E(A){A.target.removeEventListener("dispose",E);for(const P in c){const _=c[P],S=A.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}const Uv={[Pa]:La,[Da]:Na,[Ia]:Fa,[ws]:Ua,[La]:Pa,[Na]:Da,[Fa]:Ia,[Ua]:ws};function Nv(i,e){function t(){let F=!1;const ve=new It;let Me=null;const Ne=new It(0,0,0,0);return{setMask:function(ue){Me!==ue&&!F&&(i.colorMask(ue,ue,ue,ue),Me=ue)},setLocked:function(ue){F=ue},setClear:function(ue,re,Be,it,Tt){Tt===!0&&(ue*=it,re*=it,Be*=it),ve.set(ue,re,Be,it),Ne.equals(ve)===!1&&(i.clearColor(ue,re,Be,it),Ne.copy(ve))},reset:function(){F=!1,Me=null,Ne.set(-1,0,0,0)}}}function n(){let F=!1,ve=!1,Me=null,Ne=null,ue=null;return{setReversed:function(re){if(ve!==re){const Be=e.get("EXT_clip_control");re?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ve=re;const it=ue;ue=null,this.setClear(it)}},getReversed:function(){return ve},setTest:function(re){re?ie(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(re){Me!==re&&!F&&(i.depthMask(re),Me=re)},setFunc:function(re){if(ve&&(re=Uv[re]),Ne!==re){switch(re){case Pa:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=re}},setLocked:function(re){F=re},setClear:function(re){ue!==re&&(ve&&(re=1-re),i.clearDepth(re),ue=re)},reset:function(){F=!1,Me=null,Ne=null,ue=null,ve=!1}}}function s(){let F=!1,ve=null,Me=null,Ne=null,ue=null,re=null,Be=null,it=null,Tt=null;return{setTest:function(gt){F||(gt?ie(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(gt){ve!==gt&&!F&&(i.stencilMask(gt),ve=gt)},setFunc:function(gt,Yn,Nn){(Me!==gt||Ne!==Yn||ue!==Nn)&&(i.stencilFunc(gt,Yn,Nn),Me=gt,Ne=Yn,ue=Nn)},setOp:function(gt,Yn,Nn){(re!==gt||Be!==Yn||it!==Nn)&&(i.stencilOp(gt,Yn,Nn),re=gt,Be=Yn,it=Nn)},setLocked:function(gt){F=gt},setClear:function(gt){Tt!==gt&&(i.clearStencil(gt),Tt=gt)},reset:function(){F=!1,ve=null,Me=null,Ne=null,ue=null,re=null,Be=null,it=null,Tt=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,y=null,x=null,E=null,A=null,R=new xe(0,0,0),P=0,_=!1,S=null,T=null,I=null,N=null,z=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Y=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(D)[1]),W=Y>=1):D.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),W=Y>=2);let ee=null,te={};const pe=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Oe=new It().fromArray(pe),Xe=new It().fromArray(Le);function qe(F,ve,Me,Ne){const ue=new Uint8Array(4),re=i.createTexture();i.bindTexture(F,re),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Me;Be++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(ve+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return re}const J={};J[i.TEXTURE_2D]=qe(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(ws),Z(!1),ne(cc),ie(i.CULL_FACE),Q(ri);function ie(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function _e(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Ee(F,ve){return u[F]!==ve?(i.bindFramebuffer(F,ve),u[F]=ve,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function ye(F,ve){let Me=f,Ne=!1;if(F){Me=d.get(ve),Me===void 0&&(Me=[],d.set(ve,Me));const ue=F.textures;if(Me.length!==ue.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Be=ue.length;re<Be;re++)Me[re]=i.COLOR_ATTACHMENT0+re;Me.length=ue.length,Ne=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(Me)}function Ye(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const j={[Oi]:i.FUNC_ADD,[ff]:i.FUNC_SUBTRACT,[df]:i.FUNC_REVERSE_SUBTRACT};j[pf]=i.MIN,j[mf]=i.MAX;const L={[gf]:i.ZERO,[vf]:i.ONE,[xf]:i.SRC_COLOR,[Ra]:i.SRC_ALPHA,[Ef]:i.SRC_ALPHA_SATURATE,[Sf]:i.DST_COLOR,[Mf]:i.DST_ALPHA,[_f]:i.ONE_MINUS_SRC_COLOR,[Ca]:i.ONE_MINUS_SRC_ALPHA,[bf]:i.ONE_MINUS_DST_COLOR,[yf]:i.ONE_MINUS_DST_ALPHA,[wf]:i.CONSTANT_COLOR,[Tf]:i.ONE_MINUS_CONSTANT_COLOR,[Af]:i.CONSTANT_ALPHA,[Rf]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(F,ve,Me,Ne,ue,re,Be,it,Tt,gt){if(F===ri){v===!0&&(_e(i.BLEND),v=!1);return}if(v===!1&&(ie(i.BLEND),v=!0),F!==uf){if(F!==m||gt!==_){if((p!==Oi||x!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,x=Oi),gt)switch(F){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFunc(i.ONE,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,y=null,E=null,A=null,R.set(0,0,0),P=0,m=F,_=gt}return}ue=ue||ve,re=re||Me,Be=Be||Ne,(ve!==p||ue!==x)&&(i.blendEquationSeparate(j[ve],j[ue]),p=ve,x=ue),(Me!==M||Ne!==y||re!==E||Be!==A)&&(i.blendFuncSeparate(L[Me],L[Ne],L[re],L[Be]),M=Me,y=Ne,E=re,A=Be),(it.equals(R)===!1||Tt!==P)&&(i.blendColor(it.r,it.g,it.b,Tt),R.copy(it),P=Tt),m=F,_=!1}function se(F,ve){F.side===en?_e(i.CULL_FACE):ie(i.CULL_FACE);let Me=F.side===tn;ve&&(Me=!Me),Z(Me),F.blending===ys&&F.transparent===!1?Q(ri):Q(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Ne=F.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),le(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function ne(F){F!==cf?(ie(i.CULL_FACE),F!==T&&(F===cc?i.cullFace(i.BACK):F===hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),T=F}function fe(F){F!==I&&(W&&i.lineWidth(F),I=F)}function le(F,ve,Me){F?(ie(i.POLYGON_OFFSET_FILL),(N!==ve||z!==Me)&&(i.polygonOffset(ve,Me),N=ve,z=Me)):_e(i.POLYGON_OFFSET_FILL)}function me(F){F?ie(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Qe(F){F===void 0&&(F=i.TEXTURE0+B-1),ee!==F&&(i.activeTexture(F),ee=F)}function Je(F,ve,Me){Me===void 0&&(ee===null?Me=i.TEXTURE0+B-1:Me=ee);let Ne=te[Me];Ne===void 0&&(Ne={type:void 0,texture:void 0},te[Me]=Ne),(Ne.type!==F||Ne.texture!==ve)&&(ee!==Me&&(i.activeTexture(Me),ee=Me),i.bindTexture(F,ve||J[F]),Ne.type=F,Ne.texture=ve)}function C(){const F=te[ee];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(F){Oe.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Oe.copy(F))}function et(F){Xe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Xe.copy(F))}function ke(F,ve){let Me=c.get(ve);Me===void 0&&(Me=new WeakMap,c.set(ve,Me));let Ne=Me.get(F);Ne===void 0&&(Ne=i.getUniformBlockIndex(ve,F.name),Me.set(F,Ne))}function we(F,ve){const Ne=c.get(ve).get(F);l.get(ve)!==Ne&&(i.uniformBlockBinding(ve,Ne,F.__bindingPointIndex),l.set(ve,Ne))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ee=null,te={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,y=null,x=null,E=null,A=null,R=new xe(0,0,0),P=0,_=!1,S=null,T=null,I=null,N=null,z=null,Oe.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:_e,bindFramebuffer:Ee,drawBuffers:ye,useProgram:Ye,setBlending:Q,setMaterial:se,setFlipSided:Z,setCullFace:ne,setLineWidth:fe,setPolygonOffset:le,setScissorTest:me,activeTexture:Qe,bindTexture:Je,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Ie,texImage3D:he,updateUBOMapping:ke,uniformBlockBinding:we,texStorage2D:ge,texStorage3D:Fe,texSubImage2D:$,texSubImage3D:oe,compressedTexSubImage2D:K,compressedTexSubImage3D:Te,scissor:Re,viewport:et,reset:st}}function Fv(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):_o("canvas")}function v(C,b,V){let $=1;const oe=Je(C);if((oe.width>V||oe.height>V)&&($=V/Math.max(oe.width,oe.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor($*oe.width),Te=Math.floor($*oe.height);u===void 0&&(u=g(K,Te));const ge=b?g(K,Te):u;return ge.width=K,ge.height=Te,ge.getContext("2d").drawImage(C,0,0,K,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+K+"x"+Te+")."),ge}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,b,V,$,oe=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=b;if(b===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),b===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),b===i.RGBA){const Te=oe?vo:ft.getTransfer($);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=Te===vt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(C,b){let V;return C?b===null||b===qi||b===ur?V=i.DEPTH24_STENCIL8:b===kn?V=i.DEPTH32F_STENCIL8:b===hr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qi||b===ur?V=i.DEPTH_COMPONENT24:b===kn?V=i.DEPTH_COMPONENT32F:b===hr&&(V=i.DEPTH_COMPONENT16),V}function E(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==mn&&C.minFilter!==Bn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function A(C){const b=C.target;b.removeEventListener("dispose",A),P(b),b.isVideoTexture&&h.delete(b)}function R(C){const b=C.target;b.removeEventListener("dispose",R),S(b)}function P(C){const b=n.get(C);if(b.__webglInit===void 0)return;const V=C.source,$=d.get(V);if($){const oe=$[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&_(C),Object.keys($).length===0&&d.delete(V)}n.remove(C)}function _(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const V=C.source,$=d.get(V);delete $[b.__cacheKey],o.memory.textures--}function S(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let oe=0;oe<b.__webglFramebuffer[$].length;oe++)i.deleteFramebuffer(b.__webglFramebuffer[$][oe]);else i.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)i.deleteFramebuffer(b.__webglFramebuffer[$]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=C.textures;for(let $=0,oe=V.length;$<oe;$++){const K=n.get(V[$]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(V[$])}n.remove(C)}let T=0;function I(){T=0}function N(){const C=T;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),T+=1,C}function z(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function B(C,b){const V=n.get(C);if(C.isVideoTexture&&me(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,C,b);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function W(C,b){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){J(V,C,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function Y(C,b){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){J(V,C,b);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function D(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){ie(V,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}const ee={[Rs]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},te={[mn]:i.NEAREST,[Lf]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Oo]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},pe={[Nf]:i.NEVER,[Hf]:i.ALWAYS,[Ff]:i.LESS,[nu]:i.LEQUAL,[zf]:i.EQUAL,[kf]:i.GEQUAL,[Of]:i.GREATER,[Bf]:i.NOTEQUAL};function Le(C,b){if(b.type===kn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Bn||b.magFilter===Oo||b.magFilter===wr||b.magFilter===Vi||b.minFilter===Bn||b.minFilter===Oo||b.minFilter===wr||b.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ee[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ee[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ee[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,te[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,te[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,pe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mn||b.minFilter!==wr&&b.minFilter!==Vi||b.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Oe(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",A));const $=b.source;let oe=d.get($);oe===void 0&&(oe={},d.set($,oe));const K=z(b);if(K!==C.__cacheKey){oe[K]===void 0&&(oe[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),oe[K].usedTimes++;const Te=oe[C.__cacheKey];Te!==void 0&&(oe[C.__cacheKey].usedTimes--,Te.usedTimes===0&&_(b)),C.__cacheKey=K,C.__webglTexture=oe[K].texture}return V}function Xe(C,b,V){return Math.floor(Math.floor(C/V)/b)}function qe(C,b,V,$){const K=C.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,$,b.data);else{K.sort((he,Re)=>he.start-Re.start);let Te=0;for(let he=1;he<K.length;he++){const Re=K[Te],et=K[he],ke=Re.start+Re.count,we=Xe(et.start,b.width,4),st=Xe(Re.start,b.width,4);et.start<=ke+1&&we===st&&Xe(et.start+et.count-1,b.width,4)===we?Re.count=Math.max(Re.count,et.start+et.count-Re.start):(++Te,K[Te]=et)}K.length=Te+1;const ge=i.getParameter(i.UNPACK_ROW_LENGTH),Fe=i.getParameter(i.UNPACK_SKIP_PIXELS),Ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let he=0,Re=K.length;he<Re;he++){const et=K[he],ke=Math.floor(et.start/4),we=Math.ceil(et.count/4),st=ke%b.width,F=Math.floor(ke/b.width),ve=we,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,st),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,st,F,ve,Me,V,$,b.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function J(C,b,V){let $=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=i.TEXTURE_3D);const oe=Oe(C,b),K=b.source;t.bindTexture($,C.__webglTexture,i.TEXTURE0+V);const Te=n.get(K);if(K.version!==Te.__version||oe===!0){t.activeTexture(i.TEXTURE0+V);const ge=ft.getPrimaries(ft.workingColorSpace),Fe=b.colorSpace===yi?null:ft.getPrimaries(b.colorSpace),Ie=b.colorSpace===yi||ge===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let he=v(b.image,!1,s.maxTextureSize);he=Qe(b,he);const Re=r.convert(b.format,b.colorSpace),et=r.convert(b.type);let ke=y(b.internalFormat,Re,et,b.colorSpace,b.isVideoTexture);Le($,b);let we;const st=b.mipmaps,F=b.isVideoTexture!==!0,ve=Te.__version===void 0||oe===!0,Me=K.dataReady,Ne=E(b,he);if(b.isDepthTexture)ke=x(b.format===dr,b.type),ve&&(F?t.texStorage2D(i.TEXTURE_2D,1,ke,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,ke,he.width,he.height,0,Re,et,null));else if(b.isDataTexture)if(st.length>0){F&&ve&&t.texStorage2D(i.TEXTURE_2D,Ne,ke,st[0].width,st[0].height);for(let ue=0,re=st.length;ue<re;ue++)we=st[ue],F?Me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,we.width,we.height,Re,et,we.data):t.texImage2D(i.TEXTURE_2D,ue,ke,we.width,we.height,0,Re,et,we.data);b.generateMipmaps=!1}else F?(ve&&t.texStorage2D(i.TEXTURE_2D,Ne,ke,he.width,he.height),Me&&qe(b,he,Re,et)):t.texImage2D(i.TEXTURE_2D,0,ke,he.width,he.height,0,Re,et,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ke,st[0].width,st[0].height,he.depth);for(let ue=0,re=st.length;ue<re;ue++)if(we=st[ue],b.format!==Ln)if(Re!==null)if(F){if(Me)if(b.layerUpdates.size>0){const Be=$c(we.width,we.height,b.format,b.type);for(const it of b.layerUpdates){const Tt=we.data.subarray(it*Be/we.data.BYTES_PER_ELEMENT,(it+1)*Be/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,it,we.width,we.height,1,Re,Tt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,we.width,we.height,he.depth,Re,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ke,we.width,we.height,he.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,we.width,we.height,he.depth,Re,et,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ke,we.width,we.height,he.depth,0,Re,et,we.data)}else{F&&ve&&t.texStorage2D(i.TEXTURE_2D,Ne,ke,st[0].width,st[0].height);for(let ue=0,re=st.length;ue<re;ue++)we=st[ue],b.format!==Ln?Re!==null?F?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,we.width,we.height,Re,we.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ke,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,we.width,we.height,Re,et,we.data):t.texImage2D(i.TEXTURE_2D,ue,ke,we.width,we.height,0,Re,et,we.data)}else if(b.isDataArrayTexture)if(F){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ke,he.width,he.height,he.depth),Me)if(b.layerUpdates.size>0){const ue=$c(he.width,he.height,b.format,b.type);for(const re of b.layerUpdates){const Be=he.data.subarray(re*ue/he.data.BYTES_PER_ELEMENT,(re+1)*ue/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,he.width,he.height,1,Re,et,Be)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Re,et,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,he.width,he.height,he.depth,0,Re,et,he.data);else if(b.isData3DTexture)F?(ve&&t.texStorage3D(i.TEXTURE_3D,Ne,ke,he.width,he.height,he.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Re,et,he.data)):t.texImage3D(i.TEXTURE_3D,0,ke,he.width,he.height,he.depth,0,Re,et,he.data);else if(b.isFramebufferTexture){if(ve)if(F)t.texStorage2D(i.TEXTURE_2D,Ne,ke,he.width,he.height);else{let ue=he.width,re=he.height;for(let Be=0;Be<Ne;Be++)t.texImage2D(i.TEXTURE_2D,Be,ke,ue,re,0,Re,et,null),ue>>=1,re>>=1}}else if(st.length>0){if(F&&ve){const ue=Je(st[0]);t.texStorage2D(i.TEXTURE_2D,Ne,ke,ue.width,ue.height)}for(let ue=0,re=st.length;ue<re;ue++)we=st[ue],F?Me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Re,et,we):t.texImage2D(i.TEXTURE_2D,ue,ke,Re,et,we);b.generateMipmaps=!1}else if(F){if(ve){const ue=Je(he);t.texStorage2D(i.TEXTURE_2D,Ne,ke,ue.width,ue.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,et,he)}else t.texImage2D(i.TEXTURE_2D,0,ke,Re,et,he);m(b)&&p($),Te.__version=K.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ie(C,b,V){if(b.image.length!==6)return;const $=Oe(C,b),oe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const K=n.get(oe);if(oe.version!==K.__version||$===!0){t.activeTexture(i.TEXTURE0+V);const Te=ft.getPrimaries(ft.workingColorSpace),ge=b.colorSpace===yi?null:ft.getPrimaries(b.colorSpace),Fe=b.colorSpace===yi||Te===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const Ie=b.isCompressedTexture||b.image[0].isCompressedTexture,he=b.image[0]&&b.image[0].isDataTexture,Re=[];for(let re=0;re<6;re++)!Ie&&!he?Re[re]=v(b.image[re],!0,s.maxCubemapSize):Re[re]=he?b.image[re].image:b.image[re],Re[re]=Qe(b,Re[re]);const et=Re[0],ke=r.convert(b.format,b.colorSpace),we=r.convert(b.type),st=y(b.internalFormat,ke,we,b.colorSpace),F=b.isVideoTexture!==!0,ve=K.__version===void 0||$===!0,Me=oe.dataReady;let Ne=E(b,et);Le(i.TEXTURE_CUBE_MAP,b);let ue;if(Ie){F&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,st,et.width,et.height);for(let re=0;re<6;re++){ue=Re[re].mipmaps;for(let Be=0;Be<ue.length;Be++){const it=ue[Be];b.format!==Ln?ke!==null?F?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,0,0,it.width,it.height,ke,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,st,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,0,0,it.width,it.height,ke,we,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,st,it.width,it.height,0,ke,we,it.data)}}}else{if(ue=b.mipmaps,F&&ve){ue.length>0&&Ne++;const re=Je(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,st,re.width,re.height)}for(let re=0;re<6;re++)if(he){F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Re[re].width,Re[re].height,ke,we,Re[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,st,Re[re].width,Re[re].height,0,ke,we,Re[re].data);for(let Be=0;Be<ue.length;Be++){const Tt=ue[Be].image[re].image;F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,0,0,Tt.width,Tt.height,ke,we,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,st,Tt.width,Tt.height,0,ke,we,Tt.data)}}else{F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ke,we,Re[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,st,ke,we,Re[re]);for(let Be=0;Be<ue.length;Be++){const it=ue[Be];F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,0,0,ke,we,it.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,st,ke,we,it.image[re])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),K.__version=oe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function _e(C,b,V,$,oe,K){const Te=r.convert(V.format,V.colorSpace),ge=r.convert(V.type),Fe=y(V.internalFormat,Te,ge,V.colorSpace),Ie=n.get(b),he=n.get(V);if(he.__renderTarget=b,!Ie.__hasExternalTextures){const Re=Math.max(1,b.width>>K),et=Math.max(1,b.height>>K);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,K,Fe,Re,et,b.depth,0,Te,ge,null):t.texImage2D(oe,K,Fe,Re,et,0,Te,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,oe,he.__webglTexture,0,fe(b)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,oe,he.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(C,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const $=b.depthTexture,oe=$&&$.isDepthTexture?$.type:null,K=x(b.stencilBuffer,oe),Te=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=fe(b);le(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,K,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,C)}else{const $=b.textures;for(let oe=0;oe<$.length;oe++){const K=$[oe],Te=r.convert(K.format,K.colorSpace),ge=r.convert(K.type),Fe=y(K.internalFormat,Te,ge,K.colorSpace),Ie=fe(b);V&&le(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Fe,b.width,b.height):le(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);const oe=$.__webglTexture,K=fe(b);if(b.depthTexture.format===fr)le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(b.depthTexture.format===dr)le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ye(C){const b=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const $=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){const oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",oe)};$.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=$}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const $=C.texture.mipmaps;$&&$.length>0?ye(b.__webglFramebuffer[0],C):ye(b.__webglFramebuffer,C)}else if(V){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=i.createRenderbuffer(),Ee(b.__webglDepthbuffer[$],C,!1);else{const oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,K)}}else{const $=C.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ee(b.__webglDepthbuffer,C,!1);else{const oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(C,b,V){const $=n.get(C);b!==void 0&&_e($.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ye(C)}function L(C){const b=C.texture,V=n.get(C),$=n.get(b);C.addEventListener("dispose",R);const oe=C.textures,K=C.isWebGLCubeRenderTarget===!0,Te=oe.length>1;if(Te||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=b.version,o.memory.textures++),K){V.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[ge]=[];for(let Fe=0;Fe<b.mipmaps.length;Fe++)V.__webglFramebuffer[ge][Fe]=i.createFramebuffer()}else V.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ge=0;ge<b.mipmaps.length;ge++)V.__webglFramebuffer[ge]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ge=0,Fe=oe.length;ge<Fe;ge++){const Ie=n.get(oe[ge]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&le(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ge=0;ge<oe.length;ge++){const Fe=oe[ge];V.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ge]);const Ie=r.convert(Fe.format,Fe.colorSpace),he=r.convert(Fe.type),Re=y(Fe.internalFormat,Ie,he,Fe.colorSpace,C.isXRRenderTarget===!0),et=fe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,Re,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,V.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Le(i.TEXTURE_CUBE_MAP,b);for(let ge=0;ge<6;ge++)if(b.mipmaps&&b.mipmaps.length>0)for(let Fe=0;Fe<b.mipmaps.length;Fe++)_e(V.__webglFramebuffer[ge][Fe],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe);else _e(V.__webglFramebuffer[ge],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ge=0,Fe=oe.length;ge<Fe;ge++){const Ie=oe[ge],he=n.get(Ie);let Re=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Re=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,he.__webglTexture),Le(Re,Ie),_e(V.__webglFramebuffer,C,Ie,i.COLOR_ATTACHMENT0+ge,Re,0),m(Ie)&&p(Re)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ge=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,$.__webglTexture),Le(ge,b),b.mipmaps&&b.mipmaps.length>0)for(let Fe=0;Fe<b.mipmaps.length;Fe++)_e(V.__webglFramebuffer[Fe],C,b,i.COLOR_ATTACHMENT0,ge,Fe);else _e(V.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ge,0);m(b)&&p(ge),t.unbindTexture()}C.depthBuffer&&Ye(C)}function Q(C){const b=C.textures;for(let V=0,$=b.length;V<$;V++){const oe=b[V];if(m(oe)){const K=M(C),Te=n.get(oe).__webglTexture;t.bindTexture(K,Te),p(K),t.unbindTexture()}}}const se=[],Z=[];function ne(C){if(C.samples>0){if(le(C)===!1){const b=C.textures,V=C.width,$=C.height;let oe=i.COLOR_BUFFER_BIT;const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(C),ge=b.length>1;if(ge)for(let Ie=0;Ie<b.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const Fe=C.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ie=0;Ie<b.length;Ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ie]);const he=n.get(b[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,V,$,0,0,V,$,oe,i.NEAREST),l===!0&&(se.length=0,Z.length=0,se.push(i.COLOR_ATTACHMENT0+Ie),C.depthBuffer&&C.resolveDepthBuffer===!1&&(se.push(K),Z.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Ie=0;Ie<b.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ie]);const he=n.get(b[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function fe(C){return Math.min(s.maxSamples,C.samples)}function le(C){const b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function me(C){const b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Qe(C,b){const V=C.colorSpace,$=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Cs&&V!==yi&&(ft.getTransfer(V)===vt?($!==Ln||oe!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=W,this.setTexture3D=Y,this.setTextureCube=D,this.rebindTextures=j,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=le}function zv(i,e){function t(n,s=yi){let r;const o=ft.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$h)return i.BYTE;if(n===Zh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===Ln)return i.RGBA;if(n===fr)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===eu)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Ha||n===Ga||n===Va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===$a||n===Za||n===Ka||n===Ja||n===ja||n===Qa||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ll||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===fl||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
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

}`;class kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new xu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new $t({vertexShader:Ov,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hv extends zs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new kv,p={},M=t.getContextAttributes();let y=null,x=null;const E=[],A=[],R=new ce;let P=null;const _=new Sn;_.viewport=new It;const S=new Sn;S.viewport=new It;const T=[_,S],I=new ap;let N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ie=E[J];return ie===void 0&&(ie=new aa,E[J]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(J){let ie=E[J];return ie===void 0&&(ie=new aa,E[J]=ie),ie.getGripSpace()},this.getHand=function(J){let ie=E[J];return ie===void 0&&(ie=new aa,E[J]=ie),ie.getHandSpace()};function B(J){const ie=A.indexOf(J.inputSource);if(ie===-1)return;const _e=E[ie];_e!==void 0&&(_e.update(J.inputSource,J.frame,c||o),_e.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<E.length;J++){const ie=A[J];ie!==null&&(A[J]=null,E[J].disconnect(ie))}N=null,z=null,m.reset();for(const J in p)delete p[J];e.setRenderTarget(y),f=null,d=null,u=null,s=null,x=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ee=null,ye=null;M.depth&&(ye=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?dr:fr,Ee=M.stencil?ur:qi);const Ye={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new In(d.textureWidth,d.textureHeight,{format:Ln,type:Xn,depthTexture:new vu(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new In(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(J){for(let ie=0;ie<J.removed.length;ie++){const _e=J.removed[ie],Ee=A.indexOf(_e);Ee>=0&&(A[Ee]=null,E[Ee].disconnect(_e))}for(let ie=0;ie<J.added.length;ie++){const _e=J.added[ie];let Ee=A.indexOf(_e);if(Ee===-1){for(let Ye=0;Ye<E.length;Ye++)if(Ye>=A.length){A.push(_e),Ee=Ye;break}else if(A[Ye]===null){A[Ye]=_e,Ee=Ye;break}if(Ee===-1)break}const ye=E[Ee];ye&&ye.connect(_e)}}const D=new U,ee=new U;function te(J,ie,_e){D.setFromMatrixPosition(ie.matrixWorld),ee.setFromMatrixPosition(_e.matrixWorld);const Ee=D.distanceTo(ee),ye=ie.projectionMatrix.elements,Ye=_e.projectionMatrix.elements,j=ye[14]/(ye[10]-1),L=ye[14]/(ye[10]+1),Q=(ye[9]+1)/ye[5],se=(ye[9]-1)/ye[5],Z=(ye[8]-1)/ye[0],ne=(Ye[8]+1)/Ye[0],fe=j*Z,le=j*ne,me=Ee/(-Z+ne),Qe=me*-Z;if(ie.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Qe),J.translateZ(me),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ye[10]===-1)J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Je=j+me,C=L+me,b=fe-Qe,V=le+(Ee-Qe),$=Q*L/C*Je,oe=se*L/C*Je;J.projectionMatrix.makePerspective(b,V,$,oe,Je,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function pe(J,ie){ie===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ie.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ie=J.near,_e=J.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),I.near=S.near=_.near=ie,I.far=S.far=_.far=_e,(N!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,z=I.far),I.layers.mask=J.layers.mask|6,_.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const Ee=J.parent,ye=I.cameras;pe(I,Ee);for(let Ye=0;Ye<ye.length;Ye++)pe(ye[Ye],Ee);ye.length===2?te(I,_,S):I.projectionMatrix.copy(_.projectionMatrix),Le(J,I,Ee)};function Le(J,ie,_e){_e===null?J.matrix.copy(ie.matrixWorld):(J.matrix.copy(_e.matrixWorld),J.matrix.invert(),J.matrix.multiply(ie.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ml*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(J){return p[J]};let Oe=null;function Xe(J,ie){if(h=ie.getViewerPose(c||o),g=ie,h!==null){const _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ee=!1;_e.length!==I.cameras.length&&(I.cameras.length=0,Ee=!0);for(let L=0;L<_e.length;L++){const Q=_e[L];let se=null;if(f!==null)se=f.getViewport(Q);else{const ne=u.getViewSubImage(d,Q);se=ne.viewport,L===0&&(e.setRenderTargetTextures(x,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(x))}let Z=T[L];Z===void 0&&(Z=new Sn,Z.layers.enable(L),Z.viewport=new It,T[L]=Z),Z.matrix.fromArray(Q.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(se.x,se.y,se.width,se.height),L===0&&(I.matrix.copy(Z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ee===!0&&I.cameras.push(Z)}const ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const L=u.getDepthInformation(_e[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<_e.length;L++){const Q=_e[L].camera;if(Q){let se=p[Q];se||(se=new xu,p[Q]=se);const Z=u.getCameraImage(Q);se.sourceTexture=Z}}}}for(let _e=0;_e<E.length;_e++){const Ee=A[_e],ye=E[_e];Ee!==null&&ye!==void 0&&ye.update(Ee,ie,c||o)}Oe&&Oe(J,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const qe=new Cu;qe.setAnimationLoop(Xe),this.setAnimationLoop=function(J){Oe=J},this.dispose=function(){}}}const Di=new on,Gv=new pt;function Vv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,hu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),y=M.envMap,x=M.envMapRotation;y&&(m.envMap.value=y,Di.copy(x),Di.x*=-1,Di.y*=-1,Di.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(Di)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wv(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const x=y.program;n.uniformBlockBinding(M,x)}function c(M,y){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));const E=y.program;n.updateUBOMapping(M,E);const A=e.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){const y=u();M.__bindingPointIndex=y;const x=i.createBuffer(),E=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=s[M.id],x=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,R=x.length;A<R;A++){const P=Array.isArray(x[A])?x[A]:[x[A]];for(let _=0,S=P.length;_<S;_++){const T=P[_];if(f(T,A,_,E)===!0){const I=T.__offset,N=Array.isArray(T.value)?T.value:[T.value];let z=0;for(let B=0;B<N.length;B++){const W=N[B],Y=v(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,I+z,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,z),z+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,y,x,E){const A=M.value,R=y+"_"+x;if(E[R]===void 0)return typeof A=="number"||typeof A=="boolean"?E[R]=A:E[R]=A.clone(),!0;{const P=E[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return E[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(M){const y=M.uniforms;let x=0;const E=16;for(let R=0,P=y.length;R<P;R++){const _=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,T=_.length;S<T;S++){const I=_[S],N=Array.isArray(I.value)?I.value:[I.value];for(let z=0,B=N.length;z<B;z++){const W=N[z],Y=v(W),D=x%E,ee=D%Y.boundary,te=D+ee;x+=ee,te!==0&&E-te<Y.storage&&(x+=E-te),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=Y.storage}}}const A=x%E;return A>0&&(x+=E-A),M.__size=x,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Xv{constructor(e={}){const{canvas:t=Wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let E=!1;this._outputColorSpace=rn;let A=0,R=0,P=null,_=-1,S=null;const T=new It,I=new It;let N=null;const z=new xe(0);let B=0,W=t.width,Y=t.height,D=1,ee=null,te=null;const pe=new It(0,0,W,Y),Le=new It(0,0,W,Y);let Oe=!1;const Xe=new Gl;let qe=!1,J=!1;const ie=new pt,_e=new U,Ee=new It,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function j(){return P===null?D:1}let L=n;function Q(w,k){return t.getContext(w,k)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pl}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ue,!1),L===null){const k="webgl2";if(L=Q(k,w),L===null)throw Q(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let se,Z,ne,fe,le,me,Qe,Je,C,b,V,$,oe,K,Te,ge,Fe,Ie,he,Re,et,ke,we,st;function F(){se=new tg(L),se.init(),ke=new zv(L,se),Z=new $m(L,se,e,ke),ne=new Nv(L,se),Z.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),fe=new sg(L),le=new Sv,me=new Fv(L,se,ne,le,Z,ke,fe),Qe=new Km(x),Je=new eg(x),C=new hp(L),we=new qm(L,C),b=new ng(L,C,fe,we),V=new og(L,b,C,fe),he=new rg(L,Z,me),ge=new Zm(le),$=new yv(x,Qe,Je,se,Z,we,ge),oe=new Vv(x,le),K=new Ev,Te=new Pv(se),Ie=new Xm(x,Qe,Je,ne,V,f,l),Fe=new Iv(x,V,Z),st=new Wv(L,fe,Z,ne),Re=new Ym(L,se,fe),et=new ig(L,se,fe),fe.programs=$.programs,x.capabilities=Z,x.extensions=se,x.properties=le,x.renderLists=K,x.shadowMap=Fe,x.state=ne,x.info=fe}F();const ve=new Hv(x,L);this.xr=ve,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(w){w!==void 0&&(D=w,this.setSize(W,Y,!1))},this.getSize=function(w){return w.set(W,Y)},this.setSize=function(w,k,X=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,Y=k,t.width=Math.floor(w*D),t.height=Math.floor(k*D),X===!0&&(t.style.width=w+"px",t.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(W*D,Y*D).floor()},this.setDrawingBufferSize=function(w,k,X){W=w,Y=k,D=X,t.width=Math.floor(w*X),t.height=Math.floor(k*X),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(pe)},this.setViewport=function(w,k,X,q){w.isVector4?pe.set(w.x,w.y,w.z,w.w):pe.set(w,k,X,q),ne.viewport(T.copy(pe).multiplyScalar(D).round())},this.getScissor=function(w){return w.copy(Le)},this.setScissor=function(w,k,X,q){w.isVector4?Le.set(w.x,w.y,w.z,w.w):Le.set(w,k,X,q),ne.scissor(I.copy(Le).multiplyScalar(D).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(w){ne.setScissorTest(Oe=w)},this.setOpaqueSort=function(w){ee=w},this.setTransparentSort=function(w){te=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,X=!0){let q=0;if(w){let G=!1;if(P!==null){const de=P.texture.format;G=de===Ol||de===zl||de===Fl}if(G){const de=P.texture.type,Ae=de===Xn||de===qi||de===hr||de===ur||de===Il||de===Ul,ze=Ie.getClearColor(),Ue=Ie.getClearAlpha(),je=ze.r,tt=ze.g,Ve=ze.b;Ae?(g[0]=je,g[1]=tt,g[2]=Ve,g[3]=Ue,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=je,v[1]=tt,v[2]=Ve,v[3]=Ue,L.clearBufferiv(L.COLOR,0,v))}else q|=L.COLOR_BUFFER_BIT}k&&(q|=L.DEPTH_BUFFER_BIT),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ie.dispose(),K.dispose(),Te.dispose(),le.dispose(),Qe.dispose(),Je.dispose(),V.dispose(),we.dispose(),st.dispose(),$.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Nn),ve.removeEventListener("sessionend",ic),wi.stop()};function Me(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const w=fe.autoReset,k=Fe.enabled,X=Fe.autoUpdate,q=Fe.needsUpdate,G=Fe.type;F(),fe.autoReset=w,Fe.enabled=k,Fe.autoUpdate=X,Fe.needsUpdate=q,Fe.type=G}function ue(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function re(w){const k=w.target;k.removeEventListener("dispose",re),Be(k)}function Be(w){it(w),le.remove(w)}function it(w){const k=le.get(w).programs;k!==void 0&&(k.forEach(function(X){$.releaseProgram(X)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,X,q,G,de){k===null&&(k=ye);const Ae=G.isMesh&&G.matrixWorld.determinant()<0,ze=nf(w,k,X,q,G);ne.setMaterial(q,Ae);let Ue=X.index,je=1;if(q.wireframe===!0){if(Ue=b.getWireframeAttribute(X),Ue===void 0)return;je=2}const tt=X.drawRange,Ve=X.attributes.position;let ht=tt.start*je,yt=(tt.start+tt.count)*je;de!==null&&(ht=Math.max(ht,de.start*je),yt=Math.min(yt,(de.start+de.count)*je)),Ue!==null?(ht=Math.max(ht,0),yt=Math.min(yt,Ue.count)):Ve!=null&&(ht=Math.max(ht,0),yt=Math.min(yt,Ve.count));const Dt=yt-ht;if(Dt<0||Dt===1/0)return;we.setup(G,q,ze,X,Ue);let At,Et=Re;if(Ue!==null&&(At=C.get(Ue),Et=et,Et.setIndex(At)),G.isMesh)q.wireframe===!0?(ne.setLineWidth(q.wireframeLinewidth*j()),Et.setMode(L.LINES)):Et.setMode(L.TRIANGLES);else if(G.isLine){let Ke=q.linewidth;Ke===void 0&&(Ke=1),ne.setLineWidth(Ke*j()),G.isLineSegments?Et.setMode(L.LINES):G.isLineLoop?Et.setMode(L.LINE_LOOP):Et.setMode(L.LINE_STRIP)}else G.isPoints?Et.setMode(L.POINTS):G.isSprite&&Et.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Et.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ke=G._multiDrawStarts,Ct=G._multiDrawCounts,dt=G._multiDrawCount,an=Ue?C.get(Ue).bytesPerElement:1,Ji=le.get(q).currentProgram.getUniforms();for(let ln=0;ln<dt;ln++)Ji.setValue(L,"_gl_DrawID",ln),Et.render(Ke[ln]/an,Ct[ln])}else if(G.isInstancedMesh)Et.renderInstances(ht,Dt,G.count);else if(X.isInstancedBufferGeometry){const Ke=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ct=Math.min(X.instanceCount,Ke);Et.renderInstances(ht,Dt,Ct)}else Et.render(ht,Dt)};function Tt(w,k,X){w.transparent===!0&&w.side===en&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,Er(w,k,X),w.side=Ei,w.needsUpdate=!0,Er(w,k,X),w.side=en):Er(w,k,X)}this.compile=function(w,k,X=null){X===null&&(X=w),p=Te.get(X),p.init(k),y.push(p),X.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),w!==X&&w.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const q=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const de=G.material;if(de)if(Array.isArray(de))for(let Ae=0;Ae<de.length;Ae++){const ze=de[Ae];Tt(ze,X,G),q.add(ze)}else Tt(de,X,G),q.add(de)}),p=y.pop(),q},this.compileAsync=function(w,k,X=null){const q=this.compile(w,k,X);return new Promise(G=>{function de(){if(q.forEach(function(Ae){le.get(Ae).currentProgram.isReady()&&q.delete(Ae)}),q.size===0){G(w);return}setTimeout(de,10)}se.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let gt=null;function Yn(w){gt&&gt(w)}function Nn(){wi.stop()}function ic(){wi.start()}const wi=new Cu;wi.setAnimationLoop(Yn),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(w){gt=w,ve.setAnimationLoop(w),w===null?wi.stop():wi.start()},ve.addEventListener("sessionstart",Nn),ve.addEventListener("sessionend",ic),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(k),k=ve.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,k,P),p=Te.get(w,y.length),p.init(k),y.push(p),ie.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Xe.setFromProjectionMatrix(ie,Hn,k.reversedDepth),J=this.localClippingEnabled,qe=ge.init(this.clippingPlanes,J),m=K.get(w,M.length),m.init(),M.push(m),ve.enabled===!0&&ve.isPresenting===!0){const de=x.xr.getDepthSensingMesh();de!==null&&Fo(de,k,-1/0,x.sortObjects)}Fo(w,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ee,te),Ye=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Ye&&Ie.addToRenderList(m,w),this.info.render.frame++,qe===!0&&ge.beginShadows();const X=p.state.shadowsArray;Fe.render(X,w,k),qe===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,G=m.transmissive;if(p.setupLights(),k.isArrayCamera){const de=k.cameras;if(G.length>0)for(let Ae=0,ze=de.length;Ae<ze;Ae++){const Ue=de[Ae];rc(q,G,w,Ue)}Ye&&Ie.render(w);for(let Ae=0,ze=de.length;Ae<ze;Ae++){const Ue=de[Ae];sc(m,w,Ue,Ue.viewport)}}else G.length>0&&rc(q,G,w,k),Ye&&Ie.render(w),sc(m,w,k);P!==null&&R===0&&(me.updateMultisampleRenderTarget(P),me.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(x,w,k),we.resetDefaultState(),_=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],qe===!0&&ge.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Fo(w,k,X,q){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Xe.intersectsSprite(w)){q&&Ee.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ie);const Ae=V.update(w),ze=w.material;ze.visible&&m.push(w,Ae,ze,X,Ee.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Xe.intersectsObject(w))){const Ae=V.update(w),ze=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ee.copy(w.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Ee.copy(Ae.boundingSphere.center)),Ee.applyMatrix4(w.matrixWorld).applyMatrix4(ie)),Array.isArray(ze)){const Ue=Ae.groups;for(let je=0,tt=Ue.length;je<tt;je++){const Ve=Ue[je],ht=ze[Ve.materialIndex];ht&&ht.visible&&m.push(w,Ae,ht,X,Ee.z,Ve)}}else ze.visible&&m.push(w,Ae,ze,X,Ee.z,null)}}const de=w.children;for(let Ae=0,ze=de.length;Ae<ze;Ae++)Fo(de[Ae],k,X,q)}function sc(w,k,X,q){const G=w.opaque,de=w.transmissive,Ae=w.transparent;p.setupLightsView(X),qe===!0&&ge.setGlobalState(x.clippingPlanes,X),q&&ne.viewport(T.copy(q)),G.length>0&&br(G,k,X),de.length>0&&br(de,k,X),Ae.length>0&&br(Ae,k,X),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function rc(w,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new In(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?oi:Xn,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const de=p.state.transmissionRenderTarget[q.id],Ae=q.viewport||T;de.setSize(Ae.z*x.transmissionResolutionScale,Ae.w*x.transmissionResolutionScale);const ze=x.getRenderTarget(),Ue=x.getActiveCubeFace(),je=x.getActiveMipmapLevel();x.setRenderTarget(de),x.getClearColor(z),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),Ye&&Ie.render(X);const tt=x.toneMapping;x.toneMapping=bi;const Ve=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),qe===!0&&ge.setGlobalState(x.clippingPlanes,q),br(w,X,q),me.updateMultisampleRenderTarget(de),me.updateRenderTargetMipmap(de),se.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let yt=0,Dt=k.length;yt<Dt;yt++){const At=k[yt],Et=At.object,Ke=At.geometry,Ct=At.material,dt=At.group;if(Ct.side===en&&Et.layers.test(q.layers)){const an=Ct.side;Ct.side=tn,Ct.needsUpdate=!0,oc(Et,X,q,Ke,Ct,dt),Ct.side=an,Ct.needsUpdate=!0,ht=!0}}ht===!0&&(me.updateMultisampleRenderTarget(de),me.updateRenderTargetMipmap(de))}x.setRenderTarget(ze,Ue,je),x.setClearColor(z,B),Ve!==void 0&&(q.viewport=Ve),x.toneMapping=tt}function br(w,k,X){const q=k.isScene===!0?k.overrideMaterial:null;for(let G=0,de=w.length;G<de;G++){const Ae=w[G],ze=Ae.object,Ue=Ae.geometry,je=Ae.group;let tt=Ae.material;tt.allowOverride===!0&&q!==null&&(tt=q),ze.layers.test(X.layers)&&oc(ze,k,X,Ue,tt,je)}}function oc(w,k,X,q,G,de){w.onBeforeRender(x,k,X,q,G,de),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(x,k,X,q,w,de),G.transparent===!0&&G.side===en&&G.forceSinglePass===!1?(G.side=tn,G.needsUpdate=!0,x.renderBufferDirect(X,k,q,G,w,de),G.side=Ei,G.needsUpdate=!0,x.renderBufferDirect(X,k,q,G,w,de),G.side=en):x.renderBufferDirect(X,k,q,G,w,de),w.onAfterRender(x,k,X,q,G,de)}function Er(w,k,X){k.isScene!==!0&&(k=ye);const q=le.get(w),G=p.state.lights,de=p.state.shadowsArray,Ae=G.state.version,ze=$.getParameters(w,G.state,de,k,X),Ue=$.getProgramCacheKey(ze);let je=q.programs;q.environment=w.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(w.isMeshStandardMaterial?Je:Qe).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,je===void 0&&(w.addEventListener("dispose",re),je=new Map,q.programs=je);let tt=je.get(Ue);if(tt!==void 0){if(q.currentProgram===tt&&q.lightsStateVersion===Ae)return lc(w,ze),tt}else ze.uniforms=$.getUniforms(w),w.onBeforeCompile(ze,x),tt=$.acquireProgram(ze,Ue),je.set(Ue,tt),q.uniforms=ze.uniforms;const Ve=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ve.clippingPlanes=ge.uniform),lc(w,ze),q.needsLights=rf(w),q.lightsStateVersion=Ae,q.needsLights&&(Ve.ambientLightColor.value=G.state.ambient,Ve.lightProbe.value=G.state.probe,Ve.directionalLights.value=G.state.directional,Ve.directionalLightShadows.value=G.state.directionalShadow,Ve.spotLights.value=G.state.spot,Ve.spotLightShadows.value=G.state.spotShadow,Ve.rectAreaLights.value=G.state.rectArea,Ve.ltc_1.value=G.state.rectAreaLTC1,Ve.ltc_2.value=G.state.rectAreaLTC2,Ve.pointLights.value=G.state.point,Ve.pointLightShadows.value=G.state.pointShadow,Ve.hemisphereLights.value=G.state.hemi,Ve.directionalShadowMap.value=G.state.directionalShadowMap,Ve.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ve.spotShadowMap.value=G.state.spotShadowMap,Ve.spotLightMatrix.value=G.state.spotLightMatrix,Ve.spotLightMap.value=G.state.spotLightMap,Ve.pointShadowMap.value=G.state.pointShadowMap,Ve.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=tt,q.uniformsList=null,tt}function ac(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=po.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function lc(w,k){const X=le.get(w);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function nf(w,k,X,q,G){k.isScene!==!0&&(k=ye),me.resetTextureUnits();const de=k.fog,Ae=q.isMeshStandardMaterial?k.environment:null,ze=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Cs,Ue=(q.isMeshStandardMaterial?Je:Qe).get(q.envMap||Ae),je=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ve=!!X.morphAttributes.position,ht=!!X.morphAttributes.normal,yt=!!X.morphAttributes.color;let Dt=bi;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Dt=x.toneMapping);const At=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Et=At!==void 0?At.length:0,Ke=le.get(q),Ct=p.state.lights;if(qe===!0&&(J===!0||w!==S)){const Kt=w===S&&q.id===_;ge.setState(q,w,Kt)}let dt=!1;q.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Ct.state.version||Ke.outputColorSpace!==ze||G.isBatchedMesh&&Ke.batching===!1||!G.isBatchedMesh&&Ke.batching===!0||G.isBatchedMesh&&Ke.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ke.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ke.instancing===!1||!G.isInstancedMesh&&Ke.instancing===!0||G.isSkinnedMesh&&Ke.skinning===!1||!G.isSkinnedMesh&&Ke.skinning===!0||G.isInstancedMesh&&Ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ke.instancingMorph===!1&&G.morphTexture!==null||Ke.envMap!==Ue||q.fog===!0&&Ke.fog!==de||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ge.numPlanes||Ke.numIntersection!==ge.numIntersection)||Ke.vertexAlphas!==je||Ke.vertexTangents!==tt||Ke.morphTargets!==Ve||Ke.morphNormals!==ht||Ke.morphColors!==yt||Ke.toneMapping!==Dt||Ke.morphTargetsCount!==Et)&&(dt=!0):(dt=!0,Ke.__version=q.version);let an=Ke.currentProgram;dt===!0&&(an=Er(q,k,G));let Ji=!1,ln=!1,Hs=!1;const Pt=an.getUniforms(),xn=Ke.uniforms;if(ne.useProgram(an.program)&&(Ji=!0,ln=!0,Hs=!0),q.id!==_&&(_=q.id,ln=!0),Ji||S!==w){ne.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Pt.setValue(L,"projectionMatrix",w.projectionMatrix),Pt.setValue(L,"viewMatrix",w.matrixWorldInverse);const sn=Pt.map.cameraPosition;sn!==void 0&&sn.setValue(L,_e.setFromMatrixPosition(w.matrixWorld)),Z.logarithmicDepthBuffer&&Pt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Pt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,ln=!0,Hs=!0)}if(G.isSkinnedMesh){Pt.setOptional(L,G,"bindMatrix"),Pt.setOptional(L,G,"bindMatrixInverse");const Kt=G.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Pt.setValue(L,"boneTexture",Kt.boneTexture,me))}G.isBatchedMesh&&(Pt.setOptional(L,G,"batchingTexture"),Pt.setValue(L,"batchingTexture",G._matricesTexture,me),Pt.setOptional(L,G,"batchingIdTexture"),Pt.setValue(L,"batchingIdTexture",G._indirectTexture,me),Pt.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&Pt.setValue(L,"batchingColorTexture",G._colorsTexture,me));const _n=X.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&he.update(G,X,an),(ln||Ke.receiveShadow!==G.receiveShadow)&&(Ke.receiveShadow=G.receiveShadow,Pt.setValue(L,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(xn.envMap.value=Ue,xn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(xn.envMapIntensity.value=k.environmentIntensity),ln&&(Pt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Ke.needsLights&&sf(xn,Hs),de&&q.fog===!0&&oe.refreshFogUniforms(xn,de),oe.refreshMaterialUniforms(xn,q,D,Y,p.state.transmissionRenderTarget[w.id]),po.upload(L,ac(Ke),xn,me)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(po.upload(L,ac(Ke),xn,me),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Pt.setValue(L,"center",G.center),Pt.setValue(L,"modelViewMatrix",G.modelViewMatrix),Pt.setValue(L,"normalMatrix",G.normalMatrix),Pt.setValue(L,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Kt=q.uniformsGroups;for(let sn=0,zo=Kt.length;sn<zo;sn++){const Ti=Kt[sn];st.update(Ti,an),st.bind(Ti,an)}}return an}function sf(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function rf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,k,X){const q=le.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),le.get(w.texture).__webglTexture=k,le.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){const X=le.get(w);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};const of=L.createFramebuffer();this.setRenderTarget=function(w,k=0,X=0){P=w,A=k,R=X;let q=!0,G=null,de=!1,Ae=!1;if(w){const Ue=le.get(w);if(Ue.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(Ue.__webglFramebuffer===void 0)me.setupRenderTarget(w);else if(Ue.__hasExternalTextures)me.rebindTextures(w,le.get(w.texture).__webglTexture,le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ve=w.depthTexture;if(Ue.__boundDepthTexture!==Ve){if(Ve!==null&&le.has(Ve)&&(w.width!==Ve.image.width||w.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(w)}}const je=w.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ae=!0);const tt=le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(tt[k])?G=tt[k][X]:G=tt[k],de=!0):w.samples>0&&me.useMultisampledRTT(w)===!1?G=le.get(w).__webglMultisampledFramebuffer:Array.isArray(tt)?G=tt[X]:G=tt,T.copy(w.viewport),I.copy(w.scissor),N=w.scissorTest}else T.copy(pe).multiplyScalar(D).floor(),I.copy(Le).multiplyScalar(D).floor(),N=Oe;if(X!==0&&(G=of),ne.bindFramebuffer(L.FRAMEBUFFER,G)&&q&&ne.drawBuffers(w,G),ne.viewport(T),ne.scissor(I),ne.setScissorTest(N),de){const Ue=le.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ue.__webglTexture,X)}else if(Ae){const Ue=k;for(let je=0;je<w.textures.length;je++){const tt=le.get(w.textures[je]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+je,tt.__webglTexture,X,Ue)}}else if(w!==null&&X!==0){const Ue=le.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ue.__webglTexture,X)}_=-1},this.readRenderTargetPixels=function(w,k,X,q,G,de,Ae,ze=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ue=Ue[Ae]),Ue){ne.bindFramebuffer(L.FRAMEBUFFER,Ue);try{const je=w.textures[ze],tt=je.format,Ve=je.type;if(!Z.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-q&&X>=0&&X<=w.height-G&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ze),L.readPixels(k,X,q,G,ke.convert(tt),ke.convert(Ve),de))}finally{const je=P!==null?le.get(P).__webglFramebuffer:null;ne.bindFramebuffer(L.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(w,k,X,q,G,de,Ae,ze=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ue=Ue[Ae]),Ue)if(k>=0&&k<=w.width-q&&X>=0&&X<=w.height-G){ne.bindFramebuffer(L.FRAMEBUFFER,Ue);const je=w.textures[ze],tt=je.format,Ve=je.type;if(!Z.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ht),L.bufferData(L.PIXEL_PACK_BUFFER,de.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ze),L.readPixels(k,X,q,G,ke.convert(tt),ke.convert(Ve),0);const yt=P!==null?le.get(P).__webglFramebuffer:null;ne.bindFramebuffer(L.FRAMEBUFFER,yt);const Dt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Xf(L,Dt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ht),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,de),L.deleteBuffer(ht),L.deleteSync(Dt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,X=0){const q=Math.pow(2,-X),G=Math.floor(w.image.width*q),de=Math.floor(w.image.height*q),Ae=k!==null?k.x:0,ze=k!==null?k.y:0;me.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Ae,ze,G,de),ne.unbindTexture()};const af=L.createFramebuffer(),lf=L.createFramebuffer();this.copyTextureToTexture=function(w,k,X=null,q=null,G=0,de=null){de===null&&(G!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=G,G=0):de=0);let Ae,ze,Ue,je,tt,Ve,ht,yt,Dt;const At=w.isCompressedTexture?w.mipmaps[de]:w.image;if(X!==null)Ae=X.max.x-X.min.x,ze=X.max.y-X.min.y,Ue=X.isBox3?X.max.z-X.min.z:1,je=X.min.x,tt=X.min.y,Ve=X.isBox3?X.min.z:0;else{const _n=Math.pow(2,-G);Ae=Math.floor(At.width*_n),ze=Math.floor(At.height*_n),w.isDataArrayTexture?Ue=At.depth:w.isData3DTexture?Ue=Math.floor(At.depth*_n):Ue=1,je=0,tt=0,Ve=0}q!==null?(ht=q.x,yt=q.y,Dt=q.z):(ht=0,yt=0,Dt=0);const Et=ke.convert(k.format),Ke=ke.convert(k.type);let Ct;k.isData3DTexture?(me.setTexture3D(k,0),Ct=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(me.setTexture2DArray(k,0),Ct=L.TEXTURE_2D_ARRAY):(me.setTexture2D(k,0),Ct=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);const dt=L.getParameter(L.UNPACK_ROW_LENGTH),an=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ji=L.getParameter(L.UNPACK_SKIP_PIXELS),ln=L.getParameter(L.UNPACK_SKIP_ROWS),Hs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,At.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,At.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,je),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ve);const Pt=w.isDataArrayTexture||w.isData3DTexture,xn=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){const _n=le.get(w),Kt=le.get(k),sn=le.get(_n.__renderTarget),zo=le.get(Kt.__renderTarget);ne.bindFramebuffer(L.READ_FRAMEBUFFER,sn.__webglFramebuffer),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,zo.__webglFramebuffer);for(let Ti=0;Ti<Ue;Ti++)Pt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(w).__webglTexture,G,Ve+Ti),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(k).__webglTexture,de,Dt+Ti)),L.blitFramebuffer(je,tt,Ae,ze,ht,yt,Ae,ze,L.DEPTH_BUFFER_BIT,L.NEAREST);ne.bindFramebuffer(L.READ_FRAMEBUFFER,null),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||le.has(w)){const _n=le.get(w),Kt=le.get(k);ne.bindFramebuffer(L.READ_FRAMEBUFFER,af),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,lf);for(let sn=0;sn<Ue;sn++)Pt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_n.__webglTexture,G,Ve+sn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_n.__webglTexture,G),xn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Kt.__webglTexture,de,Dt+sn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Kt.__webglTexture,de),G!==0?L.blitFramebuffer(je,tt,Ae,ze,ht,yt,Ae,ze,L.COLOR_BUFFER_BIT,L.NEAREST):xn?L.copyTexSubImage3D(Ct,de,ht,yt,Dt+sn,je,tt,Ae,ze):L.copyTexSubImage2D(Ct,de,ht,yt,je,tt,Ae,ze);ne.bindFramebuffer(L.READ_FRAMEBUFFER,null),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else xn?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Ct,de,ht,yt,Dt,Ae,ze,Ue,Et,Ke,At.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Ct,de,ht,yt,Dt,Ae,ze,Ue,Et,At.data):L.texSubImage3D(Ct,de,ht,yt,Dt,Ae,ze,Ue,Et,Ke,At):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,de,ht,yt,Ae,ze,Et,Ke,At.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,de,ht,yt,At.width,At.height,Et,At.data):L.texSubImage2D(L.TEXTURE_2D,de,ht,yt,Ae,ze,Et,Ke,At);L.pixelStorei(L.UNPACK_ROW_LENGTH,dt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,an),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ji),L.pixelStorei(L.UNPACK_SKIP_ROWS,ln),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Hs),de===0&&k.generateMipmaps&&L.generateMipmap(Ct),ne.unbindTexture()},this.initRenderTarget=function(w){le.get(w).__webglFramebuffer===void 0&&me.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?me.setTextureCube(w,0):w.isData3DTexture?me.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?me.setTexture2DArray(w,0):me.setTexture2D(w,0),ne.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,ne.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const mo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ks{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const qv=new $l(-1,1,1,-1,0,1);class Yv extends Ft{constructor(){super(),this.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Mt([0,2,0,0,2,0],2))}}const $v=new Yv;class Kl{constructor(e){this._mesh=new He($v,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Zv extends ks{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=mr.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Kl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class xh extends ks{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Kv extends ks{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Jv{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new In(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:oi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zv(mo),this.copyPass.material.blending=ri,this.clock=new lp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}xh!==void 0&&(o instanceof xh?n=!0:o instanceof Kv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class jv extends ks{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xe}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Qv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Us extends ks{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new In(r,o,{type:oi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new In(r,o,{type:oi});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new In(r,o,{type:oi});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=Qv;this.highPassUniforms=mr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ce(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=mr.clone(mo.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader,blending:Wi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new Gn,this._fsQuad=new Kl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ce(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Us.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Us.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new $t({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new $t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Us.BlurDirectionX=new ce(1,0);Us.BlurDirectionY=new ce(0,1);const to={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ex extends ks{constructor(){super(),this.uniforms=mr.clone(to.uniforms),this.material=new tp({name:to.name,uniforms:this.uniforms,vertexShader:to.vertexShader,fragmentShader:to.fragmentShader}),this._fsQuad=new Kl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ll?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Wh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function bo(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ft;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=_h(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const g=_h(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function _h(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Ut(o,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}const Ge={size:2800,driveRadius:980,hub:{x:-15,z:28},village:{x:468,z:-168,radius:96},chateau:{x:-312,z:-352},lake:{x:-112,z:364,radius:58}},Vn=[{id:"lavenderA",type:"lavender",name:"Plateau de Lavande",x:-350,z:62,w:176,d:112,rot:.1},{id:"lavenderB",type:"lavender",name:"Champs Mauves",x:-108,z:252,w:146,d:80,rot:-.06},{id:"vineyardA",type:"vineyard",name:"Clos des Lumières",x:306,z:48,w:162,d:122,rot:.05},{id:"sunflower",type:"sunflower",name:"Champ de Tournesols",x:172,z:304,w:120,d:78,rot:-.08}],tx=[{x:210,z:455,w:190,d:100,rot:.15,color:"#c8a152"},{x:-420,z:420,w:190,d:120,rot:-.2,color:"#b89345"},{x:655,z:310,w:150,d:120,rot:.25,color:"#c7ad62"},{x:60,z:620,w:220,d:130,rot:.05,color:"#7d8a41"},{x:-650,z:280,w:130,d:170,rot:.1,color:"#bca258"},{x:-170,z:-520,w:170,d:100,rot:.3,color:"#8b8b4c"},{x:440,z:520,w:160,d:95,rot:-.1,color:"#ba9c52"}],Do=[{id:"circuit",name:"Route des Lavandes",closed:!0,width:11,surface:"asphalt",points:[[10,118],[-60,128],[-132,110],[-186,62],[-202,0],[-170,-58],[-110,-92],[-40,-96],[35,-112],[112,-112],[170,-72],[188,-10],[170,55],[110,100]]},{id:"grand",name:"Route de la Vallée",closed:!0,width:11.5,surface:"asphalt",points:[[50,125],[140,165],[250,205],[380,225],[510,190],[600,110],[630,0],[610,-90],[545,-160],[455,-185],[360,-215],[250,-265],[120,-300],[-20,-320],[-150,-320],[-270,-290],[-380,-240],[-470,-160],[-520,-40],[-505,80],[-440,160],[-340,200],[-220,205],[-120,185],[-40,150]]},{id:"hill",name:"Route du Mont",closed:!1,width:9.5,surface:"asphalt",points:[[78,-112],[64,-160],[22,-205],[-28,-252],[-18,-300],[18,-350],[78,-405],[100,-475],[62,-545],[-8,-598],[-42,-660],[-8,-720],[52,-770],[58,-840]]},{id:"drive",name:"Allée du Château",closed:!1,width:7,surface:"gravel",points:[[-283,-286],[-290,-305],[-300,-325],[-312,-342]]}],gn=[{id:"lavender-circuit",name:"Lavender Circuit",tag:"ROAD RACING",type:"circuit",route:"circuit",laps:2,rivals:3,startAnchor:[10,118],icon:"circuit",accent:"#ffd24a",reward:3500,desc:"Two laps of the classic lavender loop. Fast sweepers, a tight village-free rhythm and a festival crowd waiting on the start straight.",carClass:"A 800"},{id:"village-sprint",name:"Village Sprint",tag:"SPRINT",type:"sprint",route:"grand",laps:1,rivals:3,startAnchor:[50,125],endAnchor:[350,-220],icon:"sprint",accent:"#ff8b4a",reward:4200,desc:"Launch from the Festival and blast east through sunflowers and vineyards before threading the stone streets of Lumière.",carClass:"A 800"},{id:"vineyard-rush",name:"Vineyard Rush",tag:"SPRINT",type:"sprint",route:"grand",laps:1,rivals:3,startAnchor:[380,225],endAnchor:[-255,-298],icon:"sprint",accent:"#ffb347",reward:5e3,desc:"A high-speed dash from the vineyards, through the village and across the northern ridge to the gates of the Château.",carClass:"A 800"},{id:"mont-ventoux",name:"Mont Ventoux Hillclimb",tag:"HILLCLIMB",type:"hillclimb",route:"hill",laps:1,rivals:0,startAnchor:[64,-160],endAnchor:[58,-835],icon:"hill",accent:"#d7a4ff",reward:3e3,desc:"A solitary charge up the mountain road. Carry speed through the switchbacks and beat the clock to earn gold.",carClass:"TIME ATTACK",targets:{gold:52,silver:62,bronze:76}},{id:"lavender-drift",name:"Lavender Drift",tag:"DRIFT ZONE",type:"drift",route:"circuit",laps:1,rivals:0,startAnchor:[-190,52],endAnchor:[-28,-98],icon:"drift",accent:"#ff6ba8",reward:2800,desc:"Slide through the sweeping curves west of the Festival. Hold a clean angle, string drifts together and bank 28,000 points for gold.",carClass:"STYLE",duration:65,targets:{gold:28e3,silver:16e3,bronze:8e3}},{id:"vallee-speed",name:"Vallée Speed Zone",tag:"SPEED ZONE",type:"speed",route:"grand",laps:1,rivals:0,startAnchor:[140,165],endAnchor:[600,110],icon:"speed",accent:"#4ad9ff",reward:2600,desc:"Flat out from the Festival through the southern sweepers. Average 138 km/h across the zone to take gold.",carClass:"SPEED",targets:{gold:138,silver:120,bronze:102}}],nx={player:{name:"DH GT 512",color:1525704,stripe:16052712,accent:14956335}},Uu=[{x:-15,z:28,r:205,name:"Festival de la Lumière"},{x:-350,z:62,r:220,name:"Plateau de Lavande"},{x:306,z:48,r:220,name:"Clos des Lumières"},{x:468,z:-168,r:145,name:"Lumière-sur-Vallée"},{x:-312,z:-352,r:170,name:"Château d’Aurore"},{x:-112,z:364,r:150,name:"Lac des Reflets"},{x:30,z:-560,r:260,name:"Mont Ventoux"}],Pe=(i,e,t)=>Math.min(t,Math.max(e,i)),ut=(i,e,t)=>i+(e-i)*t,Rt=(i,e,t)=>{const n=Pe((t-i)/(e-i),0,1);return n*n*(3-2*n)},_t=(i,e,t,n)=>ut(i,e,1-Math.exp(-t*n)),Ot=Math.PI*2;function Wn(i,e){let t=(e-i)%Ot;return t>Math.PI&&(t-=Ot),t<-Math.PI&&(t+=Ot),t}function vn(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function no(i,e){let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}function Nu(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=no(t,n),c=no(t+1,n),h=no(t,n+1),u=no(t+1,n+1);return ut(ut(l,c,o),ut(h,u,o),a)}function Dn(i,e,t=4,n=2.03,s=.5){let r=.5,o=1,a=0,l=0;for(let c=0;c<t;c++)a+=r*Nu(i*o,e*o),l+=r,r*=s,o*=n;return a/l}function bs(i){if(i==null||!isFinite(i))return"--:--.---";const e=Math.floor(i/60),t=Math.floor(i%60),n=Math.floor(i%1*1e3);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}.${String(n).padStart(3,"0")}`}function yr(i){if(i==null||!isFinite(i))return"--";const e=Math.floor(i/60),t=(i%60).toFixed(2).padStart(5,"0");return e>0?`${e}:${t}`:`${t}s`}function Eo(i){return Math.round(i).toLocaleString("en-US")}function wo(i,e){let t=4.2*Math.sin(i*.0041+1.3)*Math.cos(e*.0037-.5)+2.8*Math.sin((i+e)*.0029+.7)+(Dn(i*.0042+11.3,e*.0042+4.7,4)-.5)*11;const n=Rt(300,1180,-e);t+=Math.pow(n,1.65)*108+n*28*(Dn(i*.0026+3.1,e*.0026+8.2,4)-.25);const s=Rt(560,1250,e);t+=s*s*74+s*16*Dn(i*.003+2,e*.003,3);const r=Rt(690,1280,Math.abs(i));return t+=r*r*64+r*18*Dn(i*.003+7,e*.003+3,3),t+=Rt(-140,-520,e)*Rt(-120,-420,i)*-4,t+1}Vn.forEach(i=>{i.base=wo(i.x,i.z)});function Io(i,e,t){const n=e-i.x,s=t-i.z,r=Math.cos(i.rot),o=Math.sin(i.rot);return{u:n*r+s*o,v:-n*o+s*r}}function ya(i,e,t,n,s,r,o,a){const l=Math.hypot(e-n,t-s),c=1-Rt(r,r+o,l);return ut(i,a,c)}const Sa={hub:.6,village:wo(Ge.village.x,Ge.village.z-8),chateau:wo(Ge.chateau.x-10,Ge.chateau.z+6)};function nt(i,e){let t=wo(i,e);t=ya(t,i,e,Ge.hub.x,Ge.hub.z,150,110,Sa.hub),t=ya(t,i,e,Ge.village.x,Ge.village.z,Ge.village.radius*.72,85,Sa.village),t=ya(t,i,e,Ge.chateau.x,Ge.chateau.z,46,55,Sa.chateau);for(const s of Vn){const{u:r,v:o}=Io(s,i,e),a=Math.abs(r)-s.w/2,l=Math.abs(o)-s.d/2,c=Math.max(a,l);if(c<26){const h=1-Rt(0,26,c),u=r*.008*Math.sin(s.rot)+o*.004*Math.sin(s.rot+1.2);t=ut(t,s.base+.25+u,h)}}const n=Math.hypot(i-Ge.lake.x,e-Ge.lake.z);if(n<Ge.lake.radius+42){const s=1-Rt(Ge.lake.radius-8,Ge.lake.radius+38,n);t=ut(t,-4.2+Rt(Ge.lake.radius-18,Ge.lake.radius+24,n)*2.2,s)}return t}function ix(i,e,t=1.2){const n=nt(i+t,e)-nt(i-t,e),s=nt(i,e+t)-nt(i,e-t),r=-n,o=2*t,a=-s,l=Math.hypot(r,o,a);return{x:r/l,y:o/l,z:a/l}}function sx(i,e){if(Math.hypot(i-Ge.lake.x,e-Ge.lake.z)<Ge.lake.radius-2)return{type:"water",grip:.55,drag:2.8,rough:1.4};for(const n of Vn){const{u:s,v:r}=Io(n,i,e);if(Math.abs(s)<=n.w/2+2&&Math.abs(r)<=n.d/2+2)return n.type==="lavender"?{type:"lavender",grip:.78,drag:.9,rough:1}:n.type==="vineyard"?{type:"vineyard",grip:.72,drag:1.2,rough:1.4}:{type:"field",grip:.7,drag:1.1,rough:1.2}}return{type:"grass",grip:.68,drag:1.35,rough:.9}}function Fu(i,e){for(const t of Uu)if(Math.hypot(i-t.x,e-t.z)<t.r)return t.name;return"Vallée de Lumière"}function rx(i,e){for(const t of tx){const n=i-t.x,s=e-t.z,r=Math.cos(t.rot),o=Math.sin(t.rot),a=n*r+s*o,l=-n*o+s*r;if(Math.abs(a)<t.w/2&&Math.abs(l)<t.d/2)return t}return null}const _r='"Bebas Neue", "Arial Narrow", sans-serif',Xi='"Manrope", "Helvetica Neue", sans-serif';function zt(i,e,t,{repeat:n=!1,srgb:s=!0,anisotropy:r=8}={}){const o=document.createElement("canvas");o.width=i,o.height=e;const a=o.getContext("2d");t(a,i,e);const l=new Sd(o);return s&&(l.colorSpace=rn),n&&(l.wrapS=Rs,l.wrapT=Rs),l.anisotropy=r,l.needsUpdate=!0,l}function $i(i,e,t,n,s,r,o=[1,2.4],a=[.15,.5]){for(let l=0;l<s;l++){i.fillStyle=r[Math.floor(n()*r.length)],i.globalAlpha=a[0]+n()*(a[1]-a[0]);const c=o[0]+n()*(o[1]-o[0]);i.fillRect(n()*e,n()*t,c,c*(.5+n()))}i.globalAlpha=1}function ox(){return zt(512,1024,(i,e,t)=>{const n=vn(11);i.fillStyle="#27292d",i.fillRect(0,0,e,t);for(const[o,a,l,c]of[[0,e,"#34373b",.5],[e*.22,e*.4,"#1c1e21",.35],[e*.6,e*.78,"#1c1e21",.35],[0,24,"#3a3b3c",.5],[e-24,e,"#3a3b3c",.5]])i.globalAlpha=c,i.fillStyle=l,i.fillRect(o,0,a-o,t);i.globalAlpha=1,$i(i,e,t,n,26e3,["#4b4e52","#191b1e","#5d6064","#35383c"],[1,2.2],[.15,.55]),i.strokeStyle="rgba(12,13,15,0.5)",i.lineWidth=1.2;for(let o=0;o<8;o++){let a=n()*e,l=n()*t;i.beginPath(),i.moveTo(a,l);for(let c=0;c<7;c++)a+=(n()-.5)*34,l+=n()*26+5,i.lineTo(a,l);i.stroke()}const s=o=>{i.fillStyle="rgba(238,235,222,0.88)",i.fillRect(o,0,13,t),i.fillStyle="rgba(255,250,235,0.25)",i.fillRect(o+3,0,4,t)};s(14),s(e-27),i.fillStyle="rgba(240,236,222,0.92)",i.fillRect(e/2-7,48,14,352),i.fillStyle="rgba(255,252,240,0.45)",i.fillRect(e/2-2,48,4,352),$i(i,e,t,n,5e3,["#2b2d30","#3a3c40"],[1,2],[.05,.3]);const r=i.createLinearGradient(0,0,e,0);r.addColorStop(0,"rgba(0,0,0,0.22)"),r.addColorStop(.12,"rgba(0,0,0,0)"),r.addColorStop(.88,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,0.22)"),i.fillStyle=r,i.fillRect(0,0,e,t)},{repeat:!0})}function ax(){return zt(512,512,(i,e,t)=>{const n=vn(47);i.fillStyle="#a58e6c",i.fillRect(0,0,e,t),$i(i,e,t,n,18e3,["#d6c39f","#7b674d","#bfa883","#8e7a5e","#e6d6b5"],[1,3],[.25,.8]),i.globalAlpha=.35,i.fillStyle="#bca98a",i.fillRect(20,0,12,t),i.fillRect(e-32,0,12,t),i.globalAlpha=1},{repeat:!0})}function lx(){return zt(512,512,(i,e,t)=>{const n=vn(5);i.fillStyle="#deded6",i.fillRect(0,0,e,t),$i(i,e,t,n,15e3,["#b9b9ad","#efefdf","#c8c7b5","#f6f3e2"],[2,8],[.08,.35]),$i(i,e,t,n,9e3,["#a7a792","#f4f1dc"],[1,2.5],[.15,.45]),i.strokeStyle="rgba(120,125,95,0.18)",i.lineWidth=1;for(let s=0;s<1400;s++){const r=n()*e,o=n()*t;i.beginPath(),i.moveTo(r,o),i.lineTo(r+(n()-.5)*5,o-4-n()*5),i.stroke()}},{repeat:!0})}function zu({seed:i,size:e=512,rows:t,bg:n,palette:s,highlight:r,flower:o=!0}){return zt(e,e,(a,l,c)=>{const h=vn(i);a.fillStyle=n[0],a.fillRect(0,0,l,c),$i(a,l,c,h,6e3,n,[1,4],[.15,.55]);const u=c/t;for(let d=0;d<t;d++){const f=d*u;a.fillStyle="rgba(20,16,12,0.35)",a.fillRect(0,f+u*.78,l,u*.2);const g=o?u*.66:u*.8;a.fillStyle=s[0],a.fillRect(0,f+u*.18,l,g);for(let v=0;v<420;v++){const m=h()*l,p=f+u*.16+h()*g,M=(o?2.2:3.2)+h()*(o?5.5:5);a.fillStyle=s[Math.floor(h()*s.length)],a.globalAlpha=.35+h()*.55,a.beginPath(),o?a.ellipse(m,p,M*.55,M,h()*.8-.4,0,Math.PI*2):a.ellipse(m,p,M*1.6,M,0,0,Math.PI*2),a.fill()}if(a.globalAlpha=1,r){a.fillStyle=r,a.globalAlpha=.3;for(let v=0;v<90;v++)a.fillRect(h()*l,f+u*.18+h()*g*.5,4+h()*8,1.5);a.globalAlpha=1}}},{repeat:!0})}function cx(){return zu({seed:21,rows:9,bg:["#5f5646","#756a52","#4a4337","#8a7b5d"],palette:["#4e3786","#6b4bb0","#8e64d8","#a87ff0","#c19bff","#5d4199","#3f4a45","#5c7a52"],highlight:"#e3c8ff",flower:!0})}function hx(){return zu({seed:33,rows:8,bg:["#8e7c61","#6f604c","#b09b78","#5c4f3e"],palette:["#324a22","#45642c","#5c7d34","#73933d","#2d3f22","#89a04b","#5e7a30"],highlight:"#b7d06a",flower:!1})}function ux(){return zt(512,512,(i,e,t)=>{const n=vn(51);i.fillStyle="#445b28",i.fillRect(0,0,e,t),$i(i,e,t,n,5e3,["#385022","#577035","#2d401c","#6b7d3d"],[2,7],[.2,.6]);for(let s=0;s<9;s++){const r=(s+.5)*t/9;for(let o=0;o<52;o++){const a=(o+(n()-.5)*.5)*e/52,l=6+n()*6;i.fillStyle=n()>.5?"#4c742e":"#6a8f38",i.beginPath(),i.ellipse(a+(n()-.5)*16,r+10+n()*10,l*1.3,l*.6,n()*3,0,6.3),i.fill(),i.fillStyle=n()>.35?"#ffc928":"#ffb01f";for(let c=0;c<9;c++){const h=c/9*Math.PI*2;i.beginPath(),i.ellipse(a+Math.cos(h)*l*.8,r+Math.sin(h)*l*.8,l*.62,l*.34,h,0,6.3),i.fill()}i.fillStyle="#3b2612",i.beginPath(),i.arc(a,r,l*.55,0,6.3),i.fill(),i.fillStyle="#5c3c1a",i.beginPath(),i.arc(a-l*.1,r-l*.12,l*.3,0,6.3),i.fill()}}},{repeat:!0})}function fx(){return zt(256,256,(i,e,t)=>{const n=i.createRadialGradient(e/2,t/2,8,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.35,"rgba(255,245,230,0.45)"),n.addColorStop(.7,"rgba(255,235,215,0.1)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)})}function dx(){return zt(128,128,(i,e,t)=>{const n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.85)"),n.addColorStop(.4,"rgba(255,250,245,0.35)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)})}function px(){return zt(256,256,(i,e,t)=>{const n=i.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,245,220,1)"),n.addColorStop(.12,"rgba(255,220,160,0.75)"),n.addColorStop(.35,"rgba(255,170,90,0.22)"),n.addColorStop(.7,"rgba(255,130,70,0.05)"),n.addColorStop(1,"rgba(255,120,60,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)})}function mx(i=1){const e=[["#e63946","#f4f1e8","#1d4ed8","#ffd166","#f4f1e8","#2a9d8f"],["#ff8c42","#ffd166","#ef476f","#f7f3e8","#7b2cbf","#f4a261"],["#2ec4b6","#f1faee","#ff9f1c","#e71d36","#f1faee","#3a86ff"]],t=e[i%e.length];return zt(512,512,(n,s,r)=>{const o=t.length*2;for(let l=0;l<o;l++)n.fillStyle=t[l%t.length],n.fillRect(l*s/o,0,s/o+1,r);const a=n.createLinearGradient(0,0,0,r);a.addColorStop(0,"rgba(255,255,255,0.25)"),a.addColorStop(.45,"rgba(0,0,0,0)"),a.addColorStop(.8,"rgba(0,0,0,0.25)"),a.addColorStop(1,"rgba(0,0,0,0.45)"),n.fillStyle=a,n.fillRect(0,0,s,r),n.fillStyle="rgba(20,15,10,0.85)",n.fillRect(0,r*.16,s,5),n.fillRect(0,r*.82,s,4)})}function gx({lines:i,width:e=1024,height:t=256,bg:n="#0d1424",fg:s="#ffffff",accent:r="#ffd24a",stripe:o=!0,border:a=!0}){return zt(e,t,(l,c,h)=>{l.fillStyle=n,l.fillRect(0,0,c,h);const u=l.createLinearGradient(0,0,c,h);u.addColorStop(0,"rgba(255,255,255,0.10)"),u.addColorStop(.5,"rgba(255,255,255,0)"),u.addColorStop(1,"rgba(0,0,0,0.25)"),l.fillStyle=u,l.fillRect(0,0,c,h),o&&(l.fillStyle="#1d4ed8",l.fillRect(0,0,c*.045,h),l.fillStyle="#f4f1e8",l.fillRect(c*.045,0,c*.022,h),l.fillStyle="#e63946",l.fillRect(c*.067,0,c*.045,h)),a&&(l.strokeStyle=r,l.lineWidth=6,l.strokeRect(8,8,c-16,h-16)),l.textAlign="left",l.textBaseline="middle";const d=o?c*.14:c*.05;let f=h*(i.length>1?.3:.5);for(let g=0;g<i.length;g++){const v=i[g];if(l.font=`${v.italic?"italic ":""}${v.weight||400} ${v.size||80}px ${v.font||_r}`,l.fillStyle=v.color||s,v.spacing)try{l.letterSpacing=`${v.spacing}px`}catch{}l.fillText(v.text,d,f),f+=(v.size||80)*.92+(v.gap||0)}})}function Mh(i,{bg:e="#1f4f9a",fg:t="#f7f5ef",border:n="#f7f5ef",width:s=512,height:r=256,font:o=72,arrow:a=!1}={}){return zt(s,r,(l,c,h)=>{l.fillStyle=e,l.fillRect(0,0,c,h),l.strokeStyle=n,l.lineWidth=10,l.strokeRect(10,10,c-20,h-20),l.fillStyle=t,l.textAlign="center",l.textBaseline="middle";const u=a?70:0;Array.isArray(i)||(i=[i]);const d=h*.8/i.length;i.forEach((f,g)=>{l.font=`${o}px ${Xi}`;let v=o;for(;l.measureText(f).width>c-70-u&&v>20;)v-=2,l.font=`700 ${v}px ${Xi}`;l.fillText(f,c/2-u/2,h*.1+d*(g+.5))}),a&&(l.beginPath(),l.moveTo(c-72,34),l.lineTo(c-30,h/2),l.lineTo(c-72,h-34),l.lineTo(c-72,h/2+24),l.lineTo(c-108,h/2+24),l.lineTo(c-108,h/2-24),l.lineTo(c-72,h/2-24),l.closePath(),l.fill())})}function vx(){return zt(1024,512,(i,e,t)=>{const n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#0b2a6f"),n.addColorStop(.45,"#7a3fb8"),n.addColorStop(.75,"#ff7a45"),n.addColorStop(1,"#ffd166"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="rgba(255,240,190,0.9)",i.beginPath(),i.arc(e*.72,t*.62,130,0,6.3),i.fill(),i.fillStyle="rgba(20,12,50,0.55)",i.beginPath(),i.moveTo(0,t),i.lineTo(0,t*.78),i.quadraticCurveTo(e*.2,t*.5,e*.45,t*.76),i.quadraticCurveTo(e*.65,t*.92,e,t*.66),i.lineTo(e,t),i.fill(),i.textAlign="left",i.fillStyle="#ffffff",i.font=`900 92px ${_r}`,i.fillText("DRIVING HORIZONS",46,110),i.font=`900 170px ${_r}`,i.fillStyle="#ffe08a",i.fillText("FRANCE",42,270),i.font=`700 34px ${Xi}`,i.fillStyle="rgba(255,255,255,0.9)",i.fillText("FESTIVAL DE LA LUMIÈRE  ·  LIVE NOW",48,330),i.fillStyle="#1d4ed8",i.fillRect(46,360,60,18),i.fillStyle="#f4f1e8",i.fillRect(106,360,60,18),i.fillStyle="#e63946",i.fillRect(166,360,60,18)})}function js({centerX:i,centerZ:e,width:t,depth:n,maxHeight:s,seed:r,rotY:o=0,snow:a=.62,cols:l=84,rows:c=14}){const h=new Vt(t,n,l,c);h.rotateX(-Math.PI/2);const u=h.attributes.position,d=new Float32Array(u.count*3),f=new xe,g=new xe(3820373),v=new xe(5660780),m=new xe(8354951),p=new xe(15791359),M=r*13.7;for(let E=0;E<u.count;E++){const A=u.getX(E),R=u.getZ(E),P=A/(t/2);let _=.5-R/n;const S=Math.pow(Math.max(0,1-P*P),.55),T=Rt(.02,.42,_),I=1-Rt(.86,1,_)*.25,N=Dn(A*.0016+M,3.7,5,2.05,.52),z=Dn(A*.006+M,_*2.2+8.3,4),B=Math.pow(Pe(N*1.25+z*.22-.22,0,1),1.25),W=.55+.45*Dn(A*9e-4+M*2.1,.9,3);let Y=-18+s*S*W*T*I*(.25+B*1.35);Y+=(Dn(A*.011+M,_*6+2,3)-.5)*36*S*T,u.setY(E,Y);const D=Pe(Y/s,0,1.2);f.copy(g).lerp(v,Rt(.1,.45,D)),f.lerp(m,Rt(.38,.7,D)),D>a&&f.lerp(p,Rt(a,a+.16,D)*(.65+.35*z)),f.lerp(new xe(12034446),Rt(.3,.8,D)*.16),d[E*3]=f.r,d[E*3+1]=f.g,d[E*3+2]=f.b}h.setAttribute("color",new Ut(d,3)),h.computeVertexNormals();const y=new mt({vertexColors:!0,roughness:1,metalness:0,flatShading:!0,envMapIntensity:.35}),x=new He(h,y);return x.position.set(i,0,e),x.rotation.y=o,x.matrixAutoUpdate=!1,x.updateMatrix(),x}function xx(i){const e=new dn;e.add(js({centerX:-100,centerZ:-1960,width:5600,depth:1150,maxHeight:720,seed:3,snow:.58,cols:110,rows:18})),e.add(js({centerX:450,centerZ:-1780,width:3200,depth:800,maxHeight:470,seed:8,snow:.68,cols:70,rows:12})),e.add(js({centerX:-2080,centerZ:-100,width:3100,depth:950,maxHeight:460,seed:14,rotY:Math.PI/2,snow:.7})),e.add(js({centerX:2120,centerZ:100,width:3100,depth:950,maxHeight:430,seed:21,rotY:-Math.PI/2,snow:.72})),e.add(js({centerX:0,centerZ:2100,width:4600,depth:950,maxHeight:300,seed:27,rotY:Math.PI,snow:.95})),i.scene.add(e),i.mountains=e}class qt{constructor(){this.buckets=new Map,this.stack=[new pt]}get current(){return this.stack[this.stack.length-1]}push(e,t,n,s=0,r=0,o=0){const a=new pt().compose(new U(e,t,n),new ci().setFromEuler(new on(r,s,o,"YXZ")),new U(1,1,1));return this.stack.push(this.current.clone().multiply(a)),this}pop(){return this.stack.pop(),this}add(e,t,n=0,s=0,r=0,o=0,a=0,l=0){let c=t.index?t.toNonIndexed():t.clone();for(const d of Object.keys(c.attributes))["position","normal","uv"].includes(d)||c.deleteAttribute(d);c.attributes.uv||c.setAttribute("uv",new Ut(new Float32Array(c.attributes.position.count*2),2));const h=new pt().compose(new U(n,s,r),new ci().setFromEuler(new on(o,a,l,"YXZ")),new U(1,1,1));c.applyMatrix4(h),c.applyMatrix4(this.current);let u=this.buckets.get(e);return u||(u=[],this.buckets.set(e,u)),u.push(c),t.dispose(),this}box(e,t,n,s,r=0,o=0,a=0,l=0,c=0,h=0){return this.add(e,new fi(t,n,s),r,o,a,l,c,h)}cyl(e,t,n,s,r,o=0,a=0,l=0,c=0,h=0,u=0){return this.add(e,new bt(t,n,s,r),o,a,l,c,h,u)}cone(e,t,n,s,r=0,o=0,a=0,l=0,c=0,h=0){return this.add(e,new Un(t,n,s),r,o,a,l,c,h)}sphere(e,t,n,s,r=0,o=0,a=0){return this.add(e,new Is(t,n,s),r,o,a)}build(e,t,{cast:n=!0,receive:s=!0,maxAnisotropy:r=8}={}){const o=[];for(const[a,l]of this.buckets){if(!l.length)continue;const c=l.length===1?l[0]:bo(l,!1);if(!c){console.warn("merge failed",a);continue}const h=t[a];if(!h){console.warn("missing material",a);continue}const u=new He(c,h);u.castShadow=n&&!["glass","glassLit","lampGlow","water"].includes(a),u.receiveShadow=s,u.matrixAutoUpdate=!1,e.add(u),o.push(u),l.length>1&&l.forEach(d=>d.dispose())}return this.buckets.clear(),o}}function _x(i,e,t){const n=new Yl;n.moveTo(-e/2,0),n.lineTo(e/2,0),n.lineTo(0,t),n.closePath();const s=new Po(n,{depth:i,bevelEnabled:!1});return s.translate(0,0,-i/2),s.rotateY(Math.PI/2),s}function Mx(i,e,t){const n=new Yl;n.moveTo(-i/2,0),n.lineTo(i/2,0),n.lineTo(0,e),n.closePath();const s=new Po(n,{depth:t,bevelEnabled:!1});return s.translate(0,0,-t/2),s}function ni(i,e,t,n,s,r,o,a,l,c=.55){i.add(t,_x(n,s,l),r,o,a);const h=s/2+c,u=Math.hypot(h,l)+.15,d=Math.atan2(l,h);for(const f of[1,-1])i.box(e,n+c*2,.16,u,r,o+l/2+.02,a+f*(s/4+c/2),f*d,0,0);i.box(e,n+c*2+.1,.16,.3,r,o+l+.08,a)}function yx(i){new qt;const e=i.scene,t=i.materials,n=vn(101),s=i.routes.circuit,r=i.nearestOnRoute("circuit",10,118).idx,o=s.points[r],a=Math.atan2(s.tx[r],s.tz[r]),l=s.width/2,c=nt(o.x,o.z),h=new dn;h.position.set(o.x,c,o.z),h.rotation.y=a,e.add(h);const u=new qt,d=l+1.35;for(const D of[-1,1])u.box("fabricNavy",.72,7.6,.72,D*d,3.8,0),u.box("fabricYellow",.78,.46,.78,D*d,.4,0),u.box("fabricRed",.78,.24,.78,D*d,.78,0),u.box("iron",1.25,.3,1.25,D*d,.15,0),u.box("lampGlow",.34,.14,.34,D*d,7.35,.38),u.box("lampGlow",.34,.14,.34,D*d,7.05,-.38),["fabricBlue","whiteFabric","fabricRed"].forEach((ee,te)=>{for(const pe of[.37,-.37])u.box(ee,.76,1.15,.035,D*d,6+te*1.15-1.9,pe)}),i.colliders.push({x:o.x+s.lx[r]*D*d,z:o.z+s.lz[r]*D*d,r:.75,kind:"gantry"});u.box("fabricNavy",d*2+.75,.62,.62,0,7.55,0),u.box("fabricYellow",d*2+.2,.13,.66,0,7.2,0);for(let D=-5;D<=5;D++)u.box("iron",.09,.86,.09,D*1.25,6.45,.28,0,0,(D%2?1:-1)*.62);u.box("iron",d*2-.5,.09,.09,0,6.1,.28),u.build(h,t,{cast:!0,receive:!1});const f=gx({lines:[{text:"HORIZON FESTIVAL",size:118,weight:700,spacing:5,color:"#ffffff",font:_r,gap:2},{text:"DRIVING HORIZONS  ·  FRANCE  ·  VALLEY OF LIGHT",size:31,weight:800,color:"#ffd24a",font:Xi,spacing:2}],width:1280,height:220,bg:"#0b1326",stripe:!0,border:!1});f.anisotropy=8;const g=new Gn({map:f,color:new xe(1.35,1.3,1.2)}),v=new Vt(2*d-.55,2.02);for(const D of[1,-1]){const ee=new He(v,g);ee.position.set(0,5.4,D*.36),ee.rotation.y=D===1?0:Math.PI,h.add(ee)}const m=zt(512,64,(D,ee,te)=>{for(let Le=0;Le<24;Le++)for(let Oe=0;Oe<2;Oe++)D.fillStyle=(Le+Oe)%2?"#f4f1e8":"#11141a",D.fillRect(Le*ee/24,Oe*te/2,ee/24,te/2)});m.wrapS=m.wrapT=Rs,m.repeat.set(1,1);const p=new He(new Vt(s.width-.6,1.4),new mt({map:m,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-4}));p.rotation.x=-Math.PI/2,p.position.set(0,.145,0),p.receiveShadow=!0,h.add(p);const M={x:10,z:54},y=nt(M.x,M.z),x=new qt;x.push(M.x,y,M.z,0),x.box("fabricNavy",27,1.25,11.5,0,.62,0),x.box("woodDark",26.2,.16,10.6,0,1.3,0),x.box("fabricYellow",27.1,.18,.2,0,.52,5.82),x.box("fabricRed",27.1,.18,.2,0,.74,5.82);for(const D of[-12.8,12.8])for(const ee of[-4.6,4.2]){x.box("iron",.36,10.2,.36,D,6.2,ee);for(let te=0;te<5;te++)x.box("iron",.12,1.1,.12,D,2.3+te*2.05,ee,0,0,(te%2?1:-1)*.75)}x.box("fabricNavy",28.2,.42,12.6,0,11.15,-.2,-.045,0,0),x.box("fabricYellow",28.4,.14,.25,0,10.93,6.02,-.045,0,0);for(let D=-6;D<=6;D++)x.box("iron",.1,.55,12,D*2.1,10.65,-.2);for(const D of[-10.6,10.6])x.box("iron",2,3.2,1.7,D,3,3.9),x.box("iron",2,3.2,1.7,D,3,-.1),x.cyl("iron",.5,.5,.2,14,D,3.6,4.78,Math.PI/2,0,0),x.cyl("iron",.36,.36,.2,14,D,2.5,4.78,Math.PI/2,0,0);for(let D=-5;D<=5;D++)x.box("lampGlow",.38,.38,.38,D*2.25,10.2,5.85),x.box("iron",.5,.26,.5,D*2.25,10.48,5.8);for(let D=0;D<4;D++)x.box("woodDark",8,.28,.55,0,1.12-D*.28,6.05+D*.52);x.pop(),x.build(e,t,{cast:!0,receive:!0});const E=vx(),A=new Gn({map:E,color:new xe(1.55,1.42,1.3)}),R=new He(new Vt(18.4,9.2),A);R.position.set(M.x,y+6.55,M.z-4.2),e.add(R);const P=new He(new fi(19.3,10.1,.4),t.iron);P.position.set(M.x,y+6.55,M.z-4.45),P.castShadow=!0,e.add(P);for(const D of[-9,0,9])i.colliders.push({x:M.x+D,z:M.z,r:5.6,kind:"stage"});const _=new qt;_.push(M.x,y,M.z,0);for(const D of[-14.4,14.4])_.box("fabricBlue",1.1,8.5,.16,D,5,-4.1),_.box("whiteFabric",1.1,8.5,.17,D,5,-4.02),_.box("fabricRed",1.1,8.5,.16,D+(D>0?1.1:-1.1),5,-4.1);_.pop(),_.build(e,t,{cast:!0,receive:!1});const S=[{x:-58,z:92,roof:"fabricRed",wall:"whiteFabric",s:3.6},{x:-92,z:68,roof:"fabricBlue",wall:"whiteFabric",s:3.4},{x:62,z:95,roof:"fabricYellow",wall:"whiteFabric",s:3.7},{x:92,z:70,roof:"fabricRed",wall:"whiteFabric",s:3.2},{x:-128,z:88,roof:"fabricYellow",wall:"whiteFabric",s:3.2}];for(const D of S){const ee=nt(D.x,D.z),te=new qt;te.push(D.x,ee,D.z,n()*.5),te.box("stone",D.s*2+.3,.25,D.s*2+.3,0,.1,0);for(const pe of[-1,1])for(const Le of[-1,1])te.cyl("whiteFabric",.06,.07,2.5,6,pe*D.s,1.35,Le*D.s),te.box(D.wall,.06,2.1,D.s*2,pe*D.s,1.15,0),te.box(D.wall,D.s*2,2.1,.06,0,1.15,Le*D.s);te.box(D.roof,D.s*2+.5,.18,D.s*2+.5,0,2.62,0),te.add(D.roof,new Un(D.s*2.9,2.7,4),0,2.7+1.35,0,0,Math.PI/4,0),te.box("whiteFabric",D.s*1.1,.85,1.6,0,.65,0),te.box("fabricRed",2.6,.08,1.7,0,1.1,.05),te.pop(),te.build(e,t,{cast:!0,receive:!0}),i.colliders.push({x:D.x,z:D.z,r:D.s*.62,kind:"tent"})}const T=new qt,I=s.count;for(let D=-22;D<=20;D+=6){const ee=((r+D)%I+I)%I,te=s.points[ee];for(const pe of[-1,1]){if(Math.abs(D)<2)continue;const Le=l+2.9,Oe=te.x+s.lx[ee]*Le*pe,Xe=te.z+s.lz[ee]*Le*pe,qe=nt(Oe,Xe);T.push(Oe,qe,Xe,0),T.cyl("whiteFabric",.065,.085,6.4,6,0,3.2,0),T.sphere("gold",.12,8,6,0,6.48,0);const J=5.85;T.box("fabricBlue",.62,.95,.05,.38,J,0),T.box("whiteFabric",.62,.95,.05,1,J,0),T.box("fabricRed",.62,.95,.05,1.62,J,0),T.pop()}}T.build(e,t,{cast:!0,receive:!1});const N=new qt;for(const D of[-16,-10,10,16]){const ee=((r+D)%I+I)%I,te=s.points[ee],pe=nt(te.x,te.z)+6.05,Le=l+2.9,Oe=te.x+s.lx[ee]*Le,Xe=te.z+s.lz[ee]*Le,qe=te.x-s.lx[ee]*Le,J=te.z-s.lz[ee]*Le,ie=["fabricBlue","whiteFabric","fabricRed","fabricYellow"],_e=13;for(let Ee=1;Ee<_e;Ee++){const ye=Ee/_e,Ye=Oe+(qe-Oe)*ye,j=Xe+(J-Xe)*ye,L=Math.sin(ye*Math.PI)*.85,Q=pe-L-.35;N.box(ie[Ee%ie.length],.52,.62,.035,Ye,Q,j,0,Math.atan2(qe-Oe,J-Xe),0)}for(let Ee=0;Ee<_e-1;Ee++){const ye=Ee/_e,Ye=(Ee+1)/_e,j=Oe+(qe-Oe)*ye,L=Xe+(J-Xe)*ye,Q=pe-Math.sin(ye*Math.PI)*.85,se=Oe+(qe-Oe)*Ye,Z=Xe+(J-Xe)*Ye,ne=pe-Math.sin(Ye*Math.PI)*.85,fe=se-j,le=Z-L,me=Math.hypot(fe,le);N.box("iron",.025,.025,me,(j+se)/2,(Q+ne)/2+.05,(L+Z)/2,-.02,Math.atan2(fe,le),0)}}N.build(e,t,{cast:!1,receive:!1});const z=new qt,B=148,W=132,Y=nt(B,W);z.push(B,Y,W,-1.2),z.cyl("whiteFabric",.11,.14,9.5,8,0,4.75,0),z.box("fabricNavy",.12,2.3,4.4,0,7.95,2.15,0,Math.PI/2,0),z.box("fabricBlue",.14,2.2,1.42,0,7.95,.75,0,Math.PI/2,0),z.box("whiteFabric",.14,2.2,1.42,0,7.95,2.17,0,Math.PI/2,0),z.box("fabricRed",.14,2.2,1.42,0,7.95,3.59,0,Math.PI/2,0),z.pop(),z.build(e,t,{cast:!0,receive:!1}),i.festival={stagePos:M,gantryPos:{x:o.x,z:o.z}}}function _i(i,e,t,n,s=1,r={}){const o=r.w??.95,a=r.h??1.45,l=r.shutter??"shutterBlue",c=r.lit?"glassLit":"glass",h=r.shutters!==!1,u=n+s*.03;if(i.box(c,o,a,.08,e,t,u),i.box("trim",o+.24,.11,.14,e,t+a/2+.07,u+s*.02),i.box("trim",o+.24,.11,.14,e,t-a/2-.07,u+s*.02),i.box("trim",.11,a+.1,.14,e-o/2-.07,t,u+s*.02),i.box("trim",.11,a+.1,.14,e+o/2+.07,t,u+s*.02),i.box("trim",.055,a,.12,e,t,u+s*.045),i.box("trim",o,.05,.12,e,t+a*.12,u+s*.045),h){const d=o*.46;for(const f of[-1,1])i.box(l,d,a+.12,.085,e+f*(o/2+d/2+.3),t,u+s*.025,0,0,0),i.box("iron",d*.8,.035,.03,e+f*(o/2+d/2+.3),t+a*.25,u+s*.075),i.box("iron",d*.8,.035,.03,e+f*(o/2+d/2+.3),t-a*.25,u+s*.075)}}function Sx(i,e,t,n={}){const s=n.w??2.4,r=n.h??2,o=t+.03;i.box(n.lit===!1?"glass":"glassLit",s,r,.08,e,1.55,o),i.box("woodDark",s+.25,.16,.2,e,.5,o+.04),i.box("woodDark",s+.25,.14,.2,e,2.62,o+.04),i.box("woodDark",.13,r,.2,e-s/2-.06,1.55,o+.04),i.box("woodDark",.13,r,.2,e+s/2+.06,1.55,o+.04);const a=7,l=(s+.7)/a;for(let c=0;c<a;c++){const h=c%2===0?n.awningA??"fabricRed":n.awningB??"whiteFabric";i.box(h,l+.01,.07,1.9,e-(s+.7)/2+l*(c+.5),3.05,o+.85,.32,0,0)}}function yl(i,e){const{x:t,z:n,ry:s=0,w:r=11,d:o=9,h:a=7.2,floors:l=2,baseY:c,wall:h="wallCream",roof:u="roofTerracotta",shutter:d="shutterBlue",chimney:f=!0,door:g="doorGreen",litProb:v=.35,rng:m,shop:p=null,sign:M=null}=e,y=c??0;i.push(t,y,n,s),i.box("stone",r+.24,3.2,o+.24,0,-1.25,0),i.box(h,r,a,o,0,.3+a/2,0);const x=.3+a,E=2+(m?m()*.9:.4);if(ni(i,u,h,r,o,0,x,0,E,.5),i.box("trim",r+.14,.18,o+.14,0,x-.04,0),f){const T=(m?m()-.5:.2)*r*.55;i.box("stone",.72,2.1,.72,T,x+E*.55+.55,-.35),i.box("stoneDark",.9,.18,.9,T,x+E*.55+1.62,-.35)}const A=a/l,R=r>11.5?3:2,P=R===3?[-r*.31,0,r*.31]:[-r*.25,r*.25],_=o/2,S=(m?m()-.5:-.2)*r*.25;i.box("trim",1.36,2.5,.14,S,1.55,_+.04),i.box(g,1.04,2.26,.1,S,1.44,_+.09),i.box("gold",.08,.08,.06,S+.32,1.48,_+.16),i.box("stone",1.6,.2,.55,S,.26,_+.3);for(let T=0;T<l;T++){const I=.3+A*(T+.5)+.28;for(let N=0;N<R;N++){if(T===0&&Math.abs(P[N]-S)<1.35)continue;const z=m?m()<v:!1;_i(i,P[N],I,_,1,{shutter:d,lit:z,w:.95,h:1.38})}if(T<2)for(const N of[-r*.24,r*.24]){const z=m?m()<v*.6:!1;_i(i,N,I,-o/2,-1,{shutter:d,lit:z,w:.9,h:1.3,shutters:!1})}}p&&Sx(i,p.x??-r*.12,_,p);for(const T of[-1,1])for(let I=0;I<l;I++){const N=.3+A*(I+.5)+.28;for(const z of[-o*.2,o*.2]){const B=z,W=T*(r/2)+T*.03;i.box("glass",.08,1.25,.8,W,N,B),i.box("trim",.13,.09,.95,W+T*.01,N+.69,B),i.box("trim",.13,.09,.95,W+T*.01,N-.69,B),i.box(d,.075,1.33,.36,W+T*.04,N,B-.61),i.box(d,.075,1.33,.36,W+T*.04,N,B+.61)}}i.pop()}function ba(i,e,t,n,s,{bg:r="#1f3f7a",fg:o="#fff8e7",accent:a="#ffd24a",width:l=2.6,height:c=1.3,postH:h=3.4}={}){const u=new qt,d=bx(e,t);u.push(e,d,t,n),u.cyl("iron",.07,.09,h,8,-l/2-.15,h/2,0),u.box("iron",l+.5,.07,.07,0,h-.2,0),u.sphere("gold",.12,10,8,-l/2-.15,h+.08,0),u.pop(),u.build(i.scene,i.materials,{cast:!0,receive:!1});const f=zt(768,384,(M,y,x)=>{M.fillStyle=r,M.fillRect(0,0,y,x),M.strokeStyle=a,M.lineWidth=12,M.strokeRect(10,10,y-20,x-20),M.strokeStyle="rgba(255,255,255,0.35)",M.lineWidth=3,M.strokeRect(26,26,y-52,x-52),M.textAlign="center",M.textBaseline="middle",M.fillStyle=o,M.font='700 104px "Bebas Neue", sans-serif',s.forEach((E,A)=>{M.font=A===0?`700 ${s.length>1?128:148}px "Bebas Neue", sans-serif`:'600 44px "Manrope", sans-serif',M.fillStyle=A===0&&s.length>1?o:a,M.fillText(E,y/2,s.length>1?A===0?x*.42:x*.76:x*.5)})}),g=new mt({map:f,roughness:.55,metalness:.1,side:en,emissive:16777215,emissiveMap:f,emissiveIntensity:.35}),v=new He(new Vt(l,c),g),m=Math.cos(n),p=Math.sin(n);v.position.set(e-p*.25,d+h-.85,t+m*.25),v.rotation.y=n,v.castShadow=!0,i.scene.add(v)}function bx(i,e){return nt(i,e)}function Ex(){return zt(512,512,(i,e,t)=>{const n=vn(303);i.fillStyle="#b8a487",i.fillRect(0,0,e,t);const s=8,r=8;for(let o=0;o<s;o++)for(let a=0;a<r+1;a++){const l=o%2*(e/r/2),c=a*e/r-l,h=o*t/s,u=165+Math.floor(n()*45);i.fillStyle=`rgb(${u+12},${u},${u-22})`,i.fillRect(c+2,h+2,e/r-4,t/s-4),i.fillStyle="rgba(255,240,210,0.12)",i.fillRect(c+4,h+4,e/r-8,3)}for(let o=0;o<9e3;o++)i.fillStyle=n()>.5?"rgba(70,55,40,0.16)":"rgba(255,240,215,0.12)",i.fillRect(n()*e,n()*t,1+n()*2,1+n()*2);for(let o=0;o<60;o++)i.fillStyle="rgba(92,105,58,0.18)",i.beginPath(),i.ellipse(n()*e,n()*t,4+n()*10,2+n()*5,n()*3,0,6.3),i.fill()},{repeat:!0})}function wx(i,e,t,n,s){const r=nt(t,n);e.push(t,r,n,s),e.box("stone",13.2,3.4,20.4,0,-1.2,-1),e.box("wallBeige",12.4,9.2,19.6,0,4.6,-1),ni(e,"roofTerracottaDark","wallBeige",12.4,19.6,0,9.2,-1,3.6,.5);for(const g of[-1,1])for(let v=0;v<5;v++)e.box("stone",.85,6.8,1,g*6.55,3.4,-9.2+v*4.1),e.box("stone",.6,1.8,.9,g*6.55,7.6,-9.2+v*4.1);for(const g of[-1,1])for(let v=0;v<4;v++){const m=-7.2+v*4.1;e.box(v%2?"glassLit":"glass",.1,2.6,.85,g*6.23,5.8,m),e.box("trim",.16,2.9,.14,g*6.25,5.8,m-.52),e.box("trim",.16,2.9,.14,g*6.25,5.8,m+.52)}const o=8.82;e.box("trim",2.9,3.9,.2,1,2.2,o),e.box("woodDark",2.2,3.5,.16,1,2.05,o+.1),e.box("gold",.12,.12,.08,1.55,2,o+.2),e.add("stone",new bt(1.55,1.55,.32,18,1,!1,0,Math.PI),1,4.1,o+.02,Math.PI/2,Math.PI/2,0),e.cyl("trim",1.85,1.85,.16,24,1,7.4,o+.06,Math.PI/2,0,0),e.cyl("glassLit",1.42,1.42,.18,24,1,7.4,o+.11,Math.PI/2,0,0);for(let g=0;g<8;g++)e.box("stoneDark",.09,2.85,.1,1,7.4,o+.23,0,0,g*Math.PI/8),e.box("stoneDark",.09,2.85,.1,1,7.4,o+.24,0,0,g*Math.PI/8+Math.PI/2);const a=-6.9,l=6.2;e.box("stone",5.9,3.4,5.9,a,-1.2,l),e.box("wallBeige",5.2,19,5.2,a,9.5,l),e.box("trim",5.7,.42,5.7,a,18.85,l),e.box("trim",5.6,.3,5.6,a,13.2,l);for(const g of[-1,1])e.box("iron",1.3,2.7,.16,a+g*2.62,16.5,l),e.box("iron",.16,2.7,1.3,a,16.5,l+g*2.62),e.add("trim",new bt(.65,.65,.18,14,1,!1,0,Math.PI),a+g*2.64,17.85,l,Math.PI/2,Math.PI/2,0),e.add("trim",new bt(.65,.65,.18,14,1,!1,0,Math.PI),a,17.85,l+g*2.64,Math.PI/2,0,0);e.box("roofSlateDark",5.6,.35,5.6,a,19.15,l),e.add("roofSlate",new Un(4.25,8.6,4),a,19.3+4.3,l,0,Math.PI/4,0),e.box("gold",.13,1.9,.13,a,28.3,l),e.box("gold",.8,.13,.13,a,28.55,l),e.sphere("gold",.25,10,8,a,27.5,l),e.pop();const c=Math.cos(s),h=Math.sin(s),u=(g,v)=>({x:t+g*c+v*h,z:n-g*h+v*c}),d=u(0,-1);i.colliders.push({x:d.x,z:d.z,r:9.2,kind:"church"});const f=u(a,l);i.colliders.push({x:f.x,z:f.z,r:3.8,kind:"tower"})}function Tx(i,e,t,n){const s=nt(t,n);e.push(t,s,n,0),e.cyl("stone",3.15,3.3,.95,28,0,.45,0),e.cyl("stoneDark",3.4,3.4,.16,28,0,.08,0),e.cyl("stone",2.82,2.82,.2,28,0,.9,0),e.cyl("stone",.55,.75,2,12,0,1.65,0),e.cyl("stone",1.55,1.15,.4,20,0,2.75,0),e.cyl("stone",.3,.45,1.4,10,0,3.45,0),e.sphere("gold",.28,12,10,0,4.28,0),e.cyl("gold",.06,.1,.7,8,0,4.75,0),e.pop();const r=i.materials.water,o=new He(new Ls(2.86,32),r);o.rotation.x=-Math.PI/2,o.position.set(t,s+.97,n);const a=new He(new Ls(1.42,24),r);a.rotation.x=-Math.PI/2,a.position.set(t,s+2.98,n),i.scene.add(o,a),i.colliders.push({x:t,z:n,r:3.7,kind:"fountain"})}function Ax(i,e,t,n=0,s=4.6){const r=nt(e,t);i.push(e,r,t,n),i.cyl("iron",.07,.12,s,8,0,s/2,0),i.cyl("iron",.2,.28,.35,10,0,.17,0),i.box("iron",.9,.08,.08,.4,s-.1,0),i.box("iron",.3,.1,.3,.82,s-.25,0),i.box("lampGlow",.26,.46,.26,.82,s-.52,0),i.box("iron",.38,.08,.38,.82,s-.79,0),i.pop()}function Rx(i){const e=new qt,t=vn(4242),n=i.routes.grand,s=n.count,r=i.nearestOnRoute("grand",556,-155).idx,o=Math.max(1,Math.round(14.3/n.step)),a=["wallCream","wallOchre","wallRose","wallWhite","wallBeige","wallOchre"],l=["shutterBlue","shutterSage","shutterBlue","shutterRed","shutterLav","shutterSage"],c=["doorGreen","doorRed","wood","doorGreen"],h=["roofTerracotta","roofTerracottaDark","roofTerracotta","roofTerracotta"];i.materials.plaza=new mt({map:Ex(),roughness:.9,metalness:0,envMapIntensity:.4}),i.materials.plaza.map.repeat.set(9,4.4);const u={x:481,z:-156.5},d=nt(u.x,u.z),f=new He(new Vt(96,44,1,1),i.materials.plaza);f.rotation.x=-Math.PI/2,f.position.set(u.x,d+.075,u.z),f.receiveShadow=!0,i.scene.add(f);let g=!1,v=!1;for(let M=0;M<46;M++){const x=((r+M*o)%s+s)%s,E=n.points[x],A=n.tx[x],R=n.tz[x],P=n.lx[x],_=n.lz[x],S=Math.atan2(A,R);if(E.x>562)continue;if(E.x<364)break;const T=E.x>431&&E.x<531;for(const I of[-1,1]){if(I===-1&&T||M%7===3&&I===1)continue;const z=10.2+t()*2.3,B=8.4+t()*1.4,W=t()>.72?3:2,Y=W===3?8.6+t()*.5:6.2+t()*1,ee=3.9+t()*.7+B/2,te=E.x+P*ee*I,pe=E.z+_*ee*I,Le=S+(I===1?-Math.PI/2:Math.PI/2),Oe=a[Math.floor(t()*a.length)],Xe=l[Math.floor(t()*l.length)],qe=h[Math.floor(t()*h.length)],J=c[Math.floor(t()*c.length)];let ie=null;!g&&E.x<442&&E.x>392?(ie={x:-z*.12,awningA:"fabricRed",awningB:"whiteFabric",w:3.6},g=!0):!v&&E.x>530&&E.x<560?(ie={x:z*.1,awningA:"fabricBlue",awningB:"whiteFabric",w:3.3},v=!0):t()<.18&&(ie={x:(t()-.5)*z*.25,awningA:t()>.5?"fabricYellow":"shutterSage",awningB:"whiteFabric",w:2.8}),yl(e,{x:te,z:pe,ry:Le,w:z,d:B,h:Y,floors:W,baseY:nt(te,pe),wall:Oe,roof:qe,shutter:Xe,door:J,rng:t,litProb:.42,shop:ie}),i.colliders.push({x:te,z:pe,r:Math.max(z,B)*.47,kind:"house"})}}wx(i,e,510.5,-148.5,.1),Tx(i,e,479,-157.5);const m=[[442,-176,0],[466,-168,0],[494,-169,0],[520,-176,0],[447,-142,Math.PI],[469,-137,Math.PI],[514,-133,Math.PI],[538,-181,Math.PI/2],[414,-186,-Math.PI/2],[567,-166,.4],[386,-196,.2],[491,-186,Math.PI]];for(const[M,y,x]of m)Ax(e,M,y,x);for(let M=0;M<9;M++){const y=438+M*10.2;for(const x of[-177.5,-135.2]){if(x<-170&&y>452&&y<470)continue;const E=nt(y,x);e.cyl("stoneDark",.2,.25,.85,8,y,E+.42,x),e.sphere("stoneDark",.24,8,6,y,E+.9,x)}}e.build(i.scene,i.materials,{cast:!0,receive:!0}),ba(i,439.5,-175.5,.06,["BOULANGERIE","ARTISAN · DEPUIS 1926"],{bg:"#173a6b",accent:"#ffd24a",postH:3.6}),ba(i,523.5,-175,-.06,["CAFÉ DE LA PLACE","CAFÉ · GLACES · APÉRO"],{bg:"#6a1c24",accent:"#ffe2a8",postH:3.6}),ba(i,577,-142,-.5,["LUMIÈRE-SUR-VALLÉE","Village fleuri · 1 240 hab."],{bg:"#f3efe2",fg:"#1b2a46",accent:"#1f4fd8",postH:2.9,width:3,height:1.3});const p=new qt;for(const[M,y]of[[-10,-7],[10,-7],[-10,9],[10,9]]){const x=479+M,E=-157.5+y,A=nt(x,E);p.box("stone",2.4,.7,.9,x,A+.38,E),p.box("soil",2.15,.12,.68,x,A+.76,E);for(let R=0;R<7;R++)p.sphere(R%2?"flowerPurple":"flowerPink",.24,7,6,x-.85+R*.28,A+.95+R%3*.06,E+Math.sin(R*3)*.16)}p.build(i.scene,i.materials,{cast:!0,receive:!1}),i.villageInfo={plazaCenter:u,plazaY:d}}function Cx(i,e,t,n,s=3.4){i.cyl("wood",.09,.12,1,6,e,n+.5,t),i.cone("hedge",.78,s,8,e,n+1+s/2,t),i.sphere("hedge",.5,8,6,e,n+1.05,t)}function yh(i,e,t,n){i.box("stone",13.4,.14,13.4,e,n+.12,t),i.box("hedge",13,.72,.52,e,n+.55,t-6.2),i.box("hedge",13,.72,.52,e,n+.55,t+6.2),i.box("hedge",.52,.72,12,e-6.2,n+.55,t),i.box("hedge",.52,.72,12,e+6.2,n+.55,t);for(const s of[1,-1])i.box("hedge",.44,.5,7.2,e,n+.42,t,0,0,s*.78),i.box("hedgeLight",.44,.5,7.2,e,n+.42,t,0,s*Math.PI/2,s*.78);for(const s of[-1,1])for(const r of[-1,1])i.box("flowerPurple",2.6,.28,2.6,e+s*3.2,n+.32,t+r*3.2,0,Math.PI/4,0),i.box("hedgeLight",.28,.5,5,e+s*3.45,n+.55,t,0,0,0);for(const s of[-1,1])for(const r of[-1,1])Cx(i,e+s*5.3,t+r*5.3,n+.18,3.2);i.cyl("stone",.42,.3,.9,10,e,n+.7,t),i.sphere("flowerPink",.5,10,8,e,n+1.35,t)}function Px(i){const e=new qt,t=vn(909),{x:n,z:s}=Ge.chateau,r=-.12,o=nt(n,s),a=i.materials,l=(p=.45)=>t()<p;e.push(n,o,s,r),e.box("stone",76,3.4,16.4,0,-1.2,0),e.box("stone",76,.5,16.4,0,.55,0),e.box("trim",76.4,.16,16.8,0,.82,0),e.box("stone",13.5,.28,1.9,0,.66,8.75),e.box("stone",15.5,.28,1.6,0,.42,9.8),e.box("stone",18,.28,1.5,0,.18,10.8),e.box("trim",18.3,.09,.22,0,.36,10.1);const c=13.2;e.box("chateauStone",30,12.4,12,0,.8+6.2,-2),e.box("trim",30.3,.34,12.3,0,.8+.17,-2),e.box("trim",30.25,.32,12.25,0,c-.18,-2),ni(e,"roofSlate","chateauStone",30,12,0,c,-2,4.8,.55);const h=10.8;for(const p of[-1,1])e.box("chateauStone",11,10,10,p*20.5,.8+5,-1.5),e.box("trim",11.2,.3,10.2,p*20.5,h-.15,-1.5),ni(e,"roofSlateDark","chateauStone",11,10,p*20.5,h,-1.5,3.4,.5);const u=14;for(const p of[-1,1])e.box("chateauStone",10,13.2,12,p*30.8,.8+6.6,-1.2),e.box("trim",10.25,.34,12.25,p*30.8,u-.17,-1.2),ni(e,"roofSlate","chateauStone",10,12,p*30.8,u,-1.2,4.4,.6);for(const p of[-1,1]){const M=p*37.2,y=1.6;e.cyl("chateauStone",3.2,3.55,15.2,18,M,.8+7.6,y),e.cyl("trim",3.55,3.55,.42,18,M,.92,y),e.cyl("trim",3.5,3.35,.4,18,M,15.95,y),e.cyl("roofSlateDark",3.95,3.55,.5,18,M,16.4,y),e.add("roofSlate",new Un(4.15,7.2,18),M,16.65+3.6,y),e.sphere("gold",.3,12,10,M,23.95,y),e.cyl("gold",.05,.07,1,6,M,24.5,y);for(const[x,E]of[[5.4,!0],[9.4,!1],[13.2,!0]])_i(e,M-p*.35,x,y+3.3,1,{w:.85,h:1.6,shutters:!1,lit:E})}for(const p of[-8.3,-2.8,2.8,8.3])e.box("trim",1.05,.34,1.05,p,.97,5.3),e.cyl("chateauStone",.34,.4,9.9,14,p,.8+.34+4.95,5.3),e.box("trim",.98,.3,.98,p,11.2,5.3),e.box("trim",1.14,.18,1.14,p,11.43,5.3);e.box("chateauStone",21.4,.72,2.2,0,11.86,4.65),e.box("trim",21.8,.2,2.6,0,12.32,4.65),e.box("trim",21.7,.16,.3,0,13.22,5.8);for(let p=0;p<=20;p++)e.box("trim",.14,.72,.14,-10.2+p*1.02,12.82,5.8);for(const p of[-10.3,10.3])e.box("trim",.5,.95,.5,p,12.86,5.8);e.add("chateauStone",Mx(19.2,3.3,.85),0,13.3,4.15);for(const p of[-1,1])e.box("trim",10.6,.24,1.05,p*4.72,14.88,4.15,0,0,-p*Math.atan2(3.3,9.6));e.box("trim",19.8,.3,1.05,0,13.34,4.15),e.cyl("gold",.78,.78,.2,24,0,14.62,4.66,Math.PI/2,0,0),e.add("gold",new ti(.92,.1,8,28),0,14.62,4.72),e.sphere("gold",.34,12,10,0,14.62,4.8);const d=4.02;for(const p of[-12.2,12.2,-4.1,4.1])for(const[M,y,x]of[[3.6,2.5,.55],[8,2.5,.5],[11.1,1.35,.35]])_i(e,p,M,d,1,{w:p===4.1||p===-4.1?1.15:1.28,h:y,lit:l(x),shutter:"shutterBlue"});e.box("trim",3.5,4.5,.26,0,.8+2.3,d+.02),e.cyl("trim",1.75,1.75,.26,24,0,.8+4.55,d+.03,Math.PI/2,0,0),e.box("woodDark",2.7,4.1,.2,0,.8+2.1,d+.15),e.cyl("woodDark",1.35,1.35,.2,24,0,.8+4.15,d+.16,Math.PI/2,0,0),e.box("glassLit",1.2,1,.1,0,.8+5,d+.29),e.box("gold",.1,.55,.1,-.35,.8+2.15,d+.3),e.box("gold",.1,.55,.1,.35,.8+2.15,d+.3),e.box("trim",4.6,.3,.8,0,.8+6.38,d+.35);for(const p of[-1,1]){for(const M of[18.2,23])for(const[y,x]of[[3.8,.5],[8.1,.45]])_i(e,p*M,y,3.52,1,{w:1.1,h:2.25,lit:l(x),shutter:"shutterBlue"});for(const M of[28.2,33.2])for(const[y,x]of[[3.8,.5],[7.8,.45],[11.3,.35]])_i(e,p*M,y,4.82,1,{w:1.1,h:2.2,lit:l(x),shutter:"shutterBlue"})}for(const p of[-1,1])for(const M of[19.5,23])_i(e,p*M,4,-6.52,-1,{w:1,h:1.8,lit:l(.35),shutter:"shutterBlue",shutters:!1});for(const p of[-9.5,-3.2,3.2,9.5])e.box("chateauStone",2.2,2.1,2.4,p,c+2.1,1.55),ni(e,"roofSlateDark","chateauStone",2.4,2.4,p,c+3.15,1.55,1.2,.3),_i(e,p,c+2.2,2.77,1,{w:.78,h:1.15,lit:l(.5),shutters:!1});for(const[p,M]of[[-11.5,-3.6],[11.5,-3.6],[0,-5.5]])e.box("chateauStone",1.15,3.1,1.15,p,c+5.2,M),e.box("trim",1.4,.24,1.4,p,c+6.82,M);for(const p of[-12.5,0,12.5]){const M=p===0?c+4.8:c+3.6;e.cyl("trim",.06,.08,4,6,p,M+2,-2),e.sphere("gold",.16,8,6,p,M+4.05,-2);const y=M+3.4;e.box("fabricBlue",.5,.8,.05,p+.32,y,-2),e.box("whiteFabric",.5,.8,.05,p+.82,y,-2),e.box("fabricRed",.5,.8,.05,p+1.32,y,-2)}yh(e,-27,24.5,.08),yh(e,27,24.5,.08);for(const p of[-1,1])e.box("stone",1.5,1.2,1.5,p*10.3,.62,11),e.box("trim",1.7,.16,1.7,p*10.3,1.26,11),e.cyl("stone",.55,.32,.9,12,p*10.3,1.8,11),e.sphere("flowerPink",.62,10,8,p*10.3,2.55,11),e.sphere("hedgeLight",.48,8,6,p*10.3+.35,2.35,11.25);for(const p of[-1,1]){e.box("stone",1.6,4.4,1.6,p*7.4,2.1,40),e.box("trim",1.9,.3,1.9,p*7.4,4.4,40),e.sphere("stone",.55,12,10,p*7.4,4.95,40),e.box("iron",.14,3,5.4,p*10.3,1.65,38.4,0,p*.7,0);for(let M=0;M<5;M++)e.box("iron",.08,3.2,.08,p*(8.3+M*.78),1.95,37+M*.86,0,p*.7,0)}e.pop(),e.build(i.scene,a,{cast:!0,receive:!0});const f=Math.cos(r),g=Math.sin(r),v=(p,M)=>({x:n+p*f+M*g,z:s-p*g+M*f});{const p=new Vt(35,34,14,12);p.rotateX(-Math.PI/2);const M=p.attributes.position,y=p.attributes.uv;for(let E=0;E<M.count;E++){const A=M.getX(E),P=M.getZ(E)+24.5,_=v(A,P);M.setXYZ(E,A,nt(_.x,_.z)+.085-o,P),y.setXY(E,A/9,P/9)}p.computeVertexNormals();const x=new He(p,a.gravel);x.position.set(n,o,s),x.rotation.y=r,x.receiveShadow=!0,i.scene.add(x)}const m=(p,M,y,x="chateau")=>{const E=v(p,M);i.colliders.push({x:E.x,z:E.z,r:y,kind:x})};m(0,-2,12.5),m(-19,-1.5,6.2),m(19,-1.5,6.2),m(-30.8,-1.2,6.4),m(30.8,-1.2,6.4),m(-37.2,1.6,4.1),m(37.2,1.6,4.1),m(-7.4,40,1.2),m(7.4,40,1.2),i.chateauInfo={x:n,z:s,ry:r,baseY:o}}function Lx(i){const n=nt(-248,146),s=new qt,r=i.materials;s.push(-248,n,146,.45),s.cyl("stone",2.5,3.3,2.4,18,0,.2,0),s.cyl("chateauStone",1.95,2.8,10.4,18,0,5.6,0),s.cyl("stoneDark",1.98,2.05,.35,18,0,4.7,0),s.cyl("stone",3.5,3.5,.16,20,0,4.9,0);for(let l=0;l<16;l++){const c=l/16*Math.PI*2;s.box("woodDark",.1,.9,.1,Math.cos(c)*3.35,5.35,Math.sin(c)*3.35)}s.add("wood",new ti(3.35,.07,6,36),0,5.8,0,Math.PI/2,0,0),s.box("woodDark",1.35,2.4,.28,0,1.9,2.72),s.box("stone",1.7,.25,.5,0,.75,2.95);for(const[l,c,h]of[[0,7.3,2.32],[0,10.5,1.96]])s.box("glass",.7,1.05,.22,l,c,h),s.box("woodDark",.95,.14,.28,l,c+.6,h),s.box("woodDark",.95,.14,.28,l,c-.6,h);s.cyl("stoneDark",2.35,2.25,.4,18,0,10.9,0),s.add("roofTerracottaDark",new Un(2.5,3.1,18),0,12.15,0),s.sphere("gold",.22,10,8,0,13.82,0),s.pop(),s.build(i.scene,r,{cast:!0,receive:!0});const o=new dn,a=new qt;a.cyl("woodDark",.42,.5,1.4,10,0,0,-.4,Math.PI/2,0,0);for(let l=0;l<4;l++){const c=new qt;c.cyl("woodDark",.14,.18,8.8,8,0,4.1,0),c.box("wood",1.55,5.3,.09,.95,4.75,.12);for(let h=0;h<6;h++)c.box("woodDark",1.7,.07,.12,.95,2.4+h*.95,.19);c.box("woodDark",.09,5.3,.12,.2,4.75,.19),c.box("woodDark",.09,5.3,.12,1.7,4.75,.19),c.pushes=null;for(const[h,u]of c.buckets)for(const d of u){d.rotateZ(l*Math.PI/2);let f=a.buckets.get(h);f||(f=[],a.buckets.set(h,f)),f.push(d)}c.buckets.clear()}a.build(o,i.materials,{cast:!0,receive:!1}),o.position.set(-248+Math.sin(.45)*2.6,n+11.5,146+Math.cos(.45)*2.6),o.rotation.y=.45,i.scene.add(o),i.animated.push(l=>{o.rotation.z-=l*.55}),i.colliders.push({x:-248,z:146,r:3.7,kind:"windmill"})}function Dx(i){const e=new qt,t=vn(5151),n={x:426,z:24,ry:.35};yl(e,{...n,w:17,d:10,h:8.2,floors:2,baseY:nt(n.x,n.z),wall:"wallBeige",roof:"roofTerracottaDark",shutter:"shutterSage",door:"doorGreen",rng:t,litProb:.5}),i.colliders.push({x:n.x,z:n.z,r:9.5,kind:"farmhouse"});const s={x:440,z:44,ry:.35},r=nt(s.x,s.z);e.push(s.x,r,s.z,s.ry),e.box("stone",8.3,3,15.3,0,-1.2,0),e.box("stone",8,6,15,0,3,0),ni(e,"roofTerracotta","stone",8,15,0,6,0,3.4,.6),e.box("woodDark",3,3.8,.2,0,1.9,7.56),e.box("wood",3.4,.22,.26,0,3.86,7.62),e.box("wood",.22,3.8,.26,0,1.9,7.62),e.pop(),i.colliders.push({x:s.x,z:s.z,r:8.3,kind:"barn"});const o={x:44,z:238,ry:-.4};yl(e,{...o,w:15,d:9.2,h:7.6,floors:2,baseY:nt(o.x,o.z),wall:"wallOchre",roof:"roofTerracotta",shutter:"shutterBlue",door:"doorRed",rng:t,litProb:.45}),i.colliders.push({x:o.x,z:o.z,r:8.5,kind:"farmhouse"});const a={x:61,z:228,ry:-.4},l=nt(a.x,a.z);e.push(a.x,l,a.z,a.ry),e.box("stone",6.4,2.4,9.4,0,-1,0),e.box("wallBeige",6,4.4,9,0,2.2,0),ni(e,"roofTerracottaDark","wallBeige",6,9,0,4.4,0,2.5,.5),e.box("woodDark",2.4,2.8,.18,0,1.4,4.56),e.pop(),i.colliders.push({x:a.x,z:a.z,r:5.5,kind:"shed"});const c={x:-396,z:66,ry:.35},h=nt(c.x,c.z);e.push(c.x,h,c.z,c.ry),e.box("stone",5.4,2.2,4.4,0,-1,0),e.box("stone",5,3.4,4,0,1.7,0),ni(e,"roofTerracottaDark","stone",5,4,0,3.4,0,1.8,.4),e.box("woodDark",1.2,2,.16,.6,1,2.06),e.box("glass",.7,.8,.14,-1.2,2.1,2.06),e.pop(),i.colliders.push({x:c.x,z:c.z,r:3.4,kind:"cabanon"}),e.build(i.scene,i.materials,{cast:!0,receive:!0});const u=new bt(.78,.78,1.3,14);u.rotateZ(Math.PI/2);const d=new mt({color:14267228,roughness:.95,metalness:0}),f=[],g=[[52,258],[58,263],[34,254],[408,40],[415,48],[432,60],[100,231],[106,227],[-390,52],[-200,290],[180,350],[190,356],[300,400],[-50,300]];for(const[y,x]of g)f.push([y,x,t()*3]),f.push([y+1.2+t(),x+.9+t(),t()*3]);const v=new mu(u,d,f.length),m=new pt,p=new ci,M=new on;f.forEach(([y,x,E],A)=>{M.set(0,E,0),p.setFromEuler(M),m.compose(new U(y,nt(y,x)+.76,x),p,new U(1,1,1)),v.setMatrixAt(A,m)}),v.castShadow=!0,v.receiveShadow=!0,i.scene.add(v)}function io(i,{x:e,z:t,alt:n,scale:s=1,seed:r=0,phase:o=0}){const a=new dn,l=mx(r),c=new mt({map:l,roughness:.65,metalness:0,envMapIntensity:.6}),h=new He(new Is(8.5,28,22),c);h.scale.set(1,1.22,1),h.position.y=2,h.castShadow=!1,a.add(h);const u=new He(new bt(2.3,1.5,2.6,16,1,!0),new mt({color:2828851,roughness:.8,side:en}));u.position.y=-8.9,a.add(u);const d=new He(new bt(.45,.3,.7,10),new Gn({color:new xe(4,1.8,.5)}));d.position.y=-10.3,a.add(d);const f=new He(new fi(2,1.5,2),new mt({color:7227946,roughness:.9}));f.position.y=-12.2,f.castShadow=!1,a.add(f);const g=new Ft,v=[];for(const[p,M]of[[-.85,-.85],[.85,-.85],[.85,.85],[-.85,.85]])v.push(p,-11.5,M,p*2,-8.1,M*2);g.setAttribute("position",new Mt(v,3)),a.add(new gu(g,new Vl({color:2760728})));const m=nt(e,t)+n;a.position.set(e,m,t),a.scale.setScalar(s),a.rotation.y=o,i.scene.add(a),i.animated.push((p,M,y)=>{a.position.y=m+Math.sin(M*.32+o)*1.7,a.position.x=e+Math.sin(M*.055+o)*9,a.position.z=t+Math.cos(M*.047+o*1.3)*7,a.rotation.y=o+Math.sin(M*.08+o)*.25})}function Ii(i,e,t,n,s,r={}){const o=i.routes[e],l=i.nearestOnRoute(e,t[0],t[1]).idx,c=o.points[l],h=o.width/2+2.6,u=c.x+o.lx[l]*h*n,d=c.z+o.lz[l]*h*n,f=nt(u,d),g=Math.atan2(o.tx[l],o.tz[l]),v=Mh(s,{bg:r.bg||"#1d4b8f",fg:r.fg||"#f7f3e8",border:r.border||"#f7f3e8",width:768,height:320,font:r.font||72,arrow:r.arrow??!1}),m=new mt({map:v,roughness:.55,metalness:.1,side:en}),p=r.w||2.7,M=r.h||1.12,y=new He(new Vt(p,M),m),x=g+Math.PI;y.position.set(u,f+2.7,d),y.rotation.y=x,y.castShadow=!0,i.scene.add(y);const E=new He(new bt(.055,.07,2.8,8),i.materials.iron);if(E.position.set(u,f+1.4,d),E.castShadow=!0,i.scene.add(E),r.second){const A=Mh(r.second,{bg:r.bg||"#1d4b8f",fg:r.fg||"#f7f3e8",border:r.border||"#f7f3e8",width:768,height:320,font:62,arrow:!0}),R=new He(new Vt(p,M),new mt({map:A,roughness:.55,side:en}));R.position.set(u,f+2.7+M+.12,d),R.rotation.y=x,R.castShadow=!0,i.scene.add(R)}}function Ix(i){Lx(i),Dx(i),io(i,{x:-135,z:-25,alt:74,scale:.85,seed:0,phase:.2}),io(i,{x:-310,z:105,alt:112,scale:1.05,seed:1,phase:1.4}),io(i,{x:225,z:165,alt:88,scale:.95,seed:2,phase:2.2}),io(i,{x:-40,z:-360,alt:165,scale:1.1,seed:0,phase:3.1}),Ii(i,"grand",[112,150],1,["LUMIÈRE-SUR-VALLÉE","CHÂTEAU D’AURORE · 2,4 km"],{second:["A7 · NICE","SORTIE 24"],arrow:!0}),Ii(i,"circuit",[112,108],-1,["FESTIVAL DE LA LUMIÈRE","PLATEAU DE LAVANDE"],{bg:"#7c4a2b",arrow:!0,font:60}),Ii(i,"hill",[63,-164],1,["MONT VENTOUX","BELVÉDÈRE · 2,5 km"],{bg:"#7c4a2b",arrow:!0,font:70}),Ii(i,"grand",[250,205],-1,["CLOS DES LUMIÈRES","DÉGUSTATION · VISITES"],{bg:"#5b2b3a",font:64}),Ii(i,"grand",[-388,-236],1,["CHÂTEAU D’AURORE","MONUMENT HISTORIQUE"],{bg:"#6b4a25",arrow:!0,font:64}),Ii(i,"circuit",[-178,-45],-1,["LAC DES REFLETS","BASE NAUTIQUE · 900 m"],{bg:"#1f5d5a",arrow:!0,font:64}),Ii(i,"grand",[470,-183],-1,["LUMIÈRE-SUR-VALLÉE","CENTRE HISTORIQUE"],{bg:"#7c4a2b",font:64})}function Ux(){return zt(32,256,(i,e,t)=>{const n=i.createLinearGradient(0,t,0,0);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.22,"rgba(255,255,255,0.5)"),n.addColorStop(.65,"rgba(255,255,255,0.14)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t);for(let s=0;s<10;s++)i.fillStyle="rgba(0,0,0,0.08)",i.fillRect(s*4+1,0,1,t)},{srgb:!1})}function Nx(i){return zt(1024,256,(e,t,n)=>{e.beginPath(),e.moveTo(44,18),e.lineTo(t-36-8,18),e.quadraticCurveTo(t-8,18,t-8,54),e.lineTo(t-8,n-18-36),e.quadraticCurveTo(t-8,n-18,t-36-8,n-18),e.lineTo(44,n-18),e.quadraticCurveTo(8,n-18,8,n-18-36),e.lineTo(8,54),e.quadraticCurveTo(8,18,44,18),e.closePath();const r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,"rgba(8,14,28,0.94)"),r.addColorStop(1,"rgba(14,22,40,0.88)"),e.fillStyle=r,e.fill(),e.strokeStyle="rgba(255,255,255,0.16)",e.lineWidth=3,e.stroke(),e.fillStyle=i.accent,e.fillRect(30,36,16,n-72),e.textBaseline="middle",e.textAlign="left",e.font=`800 34px ${Xi}`,e.fillStyle=i.accent;try{e.letterSpacing="5px"}catch{}e.fillText(i.tag,72,78),e.font=`400 100px ${_r}`,e.fillStyle="#ffffff";try{e.letterSpacing="2px"}catch{}e.fillText(i.name.toUpperCase(),68,152),e.font=`700 30px ${Xi}`,e.fillStyle="rgba(255,255,255,0.62)";try{e.letterSpacing="2px"}catch{}e.fillText("DRIVE IN  ·  PRESS  E",72,214),e.fillStyle=i.accent,e.beginPath(),e.roundRect(t-170,48,110,110,22),e.fill(),e.fillStyle="#0a1020",e.font=`800 78px ${Xi}`,e.textAlign="center",e.fillText("E",t-115,106)})}function Fx(){return zt(256,256,(i,e,t)=>{const n=i.createRadialGradient(e/2,t/2,20,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.62,"rgba(255,255,255,0)"),n.addColorStop(.78,"rgba(255,255,255,0.75)"),n.addColorStop(.86,"rgba(255,255,255,0.2)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},{srgb:!1})}function zx(i){i.eventMarkers={};const e=Ux(),t=Fx();for(const n of gn){const s=i.nearestOnRoute(n.route,n.startAnchor[0],n.startAnchor[1]),r=i.routes[n.route],o=r.points[s.idx],a=Math.atan2(r.tx[s.idx],r.tz[s.idx]),l=nt(o.x,o.z);i.eventStartInfo=i.eventStartInfo||{},i.eventStartInfo[n.id]={x:o.x,z:o.z,y:l,heading:a,idx:s.idx,cum:s.cum};const c=new dn;c.position.set(o.x,l+.08,o.z);const h=new xe(n.accent),u=new Gn({map:e,color:h.clone().multiplyScalar(2.2),transparent:!0,opacity:.62,blending:Wi,depthWrite:!1,side:en,fog:!1}),d=new He(new bt(1.5,2.1,26,20,1,!0),u);d.position.y=13,d.renderOrder=5,c.add(d);const f=new He(new Vt(11,11),new Gn({map:t,color:h.clone().multiplyScalar(2),transparent:!0,opacity:.95,blending:Wi,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-6}));f.rotation.x=-Math.PI/2,f.position.y=.05,f.renderOrder=4,c.add(f);const g=new He(new ti(3.35,.075,8,56),new Gn({color:h.clone().multiplyScalar(2.8),transparent:!0,opacity:.85,blending:Wi,depthWrite:!1,fog:!1}));g.rotation.x=Math.PI/2,g.position.y=.06,c.add(g);const v=Nx(n),m=new Co({map:v,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1}),p=new Hl(m);p.scale.set(12.2,3.05,1),p.position.y=7.6,p.renderOrder=8,c.add(p),i.scene.add(c),i.eventMarkers[n.id]={group:c,beam:d,ring:g,halo:f,label:p,color:h,baseY:l+.08}}}function Ox(i){yx(i),Rx(i),Px(i),Ix(i),zx(i)}const Bx=i=>i.index?i.toNonIndexed():i;function Rn(i){let e=Bx(i);for(const t of Object.keys(e.attributes))["position","normal","uv"].includes(t)||e.deleteAttribute(t);return e.attributes.uv||e.setAttribute("uv",new Ut(new Float32Array(e.attributes.position.count*2),2)),e}function Qs(i,e,t,n,s=null){const r=new mu(i,e,t.length),o=new pt,a=new ci,l=new on,c=new U,h=new U;return t.forEach((u,d)=>{n(u,c,h,l,o,a),r.setMatrixAt(d,o),s&&r.setColorAt(d,s(u,d))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=!0,r.receiveShadow=!0,r}function kx(i){const e=vn(987654),t=Object.values(i.routes),n=[[426,24,26],[440,44,20],[44,238,24],[61,228,16],[-248,146,13],[-396,66,11],[-312,-352,72],[481,-156,0]],s=(_,S,T,I={})=>{if(Math.hypot(_,S)>1120||i.roadInfo(_,S).dist<5.75+T)return!1;for(const z of Vn){const{u:B,v:W}=Io(z,_,S);if(Math.abs(B)<z.w/2+4&&Math.abs(W)<z.d/2+4)return!1}if(Math.hypot(_-Ge.lake.x,S-Ge.lake.z)<Ge.lake.radius+6||Math.hypot(_-Ge.village.x,S-Ge.village.z)<118||Math.hypot(_- -15,S-28)<168)return!1;for(const[z,B,W]of n)if(W>0&&Math.hypot(_-z,S-B)<W)return!1;return!0},r=(_,S)=>{const T=t[Math.floor(e()*t.length)],I=Math.floor(e()*T.count),N=e()>.5?1:-1,z=T.width/2+_+e()*(S-_);return{x:T.points[I].x+T.lx[I]*z*N,z:T.points[I].z+T.lz[I]*z*N}},o=[],a=[],l=[],c=["#2f4a2a","#37552f","#2a4230","#3f5c33","#314d2c","#44603a"],h=["#4d6b35","#5b7a3b","#6b8742","#496334","#7a8c45","#58723a","#91933f"],u=["#b8862e","#c99536","#d1a03e","#a87a2b"],d=["#566b39","#6d7c43","#7f8548","#4a5e34","#9a8f50","#6f7f52"];let f=0;for(;a.length<235&&f++<12e3;){const _=e()<.48?r(5.5,24):{x:(e()*2-1)*1040,z:(e()*2-1)*1040};if(!s(_.x,_.z,4.2)||a.some(T=>Math.hypot(T.x-_.x,T.z-_.z)<5.5))continue;const S=e()<.14;a.push({x:_.x,z:_.z,s:.82+e()*.62,yScale:.86+e()*.38,rot:e()*6.28,palette:S?u:h})}for(const[_,S]of[[441,-150],[518,-169],[498,-136],[459,-135],[568,-150],[391,-181]])a.push({x:_,z:S,s:.95+e()*.18,yScale:.95,rot:e()*6.28,palette:h});for(let _=0;_<12;_++){const S=2.1+_*.37,T=Ge.lake.radius+11+e()*9,I=Ge.lake.x+Math.cos(S)*T,N=Ge.lake.z+Math.sin(S)*T;s(I,N,3.5)&&a.push({x:I,z:N,s:.9+e()*.25,yScale:1.25+e()*.25,rot:e()*6.28,palette:e()>.5?u:h})}for(f=0;o.length<180&&f++<12e3;){let _;const S=e();if(S<.3)_=r(4.5,11);else if(S<.52){const T=Vn[0],I=e()>.5?1:-1,N=(e()*2-1)*(T.w/2+14),z=I*(T.d/2+5+e()*16),B=Math.cos(T.rot),W=Math.sin(T.rot);_={x:T.x+N*B-z*W,z:T.z+N*W+z*B}}else _={x:(e()*2-1)*1040,z:(e()*2-1)*1040};s(_.x,_.z,3.2)&&(o.some(T=>Math.hypot(T.x-_.x,T.z-_.z)<3.2)||o.push({x:_.x,z:_.z,s:.72+e()*.55,yScale:.9+e()*.45,rot:e()*6.28}))}{const _=Vn[0],S=Math.cos(_.rot),T=Math.sin(_.rot);for(let I=0;I<13;I++){const N=-_.w/2-4+I*(_.w+8)/12,z=-_.d/2-5.5+(e()-.5)*2.2;o.push({x:_.x+N*S-z*T,z:_.z+N*T+z*S,s:.82+e()*.3,yScale:1+e()*.3,rot:e()*6.28})}for(const[I,N]of[[_.w/2+5,_.d/2+4],[_.w/2+5,_.d/2+12],[-_.w/2-5,-_.d/2-5]])o.push({x:_.x+I*S-N*T,z:_.z+I*T+N*S,s:.86,yScale:1.1,rot:1})}{const _=i.routes.drive;for(let S=2;S<_.count-1;S+=3){const T=_.points[S];for(const I of[-1,1]){const N=7+S%2*.5,z=T.x+_.lx[S]*N*I,B=T.z+_.lz[S]*N*I;o.push({x:z,z:B,s:.62+e()*.12,yScale:.8+e()*.12,rot:e()*6.28})}}}{const{x:_,z:S,ry:T}=i.chateauInfo||{x:-312,z:-352,ry:-.12},I=Math.cos(T),N=Math.sin(T);for(const z of[-19.6,19.6])for(const B of[13,21.5,30,38])o.push({x:_+z*I+B*N,z:S-z*N+B*I,s:.66+e()*.1,yScale:.95+e()*.15,rot:e()*6.28})}for(f=0;l.length<420&&f++<9e3;){const _=e()<.45?r(3,18):{x:(e()*2-1)*1120,z:(e()*2-1)*1120};s(_.x,_.z,1.5)&&l.push({x:_.x,z:_.z,s:.6+e()*1.25,rot:e()*6.28})}const g=bo([Rn(new Un(1,4.6,7).translate(0,3.5,0)),Rn(new Un(.78,3.4,7).translate(0,5.8,0)),Rn(new Un(.5,2.5,7).translate(0,7.6,0)),Rn(new bt(.55,.95,1.2,7).translate(0,1.4,0))]),v=Rn(new bt(.16,.24,1.8,6).translate(0,.9,0)),m=bo([Rn(new Bi(2.35,1).scale(1.15,.9,1.15).translate(0,5.25,0)),Rn(new Bi(1.75,1).scale(1.05,.92,1).translate(1.55,4.55,.45)),Rn(new Bi(1.65,1).scale(1.05,.88,1.1).translate(-1.45,4.65,-.55)),Rn(new Bi(1.5,1).translate(.15,6.65,-.3))]),p=Rn(new bt(.25,.42,3.6,8).translate(0,1.8,0)),M=Rn(new Bi(.95,1).scale(1.15,.72,1.1).translate(0,.55,0)),y=new mt({color:16777215,roughness:.94,metalness:0,envMapIntensity:.3}),x=new mt({color:5192489,roughness:.95}),E=new mt({color:16777215,roughness:1}),A=_=>nt(_.x,_.z),R=(_,S,T,I,N,z,B=0)=>{I.set(0,_.rot,0),z.setFromEuler(I),S.set(_.x,A(_)+B,_.z),T.set(_.s,_.s*(_.yScale||1),_.s),N.compose(S,z,T)};i.scene.add(Qs(g,y,o,R,_=>new xe(c[Math.floor(e()*c.length)]))),i.scene.add(Qs(v,x,o,(_,S,T,I,N,z)=>R(_,S,T,I,N,z,-.05),null)),i.scene.add(Qs(m,y,a,R,_=>new xe(_.palette[Math.floor(e()*_.palette.length)]))),i.scene.add(Qs(p,x,a,(_,S,T,I,N,z)=>R(_,S,T,I,N,z,-.05),null));const P=Qs(M,E,l,R,_=>new xe(d[Math.floor(e()*d.length)]));P.castShadow=!1,i.scene.add(P),i.treeCount=o.length+a.length}const Hx=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Gx=`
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
}`;function Sh(i){return new $t({uniforms:i,vertexShader:Hx,fragmentShader:Gx,side:tn,depthWrite:!1,fog:!1})}class Vx{constructor(e,t){this.scene=e,this.renderer=t,this.animated=[],this.colliders=[],this.routes={},this.sampleGrid=new Map,this.sunDir=new U(-.84,.205,.31).normalize(),this.rng=vn(20260714),this.textures=this.makeTextures(),this.materials=this.makeMaterials(),this.buildSkyAndLights(),this.buildTerrain(),this.buildRoads(),this.buildFields(),this.buildLake(),xx(this),Ox(this),kx(this),this.buildEnvironment()}makeTextures(){const e={};return e.asphalt=ox(),e.gravel=ax(),e.terrain=lx(),e.terrain.repeat.set(96,96),e.lavender=cx(),e.vineyard=hx(),e.sunflower=ux(),e.flare=px(),e.smoke=dx(),e.cloud=fx(),e}makeMaterials(){const e=s=>new mt(s),t=s=>new xs(s),n={};return n.asphalt=e({map:this.textures.asphalt,roughness:.82,metalness:.02,envMapIntensity:.55}),n.gravel=e({map:this.textures.gravel,roughness:.95,metalness:0,envMapIntensity:.35}),n.shoulder=e({color:9403745,roughness:1,metalness:0}),n.terrain=e({map:this.textures.terrain,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.45}),n.lavender=e({map:this.textures.lavender,roughness:.96,metalness:0,envMapIntensity:.25}),n.vineyard=e({map:this.textures.vineyard,roughness:.96,metalness:0,envMapIntensity:.25}),n.sunflower=e({map:this.textures.sunflower,roughness:.95,metalness:0,envMapIntensity:.25}),n.wallCream=e({color:15786692,roughness:.92}),n.wallOchre=e({color:15122823,roughness:.92}),n.wallRose=e({color:15319980,roughness:.92}),n.wallWhite=e({color:15985369,roughness:.9}),n.wallBeige=e({color:14600612,roughness:.92}),n.chateauStone=e({color:15655624,roughness:.82,envMapIntensity:.5}),n.stone=e({color:11838860,roughness:.95}),n.stoneDark=e({color:8484202,roughness:.95}),n.roofTerracotta=e({color:12739389,roughness:.82,envMapIntensity:.35}),n.roofTerracottaDark=e({color:10899248,roughness:.85}),n.roofSlate=e({color:4346731,roughness:.62,metalness:.12,envMapIntensity:.8}),n.roofSlateDark=e({color:3095634,roughness:.6,metalness:.15,envMapIntensity:.8}),n.trim=e({color:16183263,roughness:.8}),n.wood=e({color:6044710,roughness:.85}),n.woodDark=e({color:3877405,roughness:.85}),n.doorGreen=e({color:3364938,roughness:.75}),n.doorRed=e({color:8007466,roughness:.75}),n.shutterBlue=e({color:4157344,roughness:.8}),n.shutterSage=e({color:7770492,roughness:.82}),n.shutterRed=e({color:10242621,roughness:.82}),n.shutterLav=e({color:8219299,roughness:.82}),n.iron=e({color:2106411,roughness:.42,metalness:.8,envMapIntensity:1}),n.gold=e({color:14856266,roughness:.25,metalness:.95,envMapIntensity:1.4}),n.glass=e({color:1450543,roughness:.12,metalness:.55,envMapIntensity:1.3}),n.glassLit=e({color:4927768,emissive:16757850,emissiveIntensity:2.8,roughness:.3}),n.lampGlow=e({color:16769184,emissive:16761962,emissiveIntensity:5,roughness:.4}),n.hedge=e({color:3099178,roughness:1}),n.hedgeLight=e({color:4744762,roughness:1}),n.whiteFabric=e({color:16117988,roughness:.8}),n.fabricBlue=e({color:2052056,roughness:.75}),n.fabricRed=e({color:14826556,roughness:.75}),n.fabricYellow=e({color:16764735,roughness:.7}),n.fabricNavy=e({color:1055283,roughness:.8}),n.water=t({color:1726064,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.9,envMapIntensity:1.5,side:en}),n.water.normalMap=this.makeWaterNormal(),n.water.normalScale.set(.35,.35),n.water.normalMap.repeat.set(9,9),n.soil=e({color:7166529,roughness:1}),n.flowerPurple=e({color:8017352,roughness:.9,emissive:3808368,emissiveIntensity:.25}),n.flowerPink=e({color:14708891,roughness:.9}),n.slateBlue=e({color:5598088,roughness:.7}),n}makeWaterNormal(){return zt(256,256,(e,t,n)=>{const s=vn(77);e.fillStyle="#8080ff",e.fillRect(0,0,t,n);for(let r=0;r<900;r++){const o=s()*t,a=s()*n,l=4+s()*16,c=e.createRadialGradient(o-l*.3,a-l*.3,0,o,a,l);c.addColorStop(0,"rgba(210,210,255,0.35)"),c.addColorStop(1,"rgba(128,128,255,0)"),e.fillStyle=c,e.fillRect(o-l,a-l,l*2,l*2)}},{repeat:!0,srgb:!1})}buildSkyAndLights(){const e={sunDir:{value:this.sunDir.clone()},sunColor:{value:new xe(38,26,13)},zenith:{value:new xe(.025,.105,.36)},horizon:{value:new xe(1.12,.58,.31)},groundCol:{value:new xe(.2,.16,.13)},cloudDark:{value:new xe(.46,.46,.62)},cloudLit:{value:new xe(1.34,.94,.7)},cloudCover:{value:0},cloudOpacity:{value:.86},flash:{value:0},cloudShift:{value:0}};this.skyUniforms=e,this.skyMat=Sh(e),this.skyMesh=new He(new Is(4200,40,24),this.skyMat),this.skyMesh.frustumCulled=!1,this.skyMesh.renderOrder=-10,this.scene.add(this.skyMesh),this.scene.fog=new kl(13081469,46e-5);const t=new sp(10470655,7231035,.9);this.scene.add(t),this.hemi=t;const n=new Yc(16765088,3.7);n.castShadow=!0;const s=this.renderer.getContext(),r=s.getExtension("WEBGL_debug_renderer_info"),o=(r?s.getParameter(r.UNMASKED_RENDERER_WEBGL):s.getParameter(s.RENDERER))||"",a=/SwiftShader|llvmpipe|Software/i.test(o);this.isSoftware=a,this.rendererName=o,n.shadow.mapSize.set(a?1024:2048,a?1024:2048),n.shadow.camera.left=-62,n.shadow.camera.right=62,n.shadow.camera.top=62,n.shadow.camera.bottom=-62,n.shadow.camera.near=20,n.shadow.camera.far=520,n.shadow.bias=-35e-5,n.shadow.normalBias=.035,this.scene.add(n),this.scene.add(n.target),this.sun=n;const l=new Yc(8365823,.55);l.position.set(120,80,-160),this.scene.add(l),this.rim=l;const c=new Co({map:this.textures.flare,color:new xe(2,1.3,.7),transparent:!0,blending:Wi,depthWrite:!1,depthTest:!0,opacity:.9,fog:!1});this.flare=new Hl(c),this.flare.scale.set(420,420,1),this.scene.add(this.flare)}buildEnvironment(){const e=new _l(this.renderer),t=new du,n=Sh({sunDir:{value:this.sunDir.clone()},sunColor:{value:new xe(60,42,22)},zenith:{value:this.skyUniforms.zenith.value.clone()},horizon:{value:this.skyUniforms.horizon.value.clone()},groundCol:{value:new xe(.1,.09,.07)},cloudDark:{value:new xe(.46,.46,.62)},cloudLit:{value:new xe(1.34,.94,.7)},cloudCover:{value:0},cloudOpacity:{value:.86},flash:{value:0},cloudShift:{value:0}}),s=new He(new Is(100,32,20),n);t.add(s);const r=new He(new Ls(120,24),new Gn({color:4997170}));r.rotation.x=-Math.PI/2,r.position.y=-4,t.add(r);const o=e.fromScene(t,.02,.1,500);this.scene.environment=o.texture,this.scene.environmentIntensity=.75,e.dispose(),n.dispose()}buildTerrain(){const e=Ge.size,t=this.isSoftware?180:240,n=new Vt(e,e,t,t);n.rotateX(-Math.PI/2);const s=n.attributes.position,r=new Float32Array(s.count*3),o=new xe,a=new xe(7306813),l=new xe(9147723);new xe(10853204);const c=new xe(5992765),h=new xe(12165215),u=new xe(9207918),d=new xe(10129796),f=new xe(13679757),g=new xe(6706239),v=new xe;for(let p=0;p<s.count;p++){const M=s.getX(p),y=s.getZ(p),x=nt(M,y);s.setY(p,x);const E=Dn(M*.011+4,y*.011+9,3),A=Dn(M*.0038+1,y*.0038+2,3),R=Nu(M*.06,y*.06);o.copy(a).lerp(l,Rt(.3,.7,E)).lerp(c,Rt(.35,.75,A)*.55),A>.58&&o.lerp(h,Rt(.58,.78,A)*.55);const P=rx(M,y);P&&(v.set(P.color),o.lerp(v,.82+(R-.5)*.14));for(const T of Vn){const{u:I,v:N}=Io(T,M,y);if(Math.abs(I)<T.w/2+3&&Math.abs(N)<T.d/2+3){o.copy(g).lerp(a,.18);break}}const _=Math.hypot(M-Ge.lake.x,y-Ge.lake.z);_<Ge.lake.radius+16&&o.lerp(f,(1-Rt(Ge.lake.radius-6,Ge.lake.radius+16,_))*.9),o.lerp(v.set(9079386),Rt(38,62,x)*.55),o.lerp(u,Rt(62,88,x)*.7),o.lerp(d,Rt(88,120,x)*.65);const S=.92+(Dn(M*.017+20,y*.017+5,2)-.5)*.28;r[p*3]=o.r*S*1.16,r[p*3+1]=o.g*S*1.16,r[p*3+2]=o.b*S*1.16}n.setAttribute("color",new Ut(r,3)),n.computeVertexNormals();const m=new He(n,this.materials.terrain);m.receiveShadow=!0,m.matrixAutoUpdate=!1,this.terrain=m,this.scene.add(m)}buildRoads(){for(const e of Do)this.createRoute(e)}createRoute(e){const t=e.points.map(([P,_])=>new U(P,0,_)),n=new _u(t,e.closed,"centripetal",.5),s=n.getLength(),r=Math.round(s/3.5),o=n.getSpacedPoints(r);e.closed&&o.pop();const a=[],l=[],c=[],h=[];let u=0;for(let P=0;P<o.length;P++){const _=o[P];P>0&&(u+=Math.hypot(_.x-o[P-1].x,_.z-o[P-1].z)),a.push(_.x),l.push(_.z),c.push(nt(_.x,_.z)),h.push(u)}let d=u;e.closed&&(d+=Math.hypot(o[0].x-o[o.length-1].x,o[0].z-o[o.length-1].z));const f=a.length,g=new Float32Array(f),v=new Float32Array(f),m=new Float32Array(f),p=new Float32Array(f);for(let P=0;P<f;P++){const _=e.closed?(P-1+f)%f:Math.max(0,P-1),S=e.closed?(P+1)%f:Math.min(f-1,P+1);let T=a[S]-a[_],I=l[S]-l[_];const N=Math.hypot(T,I)||1;T/=N,I/=N,g[P]=T,v[P]=I,m[P]=I,p[P]=-T}const M={id:e.id,name:e.name,closed:e.closed,width:e.width,surface:e.surface,points:o.map((P,_)=>({x:a[_],z:l[_],y:c[_]})),count:f,length:d,cum:h,tx:g,tz:v,lx:m,lz:p,step:d/f,curve:n};this.routes[e.id]=M;const y=24;for(let P=0;P<f;P++){const _=`${Math.floor(a[P]/y)},${Math.floor(l[P]/y)}`;let S=this.sampleGrid.get(_);S||(S=[],this.sampleGrid.set(_,S)),S.push(e.id,P)}const x=e.width/2,E=(P,_,S,T)=>{const I=e.closed?f+1:f,N=new Float32Array(I*2*3),z=new Float32Array(I*2*2),B=[];for(let D=0;D<I;D++){const ee=D%f,te=a[ee],pe=l[ee],Le=c[ee]+_+(D===f&&e.closed?nt(te,pe)-c[ee]:0),Oe=m[ee],Xe=p[ee];N[D*6+0]=te+Oe*P,N[D*6+1]=Le,N[D*6+2]=pe+Xe*P,N[D*6+3]=te-Oe*P,N[D*6+4]=Le,N[D*6+5]=pe-Xe*P;const qe=(h[ee]+(D===f&&e.closed?d-h[ee]:0))/T;if(z[D*4+0]=0,z[D*4+1]=qe,z[D*4+2]=1,z[D*4+3]=qe,D<I-1){const J=D*2,ie=D*2+1,_e=(D+1)*2,Ee=(D+1)*2+1;B.push(J,ie,_e,ie,Ee,_e)}}const W=new Ft;W.setAttribute("position",new Ut(N,3)),W.setAttribute("uv",new Ut(z,2)),W.setIndex(B),W.computeVertexNormals();const Y=new He(W,S);return Y.receiveShadow=!0,Y.renderOrder=1,Y},A=E(x+1.4,.055,this.materials.shoulder,10),R=E(x,.115,e.surface==="gravel"?this.materials.gravel:this.materials.asphalt,9);this.scene.add(A,R),M.roadMesh=R;for(let P=0;P<f;P++)c[P]+=.115;return M}buildFields(){for(const e of Vn){const t=e.type==="vineyard",n=e.type==="lavender"?this.materials.lavender:t?this.materials.vineyard:this.materials.sunflower,s=new Vt(e.w-2,e.d-2,26,16);s.rotateX(-Math.PI/2);const r=s.attributes.position,o=s.attributes.uv,a=Math.cos(e.rot),l=Math.sin(e.rot);for(let h=0;h<r.count;h++){const u=r.getX(h),d=r.getZ(h),f=e.x+u*a+d*l,g=e.z-u*l+d*a;r.setY(h,nt(f,g)+.055),t?o.setXY(h,d/12,u/12):o.setXY(h,u/12,d/12)}s.computeVertexNormals();const c=new He(s,n);c.position.set(e.x,0,e.z),c.rotation.y=e.rot,c.receiveShadow=!0,this.scene.add(c),e.mesh=c}}buildLake(){const e=Ge.lake,t=new He(new Ls(e.radius+6,72),this.materials.water);t.rotation.x=-Math.PI/2,t.position.set(e.x,-1.35,e.z),t.receiveShadow=!0,this.scene.add(t),this.lake=t,this.depth=0}roadInfo(e,t){const s=Math.floor(e/24),r=Math.floor(t/24);let o=null,a=1e12;for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const E=this.sampleGrid.get(`${s+y},${r+x}`);if(E)for(let A=0;A<E.length;A+=2){const R=this.routes[E[A]],P=E[A+1],_=R.points[P],S=e-_.x,T=t-_.z,I=S*S+T*T;I<a&&(a=I,o={r:R,i:P})}}if(!o)return{onRoad:!1,dist:999,route:null,idx:0,lateral:0,type:null};const{r:l,i:c}=o,h=l.points[c],u=Math.sqrt(a),d=e-h.x,f=t-h.z,g=d*l.lx[c]+f*l.lz[c],v=d*l.tx[c]+f*l.tz[c],m=l.width/2,p=u<=m+.9;let M=(l.cum[c]+v)/l.length;return l.closed&&(M=(M%1+1)%1),{onRoad:p,dist:u,route:l,idx:c,lateral:g,along:v,t:M,rawDist:u,heading:Math.atan2(l.tx[c],l.tz[c])}}nearestOnRoute(e,t,n,s=null,r=null){const o=this.routes[e],a=o.count;let l=0,c=a-1;if(s!=null)l=s-r,c=s+r;else{let M=0,y=1e12;for(let x=0;x<a;x+=6){const E=o.points[x],A=t-E.x,R=n-E.z,P=A*A+R*R;P<y&&(y=P,M=x)}l=M-8,c=M+8}let h=0,u=1e12;for(let M=l;M<=c;M++){let y=M;o.closed?y=(y%a+a)%a:y=Math.max(0,Math.min(a-1,y));const x=o.points[y],E=t-x.x,A=n-x.z,R=E*E+A*A;R<u&&(u=R,h=y)}const d=o.points[h],f=t-d.x,g=n-d.z,v=f*o.lx[h]+g*o.lz[h],m=f*o.tx[h]+g*o.tz[h];let p=o.cum[h]+m;return o.closed?p=(p%o.length+o.length)%o.length:p=Pe(p,0,o.length),{idx:h,dist:Math.sqrt(u),lateral:v,cum:p,heading:Math.atan2(o.tx[h],o.tz[h]),route:o}}surfaceAtCar(e,t){const n=this.roadInfo(e,t);return n.onRoad?n.route.surface==="gravel"?{type:"gravel",grip:.9,drag:.35,rough:.85,onRoad:!0,route:n.route}:{type:"asphalt",grip:1,drag:0,rough:.12,onRoad:!0,route:n.route}:{...sx(e,t),onRoad:!1}}setWetness(e){const t=Pe(e,0,1),n=this.materials;if(!n)return;n.asphalt.roughness=ut(.82,.27,t),n.asphalt.color.setScalar(ut(1,.72,t)),n.asphalt.envMapIntensity=ut(.55,1.42,t),n.gravel.roughness=ut(.95,.66,t),n.gravel.color.setScalar(ut(1,.8,t)),n.gravel.envMapIntensity=ut(.35,.72,t),n.terrain.roughness=ut(1,.84,t),n.terrain.color.setScalar(ut(1,.82,t)),n.terrain.envMapIntensity=ut(.45,.72,t);const s=ut(1,.86,t);n.lavender.color.setScalar(s),n.vineyard.color.setScalar(s),n.sunflower.color.setScalar(s),n.shoulder.color.setScalar(ut(1,.8,t)),this.water&&(n.water.roughness=ut(.06,.04,t))}update(e,t,n,s){this.skyMesh.position.copy(n.position),this.cloudShiftAcc=(this.cloudShiftAcc||0)+e*.006*(this.windSpeed??1),this.skyUniforms.cloudShift.value=this.cloudShiftAcc,this.flare&&this.flare.position.copy(n.position).addScaledVector(this.sunDir,1150),this.lake&&this.materials.water.normalMap.offset.set(t*.012,t*.007);for(const r of this.animated)r(e,t,n);s&&(this.sun.position.copy(s).addScaledVector(this.sunDir,260),this.sun.target.position.copy(s),this.sun.target.updateMatrixWorld())}}const er=new U;function yn(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;er.copy(e),er[n]=0,er.normalize();const c=.5*o/(o+a),h=1-er.angleTo(i)/l;return Math.sign(er[t])===1?h*c:a/(o+a)+c+c*(1-h)}class Jl extends fi{constructor(e=1,t=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new U,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[M+0]=yn(v,c,"z","y",r,n),f[M+1]=1-yn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[M+0]=1-yn(v,c,"z","y",r,n),f[M+1]=1-yn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[M+0]=1-yn(v,c,"x","z",r,e),f[M+1]=yn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[M+0]=1-yn(v,c,"x","z",r,e),f[M+1]=1-yn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[M+0]=1-yn(v,c,"x","y",r,e),f[M+1]=1-yn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[M+0]=yn(v,c,"x","y",r,e),f[M+1]=1-yn(v,c,"y","x",r,t);break}}static fromJSON(e){return new Jl(e.width,e.height,e.depth,e.segments,e.radius)}}function De(i,e,t,n=.08,s=4){return new Jl(i,e,t,s,n)}function Se(i,e,t,n=0,s=0,r=0,o=0,a=0,l=0,c=!0){const h=new He(i,e);return h.position.set(n,s,r),h.rotation.set(o,a,l),h.castShadow=c,h.receiveShadow=!1,t.add(h),h}function bh(i){const e=new Map;for(const t of[...i.children]){if(!t.isMesh)continue;t.updateMatrix();let n=t.geometry.clone();if(n.applyMatrix4(t.matrix),n.index){const r=n.toNonIndexed();n.dispose(),n=r}n.clearGroups();for(const r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&n.deleteAttribute(r);n.attributes.normal||n.computeVertexNormals(),n.attributes.uv||n.setAttribute("uv",new Ut(new Float32Array(n.attributes.position.count*2),2));let s=e.get(t.material);s||(s={cast:!1,geos:[],fallback:t},e.set(t.material,s)),s.cast=s.cast||t.castShadow,s.geos.push(n),i.remove(t)}for(const[t,n]of e){let s;if(n.geos.length===1)s=n.geos[0];else{s=bo(n.geos,!1);for(const o of n.geos)o.dispose();s||(s=n.geos[0])}const r=new He(s,t);r.castShadow=n.cast,r.receiveShadow=!1,i.add(r)}}function Wx({color:i=1525704,stripe:e=16052712,accent:t=14956335,plate:n="DH 512 · FR",simple:s=!1}={}){const r=new dn,o=new dn;o.position.y=0,r.add(o);const a=new xs({color:i,metalness:.7,roughness:.22,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.55}),l=new xs({color:new xe(i).multiplyScalar(.52),metalness:.72,roughness:.28,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3}),c=new xs({color:e,metalness:.35,roughness:.28,clearcoat:.95,clearcoatRoughness:.07,envMapIntensity:1.25}),h=new xs({color:t,metalness:.45,roughness:.28,clearcoat:.95,envMapIntensity:1.25}),u=new mt({color:855827,metalness:.55,roughness:.32,envMapIntensity:1.2}),d=new mt({color:592396,metalness:.1,roughness:.68,envMapIntensity:.65}),f=new mt({color:723724,metalness:0,roughness:.9}),g=new mt({color:14278374,metalness:1,roughness:.12,envMapIntensity:1.8}),v=new mt({color:1711395,metalness:.86,roughness:.3,envMapIntensity:1.3}),m=new mt({color:13094101,metalness:.95,roughness:.2,envMapIntensity:1.6}),p=new mt({color:14692907,metalness:.3,roughness:.4,emissive:3802628,emissiveIntensity:.4}),M=new mt({color:9278364,metalness:.9,roughness:.34,envMapIntensity:1.5}),y=new mt({color:15843662,metalness:.95,roughness:.22,envMapIntensity:1.6}),x=new xs({color:661282,metalness:.55,roughness:.045,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.95}),E=new mt({color:15266559,emissive:13624575,emissiveIntensity:5.2,roughness:.25,metalness:.2}),A=new mt({color:16777215,emissive:14478591,emissiveIntensity:6.5,roughness:.3}),R=new mt({color:4850692,emissive:16718354,emissiveIntensity:2.6,roughness:.3}),P=new mt({color:14540253,emissive:16777215,emissiveIntensity:.2,roughness:.3}),_=new mt({color:16754234,emissive:16742938,emissiveIntensity:1.7,roughness:.35}),S=new mt({color:15196886,roughness:.65,metalness:.05}),T=zt(512,128,(j,L,Q)=>{j.fillStyle="#f3f1ea",j.fillRect(0,0,L,Q),j.strokeStyle="#20242c",j.lineWidth=8,j.strokeRect(6,6,L-12,Q-12),j.fillStyle="#1b3fa0",j.fillRect(6,6,58,Q-12),j.fillStyle="#f3f1ea",j.font='700 34px "Manrope", sans-serif',j.textAlign="center",j.textBaseline="middle",j.fillText("F",35,Q/2+2),j.fillStyle="#15181d",j.font='800 72px "Manrope", sans-serif',j.fillText(n,L/2+26,Q/2+4),j.fillStyle="#c02424",j.fillRect(L-58,6,52,Q-12)}),I=new mt({map:T,roughness:.55,metalness:.15});Se(De(1.72,.08,3.78,.035,3),d,o,0,.25,0),Se(De(1.8,.22,4.3,.09,4),u,o,0,.36,0),Se(De(1.91,.48,4.38,.19,6),a,o,0,.665,0);for(const j of[1,-1])Se(De(.12,.14,2.3,.05,3),u,o,j*.95,.4,0),Se(De(.035,.04,1.72,.015,2),h,o,j*.985,.43,0);Se(De(1.84,.34,.62,.16,5),a,o,0,.67,2.05),Se(De(1.66,.22,1.42,.11,5),a,o,0,.9,1.35,.035,0,0);for(const j of[1,-1])if(Se(De(.05,.025,1.28,.012,2),l,o,j*.4,1.012,1.32,.035,0,0),!s){Se(De(.34,.02,.27,.014,3),u,o,j*.31,1.014,1.22,.035,0,0,!1);for(let L=-1;L<=1;L++)Se(De(.29,.014,.03,.006,2),l,o,j*.31,1.026,1.22+L*.075,.035,0,0,!1)}Se(De(1.9,.065,.58,.03,3),u,o,0,.365,2.1);for(const j of[1,-1])Se(De(.035,.13,.48,.015,2),u,o,j*.93,.44,2.09),Se(De(.22,.04,.34,.02,2),u,o,j*.91,.5,2.08),Se(De(.06,.03,.26,.01,2),h,o,j*1.01,.5,2.06,0,0,0,!1);Se(De(1.02,.2,.1,.045,3),d,o,0,.59,2.325),Se(De(.9,.165,.03,.012,2),u,o,0,.59,2.382,0,0,0,!1);for(let j=0;j<5;j++)Se(De(.9,.016,.03,.005,2),u,o,0,.525+j*.033,2.392,0,0,0,!1);for(const j of[1,-1])Se(De(.38,.16,.1,.04,3),d,o,j*.68,.63,2.31,0,j*.32,0),Se(De(.28,.1,.03,.015,2),u,o,j*.7,.63,2.365,0,j*.32,0,!1);const N=Se(new bt(.06,.06,.025,6),y,o,0,.775,2.365,Math.PI/2,0,0);N.castShadow=!1,Se(De(.54,.15,.035,.012,2),u,o,0,.47,2.36),Se(new Vt(.47,.115),I,o,0,.47,2.381,0,0,0,!1);for(const j of[1,-1])Se(De(.5,.12,.08,.035,3),d,o,j*.6,.82,2.242,0,j*.26,j*-.1,!1),Se(De(.44,.085,.14,.035,3),E,o,j*.6,.82,2.252,0,j*.26,j*-.1,!1),Se(new bt(.052,.052,.12,14),E,o,j*.62,.822,2.275,Math.PI/2,0,0,!1),Se(De(.3,.032,.07,.014,2),A,o,j*.63,.748,2.322,0,j*.26,j*-.08,!1),Se(De(.07,.19,.08,.025,2),A,o,j*.835,.77,2.17,0,j*.4,0,!1),Se(De(.38,.06,.12,.025,3),u,o,j*.6,.872,2.235,.02,j*.26,j*-.1),Se(De(.035,.035,.18,.012,2),_,o,j*.952,.72,.66,0,0,0,!1);Se(De(1.52,.46,2.02,.22,6),a,o,0,1.1,-.34),Se(De(1.28,.11,1.42,.055,5),a,o,0,1.385,-.4);const z=s?3:4;Se(De(1.43,.76,.055,.045,z),x,o,0,1.185,.635,-.86,0,0,!1),Se(De(1.3,.6,.055,.045,z),x,o,0,1.22,-1.26,.98,0,0,!1);for(const j of[1,-1])Se(De(.045,.29,1.36,.05,z),x,o,j*.752,1.205,-.3,0,0,j*-.12,!1),Se(De(.06,.34,.1,.025,2),u,o,j*.765,1.19,-.36,0,0,j*-.12),Se(De(.075,.075,1.32,.03,3),a,o,j*.655,1.415,-.42);for(const j of[1,-1])Se(De(.2,.03,1.35,.012,2),c,o,j*.235,1.018,1.35,.035,0,0,!1),Se(De(.2,.025,1.34,.012,2),c,o,j*.235,1.447,-.4,0,0,0,!1),Se(De(.2,.03,.9,.012,2),c,o,j*.235,.94,-1.72,.07,0,0,!1);for(const j of[1,-1])Se(De(.32,.085,.06,.028,2),u,o,j*.97,1,.46),Se(De(.2,.13,.16,.05,3),a,o,j*1.08,1.035,.48),Se(De(.14,.022,.025,.008,2),_,o,j*1.08,1.045,.565,0,0,0,!1);if(!s){for(const L of[1,-1])Se(De(.03,.055,.36,.012,2),c,o,L*.958,.78,-.92,0,0,0,!1),Se(De(.03,.055,.2,.012,2),h,o,L*.958,.73,-.96,0,0,0,!1),Se(De(.035,.035,.24,.012,2),u,o,L*.958,.9,-.2),Se(De(.07,.34,.05,.02,2),u,o,L*.77,.96,.62,-.55,0,0),Se(De(.035,.13,.3,.015,2),u,o,L*.955,.79,.82,0,0,0,!1),Se(De(.04,.028,.24,.01,2),h,o,L*.966,.825,.82,0,0,0,!1),Se(De(.04,.028,.24,.01,2),h,o,L*.966,.755,.82,0,0,0,!1);const j=Se(new bt(.075,.075,.02,18),u,o,-.957,.8,-1.2,0,0,Math.PI/2,!1);j.castShadow=!1,Se(new Un(.055,.17,6),u,o,0,1.52,-.98,-.25,0,0,!1)}Se(De(1.79,.2,1.15,.1,4),a,o,0,.915,-1.64,-.025,0,0),Se(De(1.72,.05,.34,.022,3),u,o,0,1.085,-2.12,.13,0,0),Se(De(1.56,.018,.055,.008,2),h,o,0,1.085,-2.285,.13,0,0,!1);for(const j of[1,-1])Se(De(.035,.16,.44,.018,2),h,o,j*.865,1.06,-2.1,.04,0,0),Se(De(.06,.18,.22,.025,2),u,o,j*.56,1,-2.1);Se(De(.07,.035,.05,.012,2),R,o,0,1.03,-2.165,0,0,0,!1),Se(De(1.84,.32,.32,.13,4),l,o,0,.58,-2.1),Se(De(1.56,.18,.28,.05,3),u,o,0,.41,-2.1);for(let j=-3;j<=3;j++)Se(De(.045,.2,.36,.015,2),u,o,j*.2,.38,-2.16);for(const j of[1,-1])Se(new bt(.075,.085,.26,16,1,!0),g,o,j*.46,.47,-2.23,Math.PI/2,0,0),Se(new bt(.058,.07,.12,16),d,o,j*.46,.47,-2.28,Math.PI/2,0,0);Se(De(1.64,.1,.03,.02,2),u,o,0,.856,-2.275,0,0,0,!1),Se(De(1.5,.058,.09,.025,3),R,o,0,.86,-2.292,0,0,0,!1);for(const j of[1,-1])Se(De(.085,.21,.09,.03,3),R,o,j*.74,.785,-2.275,0,j*-.25,.15,!1),Se(De(.16,.055,.07,.02,2),P,o,j*.42,.665,-2.296,0,0,0,!1),Se(De(.1,.04,.04,.015,2),_,o,j*.84,.6,-2.265,0,0,0,!1),Se(De(.06,.035,.03,.012,2),R,o,j*.83,.52,-2.27,0,0,0,!1);const B=Se(new bt(.045,.045,.02,6),y,o,0,.78,-2.305,Math.PI/2,0,0,!1);B.castShadow=!1,Se(De(.68,.2,.025,.01,2),u,o,0,.655,-2.305),Se(new Vt(.6,.15),I,o,0,.655,-2.322,0,Math.PI,0,!1);for(const j of[1,-1])Se(De(.14,.022,.03,.008,2),A,o,j*.22,.755,-2.3,0,0,0,!1);Se(De(.04,.04,.16,.012,2),h,o,.62,.43,-2.27,0,0,0,!1);for(const j of[1,-1])for(const L of[1.36,-1.36])Se(De(.2,.28,1.02,.11,4),a,o,j*.925,.72,L),Se(De(.24,.42,.86,.16,4),d,o,j*.9,.46,L);const W=[],Y=.35,D=.28,ee=new bt(Y,Y,D,30,1,!0);ee.rotateZ(Math.PI/2);const te=new ti(Y-.055,.052,8,30);te.rotateY(Math.PI/2);const pe=new bt(.25,.25,D+.006,26,1,!0);pe.rotateZ(Math.PI/2);const Le=new bt(.238,.238,.016,22);Le.rotateZ(Math.PI/2);const Oe=new bt(.2,.2,.028,22);Oe.rotateZ(Math.PI/2);const Xe=new bt(.09,.09,.035,16);Xe.rotateZ(Math.PI/2);const qe=new ti(.252,.022,8,30);qe.rotateY(Math.PI/2);const J=new bt(.064,.07,.055,14);J.rotateZ(Math.PI/2);const ie=new bt(.042,.042,.022,12);ie.rotateZ(Math.PI/2);const _e=De(.045,.225,.054,.014,2),Ee=new ti(Y-.072,.006,5,34);Ee.rotateY(Math.PI/2);const ye=new ti(Y-.006,.007,4,32);ye.rotateY(Math.PI/2);const Ye=(j,L,Q)=>{const se=new dn;se.position.set(j,Y,L),r.add(se);const Z=new dn;se.add(Z);const ne=new He(ee,f);ne.castShadow=!0,Z.add(ne);for(const K of[-1,1]){const Te=new He(te,f);Te.position.x=K*(D/2-.016),Te.castShadow=!0,Z.add(Te)}const fe=new He(Ee,S);if(fe.position.x=Q*(D/2+.038),fe.castShadow=!1,Z.add(fe),!s)for(const K of[-.075,0,.075]){const Te=new He(ye,f);Te.position.x=K,Te.castShadow=!1,Z.add(Te)}const le=new He(Le,d);le.position.x=-Q*.115,Z.add(le);const me=new He(Oe,M);me.position.x=Q*.105,me.castShadow=!1,Z.add(me);const Qe=new He(Xe,v);Qe.position.x=Q*.11,Z.add(Qe);const Je=new He(pe,v);Je.castShadow=!1,Z.add(Je);const C=new He(qe,g);C.position.x=Q*.142,Z.add(C);const b=new He(J,m);b.position.x=Q*.155,Z.add(b);const V=new He(ie,y);V.position.x=Q*.172,V.castShadow=!1,Z.add(V);const $=5;for(let K=0;K<$;K++){const Te=K*Math.PI*2/$,ge=new He(_e,m);if(ge.position.set(Q*.152,Math.cos(Te)*.136,Math.sin(Te)*.136),ge.rotation.x=-Te,ge.castShadow=!1,Z.add(ge),!s)for(const Fe of[-1,1]){const Ie=new He(_e,m),he=Te+Fe*.16;Ie.position.set(Q*.145,Math.cos(he)*.132,Math.sin(he)*.132),Ie.rotation.x=-he,Ie.scale.set(.68,.74,.8),Ie.castShadow=!1,Z.add(Ie)}}const oe=new He(De(.06,.18,.1,.028,2),p);return oe.position.set(Q*.13,.035,-.155),oe.castShadow=!1,se.add(oe),bh(Z),W.push({pivot:se,spin:Z,outer:Q,front:L>0}),se};return Ye(.865,1.36,1),Ye(-.865,1.36,-1),Ye(.865,-1.36,1),Ye(-.865,-1.36,-1),bh(o),{root:r,body:o,wheels:W,mats:{paint:a,tailMat:R,reverseMat:P,headMat:E,drlMat:A,glass:x,accentMat:h,amberMat:_},dims:{length:4.62,width:1.98,height:1.46}}}const Ou={wheelbase:2.72,a:1.24,b:1.48,muFront:1.34,muRear:1.38,topSpeed:64,gearTopKmh:[52,88,126,164,202,252]},so=Ou.gearTopKmh;class Xx{constructor(){this.x=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.speed=0,this.vLong=0,this.vLat=0,this.gear=1,this.rpm=950,this.shiftTimer=0,this.throttle=0,this.brake=0,this.handbrake=0,this.steerInput=0,this.longAccel=0,this.latAccel=0,this.bodyPitch=0,this.bodyRoll=0,this.slipAngle=0,this.slipRear=0,this.slipFront=0,this.drifting=!1,this.driftIntensity=0,this.tireSmoke=0,this.wheelSpin=0,this.onRoad=!1,this.surface={type:"asphalt",grip:1,drag:0,rough:0},this.reverse=!1,this.airTime=0}reset(e,t,n){this.x=e,this.z=t,this.yaw=n,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.speed=0,this.vLong=0,this.vLat=0,this.gear=1,this.rpm=950,this.shiftTimer=0,this.throttle=0,this.brake=0,this.handbrake=0,this.steerInput=0,this.longAccel=0,this.latAccel=0,this.bodyPitch=0,this.bodyRoll=0,this.slipAngle=0,this.slipRear=0,this.slipFront=0,this.drifting=!1,this.driftIntensity=0,this.tireSmoke=0,this.wheelSpin=0}step(e,t,n,s){if(e=Math.min(e,.05),e<=0)return;s||(s={gx:0,gz:0}),s.gx=s.gx||0,s.gz=s.gz||0;const r=Ou;this.surface=n;const o=n.grip??1,a=Pe(t.throttle||0,0,1),l=Pe(t.brake||0,0,1),c=Pe(t.handbrake||0,0,1),h=Pe(t.steer||0,-1,1);this.throttle=_t(this.throttle,a,10,e),this.brake=_t(this.brake,l,14,e),this.handbrake=_t(this.handbrake,c,16,e),this.steerInput=h;const u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=Math.cos(this.yaw),g=-Math.sin(this.yaw);let v=this.vx*u+this.vz*d,m=this.vx*f+this.vz*g;const p=Math.hypot(v,m),M=.56/(1+p*.052)+.028,y=h*M,x=Math.abs(y)<Math.abs(this.steer)?5.4:3.9;this.steer+=Pe(y-this.steer,-x*e,x*e);const E=Math.abs(v)*3.6;this.shiftTimer>0&&(this.shiftTimer-=e),this.gear<6&&E>so[this.gear-1]-2&&a>.25?(this.gear++,this.shiftTimer=.16):this.gear>1&&E<so[this.gear-2]-12&&(this.gear--,this.shiftTimer=.1);const A=this.gear===1?0:so[this.gear-2]-8,R=so[this.gear-1];let P=950+Pe((E-A)/(R-A),0,1.08)*6500;p<3&&(P=950+a*2400),E>250&&(P=7600*Pe(E/255,.9,1.02)),this.rpm=_t(this.rpm,Pe(P,900,7900),9,e);const _=Pe(Math.abs(v)/(r.topSpeed*1.12),0,1);let S=a*12.4*Math.pow(1-_,.72);a<.05&&Math.abs(v)>.5&&(S-=Math.sign(v)*.85),this.shiftTimer>0&&(S*=.25);let T=0,I=0,N=!1;l>.01&&(v>.45?T=l*16.5:v>-13&&a<.2?(I=-l*5.8,N=!0):v<=-.45&&(T=-l*13)),a>.01&&v<-.5&&(T=-a*12,S=0,I=0),this.reverse=N||v<-.3&&l>.1;const z=Pe(this.longAccel/9.81,-1.15,1.15),B=Pe(.5-z*.105,.24,.76),W=1-B,Y=r.muFront*B*9.81*o,D=r.muRear*W*9.81*o;if(S>0){const C=D*.94;S>C?(this.wheelSpin=Pe((S-C)/5,0,1),S=C):this.wheelSpin=_t(this.wheelSpin,0,5,e)}else this.wheelSpin=_t(this.wheelSpin,0,4,e);const ee=.016+(n.drag||0)*.035;let te=S+I-Math.sign(v)*T;c>.05&&Math.abs(v)>.2&&(te-=Math.sign(v)*c*5.2),te-=48e-5*v*Math.abs(v),te-=ee*v,te-=Math.sign(v)*(.16+(n.drag||0)*.26)*Pe(Math.abs(v)/.8,0,1);const pe=s.gx*u+s.gz*d,Le=Math.abs(v)+.75,Oe=v>=0?1:-1,Xe=Math.atan2(m+this.yawRate*r.a,Le)-this.steer*Oe,qe=Math.atan2(m-this.yawRate*r.b,Le);this.slipFront=Xe,this.slipRear=qe;const J=Pe(Math.abs(S-Math.sign(v)*(T*.35+c*4))/Math.max(D,1),0,1.15);let ie=D*Math.sqrt(Math.max(.1,1-.78*J*J));c>.05&&(ie*=ut(1,.3,c)),ie*=this.rearGripMul??1,n.grip<.8&&(ie*=.97);const _e=Y*Math.sqrt(Math.max(.2,1-.28*Pe(T*.55/Math.max(Y,1),0,1)**2)),Ee=Rt(.2,2.6,p);let ye=Pe(-82*Xe,-_e,_e)*Ee,Ye=Pe(-98*qe,-ie,ie)*Ee;N&&(ye=-ye*.7,Ye=-Ye*.7);const j=ye*Math.cos(this.steer)+Ye;let L=u*te+f*j-9.81*s.gx*.92,Q=d*te+g*j-9.81*s.gz*.92;Math.abs(v)<.4&&a<.02&&l>.02&&Math.abs(T)>Math.abs(-9.81*pe)*1.2&&(L=0,Q=0),this.vx+=L*e,this.vz+=Q*e,Math.hypot(this.vx,this.vz)<.06&&a<.02&&(this.vx=0,this.vz=0);const Z=(r.a*ye*Math.cos(this.steer)-r.b*Ye)/(r.a*r.a+r.b*r.b);this.yawRate+=Z*e,this.yawRate*=Math.exp(-(.35+(n.type==="grass"?.5:0))*e);const ne=1-Rt(2.5,9,p);if(ne>0&&!this.drifting){const C=v/r.wheelbase*Math.tan(this.steer);this.yawRate=ut(this.yawRate,C,ne*.2)}this.yawRate=Pe(this.yawRate,-2.7,2.7),this.yaw+=this.yawRate*e,this.x+=this.vx*e,this.z+=this.vz*e,this.vLong=this.vx*u+this.vz*d,this.vLat=this.vx*f+this.vz*g,this.speed=Math.hypot(this.vx,this.vz),this.slipAngle=Math.atan2(this.vLat,Math.abs(this.vLong)+.4),this.longAccel=_t(this.longAccel,this.vLong>.2?L*u+Q*d:te,6,e),this.latAccel=_t(this.latAccel,j,7,e);const fe=this.speed>6.5&&Math.abs(this.slipAngle)>.115&&(Math.abs(this.yawRate)>.14||c>.25);this.drifting=fe,this.driftIntensity=fe?Pe((Math.abs(this.slipAngle)-.08)/.55,0,1.5)*Pe(this.speed/16,.2,1.25):0;const le=Math.max(Math.abs(qe)-.13,0)+Math.max(Math.abs(Xe)-.16,0)*.6,me=c>.4&&this.speed>4?.35:0;this.tireSmoke=Pe(le*3.2+me+this.wheelSpin*.55,0,1),this.screech=Pe(le*4.2+me*.8,0,1);const Qe=Pe(-this.longAccel*.0065,-.06,.07),Je=Pe(this.latAccel*.0075,-.085,.085);this.bodyPitch=_t(this.bodyPitch,Qe,7,e),this.bodyRoll=_t(this.bodyRoll,Je,7,e)}}class Uo{constructor(e,t={}){this.physics=new Xx,this.model=Wx(t),this.root=this.model.root,this.scene=e,e.add(this.root),this.wheelSpin=0,this.bodyY=0,this.isPlayer=t.isPlayer!==!1,this.simple=!!t.simple}reset(e,t,n){this.physics.reset(e,t,n),this.sync(0,!0)}sync(e,t=!1){const n=this.physics,s=nt(n.x,n.z);this.root.position.set(n.x,s+(this.yOffset??.015),n.z),this.root.rotation.y=n.yaw;const r=this.model.body;r.rotation.x=_t(r.rotation.x,n.bodyPitch,14,e||1),r.rotation.z=_t(r.rotation.z,n.bodyRoll,14,e||1);const o=-Math.abs(n.longAccel)*.0022-Math.abs(n.latAccel)*.0012;this.bodyY=_t(this.bodyY,o,8,e||1),r.position.y=this.bodyY+.012,this.wheelSpin+=n.vLong/.35*(e||0)*(1+n.wheelSpin*.6),this.wheelSpin>Math.PI*200&&(this.wheelSpin-=Math.PI*200);for(const h of this.model.wheels)h.front&&(h.pivot.rotation.y=n.steer*.92),h.spin.rotation.x=this.wheelSpin*(h.front?1:1+n.wheelSpin*.5),h.front&&(h.pivot.rotation.z=-n.bodyRoll*.4);const a=this.model.mats,l=this.lightBoost??0,c=n.brake>.08&&n.vLong>.3;a.headMat.emissiveIntensity=5.2+l*3.8,a.drlMat.emissiveIntensity=6.5+l*2,a.tailMat.emissiveIntensity=c?9+l*2:2.8+l*1.4,a.reverseMat.emissiveIntensity=n.vLong<-.25?4:.15}get pos(){return this.physics}}class qx{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.volume=.8}init(){if(this.ready){this.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{const t=new e;this.ctx=t;const n=t.createGain();n.gain.value=this.volume,n.connect(t.destination),this.master=n;const s=t.createGain();s.gain.value=0;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=700,r.Q.value=3.5;const o=t.createWaveShaper(),a=new Float32Array(1024);for(let d=0;d<1024;d++){const f=d/512-1;a[d]=Math.tanh(f*2.2)*.8}o.curve=a,r.connect(o),o.connect(s),s.connect(n);const l=(d,f,g=0)=>{const v=t.createOscillator();v.type=d,v.detune.value=g;const m=t.createGain();return m.gain.value=f,v.connect(m),m.connect(r),v.start(),{o:v,g:m}};this.osc1=l("sawtooth",.55),this.osc2=l("square",.3,-1400),this.osc3=l("sawtooth",.22,1200),this.osc4=l("sine",.5,0),this.engineGain=s,this.engineFilter=r;const c=t.createBuffer(1,t.sampleRate*2,t.sampleRate),h=c.getChannelData(0);for(let d=0;d<h.length;d++)h[d]=Math.random()*2-1;this.noiseBuf=c;const u=(d,f,g,v)=>{const m=t.createBufferSource();m.buffer=c,m.loop=!0;const p=t.createBiquadFilter();p.type=d,p.frequency.value=f,p.Q.value=g;const M=t.createGain();return M.gain.value=v,m.connect(p),p.connect(M),M.connect(n),m.start(),{src:m,f:p,g:M}};this.squeal=u("bandpass",2e3,7,0),this.wind=u("lowpass",520,.8,0),this.rumble=u("lowpass",150,1,0),this.rain=u("bandpass",1400,.45,0),this.ready=!0}catch(t){console.warn("Audio init failed",t)}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:this.volume,this.ctx.currentTime,.05)}setRain(e,t=!0){if(!this.ready)return;const n=this.ctx,s=n.currentTime,r=t?Math.max(0,Math.min(1,e)):0;this.rain.g.gain.setTargetAtTime(r*.13,s,.6),this.rain.f.frequency.setTargetAtTime(950+r*850,s,.5)}update({rpm:e=950,throttle:t=0,speed:n=0,screech:s=0,offroad:r=0,active:o=!0,gear:a=1}){if(!this.ready)return;const l=this.ctx,c=l.currentTime;if(!o){this.engineGain.gain.setTargetAtTime(0,c,.15),this.squeal.g.gain.setTargetAtTime(0,c,.1),this.wind.g.gain.setTargetAtTime(0,c,.2),this.rumble.g.gain.setTargetAtTime(0,c,.1);return}const h=Math.min(1.2,e/7800),u=42+e*.04;this.osc1.o.frequency.setTargetAtTime(u,c,.03),this.osc2.o.frequency.setTargetAtTime(u*.5,c,.03),this.osc3.o.frequency.setTargetAtTime(u*1.51,c,.03),this.osc4.o.frequency.setTargetAtTime(u*.25,c,.03);const d=380+t*1700+h*1400;this.engineFilter.frequency.setTargetAtTime(d,c,.05);const f=.035+t*.075+Math.min(.035,n*.0012);this.engineGain.gain.setTargetAtTime(f,c,.06),this.squeal.g.gain.setTargetAtTime(Math.min(.16,s*.15),c,.05),this.squeal.f.frequency.setTargetAtTime(1700+n*16,c,.08);const g=Math.min(1,n/62);this.wind.g.gain.setTargetAtTime(g*g*.16,c,.15),this.wind.f.frequency.setTargetAtTime(350+g*800,c,.2),this.rumble.g.gain.setTargetAtTime(Math.min(.2,r*Math.min(1,n/20)*.2),c,.08)}beep(e=620,t=.14,n=.18,s="sine"){if(!this.ready||this.muted)return;const r=this.ctx,o=r.currentTime,a=r.createOscillator();a.type=s,a.frequency.value=e;const l=r.createGain();l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(n,o+.012),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(this.master),a.start(o),a.stop(o+t+.03)}chord(e,t=.6,n=.1,s=.06){e.forEach((r,o)=>setTimeout(()=>this.beep(r,t,n,"triangle"),o*s*1e3))}click(){this.beep(520,.05,.08,"triangle"),this.beep(780,.07,.06,"sine")}countdown(e=!1){e?this.beep(980,.45,.2,"triangle"):this.beep(520,.18,.16,"triangle")}success(){this.chord([523.25,659.25,783.99,1046.5],.55,.11,.09)}fail(){this.chord([330,277,220],.5,.1,.12)}thunder(){if(!this.ready||this.muted||!this.noiseBuf)return;const e=this.ctx,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(260,t),s.frequency.exponentialRampToValueAtTime(55,t+1.5);const r=e.createGain();r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.32,t+.05),r.gain.exponentialRampToValueAtTime(.001,t+1.7),n.connect(s),s.connect(r),r.connect(this.master),n.start(t),n.stop(t+1.8)}}const Ui=(i,e,t)=>new xe(i,e,t),ro=i=>new xe(i),Yx=[{id:"golden",label:"Golden Hour",icon:"☀",blurb:"Clear skies · warm evening light",accent:"#ffd24a",hold:42,transition:9,sky:{zenith:[.025,.105,.36],horizon:[1.12,.58,.31],ground:[.2,.16,.13],sunDisc:[38,26,13],cloudCover:0,cloudDark:[.46,.46,.62],cloudLit:[1.34,.94,.7],cloudOpacity:.86},sun:{color:16765088,intensity:3.7},hemi:{sky:10470655,ground:7231035,intensity:.9},rim:.55,fog:{color:13081469,density:46e-5},exposure:1.02,env:.75,flare:{color:[2,1.3,.7],opacity:.9},rain:0,wet:0,grip:1,wind:1},{id:"breezy",label:"Breezy Sunshine",icon:"⛅",blurb:"Sun and drifting clouds over the valley",accent:"#ffb347",hold:36,transition:9,sky:{zenith:[.03,.13,.4],horizon:[.82,.64,.5],ground:[.18,.16,.14],sunDisc:[30,23,15],cloudCover:.26,cloudDark:[.5,.52,.66],cloudLit:[1.25,1,.82],cloudOpacity:.9},sun:{color:16773596,intensity:3.4},hemi:{sky:11128063,ground:7363394,intensity:.98},rim:.5,fog:{color:12891810,density:55e-5},exposure:1.04,env:.8,flare:{color:[1.9,1.35,.85],opacity:.72},rain:0,wet:0,grip:1,wind:1.7},{id:"overcast",label:"Overcast",icon:"☁",blurb:"Clouds rolling over the vineyards",accent:"#b9c6d6",hold:32,transition:9,sky:{zenith:[.1,.13,.19],horizon:[.44,.47,.52],ground:[.15,.16,.17],sunDisc:[5,5,5.2],cloudCover:.86,cloudDark:[.28,.31,.37],cloudLit:[.62,.65,.7],cloudOpacity:.96},sun:{color:14213614,intensity:1.25},hemi:{sky:11846873,ground:6118229,intensity:1.35},rim:.35,fog:{color:9082276,density:.00105},exposure:.98,env:.55,flare:{color:[1.3,1.2,1.05],opacity:.06},rain:0,wet:.12,grip:.985,wind:2.1},{id:"rain",label:"Rain",icon:"☂",blurb:"Wet roads · reduced grip · headlights on",accent:"#6fb7ff",hold:40,transition:9,sky:{zenith:[.04,.07,.11],horizon:[.24,.29,.36],ground:[.08,.1,.12],sunDisc:[1.5,1.6,1.8],cloudCover:1,cloudDark:[.16,.2,.26],cloudLit:[.38,.45,.54],cloudOpacity:.98},sun:{color:11451600,intensity:.55},hemi:{sky:9348029,ground:3948613,intensity:1.08},rim:.25,fog:{color:5794172,density:.00175},exposure:.94,env:.42,flare:{color:[.6,.65,.75],opacity:0},rain:1,wet:1,grip:.84,wind:2.6},{id:"mist",label:"Valley Mist",icon:"≋",blurb:"Fog lifting over the lavender fields",accent:"#d9c7b0",hold:30,transition:9,sky:{zenith:[.12,.2,.34],horizon:[.82,.75,.68],ground:[.24,.23,.22],sunDisc:[12,8.5,5],cloudCover:.4,cloudDark:[.48,.48,.56],cloudLit:[1.15,.92,.78],cloudOpacity:.8},sun:{color:16769474,intensity:1.85},hemi:{sky:13818092,ground:7693909,intensity:1.18},rim:.38,fog:{color:13879226,density:.0022},exposure:.99,env:.6,flare:{color:[1.8,1.25,.85],opacity:.3},rain:0,wet:.42,grip:.92,wind:1.2}];function $x(i){const e=i.sky;return{id:i.id,label:i.label,icon:i.icon,blurb:i.blurb,accent:i.accent,hold:i.hold,transition:i.transition,zenith:Ui(...e.zenith),horizon:Ui(...e.horizon),ground:Ui(...e.ground),sunDisc:Ui(...e.sunDisc),cloudCover:e.cloudCover,cloudDark:Ui(...e.cloudDark),cloudLit:Ui(...e.cloudLit),cloudOpacity:e.cloudOpacity,sunColor:ro(i.sun.color),sunIntensity:i.sun.intensity,hemiSky:ro(i.hemi.sky),hemiGround:ro(i.hemi.ground),hemiIntensity:i.hemi.intensity,rim:i.rim,fogColor:ro(i.fog.color),fogDensity:i.fog.density,exposure:i.exposure,env:i.env,flareColor:Ui(...i.flare.color),flareOpacity:i.flare.opacity,rain:i.rain,wet:i.wet,grip:i.grip,wind:i.wind}}class Zx{constructor(e,t,n,s={}){this.world=e,this.scene=t,this.renderer=n,this.states=Yx.map($x),this.byId=new Map(this.states.map(r=>[r.id,r])),this.from=this.states[0],this.to=this.states[0],this.index=0,this.phase="hold",this.k=1,this.timer=this.to.hold,this.transitionDur=this.to.transition,this.auto=!0,this.flash=0,this.lightningT=6+Math.random()*5,this.rain=0,this.wet=0,this.grip=1,this.headlights=0,this.wind=1,this.onChange=s.onChange||null,this.onLightning=s.onLightning||null,this._rainAlive=!1,this._buildRain(),this._apply(1)}get label(){return this.to.label}_buildRain(){const e=this.world.isSoftware?320:900;this._rainCount=e,this._rainData=new Float32Array(e*4);const t=new Float32Array(e*6);for(let o=0;o<e;o++){const a=o*4;this._rainData[a]=(Math.random()-.5)*72,this._rainData[a+1]=-12+Math.random()*38,this._rainData[a+2]=(Math.random()-.5)*72,this._rainData[a+3]=17+Math.random()*13}const n=new Ft,s=new Ut(t,3);s.setUsage(Gf),n.setAttribute("position",s);const r=new Vl({color:12835314,transparent:!0,opacity:0,depthWrite:!1,fog:!1});this._rainMat=r,this._rainMesh=new gu(n,r),this._rainMesh.frustumCulled=!1,this._rainMesh.visible=!1,this._rainMesh.renderOrder=5,this.scene.add(this._rainMesh)}_seedRain(e,t,n){const s=this._rainData;for(let r=0;r<this._rainCount;r++){const o=r*4;s[o]=e+(Math.random()-.5)*76,s[o+1]=t-14+Math.random()*40,s[o+2]=n+(Math.random()-.5)*76,s[o+3]=17+Math.random()*13}this._rainCx=e,this._rainCy=t,this._rainCz=n}_updateRain(e,t){if(!t)return;const n=this.rain;if(n<=.004){this._rainMesh.visible&&(this._rainMesh.visible=!1),this._rainAlive=!1;return}this._rainMesh.visible=!0;const s=t.position.x,r=t.position.y,o=t.position.z;(!this._rainAlive||Math.abs(s-this._rainCx)>48||Math.abs(r-this._rainCy)>30||Math.abs(o-this._rainCz)>48)&&(this._seedRain(s,r,o),this._rainAlive=!0);const a=this._rainData,l=this._rainMesh.geometry.attributes.position,c=l.array,h=3*this.wind,u=1*this.wind;for(let d=0;d<this._rainCount;d++){const f=d*4;let g=a[f],v=a[f+1],m=a[f+2];const p=a[f+3];v-=p*e,g+=h*e,m+=u*e;const M=g-s,y=m-o;M<-38?g+=76:M>38&&(g-=76),y<-38?m+=76:y>38&&(m-=76),v<r-16&&(v+=40),a[f]=g,a[f+1]=v,a[f+2]=m;const x=d*6,E=.065;c[x]=g,c[x+1]=v,c[x+2]=m,c[x+3]=g-h*E,c[x+4]=v+p*E,c[x+5]=m-u*E}l.needsUpdate=!0,this._rainMat.opacity=Pe(n,0,1)*.52}_beginTransition(e,t){const n=this.states[e];n&&(this.from=this.to,this.to=n,this.index=e,this.k=0,this.phase="transition",this.transitionDur=Math.max(.01,t),this.timer=this.transitionDur,n.id==="rain"&&(this.lightningT=2.5+Math.random()*3),this.onChange&&this.onChange(n))}force(e,t=1.5){const n=this.states.findIndex(s=>s.id===e);n<0||(t<=0?(this.index=n,this.from=this.to=this.states[n],this.k=1,this.phase="hold",this.timer=this.to.hold,this.transitionDur=this.to.transition,this._apply(1),this.onChange&&this.onChange(this.to)):this._beginTransition(n,t))}next(){const e=(this.index+1)%this.states.length;this._beginTransition(e,this.states[e].transition)}setAuto(e){this.auto=!!e}getHud(){const e=this.phase==="transition";return{id:this.to.id,label:this.to.label,icon:this.to.icon,accent:this.to.accent,blurb:this.to.blurb,phase:this.phase,timer:e?Math.max(0,(1-this.k)*this.transitionDur):this.timer,auto:this.auto,rain:this.rain,wet:this.wet,grip:this.grip,headlights:this.headlights}}update(e,t){if(e>0){if(this.phase==="hold"){if(this.auto&&(this.timer-=e,this.timer<=0)){const s=(this.index+1)%this.states.length;this._beginTransition(s,this.states[s].transition)}}else this.k=Math.min(1,this.k+e/Math.max(.001,this.transitionDur)),this.timer=Math.max(0,(1-this.k)*this.transitionDur),this.k>=.999&&(this.from=this.to,this.k=1,this.phase="hold",this.timer=this.to.hold,this.index=this.states.indexOf(this.to));this.flash=Math.max(0,this.flash-e*4.2),this.to.id==="rain"&&this.k>.55&&(this.lightningT-=e,this.lightningT<=0&&(this.lightningT=5+Math.random()*6,this.flash=1,this.onLightning&&this.onLightning()))}const n=this.phase==="hold"?1:Rt(0,1,this.k);this._apply(n),this._updateRain(e,t)}_apply(e){const t=this.from,n=this.to,s=(h,u)=>h+(u-h)*e,r=this.world,o=r.skyUniforms;o.zenith.value.lerpColors(t.zenith,n.zenith,e),o.horizon.value.lerpColors(t.horizon,n.horizon,e),o.groundCol.value.lerpColors(t.ground,n.ground,e),o.sunColor.value.copy(t.sunDisc).lerp(n.sunDisc,e),o.cloudCover.value=s(t.cloudCover,n.cloudCover),o.cloudDark.value.lerpColors(t.cloudDark,n.cloudDark,e),o.cloudLit.value.lerpColors(t.cloudLit,n.cloudLit,e),o.cloudOpacity.value=s(t.cloudOpacity,n.cloudOpacity);const a=this.flash;o.flash&&(o.flash.value=a),r.sun.color.lerpColors(t.sunColor,n.sunColor,e),r.hemi.color.lerpColors(t.hemiSky,n.hemiSky,e),r.hemi.groundColor.lerpColors(t.hemiGround,n.hemiGround,e),r.sun.intensity=s(t.sunIntensity,n.sunIntensity)+a*3,r.hemi.intensity=s(t.hemiIntensity,n.hemiIntensity)+a*2.2,r.rim.intensity=s(t.rim,n.rim)+a*.8,r.scene.fog.color.lerpColors(t.fogColor,n.fogColor,e),r.scene.fog.density=s(t.fogDensity,n.fogDensity),r.scene.environmentIntensity=s(t.env,n.env),r.flare.material.opacity=Pe(s(t.flareOpacity,n.flareOpacity),0,1),r.flare.material.color.lerpColors(t.flareColor,n.flareColor,e),r.windSpeed=s(t.wind,n.wind),this.wind=r.windSpeed,this.renderer.toneMappingExposure=s(t.exposure,n.exposure),this.rain=s(t.rain,n.rain),this.wet=s(t.wet,n.wet),this.grip=s(t.grip,n.grip);const l=s(t.sunIntensity,n.sunIntensity),c=s(t.fogDensity,n.fogDensity);this.headlights=Pe((1-l/3.7)*1.05+this.rain*.95+(c-46e-5)*260,0,1),r.setWetness(this.wet)}}function En(i,e,t=0){const n=i.length;let s=e;i.closed?s=(e%n+n)%n:s=Pe(e,0,n);const r=i.cum;let o=0,a=i.count-1;for(;o<a;){const y=o+a+1>>1;r[y]<=s?o=y:a=y-1}const l=o,c=i.closed?(l+1)%i.count:Math.min(i.count-1,l+1);let h=i.closed&&c===0?i.length-r[l]:r[c]-r[l];!i.closed&&l===i.count-1&&(h=1);const u=h>.001?Pe((s-r[l])/h,0,1.4):0,d=i.points[l];i.points[c];let f=ut(i.tx[l],i.tx[c],Math.min(u,1)),g=ut(i.tz[l],i.tz[c],Math.min(u,1));const v=Math.hypot(f,g)||1;f/=v,g/=v;const m=g,p=-f,M=Math.max(0,s-r[l]);return{x:d.x+f*M+m*t,z:d.z+g*M+p*t,heading:Math.atan2(f,g),tx:f,tz:g,lx:m,lz:p}}function Kx(i,e,t,n){return((i-e)%t+t)%t}function tr(i,e,t,n){const s=i.count,r=[];if(n==="loop")for(let u=0;u<s;u++)r.push((e+u)%s);else{let u=e;r.push(u);let d=0;for(;u!==t&&d++<s+2&&(u=i.closed?(u+1)%s:Math.min(s-1,u+1),r.push(u),!(!i.closed&&u===s-1)););}const o=r.map(u=>({x:i.points[u].x,z:i.points[u].z,idx:u})),a=[0];for(let u=1;u<o.length;u++)a.push(a[u-1]+Math.hypot(o[u].x-o[u-1].x,o[u].z-o[u-1].z));let l=a[a.length-1];const c=n==="loop";c&&(l+=Math.hypot(o[0].x-o[o.length-1].x,o[0].z-o[o.length-1].z));const h=o.length;for(let u=0;u<h;u++){const d=c?(u-1+h)%h:Math.max(0,u-1),f=c?(u+1)%h:Math.min(h-1,u+1);let g=o[f].x-o[d].x,v=o[f].z-o[d].z;const m=Math.hypot(g,v)||1;o[u].tx=g/m,o[u].tz=v/m,o[u].lx=v/m,o[u].lz=-g/m,o[u].heading=Math.atan2(o[u].tx,o[u].tz)}return{pts:o,s:a,pathLen:l,closed:c,mode:n}}function lr(i,e,t=0){const{pts:n,s,pathLen:r,closed:o}=i;let a=e;o?a=(a%r+r)%r:a=Pe(a,0,r-1e-4);const l=n.length;let c=0,h=l-1;for(;c<h;){const P=c+h+1>>1;s[P]<=a?c=P:h=P-1}const u=c,d=o?(u+1)%l:Math.min(l-1,u+1);let f=o&&d===0?r-s[u]:s[d]-s[u];f<1e-4&&(f=1e-4);const g=Pe((a-s[u])/f,0,1.2),v=n[u],m=n[d],p=ut(v.x,m.x,Math.min(g,1)),M=ut(v.z,m.z,Math.min(g,1));let y=ut(v.tx,m.tx,Math.min(g,1)),x=ut(v.tz,m.tz,Math.min(g,1));const E=Math.hypot(y,x)||1;y/=E,x/=E;const A=x,R=-y;return{x:p+A*t,z:M+R*t,heading:Math.atan2(y,x),tx:y,tz:x,lx:A,lz:R}}function Jx(i,{vMax:e=40,aLat:t=8.2,aBrake:n=11}){const{pts:s,s:r,pathLen:o,closed:a}=i,l=s.length,c=new Float32Array(l);for(let d=0;d<l;d++){const f=a?(d-1+l)%l:Math.max(0,d-1),g=a?(d+1)%l:Math.min(l-1,d+1),v=Math.hypot(s[g].x-s[f].x,s[g].z-s[f].z),m=Math.abs(Wn(s[f].heading,s[g].heading)),p=v>.1?m/v:0;c[d]=Math.min(e,Math.sqrt(t/Math.max(p,5e-4)))}const h=new Float32Array(l);for(let d=0;d<l;d++){const f=a?(d-1+l)%l:Math.max(0,d-1),g=a?(d+1)%l:Math.min(l-1,d+1);h[d]=Math.min(c[d],(c[f]+c[d]*2+c[g])/4+.15)}c.set(h);const u=a?3:1;for(let d=0;d<u;d++){for(let f=l-2;f>=0;f--){const g=Math.max(.5,r[f+1]-r[f]);c[f]=Math.min(c[f],Math.sqrt(c[f+1]*c[f+1]+2*n*g))}if(a){const f=Math.max(.5,o-r[l-1]);c[l-1]=Math.min(c[l-1],Math.sqrt(c[0]*c[0]+2*n*f))}}return c}function jx(i){const e={};for(const t of gn){const n=i.routes[t.route],s=i.nearestOnRoute(t.route,t.startAnchor[0],t.startAnchor[1]);let r=null;t.endAnchor&&(r=i.nearestOnRoute(t.route,t.endAnchor[0],t.endAnchor[1]));let o,a=null;t.type==="circuit"?(o=tr(n,s.idx,null,"loop"),a=s.cum):t.type==="drift"?(o=tr(n,s.idx,r.idx,n.closed?"slice":"open"),a=r.cum):t.route==="hill"?(o=tr(n,s.idx,r.idx,"open"),a=r.cum):(o=tr(n,s.idx,r.idx,n.closed?"slice":"open"),a=r.cum);const l=n.closed;let c;t.type==="circuit"?c=n.length:l?c=Kx(a,s.cum,n.length):c=a-s.cum;const h=t.type==="circuit"?t.laps||2:1,u=c*h,d=t.type==="circuit"?o:tr(n,s.idx,r.idx,n.closed?"slice":"open"),f=t.type==="circuit"?38.5:41,g=t.rivals>0?Jx(d,{vMax:f,aLat:8.4,aBrake:11.5}):null;e[t.id]={event:t,route:n,startInfo:s,endInfo:r,path:o,aiPath:d,speedProfile:g,startCum:s.cum,endCum:a,sliceLen:c,laps:h,totalLen:u,routeClosed:l,driftLen:o.pathLen,pathLen:o.pathLen}}return e}function Qx(i,e){const{aiPath:t,speedProfile:n}=i;if(!n)return 35;const s=t.pts.length;let r=e;t.closed?r=(r%t.pathLen+t.pathLen)%t.pathLen:r=Pe(r,0,t.pathLen-.001);let o=0,a=s-1;for(;o<a;){const c=o+a+1>>1;t.s[c]<=r?o=c:a=c-1}const l=t.closed?(o+1)%s:Math.min(s-1,o+1);return Math.min(n[o],n[l])}const Eh=[{name:"Manon Dubois",route:"grand",start:.16,color:14236475,stripe:16117988,accent:1316380,pace:.9,lane:-1.7},{name:"Jules Bernard",route:"grand",start:.54,color:15118908,stripe:1710618,accent:1710618,pace:.84,lane:-1.6},{name:"Inès Petit",route:"circuit",start:.12,color:3116907,stripe:16117988,accent:1118481,pace:.88,lane:-1.5},{name:"Hugo Leroy",route:"grand",start:.82,color:8017609,stripe:16117988,accent:1118481,pace:.94,lane:-1.8}];class e_{constructor(e,t){this.scene=e,this.world=t,this.items=[],this.visible=!1;for(let n=0;n<Eh.length;n++){const s=Eh[n],r=t.routes[s.route];if(!r)continue;const o=new Uo(e,{color:s.color,stripe:s.stripe,accent:s.accent,plate:`DH ${310+n*41} · FR`,simple:!0,isPlayer:!1});o.root.visible=!1,o.root.traverse(l=>{l.isMesh&&(l.castShadow=!1)});const a={name:s.name,route:r,vehicle:o,color:s.color,lane:s.lane,pace:s.pace,cum:r.length*s.start,lateral:s.lane,avoid:0,speed:13,wobble:n*1.9+.7,x:0,z:0,heading:0,steer:0,braking:!1,roll:0,spin:0};this.items.push(a),this._place(a,0,!0)}}setVisible(e){if(this.visible!==e){this.visible=e;for(const t of this.items)t.vehicle.root.visible=e}}update(e,t,n,s=0,r=null){if(this.visible)for(const o of this.items){const a=o.route,l=a.length,c=En(a,o.cum,o.lateral),h=En(a,o.cum+10,o.lateral),u=En(a,o.cum+30,o.lateral),d=Wn(h.heading,u.heading),f=Wn(c.heading,h.heading),g=Math.abs(d)/20;let v=Pe(Math.sqrt(6/Math.max(g,.0012)),10,30)*o.pace,m=0,p=!1;if(n){const x=n.x-c.x,E=n.z-c.z;if(Math.hypot(x,E)<14){const R=Math.sin(c.heading),P=Math.cos(c.heading),_=x*R+E*P,S=x*Math.cos(c.heading)-E*Math.sin(c.heading);_>-2&&_<15&&Math.abs(S)<4.4&&(m=S>=0?-2.5:2.5,_>0&&_<10&&Math.abs(S)<2.6&&(v=Math.min(v,Math.max(3.5,Math.abs(n.speed||0)*.55)),p=!0))}}if(r&&r.visible){const x=Math.sin(c.heading),E=Math.cos(c.heading);for(const A of r.items){const R=A.x-c.x,P=A.z-c.z;if(Math.abs(R)>26||Math.abs(P)>26)continue;const _=R*x+P*E;if(_<.5||_>24)continue;const S=R*Math.cos(c.heading)-P*Math.sin(c.heading);if(Math.abs(S)>3.4)continue;Math.abs(Wn(c.heading,A.heading))>Math.PI/2?_<14&&(v=Math.min(v,Math.max(4,A.speed*.7)),p=!0):(v=Math.min(v,Math.max(3,A.speed*.9)),_<12&&(p=!0))}}o.braking=p,o.avoid=_t(o.avoid,m,2.2,e);const M=o.lane+o.avoid+Math.sin(t*.45+o.wobble)*.22;o.lateral=_t(o.lateral,M,1.5,e);const y=v>o.speed?4.2:8.5;if(o.speed+=Pe(v-o.speed,-y*e,y*e),o.cum+=o.speed*e,a.closed?o.cum=(o.cum%l+l)%l:o.cum=Pe(o.cum,0,l),o.steerTarget=Pe(f*1.6,-.5,.5),o.rollTarget=Pe(f*1.6,-.055,.055),this._place(o,e,!1,s),n){const x=o.x-n.x,E=o.z-n.z;o.vehicle.root.visible=this.visible&&x*x+E*E<550*550}}}_place(e,t,n,s=0){const r=En(e.route,e.cum,e.lateral),o=e.vehicle;e.x=r.x,e.z=r.z,e.heading=r.heading,o.root.position.set(r.x,nt(r.x,r.z)+.03,r.z),o.root.rotation.y=r.heading,n||(e.roll=_t(e.roll,e.rollTarget||0,4.5,t),e.steer=_t(e.steer,e.steerTarget||0,6,t),e.spin+=e.speed/.35*t,e.spin>Math.PI*200&&(e.spin-=Math.PI*200));const a=o.model.body;a.rotation.z=e.roll;for(const c of o.model.wheels)c.front&&(c.pivot.rotation.y=e.steer),c.spin.rotation.x=e.spin;const l=o.model.mats;l.headMat.emissiveIntensity=5.2+s*3.8,l.drlMat.emissiveIntensity=6.5+s*2,l.tailMat.emissiveIntensity=e.braking?9+s*2:3.2+s*1.5,o.root.visible=this.visible}}const wh=1.75,Th=[{route:"grand",start:.08,dir:1,color:14672872,stripe:2435634,accent:2435634,pace:.9,plate:"DH 204 · FR"},{route:"grand",start:.36,dir:-1,color:9345963,stripe:1975341,accent:1975341,pace:.84,plate:"DH 417 · FR"},{route:"grand",start:.62,dir:1,color:9057344,stripe:15525850,accent:2759710,pace:.94,plate:"DH 532 · FR"},{route:"grand",start:.87,dir:-1,color:4612692,stripe:15131350,accent:1844255,pace:.8,plate:"DH 688 · FR"},{route:"circuit",start:.06,dir:1,color:13944226,stripe:3814184,accent:3814184,pace:.86,plate:"DH 731 · FR"},{route:"circuit",start:.56,dir:-1,color:6121592,stripe:14278115,accent:2106411,pace:.9,plate:"DH 846 · FR"}];class t_{constructor(e,t){this.scene=e,this.world=t,this.items=[],this.visible=!1;for(let n=0;n<Th.length;n++){const s=Th[n],r=t.routes[s.route];if(!r)continue;const o=new Uo(e,{color:s.color,stripe:s.stripe,accent:s.accent,plate:s.plate,simple:!0,isPlayer:!1});o.root.visible=!1,o.root.traverse(h=>{h.isMesh&&(h.castShadow=!1)});const a=s.dir||1,l=a>0?-wh:wh,c={route:r,dir:a,vehicle:o,color:s.color,lane:l,pace:s.pace,cum:r.length*s.start,lateral:l,avoid:0,speed:10,wobble:n*1.7+.4,x:0,z:0,vx:0,vz:0,heading:0,steer:0,steerTarget:0,roll:0,rollTarget:0,braking:!1,spin:0,contactCooldown:0};this.items.push(c),this._place(c,0,!0)}}setVisible(e){if(this.visible!==e){this.visible=e;for(const t of this.items)t.vehicle.root.visible=e}}update(e,t,n,s=0,r=null){if(!this.visible)return;const o=[];if(n&&o.push({x:n.x,z:n.z,speed:Math.abs(n.speed||0),vx:n.vx||0,vz:n.vz||0}),r)for(const a of r.items)o.push({x:a.x,z:a.z,speed:a.speed,vx:a.speed*Math.sin(a.heading),vz:a.speed*Math.cos(a.heading)});for(const a of this.items)o.push({x:a.x,z:a.z,speed:a.speed,vx:a.vx,vz:a.vz,self:a});for(const a of this.items){a.contactCooldown=Math.max(0,(a.contactCooldown||0)-e);const l=a.route,c=l.length,h=a.dir,u=h<0?Math.PI:0,d=En(l,a.cum,a.lateral),f=En(l,a.cum+h*8,a.lateral),g=En(l,a.cum+h*26,a.lateral),v=d.heading+u,m=f.heading+u,p=g.heading+u,M=Wn(p,m),y=Wn(m,v),x=Math.abs(M)/18;let E=Pe(Math.sqrt(5.8/Math.max(x,.0012)),6.5,17.5)*a.pace,A=0,R=!1;const P=Math.sin(v),_=Math.cos(v),S=Math.cos(v),T=-Math.sin(v);for(const z of o){if(z.self===a)continue;const B=z.x-d.x,W=z.z-d.z;if(Math.abs(B)>22||Math.abs(W)>22)continue;const Y=B*P+W*_;if(Y<.6||Y>20)continue;const D=B*S+W*T;if(!(Math.abs(D)>4.4))if(Math.abs(D)<2.9){const ee=(D>=0?-1:1)*h;A+=ee*1.7,Y<6.5?(E=Math.min(E,Math.max(1.8,(z.speed||0)*.55)),R=!0):Y<13?(E=Math.min(E,Math.max(3.2,(z.speed||0)*.88)),R=!0):Y<18&&(E*=.84)}else Y<10&&(A+=(D>=0?-1:1)*h*.55)}A=Pe(A,-1.7,1.7),a.braking=R,a.avoid=_t(a.avoid,A,2.6,e);const I=a.lane+a.avoid+Math.sin(t*.42+a.wobble)*.16;a.lateral=Pe(_t(a.lateral,I,1.8,e),-l.width/2+1.05,l.width/2-1.05);const N=E>a.speed?2.2:6.2;if(a.speed+=Pe(E-a.speed,-N*e,N*e),a.cum+=h*a.speed*e,l.closed?a.cum=(a.cum%c+c)%c:a.cum=Pe(a.cum,0,c),a.steerTarget=Pe(y*1.5,-.42,.42),a.rollTarget=Pe(y*1.4,-.05,.05),this._place(a,e,!1,s),n){const z=a.x-n.x,B=a.z-n.z;a.vehicle.root.visible=this.visible&&z*z+B*B<550*550}}}collidePlayer(e){if(!this.visible)return!1;let t=!1;for(const n of this.items){const s=e.x-n.x,r=e.z-n.z;if(Math.abs(s)>6||Math.abs(r)>6)continue;const o=n.heading,a=Math.sin(o),l=Math.cos(o),c=Math.cos(o),h=-Math.sin(o),u=s*a+r*l,d=s*c+r*h,f=4.55,g=1.95,v=f-Math.abs(u),m=g-Math.abs(d);if(v<=0||m<=0)continue;let p,M,y;if(m<v){const R=d>=0?1:-1;p=c*R,M=h*R,y=m}else{const R=u>=0?1:-1;p=a*R,M=l*R,y=v}e.x+=p*(y+.02),e.z+=M*(y+.02);const x=e.vx-n.vx,E=e.vz-n.vz,A=x*p+E*M;if(A<0&&n.contactCooldown<=0){const R=-1.22*A;e.vx+=p*R,e.vz+=M*R,e.vx*=.86,e.vz*=.86,n.speed*=.72,n.contactCooldown=.35,t=!0}}return t}_place(e,t,n,s=0){const r=En(e.route,e.cum,e.lateral),o=r.heading+(e.dir<0?Math.PI:0),a=e.vehicle;e.x=r.x,e.z=r.z,e.heading=o,e.vx=e.speed*Math.sin(o),e.vz=e.speed*Math.cos(o),a.root.position.set(r.x,nt(r.x,r.z)+.03,r.z),a.root.rotation.y=o,n||(e.roll=_t(e.roll,e.rollTarget||0,4.5,t),e.steer=_t(e.steer,e.steerTarget||0,6,t),e.spin+=e.speed/.35*t,e.spin>Math.PI*200&&(e.spin-=Math.PI*200));const l=a.model.body;l.rotation.z=e.roll;for(const h of a.model.wheels)h.front&&(h.pivot.rotation.y=e.steer),h.spin.rotation.x=e.spin;const c=a.model.mats;c.headMat.emissiveIntensity=4.6+s*3.4,c.drlMat.emissiveIntensity=5.8+s*1.8,c.tailMat.emissiveIntensity=e.braking?7.6+s*1.8:2.6+s*1.2,c.reverseMat.emissiveIntensity=.15,a.root.visible=this.visible}}const Ce=i=>document.getElementById(i),Ah=i=>typeof window.matchMedia=="function"?window.matchMedia(i).matches:!1,Bu=Ah("(pointer: coarse)")||(navigator.maxTouchPoints||0)>0&&Ah("(hover: none)"),ku=Bu;Bu&&document.documentElement.classList.add("touch-ui");const ot=(i,e)=>i&&i.classList.toggle("hidden",!e),hi=i=>Math.round(i).toLocaleString("en-US"),jl={circuit:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4a8 8 0 1 0 8 8h-3a5 5 0 1 1-5-5V4Z" fill="currentColor"/></svg>',sprint:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 12h12l-4-4 1.6-1.6L20 12l-6.4 5.6L12 16l4-4H4Z" fill="currentColor"/></svg>',hill:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 19 10 6l4 7 2-3 5 9H3Z" fill="currentColor"/></svg>',drift:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 17c0-6 4-9 9-9 2 0 3 .4 4 1.2V6l3 3.6-3 3.6V10c-1-.7-2.3-1-4-1-3.6 0-6 2.3-6 8H5Z" fill="currentColor"/></svg>',speed:'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4a8 8 0 0 0-8 8h2.2a5.8 5.8 0 0 1 11.6 0H20a8 8 0 0 0-8-8Zm.7 5.3-3.8 5.1a1.2 1.2 0 1 0 1.9 1.4l4.4-4.6-2.5-1.9Z" fill="currentColor"/></svg>'},n_={asphalt:"ASPHALT",gravel:"GRAVEL",grass:"GRASS",lavender:"LAVENDER",vineyard:"VINEYARD",field:"CROP FIELD",water:"WATER"},Rh=[{name:"Élodie Martin",color:14236475,stripe:16117988,accent:1842210},{name:"Luc Moreau",color:15118908,stripe:1842210,accent:1842210},{name:"Camille Laurent",color:3116907,stripe:16117988,accent:1118481},{name:"Théo Girard",color:8017609,stripe:16117988,accent:1118481}],O={loader:Ce("loader"),fatal:Ce("fatal"),hud:Ce("hud"),menu:Ce("menu"),speed:Ce("speed-val"),gear:Ce("gear-val"),rpm:Ce("rpm-val"),rpmArc:Ce("rpm-arc"),rpmTicks:Ce("rpm-ticks"),surface:Ce("surface-val"),region:Ce("region-name"),credits:Ce("credits-val"),freePanel:Ce("free-panel"),racePanel:Ce("race-panel"),eventHud:Ce("event-hud"),raceTag:Ce("race-tag"),raceName:Ce("race-name"),raceLap:Ce("race-lap"),raceTime:Ce("race-time"),nextEvent:Ce("next-event"),neDist:Ce("ne-dist"),neIcon:Ce("ne-icon"),neName:Ce("ne-name"),neTag:Ce("ne-tag"),neArrow:Ce("ne-arrow"),skillMult:Ce("skill-mult"),skillScore:Ce("skill-score"),skillSub:Ce("skill-sub"),skillChain:Ce("skill-chain"),leaderboard:Ce("leaderboard"),targets:Ce("targets"),minimap:Ce("minimap"),prompt:Ce("prompt"),promptEvent:Ce("prompt-event"),promptKey:Ce("prompt-key"),countdown:Ce("countdown"),toasts:Ce("toasts"),audioBtn:Ce("audio-btn"),mapBtn:Ce("map-btn"),startBtn:Ce("start-btn"),menuMapBtn:Ce("menu-map-btn"),weatherChip:Ce("weather-chip"),weatherIcon:Ce("weather-icon"),weatherName:Ce("weather-name"),weatherNext:Ce("weather-next"),mapOverlay:Ce("map-overlay"),mapClose:Ce("map-close"),eventList:Ce("event-list"),mapCanvas:Ce("map-canvas"),eventDetail:Ce("event-detail"),mapWrap:document.querySelector(".map-canvas-wrap"),pauseOverlay:Ce("pause-overlay"),resumeBtn:Ce("resume-btn"),restartBtn:Ce("restart-btn"),pauseMapBtn:Ce("pause-map-btn"),quitBtn:Ce("quit-event-btn"),resultsOverlay:Ce("results-overlay"),resultsKicker:Ce("results-kicker"),resultsTitle:Ce("results-title"),resultsMedal:Ce("results-medal"),resultsHeadline:Ce("results-headline"),resultStats:Ce("result-stats"),resultReward:Ce("result-reward"),resultContinue:Ce("result-continue"),resultRetry:Ce("result-retry"),resultMap:Ce("result-map"),touchLeft:Ce("touch-left"),touchRight:Ce("touch-right"),touchHandbrake:Ce("touch-handbrake"),touchBrake:Ce("touch-brake"),touchThrottle:Ce("touch-throttle")},lt=new qx,un={keys:new Set,touch:{left:!1,right:!1,throttle:!1,brake:!1,handbrake:!1}},ae={mode:"loading",paused:!1,credits:12500,ready:!1,time:0,eventData:null,nearestEvent:null,regionName:""},xt={active:!1,chain:0,base:0,grace:0,bankedAt:-10,lastBanked:0,mult:1};let H=null,wt=null,Ze=null,Qt=null,Yt=null,ii=null,pn=null;const We={mode:0,yaw:0,pos:new U,look:new U,shake:0,orbit:.9,fov:58,snap:!0},Sl=[{name:"Chase",dist:7.4,height:2.75,ahead:2.4,fov:58,side:0},{name:"Close",dist:5.3,height:2.05,ahead:1.8,fov:64,side:0},{name:"Hood",dist:0,height:0,ahead:0,fov:72,side:0}];function bl(i,e=!1){const t=O.countdown;t.textContent=i,t.classList.remove("hidden","go","pop"),e&&t.classList.add("go"),t.offsetWidth,t.classList.add("pop")}function Ns(){O.countdown.classList.add("hidden"),O.countdown.classList.remove("pop")}function ui(i,e="",t="#ffd24a",n=2600){const s=document.createElement("div");for(s.className="toast",s.style.setProperty("--accent",t),s.innerHTML=`<i></i><div><b>${i}</b>${e?`<span>${e}</span>`:""}</div>`,O.toasts.appendChild(s);O.toasts.children.length>4;)O.toasts.firstChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),380)},n)}function si(){lt.ready||lt.init(),lt.resume()}const oo=()=>new Promise(i=>requestAnimationFrame(()=>i()));async function i_(){try{const i=document.querySelector("#loader .loader-bar i");i&&(i.style.width="22%"),await oo(),await oo();const e=Ce("game-canvas"),t=new Xv({canvas:e,antialias:!0,powerPreference:"high-performance",stencil:!1}),n=t.getContext(),s=n.getExtension("WEBGL_debug_renderer_info"),r=(s?n.getParameter(s.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER))||"",a=/SwiftShader|llvmpipe|Software/i.test(r)?1:Math.min(window.devicePixelRatio||1,1.5);t.setPixelRatio(a),t.setSize(window.innerWidth,window.innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=Bh,t.toneMapping=Ll,t.toneMappingExposure=1.02,t.outputColorSpace=rn,Qt=new du;const l=new Sn(52,window.innerWidth/window.innerHeight,.1,6e3);i&&(i.style.width="45%"),await oo(),wt=new Vx(Qt,t),ae.eventData=jx(wt),Yt=new Zx(wt,Qt,t,{onChange:u=>{(ae.mode==="free"||ae.mode==="event"||ae.mode==="results")&&(ui(`Weather · ${u.label}`,u.blurb,u.accent,3e3),lt.ready&&!lt.muted&&lt.beep(740,.18,.06,"sine"))},onLightning:()=>{lt.thunder()}}),i&&(i.style.width="78%"),await oo();const c=nx.player;Ze=new Uo(Qt,{color:c.color,stripe:c.stripe,accent:c.accent,plate:"DH 512 · FR",isPlayer:!0}),Ze.yOffset=.13,ii=new e_(Qt,wt),pn=new t_(Qt,wt);const h=Hu();Fs(h.x,h.z,h.heading,0,!0),Es=!!wt.isSoftware,s_(t,Qt,l),Es&&fn.setPixelRatio(1),r_(),S_(),R_(),N_(t,l),i&&(i.style.width="100%"),We.orbit=.9,Wu(0,!0),ae.mode="menu",ae.ready=!0,ot(O.menu,!0),ot(O.hud,!1),O.loader.classList.add("done"),setTimeout(()=>{O.loader.style.display="none"},700),k_(t,Qt,l),window.__DH={game:ae,world:wt,player:Ze,cam:We,renderer:t,scene:Qt,camera:l,startGame:Ao,startEvent:Sr,openMap:zi,closeMap:Si,togglePause:Qu,goTo:(u,d,f=0)=>Fs(u,d,f,0,!0),tick:(u=1/60,d=1)=>{for(let f=0;f<d;f++)ef(u);qu(0),Yu()},setWeather:(u,d=0)=>Yt.force(u,d),weather:Yt,ambientRacers:ii,traffic:pn,toast:ui,continueDriving:To,exitToFestival:Xu,get race(){return H},get input(){return un},get skill(){return xt},get software(){return Es},get composer(){return fn},get audio(){return lt}}}catch(i){console.error(i),O.fatal.textContent="Unable to start Driving Horizons: "+(i&&i.message?i.message:i),O.fatal.classList.remove("hidden"),O.loader.classList.add("done"),setTimeout(()=>{O.loader.style.display="none"},300)}}let fn=null,Ch=null;function s_(i,e,t){fn=new Jv(i),fn.setPixelRatio(i.getPixelRatio()),fn.setSize(window.innerWidth,window.innerHeight),fn.addPass(new jv(e,t)),Ch=new Us(new ce(window.innerWidth,window.innerHeight),.34,.55,.92),fn.addPass(Ch),fn.addPass(new ex)}let Ql=[];function r_(){const i=wt.textures.smoke;for(let e=0;e<42;e++){const t=new Co({map:i,color:15920092,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),n=new Hl(t);n.visible=!1,n.frustumCulled=!1,Qt.add(n),Ql.push({sp:n,mat:t,life:0,max:1,vel:new U,active:!1,grow:1})}}function o_(i,e,t,n,s,r,o){const a=Ql.find(l=>!l.active);a&&(a.active=!0,a.life=0,a.max=.75+Math.random()*.5,a.sp.position.set(i+(Math.random()-.5)*.4,e,t+(Math.random()-.5)*.4),a.vel.set(n*.35+(Math.random()-.5)*1.4,.7+Math.random()*.9,s*.35+(Math.random()-.5)*1.4),a.mat.color.setHex(r),a.mat.opacity=.34*o,a.sp.scale.setScalar(.7+Math.random()*.4),a.grow=2.4+Math.random()*1.6,a.sp.visible=!0)}function vs(i){for(const e of Ql){if(!e.active)continue;e.life+=i;const t=e.life/e.max;if(t>=1){e.active=!1,e.sp.visible=!1;continue}e.sp.position.addScaledVector(e.vel,i),e.vel.multiplyScalar(1-1.2*i),e.sp.scale.setScalar(.7+t*e.grow),e.mat.opacity=Math.max(0,.34*(1-t)*(1-t*.4))}}function Fs(i,e,t,n=0,s=!0){if(Ze.physics.reset(i,e,t),n>0){const r=Ze.physics;r.vx=Math.sin(t)*n,r.vz=Math.cos(t)*n,r.speed=n,r.vLong=n}Ze.wheelSpin=0,Ze.sync(0,!0),s&&(We.yaw=t,We.snap=!0)}function Hu(){const i=wt.nearestOnRoute("grand",-120,185);return En(wt.routes.grand,i.cum,-2.4)}function Gu(i,e,t=null){let n=null;for(const s of Do){if(t&&s.id!==t)continue;const r=wt.nearestOnRoute(s.id,i,e);(!n||r.dist<n.dist)&&(n={...r,routeId:s.id})}return n}function a_(){const i=H&&ae.mode==="event"?H.ev.route:null,e=Gu(Ze.physics.x,Ze.physics.z,i);if(!e)return;const t=En(wt.routes[e.routeId],e.cum,0),n=ae.mode==="free"?0:Math.min(18,Math.abs(Ze.physics.vLong)*.25);Fs(t.x,t.z,t.heading,n,!0),ui("Back on the road",e.routeId==="hill"?"Route du Mont":e.routeId==="drive"?"Allée du Château":e.routeId==="circuit"?"Route des Lavandes":"Route de la Vallée","#4ad9ff",1600)}function Vu(i,e){const t=Ze.physics,n=wt.surfaceAtCar(t.x,t.z);Yt&&(n.grip=(n.grip??1)*Yt.grip);const s=ix(t.x,t.z,1.5),r={gx:s.x/s.y,gz:s.z/s.y};t.step(i,e,n,r);const o=t.x-Ge.hub.x,a=t.z-Ge.hub.z,l=Math.hypot(o,a);if(l>Ge.driveRadius){const h=o/l,u=a/l;t.x=Ge.hub.x+h*Ge.driveRadius,t.z=Ge.hub.z+u*Ge.driveRadius;const d=t.vx*h+t.vz*u;d>0&&(t.vx-=h*d,t.vz-=u*d)}const c=Math.hypot(t.x-Ge.lake.x,t.z-Ge.lake.z);if(c<Ge.lake.radius-4){const h=Pe((Ge.lake.radius-4-c)/6,0,1);t.vx=ut(t.vx,0,h*.06),t.vz=ut(t.vz,0,h*.06)}return pn&&pn.collidePlayer(t),n}function l_(){const i=un.keys,e=un.touch,t=i.has("KeyW")||i.has("ArrowUp")||e.throttle?1:0,n=i.has("KeyS")||i.has("ArrowDown")||e.brake?1:0,s=i.has("KeyA")||i.has("ArrowLeft")||e.left?1:0,r=i.has("KeyD")||i.has("ArrowRight")||e.right?1:0,o=i.has("Space")||e.handbrake?1:0;return{throttle:t,brake:n,steer:r-s,handbrake:o}}const Mi={throttle:0,brake:0,steer:0,handbrake:0};function Ph(i){const e=l_();Mi.throttle=e.throttle,Mi.brake=e.brake,Mi.steer=_t(Mi.steer,e.steer,e.steer===0?12:9,i),Mi.handbrake=e.handbrake;const t=Math.max(1,Math.ceil(i/(1/120))),n=i/t;let s=null;for(let r=0;r<t;r++)s=Vu(n,Mi);return Ze.sync(i),s||Ze.physics.surface}const c_=new U;new U;function Wu(i,e=!1){const t=Ze.physics;We.orbit+=i*.1;const n=.82+Math.sin(We.orbit*.7)*.22,s=7.9,r=nt(t.x,t.z)+.7,o=t.x+Math.cos(n)*s,a=t.z+Math.sin(n)*s;let l=r+1.08+Math.sin(We.orbit*.5)*.12;l=Math.max(l,nt(o,a)+.9),We.pos.set(o,l,a);const c=t.x-o,h=t.z-a,u=Math.hypot(c,h)||1,d=-h/u,f=c/u;We.look.set(t.x-d*2.1,r+.12,t.z-f*2.1),El(i,46,e)}function nr(i,e){const t=Ze.physics,n=Sl[We.mode],s=nt(t.x,t.z)+.14,r=t.speed,o=Pe(r/64,0,1);if(n.dist===0){const m=Math.sin(t.yaw),p=Math.cos(t.yaw);We.pos.set(t.x+m*.55,s+1.26-Math.abs(t.longAccel)*.001,t.z+p*.55),We.look.set(t.x+m*24,s+1,t.z+p*24),El(i,n.fov+o*9,!0);return}let a=t.yaw;if(r>3.5){const m=Math.atan2(t.vx,t.vz);a=t.yaw+Wn(t.yaw,m)*.42}e||(a=t.yaw),We.yaw+=Wn(We.yaw,a)*(1-Math.exp(-i*(e?4.6:2.6)));const l=Math.sin(We.yaw),c=Math.cos(We.yaw),h=n.dist+o*1.35,u=n.height+o*.25;let d=t.x-l*h,f=t.z-c*h,g=s+u;const v=nt(d,f);if(g<v+.95&&(g=v+.95),We.snap)We.pos.set(d,g,f),We.look.set(t.x+Math.sin(t.yaw)*n.ahead,s+1,t.z+Math.cos(t.yaw)*n.ahead),We.snap=!1;else{const m=1-Math.exp(-i*7.5);We.pos.x=ut(We.pos.x,d,m),We.pos.y=ut(We.pos.y,g,1-Math.exp(-i*5.5)),We.pos.z=ut(We.pos.z,f,m);const p=1-Math.exp(-i*9);We.look.x=ut(We.look.x,t.x+Math.sin(t.yaw)*n.ahead,p),We.look.y=ut(We.look.y,s+1,p),We.look.z=ut(We.look.z,t.z+Math.cos(t.yaw)*n.ahead,p)}El(i,n.fov+o*9.5,!1)}function El(i,e,t=!1){const n=nn;if(!n)return;We.fov=t?e:_t(We.fov,e,4.5,i),Math.abs(n.fov-We.fov)>.01&&(n.fov=We.fov,n.updateProjectionMatrix());const s=Ze.physics;let r=0,o=0;if(!t&&ae.mode!=="menu"){const l=.006+(Ze.physics.surface&&!Ze.physics.surface.onRoad?Pe(s.speed/40,0,1):0)*.035+Pe(s.speed/64,0,1)*.008;r=Math.sin(ae.time*47.3)*l,o=Math.cos(ae.time*39.1)*l*.8}n.position.set(We.pos.x+r,We.pos.y+o,We.pos.z),n.lookAt(We.look)}let nn=null;function h_(i,e){const t=[],n=e.aiPath.closed;for(let s=0;s<i.rivals;s++){const r=Rh[s%Rh.length],o=new Uo(Qt,{color:r.color,stripe:r.stripe,accent:r.accent,plate:`DH ${200+s*37} · FR`,simple:!0,isPlayer:!1});let a=0,l;n?(l=s%2===0?1.8:-1.8,a=-(7+s*7)):(l=[.4,2.4,4,-.8][s]??.4,a=0);const c={name:r.name,color:r.color,vehicle:o,dist:a,lateral:l,baseLateral:l,speed:0,finished:!1,finishTime:0,phase:s*1.7+.6,skill:.97+s*.012,steer:0,braking:!1};t.push(c),wl(c,e,0,!0)}return t}function wl(i,e,t,n=!1){const s=e.aiPath.closed?Math.sin(ae.time*.7+i.phase)*.55:0,r=i.lateral+s,o=lr(e.aiPath,Math.max(0,i.dist),r);if(n&&i.dist<0){const f=lr(e.aiPath,i.dist,r);o.x=f.x,o.z=f.z,o.heading=f.heading}const a=lr(e.aiPath,Math.max(0,i.dist+5),r),l=Wn(o.heading,a.heading),c=i.vehicle;c.root.position.set(o.x,nt(o.x,o.z)+.03,o.z),c.root.rotation.y=o.heading;const h=c.model.body;h.rotation.z=_t(h.rotation.z,Pe(l*.9,-.055,.055),5,t||1),i.steer=_t(i.steer||0,Pe(l*2.4,-.55,.55),8,t||1),c.wheelSpin+=i.speed/.35*(t||0);for(const f of c.model.wheels)f.spin.rotation.x=c.wheelSpin,f.front&&(f.pivot.rotation.y=i.steer);const u=Yt?Yt.headlights:0,d=c.model.mats;d.tailMat.emissiveIntensity=i.braking?9+u*2:3.2+u*1.4,d.headMat.emissiveIntensity=5.2+u*3.8,d.drlMat.emissiveIntensity=6.5+u*2}function Lh(i){if(!H||!H.rivals)return;const e=H.ed,t=e.totalLen;for(const n of H.rivals){if(n.finished){n.speed=_t(n.speed,0,1.5,i),n.dist+=n.speed*i*.25,n.braking=!0,wl(n,e,i);continue}const s=H.playerDist-n.dist;let r=Pe(1+s*.0021,.9,1.055)*n.skill;Yt&&(r*=.92+.08*Yt.grip),H.phase==="finished"&&(r=.96);const o=Qx(e,Math.max(0,n.dist))*r;n.braking=o<n.speed-.25;const a=o>n.speed?6:12.5;n.speed+=Pe(o-n.speed,-a*i,a*i),n.dist+=n.speed*i;const l=Ze.physics,c=lr(e.aiPath,Math.max(0,n.dist),n.lateral),h=c.x-l.x,u=c.z-l.z;if(h*h+u*u<36&&Math.abs(n.lateral)<3.6){const f=-u*Math.cos(c.heading)+h*Math.sin(c.heading)>=0?1:-1;n.lateral=Pe(n.lateral-f*i*1.8,-3.8,3.8)}else n.lateral=_t(n.lateral,n.baseLateral,1.2,i);n.dist>=t&&(n.finished=!0,n.finishTime=H.raceTime,n.dist=t),wl(n,e,i)}}function ec(){if(!(!H||!H.rivals)){for(const i of H.rivals)Qt.remove(i.vehicle.root),i.vehicle.root.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material){const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t)n.dispose()}});H.rivals=null}}function u_(i){if(i.targets){const e=t=>i.type==="speed"?`${t} km/h`:i.type==="hillclimb"?yr(t):`${Eo(t)} pts`;return["gold","silver","bronze"].map(t=>`<div class="target-row ${t}" data-tier="${t}"><i></i><span class="tr-name">${t.toUpperCase()}</span><span class="tr-need">${e(i.targets[t])}</span><span class="tr-cur">—</span></div>`).join("")}return`
    <div class="target-row gold" data-tier="gold"><i></i><span class="tr-name">WIN</span><span class="tr-need">1st place</span><span class="tr-cur">—</span></div>
    <div class="target-row silver" data-tier="silver"><i></i><span class="tr-name">PODIUM</span><span class="tr-need">Top 3</span><span class="tr-cur">—</span></div>
    <div class="target-row bronze" data-tier="bronze"><i></i><span class="tr-name">FINISH</span><span class="tr-need">${i.type==="circuit"?i.laps+" laps":"Sprint"}</span><span class="tr-cur">—</span></div>`}function f_(i,e){i.type;const t=i.rivals>0?-2.2:0;return En(e.route,e.startCum,t)}function Sr(i){const e=gn.find(r=>r.id===i);if(!e)return;const t=ae.eventData[e.id];H&&ec(),v_(!0),si(),lt.click(),ae.mode="event",ae.paused=!1,ot(O.menu,!1),ot(O.hud,!0),ot(O.resultsOverlay,!1),ot(O.pauseOverlay,!1),ot(O.freePanel,!1),ot(O.racePanel,!0),ot(O.eventHud,!0),O.prompt.classList.add("hidden"),Si(!1,!0),H={ev:e,ed:t,phase:"countdown",countdownT:3,countdownLast:null,goT:0,raceTime:0,playerDist:0,lastCum:t.startCum,lapsDone:0,bestLap:null,lapStart:0,topSpeed:0,rivals:null,playerRank:null,playerFinishTime:null,finishDelay:0,resultsShown:!1,driftScore:0,driftStreak:0,driftCombo:1,driftGrace:0};const n=f_(e,t),s=e.type==="speed"||e.type==="drift";Fs(n.x,n.z,n.heading,s?23:0,!0),e.rivals>0&&(H.rivals=h_(e,t)),O.raceTag.textContent=e.tag,O.raceTag.style.setProperty("--accent",e.accent),O.raceName.textContent=e.name,O.eventHud.style.setProperty("--accent",e.accent),O.racePanel.style.setProperty("--accent",e.accent),O.eventHud.classList.remove("hidden"),O.eventHud.style.display="",O.leaderboard.innerHTML="",O.leaderboard.classList.toggle("hidden",!(e.rivals>0)),O.targets.innerHTML=u_(e),O.targets.dataset.event=e.id,H.uiAcc=0,H.countdownLast=3,lt.countdown(!1),xt.active=!1,xt.chain=0,xt.base=0,We.mode=0,We.yaw=n.heading,We.snap=!0,bl("3"),ui(e.name,`${e.tag} · ${e.carClass}`,e.accent,2400)}function d_(i){if(H.countdownT-=i,H.countdownT<=0){H.phase="racing",H.raceTime=0,H.goT=.95,H.lastCum=wt.nearestOnRoute(H.ev.route,Ze.physics.x,Ze.physics.z).cum,bl("GO!",!0),lt.countdown(!0),We.snap=!1;return}const e=Math.max(1,Math.ceil(H.countdownT));e!==H.countdownLast&&(H.countdownLast=e,bl(String(e)),lt.countdown(!1))}function p_(){const i=Ze.physics,e=H.ed,t=wt.nearestOnRoute(H.ev.route,i.x,i.z),n=e.route.length;let s=t.cum-H.lastCum;if(e.route.closed&&(s>n/2?s-=n:s<-n/2&&(s+=n)),H.lastCum=t.cum,Math.abs(s)<60&&(H.playerDist+=s),e.route.closed?H.playerDist=Pe(H.playerDist,0,e.totalLen):H.playerDist=Pe(H.playerDist,0,e.totalLen+80),H.ev.type==="circuit"){const r=Math.floor(H.playerDist/n+1e-6);if(r>H.lapsDone){const o=H.raceTime-H.lapStart;H.lapStart=H.raceTime,H.lapsDone=r,H.bestLap=H.bestLap==null?o:Math.min(H.bestLap,o),r<H.ev.laps&&(ui(`LAP ${r+1} / ${H.ev.laps}`,`Lap time ${bs(o)}`,H.ev.accent,2200),lt.beep(880,.12,.1,"triangle"))}}}function Dh(){H.phase="finished",H.playerFinishTime=H.raceTime,H.finishDelay=1.15,H.ev.rivals>0&&(H.playerRank=1+H.rivals.filter(i=>i.finished).length),Ns(),(H.ev.type==="drift"||H.ev.type==="speed"||H.ev.type==="hillclimb")&&lt.success(),un.keys.clear()}function m_(i,e){const t=i.targets;return t?i.type==="hillclimb"?e<=t.gold?{tier:"gold"}:e<=t.silver?{tier:"silver"}:e<=t.bronze?{tier:"bronze"}:{tier:null}:e>=t.gold?{tier:"gold"}:e>=t.silver?{tier:"silver"}:e>=t.bronze?{tier:"bronze"}:{tier:null}:{tier:null}}function Tl(){return H?H.ev.type==="drift"?H.driftScore:H.ev.type==="speed"?H.raceTime>.25?H.ed.sliceLen/H.raceTime*3.6:0:H.ev.type==="hillclimb"?H.raceTime:0:0}function g_(){if(!H||H.resultsShown)return;H.resultsShown=!0,nc(Mr());const i=H.ev;ae.mode="results",ae.paused=!1,Ns();let e=null,t=null,n="",s="",r="",o=0,a=[];if(i.rivals>0){t=Pe(H.playerRank||4,1,i.rivals+1),e=t===1?"gold":t===2?"silver":t===3?"bronze":null;const l=t===1?1:t===2?.7:t===3?.5:.3;o=Math.round(i.reward*l),n=t===1?"Victory in the valley.":t===2?"So close — second across the line.":t===3?"On the podium in Provence.":"Points finish — the podium slipped away.",s=String(t),r="PLACE",a.push(["FINISH TIME",bs(H.playerFinishTime??H.raceTime)]),i.type==="circuit"&&H.bestLap!=null&&a.push(["BEST LAP",bs(H.bestLap)]),a.push(["TOP SPEED",`${Math.round(H.topSpeed)} km/h`]),a.push(["GRID",`${t} of ${i.rivals+1}`])}else{const l=Tl();e=m_(i,l).tier;const c=e==="gold"?1:e==="silver"?.7:e==="bronze"?.5:.25;if(o=Math.round(i.reward*c),s=e==="gold"?"I":e==="silver"?"II":e==="bronze"?"III":"—",r=e?e.toUpperCase():"FINISH",i.type==="hillclimb")n=e==="gold"?"The mountain bowed to you.":e==="silver"?"A strong climb up Ventoux.":e==="bronze"?"Bronze on the slopes.":"The mountain wins this time.",a.push(["CLIMB TIME",bs(H.raceTime)]),a.push(["TOP SPEED",`${Math.round(H.topSpeed)} km/h`]),a.push(["GOLD TARGET",yr(i.targets.gold)]);else if(i.type==="speed"){const h=Tl();n=e==="gold"?"Flat out and flawless.":e==="silver"?"Quick, but there is more pace.":e==="bronze"?"Bronze through the speed zone.":"Not quick enough this run.",a.push(["AVERAGE SPEED",`${h.toFixed(1)} km/h`]),a.push(["TOP SPEED",`${Math.round(H.topSpeed)} km/h`]),a.push(["GOLD TARGET",`${i.targets.gold} km/h`])}else i.type==="drift"&&(n=e==="gold"?"Sideways and spectacular.":e==="silver"?"A stylish slide through the lavender.":e==="bronze"?"Bronze in the drift zone.":"More angle, more points next time.",a.push(["DRIFT SCORE",Eo(H.driftScore)]),a.push(["TOP SPEED",`${Math.round(H.topSpeed)} km/h`]),a.push(["GOLD TARGET",`${Eo(i.targets.gold)} pts`]))}ae.credits+=o,tc(),O.resultsKicker.innerHTML=`<span class="tricolor"></span> ${e?e.toUpperCase()+" FINISH":"EVENT COMPLETE"} · ${i.tag}`,O.resultsTitle.textContent=i.name,O.resultsHeadline.textContent=n,O.resultsMedal.className="medal "+(e||"none"),O.resultsMedal.innerHTML=`<span class="medal-ring"></span><b>${s}</b><small>${r}</small>`,O.resultStats.innerHTML=a.map(([l,c])=>`<div class="rstat"><small>${l}</small><b>${c}</b></div>`).join(""),O.resultReward.innerHTML=o>0?`+ ${hi(o)} <small>CR</small>`:"No reward this run",O.resultRetry.textContent="Retry Event",ot(O.resultsOverlay,!0),ot(O.eventHud,!1),ot(O.racePanel,!1),lt.success(),ui(e?`${e.toUpperCase()} · ${i.name}`:`${i.name} complete`,`+ ${hi(o)} CR`,i.accent,3200)}function v_(i=!1){ot(O.resultsOverlay,!1)}function To(){if(!H)return;if(ec(),H=null,ae.mode="free",ae.paused=!1,ot(O.resultsOverlay,!1),ot(O.racePanel,!1),ot(O.eventHud,!1),ot(O.freePanel,!0),ot(O.hud,!0),Ns(),!Ze.physics.surface||!Ze.physics.surface.onRoad){const e=Gu(Ze.physics.x,Ze.physics.z,"grand");if(e&&e.dist>25){const t=En(wt.routes[e.routeId],e.cum,0);Fs(t.x,t.z,t.heading,0,!0)}}const i=Ze.physics;i.vx*=.35,i.vz*=.35,lt.click()}function x_(){if(!H)return;const i=H.ev.id;ot(O.resultsOverlay,!1),Sr(i)}function Xu(){ae.paused=!1,ot(O.pauseOverlay,!1),H&&(ec(),H=null),Ns(),ae.mode="free",ot(O.resultsOverlay,!1),ot(O.eventHud,!1),ot(O.racePanel,!1),ot(O.freePanel,!0),ot(O.hud,!0);const i=Hu();Fs(i.x,i.z,i.heading,0,!0),xt.active=!1,lt.click()}function Ao(){ae.mode==="menu"&&(si(),lt.click(),ae.mode="free",ot(O.menu,!1),ot(O.hud,!0),ot(O.freePanel,!0),We.mode=0,We.yaw=Ze.physics.yaw,We.snap=!0,xt.active=!1,ui("Bienvenue en Vallée de Lumière",ku?"Free roam · drive to a glowing event marker and tap Enter, or open the map to pick a race":"Free roam · rival racers and local traffic are cruising the valley · drive to a glowing event marker and press E","#ffd24a",4600))}function Ih(){ae.mode!=="free"||ae.paused||$e.open||ae.nearestEvent&&ae.nearestEvent.dist<19&&(si(),Sr(ae.nearestEvent.ev.id))}function __(i,e){const t=Ze.physics;if(t.drifting&&t.speed>7){xt.active=!0,xt.chain+=i,xt.grace=1.5;const s=Math.min(5,1+Math.floor(xt.chain/3.5)*.5);xt.mult=s;const r=e&&e.type==="asphalt"?1:.55;xt.base+=i*170*(.55+t.driftIntensity*1.25)*r}else if(xt.active&&(xt.grace-=i,xt.grace<=0)){const s=Math.round(xt.base*xt.mult);if(s>20){const r=Math.max(5,Math.round(s*.07));ae.credits+=r,xt.lastBanked=r,xt.bankedAt=ae.time,tc(),ui(`Skill chain +${hi(s)}`,`+ ${hi(r)} CR banked`,"#ffd24a",2400),lt.beep(1040,.12,.1,"triangle"),lt.beep(1320,.16,.08,"triangle")}xt.active=!1,xt.chain=0,xt.base=0,xt.mult=1}}function M_(){return xt.base*xt.mult}function y_(){const i=Ze.physics;xt.active?(O.skillMult.textContent=`x${xt.mult.toFixed(1)}`,O.skillScore.textContent=hi(M_()),O.skillSub.textContent="DRIFTING · HOLD THE ANGLE",O.skillChain.classList.add("active")):ae.time-xt.bankedAt<2.4?(O.skillMult.textContent="x1.0",O.skillScore.textContent="0",O.skillSub.textContent=`CHAIN BANKED · +${hi(xt.lastBanked)} CR`,O.skillChain.classList.remove("active")):(O.skillMult.textContent="x1.0",O.skillScore.textContent="0",O.skillSub.textContent="DRIFT TO BUILD A CHAIN",O.skillChain.classList.remove("active"));const e=ae.nearestEvent;if(e){const t=e.ev,n=e.dist;O.neDist.textContent=n>950?`${(n/1e3).toFixed(2)} km`:`${Math.round(n)} m`,O.neName.textContent=t.name,O.neTag.textContent=`${t.tag} · ${t.type==="circuit"?t.laps+" LAPS":t.type==="drift"?t.duration+" SEC":"SPRINT"}`,O.neIcon.innerHTML=jl[t.icon]||"",O.neIcon.style.color=t.accent,O.neIcon.style.background=t.accent+"22",O.neIcon.style.borderColor=t.accent+"66",O.nextEvent.style.setProperty("--accent",t.accent);const s=Math.atan2(e.x-i.x,e.z-i.z),r=Wn(i.yaw,s);O.neArrow.style.transform=`rotate(${r}rad)`,O.neArrow.style.color=t.accent}}const Hi={},Al=(()=>{try{return O.rpmArc.getTotalLength()}catch{return 314.16}})();function S_(){const i="http://www.w3.org/2000/svg";for(let s=0;s<=8;s++){const r=Math.PI-s/8*Math.PI,o=Math.cos(r),a=Math.sin(r),l=s%2===0,c=97,h=100-(l?11:7),u=document.createElementNS(i,"line");if(u.setAttribute("x1",130+o*c),u.setAttribute("y1",134-a*c),u.setAttribute("x2",130+o*h),u.setAttribute("y2",134-a*h),u.setAttribute("stroke",s>=7?"#ff5c4a":"rgba(255,255,255,0.42)"),u.setAttribute("stroke-width",l?1.8:1.1),O.rpmTicks.appendChild(u),l){const d=document.createElementNS(i,"text");d.setAttribute("x",130+o*79),d.setAttribute("y",134-a*79+3),d.setAttribute("text-anchor","middle"),d.setAttribute("font-size","9"),d.setAttribute("font-weight","700"),d.setAttribute("fill",s>=7?"#ff8b7a":"rgba(255,255,255,0.5)"),d.textContent=String(s),O.rpmTicks.appendChild(d)}}O.rpmArc.style.strokeDasharray=`${Al}`,O.rpmArc.style.strokeDashoffset=`${Al}`}function Cn(i,e,t){Hi[e]!==t&&(Hi[e]=t,i.textContent=t)}let Ea=0;function b_(i=0){if(!Yt||!O.weatherChip)return;Ea+=i;const e=Yt.getHud(),t=e.id+e.phase;if(Hi.weatherKey!==t&&(Hi.weatherKey=t,O.weatherName.textContent=e.label,O.weatherIcon.textContent=e.icon,O.weatherChip.dataset.state=e.id,O.weatherChip.classList.toggle("changing",e.phase==="transition"),O.weatherChip.title=e.blurb),Ea>=.2||!Hi.weatherNextText){Ea=0;const n=Math.max(0,Math.ceil(e.timer)),s=e.phase==="transition"?"CHANGING…":e.auto?`AUTO · 0:${String(n).padStart(2,"0")}`:"MANUAL";Hi.weatherNextText!==s&&(Hi.weatherNextText=s,O.weatherNext.textContent=s)}}function tc(){O.credits.textContent=hi(ae.credits)}function qu(i){b_(i),O.hud.dataset.mode!==ae.mode&&(O.hud.dataset.mode=ae.mode);const e=Ze.physics,t=Math.max(0,Math.round(Math.abs(e.vLong)*3.6));Cn(O.speed,"speed",String(t)),Cn(O.gear,"gear",e.reverse?"R":String(e.gear)),Cn(O.rpm,"rpm",String(Math.round(e.rpm)));const n=Pe((e.rpm-800)/7100,0,1);O.rpmArc.style.strokeDashoffset=`${Al*(1-n)}`;const s=wt.surfaceAtCar(e.x,e.z);Cn(O.surface,"surface",n_[s.type]||s.type.toUpperCase());const r=Fu(e.x,e.z);if(r!==ae.regionName&&(ae.regionName=r,O.region.textContent=r),ae.mode==="free"){let o=null;for(const l of gn){const c=wt.eventStartInfo[l.id],h=Math.hypot(c.x-e.x,c.z-e.z);(!o||h<o.dist)&&(o={ev:l,dist:h,x:c.x,z:c.z})}ae.nearestEvent=o,o&&o.dist<19&&e.speed<9?(ot(O.prompt,!0),Cn(O.promptEvent,"promptEvent",o.ev.name),O.prompt.style.setProperty("--accent",o.ev.accent)):ot(O.prompt,!1),y_()}else if(ae.mode==="event"&&H){const o=H.ev,a=Math.min(o.laps||1,H.lapsDone+1);o.type==="circuit"?Cn(O.raceLap,"raceLap",`LAP ${a}/${o.laps}`):o.type==="drift"?Cn(O.raceLap,"raceLap",`DRIFT · ${Math.max(0,Math.ceil(o.duration-H.raceTime))}s`):o.type==="hillclimb"?Cn(O.raceLap,"raceLap","TIME ATTACK"):o.type==="speed"?Cn(O.raceLap,"raceLap","SPEED ZONE"):Cn(O.raceLap,"raceLap","SPRINT"),Cn(O.raceTime,"raceTime",bs(H.phase==="countdown"?0:H.raceTime)),H.uiAcc+=i,H.uiAcc>.12&&(H.uiAcc=0,E_())}}function E_(){if(!H)return;const i=H.ev;if(Ze.physics,O.targets.dataset.event===i.id)if(i.targets){const e=Tl();O.targets.querySelectorAll(".target-row").forEach(n=>{const s=n.dataset.tier,r=i.targets[s];let o,a;i.type==="hillclimb"?(o=e>0&&e<=r,a=e>0?yr(e):"—"):i.type==="speed"?(o=e>=r,a=e>0?`${e.toFixed(0)}`:"—"):(o=e>=r,a=hi(e)),n.classList.toggle("reached",o);const l=n.querySelector(".tr-cur");l.textContent!==a&&(l.textContent=a)})}else{const e=O.targets.querySelectorAll(".target-row"),t=H.phase==="finished"?H.playerRank||4:w_(),n=t?`P${t}`:"—";e.forEach(s=>{const r=s.dataset.tier,o=r==="gold"?t===1:r==="silver"?t<=3:!0;s.classList.toggle("reached",o&&(H.phase==="finished"||r==="bronze"));const a=s.querySelector(".tr-cur");a.textContent!==n&&(a.textContent=n)})}if(H.rivals){const e=[{name:"YOU",isPlayer:!0,color:4905471,dist:H.playerDist,finished:H.phase==="finished",finishTime:H.playerFinishTime}];for(const s of H.rivals)e.push({name:s.name,isPlayer:!1,color:s.color,dist:s.dist,finished:s.finished,finishTime:s.finishTime});const t=s=>s.finished?H.ed.totalLen+1e5-s.finishTime:s.dist;e.sort((s,r)=>t(r)-t(s));const n=t(e[0]);O.leaderboard.innerHTML=e.map((s,r)=>{let o;s.finished?o=bs(s.finishTime):r===0?o="LEADER":o=`+${Math.max(1,Math.round(n-t(s)))}m`;const a="#"+s.color.toString(16).padStart(6,"0");return`<div class="lb-row${s.isPlayer?" me":""}"><span class="lb-pos">${r+1}</span><i class="lb-dot" style="background:${a}"></i><span class="lb-name">${s.name}</span><span class="lb-gap">${o}</span></div>`}).join("")}}function w_(){if(!H||!H.rivals)return H&&H.playerRank?H.playerRank:1;let i=0;for(const e of H.rivals)(e.finished||e.dist>H.playerDist)&&i++;return 1+i}const T_=O.minimap.getContext("2d"),cr={size:300,radius:142,scale:.42};O.minimap.width=cr.size;O.minimap.height=cr.size;let wa=0;function Yu(){const i=T_,e=cr.size,t=e/2,n=e/2,s=cr.radius,r=cr.scale,o=Ze.physics;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,e,e),i.save(),i.beginPath(),i.arc(t,n,s,0,Ot),i.clip(),i.fillStyle="rgba(11, 21, 40, 0.96)",i.fillRect(0,0,e,e),i.beginPath(),i.arc(t,n,s*.82,0,Ot),i.fillStyle="rgba(26, 42, 70, 0.45)",i.fill(),i.translate(t,n),i.scale(r,r),i.translate(-o.x,-o.z);const a=s/r+20;for(const c of Vn)Math.abs(c.x-o.x)>a+c.w||Math.abs(c.z-o.z)>a+c.d||(i.save(),i.translate(c.x,c.z),i.rotate(-c.rot),i.fillStyle=c.type==="lavender"?"rgba(150,110,235,0.24)":c.type==="vineyard"?"rgba(130,170,80,0.22)":"rgba(240,200,70,0.22)",i.fillRect(-c.w/2,-c.d/2,c.w,c.d),i.restore());i.beginPath(),i.arc(Ge.lake.x,Ge.lake.z,Ge.lake.radius,0,Ot),i.fillStyle="rgba(70,150,200,0.35)",i.fill();const l=Do;i.lineJoin="round",i.lineCap="round";for(const c of l){const h=wt.routes[c.id];Math.hypot((c.closed,0),0),i.beginPath();const u=h.count;for(let d=0;d<=u;d+=3){const f=d%u,g=h.points[f];d===0?i.moveTo(g.x,g.z):i.lineTo(g.x,g.z)}c.closed&&i.closePath(),i.strokeStyle="rgba(6,10,18,0.95)",i.lineWidth=(c.width+3)/r*.95,i.stroke(),i.strokeStyle=c.surface==="gravel"?"#b49d78":"#e2d3b3",i.lineWidth=c.width/r*.62,i.stroke()}if(H){const c=H.ev,h=H.ed;i.beginPath();const u=h.aiPath.pts;for(let d=0;d<u.length;d+=2)d===0?i.moveTo(u[d].x,u[d].z):i.lineTo(u[d].x,u[d].z);h.aiPath.closed&&i.closePath(),i.strokeStyle=c.accent,i.lineWidth=5/r,i.globalAlpha=.85,i.stroke(),i.globalAlpha=1}for(const c of gn){const h=wt.eventStartInfo[c.id],u=h.x-o.x,d=h.z-o.z,f=Math.hypot(u,d);if(f>a){const m=a*.86/f,p=o.x+u*m,M=o.z+d*m;i.beginPath(),i.arc(p,M,9/r,0,Ot),i.fillStyle=c.accent+"88",i.fill();continue}if(H&&H.ev.id===c.id)continue;const g=13/r;i.beginPath(),i.arc(h.x,h.z,g,0,Ot),i.fillStyle=c.accent,i.fill(),i.strokeStyle="rgba(8,12,22,0.9)",i.lineWidth=2.5/r,i.stroke(),i.fillStyle="#0a1020",i.font=`800 ${13/r}px Manrope, sans-serif`,i.textAlign="center",i.textBaseline="middle";const v=c.type==="hillclimb"?"▲":c.type==="speed"?"»":c.type==="drift"?"◇":c.type==="circuit"?"○":"➤";i.fillText(v,h.x,h.z+1/r)}if(H&&H.rivals)for(const c of H.rivals){const h=lr(H.ed.aiPath,Math.max(0,c.dist),c.lateral);Math.hypot(h.x-o.x,h.z-o.z)>a||(i.beginPath(),i.arc(h.x,h.z,11/r,0,Ot),i.fillStyle="#"+c.color.toString(16).padStart(6,"0"),i.fill(),i.strokeStyle="rgba(255,255,255,0.7)",i.lineWidth=2/r,i.stroke())}if(ii&&ii.visible)for(const c of ii.items)Math.hypot(c.x-o.x,c.z-o.z)>a||(i.beginPath(),i.arc(c.x,c.z,8/r,0,Ot),i.fillStyle="#"+c.color.toString(16).padStart(6,"0"),i.fill(),i.strokeStyle="rgba(255,255,255,0.65)",i.lineWidth=1.6/r,i.stroke());if(pn&&pn.visible)for(const c of pn.items)Math.hypot(c.x-o.x,c.z-o.z)>a||(i.beginPath(),i.arc(c.x,c.z,6/r,0,Ot),i.fillStyle="#"+c.color.toString(16).padStart(6,"0"),i.fill(),i.strokeStyle="rgba(255,255,255,0.8)",i.lineWidth=1.4/r,i.stroke());i.restore(),i.save(),i.translate(t,n),i.rotate(Math.PI-o.yaw),i.beginPath(),i.moveTo(0,-14),i.lineTo(9,10),i.lineTo(0,5),i.lineTo(-9,10),i.closePath(),i.fillStyle="#4ad9ff",i.fill(),i.strokeStyle="#ffffff",i.lineWidth=2,i.stroke(),i.restore(),i.beginPath(),i.arc(t,n,s-3,0,Ot),i.strokeStyle="rgba(255,255,255,0.12)",i.lineWidth=2,i.stroke()}const $e={open:!1,selected:gn[0].id,pins:[],transform:null,dpr:1,w:0,h:0,pausedGame:!1,returnToResults:!1},A_=O.mapCanvas.getContext("2d");function R_(){O.eventList.innerHTML=gn.map(i=>{const e=i.type==="circuit"?`${i.laps} laps · ${i.carClass}`:i.type==="drift"?`${i.duration}s · ${i.carClass}`:i.type==="hillclimb"?`${i.carClass} · ${i.targets?"Gold "+yr(i.targets.gold):""}`:i.type==="speed"?`${i.carClass} · Gold ${i.targets.gold} km/h`:`${i.carClass} · Sprint`;return`<button class="ev-card" data-id="${i.id}" style="--accent:${i.accent}">
      <span class="ev-ico">${jl[i.icon]||""}</span>
      <span class="ev-body"><span class="ev-tag">${i.tag}</span><b>${i.name}</b><small>${e}</small></span>
      <span class="ev-arrow"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </button>`}).join("")}function $u(){for(const i of O.eventList.children)i.classList.toggle("selected",i.dataset.id===$e.selected)}function C_(i){if(!i.targets)return"";const e=t=>i.type==="speed"?`${t} km/h`:i.type==="hillclimb"?yr(t):`${Eo(t)} pts`;return["gold","silver","bronze"].map(t=>`<div class="ed-target ${t}"><i></i><span>${t.toUpperCase()}</span><b>${e(i.targets[t])}</b></div>`).join("")}function Zu(){const i=gn.find(s=>s.id===$e.selected)||gn[0],e=ae.eventData[i.id],t=((i.type==="circuit"?e.sliceLen*i.laps:e.sliceLen)/1e3).toFixed(1);O.eventDetail.style.setProperty("--accent",i.accent),O.eventDetail.innerHTML=`
    <div class="ed-top">
      <span class="ed-icon">${jl[i.icon]||""}</span>
      <div><div class="ed-tag">${i.tag}</div><h3>${i.name}</h3></div>
    </div>
    <p class="ed-desc">${i.desc}</p>
    <div class="ed-meta">
      <div><small>CLASS</small><b>${i.carClass}</b></div>
      <div><small>ROUTE</small><b>${t} km</b></div>
      <div><small>REWARD</small><b>${hi(i.reward)} CR</b></div>
    </div>
    ${i.targets?`<div class="ed-targets-head">MEDAL TARGETS</div><div class="ed-targets">${C_(i)}</div>`:`<div class="ed-targets-head">GRID</div><div class="ed-grid-note">${i.rivals} rivals · ${i.type==="circuit"?i.laps+" laps":"point to point"} · finish on the podium for the full reward</div>`}
    <div class="ed-route-name"><i></i>${e.route.name}</div>
    <button class="btn-primary ed-enter" id="ed-enter"><span>Enter Event</span><svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12h12m-5-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  `;const n=document.getElementById("ed-enter");n&&n.addEventListener("click",()=>{si(),lt.click(),Ku(i.id)})}function Rl(i){$e.selected=i,$u(),Zu(),No()}function zi(){$e.open||(nc(Mr()),$e.open=!0,ae.mode==="results"?($e.returnToResults=!0,ot(O.resultsOverlay,!1)):$e.returnToResults=!1,$e.pausedGame=!1,(ae.mode==="event"||ae.mode==="free")&&(ae.paused||($e.pausedGame=!0,ae.paused=!0)),ae.mode==="free"&&ae.nearestEvent&&($e.selected=ae.nearestEvent.ev.id),ot(O.mapOverlay,!0),$u(),Zu(),requestAnimationFrame(()=>{Ju(),No()}))}function Si(i=!0,e=!1){$e.open&&($e.open=!1,ot(O.mapOverlay,!1),$e.pausedGame&&($e.pausedGame=!1,(ae.mode==="event"||ae.mode==="free")&&!document.querySelector("#pause-overlay:not(.hidden)")&&(ae.paused=!1)),i&&$e.returnToResults&&ae.mode==="results"&&ot(O.resultsOverlay,!0),$e.returnToResults=!1,e||lt.click())}function Ku(i){$e.returnToResults=!1,Si(!1,!0),ot(O.resultsOverlay,!1),ae.mode==="menu"&&Ao(),(ae.mode==="results"||H&&H.phase==="finished")&&To(),ae.paused&&(ae.paused=!1,ot(O.pauseOverlay,!1)),Sr(i)}function Ju(){const e=O.mapWrap.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,2);$e.dpr=t,$e.w=Math.max(200,e.width),$e.h=Math.max(200,e.height),O.mapCanvas.width=Math.round($e.w*t),O.mapCanvas.height=Math.round($e.h*t),O.mapCanvas.style.width=$e.w+"px",O.mapCanvas.style.height=$e.h+"px"}const zn={minX:-600,maxX:700,minZ:-900,maxZ:380},Uh={"lavender-circuit":[-84,36],"village-sprint":[66,48],"vineyard-rush":[14,66],"mont-ventoux":[74,-32],"lavender-drift":[-76,-14],"vallee-speed":[84,6]};function P_(){const i=$e.w,e=$e.h,t=34,n=zn.maxX-zn.minX,s=zn.maxZ-zn.minZ,r=(i-t*2)/n,o=(e-t*2)/s,a=Math.min(r,o),l=(i-n*a)/2-zn.minX*a,c=(e-s*a)/2-zn.minZ*a;return{sc:a,ox:l,oy:c}}function No(){if(!$e.open||!$e.w)return;const i=A_,e=$e.dpr,t=$e.w,n=$e.h;i.setTransform(e,0,0,e,0,0),i.clearRect(0,0,t,n);const{sc:s,ox:r,oy:o}=P_();$e.transform={sc:s,ox:r,oy:o};const a=f=>r+f*s,l=f=>o+f*s,c=i.createLinearGradient(0,0,t,n);c.addColorStop(0,"#0a1324"),c.addColorStop(.55,"#0e1c31"),c.addColorStop(1,"#0a1426"),i.fillStyle=c,i.fillRect(0,0,t,n),i.strokeStyle="rgba(120,160,220,0.055)",i.lineWidth=1;for(let f=-600;f<=800;f+=200)i.beginPath(),i.moveTo(a(f),l(zn.minZ)),i.lineTo(a(f),l(zn.maxZ)),i.stroke();for(let f=-800;f<=600;f+=200)i.beginPath(),i.moveTo(a(zn.minX),l(f)),i.lineTo(a(zn.maxX),l(f)),i.stroke();const h=(f,g,v,m)=>{const p=i.createRadialGradient(a(f),l(g),0,a(f),l(g),v*s);p.addColorStop(0,m),p.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=p,i.beginPath(),i.arc(a(f),l(g),v*s,0,Ot),i.fill()};h(-15,28,330,"rgba(70,120,100,0.18)"),h(-350,62,260,"rgba(140,100,230,0.2)"),h(306,48,240,"rgba(120,160,60,0.16)"),h(30,-760,330,"rgba(120,130,150,0.2)"),h(-312,-352,160,"rgba(200,160,90,0.16)"),i.strokeStyle="rgba(160,180,210,0.12)",i.lineWidth=1.2;for(let f=0;f<4;f++)i.beginPath(),i.ellipse(a(30),l(-760),(110+f*70)*s,(80+f*48)*s,-.12,0,Ot),i.stroke();i.beginPath(),i.arc(a(Ge.lake.x),l(Ge.lake.z),Ge.lake.radius*s,0,Ot),i.fillStyle="rgba(50,130,180,0.5)",i.fill(),i.strokeStyle="rgba(130,210,255,0.55)",i.lineWidth=1.5,i.stroke();for(const f of Vn){i.save(),i.translate(a(f.x),l(f.z)),i.rotate(-f.rot),i.fillStyle=f.type==="lavender"?"rgba(150,110,235,0.34)":f.type==="vineyard"?"rgba(130,175,75,0.3)":"rgba(240,200,70,0.3)",i.strokeStyle=f.type==="lavender"?"rgba(180,140,255,0.65)":f.type==="vineyard"?"rgba(160,210,100,0.6)":"rgba(255,220,100,0.65)",i.lineWidth=1.2;const g=f.w*s,v=f.d*s;i.beginPath(),i.roundRect(-g/2,-v/2,g,v,6),i.fill(),i.stroke(),i.fillStyle="rgba(255,255,255,0.55)",i.font="700 10px Manrope, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(f.type==="lavender"?"LAVENDER":f.type==="vineyard"?"VINEYARD":"SUNFLOWERS",0,0),i.restore()}{const f=Ge.village;i.beginPath(),i.arc(a(f.x),l(f.z),f.radius*s,0,Ot),i.fillStyle="rgba(240,190,130,0.12)",i.fill(),i.setLineDash([4,4]),i.strokeStyle="rgba(240,200,150,0.4)",i.lineWidth=1.2,i.stroke(),i.setLineDash([])}i.lineJoin="round",i.lineCap="round";for(const f of Do){const g=wt.routes[f.id];i.beginPath();for(let v=0;v<g.count;v++){const m=g.points[v];v===0?i.moveTo(a(m.x),l(m.z)):i.lineTo(a(m.x),l(m.z))}f.closed&&i.closePath(),i.strokeStyle="rgba(5,9,17,0.95)",i.lineWidth=Math.max(8,f.width*s*1.3),i.stroke(),i.strokeStyle=f.surface==="gravel"?"#c2a982":"#eddcc0",i.lineWidth=Math.max(4.5,f.width*s*.78),i.stroke()}const u=gn.find(f=>f.id===$e.selected);if(u){const f=ae.eventData[u.id],g=f.aiPath.pts;i.beginPath();for(let v=0;v<g.length;v++)v===0?i.moveTo(a(g[v].x),l(g[v].z)):i.lineTo(a(g[v].x),l(g[v].z));f.aiPath.closed&&i.closePath(),i.strokeStyle=u.accent,i.lineWidth=3.2,i.globalAlpha=.92,i.setLineDash([10,7]),i.shadowColor=u.accent,i.shadowBlur=10,i.stroke(),i.setLineDash([]),i.shadowBlur=0,i.globalAlpha=1}i.textAlign="center",i.textBaseline="middle";const d=(f,g,v,m="rgba(255,255,255,0.42)",p=10.5,M=800,y=0)=>{i.font=`${M} ${p}px Manrope, sans-serif`,i.lineWidth=3,i.strokeStyle="rgba(6,11,20,0.75)",i.strokeText(f,a(g),l(v)+y),i.fillStyle=m,i.fillText(f,a(g),l(v)+y)};for(const f of Uu){const g={"Festival de la Lumière":[0,26],"Plateau de Lavande":[-20,0],"Clos des Lumières":[24,-4],"Lumière-sur-Vallée":[30,6],"Château d’Aurore":[-6,-20],"Lac des Reflets":[4,22],"Mont Ventoux":[0,-28]}[f.name]||[0,0];d(f.name.toUpperCase(),f.x+g[0]/s,f.z+g[1]/s,"rgba(255,255,255,0.34)",9.5,800,0)}if(pn&&ae.mode==="free")for(const f of pn.items)i.beginPath(),i.arc(a(f.x),l(f.z),4,0,Ot),i.fillStyle="#"+f.color.toString(16).padStart(6,"0"),i.fill(),i.strokeStyle="rgba(8,12,22,0.85)",i.lineWidth=1.4,i.stroke();$e.pins=[];for(const f of gn){const g=wt.eventStartInfo[f.id],v=a(g.x),m=l(g.z);$e.pins.push({id:f.id,x:v,y:m});const p=$e.selected===f.id,M=Uh[f.id]||[0,32],y=Pe(v+M[0],72,t-72),x=Pe(m+M[1],20,n-20);i.beginPath(),i.moveTo(v,m),i.lineTo(y,x),i.strokeStyle=p?f.accent:"rgba(255,255,255,0.22)",i.lineWidth=p?1.6:1,i.stroke(),p&&(i.beginPath(),i.arc(v,m,22,0,Ot),i.strokeStyle=f.accent,i.lineWidth=2,i.globalAlpha=.75,i.stroke(),i.globalAlpha=1),i.beginPath(),i.arc(v,m,p?15:12,0,Ot),i.fillStyle=f.accent,p&&(i.shadowColor=f.accent,i.shadowBlur=18),i.fill(),i.shadowBlur=0,i.strokeStyle="#0a1020",i.lineWidth=2.5,i.stroke(),i.fillStyle="#0a1020",i.font="800 12.5px Manrope, sans-serif",i.textAlign="center",i.textBaseline="middle";const E=f.type==="hillclimb"?"▲":f.type==="speed"?"»":f.type==="drift"?"◇":f.type==="circuit"?"○":"➤";i.fillText(E,v,m+1)}for(const f of gn){const g=wt.eventStartInfo[f.id],v=a(g.x),m=l(g.z),p=$e.selected===f.id,M=Uh[f.id]||[0,32],y=Pe(v+M[0],72,t-72),x=Pe(m+M[1],20,n-20);i.font=`800 ${p?10.5:9.5}px Manrope, sans-serif`;const E=i.measureText(f.name.toUpperCase()).width+14;i.fillStyle=p?"rgba(8,14,28,0.95)":"rgba(8,14,28,0.82)",i.beginPath(),i.roundRect(y-E/2,x-9.5,E,19,6),i.fill(),i.strokeStyle=p?f.accent:"rgba(255,255,255,0.16)",i.lineWidth=p?1.4:1,i.stroke(),i.fillStyle=p?"#fff":"rgba(255,255,255,0.84)",i.fillText(f.name.toUpperCase(),y,x+.5)}{const f=Ze.physics,g=a(f.x),v=l(f.z);i.save(),i.translate(g,v),i.rotate(Math.PI-f.yaw),i.beginPath(),i.moveTo(0,-12),i.lineTo(8,8),i.lineTo(0,4),i.lineTo(-8,8),i.closePath(),i.fillStyle="#ffffff",i.shadowColor="#4ad9ff",i.shadowBlur=14,i.fill(),i.shadowBlur=0,i.strokeStyle="#0a1020",i.lineWidth=2,i.stroke(),i.restore()}}function L_(i){const e=O.mapCanvas.getBoundingClientRect(),t=i.clientX-e.left,n=i.clientY-e.top;let s=null;for(const r of $e.pins){const o=Math.hypot(r.x-t,r.y-n);o<26&&(!s||o<s.d)&&(s={id:r.id,d:o})}s&&(Rl(s.id),lt.click())}function D_(){if(ae.paused||ae.mode==="menu"||ae.mode==="results"||$e.open)return;nc(Mr()),ae.paused=!0;const i=ae.mode==="event"&&H&&H.phase!=="finished";O.restartBtn.disabled=!i,O.restartBtn.style.display=i?"":"none",O.quitBtn.style.display=i?"":"none",ot(O.pauseOverlay,!0),lt.beep(440,.08,.06,"triangle")}function ju(){ae.paused&&(ae.paused=!1,ot(O.pauseOverlay,!1))}function Qu(){ae.paused?ju():D_()}function I_(){if(!H)return;const i=H.ev.id;ae.paused=!1,ot(O.pauseOverlay,!1),Sr(i)}function U_(){ae.paused=!1,ot(O.pauseOverlay,!1),Xu()}function N_(i,e){nn=e;const t=()=>{si(),window.removeEventListener("pointerdown",t),window.removeEventListener("keydown",t)};window.addEventListener("pointerdown",t),window.addEventListener("keydown",t),window.addEventListener("keydown",s=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&s.preventDefault(),!s.repeat){if(un.keys.add(s.code),s.code==="KeyV"){Nh();return}if(s.code==="KeyM"){$e.open?Si():ae.paused||zi();return}if(s.code==="Escape"){if($e.open){Si();return}if(ae.mode==="menu")return;if(ae.mode==="results"){To();return}Qu();return}if(!(ae.paused||$e.open)){if(ae.mode==="menu"){(s.code==="Enter"||s.code==="NumpadEnter")&&Ao();return}if(s.code==="KeyC"){We.mode=(We.mode+1)%Sl.length,We.snap=!0,ui(`Camera · ${Sl[We.mode].name}`,"","#4ad9ff",1200),lt.click();return}if(s.code==="KeyR"){a_();return}if(s.code==="KeyE"){Ih();return}}}}),window.addEventListener("keyup",s=>un.keys.delete(s.code)),window.addEventListener("blur",()=>{un.keys.clear(),Mr()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(un.keys.clear(),Mr())});const n=(s,r)=>{if(!s)return;const o=l=>{l.preventDefault(),un.touch[r]=!0,s.classList.add("pressed"),si();try{s.setPointerCapture(l.pointerId)}catch{}},a=l=>{un.touch[r]=!1,s.classList.remove("pressed")};s.addEventListener("pointerdown",o),s.addEventListener("pointerup",a),s.addEventListener("pointercancel",a),s.addEventListener("lostpointercapture",a),s.addEventListener("contextmenu",l=>l.preventDefault())};n(O.touchLeft,"left"),n(O.touchRight,"right"),n(O.touchThrottle,"throttle"),n(O.touchBrake,"brake"),n(O.touchHandbrake,"handbrake");for(const s of[O.mapOverlay,O.pauseOverlay,O.resultsOverlay])for(const r of["pointerdown","pointerup","click"])s.addEventListener(r,o=>{performance.now()<go&&(o.stopPropagation(),o.preventDefault())},!0);ku&&O.promptKey&&(O.promptKey.textContent="GO"),O.prompt.addEventListener("click",Ih),O.startBtn.addEventListener("click",()=>{Ao()}),O.menuMapBtn.addEventListener("click",()=>{si(),lt.click(),zi()}),O.mapBtn.addEventListener("click",()=>{$e.open?Si():zi()}),O.audioBtn.addEventListener("click",Nh),O.mapClose.addEventListener("click",()=>Si()),O.mapOverlay.addEventListener("pointerdown",s=>{s.target===O.mapOverlay&&Si()}),O.mapCanvas.addEventListener("click",L_),O.eventList.addEventListener("click",s=>{const r=s.target.closest(".ev-card");r&&(si(),lt.click(),Rl(r.dataset.id))}),O.eventList.addEventListener("dblclick",s=>{const r=s.target.closest(".ev-card");r&&Ku(r.dataset.id)}),O.nextEvent.addEventListener("click",()=>{ae.mode!=="free"||ae.paused||(zi(),ae.nearestEvent&&Rl(ae.nearestEvent.ev.id),lt.click())}),O.resumeBtn.addEventListener("click",ju),O.restartBtn.addEventListener("click",I_),O.pauseMapBtn.addEventListener("click",()=>{ot(O.pauseOverlay,!1),ae.paused=!1,zi()}),O.quitBtn.addEventListener("click",U_),O.resultContinue.addEventListener("click",()=>{To(),lt.click()}),O.resultRetry.addEventListener("click",()=>{x_()}),O.resultMap.addEventListener("click",()=>{lt.click(),zi()}),window.addEventListener("resize",ir),window.addEventListener("orientationchange",()=>{ir(),setTimeout(ir,120),setTimeout(ir,450)}),window.visualViewport&&window.visualViewport.addEventListener("resize",ir)}function Mr(){let i=!1;for(const e of Object.keys(un.touch))un.touch[e]&&(i=!0),un.touch[e]=!1;for(const e of[O.touchLeft,O.touchRight,O.touchThrottle,O.touchBrake,O.touchHandbrake])e&&e.classList.remove("pressed");return i}let go=0;function nc(i){if(!i)return;go=performance.now()+450;const e=()=>{go=Math.max(go,performance.now()+220),window.removeEventListener("pointerup",e,!0),window.removeEventListener("pointercancel",e,!0),window.removeEventListener("touchend",e,!0)};window.addEventListener("pointerup",e,!0),window.addEventListener("pointercancel",e,!0),window.addEventListener("touchend",e,!0)}function Nh(){si(),lt.setMuted(!lt.muted),O.audioBtn.classList.toggle("muted",lt.muted),O.audioBtn.setAttribute("aria-pressed",String(lt.muted)),lt.muted||lt.click()}let ao=0;function F_(){if(!nn)return;const i=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);nn.aspect=i/e,nn.updateProjectionMatrix(),ei&&ei.setSize(i,e),fn&&fn.setSize(i,e),$e.open&&(Ju(),No())}function ir(){nn&&(ao&&cancelAnimationFrame(ao),ao=requestAnimationFrame(()=>{ao=0,F_()}))}let Cl=performance.now(),Ta=0;const Pn={frames:0,time:0,low:!1,lower:!1};function ef(i){const e=ae.time;if(ae.time+=i,wt.update(i,e,nn,c_.set(Ze.physics.x,nt(Ze.physics.x,Ze.physics.z)+.8,Ze.physics.z)),Yt.update(ae.paused?0:i,nn),lt.setRain(Yt.rain,ae.mode!=="menu"&&ae.mode!=="loading"),Ze.lightBoost=Yt.headlights,ii){const n=ae.mode==="free";ii.setVisible(n),n&&!ae.paused&&ii.update(i,e,Ze.physics,Yt.headlights,pn)}if(pn){const n=ae.mode==="free";pn.setVisible(n),n&&!ae.paused&&pn.update(i,e,Ze.physics,Yt.headlights,ii)}let t=0;for(const n of gn){const s=wt.eventMarkers[n.id];if(!s)continue;const r=H&&H.ev.id===n.id,o=.5+.5*Math.sin(e*2.2+t*1.3);s.beam.material.opacity=r?.1:.45+o*.25,s.ring.material.opacity=r?.25:.55+o*.35,s.ring.scale.setScalar(1+o*.06),s.ring.rotation.z=e*.25+t,s.label.position.y=7.6+Math.sin(e*1.4+t)*.15,s.label.material.opacity=r?.15:.96,t++}if(ae.paused){z_();return}if(ae.mode==="menu"){Wu(i),Ze.sync(i,!0),vs(i);return}if(ae.mode==="free"){const n=Ph(i);__(i,n),nr(i,!0),zh(i,n),vs(i);return}if(ae.mode==="event"&&H){if(H.phase==="countdown"){d_(i);const n=Ze.physics;n.throttle=_t(n.throttle,Mi.throttle,10,i),n.rpm=_t(n.rpm,950+Mi.throttle*3200,6,i),nr(i,!1),vs(i);return}if(H.phase==="racing"){H.raceTime+=i,H.goT>0&&(H.goT-=i,H.goT<=0&&Ns());const n=Ph(i);H.topSpeed=Math.max(H.topSpeed,Ze.physics.speed*3.6),p_(),O_(i),Lh(i),zh(i,n),vs(i),nr(i,!0),H.ev.type==="drift"?H.raceTime>=H.ev.duration&&Dh():H.playerDist>=H.ed.totalLen-.5&&Dh();return}if(H.phase==="finished"){H.goT>0&&(H.goT-=i,H.goT<=0&&Ns()),Fh(i),Lh(i),vs(i),nr(i,!1),H.finishDelay-=i,H.finishDelay<=0&&!H.resultsShown&&g_();return}}if(ae.mode==="results"){Fh(i),vs(i),nr(i,!1);return}}function z_(i){nn&&(nn.position.copy(We.pos),nn.lookAt(We.look))}const Aa={throttle:0,brake:0,steer:0,handbrake:0};function Fh(i){Aa.brake=Pe(Ze.physics.vLong/14,0,.55),Aa.steer=0;const e=Math.max(1,Math.ceil(i/(1/120))),t=i/e;for(let n=0;n<e;n++)Vu(t,Aa);Ze.sync(i)}function O_(i){if(!H||H.ev.type!=="drift"||H.phase!=="racing")return;const e=Ze.physics;e.drifting&&e.speed>6.5?(H.driftStreak+=i,H.driftGrace=1.1,H.driftCombo=Math.min(4,1+Math.floor(H.driftStreak/2.4)*.5),H.driftScore+=i*200*(.55+e.driftIntensity*1.3)*H.driftCombo):H.driftGrace>0&&(H.driftGrace-=i,H.driftGrace<=0&&(H.driftStreak=0,H.driftCombo=1))}let lo=0;function zh(i,e){const t=Ze.physics,n=e&&!e.onRoad?Pe(t.speed/14,0,1):0,s=t.tireSmoke,r=Pe(s*1.1+n*.55,0,1.2);if(r<.12){lo=0;return}lo+=i;const o=s>.3?.028:.06,a=Math.sin(t.yaw),l=Math.cos(t.yaw),c=Math.cos(t.yaw),h=-Math.sin(t.yaw),u=nt(t.x,t.z);for(;lo>o;){lo-=o;const d=Math.random()<.5?-1:1,f=t.x-a*1.45+c*d*.86,g=t.z-l*1.45+h*d*.86,v=s>.3?15722973:e&&e.type==="lavender"?12166112:13151614;o_(f,u+.22,g,t.vx-a*4+(Math.random()-.5)*2,t.vz-l*4+(Math.random()-.5)*2,v,Math.min(1,r))}}function B_(){if(!lt.ready)return;const i=Ze.physics,e=!ae.paused&&!$e.open&&(ae.mode==="free"||ae.mode==="event"&&H&&H.phase!=="countdown"),t=i.surface&&i.surface.onRoad===!1?Pe(i.speed/16,0,1):0;lt.update({rpm:i.rpm,throttle:i.throttle,speed:i.speed,screech:i.screech||0,offroad:t,active:e,gear:i.gear})}function tf(i){if(requestAnimationFrame(tf),!ae.ready)return;let e=(i-Cl)/1e3;Cl=i,e>0||(e=1/60);let t=Math.min(e,.05);if(ef(t),ae.mode!=="menu"&&ae.mode!=="loading"&&(qu(t),wa+=t,wa>=.09&&(wa=0,Yu())),B_(),$e.open&&(Ta+=t,Ta>.45)){Ta=0;const n=Ze.physics;(!$e.lastPx||Math.hypot(n.x-$e.lastPx,n.z-$e.lastPz)>1.5)&&($e.lastPx=n.x,$e.lastPz=n.z,No())}if(Es&&ae.mode!=="menu"&&(Pn.frames++,Pn.time+=e,Pn.frames>=8)){const n=Pn.frames/Math.max(.001,Pn.time);Pn.frames=0,Pn.time=0,n<24&&!Pn.low?(Pn.low=!0,ei.setPixelRatio(.68),ei.setSize(window.innerWidth,window.innerHeight),ei.shadowMap.enabled=!1,wt.sun&&(wt.sun.castShadow=!1)):n<10&&!Pn.lower&&(Pn.lower=!0,ei.setPixelRatio(.5),ei.setSize(window.innerWidth,window.innerHeight))}fn&&!Es&&nn&&Qt?fn.render():nn&&Qt&&ei.render(Qt,nn)}let Es=!1,ei=null;function k_(i,e,t){ei=i,nn=t,Cl=performance.now(),tc(),O.region.textContent=Fu(Ze.physics.x,Ze.physics.z),requestAnimationFrame(tf),Es?i.render(e,t):fn.render()}i_();
