(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const Jl="180",Gd=0,Bu=1,Wd=2,yf=1,Xd=2,di=3,Ni=0,tn=1,Oe=2,Ii=0,$r=1,Un=2,zu=3,ku=4,qd=5,Qi=100,Yd=101,jd=102,Zd=103,Kd=104,$d=200,Jd=201,Qd=202,tp=203,$c=204,Jc=205,ep=206,np=207,ip=208,rp=209,sp=210,op=211,ap=212,cp=213,lp=214,Qc=0,tl=1,el=2,ns=3,nl=4,il=5,rl=6,sl=7,Sf=0,up=1,hp=2,Di=0,fp=1,dp=2,pp=3,mp=4,gp=5,xp=6,_p=7,Ef=300,is=301,rs=302,ol=303,al=304,Va=306,$s=1e3,lr=1001,cl=1002,yn=1003,vp=1004,Ao=1005,Hn=1006,oc=1007,Li=1008,ni=1009,bf=1010,wf=1011,Js=1012,Ql=1013,xr=1014,Jn=1015,hs=1016,tu=1017,eu=1018,Qs=1020,Tf=35902,Af=35899,Rf=1021,Cf=1022,Vn=1023,to=1026,eo=1027,nu=1028,iu=1029,Pf=1030,ru=1031,su=1033,pa=33776,ma=33777,ga=33778,xa=33779,ll=35840,ul=35841,hl=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37808,xl=37809,_l=37810,vl=37811,Ml=37812,yl=37813,Sl=37814,El=37815,bl=37816,wl=37817,Tl=37818,Al=37819,Rl=37820,Cl=37821,Pl=36492,Ll=36494,Il=36495,Dl=36283,Ul=36284,Nl=36285,Fl=36286,Mp=3200,yp=3201,Lf=0,Sp=1,Ri="",Pe="srgb",ss="srgb-linear",Aa="linear",_e="srgb",Sr=7680,Hu=519,Ep=512,bp=513,wp=514,If=515,Tp=516,Ap=517,Rp=518,Cp=519,Ol=35044,Vu="300 es",Qn=2e3,Ra=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gu=1234567;const Hs=Math.PI/180,os=180/Math.PI;function ei(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function ou(n,t){return(n%t+t)%t}function Pp(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Lp(n,t,e){return n!==t?(e-n)/(t-n):0}function Vs(n,t,e){return(1-e)*n+e*t}function Ip(n,t,e,i){return Vs(n,t,1-Math.exp(-e*i))}function Dp(n,t=1){return t-Math.abs(ou(n,t*2)-t)}function Up(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Np(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Fp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Op(n,t){return n+Math.random()*(t-n)}function Bp(n){return n*(.5-Math.random())}function zp(n){n!==void 0&&(Gu=n);let t=Gu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kp(n){return n*Hs}function Hp(n){return n*os}function Vp(n){return(n&n-1)===0&&n!==0}function Gp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xp(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),u=o((t+i)/2),h=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function kn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ue={DEG2RAD:Hs,RAD2DEG:os,generateUUID:ei,clamp:Zt,euclideanModulo:ou,mapLinear:Pp,inverseLerp:Lp,lerp:Vs,damp:Ip,pingpong:Dp,smoothstep:Up,smootherstep:Np,randInt:Fp,randFloat:Op,randFloatSpread:Bp,seededRandom:zp,degToRad:kp,radToDeg:Hp,isPowerOfTwo:Vp,ceilPowerOfTwo:Gp,floorPowerOfTwo:Wp,setQuaternionFromProperEuler:Xp,normalize:me,denormalize:kn};class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oi{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let m=1-a;const p=l*f+c*d+u*g+h*x,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const b=Math.sqrt(M),T=Math.atan2(b,p*_);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}const v=a*_;if(l=l*m+f*v,c=c*m+d*v,u=u*m+g*v,h=h*m+x*v,m===1-a){const b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-a*d,t[e+2]=c*g+u*d+a*f-l*h,t[e+3]=u*g-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,i=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),u=2*(a*e-s*r),h=2*(s*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ac=new P,Wu=new Oi;class Yt{constructor(t,e,i,r,s,o,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=r[0],m=r[3],p=r[6],_=r[1],M=r[4],v=r[7],b=r[2],T=r[5],A=r[8];return s[0]=o*x+a*_+l*b,s[3]=o*m+a*M+l*T,s[6]=o*p+a*v+l*A,s[1]=c*x+u*_+h*b,s[4]=c*m+u*M+h*T,s[7]=c*p+u*v+h*A,s[2]=f*x+d*_+g*b,s[5]=f*m+d*M+g*T,s[8]=f*p+d*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=e*h+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(r*c-u*i)*x,t[2]=(a*i-r*o)*x,t[3]=f*x,t[4]=(u*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cc.makeScale(t,e)),this}rotate(t){return this.premultiply(cc.makeRotation(-t)),this}translate(t,e){return this.premultiply(cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const cc=new Yt;function Df(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qp(){const n=no("canvas");return n.style.display="block",n}const Xu={};function io(n){n in Xu||(Xu[n]=!0,console.warn(n))}function Yp(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const qu=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jp(){const n={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_e&&(r.r=xi(r.r),r.g=xi(r.g),r.b=xi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(r.r=Jr(r.r),r.g=Jr(r.g),r.b=Jr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ri?Aa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return io("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return io("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ss]:{primaries:t,whitePoint:i,transfer:Aa,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),n}const oe=jp();function xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Er;class Zp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Er===void 0&&(Er=no("canvas")),Er.width=t.width,Er.height=t.height;const r=Er.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Er}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=no("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=xi(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xi(e[i]/255)*255):e[i]=xi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kp=0;class au{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(lc(r[o].image)):s.push(lc(r[o]))}else s=lc(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $p=0;const uc=new P;class Ze extends fs{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,i=lr,r=lr,s=Hn,o=Li,a=Vn,l=ni,c=Ze.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ei(),this.name="",this.source=new au(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ef)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $s:t.x=t.x-Math.floor(t.x);break;case lr:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $s:t.y=t.y-Math.floor(t.y);break;case lr:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Ef;Ze.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,i=0,r=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(d+1)/2,b=(p+1)/2,T=(u+f)/4,A=(h+x)/4,R=(g+m)/4;return M>v&&M>b?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=T/i,s=A/i):v>b?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=T/r,s=R/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=A/s,r=R/s),this.set(i,r,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jp extends fs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new Ze(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new au(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends Jp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Uf extends Ze{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qp extends Ze{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sn{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(s,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ro.copy(i.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),Co.subVectors(this.max,vs),br.subVectors(t.a,vs),wr.subVectors(t.b,vs),Tr.subVectors(t.c,vs),Mi.subVectors(wr,br),yi.subVectors(Tr,wr),Vi.subVectors(br,Tr);let e=[0,-Mi.z,Mi.y,0,-yi.z,yi.y,0,-Vi.z,Vi.y,Mi.z,0,-Mi.x,yi.z,0,-yi.x,Vi.z,0,-Vi.x,-Mi.y,Mi.x,0,-yi.y,yi.x,0,-Vi.y,Vi.x,0];return!hc(e,br,wr,Tr,Co)||(e=[1,0,0,0,1,0,0,0,1],!hc(e,br,wr,Tr,Co))?!1:(Po.crossVectors(Mi,yi),e=[Po.x,Po.y,Po.z],hc(e,br,wr,Tr,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ai=[new P,new P,new P,new P,new P,new P,new P,new P],On=new P,Ro=new Sn,br=new P,wr=new P,Tr=new P,Mi=new P,yi=new P,Vi=new P,vs=new P,Co=new P,Po=new P,Gi=new P;function hc(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Gi.fromArray(n,s);const a=r.x*Math.abs(Gi.x)+r.y*Math.abs(Gi.y)+r.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const tm=new Sn,Ms=new P,fc=new P;class Mr{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):tm.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Ms,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(fc)),this.expandByPoint(Ms.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ci=new P,dc=new P,Lo=new P,Si=new P,pc=new P,Io=new P,mc=new P;class _o{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){dc.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(dc);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Lo),a=Si.dot(this.direction),l=-Si.dot(Lo),c=Si.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){const x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(dc).addScaledVector(Lo,f),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);const i=ci.dot(this.direction),r=ci.dot(ci)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,r,s){pc.subVectors(e,t),Io.subVectors(i,t),mc.crossVectors(pc,Io);let o=this.direction.dot(mc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);const l=a*this.direction.dot(Io.crossVectors(Si,Io));if(l<0)return null;const c=a*this.direction.dot(pc.cross(Si));if(c<0||l+c>o)return null;const u=-a*Si.dot(mc);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(t,e,i,r,s,o,a,l,c,u,h,f,d,g,x,m){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,u,h,f,d,g,x,m)}set(t,e,i,r,s,o,a,l,c,u,h,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/Ar.setFromMatrixColumn(t,0).length(),s=1/Ar.setFromMatrixColumn(t,1).length(),o=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=o*u,d=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f-x*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*u,d=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,i){const r=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ei.crossVectors(i,mn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ei.crossVectors(i,mn)),Ei.normalize(),Do.crossVectors(mn,Ei),r[0]=Ei.x,r[4]=Do.x,r[8]=mn.x,r[1]=Ei.y,r[5]=Do.y,r[9]=mn.y,r[2]=Ei.z,r[6]=Do.z,r[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],M=i[7],v=i[11],b=i[15],T=r[0],A=r[4],R=r[8],S=r[12],y=r[1],I=r[5],U=r[9],O=r[13],L=r[2],V=r[6],k=r[10],K=r[14],H=r[3],ct=r[7],dt=r[11],xt=r[15];return s[0]=o*T+a*y+l*L+c*H,s[4]=o*A+a*I+l*V+c*ct,s[8]=o*R+a*U+l*k+c*dt,s[12]=o*S+a*O+l*K+c*xt,s[1]=u*T+h*y+f*L+d*H,s[5]=u*A+h*I+f*V+d*ct,s[9]=u*R+h*U+f*k+d*dt,s[13]=u*S+h*O+f*K+d*xt,s[2]=g*T+x*y+m*L+p*H,s[6]=g*A+x*I+m*V+p*ct,s[10]=g*R+x*U+m*k+p*dt,s[14]=g*S+x*O+m*K+p*xt,s[3]=_*T+M*y+v*L+b*H,s[7]=_*A+M*I+v*V+b*ct,s[11]=_*R+M*U+v*k+b*dt,s[15]=_*S+M*O+v*K+b*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*h-r*c*h-s*a*f+i*c*f+r*a*d-i*l*d)+x*(+e*l*d-e*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+m*(+e*c*h-e*a*d-s*o*h+i*o*d+s*a*u-i*c*u)+p*(-r*a*u-e*l*h+e*a*f+r*o*h-i*o*f+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=h*m*c-x*f*c+x*l*d-a*m*d-h*l*p+a*f*p,M=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,v=u*x*c-g*h*c+g*a*d-o*x*d-u*a*p+o*h*p,b=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,T=e*_+i*M+r*v+s*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=_*A,t[1]=(x*f*s-h*m*s-x*r*d+i*m*d+h*r*p-i*f*p)*A,t[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*p+i*l*p)*A,t[3]=(h*l*s-a*f*s-h*r*c+i*f*c+a*r*d-i*l*d)*A,t[4]=M*A,t[5]=(u*m*s-g*f*s+g*r*d-e*m*d-u*r*p+e*f*p)*A,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*p-e*l*p)*A,t[7]=(o*f*s-u*l*s+u*r*c-e*f*c-o*r*d+e*l*d)*A,t[8]=v*A,t[9]=(g*h*s-u*x*s-g*i*d+e*x*d+u*i*p-e*h*p)*A,t[10]=(o*x*s-g*a*s+g*i*c-e*x*c-o*i*p+e*a*p)*A,t[11]=(u*a*s-o*h*s-u*i*c+e*h*c+o*i*d-e*a*d)*A,t[12]=b*A,t[13]=(u*x*r-g*h*r+g*i*f-e*x*f-u*i*m+e*h*m)*A,t[14]=(g*a*r-o*x*r-g*i*l+e*x*l+o*i*m-e*a*m)*A,t[15]=(o*h*r-u*a*r+u*i*l-e*h*l-o*i*f+e*a*f)*A,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,x=o*u,m=o*h,p=a*h,_=l*c,M=l*u,v=l*h,b=i.x,T=i.y,A=i.z;return r[0]=(1-(x+p))*b,r[1]=(d+v)*b,r[2]=(g-M)*b,r[3]=0,r[4]=(d-v)*T,r[5]=(1-(f+p))*T,r[6]=(m+_)*T,r[7]=0,r[8]=(g+M)*A,r[9]=(m-_)*A,r[10]=(1-(f+x))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=Ar.set(r[0],r[1],r[2]).length();const o=Ar.set(r[4],r[5],r[6]).length(),a=Ar.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Bn.copy(this);const c=1/s,u=1/o,h=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,e.setFromRotationMatrix(Bn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Qn,l=!1){const c=this.elements,u=2*s/(e-t),h=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r);let g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Qn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ra)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Qn,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-r),f=-(e+t)/(e-t),d=-(i+r)/(i-r);let g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Qn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ra)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ar=new P,Bn=new $t,em=new P(0,0,0),nm=new P(1,1,1),Ei=new P,Do=new P,mn=new P,ju=new $t,Zu=new Oi;class Nn{constructor(t=0,e=0,i=0,r=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ju,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class Nf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let im=0;const Ku=new P,Rr=new Oi,li=new $t,Uo=new P,ys=new P,rm=new P,sm=new Oi,$u=new P(1,0,0),Ju=new P(0,1,0),Qu=new P(0,0,1),th={type:"added"},om={type:"removed"},Cr={type:"childadded",child:null},gc={type:"childremoved",child:null};class Ne extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new P,e=new Nn,i=new Oi,r=new P(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new $t},normalMatrix:{value:new Yt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis($u,t)}rotateY(t){return this.rotateOnAxis(Ju,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return Ku.copy(t).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($u,t)}translateY(t){return this.translateOnAxis(Ju,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Uo.copy(t):Uo.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(ys,Uo,this.up):li.lookAt(Uo,ys,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),Rr.setFromRotationMatrix(li),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(th),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(th),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ne.DEFAULT_UP=new P(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new P,ui=new P,xc=new P,hi=new P,Pr=new P,Lr=new P,eh=new P,_c=new P,vc=new P,Mc=new P,yc=new pe,Sc=new pe,Ec=new pe;class Dn{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),zn.subVectors(t,e),r.cross(zn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){zn.subVectors(r,e),ui.subVectors(i,e),xc.subVectors(t,e);const o=zn.dot(zn),a=zn.dot(ui),l=zn.dot(xc),c=ui.dot(ui),u=ui.dot(xc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return yc.setScalar(0),Sc.setScalar(0),Ec.setScalar(0),yc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,i),Ec.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(yc,s.x),o.addScaledVector(Sc,s.y),o.addScaledVector(Ec,s.z),o}static isFrontFacing(t,e,i,r){return zn.subVectors(i,e),ui.subVectors(t,e),zn.cross(ui).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),zn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return Dn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return Dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;Pr.subVectors(r,i),Lr.subVectors(s,i),_c.subVectors(t,i);const l=Pr.dot(_c),c=Lr.dot(_c);if(l<=0&&c<=0)return e.copy(i);vc.subVectors(t,r);const u=Pr.dot(vc),h=Lr.dot(vc);if(u>=0&&h<=u)return e.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Pr,o);Mc.subVectors(t,s);const d=Pr.dot(Mc),g=Lr.dot(Mc);if(g>=0&&d<=g)return e.copy(s);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Lr,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return eh.subVectors(s,r),a=(h-u)/(h-u+(d-g)),e.copy(r).addScaledVector(eh,a);const p=1/(m+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},No={h:0,s:0,l:0};function bc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ot{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=oe.workingColorSpace){if(t=ou(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=bc(o,s,t+1/3),this.g=bc(o,s,t),this.b=bc(o,s,t-1/3)}return oe.colorSpaceToWorking(this,r),this}setStyle(t,e=Pe){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const i=Ff[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return oe.workingToColorSpace($e.copy(this),t),Math.round(Zt($e.r*255,0,255))*65536+Math.round(Zt($e.g*255,0,255))*256+Math.round(Zt($e.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace($e.copy(this),e);const i=$e.r,r=$e.g,s=$e.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Pe){oe.workingToColorSpace($e.copy(this),t);const e=$e.r,i=$e.g,r=$e.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(No);const i=Vs(bi.h,No.h,e),r=Vs(bi.s,No.s,e),s=Vs(bi.l,No.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new Ot;Ot.NAMES=Ff;let am=0;class Bi extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=$r,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Jc,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(i.blending=this.blending),this.side!==Ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$c&&(i.blendSrc=this.blendSrc),this.blendDst!==Jc&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class le extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new P,Fo=new it;let cm=0;class en{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ol,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=kn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),r=me(r,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ol&&(t.usage=this.usage),t}}class Of extends en{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Bf extends en{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Vt extends en{constructor(t,e,i){super(new Float32Array(t),e,i)}}let lm=0;const wn=new $t,wc=new Ne,Ir=new P,gn=new Sn,Ss=new Sn,Xe=new P;class ue extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Df(t)?Bf:Of)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Yt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,i){return wn.makeTranslation(t,e,i),this.applyMatrix4(wn),this}scale(t,e,i){return wn.makeScale(t,e,i),this.applyMatrix4(wn),this}lookAt(t){return wc.lookAt(t),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(gn.min,Ss.min),gn.expandByPoint(Xe),Xe.addVectors(gn.max,Ss.max),gn.expandByPoint(Xe)):(gn.expandByPoint(Ss.min),gn.expandByPoint(Ss.max))}gn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Xe.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Xe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Xe.fromBufferAttribute(a,c),l&&(Ir.fromBufferAttribute(t,c),Xe.add(Ir)),r=Math.max(r,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new P,l[R]=new P;const c=new P,u=new P,h=new P,f=new it,d=new it,g=new it,x=new P,m=new P;function p(R,S,y){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,y),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),u.sub(c),h.sub(c),d.sub(f),g.sub(f);const I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(I),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),a[R].add(x),a[S].add(x),a[y].add(x),l[R].add(m),l[S].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,S=_.length;R<S;++R){const y=_[R],I=y.start,U=y.count;for(let O=I,L=I+U;O<L;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const M=new P,v=new P,b=new P,T=new P;function A(R){b.fromBufferAttribute(r,R),T.copy(b);const S=a[R];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),v.crossVectors(T,S);const I=v.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,I)}for(let R=0,S=_.length;R<S;++R){const y=_[R],I=y.start,U=y.count;for(let O=I,L=I+U;O<L;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new P,s=new P,o=new P,a=new P,l=new P,c=new P,u=new P,h=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new en(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,i);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nh=new $t,Wi=new _o,Oo=new Mr,ih=new P,Bo=new P,zo=new P,ko=new P,Tc=new P,Ho=new P,rh=new P,Vo=new P;class Mt extends Ne{constructor(t=new ue,e=new le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Ho.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Tc.fromBufferAttribute(h,t),o?Ho.addScaledVector(Tc,u):Ho.addScaledVector(Tc.sub(e),u))}e.add(Ho)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(s),Wi.copy(t.ray).recast(t.near),!(Oo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Oo,ih)===null||Wi.origin.distanceToSquared(ih)>(t.far-t.near)**2))&&(nh.copy(s).invert(),Wi.copy(t.ray).applyMatrix4(nh),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,b=M;v<b;v+=3){const T=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);r=Go(this,p,t,i,c,u,h,T,A,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const _=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=Go(this,o,t,i,c,u,h,_,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,b=M;v<b;v+=3){const T=v,A=v+1,R=v+2;r=Go(this,p,t,i,c,u,h,T,A,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const _=m,M=m+1,v=m+2;r=Go(this,o,t,i,c,u,h,_,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function um(n,t,e,i,r,s,o,a){let l;if(t.side===tn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Ni,a),l===null)return null;Vo.copy(a),Vo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Vo);return c<e.near||c>e.far?null:{distance:c,point:Vo.clone(),object:n}}function Go(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Bo),n.getVertexPosition(l,zo),n.getVertexPosition(c,ko);const u=um(n,t,e,i,Bo,zo,ko,rh);if(u){const h=new P;Dn.getBarycoord(rh,Bo,zo,ko,h),r&&(u.uv=Dn.getInterpolatedAttribute(r,a,l,c,h,new it)),s&&(u.uv1=Dn.getInterpolatedAttribute(s,a,l,c,h,new it)),o&&(u.normal=Dn.getInterpolatedAttribute(o,a,l,c,h,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new P,materialIndex:0};Dn.getNormal(Bo,zo,ko,f.normal),u.face=f,u.barycoord=h}return u}class Fn extends ue{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(h,2));function g(x,m,p,_,M,v,b,T,A,R,S){const y=v/A,I=b/R,U=v/2,O=b/2,L=T/2,V=A+1,k=R+1;let K=0,H=0;const ct=new P;for(let dt=0;dt<k;dt++){const xt=dt*I-O;for(let Gt=0;Gt<V;Gt++){const Jt=Gt*y-U;ct[x]=Jt*_,ct[m]=xt*M,ct[p]=L,c.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[p]=T>0?1:-1,u.push(ct.x,ct.y,ct.z),h.push(Gt/A),h.push(1-dt/R),K+=1}}for(let dt=0;dt<R;dt++)for(let xt=0;xt<A;xt++){const Gt=f+xt+V*dt,Jt=f+xt+V*(dt+1),ee=f+(xt+1)+V*(dt+1),Qt=f+(xt+1)+V*dt;l.push(Gt,Jt,Qt),l.push(Jt,ee,Qt),H+=6}a.addGroup(d,H,S),d+=H,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function as(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function an(n){const t={};for(let e=0;e<n.length;e++){const i=as(n[e]);for(const r in i)t[r]=i[r]}return t}function hm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function zf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const kf={clone:as,merge:an};var fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Hf extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wi=new P,sh=new it,oh=new it;class cn extends Hf{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return os*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,sh,oh),e.subVectors(oh,sh)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hs*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Dr=-90,Ur=1;class pm extends Ne{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new cn(Dr,Ur,t,e);r.layers=this.layers,this.add(r);const s=new cn(Dr,Ur,t,e);s.layers=this.layers,this.add(s);const o=new cn(Dr,Ur,t,e);o.layers=this.layers,this.add(o);const a=new cn(Dr,Ur,t,e);a.layers=this.layers,this.add(a);const l=new cn(Dr,Ur,t,e);l.layers=this.layers,this.add(l);const c=new cn(Dr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Vf extends Ze{constructor(t=[],e=is,i,r,s,o,a,l,c,u){super(t,e,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class mm extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Vf(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Fn(5,5,5),s=new nn({name:"CubemapFromEquirect",uniforms:as(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Ii});s.uniforms.tEquirect.value=e;const o=new Mt(r,s),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=Hn),new pm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class ae extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gm={type:"move"};class Ac{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ga{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new Ga(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vo extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class xm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new P;class Ca{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=kn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=kn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),r=me(r,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ca(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wa extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Nr;const Es=new P,Fr=new P,Or=new P,Br=new it,bs=new it,Gf=new $t,Wo=new P,ws=new P,Xo=new P,ah=new it,Rc=new it,ch=new it;class cu extends Ne{constructor(t=new Wa){if(super(),this.isSprite=!0,this.type="Sprite",Nr===void 0){Nr=new ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xm(e,5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute("position",new Ca(i,3,0,!1)),Nr.setAttribute("uv",new Ca(i,2,3,!1))}this.geometry=Nr,this.material=t,this.center=new it(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),Gf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Or.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;qo(Wo.set(-.5,-.5,0),Or,o,Fr,r,s),qo(ws.set(.5,-.5,0),Or,o,Fr,r,s),qo(Xo.set(.5,.5,0),Or,o,Fr,r,s),ah.set(0,0),Rc.set(1,0),ch.set(1,1);let a=t.ray.intersectTriangle(Wo,ws,Xo,!1,Es);if(a===null&&(qo(ws.set(-.5,.5,0),Or,o,Fr,r,s),Rc.set(0,1),a=t.ray.intersectTriangle(Wo,Xo,ws,!1,Es),a===null))return;const l=t.ray.origin.distanceTo(Es);l<t.near||l>t.far||e.push({distance:l,point:Es.clone(),uv:Dn.getInterpolation(Es,Wo,ws,Xo,ah,Rc,ch,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function qo(n,t,e,i,r,s){Br.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(bs.x=s*Br.x-r*Br.y,bs.y=r*Br.x+s*Br.y):bs.copy(Br),n.copy(t),n.x+=bs.x,n.y+=bs.y,n.applyMatrix4(Gf)}class _m extends Ze{constructor(t=null,e=1,i=1,r,s,o,a,l,c=yn,u=yn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lh extends en{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zr=new $t,uh=new $t,Yo=[],hh=new Sn,vm=new $t,Ts=new Mt,As=new Mr;class Xa extends Mt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,vm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),hh.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(hh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),As.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(As)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(i),t.ray.intersectsSphere(As)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,zr),uh.multiplyMatrices(i,zr),Ts.matrixWorld=uh,Ts.raycast(t,Yo);for(let o=0,a=Yo.length;o<a;o++){const l=Yo[o];l.instanceId=s,l.object=this,e.push(l)}Yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new _m(new Float32Array(r*this.count),r,this.count,nu,Jn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Cc=new P,Mm=new P,ym=new Yt;class Ai{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Cc.subVectors(i,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Cc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||ym.getNormalMatrix(t),r=this.coplanarPoint(Cc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xi=new Mr,Sm=new it(.5,.5),jo=new P;class lu{constructor(t=new Ai,e=new Ai,i=new Ai,r=new Ai,s=new Ai,o=new Ai){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qn,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],_=s[12],M=s[13],v=s[14],b=s[15];if(r[0].setComponents(c-o,d-u,p-g,b-_).normalize(),r[1].setComponents(c+o,d+u,p+g,b+_).normalize(),r[2].setComponents(c+a,d+h,p+x,b+M).normalize(),r[3].setComponents(c-a,d-h,p-x,b-M).normalize(),i)r[4].setComponents(l,f,m,v).normalize(),r[5].setComponents(c-l,d-f,p-m,b-v).normalize();else if(r[4].setComponents(c-l,d-f,p-m,b-v).normalize(),e===Qn)r[5].setComponents(c+l,d+f,p+m,b+v).normalize();else if(e===Ra)r[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);const e=Sm.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(jo.x=r.normal.x>0?t.max.x:t.min.x,jo.y=r.normal.y>0?t.max.y:t.min.y,jo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(jo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wf extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Pa=new P,La=new P,fh=new $t,Rs=new _o,Zo=new Mr,Pc=new P,dh=new P;class Em extends Ne{constructor(t=new ue,e=new Wf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Pa.fromBufferAttribute(e,r-1),La.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Pa.distanceTo(La);t.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(r),Zo.radius+=s,t.ray.intersectsSphere(Zo)===!1)return;fh.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(fh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){const p=u.getX(x),_=u.getX(x+1),M=Ko(this,t,Rs,l,p,_,x);M&&e.push(M)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(d),p=Ko(this,t,Rs,l,x,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){const p=Ko(this,t,Rs,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=Ko(this,t,Rs,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ko(n,t,e,i,r,s,o){const a=n.geometry.attributes.position;if(Pa.fromBufferAttribute(a,r),La.fromBufferAttribute(a,s),e.distanceSqToSegment(Pa,La,Pc,dh)>i)return;Pc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Pc);if(!(c<t.near||c>t.far))return{distance:c,point:dh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const ph=new P,mh=new P;class bm extends Em{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)ph.fromBufferAttribute(e,r),mh.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ph.distanceTo(mh);t.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qa extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gh=new $t,Bl=new _o,$o=new Mr,Jo=new P;class uu extends Ne{constructor(t=new ue,e=new qa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(r),$o.radius+=s,t.ray.intersectsSphere($o)===!1)return;gh.copy(r).invert(),Bl.copy(t.ray).applyMatrix4(gh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){const m=c.getX(g);Jo.fromBufferAttribute(h,m),xh(Jo,m,l,r,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Jo.fromBufferAttribute(h,g),xh(Jo,g,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function xh(n,t,e,i,r,s,o){const a=Bl.distanceSqToPoint(n);if(a<e){const l=new P;Bl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class zi extends Ze{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hu extends Ze{constructor(t,e,i=xr,r,s,o,a=yn,l=yn,c,u=to,h=1){if(u!==to&&u!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new au(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Xf extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class fu extends ue{constructor(t=1,e=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,g=i*2+s,x=r+1,m=new P,p=new P;for(let _=0;_<=g;_++){let M=0,v=0,b=0,T=0;if(_<=i){const S=_/i,y=S*Math.PI/2;v=-u-t*Math.cos(y),b=t*Math.sin(y),T=-t*Math.cos(y),M=S*h}else if(_<=i+s){const S=(_-i)/s;v=-u+S*e,b=t,T=0,M=h+S*f}else{const S=(_-i-s)/i,y=S*Math.PI/2;v=u+t*Math.sin(y),b=t*Math.cos(y),T=t*Math.sin(y),M=h+f+S*h}const A=Math.max(0,Math.min(1,M/d));let R=0;_===0?R=.5/r:_===g&&(R=-.5/r);for(let S=0;S<=r;S++){const y=S/r,I=y*Math.PI*2,U=Math.sin(I),O=Math.cos(I);p.x=-b*O,p.y=v,p.z=b*U,a.push(p.x,p.y,p.z),m.set(-b*O,T,b*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(y+R,A)}if(_>0){const S=(_-1)*x;for(let y=0;y<r;y++){const I=S+y,U=S+y+1,O=_*x+y,L=_*x+y+1;o.push(I,U,O),o.push(U,L,O)}}}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fu(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class dr extends ue{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new P,u=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=i+h/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class rn extends ue{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],d=[];let g=0;const x=[],m=i/2;let p=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function _(){const v=new P,b=new P;let T=0;const A=(e-t)/i;for(let R=0;R<=s;R++){const S=[],y=R/s,I=y*(e-t)+t;for(let U=0;U<=r;U++){const O=U/r,L=O*l+a,V=Math.sin(L),k=Math.cos(L);b.x=I*V,b.y=-y*i+m,b.z=I*k,h.push(b.x,b.y,b.z),v.set(V,A,k).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-y),S.push(g++)}x.push(S)}for(let R=0;R<r;R++)for(let S=0;S<s;S++){const y=x[S][R],I=x[S+1][R],U=x[S+1][R+1],O=x[S][R+1];(t>0||S!==0)&&(u.push(y,I,O),T+=3),(e>0||S!==s-1)&&(u.push(I,U,O),T+=3)}c.addGroup(p,T,0),p+=T}function M(v){const b=g,T=new it,A=new P;let R=0;const S=v===!0?t:e,y=v===!0?1:-1;for(let U=1;U<=r;U++)h.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const I=g;for(let U=0;U<=r;U++){const L=U/r*l+a,V=Math.cos(L),k=Math.sin(L);A.x=S*k,A.y=m*y,A.z=S*V,h.push(A.x,A.y,A.z),f.push(0,y,0),T.x=V*.5+.5,T.y=k*.5*y+.5,d.push(T.x,T.y),g++}for(let U=0;U<r;U++){const O=b+U,L=I+U;v===!0?u.push(L,L+1,O):u.push(L+1,L,O),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class du extends ue{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(s.slice(),3)),this.setAttribute("uv",new Vt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const M=new P,v=new P,b=new P;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],v),d(e[T+2],b),l(M,v,b,_)}function l(_,M,v,b){const T=b+1,A=[];for(let R=0;R<=T;R++){A[R]=[];const S=_.clone().lerp(v,R/T),y=M.clone().lerp(v,R/T),I=T-R;for(let U=0;U<=I;U++)U===0&&R===T?A[R][U]=S:A[R][U]=S.clone().lerp(y,U/I)}for(let R=0;R<T;R++)for(let S=0;S<2*(T-R)-1;S++){const y=Math.floor(S/2);S%2===0?(f(A[R][y+1]),f(A[R+1][y]),f(A[R][y])):(f(A[R][y+1]),f(A[R+1][y+1]),f(A[R+1][y]))}}function c(_){const M=new P;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(_),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){const _=new P;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];const v=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(v,1-b)}g(),h()}function h(){for(let _=0;_<o.length;_+=6){const M=o[_+0],v=o[_+2],b=o[_+4],T=Math.max(M,v,b),A=Math.min(M,v,b);T>.9&&A<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,M){const v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const _=new P,M=new P,v=new P,b=new P,T=new it,A=new it,R=new it;for(let S=0,y=0;S<s.length;S+=9,y+=6){_.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),T.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),R.set(o[y+4],o[y+5]),b.copy(_).add(M).add(v).divideScalar(3);const I=m(b);x(T,y+0,_,I),x(A,y+2,M,I),x(R,y+4,v,I)}}function x(_,M,v,b){b<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new du(t.vertices,t.indices,t.radius,t.details)}}class pu extends du{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pu(t.radius,t.detail)}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let r=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new it:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new P,r=[],s=[],o=[],a=new P,l=new $t;for(let d=0;d<=t;d++){const g=d/t;r[d]=this.getTangentAt(g,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Zt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(Zt(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class mu extends si{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){const i=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wm extends mu{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function gu(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return n+t*s+e*o+i*a}}}const Qo=new P,Lc=new gu,Ic=new gu,Dc=new gu;class xu extends si{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new P){const i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Qo.subVectors(r[0],r[1]).add(r[0]),c=Qo);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Qo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Lc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),Ic.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),Dc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Ic.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Dc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Lc.calc(l),Ic.calc(l),Dc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new P().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function _h(n,t,e,i,r){const s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function Tm(n,t){const e=1-n;return e*e*t}function Am(n,t){return 2*(1-n)*n*t}function Rm(n,t){return n*n*t}function Gs(n,t,e,i){return Tm(n,t)+Am(n,e)+Rm(n,i)}function Cm(n,t){const e=1-n;return e*e*e*t}function Pm(n,t){const e=1-n;return 3*e*e*n*t}function Lm(n,t){return 3*(1-n)*n*n*t}function Im(n,t){return n*n*n*t}function Ws(n,t,e,i,r){return Cm(n,t)+Pm(n,e)+Lm(n,i)+Im(n,r)}class qf extends si{constructor(t=new it,e=new it,i=new it,r=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new it){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ws(t,r.x,s.x,o.x,a.x),Ws(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dm extends si{constructor(t=new P,e=new P,i=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new P){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ws(t,r.x,s.x,o.x,a.x),Ws(t,r.y,s.y,o.y,a.y),Ws(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yf extends si{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Um extends si{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jf extends si{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Gs(t,r.x,s.x,o.x),Gs(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mo extends si{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Gs(t,r.x,s.x,o.x),Gs(t,r.y,s.y,o.y),Gs(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zf extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(_h(a,l.x,c.x,u.x,h.x),_h(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new it().fromArray(r))}return this}}var Ia=Object.freeze({__proto__:null,ArcCurve:wm,CatmullRomCurve3:xu,CubicBezierCurve:qf,CubicBezierCurve3:Dm,EllipseCurve:mu,LineCurve:Yf,LineCurve3:Um,QuadraticBezierCurve:jf,QuadraticBezierCurve3:Mo,SplineCurve:Zf});class Nm extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new Ia[r.type]().fromJSON(r))}return this}}class vh extends Nm{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Yf(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const s=new jf(this.currentPoint.clone(),new it(t,e),new it(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){const a=new qf(this.currentPoint.clone(),new it(t,e),new it(i,r),new it(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Zf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){const c=new mu(t,e,i,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class _u extends vh{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new vh().fromJSON(r))}return this}}function Fm(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=Kf(n,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Hm(n,t,s,e)),n.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=e;f<r;f+=e){const d=n[f],g=n[f+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ro(s,o,e,a,l,c,0),o}function Kf(n,t,e,i,r){let s;if(r===Jm(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=Mh(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Mh(o/i|0,n[o],n[o+1],s);return s&&cs(s,s.next)&&(oo(s),s=s.next),s}function _r(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(cs(e,e.next)||Le(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ro(n,t,e,i,r,s,o){if(!n)return;!o&&s&&qm(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?Bm(n,i,r,s):Om(n)){t.push(l.i,n.i,c.i),oo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=zm(_r(n),t),ro(n,t,e,i,r,s,2)):o===2&&km(n,t,e,i,r,s):ro(_r(n),t,e,i,r,s,1);break}}}function Om(n){const t=n.prev,e=n,i=n.next;if(Le(t,e,i)>=0)return!1;const r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c);let g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Os(r,a,s,l,o,c,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bm(n,t,e,i){const r=n.prev,s=n,o=n.next;if(Le(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),p=zl(d,g,t,e,i),_=zl(x,m,t,e,i);let M=n.prevZ,v=n.nextZ;for(;M&&M.z>=p&&v&&v.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Os(a,u,l,h,c,f,M.x,M.y)&&Le(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Os(a,u,l,h,c,f,v.x,v.y)&&Le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Os(a,u,l,h,c,f,M.x,M.y)&&Le(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Os(a,u,l,h,c,f,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function zm(n,t){let e=n;do{const i=e.prev,r=e.next.next;!cs(i,r)&&Jf(i,e,e.next,r)&&so(i,r)&&so(r,i)&&(t.push(i.i,e.i,r.i),oo(e),oo(e.next),e=n=r),e=e.next}while(e!==n);return _r(e)}function km(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zm(o,a)){let l=Qf(o,a);o=_r(o,o.next),l=_r(l,l.next),ro(o,t,e,i,r,s,0),ro(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Hm(n,t,e,i){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=Kf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(jm(c))}r.sort(Vm);for(let s=0;s<r.length;s++)e=Gm(r[s],e);return e}function Vm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Gm(n,t){const e=Wm(n,t);if(!e)return t;const i=Qf(e,n);return _r(i,i.next),_r(e,e.next)}function Wm(n,t){let e=t;const i=n.x,r=n.y;let s=-1/0,o;if(cs(n,e))return e;do{if(cs(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&$f(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){const h=Math.abs(r-e.y)/(i-e.x);so(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Xm(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Xm(n,t){return Le(n.prev,n,t.prev)<0&&Le(t.next,n,n.next)<0}function qm(n,t,e,i){let r=n;do r.z===0&&(r.z=zl(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Ym(r)}function Ym(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function zl(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function jm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function $f(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function Os(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&$f(n,t,e,i,r,s,o,a)}function Zm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Km(n,t)&&(so(n,t)&&so(t,n)&&$m(n,t)&&(Le(n.prev,n,t.prev)||Le(n,t.prev,t))||cs(n,t)&&Le(n.prev,n,n.next)>0&&Le(t.prev,t,t.next)>0)}function Le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function cs(n,t){return n.x===t.x&&n.y===t.y}function Jf(n,t,e,i){const r=ea(Le(n,t,e)),s=ea(Le(n,t,i)),o=ea(Le(e,i,n)),a=ea(Le(e,i,t));return!!(r!==s&&o!==a||r===0&&ta(n,e,t)||s===0&&ta(n,i,t)||o===0&&ta(e,n,i)||a===0&&ta(e,t,i))}function ta(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ea(n){return n>0?1:n<0?-1:0}function Km(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Jf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function so(n,t){return Le(n.prev,n,n.next)<0?Le(n,t,n.next)>=0&&Le(n,n.prev,t)>=0:Le(n,t,n.prev)<0||Le(n,n.next,t)<0}function $m(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Qf(n,t){const e=kl(n.i,n.x,n.y),i=kl(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Mh(n,t,e,i){const r=kl(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function oo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jm(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Qm{static triangulate(t,e,i=2){return Fm(t,e,i)}}class Wr{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return Wr.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];yh(t),Sh(i,t);let o=t.length;e.forEach(yh);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,Sh(i,e[l]);const a=Qm.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function yh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Sh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ya extends ue{constructor(t=new _u([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Vt(r,3)),this.setAttribute("uv",new Vt(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:t0;let M,v=!1,b,T,A,R;p&&(M=p.getSpacedPoints(u),v=!0,f=!1,b=p.computeFrenetFrames(u,!1),T=new P,A=new P,R=new P),f||(m=0,d=0,g=0,x=0);const S=a.extractPoints(c);let y=S.shape;const I=S.holes;if(!Wr.isClockWise(y)){y=y.reverse();for(let tt=0,$=I.length;tt<$;tt++){const Y=I[tt];Wr.isClockWise(Y)&&(I[tt]=Y.reverse())}}function O(tt){const Y=10000000000000001e-36;let j=tt[0];for(let ut=1;ut<=tt.length;ut++){const nt=ut%tt.length,ht=tt[nt],kt=ht.x-j.x,Wt=ht.y-j.y,C=kt*kt+Wt*Wt,E=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(j.x),Math.abs(j.y)),z=Y*E*E;if(C<=z){tt.splice(nt,1),ut--;continue}j=ht}}O(y),I.forEach(O);const L=I.length,V=y;for(let tt=0;tt<L;tt++){const $=I[tt];y=y.concat($)}function k(tt,$,Y){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector($,Y)}const K=y.length;function H(tt,$,Y){let j,ut,nt;const ht=tt.x-$.x,kt=tt.y-$.y,Wt=Y.x-tt.x,C=Y.y-tt.y,E=ht*ht+kt*kt,z=ht*C-kt*Wt;if(Math.abs(z)>Number.EPSILON){const X=Math.sqrt(E),et=Math.sqrt(Wt*Wt+C*C),q=$.x-kt/X,Lt=$.y+ht/X,ft=Y.x-C/et,Tt=Y.y+Wt/et,At=((ft-q)*C-(Tt-Lt)*Wt)/(ht*C-kt*Wt);j=q+ht*At-tt.x,ut=Lt+kt*At-tt.y;const st=j*j+ut*ut;if(st<=2)return new it(j,ut);nt=Math.sqrt(st/2)}else{let X=!1;ht>Number.EPSILON?Wt>Number.EPSILON&&(X=!0):ht<-Number.EPSILON?Wt<-Number.EPSILON&&(X=!0):Math.sign(kt)===Math.sign(C)&&(X=!0),X?(j=-kt,ut=ht,nt=Math.sqrt(E)):(j=ht,ut=kt,nt=Math.sqrt(E/2))}return new it(j/nt,ut/nt)}const ct=[];for(let tt=0,$=V.length,Y=$-1,j=tt+1;tt<$;tt++,Y++,j++)Y===$&&(Y=0),j===$&&(j=0),ct[tt]=H(V[tt],V[Y],V[j]);const dt=[];let xt,Gt=ct.concat();for(let tt=0,$=L;tt<$;tt++){const Y=I[tt];xt=[];for(let j=0,ut=Y.length,nt=ut-1,ht=j+1;j<ut;j++,nt++,ht++)nt===ut&&(nt=0),ht===ut&&(ht=0),xt[j]=H(Y[j],Y[nt],Y[ht]);dt.push(xt),Gt=Gt.concat(xt)}let Jt;if(m===0)Jt=Wr.triangulateShape(V,I);else{const tt=[],$=[];for(let Y=0;Y<m;Y++){const j=Y/m,ut=d*Math.cos(j*Math.PI/2),nt=g*Math.sin(j*Math.PI/2)+x;for(let ht=0,kt=V.length;ht<kt;ht++){const Wt=k(V[ht],ct[ht],nt);Pt(Wt.x,Wt.y,-ut),j===0&&tt.push(Wt)}for(let ht=0,kt=L;ht<kt;ht++){const Wt=I[ht];xt=dt[ht];const C=[];for(let E=0,z=Wt.length;E<z;E++){const X=k(Wt[E],xt[E],nt);Pt(X.x,X.y,-ut),j===0&&C.push(X)}j===0&&$.push(C)}}Jt=Wr.triangulateShape(tt,$)}const ee=Jt.length,Qt=g+x;for(let tt=0;tt<K;tt++){const $=f?k(y[tt],Gt[tt],Qt):y[tt];v?(A.copy(b.normals[0]).multiplyScalar($.x),T.copy(b.binormals[0]).multiplyScalar($.y),R.copy(M[0]).add(A).add(T),Pt(R.x,R.y,R.z)):Pt($.x,$.y,0)}for(let tt=1;tt<=u;tt++)for(let $=0;$<K;$++){const Y=f?k(y[$],Gt[$],Qt):y[$];v?(A.copy(b.normals[tt]).multiplyScalar(Y.x),T.copy(b.binormals[tt]).multiplyScalar(Y.y),R.copy(M[tt]).add(A).add(T),Pt(R.x,R.y,R.z)):Pt(Y.x,Y.y,h/u*tt)}for(let tt=m-1;tt>=0;tt--){const $=tt/m,Y=d*Math.cos($*Math.PI/2),j=g*Math.sin($*Math.PI/2)+x;for(let ut=0,nt=V.length;ut<nt;ut++){const ht=k(V[ut],ct[ut],j);Pt(ht.x,ht.y,h+Y)}for(let ut=0,nt=I.length;ut<nt;ut++){const ht=I[ut];xt=dt[ut];for(let kt=0,Wt=ht.length;kt<Wt;kt++){const C=k(ht[kt],xt[kt],j);v?Pt(C.x,C.y+M[u-1].y,M[u-1].x+Y):Pt(C.x,C.y,h+Y)}}}Z(),Q();function Z(){const tt=r.length/3;if(f){let $=0,Y=K*$;for(let j=0;j<ee;j++){const ut=Jt[j];Et(ut[2]+Y,ut[1]+Y,ut[0]+Y)}$=u+m*2,Y=K*$;for(let j=0;j<ee;j++){const ut=Jt[j];Et(ut[0]+Y,ut[1]+Y,ut[2]+Y)}}else{for(let $=0;$<ee;$++){const Y=Jt[$];Et(Y[2],Y[1],Y[0])}for(let $=0;$<ee;$++){const Y=Jt[$];Et(Y[0]+K*u,Y[1]+K*u,Y[2]+K*u)}}i.addGroup(tt,r.length/3-tt,0)}function Q(){const tt=r.length/3;let $=0;yt(V,$),$+=V.length;for(let Y=0,j=I.length;Y<j;Y++){const ut=I[Y];yt(ut,$),$+=ut.length}i.addGroup(tt,r.length/3-tt,1)}function yt(tt,$){let Y=tt.length;for(;--Y>=0;){const j=Y;let ut=Y-1;ut<0&&(ut=tt.length-1);for(let nt=0,ht=u+m*2;nt<ht;nt++){const kt=K*nt,Wt=K*(nt+1),C=$+j+kt,E=$+ut+kt,z=$+ut+Wt,X=$+j+Wt;Kt(C,E,z,X)}}}function Pt(tt,$,Y){l.push(tt),l.push($),l.push(Y)}function Et(tt,$,Y){he(tt),he($),he(Y);const j=r.length/3,ut=_.generateTopUV(i,r,j-3,j-2,j-1);D(ut[0]),D(ut[1]),D(ut[2])}function Kt(tt,$,Y,j){he(tt),he($),he(j),he($),he(Y),he(j);const ut=r.length/3,nt=_.generateSideWallUV(i,r,ut-6,ut-3,ut-2,ut-1);D(nt[0]),D(nt[1]),D(nt[3]),D(nt[1]),D(nt[2]),D(nt[3])}function he(tt){r.push(l[tt*3+0]),r.push(l[tt*3+1]),r.push(l[tt*3+2])}function D(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return e0(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Ia[r.type]().fromJSON(r)),new Ya(i,t.options)}}const t0={generateTopUV:function(n,t,e,i,r){const s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],u=t[r*3+1];return[new it(s,o),new it(a,l),new it(c,u)]},generateSideWallUV:function(n,t,e,i,r,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],x=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-h),new it(f,1-g),new it(x,1-p)]:[new it(a,1-l),new it(u,1-h),new it(d,1-g),new it(m,1-p)]}};function e0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class vu extends ue{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Zt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/e,h=new P,f=new it,d=new P,g=new P,x=new P;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=e;_++){const M=i+_*u*r,v=Math.sin(M),b=Math.cos(M);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*v,h.y=t[T].y,h.z=t[T].x*b,o.push(h.x,h.y,h.z),f.x=_/e,f.y=T/(t.length-1),a.push(f.x,f.y);const A=l[3*T+0]*v,R=l[3*T+1],S=l[3*T+0]*b;c.push(A,R,S)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){const v=M+_*t.length,b=v,T=v+t.length,A=v+t.length+1,R=v+1;s.push(b,T,R),s.push(A,R,T)}this.setIndex(s),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vu(t.points,t.segments,t.phiStart,t.phiLength)}}class Ie extends ue{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){const _=p*f-o;for(let M=0;M<c;M++){const v=M*h-s;g.push(v,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const M=_+c*p,v=_+c*(p+1),b=_+1+c*(p+1),T=_+1+c*p;d.push(M,v,T),d.push(v,b,T)}this.setIndex(d),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.width,t.height,t.widthSegments,t.heightSegments)}}class vi extends ue{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new P,f=new P,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const _=[],M=p/i;let v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){const T=b/e;h.x=-t*Math.cos(r+T*s)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(r+T*s)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(T+v,1-M),_.push(c++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){const M=u[p][_+1],v=u[p][_],b=u[p+1][_],T=u[p+1][_+1];(p!==0||o>0)&&d.push(M,v,T),(p!==i-1||l<Math.PI)&&d.push(v,b,T)}this.setIndex(d),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pr extends ue{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new P,h=new P,f=new P;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){const x=g/r*s,m=d/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){const x=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,_=(r+1)*d+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ds extends ue{constructor(t=new Mo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,l=new P,c=new it;let u=new P;const h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function x(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),_(),p()}function m(M){u=t.getPointAt(M/e,u);const v=o.normals[M],b=o.binormals[M];for(let T=0;T<=r;T++){const A=T/r*Math.PI*2,R=Math.sin(A),S=-Math.cos(A);l.x=S*v.x+R*b.x,l.y=S*v.y+R*b.y,l.z=S*v.z+R*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let v=1;v<=r;v++){const b=(r+1)*(M-1)+(v-1),T=(r+1)*M+(v-1),A=(r+1)*M+v,R=(r+1)*(M-1)+v;g.push(b,T,R),g.push(T,A,R)}}function _(){for(let M=0;M<=e;M++)for(let v=0;v<=r;v++)c.x=M/e,c.y=v/r,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ds(new Ia[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ve extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lf,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class n0 extends ve{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class i0 extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class r0 extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Uc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class s0{constructor(t,e,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const o0=new s0;class Mu{constructor(t){this.manager=t!==void 0?t:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Mu.DEFAULT_MATERIAL_NAME="__DEFAULT";const kr=new WeakMap;class a0 extends Mu{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Uc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let h=kr.get(o);h===void 0&&(h=[],kr.set(o,h)),h.push({onLoad:e,onError:r})}return o}const a=no("img");function l(){u(),e&&e(this);const h=kr.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}kr.delete(this),s.manager.itemEnd(t)}function c(h){u(),r&&r(h),Uc.remove(`image:${t}`);const f=kr.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(h)}kr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Uc.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class yo extends Mu{constructor(t){super(t)}load(t,e,i,r){const s=new Ze,o=new a0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}}class ja extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class td extends ja{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Nc=new $t,Eh=new P,bh=new P;class yu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lu,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eh),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),Nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class c0 extends yu{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=os*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class l0 extends ja{constructor(t,e,i=0,r=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new c0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const wh=new $t,Cs=new P,Fc=new P;class u0 extends yu{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Cs.setFromMatrixPosition(t.matrixWorld),i.position.copy(Cs),Fc.copy(i.position),Fc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Fc),i.updateMatrixWorld(),r.makeTranslation(-Cs.x,-Cs.y,-Cs.z),wh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh,i.coordinateSystem,i.reversedDepth)}}class So extends ja{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new u0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ed extends Hf{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class h0 extends yu{constructor(){super(new ed(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class f0 extends ja{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new h0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class d0 extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Th(n,t,e,i){const r=p0(i);switch(e){case Rf:return n*t;case nu:return n*t/r.components*r.byteLength;case iu:return n*t/r.components*r.byteLength;case Pf:return n*t*2/r.components*r.byteLength;case ru:return n*t*2/r.components*r.byteLength;case Cf:return n*t*3/r.components*r.byteLength;case Vn:return n*t*4/r.components*r.byteLength;case su:return n*t*4/r.components*r.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ul:case fl:return Math.max(n,16)*Math.max(t,8)/4;case ll:case hl:return Math.max(n,8)*Math.max(t,8)/2;case dl:case pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Ll:case Il:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Dl:case Ul:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Nl:case Fl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p0(n){switch(n){case ni:case bf:return{byteLength:1,components:1};case Js:case wf:case hs:return{byteLength:2,components:1};case tu:case eu:return{byteLength:2,components:4};case xr:case Ql:case Jn:return{byteLength:4,components:1};case Tf:case Af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jl);function nd(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function m0(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var g0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S0=`#ifdef USE_AOMAP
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
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C0=`#ifdef USE_IRIDESCENCE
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
#endif`,P0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,z0=`#define PI 3.141592653589793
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
} // validated`,k0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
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
#endif`,pg=`struct PhysicalMaterial {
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t1=`float getShadowMask() {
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
}`,e1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,s1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const m1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g1=`uniform sampler2D t2D;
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`#include <common>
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
}`,S1=`#if DEPTH_PACKING == 3200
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
}`,E1=`#define DISTANCE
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
}`,b1=`#define DISTANCE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`uniform float scale;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 diffuse;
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
}`,L1=`#define LAMBERT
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
}`,I1=`#define LAMBERT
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
}`,D1=`#define MATCAP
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
}`,U1=`#define MATCAP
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
}`,N1=`#define NORMAL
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
}`,F1=`#define NORMAL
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
}`,O1=`#define PHONG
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
}`,B1=`#define PHONG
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
}`,z1=`#define STANDARD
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
}`,k1=`#define STANDARD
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
}`,H1=`#define TOON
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
}`,V1=`#define TOON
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
}`,G1=`uniform float size;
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,q1=`uniform vec3 color;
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
}`,Y1=`uniform float rotation;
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
}`,j1=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:g0,alphahash_pars_fragment:x0,alphamap_fragment:_0,alphamap_pars_fragment:v0,alphatest_fragment:M0,alphatest_pars_fragment:y0,aomap_fragment:S0,aomap_pars_fragment:E0,batching_pars_vertex:b0,batching_vertex:w0,begin_vertex:T0,beginnormal_vertex:A0,bsdfs:R0,iridescence_fragment:C0,bumpmap_pars_fragment:P0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:I0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:U0,color_fragment:N0,color_pars_fragment:F0,color_pars_vertex:O0,color_vertex:B0,common:z0,cube_uv_reflection_fragment:k0,defaultnormal_vertex:H0,displacementmap_pars_vertex:V0,displacementmap_vertex:G0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:q0,colorspace_pars_fragment:Y0,envmap_fragment:j0,envmap_common_pars_fragment:Z0,envmap_pars_fragment:K0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:cg,envmap_vertex:J0,fog_vertex:Q0,fog_pars_vertex:tg,fog_fragment:eg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:rg,lights_lambert_fragment:sg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:lg,lights_toon_pars_fragment:ug,lights_phong_fragment:hg,lights_phong_pars_fragment:fg,lights_physical_fragment:dg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:yg,map_fragment:Sg,map_pars_fragment:Eg,map_particle_fragment:bg,map_particle_pars_fragment:wg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Rg,morphcolor_vertex:Cg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Lg,morphtarget_vertex:Ig,normal_fragment_begin:Dg,normal_fragment_maps:Ug,normal_pars_fragment:Ng,normal_pars_vertex:Fg,normal_vertex:Og,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Vg,opaque_fragment:Gg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:qg,dithering_fragment:Yg,dithering_pars_fragment:jg,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Jg,shadowmap_vertex:Qg,shadowmask_pars_fragment:t1,skinbase_vertex:e1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:r1,specularmap_fragment:s1,specularmap_pars_fragment:o1,tonemapping_fragment:a1,tonemapping_pars_fragment:c1,transmission_fragment:l1,transmission_pars_fragment:u1,uv_pars_fragment:h1,uv_pars_vertex:f1,uv_vertex:d1,worldpos_vertex:p1,background_vert:m1,background_frag:g1,backgroundCube_vert:x1,backgroundCube_frag:_1,cube_vert:v1,cube_frag:M1,depth_vert:y1,depth_frag:S1,distanceRGBA_vert:E1,distanceRGBA_frag:b1,equirect_vert:w1,equirect_frag:T1,linedashed_vert:A1,linedashed_frag:R1,meshbasic_vert:C1,meshbasic_frag:P1,meshlambert_vert:L1,meshlambert_frag:I1,meshmatcap_vert:D1,meshmatcap_frag:U1,meshnormal_vert:N1,meshnormal_frag:F1,meshphong_vert:O1,meshphong_frag:B1,meshphysical_vert:z1,meshphysical_frag:k1,meshtoon_vert:H1,meshtoon_frag:V1,points_vert:G1,points_frag:W1,shadow_vert:X1,shadow_frag:q1,sprite_vert:Y1,sprite_frag:j1},mt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Yn={basic:{uniforms:an([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:an([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:an([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:an([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:an([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:an([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:an([mt.points,mt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:an([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:an([mt.common,mt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:an([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:an([mt.sprite,mt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:an([mt.common,mt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:an([mt.lights,mt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Yn.physical={uniforms:an([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const na={r:0,b:0,g:0},qi=new Nn,Z1=new $t;function K1(n,t,e,i,r,s,o){const a=new Ot(0);let l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const b=g(M);b===null?p(a,l):b&&b.isColor&&(p(b,1),v=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,v){const b=g(v);b&&(b.isCubeTexture||b.mapping===Va)?(u===void 0&&(u=new Mt(new Fn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:as(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),qi.copy(v.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(qi)),u.material.toneMapped=oe.getTransfer(b.colorSpace)!==_e,(h!==b||f!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Mt(new Ie(2,2),new nn({name:"BackgroundMaterial",uniforms:as(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=oe.getTransfer(b.colorSpace)!==_e,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(na,zf(n)),i.buffers.color.setClear(na.r,na.g,na.b,v,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m,dispose:_}}function $1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(y,I,U,O,L){let V=!1;const k=h(O,U,I);s!==k&&(s=k,c(s.object)),V=d(y,O,U,L),V&&g(y,O,U,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(y,I,U,O),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,I,U){const O=U.wireframe===!0;let L=i[y.id];L===void 0&&(L={},i[y.id]=L);let V=L[I.id];V===void 0&&(V={},L[I.id]=V);let k=V[O];return k===void 0&&(k=f(l()),V[O]=k),k}function f(y){const I=[],U=[],O=[];for(let L=0;L<e;L++)I[L]=0,U[L]=0,O[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,I,U,O){const L=s.attributes,V=I.attributes;let k=0;const K=U.getAttributes();for(const H in K)if(K[H].location>=0){const dt=L[H];let xt=V[H];if(xt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(xt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(xt=y.instanceColor)),dt===void 0||dt.attribute!==xt||xt&&dt.data!==xt.data)return!0;k++}return s.attributesNum!==k||s.index!==O}function g(y,I,U,O){const L={},V=I.attributes;let k=0;const K=U.getAttributes();for(const H in K)if(K[H].location>=0){let dt=V[H];dt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(dt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(dt=y.instanceColor));const xt={};xt.attribute=dt,dt&&dt.data&&(xt.data=dt.data),L[H]=xt,k++}s.attributes=L,s.attributesNum=k,s.index=O}function x(){const y=s.newAttributes;for(let I=0,U=y.length;I<U;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){const U=s.newAttributes,O=s.enabledAttributes,L=s.attributeDivisors;U[y]=1,O[y]===0&&(n.enableVertexAttribArray(y),O[y]=1),L[y]!==I&&(n.vertexAttribDivisor(y,I),L[y]=I)}function _(){const y=s.newAttributes,I=s.enabledAttributes;for(let U=0,O=I.length;U<O;U++)I[U]!==y[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function M(y,I,U,O,L,V,k){k===!0?n.vertexAttribIPointer(y,I,U,L,V):n.vertexAttribPointer(y,I,U,O,L,V)}function v(y,I,U,O){x();const L=O.attributes,V=U.getAttributes(),k=I.defaultAttributeValues;for(const K in V){const H=V[K];if(H.location>=0){let ct=L[K];if(ct===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),ct!==void 0){const dt=ct.normalized,xt=ct.itemSize,Gt=t.get(ct);if(Gt===void 0)continue;const Jt=Gt.buffer,ee=Gt.type,Qt=Gt.bytesPerElement,Z=ee===n.INT||ee===n.UNSIGNED_INT||ct.gpuType===Ql;if(ct.isInterleavedBufferAttribute){const Q=ct.data,yt=Q.stride,Pt=ct.offset;if(Q.isInstancedInterleavedBuffer){for(let Et=0;Et<H.locationSize;Et++)p(H.location+Et,Q.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Et=0;Et<H.locationSize;Et++)m(H.location+Et);n.bindBuffer(n.ARRAY_BUFFER,Jt);for(let Et=0;Et<H.locationSize;Et++)M(H.location+Et,xt/H.locationSize,ee,dt,yt*Qt,(Pt+xt/H.locationSize*Et)*Qt,Z)}else{if(ct.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)p(H.location+Q,ct.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Q=0;Q<H.locationSize;Q++)m(H.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Jt);for(let Q=0;Q<H.locationSize;Q++)M(H.location+Q,xt/H.locationSize,ee,dt,xt*Qt,xt/H.locationSize*Q*Qt,Z)}}else if(k!==void 0){const dt=k[K];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(H.location,dt);break;case 3:n.vertexAttrib3fv(H.location,dt);break;case 4:n.vertexAttrib4fv(H.location,dt);break;default:n.vertexAttrib1fv(H.location,dt)}}}}_()}function b(){R();for(const y in i){const I=i[y];for(const U in I){const O=I[U];for(const L in O)u(O[L].object),delete O[L];delete I[U]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;const I=i[y.id];for(const U in I){const O=I[U];for(const L in O)u(O[L].object),delete O[L];delete I[U]}delete i[y.id]}function A(y){for(const I in i){const U=i[I];if(U[y.id]===void 0)continue;const O=U[y.id];for(const L in O)u(O[L].object),delete O[L];delete U[y.id]}}function R(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function J1(n,t,e){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,i,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Q1(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Vn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ni&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Jn&&!R)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:b,maxSamples:T}}function tx(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Ai,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const _=s?0:i,M=_*4;let v=p.clippingState||null;l.value=v,v=u(g,f,M,d);for(let b=0;b!==M;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function ex(n){let t=new WeakMap;function e(o,a){return a===ol?o.mapping=is:a===al&&(o.mapping=rs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ol||a===al)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new mm(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Xr=4,Ah=[.125,.215,.35,.446,.526,.582],tr=20,Oc=new ed,Rh=new Ot;let Bc=null,zc=0,kc=0,Hc=!1;const Ji=(1+Math.sqrt(5))/2,Hr=1/Ji,Ch=[new P(-Ji,Hr,0),new P(Ji,Hr,0),new P(-Hr,0,Ji),new P(Hr,0,Ji),new P(0,Ji,-Hr),new P(0,Ji,Hr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],nx=new P;class Hl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:o=256,position:a=nx}=s;Bc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bc,zc,kc),this._renderer.xr.enabled=Hc,t.scissorTest=!1,ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:hs,format:Vn,colorSpace:ss,depthBuffer:!1},r=Ph(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ph(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ix(s)),this._blurMaterial=rx(s,t,e)}return r}_compileMaterial(t){const e=new Mt(this._lodPlanes[0],t);this._renderer.compile(e,Oc)}_sceneToCubeUV(t,e,i,r,s){const l=new cn(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Rh),h.toneMapping=Di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const x=new le({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Mt(new Fn,x);let p=!1;const _=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(Rh),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[M],s.y,s.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[M]));const b=this._cubeSize;ia(r,v*b,M>2?b:0,b,b),h.setRenderTarget(r),p&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=_}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===is||t.mapping===rs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;ia(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Oc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ch[(r-s-1)%Ch.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Mt(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*tr-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):tr;m>tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${tr}`);const p=[];let _=0;for(let A=0;A<tr;++A){const R=A/x,S=Math.exp(-R*R/2);p.push(S),A===0?_+=S:A<m&&(_+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const v=this._sizeLods[r],b=3*v*(r>M-Xr?r-M+Xr:0),T=4*(this._cubeSize-v);ia(e,b,T,3*v,2*v),l.setRenderTarget(e),l.render(h,Oc)}}function ix(n){const t=[],e=[],i=[];let r=n;const s=n-Xr+1+Ah.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Xr?l=Ah[o-n+Xr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,R=T>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];_.set(S,x*g*T),M.set(f,m*g*T);const y=[T,T,T,T,T,T];v.set(y,p*g*T)}const b=new ue;b.setAttribute("position",new en(_,x)),b.setAttribute("uv",new en(M,m)),b.setAttribute("faceIndex",new en(v,p)),t.push(b),r>Xr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ph(n,t,e){const i=new ii(n,t,e);return i.texture.mapping=Va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ia(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function rx(n,t,e){const i=new Float32Array(tr),r=new P(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Su(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Lh(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Ih(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Su(){return`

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
	`}function sx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===ol||l===al,u=l===is||l===rs;if(c||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Hl(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(e===null&&(e=new Hl(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function ox(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&io("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ax(n,t,e,i){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,g=h.attributes.position;let x=0;if(d!==null){const _=d.array;x=d.version;for(let M=0,v=_.length;M<v;M+=3){const b=_[M+0],T=_[M+1],A=_[M+2];f.push(b,T,T,A,A,b)}}else if(g!==void 0){const _=g.array;x=g.version;for(let M=0,v=_.length/3-1;M<v;M+=3){const b=M+0,T=M+1,A=M+2;f.push(b,T,T,A,A,b)}}else return;const m=new(Df(f)?Bf:Of)(f,1);m.version=x;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function cx(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function h(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function lx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function ux(n,t,e){const i=new WeakMap,r=new pe;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let S=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const T=new Float32Array(v*b*4*h),A=new Uf(T,v,b,h);A.type=Jn,A.needsUpdate=!0;const R=M*4;for(let y=0;y<h;y++){const I=m[y],U=p[y],O=_[y],L=v*b*4*y;for(let V=0;V<I.count;V++){const k=V*R;d===!0&&(r.fromBufferAttribute(I,V),T[L+k+0]=r.x,T[L+k+1]=r.y,T[L+k+2]=r.z,T[L+k+3]=0),g===!0&&(r.fromBufferAttribute(U,V),T[L+k+4]=r.x,T[L+k+5]=r.y,T[L+k+6]=r.z,T[L+k+7]=0),x===!0&&(r.fromBufferAttribute(O,V),T[L+k+8]=r.x,T[L+k+9]=r.y,T[L+k+10]=r.z,T[L+k+11]=O.itemSize===4?r.w:1)}}f={count:h,texture:A,size:new it(v,b)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function hx(n,t,e,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const id=new Ze,Dh=new hu(1,1),rd=new Uf,sd=new Qp,od=new Vf,Uh=[],Nh=[],Fh=new Float32Array(16),Oh=new Float32Array(9),Bh=new Float32Array(4);function ps(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=Uh[r];if(s===void 0&&(s=new Float32Array(r),Uh[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Za(n,t){let e=Nh[t];e===void 0&&(e=new Int32Array(t),Nh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function fx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function dx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function px(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function mx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function gx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Bh.set(i),n.uniformMatrix2fv(this.addr,!1,Bh),We(e,i)}}function xx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Oh.set(i),n.uniformMatrix3fv(this.addr,!1,Oh),We(e,i)}}function _x(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Fh.set(i),n.uniformMatrix4fv(this.addr,!1,Fh),We(e,i)}}function vx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Mx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function Sx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function Ex(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function bx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function wx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function Tx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function Ax(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Dh.compareFunction=If,s=Dh):s=id,e.setTexture2D(t||s,r)}function Rx(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||sd,r)}function Cx(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||od,r)}function Px(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||rd,r)}function Lx(n){switch(n){case 5126:return fx;case 35664:return dx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return _x;case 5124:case 35670:return vx;case 35667:case 35671:return Mx;case 35668:case 35672:return yx;case 35669:case 35673:return Sx;case 5125:return Ex;case 36294:return bx;case 36295:return wx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Px}}function Ix(n,t){n.uniform1fv(this.addr,t)}function Dx(n,t){const e=ps(t,this.size,2);n.uniform2fv(this.addr,e)}function Ux(n,t){const e=ps(t,this.size,3);n.uniform3fv(this.addr,e)}function Nx(n,t){const e=ps(t,this.size,4);n.uniform4fv(this.addr,e)}function Fx(n,t){const e=ps(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ox(n,t){const e=ps(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Bx(n,t){const e=ps(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function zx(n,t){n.uniform1iv(this.addr,t)}function kx(n,t){n.uniform2iv(this.addr,t)}function Hx(n,t){n.uniform3iv(this.addr,t)}function Vx(n,t){n.uniform4iv(this.addr,t)}function Gx(n,t){n.uniform1uiv(this.addr,t)}function Wx(n,t){n.uniform2uiv(this.addr,t)}function Xx(n,t){n.uniform3uiv(this.addr,t)}function qx(n,t){n.uniform4uiv(this.addr,t)}function Yx(n,t,e){const i=this.cache,r=t.length,s=Za(e,r);Ge(i,s)||(n.uniform1iv(this.addr,s),We(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||id,s[o])}function jx(n,t,e){const i=this.cache,r=t.length,s=Za(e,r);Ge(i,s)||(n.uniform1iv(this.addr,s),We(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||sd,s[o])}function Zx(n,t,e){const i=this.cache,r=t.length,s=Za(e,r);Ge(i,s)||(n.uniform1iv(this.addr,s),We(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||od,s[o])}function Kx(n,t,e){const i=this.cache,r=t.length,s=Za(e,r);Ge(i,s)||(n.uniform1iv(this.addr,s),We(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||rd,s[o])}function $x(n){switch(n){case 5126:return Ix;case 35664:return Dx;case 35665:return Ux;case 35666:return Nx;case 35674:return Fx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return zx;case 35667:case 35671:return kx;case 35668:case 35672:return Hx;case 35669:case 35673:return Vx;case 5125:return Gx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Kx}}class Jx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lx(e.type)}}class Qx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$x(e.type)}}class t_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const Vc=/(\w+)(\])?(\[|\.)?/g;function zh(n,t){n.seq.push(t),n.map[t.id]=t}function e_(n,t,e){const i=n.name,r=i.length;for(Vc.lastIndex=0;;){const s=Vc.exec(i),o=Vc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){zh(e,c===void 0?new Jx(a,n,t):new Qx(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new t_(a),zh(e,h)),e=h}}}class _a{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);e_(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function kh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const n_=37297;let i_=0;function r_(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Hh=new Yt;function s_(n){oe._getMatrix(Hh,oe.workingColorSpace,n);const t=`mat3( ${Hh.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Aa:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Vh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+r_(n.getShaderSource(t),a)}else return s}function o_(n,t){const e=s_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function a_(n,t){let e;switch(t){case fp:e="Linear";break;case dp:e="Reinhard";break;case pp:e="Cineon";break;case mp:e="ACESFilmic";break;case xp:e="AgX";break;case _p:e="Neutral";break;case gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ra=new P;function c_(){oe.getLuminanceCoefficients(ra);const n=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function u_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function h_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Bs(n){return n!==""}function Gh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(n){return n.replace(f_,p_)}const d_=new Map;function p_(n,t){let e=jt[t];if(e===void 0){const i=d_.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Vl(e)}const m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(n){return n.replace(m_,g_)}function g_(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function qh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function x_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function __(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case is:case rs:t="ENVMAP_TYPE_CUBE";break;case Va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===rs&&(t="ENVMAP_MODE_REFRACTION"),t}function M_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sf:t="ENVMAP_BLENDING_MULTIPLY";break;case up:t="ENVMAP_BLENDING_MIX";break;case hp:t="ENVMAP_BLENDING_ADD";break}return t}function y_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function S_(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=x_(e),c=__(e),u=v_(e),h=M_(e),f=y_(e),d=l_(e),g=u_(s),x=r.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),p.length>0&&(p+=`
`)):(m=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),p=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?jt.tonemapping_pars_fragment:"",e.toneMapping!==Di?a_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,o_("linearToOutputTexel",e.outputColorSpace),c_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),o=Vl(o),o=Gh(o,e),o=Wh(o,e),a=Vl(a),a=Gh(a,e),a=Wh(a,e),o=Xh(o),a=Xh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=_+m+o,v=_+p+a,b=kh(r,r.VERTEX_SHADER,M),T=kh(r,r.FRAGMENT_SHADER,v);r.attachShader(x,b),r.attachShader(x,T),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(I){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(x)||"",O=r.getShaderInfoLog(b)||"",L=r.getShaderInfoLog(T)||"",V=U.trim(),k=O.trim(),K=L.trim();let H=!0,ct=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,b,T);else{const dt=Vh(r,b,"vertex"),xt=Vh(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+dt+`
`+xt)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||K==="")&&(ct=!1);ct&&(I.diagnostics={runnable:H,programLog:V,vertexShader:{log:k,prefix:m},fragmentShader:{log:K,prefix:p}})}r.deleteShader(b),r.deleteShader(T),R=new _a(r,x),S=h_(r,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,n_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}let E_=0;class b_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new w_(t),e.set(t,i)),i}}class w_{constructor(t){this.id=E_++,this.code=t,this.usedTimes=0}}function T_(n,t,e,i,r,s,o){const a=new Nf,l=new b_,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,I,U,O){const L=U.fog,V=O.geometry,k=S.isMeshStandardMaterial?U.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),H=K&&K.mapping===Va?K.image.height:null,ct=g[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const dt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xt=dt!==void 0?dt.length:0;let Gt=0;V.morphAttributes.position!==void 0&&(Gt=1),V.morphAttributes.normal!==void 0&&(Gt=2),V.morphAttributes.color!==void 0&&(Gt=3);let Jt,ee,Qt,Z;if(ct){const fe=Yn[ct];Jt=fe.vertexShader,ee=fe.fragmentShader}else Jt=S.vertexShader,ee=S.fragmentShader,l.update(S),Qt=l.getVertexShaderID(S),Z=l.getFragmentShaderID(S);const Q=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),Pt=O.isInstancedMesh===!0,Et=O.isBatchedMesh===!0,Kt=!!S.map,he=!!S.matcap,D=!!K,tt=!!S.aoMap,$=!!S.lightMap,Y=!!S.bumpMap,j=!!S.normalMap,ut=!!S.displacementMap,nt=!!S.emissiveMap,ht=!!S.metalnessMap,kt=!!S.roughnessMap,Wt=S.anisotropy>0,C=S.clearcoat>0,E=S.dispersion>0,z=S.iridescence>0,X=S.sheen>0,et=S.transmission>0,q=Wt&&!!S.anisotropyMap,Lt=C&&!!S.clearcoatMap,ft=C&&!!S.clearcoatNormalMap,Tt=C&&!!S.clearcoatRoughnessMap,At=z&&!!S.iridescenceMap,st=z&&!!S.iridescenceThicknessMap,vt=X&&!!S.sheenColorMap,zt=X&&!!S.sheenRoughnessMap,It=!!S.specularMap,gt=!!S.specularColorMap,qt=!!S.specularIntensityMap,N=et&&!!S.transmissionMap,lt=et&&!!S.thicknessMap,pt=!!S.gradientMap,bt=!!S.alphaMap,ot=S.alphaTest>0,J=!!S.alphaHash,Rt=!!S.extensions;let Xt=Di;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xt=n.toneMapping);const Se={shaderID:ct,shaderType:S.type,shaderName:S.name,vertexShader:Jt,fragmentShader:ee,defines:S.defines,customVertexShaderID:Qt,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Et,batchingColor:Et&&O._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&O.instanceColor!==null,instancingMorph:Pt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ss,alphaToCoverage:!!S.alphaToCoverage,map:Kt,matcap:he,envMap:D,envMapMode:D&&K.mapping,envMapCubeUVHeight:H,aoMap:tt,lightMap:$,bumpMap:Y,normalMap:j,displacementMap:f&&ut,emissiveMap:nt,normalMapObjectSpace:j&&S.normalMapType===Sp,normalMapTangentSpace:j&&S.normalMapType===Lf,metalnessMap:ht,roughnessMap:kt,anisotropy:Wt,anisotropyMap:q,clearcoat:C,clearcoatMap:Lt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Tt,dispersion:E,iridescence:z,iridescenceMap:At,iridescenceThicknessMap:st,sheen:X,sheenColorMap:vt,sheenRoughnessMap:zt,specularMap:It,specularColorMap:gt,specularIntensityMap:qt,transmission:et,transmissionMap:N,thicknessMap:lt,gradientMap:pt,opaque:S.transparent===!1&&S.blending===$r&&S.alphaToCoverage===!1,alphaMap:bt,alphaTest:ot,alphaHash:J,combine:S.combine,mapUv:Kt&&x(S.map.channel),aoMapUv:tt&&x(S.aoMap.channel),lightMapUv:$&&x(S.lightMap.channel),bumpMapUv:Y&&x(S.bumpMap.channel),normalMapUv:j&&x(S.normalMap.channel),displacementMapUv:ut&&x(S.displacementMap.channel),emissiveMapUv:nt&&x(S.emissiveMap.channel),metalnessMapUv:ht&&x(S.metalnessMap.channel),roughnessMapUv:kt&&x(S.roughnessMap.channel),anisotropyMapUv:q&&x(S.anisotropyMap.channel),clearcoatMapUv:Lt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ft&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(S.sheenRoughnessMap.channel),specularMapUv:It&&x(S.specularMap.channel),specularColorMapUv:gt&&x(S.specularColorMap.channel),specularIntensityMapUv:qt&&x(S.specularIntensityMap.channel),transmissionMapUv:N&&x(S.transmissionMap.channel),thicknessMapUv:lt&&x(S.thicknessMap.channel),alphaMapUv:bt&&x(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(j||Wt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(Kt||bt),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:O.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Gt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Kt&&S.map.isVideoTexture===!0&&oe.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:nt&&S.emissiveMap.isVideoTexture===!0&&oe.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Oe,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Rt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&S.extensions.multiDraw===!0||Et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const I in S.defines)y.push(I),y.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(_(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function _(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const y=g[S.type];let I;if(y){const U=Yn[y];I=kf.clone(U.uniforms)}else I=S.uniforms;return I}function b(S,y){let I;for(let U=0,O=u.length;U<O;U++){const L=u[U];if(L.cacheKey===y){I=L,++I.usedTimes;break}}return I===void 0&&(I=new S_(n,y,S,s),u.push(I)),I}function T(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:R}}function A_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function R_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Yh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function jh(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(h,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function a(h,f,d,g,x,m){const p=o(h,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(h,f,d,g,x,m){const p=o(h,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||R_),i.length>1&&i.sort(f||Yh),r.length>1&&r.sort(f||Yh)}function u(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function C_(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new jh,n.set(i,[o])):r>=s.length?(o=new jh,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function P_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ot};break;case"SpotLight":e={position:new P,direction:new P,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function L_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let I_=0;function D_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function U_(n){const t=new P_,e=L_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const r=new P,s=new $t,o=new $t;function a(c){let u=0,h=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,M=0,v=0,b=0,T=0,A=0;c.sort(D_);for(let S=0,y=c.length;S<y;S++){const I=c[S],U=I.color,O=I.intensity,L=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*O,h+=U.g*O,f+=U.b*O;else if(I.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(I.sh.coefficients[k],O);A++}else if(I.isDirectionalLight){const k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const K=I.shadow,H=e.get(I);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=I.shadow.matrix,_++}i.directional[d]=k,d++}else if(I.isSpotLight){const k=t.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(U).multiplyScalar(O),k.distance=L,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,i.spot[x]=k;const K=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,K.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[x]=K.matrix,I.castShadow){const H=e.get(I);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=V,v++}x++}else if(I.isRectAreaLight){const k=t.get(I);k.color.copy(U).multiplyScalar(O),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=k,m++}else if(I.isPointLight){const k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){const K=I.shadow,H=e.get(I);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=k,g++}else if(I.isHemisphereLight){const k=t.get(I);k.skyColor.copy(I.color).multiplyScalar(O),k.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[p]=k,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==b||R.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=b,R.numLightProbes=A,i.version=I_++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0;const m=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const M=c[p];if(M.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(M.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Zh(n){const t=new U_(n),e=[],i=[];function r(u){c.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function N_(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Zh(n),t.set(r,[a])):s>=o.length?(a=new Zh(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const F_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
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
}`;function B_(n,t,e){let i=new lu;const r=new it,s=new it,o=new pe,a=new i0({depthPacking:yp}),l=new r0,c={},u=e.maxTextureSize,h={[Ni]:tn,[tn]:Ni,[Oe]:Oe},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:F_,fragmentShader:O_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ue;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Mt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let p=this.type;this.render=function(T,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ii),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=p!==di&&this.type===di,L=p===di&&this.type!==di;for(let V=0,k=T.length;V<k;V++){const K=T[V],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const ct=H.getFrameExtents();if(r.multiply(ct),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ct.x),r.x=s.x*ct.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ct.y),r.y=s.y*ct.y,H.mapSize.y=s.y)),H.map===null||O===!0||L===!0){const xt=this.type!==di?{minFilter:yn,magFilter:yn}:{};H.map!==null&&H.map.dispose(),H.map=new ii(r.x,r.y,xt),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const dt=H.getViewportCount();for(let xt=0;xt<dt;xt++){const Gt=H.getViewport(xt);o.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),U.viewport(o),H.updateMatrices(K,xt),i=H.getFrustum(),v(A,R,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===di&&_(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,I)};function _(T,A){const R=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ii(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,R,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,R,d,x,null)}function M(T,A,R,S){let y=null;const I=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)y=I;else if(y=R.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=y.uuid,O=A.uuid;let L=c[U];L===void 0&&(L={},c[U]=L);let V=L[O];V===void 0&&(V=y.clone(),L[O]=V,A.addEventListener("dispose",b)),y=V}if(y.visible=A.visible,y.wireframe=A.wireframe,S===di?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=n.properties.get(y);U.light=R}return y}function v(T,A,R,S,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===di)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const O=t.update(T),L=T.material;if(Array.isArray(L)){const V=O.groups;for(let k=0,K=V.length;k<K;k++){const H=V[k],ct=L[H.materialIndex];if(ct&&ct.visible){const dt=M(T,ct,S,y);T.onBeforeShadow(n,T,A,R,O,dt,H),n.renderBufferDirect(R,null,O,dt,T,H),T.onAfterShadow(n,T,A,R,O,dt,H)}}}else if(L.visible){const V=M(T,L,S,y);T.onBeforeShadow(n,T,A,R,O,V,null),n.renderBufferDirect(R,null,O,V,T,null),T.onAfterShadow(n,T,A,R,O,V,null)}}const U=T.children;for(let O=0,L=U.length;O<L;O++)v(U[O],A,R,S,y)}function b(T){T.target.removeEventListener("dispose",b);for(const R in c){const S=c[R],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const z_={[Qc]:tl,[el]:rl,[nl]:sl,[ns]:il,[tl]:Qc,[rl]:el,[sl]:nl,[il]:ns};function k_(n,t){function e(){let N=!1;const lt=new pe;let pt=null;const bt=new pe(0,0,0,0);return{setMask:function(ot){pt!==ot&&!N&&(n.colorMask(ot,ot,ot,ot),pt=ot)},setLocked:function(ot){N=ot},setClear:function(ot,J,Rt,Xt,Se){Se===!0&&(ot*=Xt,J*=Xt,Rt*=Xt),lt.set(ot,J,Rt,Xt),bt.equals(lt)===!1&&(n.clearColor(ot,J,Rt,Xt),bt.copy(lt))},reset:function(){N=!1,pt=null,bt.set(-1,0,0,0)}}}function i(){let N=!1,lt=!1,pt=null,bt=null,ot=null;return{setReversed:function(J){if(lt!==J){const Rt=t.get("EXT_clip_control");J?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),lt=J;const Xt=ot;ot=null,this.setClear(Xt)}},getReversed:function(){return lt},setTest:function(J){J?Q(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(J){pt!==J&&!N&&(n.depthMask(J),pt=J)},setFunc:function(J){if(lt&&(J=z_[J]),bt!==J){switch(J){case Qc:n.depthFunc(n.NEVER);break;case tl:n.depthFunc(n.ALWAYS);break;case el:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case nl:n.depthFunc(n.EQUAL);break;case il:n.depthFunc(n.GEQUAL);break;case rl:n.depthFunc(n.GREATER);break;case sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=J}},setLocked:function(J){N=J},setClear:function(J){ot!==J&&(lt&&(J=1-J),n.clearDepth(J),ot=J)},reset:function(){N=!1,pt=null,bt=null,ot=null,lt=!1}}}function r(){let N=!1,lt=null,pt=null,bt=null,ot=null,J=null,Rt=null,Xt=null,Se=null;return{setTest:function(fe){N||(fe?Q(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(fe){lt!==fe&&!N&&(n.stencilMask(fe),lt=fe)},setFunc:function(fe,oi,Gn){(pt!==fe||bt!==oi||ot!==Gn)&&(n.stencilFunc(fe,oi,Gn),pt=fe,bt=oi,ot=Gn)},setOp:function(fe,oi,Gn){(J!==fe||Rt!==oi||Xt!==Gn)&&(n.stencilOp(fe,oi,Gn),J=fe,Rt=oi,Xt=Gn)},setLocked:function(fe){N=fe},setClear:function(fe){Se!==fe&&(n.clearStencil(fe),Se=fe)},reset:function(){N=!1,lt=null,pt=null,bt=null,ot=null,J=null,Rt=null,Xt=null,Se=null}}}const s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,M=null,v=null,b=null,T=null,A=new Ot(0,0,0),R=0,S=!1,y=null,I=null,U=null,O=null,L=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,K=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=K>=2);let ct=null,dt={};const xt=n.getParameter(n.SCISSOR_BOX),Gt=n.getParameter(n.VIEWPORT),Jt=new pe().fromArray(xt),ee=new pe().fromArray(Gt);function Qt(N,lt,pt,bt){const ot=new Uint8Array(4),J=n.createTexture();n.bindTexture(N,J),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<pt;Rt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(lt+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return J}const Z={};Z[n.TEXTURE_2D]=Qt(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Qt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Qt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Qt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(ns),Y(!1),j(Bu),Q(n.CULL_FACE),tt(Ii);function Q(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function yt(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Pt(N,lt){return h[N]!==lt?(n.bindFramebuffer(N,lt),h[N]=lt,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=lt),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Et(N,lt){let pt=d,bt=!1;if(N){pt=f.get(lt),pt===void 0&&(pt=[],f.set(lt,pt));const ot=N.textures;if(pt.length!==ot.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let J=0,Rt=ot.length;J<Rt;J++)pt[J]=n.COLOR_ATTACHMENT0+J;pt.length=ot.length,bt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,bt=!0);bt&&n.drawBuffers(pt)}function Kt(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const he={[Qi]:n.FUNC_ADD,[Yd]:n.FUNC_SUBTRACT,[jd]:n.FUNC_REVERSE_SUBTRACT};he[Zd]=n.MIN,he[Kd]=n.MAX;const D={[$d]:n.ZERO,[Jd]:n.ONE,[Qd]:n.SRC_COLOR,[$c]:n.SRC_ALPHA,[sp]:n.SRC_ALPHA_SATURATE,[ip]:n.DST_COLOR,[ep]:n.DST_ALPHA,[tp]:n.ONE_MINUS_SRC_COLOR,[Jc]:n.ONE_MINUS_SRC_ALPHA,[rp]:n.ONE_MINUS_DST_COLOR,[np]:n.ONE_MINUS_DST_ALPHA,[op]:n.CONSTANT_COLOR,[ap]:n.ONE_MINUS_CONSTANT_COLOR,[cp]:n.CONSTANT_ALPHA,[lp]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(N,lt,pt,bt,ot,J,Rt,Xt,Se,fe){if(N===Ii){x===!0&&(yt(n.BLEND),x=!1);return}if(x===!1&&(Q(n.BLEND),x=!0),N!==qd){if(N!==m||fe!==S){if((p!==Qi||v!==Qi)&&(n.blendEquation(n.FUNC_ADD),p=Qi,v=Qi),fe)switch(N){case $r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Un:n.blendFunc(n.ONE,n.ONE);break;case zu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ku:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Un:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ku:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,M=null,b=null,T=null,A.set(0,0,0),R=0,m=N,S=fe}return}ot=ot||lt,J=J||pt,Rt=Rt||bt,(lt!==p||ot!==v)&&(n.blendEquationSeparate(he[lt],he[ot]),p=lt,v=ot),(pt!==_||bt!==M||J!==b||Rt!==T)&&(n.blendFuncSeparate(D[pt],D[bt],D[J],D[Rt]),_=pt,M=bt,b=J,T=Rt),(Xt.equals(A)===!1||Se!==R)&&(n.blendColor(Xt.r,Xt.g,Xt.b,Se),A.copy(Xt),R=Se),m=N,S=!1}function $(N,lt){N.side===Oe?yt(n.CULL_FACE):Q(n.CULL_FACE);let pt=N.side===tn;lt&&(pt=!pt),Y(pt),N.blending===$r&&N.transparent===!1?tt(Ii):tt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const bt=N.stencilWrite;a.setTest(bt),bt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(N){y!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),y=N)}function j(N){N!==Gd?(Q(n.CULL_FACE),N!==I&&(N===Bu?n.cullFace(n.BACK):N===Wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),I=N}function ut(N){N!==U&&(k&&n.lineWidth(N),U=N)}function nt(N,lt,pt){N?(Q(n.POLYGON_OFFSET_FILL),(O!==lt||L!==pt)&&(n.polygonOffset(lt,pt),O=lt,L=pt)):yt(n.POLYGON_OFFSET_FILL)}function ht(N){N?Q(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function kt(N){N===void 0&&(N=n.TEXTURE0+V-1),ct!==N&&(n.activeTexture(N),ct=N)}function Wt(N,lt,pt){pt===void 0&&(ct===null?pt=n.TEXTURE0+V-1:pt=ct);let bt=dt[pt];bt===void 0&&(bt={type:void 0,texture:void 0},dt[pt]=bt),(bt.type!==N||bt.texture!==lt)&&(ct!==pt&&(n.activeTexture(pt),ct=pt),n.bindTexture(N,lt||Z[N]),bt.type=N,bt.texture=lt)}function C(){const N=dt[ct];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(N){Jt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Jt.copy(N))}function zt(N){ee.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ee.copy(N))}function It(N,lt){let pt=c.get(lt);pt===void 0&&(pt=new WeakMap,c.set(lt,pt));let bt=pt.get(N);bt===void 0&&(bt=n.getUniformBlockIndex(lt,N.name),pt.set(N,bt))}function gt(N,lt){const bt=c.get(lt).get(N);l.get(lt)!==bt&&(n.uniformBlockBinding(lt,bt,N.__bindingPointIndex),l.set(lt,bt))}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ct=null,dt={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,M=null,v=null,b=null,T=null,A=new Ot(0,0,0),R=0,S=!1,y=null,I=null,U=null,O=null,L=null,Jt.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:yt,bindFramebuffer:Pt,drawBuffers:Et,useProgram:Kt,setBlending:tt,setMaterial:$,setFlipSided:Y,setCullFace:j,setLineWidth:ut,setPolygonOffset:nt,setScissorTest:ht,activeTexture:kt,bindTexture:Wt,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:z,texImage2D:At,texImage3D:st,updateUBOMapping:It,uniformBlockBinding:gt,texStorage2D:ft,texStorage3D:Tt,texSubImage2D:X,texSubImage3D:et,compressedTexSubImage2D:q,compressedTexSubImage3D:Lt,scissor:vt,viewport:zt,reset:qt}}function H_(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return d?new OffscreenCanvas(C,E):no("canvas")}function x(C,E,z){let X=1;const et=Wt(C);if((et.width>z||et.height>z)&&(X=z/Math.max(et.width,et.height)),X<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor(X*et.width),Lt=Math.floor(X*et.height);h===void 0&&(h=g(q,Lt));const ft=E?g(q,Lt):h;return ft.width=q,ft.height=Lt,ft.getContext("2d").drawImage(C,0,0,q,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+q+"x"+Lt+")."),ft}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,E,z,X,et=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=E;if(E===n.RED&&(z===n.FLOAT&&(q=n.R32F),z===n.HALF_FLOAT&&(q=n.R16F),z===n.UNSIGNED_BYTE&&(q=n.R8)),E===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.R8UI),z===n.UNSIGNED_SHORT&&(q=n.R16UI),z===n.UNSIGNED_INT&&(q=n.R32UI),z===n.BYTE&&(q=n.R8I),z===n.SHORT&&(q=n.R16I),z===n.INT&&(q=n.R32I)),E===n.RG&&(z===n.FLOAT&&(q=n.RG32F),z===n.HALF_FLOAT&&(q=n.RG16F),z===n.UNSIGNED_BYTE&&(q=n.RG8)),E===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RG8UI),z===n.UNSIGNED_SHORT&&(q=n.RG16UI),z===n.UNSIGNED_INT&&(q=n.RG32UI),z===n.BYTE&&(q=n.RG8I),z===n.SHORT&&(q=n.RG16I),z===n.INT&&(q=n.RG32I)),E===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RGB8UI),z===n.UNSIGNED_SHORT&&(q=n.RGB16UI),z===n.UNSIGNED_INT&&(q=n.RGB32UI),z===n.BYTE&&(q=n.RGB8I),z===n.SHORT&&(q=n.RGB16I),z===n.INT&&(q=n.RGB32I)),E===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),z===n.UNSIGNED_INT&&(q=n.RGBA32UI),z===n.BYTE&&(q=n.RGBA8I),z===n.SHORT&&(q=n.RGBA16I),z===n.INT&&(q=n.RGBA32I)),E===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),E===n.RGBA){const Lt=et?Aa:oe.getTransfer(X);z===n.FLOAT&&(q=n.RGBA32F),z===n.HALF_FLOAT&&(q=n.RGBA16F),z===n.UNSIGNED_BYTE&&(q=Lt===_e?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(C,E){let z;return C?E===null||E===xr||E===Qs?z=n.DEPTH24_STENCIL8:E===Jn?z=n.DEPTH32F_STENCIL8:E===Js&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xr||E===Qs?z=n.DEPTH_COMPONENT24:E===Jn?z=n.DEPTH_COMPONENT32F:E===Js&&(z=n.DEPTH_COMPONENT16),z}function b(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==yn&&C.minFilter!==Hn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function T(C){const E=C.target;E.removeEventListener("dispose",T),R(E),E.isVideoTexture&&u.delete(E)}function A(C){const E=C.target;E.removeEventListener("dispose",A),y(E)}function R(C){const E=i.get(C);if(E.__webglInit===void 0)return;const z=C.source,X=f.get(z);if(X){const et=X[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(C),Object.keys(X).length===0&&f.delete(z)}i.remove(C)}function S(C){const E=i.get(C);n.deleteTexture(E.__webglTexture);const z=C.source,X=f.get(z);delete X[E.__cacheKey],o.memory.textures--}function y(C){const E=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(E.__webglFramebuffer[X]))for(let et=0;et<E.__webglFramebuffer[X].length;et++)n.deleteFramebuffer(E.__webglFramebuffer[X][et]);else n.deleteFramebuffer(E.__webglFramebuffer[X]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[X])}else{if(Array.isArray(E.__webglFramebuffer))for(let X=0;X<E.__webglFramebuffer.length;X++)n.deleteFramebuffer(E.__webglFramebuffer[X]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let X=0;X<E.__webglColorRenderbuffer.length;X++)E.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[X]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const z=C.textures;for(let X=0,et=z.length;X<et;X++){const q=i.get(z[X]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(z[X])}i.remove(C)}let I=0;function U(){I=0}function O(){const C=I;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),I+=1,C}function L(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function V(C,E){const z=i.get(C);if(C.isVideoTexture&&ht(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){const X=C.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,C,E);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+E)}function k(C,E){const z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Z(z,C,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+E)}function K(C,E){const z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Z(z,C,E);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+E)}function H(C,E){const z=i.get(C);if(C.version>0&&z.__version!==C.version){Q(z,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+E)}const ct={[$s]:n.REPEAT,[lr]:n.CLAMP_TO_EDGE,[cl]:n.MIRRORED_REPEAT},dt={[yn]:n.NEAREST,[vp]:n.NEAREST_MIPMAP_NEAREST,[Ao]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[oc]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},xt={[Ep]:n.NEVER,[Cp]:n.ALWAYS,[bp]:n.LESS,[If]:n.LEQUAL,[wp]:n.EQUAL,[Rp]:n.GEQUAL,[Tp]:n.GREATER,[Ap]:n.NOTEQUAL};function Gt(C,E){if(E.type===Jn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Hn||E.magFilter===oc||E.magFilter===Ao||E.magFilter===Li||E.minFilter===Hn||E.minFilter===oc||E.minFilter===Ao||E.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ct[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ct[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ct[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,dt[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,dt[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,xt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===yn||E.minFilter!==Ao&&E.minFilter!==Li||E.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Jt(C,E){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",T));const X=E.source;let et=f.get(X);et===void 0&&(et={},f.set(X,et));const q=L(E);if(q!==C.__cacheKey){et[q]===void 0&&(et[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[q].usedTimes++;const Lt=et[C.__cacheKey];Lt!==void 0&&(et[C.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(E)),C.__cacheKey=q,C.__webglTexture=et[q].texture}return z}function ee(C,E,z){return Math.floor(Math.floor(C/z)/E)}function Qt(C,E,z,X){const q=C.updateRanges;if(q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,z,X,E.data);else{q.sort((st,vt)=>st.start-vt.start);let Lt=0;for(let st=1;st<q.length;st++){const vt=q[Lt],zt=q[st],It=vt.start+vt.count,gt=ee(zt.start,E.width,4),qt=ee(vt.start,E.width,4);zt.start<=It+1&&gt===qt&&ee(zt.start+zt.count-1,E.width,4)===gt?vt.count=Math.max(vt.count,zt.start+zt.count-vt.start):(++Lt,q[Lt]=zt)}q.length=Lt+1;const ft=n.getParameter(n.UNPACK_ROW_LENGTH),Tt=n.getParameter(n.UNPACK_SKIP_PIXELS),At=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let st=0,vt=q.length;st<vt;st++){const zt=q[st],It=Math.floor(zt.start/4),gt=Math.ceil(zt.count/4),qt=It%E.width,N=Math.floor(It/E.width),lt=gt,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,qt,N,lt,pt,z,X,E.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function Z(C,E,z){let X=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(X=n.TEXTURE_3D);const et=Jt(C,E),q=E.source;e.bindTexture(X,C.__webglTexture,n.TEXTURE0+z);const Lt=i.get(q);if(q.version!==Lt.__version||et===!0){e.activeTexture(n.TEXTURE0+z);const ft=oe.getPrimaries(oe.workingColorSpace),Tt=E.colorSpace===Ri?null:oe.getPrimaries(E.colorSpace),At=E.colorSpace===Ri||ft===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let st=x(E.image,!1,r.maxTextureSize);st=kt(E,st);const vt=s.convert(E.format,E.colorSpace),zt=s.convert(E.type);let It=M(E.internalFormat,vt,zt,E.colorSpace,E.isVideoTexture);Gt(X,E);let gt;const qt=E.mipmaps,N=E.isVideoTexture!==!0,lt=Lt.__version===void 0||et===!0,pt=q.dataReady,bt=b(E,st);if(E.isDepthTexture)It=v(E.format===eo,E.type),lt&&(N?e.texStorage2D(n.TEXTURE_2D,1,It,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,It,st.width,st.height,0,vt,zt,null));else if(E.isDataTexture)if(qt.length>0){N&&lt&&e.texStorage2D(n.TEXTURE_2D,bt,It,qt[0].width,qt[0].height);for(let ot=0,J=qt.length;ot<J;ot++)gt=qt[ot],N?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,gt.width,gt.height,vt,zt,gt.data):e.texImage2D(n.TEXTURE_2D,ot,It,gt.width,gt.height,0,vt,zt,gt.data);E.generateMipmaps=!1}else N?(lt&&e.texStorage2D(n.TEXTURE_2D,bt,It,st.width,st.height),pt&&Qt(E,st,vt,zt)):e.texImage2D(n.TEXTURE_2D,0,It,st.width,st.height,0,vt,zt,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,It,qt[0].width,qt[0].height,st.depth);for(let ot=0,J=qt.length;ot<J;ot++)if(gt=qt[ot],E.format!==Vn)if(vt!==null)if(N){if(pt)if(E.layerUpdates.size>0){const Rt=Th(gt.width,gt.height,E.format,E.type);for(const Xt of E.layerUpdates){const Se=gt.data.subarray(Xt*Rt/gt.data.BYTES_PER_ELEMENT,(Xt+1)*Rt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,Xt,gt.width,gt.height,1,vt,Se)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,gt.width,gt.height,st.depth,vt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,It,gt.width,gt.height,st.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,gt.width,gt.height,st.depth,vt,zt,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,It,gt.width,gt.height,st.depth,0,vt,zt,gt.data)}else{N&&lt&&e.texStorage2D(n.TEXTURE_2D,bt,It,qt[0].width,qt[0].height);for(let ot=0,J=qt.length;ot<J;ot++)gt=qt[ot],E.format!==Vn?vt!==null?N?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,gt.width,gt.height,vt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,It,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,gt.width,gt.height,vt,zt,gt.data):e.texImage2D(n.TEXTURE_2D,ot,It,gt.width,gt.height,0,vt,zt,gt.data)}else if(E.isDataArrayTexture)if(N){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,It,st.width,st.height,st.depth),pt)if(E.layerUpdates.size>0){const ot=Th(st.width,st.height,E.format,E.type);for(const J of E.layerUpdates){const Rt=st.data.subarray(J*ot/st.data.BYTES_PER_ELEMENT,(J+1)*ot/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,st.width,st.height,1,vt,zt,Rt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,zt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,It,st.width,st.height,st.depth,0,vt,zt,st.data);else if(E.isData3DTexture)N?(lt&&e.texStorage3D(n.TEXTURE_3D,bt,It,st.width,st.height,st.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,zt,st.data)):e.texImage3D(n.TEXTURE_3D,0,It,st.width,st.height,st.depth,0,vt,zt,st.data);else if(E.isFramebufferTexture){if(lt)if(N)e.texStorage2D(n.TEXTURE_2D,bt,It,st.width,st.height);else{let ot=st.width,J=st.height;for(let Rt=0;Rt<bt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,It,ot,J,0,vt,zt,null),ot>>=1,J>>=1}}else if(qt.length>0){if(N&&lt){const ot=Wt(qt[0]);e.texStorage2D(n.TEXTURE_2D,bt,It,ot.width,ot.height)}for(let ot=0,J=qt.length;ot<J;ot++)gt=qt[ot],N?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,vt,zt,gt):e.texImage2D(n.TEXTURE_2D,ot,It,vt,zt,gt);E.generateMipmaps=!1}else if(N){if(lt){const ot=Wt(st);e.texStorage2D(n.TEXTURE_2D,bt,It,ot.width,ot.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,zt,st)}else e.texImage2D(n.TEXTURE_2D,0,It,vt,zt,st);m(E)&&p(X),Lt.__version=q.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Q(C,E,z){if(E.image.length!==6)return;const X=Jt(C,E),et=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);const q=i.get(et);if(et.version!==q.__version||X===!0){e.activeTexture(n.TEXTURE0+z);const Lt=oe.getPrimaries(oe.workingColorSpace),ft=E.colorSpace===Ri?null:oe.getPrimaries(E.colorSpace),Tt=E.colorSpace===Ri||Lt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const At=E.isCompressedTexture||E.image[0].isCompressedTexture,st=E.image[0]&&E.image[0].isDataTexture,vt=[];for(let J=0;J<6;J++)!At&&!st?vt[J]=x(E.image[J],!0,r.maxCubemapSize):vt[J]=st?E.image[J].image:E.image[J],vt[J]=kt(E,vt[J]);const zt=vt[0],It=s.convert(E.format,E.colorSpace),gt=s.convert(E.type),qt=M(E.internalFormat,It,gt,E.colorSpace),N=E.isVideoTexture!==!0,lt=q.__version===void 0||X===!0,pt=et.dataReady;let bt=b(E,zt);Gt(n.TEXTURE_CUBE_MAP,E);let ot;if(At){N&&lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,qt,zt.width,zt.height);for(let J=0;J<6;J++){ot=vt[J].mipmaps;for(let Rt=0;Rt<ot.length;Rt++){const Xt=ot[Rt];E.format!==Vn?It!==null?N?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt,0,0,Xt.width,Xt.height,It,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt,qt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt,0,0,Xt.width,Xt.height,It,gt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt,qt,Xt.width,Xt.height,0,It,gt,Xt.data)}}}else{if(ot=E.mipmaps,N&&lt){ot.length>0&&bt++;const J=Wt(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,qt,J.width,J.height)}for(let J=0;J<6;J++)if(st){N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,vt[J].width,vt[J].height,It,gt,vt[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,vt[J].width,vt[J].height,0,It,gt,vt[J].data);for(let Rt=0;Rt<ot.length;Rt++){const Se=ot[Rt].image[J].image;N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt+1,0,0,Se.width,Se.height,It,gt,Se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt+1,qt,Se.width,Se.height,0,It,gt,Se.data)}}else{N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,It,gt,vt[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,It,gt,vt[J]);for(let Rt=0;Rt<ot.length;Rt++){const Xt=ot[Rt];N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt+1,0,0,It,gt,Xt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt+1,qt,It,gt,Xt.image[J])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),q.__version=et.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function yt(C,E,z,X,et,q){const Lt=s.convert(z.format,z.colorSpace),ft=s.convert(z.type),Tt=M(z.internalFormat,Lt,ft,z.colorSpace),At=i.get(E),st=i.get(z);if(st.__renderTarget=E,!At.__hasExternalTextures){const vt=Math.max(1,E.width>>q),zt=Math.max(1,E.height>>q);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,q,Tt,vt,zt,E.depth,0,Lt,ft,null):e.texImage2D(et,q,Tt,vt,zt,0,Lt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),nt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,et,st.__webglTexture,0,ut(E)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,et,st.__webglTexture,q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(C,E,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){const X=E.depthTexture,et=X&&X.isDepthTexture?X.type:null,q=v(E.stencilBuffer,et),Lt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=ut(E);nt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,q,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,q,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,C)}else{const X=E.textures;for(let et=0;et<X.length;et++){const q=X[et],Lt=s.convert(q.format,q.colorSpace),ft=s.convert(q.type),Tt=M(q.internalFormat,Lt,ft,q.colorSpace),At=ut(E);z&&nt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,Tt,E.width,E.height):nt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,Tt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(E.depthTexture);X.__renderTarget=E,(!X.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);const et=X.__webglTexture,q=ut(E);if(E.depthTexture.format===to)nt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(E.depthTexture.format===eo)nt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Kt(C){const E=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const X=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),X){const et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,X.removeEventListener("dispose",et)};X.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=X}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const X=C.texture.mipmaps;X&&X.length>0?Et(E.__webglFramebuffer[0],C):Et(E.__webglFramebuffer,C)}else if(z){E.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[X]),E.__webglDepthbuffer[X]===void 0)E.__webglDepthbuffer[X]=n.createRenderbuffer(),Pt(E.__webglDepthbuffer[X],C,!1);else{const et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,q)}}else{const X=C.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Pt(E.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function he(C,E,z){const X=i.get(C);E!==void 0&&yt(X.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Kt(C)}function D(C){const E=C.texture,z=i.get(C),X=i.get(E);C.addEventListener("dispose",A);const et=C.textures,q=C.isWebGLCubeRenderTarget===!0,Lt=et.length>1;if(Lt||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=E.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[ft]=[];for(let Tt=0;Tt<E.mipmaps.length;Tt++)z.__webglFramebuffer[ft][Tt]=n.createFramebuffer()}else z.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)z.__webglFramebuffer[ft]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ft=0,Tt=et.length;ft<Tt;ft++){const At=i.get(et[ft]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&nt(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){const Tt=et[ft];z.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ft]);const At=s.convert(Tt.format,Tt.colorSpace),st=s.convert(Tt.type),vt=M(Tt.internalFormat,At,st,Tt.colorSpace,C.isXRRenderTarget===!0),zt=ut(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,vt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,z.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Gt(n.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0)for(let Tt=0;Tt<E.mipmaps.length;Tt++)yt(z.__webglFramebuffer[ft][Tt],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Tt);else yt(z.__webglFramebuffer[ft],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ft=0,Tt=et.length;ft<Tt;ft++){const At=et[ft],st=i.get(At);let vt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,st.__webglTexture),Gt(vt,At),yt(z.__webglFramebuffer,C,At,n.COLOR_ATTACHMENT0+ft,vt,0),m(At)&&p(vt)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,X.__webglTexture),Gt(ft,E),E.mipmaps&&E.mipmaps.length>0)for(let Tt=0;Tt<E.mipmaps.length;Tt++)yt(z.__webglFramebuffer[Tt],C,E,n.COLOR_ATTACHMENT0,ft,Tt);else yt(z.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,ft,0);m(E)&&p(ft),e.unbindTexture()}C.depthBuffer&&Kt(C)}function tt(C){const E=C.textures;for(let z=0,X=E.length;z<X;z++){const et=E[z];if(m(et)){const q=_(C),Lt=i.get(et).__webglTexture;e.bindTexture(q,Lt),p(q),e.unbindTexture()}}}const $=[],Y=[];function j(C){if(C.samples>0){if(nt(C)===!1){const E=C.textures,z=C.width,X=C.height;let et=n.COLOR_BUFFER_BIT;const q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(C),ft=E.length>1;if(ft)for(let At=0;At<E.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const Tt=C.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let At=0;At<E.length;At++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[At]);const st=i.get(E[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,z,X,0,0,z,X,et,n.NEAREST),l===!0&&($.length=0,Y.length=0,$.push(n.COLOR_ATTACHMENT0+At),C.depthBuffer&&C.resolveDepthBuffer===!1&&($.push(q),Y.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Y)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let At=0;At<E.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[At]);const st=i.get(E[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,st,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ut(C){return Math.min(r.maxSamples,C.samples)}function nt(C){const E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ht(C){const E=o.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function kt(C,E){const z=C.colorSpace,X=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==ss&&z!==Ri&&(oe.getTransfer(z)===_e?(X!==Vn||et!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),E}function Wt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=he,this.setupRenderTarget=D,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=nt}function V_(n,t){function e(i,r=Ri){let s;const o=oe.getTransfer(r);if(i===ni)return n.UNSIGNED_BYTE;if(i===tu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Af)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bf)return n.BYTE;if(i===wf)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===Ql)return n.INT;if(i===xr)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===hs)return n.HALF_FLOAT;if(i===Rf)return n.ALPHA;if(i===Cf)return n.RGB;if(i===Vn)return n.RGBA;if(i===to)return n.DEPTH_COMPONENT;if(i===eo)return n.DEPTH_STENCIL;if(i===nu)return n.RED;if(i===iu)return n.RED_INTEGER;if(i===Pf)return n.RG;if(i===ru)return n.RG_INTEGER;if(i===su)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===xa)if(o===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===pa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===pa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ll||i===ul||i===hl||i===fl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ll)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dl||i===pl||i===ml)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===dl||i===pl)return o===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ml)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gl||i===xl||i===_l||i===vl||i===Ml||i===yl||i===Sl||i===El||i===bl||i===wl||i===Tl||i===Al||i===Rl||i===Cl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_l)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===Ll||i===Il)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Pl)return o===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Il)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dl||i===Ul||i===Nl||i===Fl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Dl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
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

}`;class X_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Xf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new nn({vertexShader:G_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mt(new Ie(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q_ extends fs{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new X_,p={},_=e.getContextAttributes();let M=null,v=null;const b=[],T=[],A=new it;let R=null;const S=new cn;S.viewport=new pe;const y=new cn;y.viewport=new pe;const I=[S,y],U=new d0;let O=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=b[Z];return Q===void 0&&(Q=new Ac,b[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=b[Z];return Q===void 0&&(Q=new Ac,b[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=b[Z];return Q===void 0&&(Q=new Ac,b[Z]=Q),Q.getHandSpace()};function V(Z){const Q=T.indexOf(Z.inputSource);if(Q===-1)return;const yt=b[Q];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,c||o),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",K);for(let Z=0;Z<b.length;Z++){const Q=T[Z];Q!==null&&(T[Z]=null,b[Z].disconnect(Q))}O=null,L=null,m.reset();for(const Z in p)delete p[Z];t.setRenderTarget(M),d=null,f=null,h=null,r=null,v=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",k),r.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Pt=null,Et=null;_.depth&&(Et=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?eo:to,Pt=_.stencil?Qs:xr);const Kt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Kt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new ii(f.textureWidth,f.textureHeight,{format:Vn,type:ni,depthTexture:new hu(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,yt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ii(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Qt.setContext(r),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let Q=0;Q<Z.removed.length;Q++){const yt=Z.removed[Q],Pt=T.indexOf(yt);Pt>=0&&(T[Pt]=null,b[Pt].disconnect(yt))}for(let Q=0;Q<Z.added.length;Q++){const yt=Z.added[Q];let Pt=T.indexOf(yt);if(Pt===-1){for(let Kt=0;Kt<b.length;Kt++)if(Kt>=T.length){T.push(yt),Pt=Kt;break}else if(T[Kt]===null){T[Kt]=yt,Pt=Kt;break}if(Pt===-1)break}const Et=b[Pt];Et&&Et.connect(yt)}}const H=new P,ct=new P;function dt(Z,Q,yt){H.setFromMatrixPosition(Q.matrixWorld),ct.setFromMatrixPosition(yt.matrixWorld);const Pt=H.distanceTo(ct),Et=Q.projectionMatrix.elements,Kt=yt.projectionMatrix.elements,he=Et[14]/(Et[10]-1),D=Et[14]/(Et[10]+1),tt=(Et[9]+1)/Et[5],$=(Et[9]-1)/Et[5],Y=(Et[8]-1)/Et[0],j=(Kt[8]+1)/Kt[0],ut=he*Y,nt=he*j,ht=Pt/(-Y+j),kt=ht*-Y;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(kt),Z.translateZ(ht),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Et[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Wt=he+ht,C=D+ht,E=ut-kt,z=nt+(Pt-kt),X=tt*D/C*Wt,et=$*D/C*Wt;Z.projectionMatrix.makePerspective(E,z,X,et,Wt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function xt(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let Q=Z.near,yt=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),U.near=y.near=S.near=Q,U.far=y.far=S.far=yt,(O!==U.near||L!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,L=U.far),U.layers.mask=Z.layers.mask|6,S.layers.mask=U.layers.mask&3,y.layers.mask=U.layers.mask&5;const Pt=Z.parent,Et=U.cameras;xt(U,Pt);for(let Kt=0;Kt<Et.length;Kt++)xt(Et[Kt],Pt);Et.length===2?dt(U,S,y):U.projectionMatrix.copy(S.projectionMatrix),Gt(Z,U,Pt)};function Gt(Z,Q,yt){yt===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=os*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return p[Z]};let Jt=null;function ee(Z,Q){if(u=Q.getViewerPose(c||o),g=Q,u!==null){const yt=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Pt=!1;yt.length!==U.cameras.length&&(U.cameras.length=0,Pt=!0);for(let D=0;D<yt.length;D++){const tt=yt[D];let $=null;if(d!==null)$=d.getViewport(tt);else{const j=h.getViewSubImage(f,tt);$=j.viewport,D===0&&(t.setRenderTargetTextures(v,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(v))}let Y=I[D];Y===void 0&&(Y=new cn,Y.layers.enable(D),Y.viewport=new pe,I[D]=Y),Y.matrix.fromArray(tt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(tt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set($.x,$.y,$.width,$.height),D===0&&(U.matrix.copy(Y.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Pt===!0&&U.cameras.push(Y)}const Et=r.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const D=h.getDepthInformation(yt[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(Et&&Et.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let D=0;D<yt.length;D++){const tt=yt[D].camera;if(tt){let $=p[tt];$||($=new Xf,p[tt]=$);const Y=h.getCameraImage(tt);$.sourceTexture=Y}}}}for(let yt=0;yt<b.length;yt++){const Pt=T[yt],Et=b[yt];Pt!==null&&Et!==void 0&&Et.update(Pt,Q,c||o)}Jt&&Jt(Z,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Qt=new nd;Qt.setAnimationLoop(ee),this.setAnimationLoop=function(Z){Jt=Z},this.dispose=function(){}}}const Yi=new Nn,Y_=new $t;function j_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,zf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,Yi.copy(v),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(Yi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Z_(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){const v=M.program;i.uniformBlockBinding(_,v)}function c(_,M){let v=r[_.id];v===void 0&&(g(_),v=u(_),r[_.id]=v,_.addEventListener("dispose",m));const b=M.program;i.updateUBOMapping(_,b);const T=t.render.frame;s[_.id]!==T&&(f(_),s[_.id]=T)}function u(_){const M=h();_.__bindingPointIndex=M;const v=n.createBuffer(),b=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const M=r[_.id],v=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,A=v.length;T<A;T++){const R=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,y=R.length;S<y;S++){const I=R[S];if(d(I,T,S,b)===!0){const U=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let L=0;for(let V=0;V<O.length;V++){const k=O[V],K=x(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,U+L,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,L),L+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,M,v,b){const T=_.value,A=M+"_"+v;if(b[A]===void 0)return typeof T=="number"||typeof T=="boolean"?b[A]=T:b[A]=T.clone(),!0;{const R=b[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return b[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(_){const M=_.uniforms;let v=0;const b=16;for(let A=0,R=M.length;A<R;A++){const S=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,I=S.length;y<I;y++){const U=S[y],O=Array.isArray(U.value)?U.value:[U.value];for(let L=0,V=O.length;L<V;L++){const k=O[L],K=x(k),H=v%b,ct=H%K.boundary,dt=H+ct;v+=ct,dt!==0&&b-dt<K.storage&&(v+=b-dt),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=K.storage}}}const T=v%b;return T>0&&(v+=b-T),_.__size=v,_.__cache={},this}function x(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){const M=_.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class K_{constructor(t={}){const{canvas:e=qp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let b=!1;this._outputColorSpace=Pe;let T=0,A=0,R=null,S=-1,y=null;const I=new pe,U=new pe;let O=null;const L=new Ot(0);let V=0,k=e.width,K=e.height,H=1,ct=null,dt=null;const xt=new pe(0,0,k,K),Gt=new pe(0,0,k,K);let Jt=!1;const ee=new lu;let Qt=!1,Z=!1;const Q=new $t,yt=new P,Pt=new pe,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function he(){return R===null?H:1}let D=i;function tt(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jl}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),D===null){const F="webgl2";if(D=tt(F,w),D===null)throw tt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let $,Y,j,ut,nt,ht,kt,Wt,C,E,z,X,et,q,Lt,ft,Tt,At,st,vt,zt,It,gt,qt;function N(){$=new ox(D),$.init(),It=new V_(D,$),Y=new Q1(D,$,t,It),j=new k_(D,$),Y.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),ut=new lx(D),nt=new A_,ht=new H_(D,$,j,nt,Y,It,ut),kt=new ex(v),Wt=new sx(v),C=new m0(D),gt=new $1(D,C),E=new ax(D,C,ut,gt),z=new hx(D,E,C,ut),st=new ux(D,Y,ht),ft=new tx(nt),X=new T_(v,kt,Wt,$,Y,gt,ft),et=new j_(v,nt),q=new C_,Lt=new N_($),At=new K1(v,kt,Wt,j,z,d,l),Tt=new B_(v,z,Y),qt=new Z_(D,ut,Y,j),vt=new J1(D,$,ut),zt=new cx(D,$,ut),ut.programs=X.programs,v.capabilities=Y,v.extensions=$,v.properties=nt,v.renderLists=q,v.shadowMap=Tt,v.state=j,v.info=ut}N();const lt=new q_(v,D);this.xr=lt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=$.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=$.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(k,K,!1))},this.getSize=function(w){return w.set(k,K)},this.setSize=function(w,F,G=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,K=F,e.width=Math.floor(w*H),e.height=Math.floor(F*H),G===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(k*H,K*H).floor()},this.setDrawingBufferSize=function(w,F,G){k=w,K=F,H=G,e.width=Math.floor(w*G),e.height=Math.floor(F*G),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(xt)},this.setViewport=function(w,F,G,W){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,F,G,W),j.viewport(I.copy(xt).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Gt)},this.setScissor=function(w,F,G,W){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,F,G,W),j.scissor(U.copy(Gt).multiplyScalar(H).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(w){j.setScissorTest(Jt=w)},this.setOpaqueSort=function(w){ct=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,G=!0){let W=0;if(w){let B=!1;if(R!==null){const at=R.texture.format;B=at===su||at===ru||at===iu}if(B){const at=R.texture.type,_t=at===ni||at===xr||at===Js||at===Qs||at===tu||at===eu,wt=At.getClearColor(),St=At.getClearAlpha(),Bt=wt.r,Ht=wt.g,Nt=wt.b;_t?(g[0]=Bt,g[1]=Ht,g[2]=Nt,g[3]=St,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Bt,x[1]=Ht,x[2]=Nt,x[3]=St,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}F&&(W|=D.DEPTH_BUFFER_BIT),G&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),At.dispose(),q.dispose(),Lt.dispose(),nt.dispose(),kt.dispose(),Wt.dispose(),z.dispose(),gt.dispose(),qt.dispose(),X.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Gn),lt.removeEventListener("sessionend",Iu),ki.stop()};function pt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const w=ut.autoReset,F=Tt.enabled,G=Tt.autoUpdate,W=Tt.needsUpdate,B=Tt.type;N(),ut.autoReset=w,Tt.enabled=F,Tt.autoUpdate=G,Tt.needsUpdate=W,Tt.type=B}function ot(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function J(w){const F=w.target;F.removeEventListener("dispose",J),Rt(F)}function Rt(w){Xt(w),nt.remove(w)}function Xt(w){const F=nt.get(w).programs;F!==void 0&&(F.forEach(function(G){X.releaseProgram(G)}),w.isShaderMaterial&&X.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,G,W,B,at){F===null&&(F=Et);const _t=B.isMesh&&B.matrixWorld.determinant()<0,wt=Od(w,F,G,W,B);j.setMaterial(W,_t);let St=G.index,Bt=1;if(W.wireframe===!0){if(St=E.getWireframeAttribute(G),St===void 0)return;Bt=2}const Ht=G.drawRange,Nt=G.attributes.position;let te=Ht.start*Bt,xe=(Ht.start+Ht.count)*Bt;at!==null&&(te=Math.max(te,at.start*Bt),xe=Math.min(xe,(at.start+at.count)*Bt)),St!==null?(te=Math.max(te,0),xe=Math.min(xe,St.count)):Nt!=null&&(te=Math.max(te,0),xe=Math.min(xe,Nt.count));const De=xe-te;if(De<0||De===1/0)return;gt.setup(B,W,wt,G,St);let Ee,Me=vt;if(St!==null&&(Ee=C.get(St),Me=zt,Me.setIndex(Ee)),B.isMesh)W.wireframe===!0?(j.setLineWidth(W.wireframeLinewidth*he()),Me.setMode(D.LINES)):Me.setMode(D.TRIANGLES);else if(B.isLine){let Ft=W.linewidth;Ft===void 0&&(Ft=1),j.setLineWidth(Ft*he()),B.isLineSegments?Me.setMode(D.LINES):B.isLineLoop?Me.setMode(D.LINE_LOOP):Me.setMode(D.LINE_STRIP)}else B.isPoints?Me.setMode(D.POINTS):B.isSprite&&Me.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)io("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if($.get("WEBGL_multi_draw"))Me.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ft=B._multiDrawStarts,Ae=B._multiDrawCounts,re=B._multiDrawCount,dn=St?C.get(St).bytesPerElement:1,yr=nt.get(W).currentProgram.getUniforms();for(let pn=0;pn<re;pn++)yr.setValue(D,"_gl_DrawID",pn),Me.render(Ft[pn]/dn,Ae[pn])}else if(B.isInstancedMesh)Me.renderInstances(te,De,B.count);else if(G.isInstancedBufferGeometry){const Ft=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ae=Math.min(G.instanceCount,Ft);Me.renderInstances(te,De,Ae)}else Me.render(te,De)};function Se(w,F,G){w.transparent===!0&&w.side===Oe&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,To(w,F,G),w.side=Ni,w.needsUpdate=!0,To(w,F,G),w.side=Oe):To(w,F,G)}this.compile=function(w,F,G=null){G===null&&(G=w),p=Lt.get(G),p.init(F),M.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==G&&w.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const W=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const at=B.material;if(at)if(Array.isArray(at))for(let _t=0;_t<at.length;_t++){const wt=at[_t];Se(wt,G,B),W.add(wt)}else Se(at,G,B),W.add(at)}),p=M.pop(),W},this.compileAsync=function(w,F,G=null){const W=this.compile(w,F,G);return new Promise(B=>{function at(){if(W.forEach(function(_t){nt.get(_t).currentProgram.isReady()&&W.delete(_t)}),W.size===0){B(w);return}setTimeout(at,10)}$.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let fe=null;function oi(w){fe&&fe(w)}function Gn(){ki.stop()}function Iu(){ki.start()}const ki=new nd;ki.setAnimationLoop(oi),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(w){fe=w,lt.setAnimationLoop(w),w===null?ki.stop():ki.start()},lt.addEventListener("sessionstart",Gn),lt.addEventListener("sessionend",Iu),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,F,R),p=Lt.get(w,M.length),p.init(F),M.push(p),Q.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ee.setFromProjectionMatrix(Q,Qn,F.reversedDepth),Z=this.localClippingEnabled,Qt=ft.init(this.clippingPlanes,Z),m=q.get(w,_.length),m.init(),_.push(m),lt.enabled===!0&&lt.isPresenting===!0){const at=v.xr.getDepthSensingMesh();at!==null&&rc(at,F,-1/0,v.sortObjects)}rc(w,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ct,dt),Kt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Kt&&At.addToRenderList(m,w),this.info.render.frame++,Qt===!0&&ft.beginShadows();const G=p.state.shadowsArray;Tt.render(G,w,F),Qt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){const at=F.cameras;if(B.length>0)for(let _t=0,wt=at.length;_t<wt;_t++){const St=at[_t];Uu(W,B,w,St)}Kt&&At.render(w);for(let _t=0,wt=at.length;_t<wt;_t++){const St=at[_t];Du(m,w,St,St.viewport)}}else B.length>0&&Uu(W,B,w,F),Kt&&At.render(w),Du(m,w,F);R!==null&&A===0&&(ht.updateMultisampleRenderTarget(R),ht.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(v,w,F),gt.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],Qt===!0&&ft.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function rc(w,F,G,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ee.intersectsSprite(w)){W&&Pt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Q);const _t=z.update(w),wt=w.material;wt.visible&&m.push(w,_t,wt,G,Pt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ee.intersectsObject(w))){const _t=z.update(w),wt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pt.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Pt.copy(_t.boundingSphere.center)),Pt.applyMatrix4(w.matrixWorld).applyMatrix4(Q)),Array.isArray(wt)){const St=_t.groups;for(let Bt=0,Ht=St.length;Bt<Ht;Bt++){const Nt=St[Bt],te=wt[Nt.materialIndex];te&&te.visible&&m.push(w,_t,te,G,Pt.z,Nt)}}else wt.visible&&m.push(w,_t,wt,G,Pt.z,null)}}const at=w.children;for(let _t=0,wt=at.length;_t<wt;_t++)rc(at[_t],F,G,W)}function Du(w,F,G,W){const B=w.opaque,at=w.transmissive,_t=w.transparent;p.setupLightsView(G),Qt===!0&&ft.setGlobalState(v.clippingPlanes,G),W&&j.viewport(I.copy(W)),B.length>0&&wo(B,F,G),at.length>0&&wo(at,F,G),_t.length>0&&wo(_t,F,G),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Uu(w,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ii(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?hs:ni,minFilter:Li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const at=p.state.transmissionRenderTarget[W.id],_t=W.viewport||I;at.setSize(_t.z*v.transmissionResolutionScale,_t.w*v.transmissionResolutionScale);const wt=v.getRenderTarget(),St=v.getActiveCubeFace(),Bt=v.getActiveMipmapLevel();v.setRenderTarget(at),v.getClearColor(L),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),Kt&&At.render(G);const Ht=v.toneMapping;v.toneMapping=Di;const Nt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Qt===!0&&ft.setGlobalState(v.clippingPlanes,W),wo(w,G,W),ht.updateMultisampleRenderTarget(at),ht.updateRenderTargetMipmap(at),$.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let xe=0,De=F.length;xe<De;xe++){const Ee=F[xe],Me=Ee.object,Ft=Ee.geometry,Ae=Ee.material,re=Ee.group;if(Ae.side===Oe&&Me.layers.test(W.layers)){const dn=Ae.side;Ae.side=tn,Ae.needsUpdate=!0,Nu(Me,G,W,Ft,Ae,re),Ae.side=dn,Ae.needsUpdate=!0,te=!0}}te===!0&&(ht.updateMultisampleRenderTarget(at),ht.updateRenderTargetMipmap(at))}v.setRenderTarget(wt,St,Bt),v.setClearColor(L,V),Nt!==void 0&&(W.viewport=Nt),v.toneMapping=Ht}function wo(w,F,G){const W=F.isScene===!0?F.overrideMaterial:null;for(let B=0,at=w.length;B<at;B++){const _t=w[B],wt=_t.object,St=_t.geometry,Bt=_t.group;let Ht=_t.material;Ht.allowOverride===!0&&W!==null&&(Ht=W),wt.layers.test(G.layers)&&Nu(wt,F,G,St,Ht,Bt)}}function Nu(w,F,G,W,B,at){w.onBeforeRender(v,F,G,W,B,at),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(v,F,G,W,w,at),B.transparent===!0&&B.side===Oe&&B.forceSinglePass===!1?(B.side=tn,B.needsUpdate=!0,v.renderBufferDirect(G,F,W,B,w,at),B.side=Ni,B.needsUpdate=!0,v.renderBufferDirect(G,F,W,B,w,at),B.side=Oe):v.renderBufferDirect(G,F,W,B,w,at),w.onAfterRender(v,F,G,W,B,at)}function To(w,F,G){F.isScene!==!0&&(F=Et);const W=nt.get(w),B=p.state.lights,at=p.state.shadowsArray,_t=B.state.version,wt=X.getParameters(w,B.state,at,F,G),St=X.getProgramCacheKey(wt);let Bt=W.programs;W.environment=w.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(w.isMeshStandardMaterial?Wt:kt).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",J),Bt=new Map,W.programs=Bt);let Ht=Bt.get(St);if(Ht!==void 0){if(W.currentProgram===Ht&&W.lightsStateVersion===_t)return Ou(w,wt),Ht}else wt.uniforms=X.getUniforms(w),w.onBeforeCompile(wt,v),Ht=X.acquireProgram(wt,St),Bt.set(St,Ht),W.uniforms=wt.uniforms;const Nt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=ft.uniform),Ou(w,wt),W.needsLights=zd(w),W.lightsStateVersion=_t,W.needsLights&&(Nt.ambientLightColor.value=B.state.ambient,Nt.lightProbe.value=B.state.probe,Nt.directionalLights.value=B.state.directional,Nt.directionalLightShadows.value=B.state.directionalShadow,Nt.spotLights.value=B.state.spot,Nt.spotLightShadows.value=B.state.spotShadow,Nt.rectAreaLights.value=B.state.rectArea,Nt.ltc_1.value=B.state.rectAreaLTC1,Nt.ltc_2.value=B.state.rectAreaLTC2,Nt.pointLights.value=B.state.point,Nt.pointLightShadows.value=B.state.pointShadow,Nt.hemisphereLights.value=B.state.hemi,Nt.directionalShadowMap.value=B.state.directionalShadowMap,Nt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Nt.spotShadowMap.value=B.state.spotShadowMap,Nt.spotLightMatrix.value=B.state.spotLightMatrix,Nt.spotLightMap.value=B.state.spotLightMap,Nt.pointShadowMap.value=B.state.pointShadowMap,Nt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Ht,W.uniformsList=null,Ht}function Fu(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=_a.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Ou(w,F){const G=nt.get(w);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function Od(w,F,G,W,B){F.isScene!==!0&&(F=Et),ht.resetTextureUnits();const at=F.fog,_t=W.isMeshStandardMaterial?F.environment:null,wt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ss,St=(W.isMeshStandardMaterial?Wt:kt).get(W.envMap||_t),Bt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ht=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!G.morphAttributes.position,te=!!G.morphAttributes.normal,xe=!!G.morphAttributes.color;let De=Di;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(De=v.toneMapping);const Ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Me=Ee!==void 0?Ee.length:0,Ft=nt.get(W),Ae=p.state.lights;if(Qt===!0&&(Z===!0||w!==y)){const sn=w===y&&W.id===S;ft.setState(W,w,sn)}let re=!1;W.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Ae.state.version||Ft.outputColorSpace!==wt||B.isBatchedMesh&&Ft.batching===!1||!B.isBatchedMesh&&Ft.batching===!0||B.isBatchedMesh&&Ft.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ft.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ft.instancing===!1||!B.isInstancedMesh&&Ft.instancing===!0||B.isSkinnedMesh&&Ft.skinning===!1||!B.isSkinnedMesh&&Ft.skinning===!0||B.isInstancedMesh&&Ft.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ft.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ft.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ft.instancingMorph===!1&&B.morphTexture!==null||Ft.envMap!==St||W.fog===!0&&Ft.fog!==at||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ft.numPlanes||Ft.numIntersection!==ft.numIntersection)||Ft.vertexAlphas!==Bt||Ft.vertexTangents!==Ht||Ft.morphTargets!==Nt||Ft.morphNormals!==te||Ft.morphColors!==xe||Ft.toneMapping!==De||Ft.morphTargetsCount!==Me)&&(re=!0):(re=!0,Ft.__version=W.version);let dn=Ft.currentProgram;re===!0&&(dn=To(W,F,B));let yr=!1,pn=!1,_s=!1;const Re=dn.getUniforms(),En=Ft.uniforms;if(j.useProgram(dn.program)&&(yr=!0,pn=!0,_s=!0),W.id!==S&&(S=W.id,pn=!0),yr||y!==w){j.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Re.setValue(D,"projectionMatrix",w.projectionMatrix),Re.setValue(D,"viewMatrix",w.matrixWorldInverse);const ln=Re.map.cameraPosition;ln!==void 0&&ln.setValue(D,yt.setFromMatrixPosition(w.matrixWorld)),Y.logarithmicDepthBuffer&&Re.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Re.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,pn=!0,_s=!0)}if(B.isSkinnedMesh){Re.setOptional(D,B,"bindMatrix"),Re.setOptional(D,B,"bindMatrixInverse");const sn=B.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Re.setValue(D,"boneTexture",sn.boneTexture,ht))}B.isBatchedMesh&&(Re.setOptional(D,B,"batchingTexture"),Re.setValue(D,"batchingTexture",B._matricesTexture,ht),Re.setOptional(D,B,"batchingIdTexture"),Re.setValue(D,"batchingIdTexture",B._indirectTexture,ht),Re.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Re.setValue(D,"batchingColorTexture",B._colorsTexture,ht));const bn=G.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&st.update(B,G,dn),(pn||Ft.receiveShadow!==B.receiveShadow)&&(Ft.receiveShadow=B.receiveShadow,Re.setValue(D,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(En.envMap.value=St,En.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(En.envMapIntensity.value=F.environmentIntensity),pn&&(Re.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ft.needsLights&&Bd(En,_s),at&&W.fog===!0&&et.refreshFogUniforms(En,at),et.refreshMaterialUniforms(En,W,H,K,p.state.transmissionRenderTarget[w.id]),_a.upload(D,Fu(Ft),En,ht)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(_a.upload(D,Fu(Ft),En,ht),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Re.setValue(D,"center",B.center),Re.setValue(D,"modelViewMatrix",B.modelViewMatrix),Re.setValue(D,"normalMatrix",B.normalMatrix),Re.setValue(D,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const sn=W.uniformsGroups;for(let ln=0,sc=sn.length;ln<sc;ln++){const Hi=sn[ln];qt.update(Hi,dn),qt.bind(Hi,dn)}}return dn}function Bd(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function zd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,F,G){const W=nt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),nt.get(w.texture).__webglTexture=F,nt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){const G=nt.get(w);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};const kd=D.createFramebuffer();this.setRenderTarget=function(w,F=0,G=0){R=w,T=F,A=G;let W=!0,B=null,at=!1,_t=!1;if(w){const St=nt.get(w);if(St.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(St.__webglFramebuffer===void 0)ht.setupRenderTarget(w);else if(St.__hasExternalTextures)ht.rebindTextures(w,nt.get(w.texture).__webglTexture,nt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Nt=w.depthTexture;if(St.__boundDepthTexture!==Nt){if(Nt!==null&&nt.has(Nt)&&(w.width!==Nt.image.width||w.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(w)}}const Bt=w.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(_t=!0);const Ht=nt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[F])?B=Ht[F][G]:B=Ht[F],at=!0):w.samples>0&&ht.useMultisampledRTT(w)===!1?B=nt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?B=Ht[G]:B=Ht,I.copy(w.viewport),U.copy(w.scissor),O=w.scissorTest}else I.copy(xt).multiplyScalar(H).floor(),U.copy(Gt).multiplyScalar(H).floor(),O=Jt;if(G!==0&&(B=kd),j.bindFramebuffer(D.FRAMEBUFFER,B)&&W&&j.drawBuffers(w,B),j.viewport(I),j.scissor(U),j.setScissorTest(O),at){const St=nt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,G)}else if(_t){const St=F;for(let Bt=0;Bt<w.textures.length;Bt++){const Ht=nt.get(w.textures[Bt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Bt,Ht.__webglTexture,G,St)}}else if(w!==null&&G!==0){const St=nt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,St.__webglTexture,G)}S=-1},this.readRenderTargetPixels=function(w,F,G,W,B,at,_t,wt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St){j.bindFramebuffer(D.FRAMEBUFFER,St);try{const Bt=w.textures[wt],Ht=Bt.format,Nt=Bt.type;if(!Y.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&G>=0&&G<=w.height-B&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+wt),D.readPixels(F,G,W,B,It.convert(Ht),It.convert(Nt),at))}finally{const Bt=R!==null?nt.get(R).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(w,F,G,W,B,at,_t,wt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St)if(F>=0&&F<=w.width-W&&G>=0&&G<=w.height-B){j.bindFramebuffer(D.FRAMEBUFFER,St);const Bt=w.textures[wt],Ht=Bt.format,Nt=Bt.type;if(!Y.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.bufferData(D.PIXEL_PACK_BUFFER,at.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+wt),D.readPixels(F,G,W,B,It.convert(Ht),It.convert(Nt),0);const xe=R!==null?nt.get(R).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,xe);const De=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Yp(D,De,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,at),D.deleteBuffer(te),D.deleteSync(De),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,G=0){const W=Math.pow(2,-G),B=Math.floor(w.image.width*W),at=Math.floor(w.image.height*W),_t=F!==null?F.x:0,wt=F!==null?F.y:0;ht.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,_t,wt,B,at),j.unbindTexture()};const Hd=D.createFramebuffer(),Vd=D.createFramebuffer();this.copyTextureToTexture=function(w,F,G=null,W=null,B=0,at=null){at===null&&(B!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=B,B=0):at=0);let _t,wt,St,Bt,Ht,Nt,te,xe,De;const Ee=w.isCompressedTexture?w.mipmaps[at]:w.image;if(G!==null)_t=G.max.x-G.min.x,wt=G.max.y-G.min.y,St=G.isBox3?G.max.z-G.min.z:1,Bt=G.min.x,Ht=G.min.y,Nt=G.isBox3?G.min.z:0;else{const bn=Math.pow(2,-B);_t=Math.floor(Ee.width*bn),wt=Math.floor(Ee.height*bn),w.isDataArrayTexture?St=Ee.depth:w.isData3DTexture?St=Math.floor(Ee.depth*bn):St=1,Bt=0,Ht=0,Nt=0}W!==null?(te=W.x,xe=W.y,De=W.z):(te=0,xe=0,De=0);const Me=It.convert(F.format),Ft=It.convert(F.type);let Ae;F.isData3DTexture?(ht.setTexture3D(F,0),Ae=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ht.setTexture2DArray(F,0),Ae=D.TEXTURE_2D_ARRAY):(ht.setTexture2D(F,0),Ae=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const re=D.getParameter(D.UNPACK_ROW_LENGTH),dn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),yr=D.getParameter(D.UNPACK_SKIP_PIXELS),pn=D.getParameter(D.UNPACK_SKIP_ROWS),_s=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ee.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Bt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ht),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Nt);const Re=w.isDataArrayTexture||w.isData3DTexture,En=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){const bn=nt.get(w),sn=nt.get(F),ln=nt.get(bn.__renderTarget),sc=nt.get(sn.__renderTarget);j.bindFramebuffer(D.READ_FRAMEBUFFER,ln.__webglFramebuffer),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,sc.__webglFramebuffer);for(let Hi=0;Hi<St;Hi++)Re&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nt.get(w).__webglTexture,B,Nt+Hi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nt.get(F).__webglTexture,at,De+Hi)),D.blitFramebuffer(Bt,Ht,_t,wt,te,xe,_t,wt,D.DEPTH_BUFFER_BIT,D.NEAREST);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||nt.has(w)){const bn=nt.get(w),sn=nt.get(F);j.bindFramebuffer(D.READ_FRAMEBUFFER,Hd),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vd);for(let ln=0;ln<St;ln++)Re?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bn.__webglTexture,B,Nt+ln):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bn.__webglTexture,B),En?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,sn.__webglTexture,at,De+ln):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,sn.__webglTexture,at),B!==0?D.blitFramebuffer(Bt,Ht,_t,wt,te,xe,_t,wt,D.COLOR_BUFFER_BIT,D.NEAREST):En?D.copyTexSubImage3D(Ae,at,te,xe,De+ln,Bt,Ht,_t,wt):D.copyTexSubImage2D(Ae,at,te,xe,Bt,Ht,_t,wt);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else En?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Ae,at,te,xe,De,_t,wt,St,Me,Ft,Ee.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Ae,at,te,xe,De,_t,wt,St,Me,Ee.data):D.texSubImage3D(Ae,at,te,xe,De,_t,wt,St,Me,Ft,Ee):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,at,te,xe,_t,wt,Me,Ft,Ee.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,at,te,xe,Ee.width,Ee.height,Me,Ee.data):D.texSubImage2D(D.TEXTURE_2D,at,te,xe,_t,wt,Me,Ft,Ee);D.pixelStorei(D.UNPACK_ROW_LENGTH,re),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,yr),D.pixelStorei(D.UNPACK_SKIP_ROWS,pn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,_s),at===0&&F.generateMipmaps&&D.generateMipmap(Ae),j.unbindTexture()},this.initRenderTarget=function(w){nt.get(w).__webglFramebuffer===void 0&&ht.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ht.setTextureCube(w,0):w.isData3DTexture?ht.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ht.setTexture2DArray(w,0):ht.setTexture2D(w,0),j.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,j.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const er=new P,sa=new P,Kh=n=>document.getElementById(n);let ls=!1,ao=0,zs=0,va=0;function Eu(n){n===0?ls=!ls:ao=ao===n?0:n}function $_(){ls=!1,ao=zs=va=0,er.setScalar(0)}function ad(){ao=0}function J_(n){return n.position.sub(er)}function Q_(n){const t=+!!n.KeyX-+!!n.KeyZ;return{low:ls,side:t||ao}}function tv(n,t,e,i,r){zs=Ue.damp(zs,i.low?1:0,16,e),va=Ue.damp(va,i.side,15,e);const s=n.position;s.y-=zs*.82,er.setScalar(0);for(let a=1;a<=12;a++){const l=va*a/12;if(sa.set(.77*l*Math.cos(t),zs*.59*Math.abs(l),-.77*l*Math.sin(t)),sa.add(s),!r(sa,.13))break;er.copy(sa).sub(s)}s.add(er);const o=(er.x*Math.cos(t)-er.z*Math.sin(t))/.77;n.rotation.z-=o*.145,Kh("stance").textContent=[ls?"CROUCHED":"",i.side?Math.abs(o)<.04?"BLOCKED":i.side<0?"LEAN LEFT":"LEAN RIGHT":""].filter(Boolean).join("  /  ");for(const[a,l]of[["duck",ls],["leftLean",i.side<0],["rightLean",i.side>0]])Kh(a).setAttribute("aria-pressed",String(l))}function $h(n,t,e,i,r,s){const c={x:n.p.x,z:n.p.z,y:.5,steps:0,prev:null},u=[c],h=new Map,f=new P;function d(v,b){if(Math.abs(v)>21||Math.abs(b)>21)return null;const T=v+43*b;return h.has(T)||(f.set(c.x+v*.46,.5,c.z+b*.46),h.set(T,i(f,.405)?{x:f.x,z:f.z,i:v,j:b}:null)),h.get(T)}c.i=c.j=0,h.set(0,c);let g=null,x=-1/0;const m=n.p.x-t.x,p=n.p.z-t.z,_=Math.hypot(m,p)||1;for(let v=0;v<u.length;v++){const b=u[v];if(b.steps<21)for(let L=-1;L<=1;L++)for(let V=-1;V<=1;V++){const k=d(b.i+L,b.j+V);!k||k.steps!==void 0||L&&V&&(!d(b.i+L,b.j)||!d(b.i,b.j+V))||(k.steps=b.steps+1,k.prev=b,u.push(k))}if(b.steps<2||b.steps%2||!e&&b.steps>14)continue;const T=b.x-t.x,A=b.z-t.z,R=Math.hypot(T,A);if(R<2.7||R>13)continue;const S=(m*A-p*T)/(_*R);if(e&&Math.abs(S)<.42||!r(f.set(b.x,1.23,b.z),t))continue;const I=!r(f.set(b.x,.75,b.z),t);if(!e&&!I)continue;const U=s.some(L=>L!==n&&L.hp&&!L.drone&&Math.hypot((L.goal||L.p).x-b.x,(L.goal||L.p).z-b.z)<1.65),O=(e?Math.abs(S)*9+(S*n.bias>0?1:0):0)+(I?2:0)-b.steps*.165-Math.abs(R-5)*.29-(U?6:0);O>x&&(g=b,g.cover=I,x=O)}if(!g)return null;const M=[];for(let v=g;v.prev;v=v.prev)M.push(v);return{path:M,x:g.x,z:g.z,cover:g.cover,flank:e}}function ev(n,t){n.memory=0,n.lastSeen=new P,n.goal=null,n.bias=t%2?1:-1,n.flanker=t%2===1,n.wait=.35+.17*(t%3),n.hold=0,n.hidden=0}function nv(n,t,e,i,r,s,o,a){if(e||n.flinch>0){n.memory=6,n.lastSeen.copy(t);for(const u of r)u.drone||u===n||!u.hp||u.memory>3||n.p.distanceTo(u.p)>10||(u.memory=3.8,u.lastSeen.copy(t))}else n.memory=Math.max(0,n.memory-i);if(n.wait-=i,!n.memory||n.p.distanceTo(t)<1.85)return n.goal=null,!1;!n.goal&&n.wait<=0&&(n.goal=$h(n,n.lastSeen,n.flanker,s,o,r)||$h(n,n.lastSeen,!n.flanker,s,o,r),n.flanker=!n.flanker,n.bias*=-1,n.wait=1.45,n.hold=0,n.hidden=0,n.stuck=0);const l=n.goal;if(!l)return!1;const c=l.path.at(-1);if(c){const u=c.x-n.p.x,h=c.z-n.p.z,f=Math.hypot(u,h),d=Math.min(f,i*(l.flank?3.35:2.85)),g=n.p.x,x=n.p.z;f>.001&&a(n.p,u/f*d,h/f*d),f<=d+.002&&l.path.pop(),n.stuck=Math.hypot(n.p.x-g,n.p.z-x)<.001?n.stuck+i:0,n.stuck>.22&&(n.goal=null,n.wait=.55)}else n.hold||(n.hidden=l.cover?.94:0,n.timer=Math.min(n.timer,.55)),n.hold+=i,(n.hold>4.1||!e&&n.hold>1.7&&n.hidden<=0)&&(n.goal=null,n.wait=.23);return n.hidden=Math.max(0,n.hidden-i),!0}const Ma=[[34,0],[42,4],[50,14],[58,21],[74,21],[82,19],[90,11],[98,3],[106,0]];function ne(n){for(let t=1;t<Ma.length;t++){const[e,i]=Ma[t-1],[r,s]=Ma[t];if(n>=e&&n<=r)return i+(s-i)*(n-e)/(r-e)}return 0}function iv(n,t,e,i,r,s){const o=ne(e-s/2),a=ne(e+s/2);return new $t().set(i,0,a-o,n+(o+a)*.5,0,r,0,t,0,0,s,e,0,0,0,1)}function cd(n,t,e){let i=n-t/2;for(const[r]of Ma)r>i&&r<n+t/2&&(e((i+r)/2,r-i),i=r);e((i+n+t/2)/2,n+t/2-i)}function rv(n){for(const t of n.children){if(t.name==="wetRoad"||t.isGroup||t.isCamera)continue;if(t.isInstancedMesh){const i=new $t;for(let r=0;r<t.count;r++)t.getMatrixAt(r,i),i.elements[12]+=ne(i.elements[14]),t.setMatrixAt(r,i);continue}const e=t.position.z;if(!e&&t.geometry?.type==="TubeGeometry"){const i=t.geometry.attributes.position;for(let r=0;r<i.count;r++)i.setX(r,i.getX(r)+ne(i.getZ(r)));continue}if(!(e<34||e>106)){if(t.geometry?.type==="PlaneGeometry"){t.updateMatrix();const i=Math.abs(t.matrix.elements[2])*t.geometry.parameters.width/2;if(i>.1){const r=ne(e-i),s=ne(e+i);t.matrix.elements[0]+=t.matrix.elements[2]*(s-r)/(2*i),t.matrix.elements[12]+=(r+s)*.5,t.matrixAutoUpdate=!1;continue}}t.position.x+=ne(e)}}}function sv(n){const t=n.z,e=Math.max(30,t-10);return t>79?[ne(e),e,"Follow the market bend"]:t>56?[ne(e)-3.2,e,"Pass the cargo truck"]:[ne(e),e,"Follow the bend to Sanei"]}const ji=2238513,Ps=11711661,oa=659478;function ov(n,t){const e=document.createElement("canvas");e.width=512,e.height=256;const i=e.getContext("2d"),r="#"+n.toString(16).padStart(6,"0");i.fillStyle="#041117",i.fillRect(0,0,512,256),i.fillStyle=r,i.fillRect(0,0,512,5),i.font="bold 21px monospace",i.fillText("▲ SANEI    /   NODE   0"+t,18,34),i.font="13px monospace";for(let o=0;o<10;o++)i.fillStyle=o%3?"#95c9d2":r,i.fillText((1e3+o*123).toString(16).toUpperCase()+"  "+["SPECTRUM","LINK","SYNCH","BIOMETRIC"][o%4],18,64+18*o),i.fillRect(175,56+18*o,12+o*73%89,6);i.strokeStyle=r,i.lineWidth=3;for(let o=16;o<=80;o+=16)i.beginPath(),i.arc(385,132,o,o*.062,o*.062+4.8),i.stroke();for(let o=0;o<30;o++)i.fillRect(296+o*6,238,4,-4-o*13%18);const s=new zi(e);return s.colorSpace=Pe,s.anisotropy=4,new le({map:s})}function av(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");return t.filter="blur(10px)",t.fillRect(16,22,96,84),new zi(n)}const cv=new le({map:av(),transparent:!0,depthWrite:!1,opacity:.82});function ld(n,t,e,i,r){const s=ov(i,e);function o(l,c,u,h,f,d){t.push(new Sn(new ce(l-h/2,c,u-d/2),new ce(l+h/2,c+f,u+d/2)))}function a(l,c,u,h){const f=(x,m,p,_,M,v,b,T=-1,A=!1)=>r(l+u*x,m,c+p,_,M,v,b,T,A);o(l,0,c,2.32,1.02,1.14),f(0,.48,0,2.21,.96,1.04,Ps,5),f(0,.98,0,2.38,.1,1.16,ji),f(0,1.036,0,2.37,.022,1.14,Ps),f(0,.098,0,2.29,.14,1.1,oa);for(let x=0;x<3;x++)f(.68,.29+.247*x,.53,.71,.226,.04,ji),f(.68,.33+.247*x,.56,.29,.028,.027,Ps);for(let x=0;x<8;x++)f(-.75,.23+x*.058,.531,.49,.024,.024,oa);f(-.78,.83,.54,.31,.037,.029,i,-1,!0),f(-.16,1.18,-.2,.067,.27,.085,ji),f(-.16,1.07,-.2,.49,.049,.23,ji),f(-.16,1.495,-.2,1.14,.601,.095,oa),o(l-u*.16,1.19,c-.2,1.14,.6,.1);const d=new Mt(new Ie(1.078,.536),s);d.position.set(l-u*.16,1.498,c-.149),n.add(d),f(-.16,1.07,.23,.79,.046,.26,oa);for(let x=0;x<5;x++)f(-.16,1.097,.14+.042*x,.74,.01,.028,5594725);f(.43,1.081,.24,.114,.069,.157,ji);for(let x=0;x<4;x++)f(.85,1.21,-.26+x*.097,.26,.33,.076,x%2?Ps:ji);h&&(f(0,1.41,-.538,2.32,1.02,.107,Ps,4),f(0,1.92,-.538,2.33,.033,.112,i,-1,!0),o(l,.94,c-.538,2.32,1,.13));const g=new Mt(new Ie(3.48,2.31),cv);g.rotation.x=-Math.PI/2,g.position.set(l,.024,c),n.add(g),r(l,3.91,c,2.61,.129,.43,ji),r(l,3.83,c,2.46,.028,.29,14413823,-1,!0),ge(n,l,3.79,c,3.18,.79,13036799).material.opacity=.33}if(e)for(let l of[-1,1])a(l*5.94,2.16+l*.41*(e%3-1),l,(e+l)%3!==0),a(l*5.94,-2.19+l*.55,l,e%2===0||l===1);else{a(8.75,-10,1,!0),a(6.89,-13.54,1,!1);for(let l of[-1,1])a(l*9.08,-20.12,l,!0),a(l*8.87,-23.35,l,!1),a(l*9.16,-30.46,l,!0),a(l*8.86,-36.64,l,!0)}}function Jh(n,t){const e=new ae;Dt.add(e);const i={value:0},r=new nn({transparent:!0,blending:Un,side:Oe,depthWrite:!1,uniforms:{time:i},vertexShader:`
 uniform float time;varying vec3 p;varying vec2 st;varying vec3 norm;
 void main(){
 p=position;st=uv;norm=normal;
 vec3 q=p;
 q.z+=.13*sin(time*3.1+p.x*3.)*pow(max(0.,.6-p.x),1.7);
 q.y+=.056*cos(time*2.+p.x*4.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 }`,fragmentShader:`
 varying vec3 p;varying vec2 st;varying vec3 norm;
 void main(){
 vec2 grid=vec2(st.x*34.,st.y*16.);
 grid.x+=.5*mod(floor(grid.y),2.);
 float scales=smoothstep(.39,.48,length(fract(grid)-.5));
 float rim=pow(1.-abs(norm.z),2.);
 float marking=sin(p.x*11.+sin(p.y*14.))+.55*cos(p.y*16.+p.x*3.);
 vec3 tint=mix(vec3(1.,.065,.012),vec3(1.,.68,.33),smoothstep(.41,.62,marking));
 float lines=.73+.27*sin(gl_FragCoord.y*2.);
 gl_FragColor=vec4(tint*(.49+scales*.35+rim)+vec3(.32,.32,.26)*rim,lines*.82);
 }`}),s=new vi(1,48,24),o=s.attributes.position;for(let l=0;l<o.count;l++){const c=o.getX(l),u=.76+.38*c;o.setXYZ(l,c,.43*u*o.getY(l),.36*u*o.getZ(l))}s.computeVertexNormals(),e.add(new Mt(s,r));function a(l){const c=new ue;c.setAttribute("position",new Vt(l.flat(),3)),c.setAttribute("uv",new Vt(l.flatMap(([u,h])=>[u,h]),2)),c.setIndex([0,1,2,0,2,3]),c.computeVertexNormals(),e.add(new Mt(c,r))}for(let l of[-1,1]){a([[-.76,0,0],[-1.48,l*.49,0],[-1.34,l*.19,0],[-1.18,0,0]]),a([[.4,0,l*.264],[.06,-.08,l*.32],[-.41,-.44,l*.61],[.14,-.3,l*.48]]);const c=new Mt(new vi(.059,10,8),new le({color:1639944}));c.position.set(.755,.096,.253*l),e.add(c),ge(e,.76,.094,.314*l,.11,.11,16767888)}return a([[.43,.28,0],[-.12,.53,0],[-.66,.33,0],[-.58,.16,0]]),e.scale.setScalar(2.55),ge(e,0,0,0,3,1.65,16724753).material.opacity=.24,l=>{i.value=l,e.position.set(ne(n)+t*(2.8+1.45*Math.sin(l*.51)),7.9+.58*Math.sin(l*.86),n+1.5*Math.cos(l*.41)),e.rotation.set(.13*Math.cos(l),t>0?Math.PI+.38*Math.sin(l*.64):.38*Math.sin(l*.64),.17*Math.sin(l*.93))}}function lv(n){const t=[Jh(101,1),Jh(53,-1)];for(let e of[-1,1])for(let i=0;i<8;i++){const r=5+i*15,s=e*(13+i%3*2),o=26+i*13%22;n(s,o*.5,r,6,o,7,2636098,!1,4),n(s,o+2,r,1.8,4,2.3,3228499,!1,5),n(s,o+5,r,.12,7,.12,5333098),n(s,o+8.5,r,.19,.32,.19,16721945,!0);for(let a=0;a<8;a++)n(s-e*3.04,o-a*1.6,r,.085,.22,5.47,a%3?16763521:9563135,!0);for(let a of[8.46,14.53]){n(e*7.04,a,r,1.54,.17,6.2,3553604,!1,5);for(let l=-3;l<=3;l++)n(e*6.33,a+.55,r+l,.049,1.1,.05,7634304);for(let l=0;l<3;l++)n(e*6.33,a+.24+.39*l,r,.064,.043,6.12,7634304);n(e*6.35,a-.08,r,.09,.062,2.4,i%2?16734517:9563135,!0)}}return e=>t.forEach(i=>i(e))}const ud=""+new URL("skyline-DIMqY45I.webp",import.meta.url).href,uv=""+new URL("advert-BbnsHMdX.webp",import.meta.url).href;function hd(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new ue;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Qh(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);const g=Qh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Qh(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new en(o,e,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){const x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,l);l+=u.count*e}return r!==void 0&&(a.gpuType=r),a}const Ls=new P;function Tn(n,t,e,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ls.copy(t),Ls[i]=0,Ls.normalize();const c=.5*o/(o+a),u=1-Ls.angleTo(n)/l;return Math.sign(Ls[e])===1?u*c:a/(o+a)+c+c*(1-u)}class Eo extends Fn{constructor(t=1,e=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new P,c=new P,u=new P(t,e,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new P,m=.5/o;for(let p=0,_=0;p<h.length;p+=3,_+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[_+0]=Tn(x,c,"z","y",s,i),d[_+1]=1-Tn(x,c,"y","z",s,e);break;case 1:x.set(-1,0,0),d[_+0]=1-Tn(x,c,"z","y",s,i),d[_+1]=1-Tn(x,c,"y","z",s,e);break;case 2:x.set(0,1,0),d[_+0]=1-Tn(x,c,"x","z",s,t),d[_+1]=Tn(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),d[_+0]=1-Tn(x,c,"x","z",s,t),d[_+1]=1-Tn(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),d[_+0]=1-Tn(x,c,"x","y",s,t),d[_+1]=1-Tn(x,c,"y","x",s,e);break;case 5:x.set(0,0,-1),d[_+0]=Tn(x,c,"x","y",s,t),d[_+1]=1-Tn(x,c,"y","x",s,e);break}}static fromJSON(t){return new Eo(t.width,t.height,t.depth,t.segments,t.radius)}}const hv=new Eo(1,1,1,1,.09),fv=new rn(.5,.5,1,14).rotateX(Math.PI/2).toNonIndexed(),dv=new ve({vertexColors:!0,metalness:.41,roughness:.44}),pv=new le({vertexColors:!0});function ze(n,t){const e=[[],[]];function i(a,l,c=!1){const u=new Ot(l),h=new Float32Array(a.attributes.position.count*3);for(let f=0;f<h.length;f+=3)u.toArray(h,f);a.setAttribute("color",new en(h,3)),e[+c].push(a)}function r(a,l,c,u,h,f,d,g=0,x=!1){i(hv.clone().scale(u,h,f).rotateZ(g).translate(a,l,c),d,x)}function s(a,l,c,u,h,f,d=!1){i(fv.clone().scale(u,u,h).translate(a,l,c),f,d)}function o(a,l,c,u=!1){const h=new xu(a.map(f=>new P(...f)));i(new ds(h,12,l,6).toNonIndexed(),c,u)}t(r,s,o),e.forEach((a,l)=>{a.length&&n.add(new Mt(hd(a),l?pv:dv))})}const Mn=2369588,qe=11188928,Qr=16755526,_i=16725030,jn=9109480,mv=new yo;function fd(n){const t=mv.load(n);return t.colorSpace=Pe,t.anisotropy=4,t}function gv(){const n={value:0},t=new nn({uniforms:{art:{value:fd(uv)},clock:n},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D art;uniform float clock;
 void main(){
 float sweep=fract(v.y*.82-clock*.16);
 float flicker=.94+.06*sin(clock*8.)+.21*smoothstep(.945,1.,sweep);
 float rows=1.-.18*max(0.,sin(v.y*620.))*clamp(1.-fwidth(v.y)*130.,0.,1.);
 gl_FragColor=vec4(texture2D(art,v).rgb*rows*flicker*1.42,1.);
 }`});for(const[e,i,r,s,o]of[[-5.7,8.4,105,5.4,.62],[5.83,9,53,5.7,-.68],[5.3,13,-5.8,5,0]]){const a=new Mt(new Ie(s,s*1.5),t);a.position.set(e,i,r),a.rotation.y=o,Dt.add(a);const l=new Mt(new Fn(s+.23,s*1.5+.23,.16),new ve({color:Mn}));l.position.z=-.11,a.add(l),ge(a,0,0,.1,s*1.7,s*2,_i).material.opacity=.22}return n}function xv(n,t,e){t(-16,9.6,1,50,12,qe),t(-12.5,34.35,6.5,.7,10,qe),t(-12.5,-15.75,6.5,.5,5,qe),t(-9,-6.3,2,.6,4,qe),t(-8.5,-14.95,1.1,1.9,4.5,qe),n(-12.1,4.44,-11.1,7.8,.7,10.3,qe,!1,1);for(let i=0;i<3;i++)n(-12,-.09,-7.8-i*3.2,8,.18,3.6,qe,!1,2);n(-12.2,4.75,30,9,.42,8,qe,!1,1);for(let i of[26.6,33.4])n(-7.12,2.3,i,.45,4.6,.31,qe,!1,1),n(-6.87,2.2,i,.079,4.33,.14,jn,!0);e(-7,3.65,30,6.2,1,"SANEI    //    SERVICE","#8affe8",Math.PI/2),e(-5.25,2.94,31.9,3,1,"←  SERVICE","#8affe8",.3),n(-6.46,1.46,31.49,.12,2.91,.12,Mn),e(-12.51,2.45,33.8,5,1,"→  中央通り","#ffd9a6",Math.PI),e(-12.7,2.24,-15.46,4.61,1.05,"RECEPTION   →","#83ffd7"),e(-12.74,3.41,-5.51,5.21,.94,"搬入口   /   01","#8affe8"),n(-12.7,3.54,-5.75,5.7,1.33,.38,Mn);for(let i=0;i<6;i++){const r=26-i*6;n(-15.39,2.1,r,.16,4.2,5.8,13424336,!1,i%2?4:7),n(-15.24,2.98,r,.19,.114,4.6,i%2?jn:Qr,!0),ge(Dt,-15.08,2.94,r,2,3,i%2?jn:Qr).material.opacity=.39;for(let s=0;s<3;s++)n(-15.21+s*.25,3.5,r,.215,.212,6,qe,!1,5);n(-11.4,5.2,r,8,.29,.29,Mn),i%2===0&&(t(-14.61,r,1.5,2,1.38,qe,1),n(-14.61,1.22,r,1.51,.1,2.03,Qr,!0))}for(let i of[20,9,-3])t(-10.57,i,1.79,2.3,2.24,qe,7),n(-10.58,2.26,i,1.8,.05,2.37,jn,!0);for(let i of[17,1,-11])n(-12.7,3.81,i,3.1,.17,.58,Mn),n(-12.7,3.71,i,2.83,.07,.42,jn,!0),ge(Dt,-12.7,3.57,i,4,1,jn);for(let i=30;i>-12;i-=2)n(-12.7,.018,i,.086,.028,1.46,16761650)}function _v(n,t,e){t(.4,64,2.86,6.52,2.64,qe,1),n(.4,1.59,67.28,2.64,1.87,.11,qe,!1,7),n(.4,.44,67.36,3,.24,.25,Mn),n(.4,2.68,64,3,.13,6.71,qe,!1,5);for(let i of[-1,1]){n(.4+i*1.28,1.5,67.4,.083,1.73,.092,_i,!0),ge(Dt,.4+i*1.28,.9,67.49,1.7,2,_i);for(let r of[61.47,65.94,66.72]){const s=new Mt(new rn(.442,.442,.37,18),new ve({color:1118482}));s.rotation.z=Math.PI/2,s.position.set(.4+i*1.405,.43,r),Dt.add(s)}n(.4+i*1.44,1.37,64,.056,.16,6.47,Qr,!0)}e(.4,1.95,67.36,1.85,.51,"三栄   CARGO","#e6e2ca");for(let i of[-1,1])t(5.1*i,57,1.94,1.3,1.08,qe,1),n(5.1*i,.91,57,1.97,.08,1.33,Qr,!0)}function vv(n,t,e){for(let i of[-6.6,6.6])for(let r of[-18,-25])t(i,r,1.74,1.62,3.59,qe,7),n(i,3.3,r,1.78,.058,1.69,_i,!0);for(let i of[-4,-2,0])n(i,1.47,-11,.084,.74,.085,Mn),n(i,1.77,-11,.94,.56,.077,Mn),e(i,1.78,-10.948,.84,.36,"▲  SANEI","#c6e9ff");for(let i of[-3.5,1.5,6.35])n(i,.009,-32.5,.06,.018,9,jn,!0);for(let i of[-28,-32.8,-37])n(0,3.42,i,15.6,.24,.31,qe,!1,5),n(0,3.29,i,14,.028,.059,jn,!0)}function Mv(n,t,e){yv(n,t,e),xv(n,t,e),_v(n,t,e),vv(n,t,e);const i=lv(n),r=gv(),s=fd(ud);s.wrapS=$s,s.repeat.x=2;const o=new Mt(new rn(116,116,146,96,1,!0),new le({side:tn,map:s,fog:!1,color:12442341,depthWrite:!1}));o.scale.x=-1,o.renderOrder=-1,Dt.add(o);const a=[];for(let l=0;l<4;l++){const c=new ae;ze(c,u=>{u(0,0,0,3.2,.61,1.49,Mn),u(.14,.45,0,1.85,.52,1.29,2309451),u(-1.55,-.1,0,.25,.151,1.59,_i,0,!0),u(1.6,-.03,0,.11,.18,1.38,jn,0,!0)}),ge(c,-1.74,-.08,0,2.4,.86,_i),Dt.add(c),a.push(c)}return(l,c)=>{o.position.set(c.x,23,c.z),i(l),r.value=l,a.forEach((u,h)=>{const f=h%2?1:-1;u.position.set(((l*(7+h)+h*13)%52-26)*f,14+2*h+.42*Math.sin(l+h),[98,84,49,32][h]),u.position.x+=ne(u.position.z),u.rotation.y=f<0?Math.PI:0,u.visible=Math.abs(u.position.z-c.z)<57})}}function yv(n,t,e){const i=new Xa(new vi(1,20,18),new nn({vertexShader:`varying vec2 st; varying vec3 tint;
 void main(){st=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st; varying vec3 tint;
 void main(){
 float rim=sin(3.14159*st.y);
 float rib=.73+.27*smoothstep(.06,.24,abs(fract(st.y*18.)-.5));
 gl_FragColor=vec4(tint*rim*rim*1.8*rib+vec3(.25,.047,.003)*pow(rim,9.),1.);
 }`}),48);let r=0;for(let s of[107,94,87,43]){const o=l=>4.37+.041*l*l,a=new Mo(new ce(-7,o(7),s),new ce(0,2.36,s),new ce(7,o(7),s));Dt.add(new Mt(new ds(a,24,.026,5),new le({color:658706})));for(let l=0;l<12;l++){const c=(l-5.5)*1.12,u=o(c)-.48;i.setMatrixAt(r,new $t().makeScale(.244,.353,.244).setPosition(c,u,s)),i.setColorAt(r++,new Ot(l%4===1?16760416:16727316)),n(c,u+.39,s,.061,.22,.061,Mn);for(let h of[-1,1])n(c,u+.32*h,s,.219,.083,.23,Mn);l%3===1&&(ge(Dt,c,u,s+.21,1.73,1.63,_i).material.opacity=.37)}}Dt.add(i);for(let s of[-1,1]){t(s*5.25,37,.64,.68,6.4,9643802),n(s*5.25,1,37,.74,2,.78,Mn);for(let o of[1.85,4.4,5.8])n(s*5.25,o,37,.78,.09,.79,Qr,!0);n(s*5.25,3.1,37.36,.048,2.42,.05,_i,!0)}n(0,4.88,37,13,.35,.48,12398358),n(0,5.91,37,14,.46,.79,12398358),n(0,6.21,37,14.6,.22,.92,Mn),n(0,5.69,37.4,13.85,.05,.07,_i,!0),e(0,5.39,37.5,3.7,1.16,"新宿   夜市","#ffb85e"),e(-5.64,3.32,33.69,3.1,.64,"←  搬入口   SERVICE","#80ffe6");for(let s of[2.88,3.75])n(-5.65,s,33.53,3.23,.066,.21,jn,!0)}class vr extends Mt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new cn;const i=this,r=e.color!==void 0?new Ot(e.color):new Ot(8355711),s=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||vr.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new Ai,h=new P,f=new P,d=new P,g=new $t,x=new P(0,0,-1),m=new pe,p=new P,_=new P,M=new pe,v=new $t,b=this.camera,T=new ii(s,o,{samples:c,type:hs}),A=new nn({name:l.name!==void 0?l.name:"unspecified",uniforms:kf.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=T.texture,A.uniforms.color.value=r,A.uniforms.textureMatrix.value=v,this.material=A,this.onBeforeRender=function(R,S,y){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(y.matrixWorld),g.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(y.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),_.subVectors(f,x),_.reflect(h).negate(),_.add(f),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(h),b.lookAt(_),b.far=y.far,b.updateMatrixWorld(),b.projectionMatrix.copy(y.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(b.projectionMatrix),v.multiply(b.matrixWorldInverse),v.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(b.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const U=b.projectionMatrix;M.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],M.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],M.z=-1,M.w=(1+U.elements[10])/U.elements[14],m.multiplyScalar(2/m.dot(M)),U.elements[2]=m.x,U.elements[6]=m.y,U.elements[10]=m.z+1-a,U.elements[14]=m.w,i.visible=!1;const O=R.getRenderTarget(),L=R.xr.enabled,V=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(T),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(S,b),R.xr.enabled=L,R.shadowMap.autoUpdate=V,R.setRenderTarget(O);const k=y.viewport;k!==void 0&&R.state.viewport(k),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()}}}vr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Da=3.2,ya=4.4,Xs=1.6;function Sv(){const n=new ve({color:16777215,roughness:.82,metalness:.04});return n.onBeforeCompile=t=>{t.uniforms.lightning={value:0},n.userData.shader=t,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 fP;varying vec3 fN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vec4 fw=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 fw=instanceMatrix*fw;
 #endif
 fP=(modelMatrix*fw).xyz;
 vec3 fn=objectNormal;
 #ifdef USE_INSTANCING
 fn=mat3(instanceMatrix)*fn;
 #endif
 fN=normalize(mat3(modelMatrix)*fn);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
 varying vec3 fP;varying vec3 fN;uniform float lightning;
 float fh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float fnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(fh(i),fh(i+vec2(1,0)),f.x),mix(fh(i+vec2(0,1)),fh(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){return fnoise(p)*.62+fnoise(p*2.7)*.38;}
 vec3 fAlbedo;float fRough;vec3 fGlow;float fHeight;
 void facade(){
 vec3 n=normalize(fN);
 float side=n.x>0.?1.:0.;
 float u=abs(n.x)>.5?fP.z*sign(n.x):fP.x*-sign(n.z+.0001);
 float y=fP.y;
 float id=floor((fP.z+6.)/8.)+side*17.+(abs(n.x)>.5?0.:41.);
 float style=floor(fh(vec2(id,3.1))*4.);
 vec3 tint=style<1.?vec3(.40,.17,.11):style<2.?vec3(.27,.14,.11):style<3.?vec3(.47,.43,.38):vec3(.62,.62,.6);
 tint*=.75+.5*fh(vec2(id,7.));
 // Masonry
 float course=style<2.?.075:style<3.?.42:.11, unit=style<2.?.23:style<3.?.9:.11;
 float row=floor(y/course),bu=u/unit+.5*mod(row,2.);
 vec2 cell=vec2(floor(bu),row);
 vec2 f=vec2(fract(bu),fract(y/course));
 float mortarW=style<3.?.08:.06;
 float mortar=1.-smoothstep(0.,mortarW,min(f.x,1.-f.x)*unit/course*.5)*smoothstep(0.,mortarW*1.6,min(f.y,1.-f.y));
 vec3 col=tint*(.78+.44*fh(cell))*(1.-.5*mortar);
 col=mix(col,vec3(.55,.53,.5)*.6,mortar*(style<2.?.65:.3));
 fHeight=-mortar*.6;
 // Grime: darker at street level, rain streaks under every sill.
 float grime=fbm(vec2(u*.6,y*.12))*.6+fnoise(vec2(u*3.,y*.25))*.4;
 float streak=fnoise(vec2(u*5.,y*.08))*fnoise(vec2(u*11.,1.));
 col*=mix(.55,1.05,grime)*(1.-.35*streak)*(1.-.35*smoothstep(8.,0.,y));
 fRough=.86-.32*streak-.2*mortar*0.;
 fGlow=vec3(0.);
 if(abs(n.y)>.5){fAlbedo=vec3(.06,.065,.07)*(.6+grime*.6);fRough=.5;fHeight=0.;return;}
 // Windows above the shop floor.
 float k=floor((y-${ya.toFixed(2)})/${Da.toFixed(2)}),vy=y-${ya.toFixed(2)}-k*${Da.toFixed(2)};
 float cu=floor(u/${Xs.toFixed(2)}),hu=u-cu*${Xs.toFixed(2)};
 float upper=step(${ya.toFixed(2)},y);
 // Cornice band at each floor line.
 float band=upper*(1.-step(.22,vy))*step(.001,vy);
 col=mix(col,tint*1.25+.06,band*.8);fHeight+=band*.3;
 vec2 w=vec2(hu-.8,vy-1.45);
 vec2 hw=vec2(.43,.78);
 vec2 frame=abs(w)-hw;
 float inWin=upper*step(max(frame.x,frame.y),0.);
 float surround=upper*step(max(frame.x,frame.y),.09)*(1.-inWin);
 float sill=upper*step(abs(w.x),.56)*step(abs(w.y+hw.y+.07),.06);
 col=mix(col,vec3(.5,.48,.45)*.75,max(surround*.85,sill));
 fHeight+=sill*.7+surround*.25;
 // Rain stain dripping from the sill corners.
 float drip=upper*step(abs(abs(w.x)-.4),.05)*smoothstep(-hw.y-1.4,-hw.y,w.y)*step(w.y,-hw.y)*fnoise(vec2(u*20.,y*2.));
 col*=1.-.4*drip;
 if(inWin>0.){
 float r=fh(vec2(cu+id*13.,k));
 vec2 q=(w+hw)/(hw*2.);
 float mullion=step(abs(q.x-.5),.025)+step(abs(q.y-.62),.02);
 vec3 glass=vec3(.02,.03,.04)+vec3(.05,.07,.09)*q.y;
 if(r<.3){
 vec3 room=r<.1?vec3(1.,.62,.3):r<.18?vec3(.55,.75,1.):r<.24?vec3(1.,.3,.6):vec3(.9,.85,.7);
 float blinds=r>.16?.55+.45*step(.5,fract(q.y*14.)):1.;
 float curtain=smoothstep(.0,.25,q.x)*smoothstep(1.,.75,q.x);
 float lamp=.35+.65*smoothstep(1.2,.0,length(q-vec2(.5,.8)));
 fGlow=room*blinds*mix(.25,1.,curtain)*lamp*(.9+.1*sin(r*90.))*1.35;
 glass=room*.03;
 }else if(r>.93){glass=vec3(.0);fHeight-=.5;}
 col=mix(glass,vec3(.08),mullion);fGlow*=1.-mullion;
 fRough=.08+.5*mullion;
 }
 fAlbedo=col;
 }
 `).replace("#include <map_fragment>",`#include <map_fragment>
facade();diffuseColor.rgb=fAlbedo;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=fRough;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {float hx=dFdx(fHeight),hy=dFdy(fHeight);
 vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
 vec3 r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
 vec3 grad=sign(det)*(hx*r1+hy*r2)*.9;
 normal=normalize(abs(det)*normal-grad);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=fGlow+fAlbedo*lightning*.9;`)},n}function ms(n,t,e,i=!0){const r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);const s=new zi(r);return i&&(s.colorSpace=Pe),s.anisotropy=4,s}const we=(()=>{let n=9;return()=>(n=n*16807%2147483647)/2147483647})();function gs(n,t,e,i=0){return n.position.set(t+ne(e),i,e),Dt.add(n),n}const Ev=ms(256,320,(n,t,e)=>{n.fillStyle="#d9d2c0",n.fillRect(0,0,t,e),n.fillStyle="#2a2826",n.font="bold 30px serif",n.fillText("新宿 NIGHT POST",12,38),n.fillRect(10,48,t-20,3);for(let r=0;r<3;r++)for(let s=0;s<20;s++)n.globalAlpha=.55,n.fillRect(12+r*80,64+s*12,62*(s%5===4?.5:1),5);n.globalAlpha=1,n.fillStyle="#57534c",n.fillRect(150,70,90,70);const i=n.createRadialGradient(t*.7,e*.8,10,t*.7,e*.8,200);i.addColorStop(0,"rgba(40,30,20,.45)"),i.addColorStop(1,"rgba(40,30,20,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)}),dd=ms(512,32,(n,t,e)=>{n.fillStyle="#f2c418",n.fillRect(0,0,t,e),n.fillStyle="#111";for(let i=-40;i<t;i+=64)n.beginPath(),n.moveTo(i,0),n.lineTo(i+24,0),n.lineTo(i+48,e),n.lineTo(i+24,e),n.fill()});dd.wrapS=$s;const bv=ms(256,64,(n,t,e)=>{n.fillStyle="#c9c4ba",n.fillRect(0,0,t,e),n.fillStyle="#e05a12";for(let i=-60;i<t;i+=56)n.beginPath(),n.moveTo(i,e),n.lineTo(i+28,e),n.lineTo(i+60,0),n.lineTo(i+32,0),n.fill()}),wv=ms(128,128,(n,t,e)=>{n.fillStyle="#16130f",n.fillRect(0,0,t,e),n.strokeStyle="#5b5349",n.lineWidth=5,n.beginPath(),n.arc(64,64,60,0,7),n.stroke();for(let i=-4;i<=4;i++)n.fillStyle="#4a4239",n.fillRect(14,60+i*12,100,6)}),Tv=ms(64,128,(n,t,e)=>{const i=n.createRadialGradient(32,96,2,32,80,62);i.addColorStop(0,"rgba(255,250,220,1)"),i.addColorStop(.25,"rgba(255,190,70,.9)"),i.addColorStop(.6,"rgba(255,80,10,.45)"),i.addColorStop(1,"rgba(120,20,0,0)"),n.fillStyle=i,n.beginPath(),n.moveTo(32,0),n.quadraticCurveTo(64,70,52,110),n.quadraticCurveTo(32,128,12,110),n.quadraticCurveTo(0,70,32,0),n.fill()});function Av(){const n=new pu(1,0),t=520,e=n.attributes.position;for(let l=0;l<e.count;l++)e.setXYZ(l,e.getX(l)*(1+Math.sin(l*3.1)*.2),e.getY(l)*(1+Math.cos(l*1.7)*.25),e.getZ(l));n.computeVertexNormals();const i=new Xa(n,new ve({color:16777215,roughness:.9,flatShading:!0}),t),r=new $t,s=new Oi,o=new Nn,a=new Ot;for(let l=0;l<t;l++){const c=20+we()*104,u=we()<.5?-1:1,h=we()<.35,f=h?u*(4.6+we()*1.6):(we()-.5)*10.4,d=h?.05+we()*.16:.025+we()*.07;o.set(we()*6,we()*6,we()*6),s.setFromEuler(o),r.compose(new P(f,d*.5,c),s,new P(d*(1+we()),d*(.5+we()*.6),d*(1+we()))),i.setMatrixAt(l,r);const g=we()<.3;i.setColorAt(l,g?a.setRGB(.32+we()*.1,.13,.08):a.setScalar(.26+we()*.2))}i.frustumCulled=!1,Dt.add(i)}function Rv(){const n=new ve({map:Ev,roughness:.55,transparent:!1,side:Oe});for(let t=0;t<46;t++){const e=22+we()*100,i=(we()-.5)*13,r=new Mt(new Ie(.42,.52),n);r.rotation.set(-Math.PI/2+(we()-.5)*.2,0,we()*6);const s=new ae;s.add(r),r.position.y=.008+we()*.01,gs(s,i,e)}}function fi(n,t,e=0){const i=[[0,0],[.19,0],[.19,.03],[.16,.03],[.045,.72],[0,.74]].map(([l,c])=>new it(l,c)),r=ms(8,64,l=>{l.fillStyle="#ff5a14",l.fillRect(0,0,8,64),l.fillStyle="#e8ecea",l.fillRect(0,14,8,8),l.fillRect(0,30,8,7)}),s=new Mt(new vu(i,18),new ve({map:r,roughness:.45,emissive:3804928})),o=new ae;o.add(s);const a=new Mt(new Fn(.42,.035,.42),new ve({color:1776411}));return a.position.y=.017,o.add(a),o.rotation.set(e,we()*6,e?.3:0),e&&(o.position.y=.18),gs(o,n,t,e?.17:0)}function Is(n,t,e,i,r=.95){const s=new P(n+ne(t),r,t),o=new P(e+ne(i),r,i),a=s.clone().lerp(o,.5);a.y-=.18;const l=new Mo(s,a,o),c=l.getPoints(20),u=[],h=[],f=[],d=s.distanceTo(o);c.forEach((p,_)=>{const M=Math.sin(_*.9)*.012;u.push(p.x+M,p.y+.04,p.z,p.x-M,p.y-.04,p.z),h.push(_/20*d*2,1,_/20*d*2,0),_&&f.push(_*2-2,_*2-1,_*2,_*2-1,_*2+1,_*2)});const g=new ue;g.setAttribute("position",new Vt(u,3)),g.setAttribute("uv",new Vt(h,2)),g.setIndex(f),g.computeVertexNormals();const x=new Mt(g,new ve({map:dd,side:Oe,roughness:.4,emissive:2760704}));x.frustumCulled=!1;const m=new ae;m.add(x),Dt.add(m);for(const p of[s,o]){const _=new Mt(new rn(.03,.035,r+.05,8),new ve({color:3355184,metalness:.6,roughness:.4}));_.position.set(p.x,(r+.05)/2,p.z),m.add(_)}}function Gc(n,t,e=0){const i=new _u([[-.3,0],[.3,0],[.12,.2],[.1,.8],[-.1,.8],[-.12,.2]].map(u=>new it(...u))),r=new Ya(i,{depth:2,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1}).translate(0,0,-1),s=r.attributes.uv;for(let u=0;u<s.count;u++)s.setXY(u,s.getX(u)*.5+.5,s.getY(u)*1.25);const o=new Mt(r,new ve({map:bv,roughness:.8})),a=new ae;a.add(o),a.rotation.y=Math.PI/2+e,gs(a,n,t);const l=n+ne(t),c=new P(Math.abs(Math.cos(e))+.3,.8,Math.abs(Math.sin(e))+.3);bo.push(new Sn(new P(l-c.x,0,t-c.z),new P(l+c.x,.8,t+c.z)))}function Cv(n,t,e){const i=new ae,r=new _u;[[-2.2,.32],[2.2,.32],[2.25,.72],[2.05,.86],[1.15,.94],[.55,1.38],[-.85,1.42],[-1.55,.98],[-2.2,.9],[-2.3,.6]].forEach(([x,m],p)=>p?r.lineTo(x,m):r.moveTo(x,m));const s=new Ya(r,{depth:1.7,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:4}).translate(0,0,-.85),o=s.attributes.position;for(let x=0;x<o.count;x++){const m=o.getX(x);m>1.4&&(o.setY(x,o.getY(x)-(m-1.4)*.18+Math.sin(o.getZ(x)*9)*.03),o.setX(x,m-(m-1.4)*.25))}s.computeVertexNormals();const a=new ve({color:7040624,metalness:.75,roughness:.32});i.add(new Mt(s,a));const l=new ve({color:461067,metalness:.9,roughness:.08});for(const x of[-1,1]){const m=new Mt(new Ie(1.95,.38),l);m.position.set(-.18,1.14,x*.94),m.rotation.y=x<0?Math.PI:0,i.add(m);for(const _ of[-1.4,1.45]){const M=new Mt(new rn(.34,.34,.24,20),new ve({color:855310,roughness:.9}));M.rotation.x=Math.PI/2,M.position.set(_,.34,x*.78),i.add(M);const v=new Mt(new rn(.2,.2,.25,12),new ve({color:10133411,metalness:.9,roughness:.3}));v.rotation.x=Math.PI/2,v.position.copy(M.position),i.add(v)}const p=new Mt(new Fn(.06,.12,.36),new le({color:16718346}));p.position.set(-2.3,.76,x*.56),i.add(p),ge(i,-2.4,.76,x*.56,.9,.5,16722448).material.opacity=.6}const c=new Mt(new Fn(.05,.1,.32),new le({color:16773846}));c.position.set(1.85,.66,-.55),i.add(c),ge(i,1.95,.66,-.55,1.4,.8,16773324).material.opacity=.55,i.rotation.y=e,i.position.y=-.04,i.rotation.z=.03,gs(i,n,t);const u=n+ne(t),h=Math.abs(Math.cos(e)),f=Math.abs(Math.sin(e)),d=2.3*h+.9*f,g=2.3*f+.9*h;bo.push(new Sn(new P(u-d,0,t-g),new P(u+d,1.4,t+g)))}function tf(n,t,e=!0){const i=gs(new ae,n,t),r=new Mt(new rn(.3,.3,.9,18,1,!0),new ve({color:4008478,metalness:.6,roughness:.7,side:Oe}));r.position.y=.45,i.add(r);const s=[],o=new Wa({map:Tv,blending:Un,depthWrite:!1,transparent:!0});for(let d=0;d<7;d++){const g=new cu(o.clone());i.add(g),s.push(g)}const a=new So(16742954,e?26:0,9);a.position.y=1.4,e&&i.add(a);const l=60,c=new Float32Array(l*3),u=Array.from({length:l},()=>[we(),we(),we()]),h=new ue;h.setAttribute("position",new en(c,3));const f=new uu(h,new qa({color:16752704,size:.05,blending:Un,transparent:!0,depthWrite:!1}));return f.frustumCulled=!1,i.add(f),d=>{s.forEach((g,x)=>{const m=(d*1.6+x/7)%1;g.position.set(Math.sin(x*2.3+d*3)*.12,.9+m*.9,Math.cos(x*1.7+d*2.6)*.12);const p=(1-m)*.75+.2;g.scale.set(p*.7,p,1),g.material.opacity=Math.sin(m*Math.PI)*.95}),a.intensity=22+6*Math.sin(d*17)+4*Math.sin(d*31),u.forEach(([g,x,m],p)=>{const _=(d*(.25+m*.3)+g)%1;c[p*3]=Math.sin(x*40+d*(1+m))*.4*_,c[p*3+1]=1+_*4.5,c[p*3+2]=Math.cos(g*40+d)*.4*_}),h.attributes.position.needsUpdate=!0}}const pd=[[-1.5,111],[2.1,93],[-2.4,73],[1.4,47],[-1.2,28]];let md=[];function Pv(){Av(),Rv();const n=new ve({map:wv,roughness:.5,metalness:.5});for(const[t,e]of pd){const i=new Mt(new dr(.42,24),n);i.rotation.x=-Math.PI/2;const r=new ae;r.add(i),i.position.y=.012,gs(r,t,e)}Cv(3.7,103.5,.42),fi(1.6,101.6),fi(2.1,106.8,1.35),fi(-4.9,96),fi(-4.4,95.2),fi(4.6,78,1.4),fi(-.4,86.5),fi(4.8,40),fi(4.3,41.4),fi(-4.8,30.5),Gc(-3.4,89,.15),Gc(-1.2,88.6,-.05),Gc(3.9,44,.5),Is(5.6,108,5.7,115.5),Is(5.7,115.5,5.6,121),Is(-5.6,82,-5.6,88),Is(-5.6,88,-5.4,93.5),Is(-3.4,89,-1.2,88.6,.86),md=[tf(-4.9,84.2),tf(4.7,52,!1)]}function Lv(n,t){md.forEach(e=>e(n))}const Iv=""+new URL("surfaces-CID2gnXC.png",import.meta.url).href,Dv=""+new URL("detail-u0zd7Gj5.png",import.meta.url).href,Uv=""+new URL("market-DRZ64UfT.webp",import.meta.url).href,ce=P,Dt=new vo,bo=[],gd=Sv();function ef(n){const t=new yo().load(n,()=>e.forEach(i=>i.needsUpdate=!0));t.colorSpace=Pe;const e=[0,1,2,3].map(i=>{const r=t.clone();return r.repeat.set(.486,.486),r.offset.set(i%2*.5+.007,i<2?.507:.007),r.anisotropy=4,r});return e}const Ua=[...ef(Iv),...ef(Dv)],Nv=new Eo(1,1,1,2,.11),xd=new Fn,Sa=new Map;function mi(n,t,e,i,r,s,o,a,l=!1,c=-1){const u=c===10?gd:l?new le({color:a}):new ve({color:a,map:Ua[c]||null,bumpMap:Ua[c]||null,bumpScale:c===2?.012:.026,roughness:c===5?.39:.64,metalness:.19}),h=new Mt(n===Dt?xd:Nv,u);return h.position.set(t,e,i),h.scale.set(r,s,o),n.add(h),h}function rt(n,t,e,i,r,s,o=2438208,a=!1,l=-1){const c=o+":"+a+":"+l;Sa.has(c)||Sa.set(c,[]),cd(e,s,(u,h)=>Sa.get(c).push([n,t,u,i,r,h,o,a,l]))}function Ka(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);const r=new zi(i);return r.colorSpace=Pe,r}const Fv=Ka(128,128,n=>{const t=n.createRadialGradient(64,64,0,64,64,64);for(const[e,i]of[[0,1],[.12,.6],[.4,.19],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+i+")");n.fillStyle=t,n.fillRect(0,0,128,128)});function ge(n,t,e,i,r,s,o){const a=new cu(new Wa({map:Fv,color:o,blending:Un,depthWrite:!1,transparent:!0,opacity:.8}));return a.position.set(t,e,i),a.scale.set(r,s,1),n.add(a),a}function co(n,t,e,i=7){n.save(),n.lineJoin=n.lineCap="round",n.strokeStyle=e,n.shadowColor=e,n.shadowBlur=i*4,n.lineWidth=i,t(n),t(n),n.shadowBlur=0,n.strokeStyle="rgba(255,255,255,.82)",n.lineWidth=i*.34,t(n),n.restore()}function Zn(n,t,e,i,r,s,o="#ff4433",a=0){const l=Ka(768,192,(u,h,f)=>{u.fillStyle="#05080b",u.fillRect(0,0,h,f),co(u,d=>d.strokeRect(9,9,h-18,f-18),o,4),u.textAlign="center",u.font="bold 104px sans-serif",co(u,d=>d.strokeText(s,h/2,132,h-70),o,5)}),c=new Mt(new Ie(i,r),new le({map:l,side:Oe}));c.position.set(n,t,e),c.rotation.y=a,Dt.add(c)}const Je=16721686,hn=9632511,ye=1647402;function Ln(n,t,e,i,r=40){const s=new So(i,r,11);s.position.set(n,t,e),Dt.add(s)}function Ye(n,t,e,i,r,s,o=0){rt(n,r/2,t,e,r,i,s,!1,o),cd(t,i,(a,l)=>{const c=Math.max(1,Math.ceil(Math.abs(ne(a+l/2)-ne(a-l/2))/.55));for(let u=0;u<c;u++){const h=a-l/2+u*l/c,f=h+l/c;bo.push(new Sn(new ce(n+Math.min(ne(h),ne(f))-e/2,0,h),new ce(n+Math.max(ne(h),ne(f))+e/2,r,f)))}})}const _d={value:0};function Ov(){const n=vr.ReflectorShader,t=new vr(new Ie(80,144),{textureWidth:832,textureHeight:480,multisample:0,shader:{...n,uniforms:{...n.uniforms,time:_d},vertexShader:`varying vec2 p;
`+n.vertexShader.replace("vUv =","p=position.xy; vUv ="),fragmentShader:`varying vec2 p;uniform float time;

 float gh(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
 float gn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}
 float gf(vec2 q){return gn(q)*.5+gn(q*2.03)*.25+gn(q*4.1)*.15+gn(q*8.3)*.1;}
 vec2 ripple(vec2 q){
 vec2 cell=floor(q),f=fract(q)-.5,acc=vec2(0.);
 float r=gh(cell),t=fract(time*.9+r);
 float d=length(f-(vec2(gh(cell+3.1),gh(cell+7.7))-.5)*.5);
 float ring=sin((d-t*.45)*48.)*smoothstep(.45*t+.05,.45*t,d)*smoothstep(0.,.1,d)*(1.-t);
 return normalize(f+.0001)*ring;
 }
 `+n.fragmentShader.replace(/vec4 base =[^]*?1\.0 \);/,`
 // Asphalt grit, puddles that mirror the street, rough wet tarmac between.
 float grit=gh(floor(p*180.)),grain=gf(p*7.);
 float puddle=smoothstep(.52,.6,gf(p*.32+vec2(3.,9.))+.18*gf(p*1.7));
 vec2 rip=(ripple(p*2.6)+ripple(p*2.6+.5))*puddle*.012;
 float stretch=(1.-puddle);
 vec2 jitter=vec2(grit-.5,gh(floor(p*90.)+5.)-.5)*.012*stretch+vec2(0.,(grain-.5)*.05*stretch);
 vec2 uv=vUv.xy/vUv.w+jitter+rip;
 vec3 r=texture2D(tDiffuse,uv).rgb;
 // Rough tarmac smears highlights along the view axis.
 vec3 smear=(texture2D(tDiffuse,uv+vec2(0.,.012)).rgb+texture2D(tDiffuse,uv-vec2(0.,.018)).rgb+texture2D(tDiffuse,uv+vec2(.004,.03)).rgb)/3.;
 r=mix(smear,r,puddle*.85+.15);
 vec3 tar=vec3(.028,.027,.026)*(.55+grain*.8+grit*.25);
 float sheen=mix(.32+.25*grain,.95,puddle);
 vec3 col=tar*(1.-puddle*.85)+r*sheen*mix(.55+grit*.5,1.,puddle);
 gl_FragColor=vec4(col,1.);
 `)}});t.name="wetRoad",t.position.z=66,t.rotation.x=-Math.PI/2,Dt.add(t)}const Rn=new ae,In=16768940,nf=14351103,ie=12042177;function Bv(n,t,e,i){const r=Ka(160,768,o=>{o.fillStyle="#0b080a",o.fillRect(0,0,160,768),co(o,a=>a.strokeRect(10,10,140,748),i,5),o.font="bold 112px sans-serif",o.textAlign="center",o.textBaseline="middle",Array.from(e).forEach((a,l)=>co(o,c=>c.strokeText(a,80,60+(l+.5)*640/e.length),i,6))});rt(n,4.45,t,.96,4.6,.25,ye);const s=new Mt(new Ie(.94,4.58),new le({map:r}));s.position.set(n,4.45,t+.13),Dt.add(s),ge(Dt,n,4.4,t+.2,2.8,7,i).material.opacity=.38}function zv(){const n=new yo().load(Uv);n.colorSpace=Pe;const t=[0,1,2,3].map(r=>{const s=new Ie(7.04,2.72),o=s.getAttribute("uv");for(let a=0;a<o.count;a++)o.setY(a,.753-r*.25+o.getY(a)*.243);return new Mt(s,new le({map:n,color:13815504}))}),e=["大衆酒場   •   YOKOCHO","自動販売機   /   24H","コンビニ   •   MARKET","義体クリニック   +   NEO"],i=[16738857,13495039,6422508,16723824];for(let r of[-1,1]){for(let s=4;s<16;s++){if(s===9||s===6||s===4&&r<0)continue;const o=-2+s*8,a=(s+(r>0?1:3))%4,l=t[a].clone();if(l.position.set(r*7.64,1.49,o),l.rotation.y=-r*Math.PI/2,Dt.add(l),rt(r*7.73,1.55,o,.165,3.1,7.3,ye),rt(r*7.19,2.94,o,.96,.18,7,ye),rt(r*6.76,2.82,o,.04,.064,6.82,i[a],!0),rt(r*7.42,.13,o,.79,.23,7.42,ie,!1,0),Zn(r*7.41,3.42,o,6.47,.66,e[a],"#fff0ce",-r*Math.PI/2),a===0)for(let c=-3;c<=3;c++){const u=new Mt(new vi(1,12,9),new le({color:c%2?16533788:In}));u.scale.set(.159,.235,.159),u.position.set(r*6.77,2.55,o+c*.92),Dt.add(u),rt(r*6.77,2.32,o+c*.92,.127,.047,.127,ye)}}for(let s of[34,67,74,99]){Ye(r*5.96,s,.66,.81,7.42,ie,0);for(let o=.4;o<1.6;o+=.41)rt(r*5.96,o,s,.7,.17,.84,16756530);rt(r*5.96,6.24,s,.77,.14,.89,hn,!0)}}for(let r of[-1,1]){rt(r*5.39,.012,70,.049,.012,74,15903814,!1,0);for(let s=36;s<=104;s+=4)rt(r*5.38,.026,s,.112,.025,.22,16760922,!0),rt(r*5.2,.015,s,.16,.024,1.08,ye,!1,5)}for(let r=26;r<122;r+=5)rt(0,.012,r,.115,.018,2.33,ie,!1,0);for(let r of[34,99])rt(0,7.42,r,14,1.03,.68,ye),rt(0,6.86,r,10,.069,.42,hn,!0),Zn(0,7.42,r+.39,8,.96,r===34?"↑   SANEI   /   40 m":"新宿中央駅    SHINJUKU   ↗","#ccfff5");rt(0,7.32,70,23,.91,6.89,ie,!1,0);for(let r of[66.8,73.2])rt(0,7.49,r,23,.62,1.16,ie,!1,5),rt(0,7.57,r,21,.052,1.19,Je,!0);for(let r=-6;r<=6;r+=2)rt(r,6.79,70,.33,.42,6.55,ye);for(let r of[-3,3])rt(r,6.5,70,.17,.19,6.4,In,!0)}function kv(){zv();for(let n of[-1,1]){n>0?Ye(n*8.8,59,2,130,16,16777215,10):(Ye(-8.8,10,2,32,16,16777215,10),Ye(-8.8,79,2,90,16,16777215,10),rt(-8.8,11,30,2,12,8,16777215,!1,10));for(let t=0;t<16;t++){const e=-2+t*8,i=t%2===+(n>0)?Je:hn;if(t===4&&n<0)continue;t===11||t===12||t===10||t===6?rt(n*8.8,10,8*t-2,2.1,13,7.9,16777215,!1,10):rt(n*8.6,19,e,2,10+t*3%17,7.9,16777215,!1,10);const r=t>=4&&t%2!==+(n>0)&&t!==9;for(let s=0;s<4;s++){const o=ya+s*Da;for(let a=-2;a<=2;a++){const l=(Math.floor((e+a*Xs)/Xs)+.5)*Xs;!r&&Math.random()<.3&&(rt(n*7.58,o+.42,l,.36,.44,.68,8226185,!1,5),rt(n*7.39,o+.42,l,.02,.3,.3,1777958),rt(n*7.71,o+.18,l,.16,.035,.6,ye))}if(r){rt(n*7.15,o+.04,e,1.2,.06,4.2,1711392),rt(n*6.58,o+1.04,e,.05,.05,4.2,1711392),rt(n*6.58,o+.55,e,.03,.03,4.2,1711392);for(let a=-2;a<=2;a++)rt(n*6.58,o+.52,e+a*1.02,.05,1.02,.05,1711392);if(s<3)for(let a=0;a<11;a++)rt(n*7.2,o+.1+a*Da/11,e-1.75+a*.32,.9,.035,.24,2106408)}}for(const s of[-3.92,3.92])rt(n*7.68,9.5,e+s,.13,19,.13,2830388,!1,5);(t<4||t===9||t===6)&&rt(n*7.74,1.55,e,.25,3.1,6.7,11974335,!1,6);for(let s of[-1,1])rt(n*7.44,1.5,e+s*3.25,.42,3.04,.16,ie,!1,5),rt(n*7.27,.17,e+s*3.25,.3,.33,.36,16625722,!1,1);rt(n*7.4,2,e+2.89,.32,1.33,.62,ie,!1,7),rt(n*7.23,2.45,e+2.89,.02,.042,.16,In,!0);for(let s=0;s<3;s++){rt(n*(7.21-s*.21),4.66,e,.123,.16,7.98,ie,!1,5);for(let o of[-2,2])rt(n*(7.21-s*.21),4.66,e+o,.155,.204,.075,ye)}rt(n*7.15,3.95,e,1.45,.28,7.6,ye),rt(n*6.48,3.83,e,.075,.06,7.3,i,!0);for(let s of[3.47,3.68])rt(n*7.46,4.5,e+s,.18,9,.16,ie,!1,1);if((t<4||t===9||t===6)&&Zn(n*7.46,3.48,e,6.5,.69,["焼肉  •  SUMI","夜市  NIGHT MARKET","電器  DENKI","居酒屋  KAZE"][t%4],i===Je?"#ff6547":"#ffdfa0",-n*Math.PI/2),(t<4||t%2===+(n>0))&&Bv(n*6.36,e-2,["三栄研究所","ラーメン","居酒屋","カラオケ","東京電機","焼き鳥","中央通り","薬局"][t%4+(n>0?4:0)],i===Je?"#ff351b":"#90edff"),n===1&&t!==9)for(let s=0;s<4;s++){const o=new Mo(new ce(-8,9+s*.35,e),new ce(0,4.5+s*.7,e+1+s*.7),new ce(8,10,e-1));Dt.add(new Mt(new ds(o,16,.025,5),new le({color:329996})))}if(t%2===0)for(let s=0;s<3;s++){const o=e+s*.7;rt(n*6.32,.47,o,.17,.94,.17,ye),rt(n*6.32,.79,o,.18,.064,.18,In,!0)}}rt(n*5.63,.013,59,.12,.023,130,11121323)}for(let n of[1,19,42,76,109])for(let t=-5;t<=5;t++)rt(t,.012,n,.53,.017,3,ie,!1,0);Ye(0,124,17,1,6,ie,1);for(let[n,t]of[[-4,14],[3.9,6],[-3,-1],[4.3,21]]){Ye(n,t,2.85,1.08,1.18,ie,1);for(let e of[-1,1])rt(n+1.15*e,.61,t,.18,1.27,1.14,ye),rt(n+.84*e,.89,t,.38,.095,1.11,In,!0);for(let e=0;e<5;e++)rt(n,.26+e*.066,t,1.33,.033,1.1,ye)}Ln(-5,3,12,Je,72),Ln(5,3,5,hn,48),Ln(5,3,19,Je,70)}function Wc(n,t,e,i){for(const r of[-1,1]){const s=t+r*1.65,o=(n===-6?8.4:12.4)*r;Ye((s+o)/2,n,Math.abs(o-s),.55,4.6,ie);const a=Math.max(1,Math.round(Math.abs(o-s)/3.7)),l=Math.abs(o-s)/a;for(let c=0;c<a;c++){const u=s+r*l*(c+.5);rt(u,2.15,n+.282,l-.03,4.29,.017,ie,!1,c===0?4:0),rt(u+r*l*.5,2.12,n+.29,.048,4.22,.046,ye)}rt(s,1.7,n,.26,3.4,.87,ie,!1,5),rt(s+r*.47,1.62,n+.32,.6,1.04,.18,15001322,!1,7),rt(s+r*.47,1.36,n+.42,.25,.053,.04,i,!0);for(let c=0;c<5;c++)rt(s,.27+c*.15,n+.458,.23,.069,.032,c%2?15707447:ye);rt(s,1.72,n+.45,.052,3,.05,i,!0),rt((s+o)/2,1.05,n,Math.abs(o-s),.22,.6,8594204),rt((s+o)/2,.16,n,Math.abs(o-s),.3,.63,ye)}rt(t,3.92,n,3.52,1.37,.76,ie,!1,1),rt(t,3.21,n,3.27,.06,.7,i,!0),Zn(t,3.81,n+.4,3.36,.84,e,"#ffe3ad"),ge(Dt,t,3.17,n+.56,5,1.42,i)}function Hv(){Wc(-6,0,"01   入口   ENTRY",nf);for(let n=0;n<10;n++){const t=(n-4.5)*3.4,e=47-Math.abs(n-4.5)*5;rt(t,4.5+e/2,-17,3.39,e,21,ie,!1,0),rt(t+1.64,4.5+e/2,-6.34,.25,e,.71,ye);for(let i=10;i<e+3;i+=2.25){rt(t,i,-6.46,3.16,1.23,.15,ye);for(let r=-2;r<=2;r++)Math.random()<.52&&rt(t+r*.57,i,-6.34,.45,.93,.11,9943739,!0)}rt(t,e+4.6,-6.45,.18,.32,.18,Je,!0),ge(Dt,t,e+4.7,-6,2,2,Je)}rt(0,7.36,-6.14,16,4,.68,ye),Zn(0,7.35,-5.78,14.7,3.34,"▲  SANEI   LABS","#c8ffff");for(let n of[-1,1]){rt(n*6.9,4,-5.72,.16,8,.3,Je,!0),ge(Dt,n*6.9,4,-5.44,2.5,9,Je),n>0?(Ye(12.3,-24,.8,36,4.6,ie),Ye(10,-6,4,.55,4.6,ie)):(Ye(-12.3,-29,.8,26,4.6,ie),Ye(-8.3,-15,.8,2,4.6,ie),Ye(-8.3,-8,.8,4,4.6,ie));for(let t=0;t<9;t++){if(n<0&&t===1)continue;const e=-8-t*4,i=n>0||e<-16?4:0;if(rt(n*i+n*7.86,2,e,.17,4.2,3.97,13488590,!1,t%3===0?0:4),(t+n)%3===0){rt(n*i+n*7.62,2.19,e,.29,2.07,1.68,ie,!1,7);for(let r=0;r<4;r++)rt(n*i+n*7.59,3.58,e-.54+r*.31,.14,.87,.13,ie,!1,5),rt(n*i+n*7.45,1.39,e-.54+r*.31,.045,.047,.068,r%2?Je:hn,!0)}rt(n*i+n*7.68,.48,e,.16,.052,4,ye),rt(n*i+n*7.66,3.48,e,.21,.26,4,ie,!1,5),rt(n*i+n*7.74,1,e,.12,.19,4,9122083),rt(n*i+n*7.69,.2,e,.22,.4,4,ye),rt(n*i+n*7.66,2,e-2,.24,4,.11,ye);for(let r=0;r<3;r++)rt(n*(5.7+r*.38),3.85,e,.24,.31,4,r===1?8726553:ye)}}for(let n=-1;n<5;n++)for(let t=0;t<9;t++)n===-1&&t<2||(rt(-6+n*4,-.1,-8-t*4,4,.2,4,15393496,!1,2),rt(-6+n*4,4.32,-8-t*4,4,.3,4,ie,!1,1));for(let n=-7;n>-42;n-=4){rt(0,3.99,n,24,.13,.22,ye);for(let t of n===-15?[-3]:[-3,3]){const e=n<-27?hn:n<-15?Je:In;rt(t,3.8,n,2.65,.15,.6,ye),rt(t,3.7,n,2.35,.068,.4,e,!0),ge(Dt,t,3.64,n,4,1.1,e).material.opacity=.54}}Wc(-16,4,"02   研究   LAB",Je),Wc(-27,-3.5,"03   LIFTS",hn),Ye(0,-42,24,.6,4.5,ie,1),Ye(-2,-11,6,1.28,1.12,ie,1),Zn(-2,.65,-10.34,3.24,.73,"受付    RECEPTION","#dddac3"),Zn(-1,2.28,-15.69,5,1.12,"RESEARCH   →","#ffcb89"),Zn(2,2.18,-26.68,5.2,1.16,"←   LIFTS  03","#96fdff");for(let n of[-5,0,5]){Ye(n,-21.5,2.96,1.65,1.09,ie),rt(n,1.11,-21.5,3.1,.13,1.8,ye);for(let t=-1;t<=1;t++)rt(n+t,1.53,-21.7,.69,.48,.27,ye),rt(n+t,1.53,-21.54,.56,.38,.07,ie,!1,3),rt(n+t,1.39,-21.49,.42,.025,.04,hn,!0)}for(let n of[-6,-1,4])for(let t of[-31,-35]){Ye(n,t,2.4,1.56,3.21,ie,1);for(let e of[-1,1])for(let i=0;i<2;i++){rt(n,.8+1.55*i,t+e*.793,2.3,1.52,.039,ie,!1,3);for(let r=0;r<8;r++)rt(n-1+.31*r,.32+1.55*i,t+e*.826,.065,.034,.034,r%3?hn:Je,!0)}rt(n,3.13,t,2.42,.048,1.67,hn,!0)}Ln(0,3,-6,nf,56),Ln(3,3,-13,In,42),Ln(1,3,-19,Je,68),Ln(-4,2.7,-25,Je,44),Ln(-3,3,-30,hn,52),Ln(2,3,-39,In,53),Ye(2,-39.8,1.6,1.25,1.07,ie,1),rt(2,1.08,-39.8,1.62,.04,1.27,In,!0),Zn(2,2.43,-41.65,4.4,1.05,"↑    LIFT   01F","#ffd882");for(let n of[-12,-23,-32,-39])for(let t=0;t<3;t++){const e=new xu([new ce(-7,3.77,n),new ce(-4,3.16+t*.13,n+.5),new ce(0,3.91,n+.4),new ce(5,3.21+t*.16,n),new ce(7,3.72,n)]);Dt.add(new Mt(new ds(e,24,.034,6),new ve({color:t===1?7480088:1512987})))}Rn.visible=!1,Dt.add(Rn),mi(Rn,0,0,0,.48,.48,.075,1319964),mi(Rn,0,0,.046,.26,.26,.035,16757035,!0);for(let n=-3;n<=3;n++)for(let t of[-1,1])mi(Rn,n*.062,.26*t,0,.022,.1,.022,In,!0),mi(Rn,.26*t,n*.062,0,.1,.022,.022,In,!0);ge(Rn,0,0,.09,1.8,1.8,16753960)}const Vv={bowl:n=>{n.beginPath(),n.moveTo(40,120),n.quadraticCurveTo(128,250,216,120),n.closePath(),n.moveTo(70,60),n.lineTo(150,110),n.moveTo(100,40),n.lineTo(170,105),n.moveTo(90,200),n.lineTo(166,200)},eye:n=>{n.beginPath(),n.moveTo(24,128),n.quadraticCurveTo(128,30,232,128),n.quadraticCurveTo(128,226,24,128),n.moveTo(168,128),n.arc(128,128,40,0,7),n.moveTo(140,128),n.arc(128,128,12,0,7);for(let t=0;t<5;t++)n.moveTo(60+t*34,62-(t%4?6:0)),n.lineTo(52+t*38,30)},cat:n=>{n.beginPath(),n.moveTo(50,90),n.lineTo(70,30),n.lineTo(105,72),n.quadraticCurveTo(128,66,151,72),n.lineTo(186,30),n.lineTo(206,90),n.quadraticCurveTo(230,200,128,214),n.quadraticCurveTo(26,200,50,90),n.moveTo(110,120),n.arc(98,120,12,0,7),n.moveTo(170,120),n.arc(158,120,12,0,7),n.moveTo(112,160),n.quadraticCurveTo(128,176,144,160),n.moveTo(40,150),n.lineTo(90,156),n.moveTo(216,150),n.lineTo(166,156)},koi:n=>{n.beginPath(),n.moveTo(30,128),n.quadraticCurveTo(110,50,190,118),n.lineTo(232,80),n.lineTo(222,128),n.lineTo(232,176),n.lineTo(190,138),n.quadraticCurveTo(110,206,30,128),n.moveTo(74,118),n.arc(68,118,6,0,7),n.moveTo(110,80),n.quadraticCurveTo(130,128,110,176)},sake:n=>{n.beginPath(),n.moveTo(108,20),n.lineTo(148,20),n.lineTo(148,70),n.quadraticCurveTo(196,100,196,150),n.lineTo(196,236),n.lineTo(60,236),n.lineTo(60,150),n.quadraticCurveTo(60,100,108,70),n.closePath(),n.moveTo(80,140),n.lineTo(176,140),n.lineTo(176,200),n.lineTo(80,200),n.closePath()},arrows:n=>{n.beginPath();for(let t=0;t<3;t++)n.moveTo(60,60+t*58),n.lineTo(128,100+t*58),n.lineTo(196,60+t*58)}};function Gv(n,t,e,i,r,s,o=1.6){const a=Ka(256,256,c=>co(c,Vv[i],r,9)),l=new Mt(new Ie(o,o),new le({map:a,transparent:!0,blending:Un,depthWrite:!1,side:Oe}));l.position.set(n,t,e),l.rotation.y=s,Dt.add(l),ge(Dt,n,t,e,o*2.2,o*2.2,new Ot(r).getHex()).material.opacity=.32}function Wv(){const n=["bowl","eye","cat","koi","sake","arrows"],t=["#ffb340","#ff4fd8","#ff5ad2","#ff6a3a","#5ff0ff","#ffd060"];let e=0;for(const i of[-1,1])for(let r=1;r<16;r+=2){const s=-2+r*8+(i>0?3:-1);if(s<22)continue;const o=e++%n.length;Gv(i*7.45,6.6+r%3*1.4,s,n[o],t[(o+r)%t.length],-i*Math.PI/2,1.5+r%2*.4)}}function Xv(){Dt.background=new Ot(1908777),Dt.fog=new Ga(2500659,.017),Dt.add(new td(13161727,6967368,.62));const n=new f0(11850985,1.05);n.position.set(8,25,10),Dt.add(n),Ov(),kv(),Hv(),ld(Dt,bo,0,hn,(e,i,r,s,o,a,l,c=-1,u=!1)=>rt(e,i,r,s,o,a,l,u,c)),Ln(8,3,-11,hn,36),Ln(-8,3,-21,In,28),Ln(8,3,-33,hn,26);const t=Mv(rt,Ye,Zn);Pv(),Wv(),rv(Dt);for(const e of Sa.values()){const i=mi(Dt,...e[0]);Dt.remove(i);const r=new Xa(xd,i.material,e.length);e.forEach(([s,o,a,l,c,u],h)=>r.setMatrixAt(h,iv(s,o,a,l,c,u))),Dt.add(r)}return t}const aa=document.getElementById("slow"),Kn={left:0,cool:0,clock:0,mix:0},$a=[],qv=new ce(0,0,1),Xc=new _o,ks=new ce;function Yv(){Object.assign(Kn,{left:0,cool:0,clock:0,mix:0});for(const n of $a)n.removeFromParent(),n.visible=!1}function jv(){return Kn.cool>0?!1:(Kn.left=4,Kn.cool=12,!0)}function Zv(n,t){const e=Kn,i=Math.min(n,e.left);e.left=Math.max(0,e.left-n),e.cool=Math.max(0,e.cool-n),e.mix=Ue.damp(e.mix,e.left?1:0,12,n);const r=t?"RB / R1":matchMedia("(pointer:coarse)").matches?"":"B",s=(r?r+"  ":"")+(e.left?"SLOW "+e.left.toFixed(1)+"s":"BULLET TIME"+(e.cool?" "+Math.ceil(e.cool)+"s":""));aa.textContent!==s&&(aa.textContent=s),aa.classList.toggle("engaged",!!e.left),aa.style.setProperty("--meter",100*(e.left?e.left/4:1-e.cool/8)+"%");const o=n-.75*i;return e.clock+=o,o}function Kv(){const n=new ae,t=new Mt(new rn(.018,.004,.65,7).rotateX(Math.PI/2),new le({color:16732181}));t.position.z=-.325,n.add(t);const e=new Mt(new vi(.035,8,6),new le({color:16773053}));return n.add(e),ge(n,0,0,0,.54,.54,16729364),$a.push(n),n}function rf(n,t,e){const i=$a.find(r=>!r.visible)||Kv();n.add(i),i.visible=!0,i.position.copy((t.drone?t.aura:t.pulse).getWorldPosition(ks)),n.worldToLocal(i.position),i.dir=new ce().subVectors(e,i.position).normalize(),i.quaternion.setFromUnitVectors(qv,i.dir),i.damage=t.drone?6:9,i.life=1.25}function $v(n,t,e){let i=0;for(const r of $a){if(!r.visible)continue;Xc.set(r.position,r.dir);const s=n*26;let o=s;for(const l of e){if(l.containsPoint(r.position)){o=0;break}Xc.intersectBox(l,ks)&&(o=Math.min(o,ks.distanceTo(r.position)))}const a=Ue.clamp(ks.subVectors(t,r.position).dot(r.dir),0,o);Xc.at(a,ks).distanceToSquared(t)<.32**2&&o>0?(i+=r.damage,r.visible=!1):o<s||(r.life-=n)<=0?r.visible=!1:r.position.addScaledVector(r.dir,s)}return i}const Ci=28,nr=22,qc=7,Ea=11,un=n=>document.getElementById(n),Ja=new P,Gl=new ii(1,1,{depthBuffer:!1}),Wl=new vo,Jv=new le({color:16777215,side:Oe,depthTest:!1}),Yc=new WeakMap,Na=new Set,ir=un("analysis"),Ut=ir.getContext("2d");let Fa=-1/0;const qr={scan:{value:0},reach:{value:0},thermal:{value:Gl.texture},depthFrame:{value:null},unproject:{value:new $t},source:{value:Ja}},Qv=`
 uniform float scan,reach;
 uniform vec3 source;
 uniform mat4 unproject;
 uniform sampler2D thermal,depthFrame;
 vec3 analyse(vec3 col,vec2 uv){
 float gray=dot(col,vec3(.26,.63,.11));
 float lines=.93+.07*cos(gl_FragCoord.y*2.);
 vec3 vision=mix(col,vec3(gray*1.35+.013,gray*.21,gray*.13),.79)*lines;
 if(reach<31.){
 float z=texture2D(depthFrame,uv).x;
 vec4 p=unproject*vec4(uv*2.-1.,z*2.-1.,1.);
 float front=length(p.xyz/p.w-source)-reach;
 vision+=vec3(1.,.116,.046)*(1.-smoothstep(.0,.65,abs(front)))*.79;
 vision+=vec3(.24,.018,.01)*exp(-abs(front)*.48);
 }
 vec2 stepUV=1.35/vec2(textureSize(thermal,0));
 float m=texture2D(thermal,uv).r;
 float edge=0.;
 for(int i=0;i<4;i++){
 vec2 offset=i<2?vec2(stepUV.x,0.):vec2(0.,stepUV.y);
 edge=max(edge,abs(texture2D(thermal,uv+offset*(i%2==0?1.:-1.)).r-m));
 }
 vision+=m*vec3(.44,.028,.016)*lines+edge*vec3(1.,.32,.15);
 return mix(col,vision,scan);
 }`;function tM(){Na.clear(),Fa=-1/0,qr.scan.value=0,ir.hidden=un("intel").hidden=!0}function eM(n,t){return n-Fa<Ea?!1:(Fa=n,Na.clear(),t.getWorldPosition(Ja),!0)}function nM(n){if(!Yc.has(n)){const t=new ae;n.g.traverse(e=>{if(!e.isMesh||e.material.transparent)return;const i=new Mt(e.geometry,Jv);i.matrixAutoUpdate=i.matrixWorldAutoUpdate=!1,i.matrixWorld=e.matrixWorld,t.add(i)}),Yc.set(n,t)}Wl.add(Yc.get(n))}function sf(n,t,e,i){if(n.applyMatrix4(t.matrixWorldInverse),n.z>=0)return[n.x>=0?e+1:-1,i/2];n.applyMatrix4(t.projectionMatrix);const s=n.x*n.x+n.y*n.y;let o=1;for(let a=0;a<5;a++)o-=(o*(.822+.116*o*o*s)-1)/(.822+.348*o*o*s);return[(1+n.x*o)*e/2,(1-n.y*o)*i/2]}function iM(n,t,e,i){const{x:r,y:s,half:o,height:a,color:l}=n;if(Ut.strokeStyle=Ut.fillStyle=t?"#fff4d9":l,Ut.lineWidth=t?2:1.3,Ut.beginPath(),n.off){const f=r<e/2?1:-1,d=Math.min(e-12,Math.max(12,r)),g=Math.min(i*.77,Math.max(i*.23,s));Ut.moveTo(d,g),Ut.lineTo(d+f*8,g-6),Ut.lineTo(d+f*8,g+6),Ut.fill();return}const c=Math.min(13,o*.6);for(let f of[-1,1])for(let d of[-1,1]){const g=r+f*o,x=s+d*a;Ut.moveTo(g-f*c,x),Ut.lineTo(g,x),Ut.lineTo(g,x-d*c)}Ut.stroke(),t&&(Ut.textAlign="center",Ut.font="bold 12px monospace",Ut.fillText(n.id+" / "+n.dist.toFixed(1)+" M",r,Math.max(i*.18,s-a-9)));const u=n.e.hp,h=n.e.drone?2:3;Ut.fillStyle=l;for(let f=0;f<h;f++)Ut.globalAlpha=f<u?1:.26,Ut.fillRect(r-o+f*o*2/h,s+a+5,o*2/h-2,3);Ut.globalAlpha=1}function rM(n,t,e,i,r){if(e<530||i<350)return;const s=Math.min(76,i*.097,e*.078),o=t.getWorldDirection(new P),a=Math.atan2(o.x,-o.z),l=h=>{const f=h.x-t.position.x,d=h.z-t.position.z;return[f*Math.cos(a)+d*Math.sin(a),d*Math.cos(a)-f*Math.sin(a)]};Ut.save(),Ut.translate(e*.964-s,i*.19+s);const c=(h,f,d)=>{Ut.beginPath(),Ut.arc(h,f,d,0,2*Math.PI)};Ut.lineWidth=1,c(0,0,s),Ut.fillStyle="#140507bd",Ut.fill(),Ut.strokeStyle="#ff766baa",Ut.stroke(),Ut.clip(),Ut.strokeStyle="#ff887757",c(0,0,s*.5),Ut.stroke(),Ut.fillStyle="#ff786128",Ut.beginPath(),Ut.moveTo(0,0);const u=Math.atan(t.aspect*Math.tan(t.fov*Math.PI/360));if(Ut.arc(0,0,s,-Math.PI/2-u,-Math.PI/2+u),Ut.closePath(),Ut.fill(),r*nr<Ci){const[h,f]=l(Ja);c(h*s/Ci,f*s/Ci,s*r*nr/Ci),Ut.strokeStyle="#ff6246",Ut.stroke()}for(const h of n){const[f,d]=l(h.e.p),g=s/Math.max(Ci,Math.hypot(f,d)+2),x=f*g,m=d*g;Ut.fillStyle=h.color,h.e.drone?(c(x,m,3),Ut.fill()):Ut.fillRect(x-3,m-3,6,6),h===n[0]&&(c(x,m,6),Ut.strokeStyle="#fff",Ut.stroke())}Ut.fillStyle="white",Ut.beginPath(),Ut.moveTo(0,-5),Ut.lineTo(3,3),Ut.lineTo(-3,3),Ut.fill(),Ut.restore()}function sM(n,t,e,i,r,s,o=0){const a=r-Fa,l=a<qc,u=(s.using?"LB / L1":matchMedia("(pointer:coarse)").matches?"◎":"Q")+"  PULSE"+(a<Ea?"  "+Math.ceil(Ea-a)+"s":"");if(un("scan").textContent!==u&&(un("scan").textContent=u),un("scan").classList.toggle("charging",a<Ea),ir.hidden=un("intel").hidden=!l,qr.scan.value=l?Math.min(1,(qc-a)*3):0,!l)return;const h=innerWidth,f=innerHeight;(ir.width!==h||ir.height!==f)&&(ir.width=h,ir.height=f),Ut.clearRect(0,0,h,f),Ut.shadowColor="#160000",Ut.shadowBlur=4,qr.reach.value=a*nr,qr.depthFrame.value=e.depthTexture,qr.unproject.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),Gl.setSize(Math.ceil(e.width*.7),Math.ceil(e.height*.7)),Wl.clear();const d=[];for(const[S,y]of i.entries()){if(!y.hp)continue;const I=y.g.getWorldPosition(new P);if(y.drone||(I.y+=.93),a<=Ci/nr+.09&&I.distanceTo(Ja)<=Math.min(Ci,a*nr)&&Na.add(y),!Na.has(y))continue;nM(y);const U=y.p.distanceTo(t.position),[O,L]=sf(I.clone(),t,h,f),V=O<8||O>h-8||L<8||L>f-8,k=Math.min(f*.33,Math.max(11,Math.abs(L-sf(I.add(new P(0,1,0)),t,h,f)[1]))),K=y.g.visible&&y.alert,H=K?y.timer+Math.max(0,y.flinch)<.86?"IMMINENT":"HIGH":U>(y.drone?13:16)?"OUT OF RANGE":"OBSTRUCTED",ct=K?"#ff5038":"#ffca60",dt=(y.drone?"D":"S")+String(S+1).padStart(2,"0");d.push({x:O,y:L,off:V,e:y,id:dt,dist:U,danger:K,threat:H,color:ct,half:Math.max(10,k*(y.drone?.87:.43)),height:Math.max(9,k*(y.drone?.36:1.06)),rank:V?h+f+U:Math.hypot(O-h/2,L-f/2)})}n.setRenderTarget(Gl),n.render(Wl,t),d.sort((S,y)=>S.rank-y.rank);const g=d[0];for(const S of d)iM(S,S===g,h,f);rM(d,t,h,f,a);const x=a*nr<Ci,m=un("intel");m.style.borderColor=g?.color||"#ff4631";const p=(x?"SWEEP  "+Math.round(a*nr)+" M":"TRACKING  "+d.length)+"   //   "+Math.ceil(qc-a)+"s";if(un("feed").textContent=p,un("stats").hidden=!g,un("unit").textContent=g?g.id+"  "+(g.e.drone?"SENTINEL":"CYBER GUARD"):x?"Scanning…":"No contacts",!g)return;const{e:_,dist:M,danger:v,threat:b,color:T}=g;un("risk").style.color=T,un("risk").textContent="THREAT  /  "+b,un("readings").textContent="HP "+_.hp+"/"+(_.drone?2:3)+"   DMG "+(_.drone?6:9)+"   "+M.toFixed(1)+" M";const A=Math.max(0,_.timer)+Math.max(0,_.flinch),R=A+3*Math.min(A,o*.25);un("status").textContent=g.off?"TURN TO TARGET":v?"FIRE IN  "+R.toFixed(1)+" s":"NO FIRING LINE"}const An=2567993,of=9675693,oM=16744482;function bu(n,t,e,i,r,s){const o=new Mt(t,e);return n.add(o),o.position.set(i,r,s),o}function Xl(n,t,e,i,r,s,o){return bu(n,new pr(r,s,7,56),new le({color:o}),t,e,i)}function vd(n,t,e,i,r,s,o){return bu(n,new rn(r,r,s,32),new ve({color:o,metalness:.45,roughness:.31}),t,e,i)}function aM(n){const t=vr.ReflectorShader,e=new vr(new Ie(16,12),{textureWidth:432,textureHeight:256,multisample:0,shader:{...t,fragmentShader:t.fragmentShader.replace(/vec4 base =[^]*?1\.0 \);/,`
 vec2 uv=vUv.xy/vUv.w;
 vec3 reflection=.4*texture2D(tDiffuse,uv).rgb;
 for(int j=1;j<=3;j++){
 vec2 delta=vec2(.001,.004)*float(j);
 reflection+=.1*(texture2D(tDiffuse,uv+delta).rgb+texture2D(tDiffuse,uv-delta).rgb);
 }
 gl_FragColor=vec4(reflection,.265);`)}});e.material.transparent=!0,e.material.depthWrite=!1,e.rotation.x=-Math.PI/2,e.position.y=.005,n.add(e)}function cM(n,t,e,i,r,s){const o=vd(n,t,e+.081,i,.31,.16,An),a=new ae;o.add(a),a.position.y=.17,ze(a,(u,h,f)=>{u(.26,.43,0,.28,1,.32,r,-.52),u(.29,.41,.16,.11,.65,.023,An,-.52);for(let[d,g]of[[0,0],[.51,.87]])h(d,g,0,.43,.49,An),h(d,g,.25,.31,.035,of),h(d,g,.274,.18,.02,An);f([[-.13,.03,0],[-.1,.69,0],[.42,1.11,0],[.63,.93,0]],.045,An)});const l=new ae;a.add(l),l.position.set(.51,.87,0),ze(l,(u,h,f)=>{u(.47,0,0,.87,.21,.24,r),u(.92,-.096,0,.19,.42,.19,of),u(.92,-.315,0,.083,.16,.08,An);for(let d of[-1,1])u(.92+d*.094,-.404,0,.046,.19,.074,An,d*.29);f([[0,.14,0],[.32,.26,0],[.78,.22,0],[.92,.06,0]],.027,An)});const c=ge(l,.92,-.51,0,.58,.58,9236479);s.push(u=>{o.rotation.y=(t>0?Math.PI:0)+.36*Math.sin(u+t),a.rotation.z=.23*Math.cos(u*1.3+i),l.rotation.z=.24*Math.sin(u*1.8+t)-.21,c.material.opacity=Math.max(0,Math.sin(3*u+t))*(.68+.3*Math.sin(u*59))})}function lM(n,t,e,i,r,s,o,a){const l=Math.min(i,r)*.48;for(let f of[.24,s-.24]){vd(n,t,f,e,l,.48,An);for(let d of[-1,1])Xl(n,t,f+.138*d,e,l,.024,o).rotation.x=Math.PI/2}const c=new n0({color:6938111,transparent:!0,opacity:.28,roughness:.14,metalness:.17,depthWrite:!1,side:Oe});bu(n,new rn(l*.94,l*.94,s-.96,36,1,!0),c,t,s/2,e);const u=new ae;n.add(u),u.position.set(t,s/2,e),ze(u,(f,d,g)=>{for(let x of[-1,1])f(x*l*.92,0,0,.09,s-.9,.19,An),f(x*l*.86,0,.112,.032,s-.9,.032,o,0,!0),g([[x*.17,.33,0],[x*.37,-.29,.07],[x*.25,-.94,0],[x*.25,-1.3,0]],.032,An);for(let x=0;x<10;x++)f(0,x*.156-.68,0,.36+.11*Math.sin(x*.58),.124,.31,An,x*.08),d(0,x*.156-.68,.163,.063,.02,o,!0)});const h=Xl(n,t,1,e,l*.98,.014,12779519);h.rotation.x=Math.PI/2,ge(n,t,s-.55,e,1.44,1.45,o),a.push(f=>{h.position.y=s/2+(s/2-.6)*Math.sin(f+t),u.rotation.y=.41*Math.sin(f+e)})}function uM(n,t,e,i,r,s){const o=new ae;n.add(o),o.position.set(t,e,i);const a=[];ze(o,(c,u,h)=>{for(let f of[-1,1]){const d=[];for(let g=0;g<36;g++){const x=g*.29,m=f*.42,p=[m*Math.cos(x),g*.054,m*Math.sin(x)];d.push(p),a.push(...p),g%2===0&&h([[0,p[1],0],p],.006,9416447,!0)}h(d,.015,f===1?r:6679295,!0)}});const l=new ue;l.setAttribute("position",new Vt(a,3)),o.add(new uu(l,new qa({color:16777215,size:.059}))),s.push(c=>o.rotation.y=c*.78)}function hM(n,t,e,i,r){const s=[],o=e.color;aM(t);for(let[u,h,f,d,g]of e.props){n===2&&(r.push(new Sn(new ce(u-f/2,0,h-d/2),new ce(u+f/2,g,h+d/2))),lM(t,u,h,f,d,g,o,s)),(n===1||n===3)&&g<1.7&&cM(t,u+Math.sign(u)*f*.28,g,h,n===1?oM:12464690,s),n===4&&g<1.6&&uM(t,u,g+.18,h,o,s);for(let x of[-1,1])i(u+x*(f*.5+.07),.016,h,.028,.012,d+.18,o,-1,!0),i(u,.016,h+x*(d*.5+.07),f+.16,.012,.028,o,-1,!0)}if(n===5)for(let u=0;u<3;u++){const h=Xl(t,0,1.58,-5.19,.64+.15*u,.014,u===1?16761447:o);ze(h,f=>{for(let d=0;d<24;d++){const g=d*Math.PI/12,x=.64+.15*u;f(Math.cos(g)*x,Math.sin(g)*x,0,d%3?.047:.12,.018,.026,16768920,g,!0)}}),s.push(f=>{h.rotation.z=f*(u%2?-.36:.28),h.rotation.y=Math.sin(f+u)*.27})}const a=new Float32Array(900);for(let u=0;u<a.length;u+=3)a[u]=Math.random()*9-4.5,a[u+1]=Math.random()*4,a[u+2]=Math.random()*11-5.5;const l=new ue;l.setAttribute("position",new en(a,3));const c=new uu(l,new qa({size:1.3,sizeAttenuation:!1,color:o,transparent:!0,opacity:.68,depthWrite:!1}));return t.add(c),u=>{c.position.y=.16*Math.cos(u),c.position.x=.21*Math.sin(.7*u),s.forEach(h=>h(u))}}const ts=[{name:"Ground",exit:[2,-39.8],bots:[[-2,-14],[1,-30],[1,99],[-1,70],[1,48],[-1,18]]},{name:"Fabrication",jp:"製造",color:16749881,exit:[3,-5.5],guards:[[-3,-3.5],[2.4,-2.8]],bots:[[.1,2.45],[2,-2.15]],props:[[-1.82,1.5,2.64,1.4,1.2],[2.67,2.37,1.5,.89,2.64],[1.9,-.66,3.5,1.7,1.48],[-.96,-2.7,1.48,1.7,2.9]]},{name:"Cryogenics",jp:"冷却",color:5499647,exit:[-3,-5.5],guards:[[-2,-3.8],[3.5,-3.6]],bots:[[0,1.25],[2.15,-3.6]],props:[[-2.45,1.8,1.55,1.55,3.25],[2.45,1.8,1.55,1.55,3.25],[0,-1.7,2,2,3.45],[3,-1,1.35,1.35,3.25]]},{name:"Robotics",jp:"機械",color:16729143,exit:[2.85,-5.5],guards:[[-3.6,0],[1,-3.45],[3.52,-1.32]],bots:[[-2.2,-3.85],[.12,2.88]],props:[[-1.91,1.6,2.04,1.1,1.18],[1.91,1.6,2.04,1.1,1.18],[-1.7,-1.28,1.42,2.4,2.52],[2,-1.2,1.38,2.11,2.52]]},{name:"Neural link",jp:"神経",color:14121727,exit:[-2.95,-5.5],guards:[[-3.5,-2.7],[1.9,-3.7],[3.68,.22]],bots:[[-1.5,3.18],[1.65,-2.45]],props:[[-2.74,1.4,3.8,1,2.25],[1.69,-.8,4,1,1.25],[-.42,-3.3,1.25,1.25,3]]},{name:"Server vault",jp:"金庫",color:5570506,exit:[0,-4.85],guards:[[-3.62,-3.9],[0,-2.38],[3.6,-3.7]],bots:[[0,1.45],[2.55,-3.95]],props:[[-2.72,1.85,1.21,2,3.06],[2.72,1.85,1.21,2,3.06],[-2,-1.64,1.21,2,3.06],[2,-1.64,1.21,2,3.06],[0,.72,1.9,.72,1.07]]}],Md=new yo().load(ud);Md.colorSpace=Pe;const fM=new Fn,_n=2370096,xn=15068393,jc=16761945;function dM(n){const t=ts[n],e=t.color,i=new vo,r=new ae,s=[];r.position.y=5*n,i.add(r),i.background=new Ot(1054761),i.fog=new Ga(1517624,.026),i.add(new td(14675711,6706532,1.08));const o={value:0},a=new nn({uniforms:{sky:{value:Md},t:o},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D sky;uniform float t;
 void main(){
 vec2 grid=v*vec2(164.,6.);
 float seed=fract(sin(floor(grid.x)*37.56)*893.03);
 grid.y+=t*(.35+seed*.88)+seed*9.;
 vec2 q=fract(grid)-.5;
 float drip=step(.47,seed)*(1.-smoothstep(.04,.2,abs(q.x)))*(1.-smoothstep(.005,.32,abs(q.y-.15)));
 vec3 city=texture2D(sky,v+drip*vec2(.003,-.007)).rgb;
 gl_FragColor=vec4(city*vec3(.35,.52,.64)+drip*vec3(.08,.13,.15),1.);
 }`}),l=new Map;function c(m,p,_,M,v,b,T,A=-1,R=!1){const S=[T,A,R].join("/");l.has(S)||l.set(S,{color:T,tex:A,lit:R,items:[]}),l.get(S).items.push(new $t().makeScale(M,v,b).setPosition(m,p,_))}function u(m,p,_,M,v,b){c(m,v/2,p,_,v,M,xn,b),s.push(new Sn(new ce(m-_/2,0,p-M/2),new ce(m+_/2,v,p+M/2)))}function h(m,p,_,M,v,b,T){const A=document.createElement("canvas");A.width=896,A.height=224;const R=A.getContext("2d");R.fillStyle="#071016",R.fillRect(0,0,896,224),R.fillStyle=R.strokeStyle="#"+T.toString(16).padStart(6,"0"),R.lineWidth=9,R.strokeRect(6,6,884,212),R.font="bold 132px sans-serif",R.textAlign="center",R.fillText(b,448,161,830);const S=new zi(A);S.colorSpace=Pe,S.anisotropy=4;const y=new Mt(new Ie(M,v),new le({map:S}));y.position.set(m,p,_),r.add(y)}for(let m=0;m<3;m++)for(let p=-1;p<4;p++){const _=(p-1)*3.2,M=(m-1)*4;c(_,-.075,M,3.2,.15,4,xn,n===3?1:2),c(_,4.24,M,3.2,.18,4,xn,1),m!==1&&c(_,2.05,m===0?-6.12:6.12,3.2,4.1,.24,xn,p===1?7:4)}for(let m of[-1,1]){const p=new Mt(new Ie(12,3.17),a);p.position.set(m*8.04,2.18,0),p.rotation.y=-m*Math.PI/2,r.add(p),c(8.1*m,.32,0,.24,.64,12,xn,1),c(8.1*m,3.95,0,.24,.52,12,_n),c(7.92*m,.68,0,.18,.054,12,e,-1,!0);for(let _=-6;_<=6;_+=2)c(7.98*m,2.09,_,.21,4.16,.16,_n),c(7.89*m,2.88,_,.038,.71,.05,e,-1,!0);for(let _=0;_<3;_++)c(m*(6.98+_*.25),3.85,0,.17,.19,12,_===0?e:xn,5),c(m*2.26,3.96,-4+_*4,.52,.21,3.52,_n),c(m*2.26,3.84,-4+_*4,.33,.043,3.2,_===1?xn:e,-1,!0);for(let _=-5;_<=5;_+=2){c(m*7.94,.33,_,.1,.44,1.74,xn,5);for(let M=0;M<5;M++)c(m*7.876,.21+M*.058,_,.021,.029,1.33,_n);c(m*7.855,.51,_+.69,.035,.034,.18,e,-1,!0),c(m*7.11,3.78,_,.91,.28,.14,xn,5);for(let M=0;M<3;M++)c(m*4.02,.022,_+M*.15,.19,.01,.057,16760421)}c(m*7.38,.013,0,.065,.016,11.8,e,-1,!0)}for(let m of[-4,0,4]){const p=new So(m===0?16774626:e,m===0?25:46,8);p.position.set(m/3,3.4,m),r.add(p),c(0,4.01,m,16,.13,.2,_n)}const[f,d]=t.exit;if(h(n===5?0:-f*.56,3.53,-5.95,4.7,.87,n+"F   "+t.name.toUpperCase(),e),n<5){c(f,1.65,-5.892,2.46,3.3,.19,xn,5);for(let m of[-1,1])c(f+m*.57,1.54,-5.77,1.1,3,.11,xn,1),c(f+m*1.22,1.58,-5.64,.068,3.17,.12,e,-1,!0);h(f,3.36,-5.72,2.56,.59,"↑  LIFT   "+(n+1)+"F",xn),h(f,1.65,-5.69,1.16,.42,"↑   上へ",e),ge(r,f,3.09,-5.57,3.8,1.8,e)}else u(0,d,1.49,1.28,1.03,7),c(0,1.06,d,1.54,.055,1.33,jc,-1,!0),h(0,2.85,-5.9,2.52,.62,"K-09  CORE",jc);for(let m of[-1,1])c(m*4.51,2,-5.89,.22,3.92,.22,xn,5),h(m*3.98,2.81,-5.74,1.09,.43,"0"+n+" / "+t.jp,e);ld(r,s,n,e,c);const g=hM(n,r,t,c,s),x=[];for(const[m,p,_,M,v]of t.props)if(n!==2)if(u(m,p,_,M,v,n===5?3:n===1?7:n===4?5:1),c(m,v-.09,p,_+.02,.051,M+.02,e,-1,!0),c(m,.152,p,_+.035,.22,M+.035,_n),n===3&&v>2){const b=new ae;b.position.set(m,v+.32,p),r.add(b),x.push(b),ze(b,(T,A)=>{T(0,0,0,.56,.55,.54,4607316);for(let R of[-1,1])T(R*.39,.04,0,.21,.37,.38,_n);A(0,0,.277,.23,.044,e,!0)})}else if(n===4)for(let b=0;b<9;b++)c(m+_*(b-4)/10,v*.52,p+M*.5+.018,.035,v*(.23+.37*Math.abs(Math.sin(b))),.042,e,-1,!0);else if(n===5)for(let b=1;b<=8;b++)c(m-.27*_,b*v/10,p+M*.5+.012,.17,.029,.033,b%3?e:jc,-1,!0);else for(let b=0;b<6;b++)c(m+_*(b-2.5)/7,v+.012,p,.09,.025,M*.91,_n);for(const{items:m,tex:p,color:_,lit:M}of l.values()){const v=M?new le({color:_}):new ve({color:_,map:Ua[p]||null,bumpMap:Ua[p]||null,bumpScale:.011,metalness:.23,roughness:.52}),b=new Xa(fM,v,m.length);m.forEach((T,A)=>b.setMatrixAt(A,T)),r.add(b)}return{world:i,root:r,walls:s,update(m){o.value=m,g(m),x.forEach((p,_)=>p.rotation.y=m*(_%2?1:-1))}}}function pM(){const n=new ae,t=[];ze(n,(r,s,o)=>{r(0,0,0,.58,.322,.5,_n),r(0,.151,0,.42,.091,.4,9936288),r(0,-.12,.06,.43,.11,.46,527121),s(0,0,.248,.24,.08,8951195),s(0,0,.299,.183,.064,526346),s(0,0,.341,.118,.043,16730136,!0);for(let a of[-1,1]){for(let l=0;l<4;l++)r(a*.215,.073-.04*l,.255,.108,.016,.018,593172);r(a*.277,.002,.116,.071,.279,.272,8885143,a*.14),s(a*.249,-.089,.267,.067,.035,_n),s(a*.249,-.089,.29,.033,.012,16760675,!0),r(a*.174,.182,-.115,.019,.188,.02,_n,-a*.23),o([[.16*a,.146,0],[.27*a,.177,-.044],[.36*a,.078,-.02]],.012,10038291),r(.32*a,.046,0,.26,.102,.15,7370362),r(.21*a,.054,.257,.095,.022,.04,16746033,0,!0)}});for(let r of[-1,1]){const s=new Mt(new pr(.216,.046,8,22),new ve({color:6515063}));s.rotation.x=Math.PI/2,s.position.set(.502*r,.072,0),n.add(s);const o=new ae;s.add(o),t.push(o),ze(o,(a,l)=>{l(0,0,0,.11,.071,_n);for(let c=0;c<3;c++)a(0,0,0,.39,.031,.018,1382428,c*Math.PI/3)})}const e=new ae;n.add(e),e.position.set(0,-.182,.15),ze(e,(r,s,o)=>{r(0,0,0,.238,.129,.171,_n),s(0,0,.092,.122,.061,11253427),s(0,0,.13,.093,.021,857629),s(0,0,.144,.052,.012,8781820,!0);for(let a of[-1,1])s(.088*a,0,.091,.032,.024,16490819,!0),r(.112*a,.022,0,.032,.142,.128,8540741)}),ze(n,(r,s,o)=>{for(let a of[-1,1]){for(let l=0;l<6;l++){const c=l*Math.PI/3;r(.502*a+.215*Math.cos(c),.091,.215*Math.sin(c),.041,.085,.04,2172979)}r(.502*a,.073,.214,.109,.034,.048,a>0?9633791:16727839,0,!0),o([[.121*a,-.08,-.167],[.26*a,-.194,-.078],[.39*a,.028,.076]],.014,11618850),r(.34*a,.104,-.16,.057,.27,.17,4344149,-a*.51),r(.392*a,.207,-.069,.05,.039,.023,16737060,-a*.51,!0)}for(let a=0;a<12;a++){const l=a*Math.PI/6;r(.11*Math.cos(l),.11*Math.sin(l),.294,.026,.011,.018,a%3?2633268:16757326,l,a%3===0)}});const i=ge(n,0,0,.377,.9,.9,16729368);return{g:n,p:n.position,drone:!0,pods:t,aura:i,optic:e}}function mM(n,t,e,i,r){n.patrol||(n.p.y=2.47+.29*Math.sin(2.95*e+n.phase)+.13*Math.cos(e*5+n.phase)),n.optic.rotation.set(.21+.18*Math.cos(e*4),.56*Math.sin(e*3+n.phase),-n.bank),n.g.rotation.set(.135*Math.sin(e*3)+.26*Math.max(0,n.flinch/.16),Math.atan2(t.x-n.p.x,t.z-n.p.z),n.bank+.095*Math.sin(e*3+n.phase),"YXZ"),n.pods.forEach((s,o)=>{s.parent.rotation.x=Math.PI/2+.16*Math.sin(e*5+o),s.rotation.z+=i*(o?38:-38)}),n.aura.material.color.set(n.flinch>0?16777215:16728596),n.aura.scale.setScalar(r&&n.timer<.75?1.63:.57),n.flinch-=i}const{damp:Vr,clamp:ca,smoothstep:Ds}=Ue,wu=.96,{sin:la,cos:gM}=Math;function xM(n,t,e){const i=new ae;n.add(i),e(i);let r=0,s=0,o=0,a=0,l=0,c=0,u=0,h=0,f=0;return({dt:d,t:g,p:x,yaw:m,pitch:p,aim:_,run:M,advance:v,strafe:b,loading:T,kick:A,damage:R,shake:S})=>{g<=d+1e-5&&(r=s=o=a=l=c=u=0,h=m,f=p);const y=v/d;r=Vr(r,ca(y/3,0,1),13,d),s=Vr(s,M&&!_&&y>5?1:0,10,d),o=Vr(o,_&&!T?1:0,18,d),l=Vr(l,ca(b,-1,1),9,d),a+=v*(1.97-.43*s),c=Vr(c,ca((m-h)/d,-3,3),9,d),u=Vr(u,ca((p-f)/d,-3,3),9,d),h=m,f=p;const I=r*(1-.71*o),U=la(g*2.04),O=-gM(a*2)*I,L=I*la(a),V=R*S,k=1-T/wu,K=Ds(k,0,.27)*(1-Ds(k,.72,1)),H=Ds(k,.13,.45)*(1-Ds(k,.55,.86)),ct=1-Ds(g,0,.65);x.y=1.57+S*(O*(.021+s*.014)+U*.006),t.rotation.set(p+S*(.012*A+.0035*O)+V*.017,m,S*(.013*L-.023*l)+V*.026*la(g*35),"YXZ"),t.fov=77-25*o+4*s,t.updateProjectionMatrix();const dt=S*(1-.9*o);n.position.set(.15-.145*o+dt*(.017*L+.009*c)-.057*K-.047*s,-.226+.07*o+dt*(.011*O+.006*u+.003*U)-.046*s-.26*ct+.013*K,-.53+A*.043+.048*K+.022*s+.009*I*la(a*2)),n.rotation.set(.045+.109*A-.34*K-.27*s-.5*ct+dt*.022*O,.07-.05*o+.42*s+.23*K+dt*.016*c,-.05+.038*o-.52*K-.28*s+dt*(.036*L-.025*l)),i.position.set(-.012*H,-.085*H,.17*H),i.rotation.set(.12*H,.05*H,.08*H)}}function _M(n){const t=new ae,e=[1251620,4534316,5592903,2105902][n%4],i=new ve({color:e,roughness:.57}),r=new Mt(new vi(.147,12,10),i);r.position.set(0,1.59,0),r.scale.y=1.28,t.add(r);const s=new Mt(new rn(.195,.287,.84,12),i);s.scale.z=.67,s.position.y=1.008,t.add(s);const o=new Mt(new vi(.669,12,5,0,Math.PI*2,0,1.36),new ve({color:[7345963,1450283,3558741,2566966,10188858][n%5],side:Oe,roughness:.34}));o.position.set(.072,1.735,.056),o.scale.y=.39,o.rotation.z=-.11,t.add(o),ze(t,(u,h,f)=>{u(.084,1.508,.112,.018,.88,.018,1381658),u(.055,1.16,.185,.12,.088,.143,e),u(-.179,1.117,-.037,.113,.549,.164,e,-.11),u(.104,1.163,-.173,.205,.379,.113,1513249);for(let d of[-1,1])u(.103*d,1.35,-.157,.031,.264,.038,592916,d*.26)});const a=[-1,1].map(u=>{const h=new ae;return ze(h,f=>{f(0,-.357,0,.143,.689,.157,1382175),f(0,-.662,.036,.151,.113,.24,921617)}),h.position.set(.099*u,.715,0),t.add(h),h});Dt.add(t);const l=n%2?1:-1,c=.88+n%4*.11;return t.scale.setScalar(.92+n%3*.048),(u,h)=>{const f=u*c+n*13.74+8,d=f%180,g=d<1?1-d:d>179?181-d:Ue.smoothstep(d,89,91)*2;t.rotation.y=Math.PI*.5*g,t.position.set(l*(3.77+n%3*.53+.33*Math.sin(f*.29)),.027+.016*Math.sin(10*f),29+Math.min(d,180-d)),t.position.x+=ne(t.position.z),t.rotation.y+=Math.atan((ne(t.position.z+.1)-ne(t.position.z-.1))*5),t.visible=Math.abs(t.position.z-h)<41,t.visible&&(a[0].rotation.x=.384*Math.cos(5*f),a[1].rotation.x=-a[0].rotation.x,o.rotation.x=.072*Math.sin(2.5*f))}}function vM(){const n=Array.from({length:14},(r,s)=>_M(s)),t=new ae;ze(t,r=>{for(let s=-2;s<=2;s++){const o=s*10.3;r(o,0,0,10,2.63,2.46,5464693),r(o,.21,0,10.04,1.54,2.51,857632),r(o,-.75,0,10.02,.105,2.55,16732448,0,!0);for(let a=-3;a<4;a++)r(o+a*1.32,.18,0,1.12,1.08,2.53,10342866,0,!0),r(o+a*1.32,.19,0,.068,1.12,2.56,2304564),(s+a)%3&&r(o+a*1.32-.27,-.18,1.29,.28,.47,.072,2241081)}}),Dt.add(t);const e=ge(t,25.22,-.71,1.37,2,2,16723991),i=[-1,1].map(()=>{const r=new So(16742722,48,9);return Dt.add(r),r});return(r,s)=>{for(let o of n)o(r,s);t.position.set(21+(r*12+25)%102-51,9.21,70),t.visible=Math.abs(s-70)<60,e.material.opacity=.8+.17*Math.sin(r*5),i.forEach((o,a)=>{o.position.set(ne(s-5)+(a?6.3:-6.3),2.39,Math.max(22,s-5)),o.color.set(a?5827839:16734252),o.intensity=54*Ue.smoothstep(s,22,30)})}}let ua;function MM(n){if(ua)return ua;const t=new vo;t.background=new Ot(395275);const e=(r,s,o,a,l,c,u=0,h=0)=>{const f=new Mt(new Ie(l,c),new le({color:r,side:Oe}));f.position.set(s,o,a),f.rotation.set(h,u,0),t.add(f)};e(10498170,-5,2,-3,3,5,Math.PI/2),e(2746367,5,1,-2,3,5,-Math.PI/2),e(16752704,0,6,0,6,2,0,Math.PI/2),e(10135224,0,1,6,10,4,Math.PI),e(3805216,0,-4,0,10,10,0,-Math.PI/2),e(16726560,2,3,-6,2,2);const i=new Hl(n);return ua=i.fromScene(t,.04).texture,i.dispose(),ua}function af(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t;const r=new zi(i);r.colorSpace=Pe,r.anisotropy=4;const s=i.getContext("2d");return[r,(...o)=>{e(s,n,t,...o),r.needsUpdate=!0}]}function cf(){const n=new Map;return{add:(i,r,s=0,o=0,a=0,l=0,c=0,u=0,h=1,f=1,d=1)=>{const g=new $t().compose(new P(s,o,a),new Oi().setFromEuler(new Nn(l,c,u)),new P(h,f,d)),x=r.index?r.toNonIndexed():r.clone();x.applyMatrix4(g);for(const m of Object.keys(x.attributes))["position","normal","uv"].includes(m)||x.deleteAttribute(m);x.attributes.uv||x.setAttribute("uv",new Vt(new Float32Array(x.attributes.position.count*2),2)),n.has(i)||n.set(i,[]),n.get(i).push(x)},build:(i,r)=>{for(const[s,o]of n){const a=new Mt(hd(o),r[s]);a.frustumCulled=!1,i.add(a)}}}}const Ce=(n,t,e,i=.006,r=2)=>new Eo(n,t,e,r,i),Wn=(n,t,e,i=16,r=!1)=>new rn(n,t,e,i,1,r).rotateX(Math.PI/2),Zi=(n,t)=>new fu(n,t,4,10);function ha(n,t,e,i,r,s){const o=new P(...e),a=new P(...i),l=o.distanceTo(a),c=new rn(s,r,l,16,1),u=new Oi().setFromUnitVectors(new P(0,1,0),a.clone().sub(o).normalize());c.applyQuaternion(u).translate((o.x+a.x)/2,(o.y+a.y)/2,(o.z+a.z)/2),n.add(t,c)}function yM(n){const t=(e,i,r,s={})=>new ve({color:e,metalness:i,roughness:r,envMap:n,envMapIntensity:1.1,...s});return{metal:t(2830132,.75,.38),dark:t(1382170,.55,.5),poly:t(1908514,.1,.62),edge:t(6054763,.9,.28),glove:t(1710878,.05,.78),knuckle:t(2763824,.2,.55),sleeve:t(1316635,0,.92),glass:new ve({color:662052,metalness:1,roughness:.05,envMap:n,envMapIntensity:2,transparent:!0,opacity:.55}),lit:new le({color:16720912})}}function SM(n,t,e){const i=MM(t),r=yM(i),s=cf(),{add:o}=s;o("metal",Ce(.05,.062,.27,.008),0,.06,.06),o("metal",Ce(.046,.055,.17,.006),0,.008,.07),o("dark",Ce(.052,.012,.07),0,.088,.1),o("edge",Ce(.006,.022,.05,.002),.026,.068,.03),o("dark",Ce(.01,.016,.035,.003),-.028,.072,.16);for(let _=0;_<3;_++)o("edge",Wn(.004,.004,.003,10),.027,.03-_*.012,.12,0,Math.PI/2);for(let _=0;_<4;_++)o("poly",Ce(.034,.055,.072,.005),0,-.045-_*.048,.02-_*.011,.18+_*.05);for(let _=0;_<6;_++)o("dark",Ce(.036,.004,.074,.001),0,-.06-_*.03,.015-_*.007,.2+_*.03);o("poly",Ce(.034,.11,.044,.01),0,-.048,.165,-.38);for(let _=0;_<4;_++)o("dark",Ce(.036,.004,.04,.001),0,-.02-_*.02,.163+_*.007,-.38);o("dark",new pr(.024,.003,6,16,Math.PI).rotateY(Math.PI/2).rotateX(Math.PI),0,-.018,.12),o("edge",Ce(.004,.022,.006,.002),0,-.01,.12,.3),o("metal",Wn(.015,.015,.12,14),0,.058,.24),o("poly",Ce(.044,.085,.13,.012),0,.035,.33),o("dark",Ce(.046,.03,.06,.008),0,.08,.32),o("poly",Ce(.05,.105,.02,.008),0,.03,.398),o("metal",Wn(.03,.03,.33,8),0,.058,-.2,0,0,Math.PI/8);for(let _ of[-1,1])for(let M=0;M<5;M++)o("dark",Ce(.004,.012,.034,.003),_*.03,.058,-.08-M*.058);for(let _=0;_<5;_++)o("dark",Ce(.034,.004,.03,.002),0,.03,-.08-_*.058);for(let _=0;_<30;_++)o("edge",Ce(.026,.008,.006,.0015),0,.1,.2-_*.019);o("metal",Ce(.022,.01,.58,.002),0,.094,-.09),o("dark",Wn(.009,.009,.06),0,.058,-.39),o("metal",Wn(.019,.019,.17,18),0,.058,-.5);for(let _=0;_<5;_++)o("edge",Wn(.0195,.0195,.004,18),0,.058,-.43-_*.03);o("dark",Wn(.012,.012,.004,14),0,.058,-.586),o("metal",Ce(.034,.022,.06,.004),0,.112,.02),o("metal",Wn(.03,.03,.075,24,!0),0,.153,.02),o("dark",new pr(.03,.006,8,24),0,.153,-.017),o("dark",new pr(.03,.006,8,24),0,.153,.057),o("edge",Wn(.008,.008,.012,12),.034,.153,.02,0,Math.PI/2),o("edge",Wn(.008,.008,.012,12),0,.186,.02,Math.PI/2),o("dark",Ce(.012,.014,.014,.003),-.03,.135,.04),o("glass",new dr(.027,24),0,.153,-.012),o("lit",new dr(.0016,10),0,.153,-.0115),o("glove",Ce(.05,.07,.06,.02),.006,-.045,.18,-.38);for(let _=0;_<3;_++)o("glove",Zi(.0105,.022),-.004,-.05-_*.023,.135+_*.009,0,0,Math.PI/2+.25);for(let _=0;_<3;_++)o("knuckle",Zi(.0108,.014),.021,-.048-_*.023,.142+_*.008,0,0,Math.PI/2);o("glove",Zi(.011,.04),.028,-.03,.13,0,0,.1),o("glove",Zi(.012,.045),-.024,.012,.14,1.25,0,.2),ha(s,"sleeve",[.014,-.085,.2],[.15,-.21,.5],.033,.05),ha(s,"knuckle",[.012,-.078,.19],[.02,-.09,.225],.035,.036),s.build(n,r);const a=cf();a.add("glove",Ce(.03,.064,.078,.014),-.04,.036,-.175,0,0,.38);for(let _=0;_<4;_++)a.add("glove",Zi(.0098,.034),-.004,.018,-.146-_*.021,0,0,Math.PI/2-.2),a.add("knuckle",Zi(.01,.012),-.03,.016,-.146-_*.021,0,0,Math.PI/2);a.add("glove",Zi(.011,.046),-.026,.083,-.196,Math.PI/2,0,0),ha(a,"sleeve",[-.052,.006,-.125],[-.24,-.2,.16],.031,.047),ha(a,"dark",[-.054,.004,-.13],[-.068,-.004,-.098],.036,.037),a.add("dark",Ce(.03,.012,.036,.006),-.074,.03,-.11,-.5,-.4,.75),a.build(e,r);const[l,c]=af(128,128,(_,M,v,b,T)=>{_.fillStyle="#030505",_.fillRect(0,0,M,v),_.fillStyle="#e6f2ef",_.font="bold 46px monospace",_.textAlign="center",_.fillText(b,M/2,64),_.strokeStyle="#38f59a",_.lineWidth=3,_.beginPath();for(let A=0;A<M;A+=4){const R=(A+T)%64;_.lineTo(A,100-(R>28&&R<36?R<32?18:-8:0))}_.stroke()}),u=new Mt(new Ie(.034,.034),new le({map:l}));u.position.set(-.079,.0352,-.108),u.rotation.set(-Math.PI/2+.5,-.4,.75),e.add(u);const[h,f]=af(128,64,(_,M,v,b,T)=>{_.fillStyle="#050808",_.fillRect(0,0,M,v),_.fillStyle=b<5||T?"#ff4a28":"#ffcf85",_.font="bold 40px monospace",_.textAlign="left",_.fillText(T?"--":String(b).padStart(2,"0"),8,44);for(let A=0;A<18;A++)_.fillStyle=A<b?"#ff802d":"#2a2420",_.fillRect(64+A%6*10,10+Math.floor(A/6)*16,7,12)}),d=new Mt(new Ie(.034,.017),new le({map:h}));d.position.set(0,.112,.0505),n.add(d);const g=new Mt(Ce(.012,.016,.04,.003),r.edge);g.position.set(.027,.07,.08),n.add(g);const x=new Mt(new dr(.0026,12),new le({color:16723992,transparent:!0,blending:Un,depthWrite:!1}));x.position.set(0,.153,-.011),n.add(x);let m,p;return{muzzle:new P(0,.058,-.6),update(_,M,v,b,T,A){g.position.z=.08+.03*v+.045*Math.sin(b*Math.PI),x.scale.setScalar(1+T*.8+v*.6);const R=_+100*Number(M);R!==m&&(f(_,M),m=R);const S=new Date(A*1e3).toISOString().slice(14,19),y=Math.floor(A*30)%64;S+y!==p&&(c(S,y),p=S+y)}}}function EM(){const n=new ae;Dt.add(n);const t=new l0(12380927,2100,31,.181,.53,2);Dt.add(t,t.target);const e=ge(n,0,0,0,4,4,13956863);mi(n,0,.51,0,2.7,.92,4.8,1054237),mi(n,0,.06,0,.59,.12,.59,15663103,!0);for(const a of[-1,1])mi(n,a*1.67,.48,0,1,.4,1.36,1186080),mi(n,a*2.12,.46,0,.14,.12,.21,16720908,!0),ge(n,a*2.16,.44,0,1.3,1.3,16717578);const i=new Mt(new rn(.13,1,1,64,1,!0),new nn({transparent:!0,depthWrite:!1,blending:Un,side:tn,vertexShader:`varying vec3 viewDir;varying vec3 n;varying float level;
 void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 viewDir=-p.xyz;n=normalMatrix*normal;level=uv.y;
 gl_Position=projectionMatrix*p;
 }`,fragmentShader:`varying vec3 viewDir;varying vec3 n;varying float level;
 void main(){
 float a=abs(dot(normalize(viewDir),normalize(n)));
 float fog=pow(a,1.35)*(.117+.32*level+.65*pow(level,8.));
 gl_FragColor=vec4(.47,.77,1.,fog*smoothstep(.2,2.,length(viewDir)));
 }`}));Dt.add(i);const r=new Mt(new Ie(1,1),new nn({transparent:!0,depthWrite:!1,blending:Un,vertexShader:"varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p; void main(){
 float r=length(p);
 float grit=fract(sin(dot(floor(p*vec2(370.,620.)),vec2(45.8,85.4)))*4524.);
 gl_FragColor=vec4(.42,.71,1.,(.118+.16*grit)*(1.-smoothstep(.36,1.,r)));
 }`}));r.rotation.x=-Math.PI/2,Dt.add(r);const s=new ce(0,1,0),o=new ce;return(a,l)=>{const c=n.position,u=t.target.position;c.set(5.65*Math.cos(a*.46),16+Math.sin(a*.83),5.6+3*Math.sin(a*.37)),u.set(5.32*Math.sin(a*.73-.35),.01,10+7.1*Math.sin(a*.42+.23));const h=Math.max(0,l-22);c.z+=h,u.z+=h,c.x+=ne(c.z),u.x+=ne(u.z),t.position.copy(c);const f=o.subVectors(c,u).length(),d=f*Math.tan(t.angle);i.position.lerpVectors(c,u,.5),i.scale.set(d,f,d),i.quaternion.setFromUnitVectors(s,o.normalize()),r.position.copy(u),r.position.y=.031,r.scale.set(2*d,2*d,1),e.material.opacity=.87+.1*Math.sin(a*27),t.intensity=2600*Ue.smoothstep(l,-8,-4)}}const bM=""+new URL("armor-C_lh4ezo.webp",import.meta.url).href,wM=""+new URL("faces-DUn-uiy5.webp",import.meta.url).href;function yd(n,t){const e=new yo().load(n);return e.colorSpace=Pe,e.anisotropy=4,new ve({map:e,color:new Ot().setScalar(t),emissiveMap:e,emissive:7500402,roughness:.63,metalness:.08,side:Oe})}const lo=yd(bM,1.24),Oa=yd(wM,1.04),se=1185051,je=5989742,qs=11251886,Cn=16720392;lo.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
 float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 outgoingLight+=vec3(.10,.23,.33)*edge;
 #include <opaque_fragment>`)};lo.bumpMap=lo.map;lo.bumpScale=.0014;Oa.bumpMap=Oa.map;Oa.bumpScale=18e-5;const ur=(n,t,e,i)=>{const r=new ae;return n.add(r),r.position.set(t,e,i),r};function Yr(n,t,e=-1){const i=[],r=[],s=[],o=[],a=e>=0,l=a?64:20;for(let f=0;f<t.length;f++){const[d,g,x,m,p,_,M=0,v=0]=t[f];for(let b=0;b<=l;b++){const T=Math.PI*2*b/l,A=Math.sin(T),R=Math.cos(T),S=R>0,y=g*A;let I=x*R;if(a&&S){const O=(L,V,k,K)=>Math.exp(-(((Math.abs(y)-L)/k)**2+((d-V)/K)**2));I=x*Math.pow(R,.68)+R*(.027*O(0,-.011,.015,.024)+.012*O(0,.01,.011,.042)-.009*O(.036,.019,.021,.014)+.006*O(.038,.035,.034,.01)+.009*O(0,-.045,.04,.016)+.009*O(0,-.075,.03,.019))}if(i.push(y+v,d,I+M),a){const O=S?m+A*_:312+A*124;r.push((e%2*627+O)/1254,1-(Math.floor(e/2)*627+(S?p:6+Math.abs(R)*9))/1254)}else r.push((S?m+A*_:512+92*A)/1024,1-(S?p:475+50*R)/1536);const U=S?.58+.42*Math.min(1,R*2):.46;if(s.push(U,U,U),f&&b){const O=f*(l+1)+b;o.push(O-l-2,O-1,O,O-l-2,O,O-l-1)}}}const c=new ue;for(let[f,d,g]of[["position",i,3],["uv",r,2],["color",s,3]])c.setAttribute(f,new Vt(d,g));c.setIndex(o),c.computeVertexNormals();const u=a?Oa:lo;u.vertexColors=!0;const h=new Mt(c,u);return n.add(h),h}function TM(n,t){const e=ur(n,0,.727,.047),i=[[.14,.001,.01,4,5,-.024],[.135,.046,.066,6,133,-.022],[.116,.075,.097,8,193,-.022],[.092,.087,.109,30,212,-.017],[.054,.091,.115,147,222,-.013],[.02,.087,.112,253,218,-.009],[-.01,.084,.109,345,211,-.008],[-.043,.074,.097,448,191,.001],[-.073,.056,.078,540,147,.013],[-.091,.035,.048,583,94,.038],[-.096,.002,.01,593,12,.062]],r=[];for(let l=0;l<i.length-1;l++)for(let c=0;c<5;c++){const[u,h,f,d,g,x]=i[l].map((m,p)=>Ue.lerp(m,i[l+1][p],c/5));r.push([u,h,f,315,d*(t===1?1.02:1),g,x])}Yr(e,r,t);const s=[.042,.04,.047,.046][t],o=[.02,.017,.024,.02][t];ze(e,(l,c,u)=>{for(let h of[-1,1])l(.088*h,.003,0,.025,.058,.044,se),l(.097*h,.009,.009,.012,.037,.034,je),l(.098*h,.009,.028,.008,.018,.006,Cn,0,!0),u([[.093*h,.002,-.01],[.104*h,-.052,-.044],[.072*h,-.132,-.065],[.052*h,-.138,-.025]],.006,se),u([[.092*h,.003,-.018],[.115*h,-.046,-.062],[.079*h,-.119,-.081],[.061*h,-.158,-.062]],.003,je);c(s,o,.092,.017,.008,se),c(s,o,.098,.012,.006,Cn,!0),c(s,o,.102,.005,.003,16770482,!0),u([[.078,.031,.052],[.09,.006,.035],[.081,-.033,.031],[.056,-.071,.049]],.005,je)}),ze(e,(l,c,u)=>{c(s,o,.104,.042,.007,se),c(s,o,.109,.034,.005,qs),c(s,o,.113,.028,.005,se),c(s,o,.116,.018,.004,Cn,!0),c(s,o,.12,.006,.003,16770482,!0);for(let h of[-1,1]){u([[.094*h,.017,.016],[.08*h,.057,.042],[.059*h,.081,.062]],.005,se);for(let f=0;f<3;f++)l(h*.094,.027-f*.012,.032,.018,.005,.012,f===1?Cn:qs,0,f===1);if(u([[h*.104,-.01,-.026],[h*.118,-.108,-.005],[h*.086,-.146,.064]],.007,se),t===1||t===3){l(h*.037,-.056,.096,.071,.075,.045,se,h*.37),c(h*.057,-.055,.121,.047,.015,je),c(h*.057,-.055,.132,.036,.008,se);for(let f=-1;f<=1;f++)l(h*.057,-.055+f*.008,.138,.028,.003,.003,qs)}}if(t===1||t===3){l(0,-.044,.119,.054,.065,.038,je);for(let h=0;h<5;h++)l(0,-.025-h*.01,.139,.045-h*.004,.006,.006,se)}if(t!==3){l(0,.031,.092,.172,.022,.03,se);for(const h of[-1,1])c(h*.032,.031,.108,.021,.012,se),c(h*.032,.031,.115,.016,.004,Cn,!0)}t===3&&(l(0,.03,.097,.169,.05,.024,se),l(0,.023,.112,.145,.006,.004,Cn,0,!0))});const a=ge(e,0,.031,.13,.24,.1,Cn);return{head:e,aura:a}}function AM(n,t,e,i){const r=d=>e===1?d:1024-d,s=ur(n,e*.114,.946,0);Yr(s,[[.125,.084,.111,r(605),660,61],[.044,.118,.134,r(603),747,77],[-.12,.117,.12,r(615),867,81],[-.23,.103,.114,r(620),945,65],[-.36,.082,.09,r(623),1015,54],[-.423,.073,.077,r(626),1056,49]]);const o=ur(s,0,-.402,0);Yr(o,[[.081,.069,.071,r(627),996,44],[.014,.086,.102,r(630),1055,53],[-.059,.079,.086,r(631),1119,45],[-.17,.081,.083,r(648),1207,50,-.019],[-.302,.061,.068,r(645),1330,38],[-.393,.066,.088,r(649),1402,36,.01],[-.462,.074,.143,r(668),1461,41,.059],[-.531,.077,.151,r(671),1506,41,.061],[-.538,.002,.002,r(671),1510,1,.06]]);const a=ur(t,e*.239,.507,0);a.rotation.x=-.43,Yr(a,[[.093,.012,.022,r(683),291,13],[.058,.079,.099,r(689),316,31],[-.019,.105,.118,r(692),363,49],[-.116,.081,.098,r(705),414,37],[-.226,.075,.077,r(727),457,31],[-.303,.064,.065,r(749),505,28]]);const l=[8227218,15064784,10061941,8923938][i];ze(a,(d,g,x)=>{d(.011*e,.029,0,.167,.063,.19,l,-e*.32),d(.076*e,-.017,0,.07,.102,.168,l,-e*.51),d(.009*e,.062,0,.111,.018,.148,je,-e*.32),d(.056*e,-.037,.036,.095,.102,.145,se,-e*.28),d(.037*e,-.018,.111,.088,.052,.014,l,-e*.32);for(let m=0;m<=i;m++)d(e*(.012+m*.016),-.008-m*.005,.122,.007,.026,.005,se,-e*.32);for(let m=0;m<3;m++)d(e*.083,-.083-m*.021,.033,.03,.013,.089,je);x([[.058*e,.047,.073],[.103*e,-.024,.065],[.094*e,-.132,.042],[.068*e,-.235,.015]],.009,se)}),ze(o,(d,g,x)=>{d(0,0,.087,.119,.132,.036,se),d(0,.016,.108,.092,.074,.017,l);for(let m=0;m<3;m++)d(0,-.057-.038*m,.085-.008*m,.11-m*.009,.031,.025,je);x([[e*.073,.02,.013],[e*.085,-.129,.03],[e*.059,-.334,.015]],.012,qs)});const c=ur(a,0,-.282,0),h=new ce(e===1?.006:-.12,.292,e===1?.493:.276).sub(a.position).sub(new ce(0,-.282,0).applyQuaternion(a.quaternion)),f=h.length();return c.quaternion.setFromUnitVectors(new ce(0,-1,0),h.normalize().applyQuaternion(a.quaternion.clone().invert())),Yr(c,[[.048,.052,.054,r(749),495,25],[-.026,.074,.077,r(762),540,30],[-f*.46,.069,.066,r(792),602,28],[-f*.81,.051,.049,r(814),660,22],[-f,.048,.05,r(829),693,19]]),ze(c,(d,g,x)=>{for(let m of[-1,1])x([[.055*m,0,.024],[.064*m,-f*.4,.041],[.039*m,-f*.87,.036]],.008,m>0?je:se);d(0,-f,0,.106,.125,.12,se);for(let m=0;m<4;m++)d(0,-f+.042-m*.025,.056,.098,.021,.028,je)}),{thigh:s,shin:o,arm:a,s:e}}const Ba=[[-1.62,6],[2.13,2],[.1,-3],[2,-13],[4,-19],[-2,-24],[-3,-32],[1.7,-37.6]];function RM(n){const t=ur(Dt,0,0,0),e=ur(t,0,.94,0),i=[0,1,3,2,3,1,2,0][n];t.scale.setScalar([1.02,.965,1,1.045][i]),Yr(e,[[.665,.071,.075,512,204,47],[.61,.116,.094,512,242,65],[.565,.169,.113,512,265,111],[.499,.222,.139,512,303,141],[.372,.221,.166,512,401,146],[.264,.196,.146,512,480,137],[.143,.17,.119,512,557,118],[.1,.179,.135,512,601,128],[.032,.196,.133,512,653,135],[-.077,.183,.124,512,732,124],[-.126,.088,.078,512,763,62]]);const{head:r,aura:s}=TM(e,i),o=[-1,1].map(c=>AM(t,e,c,i));ze(e,(c,u,h)=>{for(let f of[-1,1]){for(let d=0;d<4;d++)c(.106*f,.485-d*.043,.122+d*.009,.112,.036,.035,d%2?3488835:4542294,f*.21),c(.144*f,.496-d*.043,.155+d*.009,.014,.01,.006,qs);c(.148*f,.49,.154,.049,.105,.021,se,-.25*f),c(.148*f,.495,.167,.035,.04,.009,je,-.25*f);for(let d=0;d<3;d++)c(.148*f,.49+d*.009,.174,.026,.004,.004,Cn,0,!0);h([[f*.065,.608,.025],[f*.131,.56,.117],[f*.13,.469,.166],[f*.178,.301,.102]],.012,se);for(let d=0;d<2;d++)c(f*(.044+.081*d),.13,.133,.074,.13,.059,se),c(f*(.044+.081*d),.164,.166,.068,.041,.017,je);c(.19*f,.065,0,.084,.117,.172,se),c(.191*f,.081,.091,.07,.046,.017,je),c(.198*f,.528,.088,.062,.027,.069,se),c(.204*f,.526,.127,.031,.008,.011,Cn,0,!0),h([[f*.12,.608,-.04],[f*.2,.574,-.094],[f*.215,.368,-.146],[f*.149,.108,-.141]],.011,se),c(.139*f,.298,-.15,.063,.411,.073,je)}c(0,.321,-.159,.248,.408,.107,se);for(let f=0;f<9;f++)c(0,.165+f*.041,-.215,.102,.032,.026,je),c(0,.165+f*.041,-.231,.051,.005,.004,Cn,0,!0);c(-.089,.362,.299,.122,.143,.425,se),c(-.089,.392,.494,.114,.102,.304,je),c(-.089,.382,.641,.13,.113,.074,se),c(-.089,.454,.362,.075,.058,.128,se),u(-.089,.384,.683,.093,.025,je),u(-.089,.384,.699,.069,.016,se),u(-.089,.384,.71,.035,.01,Cn,!0);for(let f=0;f<7;f++)c(-.089,.411,.421+f*.028,.13,.079,.014,se);c(-.089,.268,.375,.079,.188,.087,se),c(-.089,.359,.594,.132,.009,.099,16733202,0,!0)});const a=ge(e,-.089,.384,.731,.2,.2,Cn),l=new Mt(new dr(.385,20),new le({color:0,transparent:!0,opacity:.5}));return l.rotation.x=-Math.PI/2,l.position.y=.036,t.add(l),{g:t,body:e,head:r,p:t.position,legs:o,pulse:a,aura:s,phase:n}}function lf(n,t,e,i){const{damp:r,smoothstep:s}=Ue,{sin:o,cos:a}=Math;if(n.down){n.down=Math.min(1,n.down+t*1.26);const g=s(n.down,0,.48),x=s(n.down,.23,.93);n.aura.visible=n.pulse.visible=!1;for(const{thigh:m,shin:p,s:_}of n.legs)m.rotation.x=-g*(1.18+.19*_)+.85*x,p.rotation.x=1.86*g-1.42*x;n.body.rotation.x=.47*g-.69*x,n.head.rotation.x=.39*g,n.body.position.y=.94-.36*g+.27*x,n.g.rotation.x=-1.39*x,n.p.y=.092*x;return}n.phase+=e*4.88,n.weight=r(n.weight,Math.min(1,e/t/1.12),12,t);const l=n.weight,c=o(n.phase),u=a(n.phase*2),h=.921-.043*l*u-n.duck-.049*n.burst;for(const{thigh:g,shin:x,arm:m,s:p}of n.legs){const _=n.lean;g.rotation.z=.058*p+_*.21*p*c*l,m.rotation.z=.066*p+.072*_+.082*p*n.burst,m.rotation.x=-.43+.074*l*c-.18*Math.max(0,n.flinch/.16);const M=p*(.072*(1-l)+.245*c*l*(1-.64*Math.abs(_))),v=(.127+.04*n.burst)*l*Math.max(0,p*a(n.phase))**2,b=h-.107-v,T=Math.acos(Ue.clamp((b*b+M*M-.402**2-.433**2)/(2*.402*.433),-1,1));g.rotation.x=-Math.atan2(M,b)-Math.atan2(.433*o(T),.402+.433*a(T)),x.rotation.x=T,g.position.y=.946+h-.929}const f=Math.max(0,n.flinch/.16),d=n.timer>3.24?(n.timer-3.24)/.21:0;n.body.position.y=h+.013*o(i*3.1+n.seed),n.body.position.x=.052*c*l+.067*n.lean,n.body.rotation.y=.126*l*a(n.phase)+.074*o(i*2.1+n.phase)+.39*f+.16*n.lean,n.body.rotation.z=.071*c*l+.26*f-.22*n.lean,n.body.rotation.x=r(n.body.rotation.x,n.alert?.032+.18*n.burst-.4*f-.19*d:.19+.083*o(i*2.6+n.seed),14,t),n.head.rotation.y=r(n.head.rotation.y,n.alert?-.7*n.body.rotation.y:.65*o(i*1.1+n.phase),8,t),n.head.rotation.z=.14*n.lean+.072*o(i*4+n.seed),n.head.rotation.x=-n.body.rotation.x+.052+.017*o(i*2.5)+f*.13,n.pulse.visible=n.alert&&(n.timer<.7||d>0),n.pulse.scale.setScalar(d?1.37*d:.15+.5*Math.max(0,1-n.timer/.7)),n.flinch-=t,n.aura.scale.setScalar(n.timer<.57?.16:.069)}function uf(n=0,t=0){const e=Math.hypot(n,t);if(e<=.17)return[0,0];const i=(Math.min(e,1)-.17)/(.83*e);return[n*i,t*i]}const Fe={x:0,z:0,turn:0,tilt:0,fire:!1,focus:!1,sprint:!1,using:!1};let fa=null,Zc=[],Us=0,hf=0;const jr=n=>document.getElementById(n);let ff;function ql(n){Fe.using!==n&&(n&&(ff=jr("info").innerHTML),Fe.using=n,document.documentElement.classList.toggle("gamepad",n),document.querySelector("#start small").textContent=n?"A / ×":"ENTER ↵",jr("info").innerHTML=n?["Move|Left stick","Look|Right stick","Sprint|Hold L3","Fire|RT / R2","Focus|LT / L2","Crouch|B / Circle","Lean|D-pad ← / →","Threat pulse|LB / L1","Bullet time|RB / R1","Recharge|X / Square","Lift / chip|A / Cross","Pause|Menu / Options","Select|A / Cross","Back|B / Circle"].map(t=>"<label>"+t.replace("|","<span>")+"</span></label>").join(""):ff)}for(const n of["keydown","pointerdown"])window.addEventListener(n,()=>ql(!1));function df(){return[...document.querySelectorAll("main button, main input, footer button")].filter(n=>n.offsetWidth)}function CM(n,t,e,i,r,s,o){let a=[];try{a=Array.from((globalThis.TrocaderoPad?.read()??navigator.getGamepads?.())||[]).filter(y=>y?.connected)}catch{}const l=a.find(y=>y.index===fa);!l&&fa!==null&&(t&&Fe.using&&e(),ql(!1),Zc=[],Us=0,fa=null);const c=l||a[0],[u,h]=uf(...c?.axes||[]),[f,d]=uf(...c?.axes.slice(2)||[]),g=c?.buttons.map(y=>y.pressed||y.value>.35)||[],x=y=>g[y]&&!Zc[y],m=x(0),p=x(1),_=x(9),M=x(2),v=x(4),b=x(5),T=u||h||f||d||g.some(Boolean);if(Fe.stance=t?p?0:x(14)?-1:x(15)?1:void 0:void 0,Zc=g,Object.assign(Fe,{x:u,z:h,turn:f,tilt:d,take:m,fire:!!g[7],focus:!!g[6],sprint:!!g[10]}),!c||(fa=c.index,!document.hasFocus()))return;if(T&&ql(!0),t){Us=0,_?e():b?o():v?s():M&&r();return}if(!Fe.using)return;const A=df();let R=A.includes(document.activeElement)?document.activeElement:A[0];if(!R)return;const S=g[12]||h<-.5?-1:g[13]||h>.5?1:g[14]||u<-.5?-2:g[15]||u>.5?2:0;S&&(S!==Us||n>=hf)&&(hf=n+(S===Us?140:380),Math.abs(S)===2&&R.type==="range"?(R.value=Number(R.value)+Math.sign(S),R.dispatchEvent(new Event("input"))):R=A[(A.indexOf(R)+Math.sign(S)+A.length)%A.length]),Us=S,R.focus(),p&&!jr("panel").hidden?(jr("back").click(),jr("start").focus()):_&&jr("panel").hidden||m&&R.id==="start"?i():m&&R.type!=="range"&&(R.click(),R.offsetWidth||df()[0]?.focus())}const Ys=384,js=216,Qa=document.createElement("canvas");Qa.width=Ys;Qa.height=js;const Xn=Qa.getContext("2d"),uo=new zi(Qa);uo.minFilter=uo.magFilter=Hn;uo.generateMipmaps=!1;function Sd(n){const t=document.createElement("canvas");t.width=t.height=n;const e=t.getContext("2d"),i=e.createImageData(n,n),r=n/2;for(let s=0;s<n;s++)for(let o=0;o<n;o++){const a=(o+.5-r)/r,l=(s+.5-r)/r*1.08,c=a*a+l*l,u=(s*n+o)*4;if(c>=1){i.data[u+3]=0;continue}const h=Math.sqrt(1-c),f=a/(h+.25),d=l/(h+.25);i.data[u]=128+Math.max(-127,Math.min(127,f*72)),i.data[u+1]=128+Math.max(-127,Math.min(127,d*72)),i.data[u+2]=Math.min(255,255*Math.pow(1-c,.35)),i.data[u+3]=255*Math.min(1,(1-c)*9)}return e.putImageData(i,0,0),t}const PM=Sd(48),pf=Sd(12),Ti=[],Ki=[];let rr=-1,Ns=1;function Ed(n){Ti.push({x:Math.random()*Ys,y:Math.random()*js*(n?.75:1),r:n?2.6+Math.random()*3.6:.8+Math.random()*1.4,v:0,stick:Math.random()*4,age:0})}for(let n=0;n<46;n++)Ed(n<9);function LM(){rr<0&&(rr=0)}function IM(n,t,e=0){Ns+=(t-Ns)*Math.min(1,n*(t?.6:.08)),t&&Ti.length<110&&Math.random()<n*(5+e*2)&&Ed(Math.random()<.18),Xn.globalCompositeOperation="source-over",Xn.fillStyle="rgb(128,128,0)",Xn.globalAlpha=1,Xn.clearRect(0,0,Ys,js);for(let i=Ki.length;i--;){const r=Ki[i];if(r.life-=n*.12,r.life<=0){Ki.splice(i,1);continue}Xn.globalAlpha=Math.min(1,r.life*1.5)*Ns,Xn.drawImage(pf,r.x-r.r,r.y-r.r,r.r*2,r.r*2)}for(let i=Ti.length;i--;){const r=Ti[i];if(r.age+=n,r.r>3.9&&(r.stick-=n)<0&&(r.v=Math.min(60,r.v+n*(18+r.r*3)),r.y+=r.v*n,r.x+=Math.sin(r.y*.09+r.r)*n*7,Math.random()<n*14&&Ki.push({x:r.x+(Math.random()-.5)*r.r*.4,y:r.y-r.r*.9,r:.7+Math.random()*1.3,life:1}),r.r-=n*.25,Math.random()<n*.8&&(r.stick=.3+Math.random()*1.5,r.v=0)),r.y>js+12||r.r<.8||!t&&Math.random()<n*.05){Ti.splice(i,1);continue}Xn.globalAlpha=Ns*Math.min(1,r.age*3),Xn.drawImage(r.r>2.6?PM:pf,r.x-r.r,r.y-r.r*1.1,r.r*2,r.r*2.2)}if(rr>=0){rr+=n*2.6;const i=rr*Ys*1.3-Ys*.15;Xn.globalAlpha=1,Xn.clearRect(0,0,Math.max(0,i),js);for(let r=Ti.length;r--;)Ti[r].x<i&&Ti.splice(r,1);for(let r=Ki.length;r--;)Ki[r].x<i&&Ki.splice(r,1);rr>1&&(rr=-1)}return uo.needsUpdate=!0,Ns}function bd(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new zi(e);return i.colorSpace=Pe,i}const DM=bd(128,(n,t)=>{for(let e=0;e<14;e++){const i=t/2+(Math.random()-.5)*t*.36,r=t/2+(Math.random()-.5)*t*.36,s=t*(.16+Math.random()*.2),o=n.createRadialGradient(i,r,0,i,r,s);o.addColorStop(0,"rgba(255,255,255,.34)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o,n.fillRect(0,0,t,t)}}),UM=bd(64,(n,t)=>{const e=n.createLinearGradient(0,0,t,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.25,"rgba(205,220,255,.6)"),e.addColorStop(.38,"rgba(255,255,255,1)"),e.addColorStop(.62,"rgba(255,255,255,1)"),e.addColorStop(.75,"rgba(205,220,255,.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,t,t)});function NM(n,t){const e=[],i=[],r=[],s=[],o=[];function a(h,f,d){const g=e.length/3,x=new P().subVectors(f,h),m=new P(x.y,-x.x,0).normalize().multiplyScalar(d);for(const[p,_,M]of[[h,-1,0],[h,1,1],[f,-1,0],[f,1,1]])e.push(p.x+m.x*_,p.y+m.y*_,p.z),i.push(M,0),s.push(p.x+m.x*_*7,p.y+m.y*_*7,p.z),o.push(M,0);r.push(g,g+1,g+2,g+1,g+3,g+2)}function l(h,f,d,g){const x=[h];for(let m=1;m<12;m++){const p=m/12;x.push(new P().lerpVectors(h,f,p).add(new P((Math.random()-.5)*7*d,(Math.random()-.5)*2,0)))}x.push(f);for(let m=1;m<x.length;m++)if(a(x[m-1],x[m],d),g<2&&Math.random()<.22){const p=x[m].clone().add(new P((Math.random()-.5)*26,-8-Math.random()*16,0));l(x[m],p,d*.55,g+1)}}l(new P((Math.random()-.5)*10,40,0),new P((Math.random()-.5)*20,-4,0),.9,0);const c=new ue;c.setAttribute("position",new Vt(e,3)),c.setAttribute("uv",new Vt(i,2)),c.setIndex(r),n.geometry?.dispose(),n.geometry=c;const u=new ue;u.setAttribute("position",new Vt(s,3)),u.setAttribute("uv",new Vt(o,2)),u.setIndex(r),t.geometry?.dispose(),t.geometry=u}function FM(n,t,e){const i=new Mt(new ue,new le({map:UM,color:15791359,transparent:!0,blending:Un,depthWrite:!1,fog:!1,side:Oe}));i.visible=!1,i.frustumCulled=!1,n.add(i);const r=new Mt(new ue,i.material.clone());r.material.color.set(9211135),r.frustumCulled=!1,i.add(r);const s=new Mt(new Ie(260,90),new le({color:9414358,transparent:!0,opacity:0,blending:Un,depthWrite:!1,fog:!1}));n.add(s);const o=[],a=new Wa({map:DM,color:12568268,transparent:!0,depthWrite:!1,opacity:.5});for(const[g,x]of t)for(let m=0;m<7;m++){const p=new cu(a.clone());p.userData={x:g,z:x,phase:m/7,spin:Math.random()*6},n.add(p),o.push(p)}const l=n.background.clone(),c=new Ot(8226996);let u=3+Math.random()*3,h=0,f=0,d=-1;return(g,x,m,p)=>{if(u-=x,u<0&&p){u=7+Math.random()*12,h=.5,NM(i,r);const _=m.z-55-Math.random()*25,M=ne(Math.max(-6,_))+(Math.random()-.5)*5;i.position.set(M,34,_),i.scale.setScalar(1.4),s.position.set(M,30,_-20),d=.6+Math.random()*1.8}if(d>=0&&(d-=x)<0&&(e?.(),d=-1),h>0){h-=x;const _=h>.4?1:h>.3?.2:h>.22?.9:h>.12?.3:h/.12*.6;i.visible=!0,i.material.opacity=_,r.material.opacity=_*.45,s.material.opacity=_*.18,f=_}else i.visible=!1,s.material.opacity=0,f=Math.max(0,f-x*4);n.background.copy(l).lerp(c,f*.8);for(const _ of o){const{x:M,z:v,phase:b,spin:T}=_.userData,A=(g*.22+b)%1;_.position.set(M+ne(v)+Math.sin(g*.7+T)*.6*A+A*.5,.1+A*2.2,v+Math.cos(g*.5+T)*.2*A);const R=.5+A*1.8;_.scale.set(R,R,1),_.material.opacity=Math.sin(A*Math.PI)*.11*(p?1:0),_.material.rotation=T+A*.8,_.visible=Math.abs(v-m.z)<46}return f}}const OM="?v=1",BM={carbine:["carbine1","carbine2","carbine3"],carbineStreet:["carbine-street"],carbineRoom:["carbine-room"],guard:["guard1","guard2","guard3"],guardFar:["guard-far"],droneGun:["drone-gun1","drone-gun2"],droneGunFar:["drone-gun-far"],reload:["reload"],reloadDone:["reload-done"],dry:["dry"],thunder:["thunder1","thunder2"],rain:["rain"],music:["music"],rattle:["drone-rattle"],clank:["drone-clank1","drone-clank2","drone-clank3","drone-clank4"],droneHit:["drone-hit1","drone-hit2","drone-hit3"],crash:["drone-crash1","drone-crash2"]},mr={},Kc={};let de,da,za,Zs,gr,sr,or;function zM(n,t,e){if(de)return;de=n;const i=de.createDynamicsCompressor();i.threshold.value=-8,i.knee.value=8,i.ratio.value=6,i.attack.value=.002,i.release.value=.2,da=t,za=de.createGain(),za.connect(i).connect(da),sr=de.createBiquadFilter(),sr.type="lowpass",sr.frequency.value=18e3,gr=de.createGain(),gr.gain.value=0,sr.connect(gr).connect(da),or=de.createBiquadFilter(),or.type="lowpass",or.frequency.value=18e3,Zs=de.createGain(),Zs.gain.value=0,or.connect(Zs).connect(da),wd(e);for(const[r,s]of Object.entries(BM))mr[r]=[],(async()=>{for(const o of s)try{const a=await fetch("audio/"+o+".mp3"+OM);mr[r].push(await de.decodeAudioData(await a.arrayBuffer()))}catch(a){console.warn("Sound unavailable",o,a.message)}r==="rain"&&mf("rain",sr),r==="music"&&mf("music",or)})()}let Tu=.4;function wd(n){Tu=n}function mf(n,t){const e=mr[n]?.[0];if(!e)return;const i=de.createBufferSource();return i.buffer=e,i.loop=!0,i.connect(t),i.start(),i}function kM(n){const t=mr[n];if(t?.length)return Kc[n]=((Kc[n]??-1)+1)%t.length,t[Kc[n]]}function ri(n,{gain:t=1,rate:e=1,pan:i=0,tone:r=0,delay:s=0,dest:o=za}={}){const a=kM(n);if(!a||!de)return!1;const l=de.createBufferSource(),c=de.createGain(),u=de.createStereoPanner();l.buffer=a,l.playbackRate.value=e,c.gain.value=t,u.pan.value=Math.max(-1,Math.min(1,i));let h=l;if(r){const f=de.createBiquadFilter();f.type="lowpass",f.frequency.value=r,l.connect(f),h=f}return h.connect(c).connect(u).connect(o),l.start(de.currentTime+s),!0}function tc(n,t,e){const i=e.x-n.x,r=e.z-n.z,s=Math.hypot(i,r)||.001;return{d:s,pan:(i*Math.cos(t)-r*Math.sin(t))/s*.85}}const ho=()=>.96+Math.random()*.08;function HM(n){return ri("carbine",{gain:.62,rate:ho()})?(ri(n?"carbineRoom":"carbineStreet",{gain:n?.42:.5,rate:ho(),delay:.012}),!0):!1}function gf(n,t,e,i,r){const{d:s,pan:o}=tc(t,e,i),a=s>16,l=1,c=(n?.5:.58)*l/(1+s*.085);return ri(n?a?"droneGunFar":"droneGun":a?"guardFar":"guard",{gain:c,pan:o,rate:(n?1.12:1)*ho(),tone:16e3/(1+s*.05)})}const VM=()=>ri("reload",{gain:.55}),GM=()=>ri("reloadDone",{gain:.55}),WM=()=>ri("dry",{gain:.5});function XM(){return ri("thunder",{gain:.95,rate:.94+Math.random()*.12})}function qM(n,t,e){const{d:i,pan:r}=tc(n,t,e);return ri("droneHit",{gain:.55/(1+i*.06),pan:r,rate:ho()})}function YM(n,t,e){const{d:i,pan:r}=tc(n,t,e);return ri("crash",{gain:.8/(1+i*.07),pan:r,rate:ho(),tone:15e3/(1+i*.04)})}const fo=new Map;function xf(n,t,e,i,r){if(!de||!mr.rattle?.length)return;let s=fo.get(n);if(!r){s&&(s.g.gain.setTargetAtTime(0,de.currentTime,.08),s.on=!1);return}if(!s){const l=de.createBufferSource(),c=de.createGain(),u=de.createStereoPanner();l.buffer=mr.rattle[0],l.loop=!0,l.playbackRate.value=.92+Math.random()*.18,c.gain.value=0,l.connect(c).connect(u).connect(za),l.start(de.currentTime,Math.random()*mr.rattle[0].duration),s={s:l,g:c,pn:u,next:Math.random()*1.5,on:!0},fo.set(n,s)}const{d:o,pan:a}=tc(t,e,n.p);s.on=!0,s.g.gain.setTargetAtTime(.36/(1+o*.22),de.currentTime,.1),s.pn.pan.setTargetAtTime(a,de.currentTime,.05),(s.next-=i)<0&&o<22&&(s.next=.55+Math.random()*1.7,ri("clank",{gain:.4/(1+o*.16),pan:a,rate:.9+Math.random()*.25}))}function jM(){if(de)for(const n of fo.values())n.g.gain.setTargetAtTime(0,de.currentTime,.05)}function ZM(){for(const n of fo.values())try{n.s.stop()}catch{}fo.clear()}function KM(n,t,e){if(!de||!gr)return;const i=de.currentTime;gr.gain.setTargetAtTime(n?.5:t?.07:.16,i,.6),sr.frequency.setTargetAtTime(n?e?2400:18e3:t?700:1300,i,.4),Zs.gain.setTargetAtTime(.32*Tu*(n?1:.8),i,.8),or.frequency.setTargetAtTime(e?1800:n?18e3:5200,i,.5)}function Td(){if(!de||!gr)return;const n=de.currentTime;gr.gain.setTargetAtTime(.22,n,.6),sr.frequency.setTargetAtTime(3e3,n,.4),Zs.gain.setTargetAtTime(.32*Tu,n,.8),or.frequency.setTargetAtTime(18e3,n,.5)}const Ct=n=>document.getElementById(n),Yl=Ct("rain"),$i=Yl.getContext("2d");let Ad,Rd,ba=0,_f=1,Cd,Pd,Ld,Id,Qe,Te,es,wa,qn,Fs,Dd,ka,Ve=!1,Zr=!1,hr,gi,Pn,ar,pi,ke,Ui,Pi,po,us,xs,mo,fr={},go=[0,0],Ta=!1,He,Kr;const $n=[],vf=new _o,Ud=new ce,$M=Array.from({length:190},()=>[Math.random(),Math.random(),Math.random()]);function Au(){if(Yl.width=innerWidth,Yl.height=innerHeight,!Qe)return;const n=Math.min(1,1440/innerWidth);Qe.setSize(innerWidth,innerHeight),es.setSize(innerWidth*n,innerHeight*n),Te.aspect=innerWidth/innerHeight,Te.updateProjectionMatrix()}onresize=Au;Au();function ec(){He||(He=new AudioContext,Kr=He.createGain(),Kr.connect(He.destination),zM(He,Kr,Ct("music").value/10)),He.resume(),Kr.gain.value=Ta?0:Ct("volume").value/10,wd(Ct("music").value/10),Ve||Td()}function JM(){if(!He||XM())return;const n=He.currentTime,t=3.2,e=He.createBuffer(1,He.sampleRate*t,He.sampleRate),i=e.getChannelData(0);let r=0;for(let l=0;l<i.length;l++)r=r*.97+(Math.random()-.5)*.3,i[l]=r*(1+Math.sin(l/He.sampleRate*9)*.4);const s=He.createBufferSource(),o=He.createBiquadFilter(),a=He.createGain();s.buffer=e,o.type="lowpass",o.frequency.setValueAtTime(900,n),o.frequency.exponentialRampToValueAtTime(120,n+t),a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(1.1,n+.08),a.gain.exponentialRampToValueAtTime(.001,n+t),s.connect(o),o.connect(a),a.connect(Kr),s.start(n),s.stop(n+t)}function fn(n,t,e=.12,i="sine"){if(!He)return;const r=He.createOscillator(),s=He.createGain(),o=He.currentTime;r.type=i,r.frequency.value=n,r.frequency.exponentialRampToValueAtTime(t,o+e),r.connect(s),s.connect(Kr),s.gain.value=.19,s.gain.exponentialRampToValueAtTime(.001,o+e),r.start(),r.stop(o+e)}Ct("sound").onclick=()=>{Ta=!Ta,ec(),Ct("waves").setAttribute("d",Ta?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14")};Ct("volume").oninput=ec;Ct("music").oninput=ec;{const n=document,t=n.documentElement;n.fullscreenEnabled||n.webkitFullscreenEnabled||(Ct("full").hidden=!0),Ct("full").onclick=async e=>{e.stopPropagation();try{n.fullscreenElement||n.webkitFullscreenElement?await(n.exitFullscreen||n.webkitExitFullscreen).call(n):await(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}catch{Ct("full").title="Fullscreen unavailable in this browser"}}}Ct("info").innerHTML=["Move|W A S D","Sprint|Shift","Look|Mouse / arrows","Fire|Left click / Space","Focus|Right click","Crouch|C","Lean left / right|Hold Z / X","Threat pulse|Q","Bullet time|B","Recharge|R","Lift / chip|E","Wipe lens|V","Pause|Esc / P"].map(n=>"<label>"+n.replace("|","<span>")+"</span></label>").join("")+(matchMedia("(pointer:coarse)").matches?"Drag left pad to move. Swipe to look. Hold ◎ to fire.":"");function nc(n){Ct("panel").hidden=!n,Ct("home").hidden=!!n,Ct("info").hidden=n!=="Controls",Ct("prefs").hidden=n!=="Settings",document.querySelector("h2").textContent=n||""}Ct("controls").onclick=()=>nc("Controls");Ct("settings").onclick=()=>nc("Settings");Ct("back").onclick=()=>nc();function QM(){Qe=new K_({antialias:!1}),document.body.prepend(Qe.domElement),Te=new cn(77,1,.025,180),Dt.add(Te),es=new ii(1,1,{depthTexture:new hu(1,1),generateMipmaps:!0,minFilter:Li}),wa=new vo,qn=new nn({uniforms:{...qr,slowMo:{value:0},frame:{value:es.texture},time:{value:0},damage:{value:0},lens:{value:uo},lensAmt:{value:1},flash:{value:0},focus:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 uniform sampler2D frame,lens;uniform float time,damage,slowMo,lensAmt,flash,focus;varying vec2 v;
 ${Qv}
 float depthM(vec2 uv){
 return 4.5/(180.-texture2D(depthFrame,uv).x*179.975);
 }
 // Paired samples suppress flat slopes and distant silhouette halos.
 float contact(vec2 uv){
 float z=depthM(uv),occlusion=0.;
 vec2 px=1./vec2(textureSize(depthFrame,0));
 for(int j=0;j<5;j++){
 float a=float(j)*2.4;
 vec2 offset=vec2(cos(a),sin(a))*px*(2.+float(j)*2.1);
 vec2 d=z-vec2(depthM(uv-offset),depthM(uv+offset));
 float edge=(d.x+d.y)/max(.2,z);
 occlusion+=smoothstep(.003,.048,edge)*(1.-smoothstep(.17,.85,max(abs(d.x),abs(d.y))));
 }
 return 1.-occlusion*.081;
 }
 void main(){
 vec2 q=v*2.-1.;float r=dot(q,q);
 vec2 uv=.5+q*(.411+.058*r);
 // Beads of rain on the housing refract the street behind them.
 vec4 L=texture2D(lens,vec2(v.x,1.-v.y));
 float drop=L.a*lensAmt;
 vec2 ln=(L.rg*2.-1.)*drop;
 uv-=ln*vec2(.022,-.032);
 float dist=depthM(uv);
 // Distance haze blur and a shallow focus when aiming; the weapon stays crisp.
 float coc=smoothstep(16.,75.,dist)*1.5+focus*smoothstep(2.5,14.,dist)*1.4;
 vec3 sharp=texture2D(frame,uv).rgb;
 coc=coc*(1.-.85*smoothstep(.75,1.,max(sharp.r,max(sharp.g,sharp.b))))+drop*.9;
 vec2 d=q*r*.0016;
 vec3 col=vec3(textureLod(frame,uv+d,coc).r,textureLod(frame,uv,coc).g,textureLod(frame,uv-d,coc).b);
 vec3 bloom=max(textureLod(frame,uv,2.).rgb-.5,0.)*.3+max(textureLod(frame,uv,3.5).rgb-.4,0.)*.6+max(textureLod(frame,uv,5.).rgb-.28,0.)*1.1;
 vec3 haze=textureLod(frame,uv,6.5).rgb;
 col=pow(col*contact(uv)+bloom*.55+haze*.1,vec3(1.12))*1.2;
 col*=1.-drop*smoothstep(.55,.0,L.b)*.75;
 col+=drop*smoothstep(.85,1.,dot(ln/max(drop,.001),vec2(-.55,.83)))*smoothstep(.3,.6,L.b)*.22;
 col+=flash*(vec3(.42,.47,.62)*.22+col*.55);
 if(slowMo>.001){
 float lum=dot(col,vec3(.24,.65,.11));
 col=mix(col,col*vec3(.72,1.,1.13)+vec3(.02,.07,.10)*lum+vec3(.0,.05,.079)*r,slowMo);
 }
 if(scan>0.)col=analyse(col,uv);
 col+=vec3(.8,.018,.003)*damage*r;
 col*=1.-.98*smoothstep(.53,1.68,r);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.233))+time)*4559.)-.5)*.056;
 }`}),wa.add(new Mt(new Ie(2,2),qn)),wa.children[0].frustumCulled=!1,Ad=Xv(),Pd=vM(),Id=EM(),Rd=FM(Dt,pd,JM),Au();const n=[];for(let r=0;r<2300;r++){const s=Math.random()*22-11,o=Math.random()*14,a=Math.random()*32-16;n.push(s,o,a,s-.025,o-.28,a)}const t=new ue;t.setAttribute("position",new Vt(n,3)),ka=new bm(t,new Wf({color:11790079,transparent:!0,opacity:.21,depthWrite:!1})),Dt.add(ka),Fs=new ae,Te.add(Fs);let e;Cd=xM(Fs,Te,r=>{e=SM(Fs,Qe,r)}),Ld=(r,s,o,a,l)=>e.update(r,s,o,a,l,pi),Dd=ge(Fs,e.muzzle.x,e.muzzle.y,e.muzzle.z,.5,.5,16761466);const i=new So(16774109,3.2,8);i.position.set(-.28,.34,-.3),Te.add(i),Ba.forEach((r,s)=>Zl.push(RM(s)));for(let r=0;r<6;r++)Nd.push(pM());jl.push({world:Dt,root:Dt,walls:bo,update(){}})}const t2=Ct("brief").textContent;let xo=!1;Ct("take").onclick=()=>{xo=!0};const jl=[],Zl=[],Nd=[];let be=0,vn,ti=0,Ks=0;function Ru(n){$_(),tM(),Yv(),ZM(),be=n,vn=jl[n]??(jl[n]=dM(n));const t=ts[n],e=n?t.guards:Ba;vn.root.add(Te),Te.position.set(0,1.57,n?5:118),ke=0,Ui=n?.012:.076,Rn.visible=n===5,Rn.visible&&vn.root.add(Rn),$n.length=0,Zl.forEach((i,r)=>{const s=(r+n)%Zl.length;i.g.visible=!1,!(s>=e.length)&&(vn.root.add(i.g),ev(i,s),i.down=0,i.weight=0,i.lean=0,i.duck=0,i.burst=0,i.slot=s,i.seed=s*2.17,i.alert=!1,i.phase=s,i.hp=3,i.g.rotation.set(0,0,0),i.body.rotation.set(0,0,0),i.head.visible=!0,i.aura.visible=!0,i.pulse.visible=!1,i.timer=2.3+s%3*.56,i.flinch=0,i.p.set(e[s][0],0,e[s][1]),$n.push(i))}),Nd.forEach((i,r)=>{if(r>=t.bots.length){i.g.visible=!1;return}i.patrol=!n&&r>=2,vn.root.add(i.g),i.hp=2,i.down=0,i.phase=2.5*r,i.timer=i.patrol?1.8+.27*(r%3):3.35+r*.84,i.flinch=0,i.g.visible=!1,i.bank=0,i.origin=t.bots[r],i.p.set(i.origin[0]+ne(i.origin[1]),2.32,i.origin[1]),$n.push(i)}),n?(hr=Math.min(100,hr+30),gi=18,Ks=2.7):Ks=0,Pn=ar=Pi=po=mo=0,xo=!1,Ct("take").hidden=!0}function e2(){ti=1.22,Ct("ride").hidden=!1,Ct("ride").innerHTML="<span>SANEI &nbsp; / &nbsp; ASCENDING</span><strong>0"+(be+1)+"F</strong><span>"+ts[be+1].name+"</span>",Ct("take").hidden=!0,us=!1,xs=!1,fn(230,630,.45)}function Cu(n=!1){if(!Ve){if(ec(),fn(170,540,.32),!Qe)try{QM()}catch(t){console.error(t),Ct("city").textContent="WebGL 2 required";return}Zr||(hr=100,gi=18,Pn=ar=pi=ke=Ui=Pi=po=mo=0,ti=0,Ct("ride").hidden=!0,Ru(0)),xo=!1,Ct("take").hidden=!0,Ve=!0,Zr=!1,document.body.className="play",Ct("hud").hidden=!1,!n&&matchMedia("(pointer:fine)").matches&&Qe.domElement.requestPointerLock?.()?.catch(()=>{})}}Ct("start").onclick=()=>Cu();(["phil526.github.io","trocaderoarcade.com","www.trocaderoarcade.com"].includes(location.hostname)||/[?&]arcade\b/.test(location.search))&&(Ct("arcade").hidden=!1,Ct("arcade").onclick=()=>{fn(300,160,.2),setTimeout(()=>location.href="https://phil526.github.io/",200)});/[?&]debug\b/.test(location.search)&&(window.__nf={get enemies(){return $n},teleport(n,t,e=0,i=0){Te.position.x=n,Te.position.z=t,ke=e,Ui=i},get floor(){return be},enter:n=>Ru(n),get info(){return{...Qe.info.render,lights:(()=>{let n=0;return Dt.traverse(t=>{t.isLight&&n++}),n})(),geo:Qe.info.memory.geometries,tex:Qe.info.memory.textures}},get flash(){return ba}});function Fi(n="Paused"){!Ve&&!Zr||(ad(),Ve=!1,Zr=n==="Paused",fr={},go=[0,0],us=xs=!1,jM(),Td(),document.exitPointerLock?.(),document.body.className="",Ct("hud").hidden=!0,Ct("city").innerHTML="<b></b>"+n,Ct("brief").textContent=n==="Chip secured"?"K-09 recovered for your buyer. Contract complete.":t2,Ct("start").querySelector("strong").textContent=Zr?"Resume":"Redeploy",Ct("quit").hidden=!Zr)}Ct("quit").onclick=()=>Fi("Aborted");Ct("pause").onclick=()=>Fi();onblur=()=>{Ve&&Fi()};document.onpointerlockchange=()=>{Ve&&!document.pointerLockElement&&Fi()};function Pu(){Ve&&!ti&&jv()&&fn(560,48,.65,"triangle")}Ct("slow").onclick=Pu;function Lu(){Ve&&!ti&&eM(pi,Te)&&fn(1280,90,.52,"sine")}Ct("scan").onclick=Lu;function ic(){Ve&&!Pn&&gi<18&&(Pn=wu,VM()||fn(220,55,.38))}Ct("reload").onclick=ic;onkeydown=n=>{if(!n.repeat){if(n.code==="Escape"||n.code==="KeyP"){Ve?Fi():nc();return}if(!Ve){n.code==="Enter"&&Ct("panel").hidden&&document.activeElement!==Ct("full")&&document.activeElement!==Ct("sound")&&document.activeElement!==Ct("settings")&&document.activeElement!==Ct("controls")&&document.activeElement!==Ct("quit")&&(n.preventDefault(),Cu());return}n.code==="KeyC"&&!ti&&Eu(0),(n.code==="KeyZ"||n.code==="KeyX")&&ad(),n.code==="KeyB"&&Pu(),n.code==="KeyV"&&LM(),n.code==="KeyQ"&&Lu(),fr[n.code]=!0,n.code==="KeyR"&&ic()}};onkeyup=n=>fr[n.code]=!1;oncontextmenu=n=>n.preventDefault();function Kl(n,t){const e=43e-5*Ct("speed").value*(xs?.56:1);ke-=n*e,Ui=Ue.clamp(Ui-t*e,-1.25,1.25)}for(const[n,t]of[["duck",0],["leftLean",-1],["rightLean",1]])Ct(n).onclick=()=>{Ve&&!ti&&Eu(t)};const Ha={};onpointerdown=n=>{!Ve||["take","pause","reload","scan","slow","duck","leftLean","rightLean"].includes(n.target.id)||(n.pointerType==="touch"?(Ha[n.pointerId]={id:n.target.id,x:n.clientX,y:n.clientY},n.target.id==="fire"&&(us=!0)):(document.pointerLockElement||Qe.domElement.requestPointerLock?.()?.catch(()=>{}),n.button===0&&(us=!0),n.button===2&&(xs=!0)))};onpointermove=n=>{if(!Ve)return;const t=Ha[n.pointerId];if(t){let e=n.clientX-t.x,i=n.clientY-t.y;t.id==="move"?go=[e/36,i/36]:(Kl(e*2,i*2),t.x=n.clientX,t.y=n.clientY)}else n.pointerType==="mouse"&&Kl(n.movementX,n.movementY)};onpointercancel=onpointerup=n=>{const t=Ha[n.pointerId];t?.id==="move"&&(go=[0,0]),(t?.id==="fire"||!t&&n.button===0)&&(us=!1),n.button===2&&(xs=!1),delete Ha[n.pointerId]};function cr(n,t){const e=n.distanceTo(t);return vf.set(n,Ud.subVectors(t,n).normalize()),!vn.walls.some(i=>vf.intersectBox(i,new ce)?.distanceTo(n)<e)}function n2(){if(po>0||Pn)return;if(!gi){WM(),ic();return}gi--,po=.135,Pi=1,HM(be>0||Te.position.z<-7)||(fn(390,38,.2,"triangle"),fn(110,25,.22,"sawtooth"));let n,t=100;const e=Te.getWorldDirection(new ce);for(const i of $n)if(i.hp&&i.g.visible){const r=i.p.clone();i.drone||(r.y=1.12-i.duck);const s=r.clone().sub(Te.position).dot(e);if(s<=0||s>=t)continue;const o=e.clone().multiplyScalar(s).add(Te.position);i.drone||(r.y=Ue.clamp(o.y,.25,1.72-i.duck)),o.distanceTo(r)<.4+s*.009&&cr(Te.position,r)&&cr(Te.position,o)&&(t=s,n=i)}n&&(mo=.13,n.flinch=.16,n.drone&&qM(Te.position,ke,n.p),--n.hp===0&&(n.down=.001,fn(850,85,.42)))}function Gr(n,t,e,i=!1){for(const[r,s]of[["x",t],["z",e]]){const o=n[r];n[r]+=s,$l(Ud.set(n.x,i?n.y:.5,n.z),i?.78:.38)||(n[r]=o)}}function $l(n,t){const e=n.x-ne(n.z);return!(be?Math.abs(n.x)>7.56||Math.abs(n.z)>5.6:n.z>123.05||n.z<-41.2||e>(n.z<-6?11.36:7.33)||(n.z<-16?e<-11.36:e<-14.97||e<-7.33&&!(n.z>=26&&n.z<=34||n.z>=-14&&n.z<=-10||e<-9.88&&n.z>=-15.25&&n.z<=33.62)))&&!vn.walls.some(r=>r.distanceToPoint(n)<t)}function i2(n){if(ti>0){if(ti=Math.max(0,ti-n),ti>0)return;Ru(be+1),Ct("ride").hidden=!0,fn(850,1170,.2)}Ks=Math.max(0,Ks-n),pi+=n,po-=n,ar=Math.max(0,ar-n*2),Pi=Math.max(0,Pi-n*8),mo-=n,Pn>0&&(Pn-=n)<=0&&(Pn=0,gi=18,GM()||fn(550,990));const t=xs||Fe.focus,e=n*.7*Ct("stickSpeed").value*(t?.47:1);ke-=Fe.turn*Math.abs(Fe.turn)*e,Ui=Ue.clamp(Ui-Fe.tilt*Math.abs(Fe.tilt)*e*.78,-1.25,1.25);const i=L=>fr[L]?1:0;Kl((i("ArrowRight")-i("ArrowLeft"))*n*800,(i("ArrowDown")-i("ArrowUp"))*n*600);const r=i("KeyD")-i("KeyA")+go[0]+Fe.x,s=i("KeyS")-i("KeyW")+go[1]+Fe.z;Fe.stance!==void 0&&Eu(Fe.stance);const o=Q_(fr),a=!o.low&&!o.side&&(Fe.sprint||i("ShiftLeft")||i("ShiftRight")),l=(a?7:o.low?1.86:t||o.side?2.4:4.6)*n/Math.max(1,Math.hypot(r,s)),c=J_(Te),u=Ct("shake").value/5,h=c.x,f=c.z;Gr(c,(r*Math.cos(ke)+s*Math.sin(ke))*l,(s*Math.cos(ke)-r*Math.sin(ke))*l),Cd({dt:n,t:pi,p:c,yaw:ke,pitch:Ui,aim:t,run:a,advance:Math.hypot(c.x-h,c.z-f),strafe:r,loading:Pn,kick:Pi,damage:ar,shake:u});const d=c.x,g=c.z;tv(Te,ke,n,o,$l);const x=Zv(n,Fe.using),m=Kn.clock;be||Ad(m,c);const p=!be&&c.z>-7;_f=IM(n,p?1:0,Math.hypot(c.x-h,c.z-f)/n),ba=be?0:Rd(m,n,c,p),KM(p,be,Kn.mix>.5),be||Lv(m),_d.value=m;const _=gd.userData.shader;if(_&&(_.uniforms.lightning.value=ba),vn.update(m),Dd.visible=Pi>.54,Ld(gi,Pn>0,Pi,Pn/wu,Kn.mix),be||(ka.position.set(c.x,Math.floor(m*1.2)*14-m*16.8,Math.max(10,c.z)),ka.visible=c.z>-8,Pd(m,c.z),Id(m,c.z),Dt.getObjectByName("wetRoad").visible=c.z>-7||Math.cos(ke)<.8,Dt.fog.color.set(c.z<-6?1052434:2500659)),Rn.position.set(0,1.58+.066*Math.sin(m*2),-4.85),Rn.rotation.y=m*1.6,(Fe.fire||us||fr.Space)&&n2(),!Ve)return;const M=$v(x,c,vn.walls);if(M&&(hr=Math.max(0,hr-M),ar=M>=9?.88:.63),$n.forEach((L,V)=>{if(!L.hp){L.drone?(xf(L,c,ke,x,!1),L.p.y=Math.max(.16,L.p.y-x*5),L.g.rotation.z+=x*9,L.p.y<=.16&&L.g.visible&&(L.g.visible=!1,YM(c,ke,L.p))):L.down<1&&lf(L,x,0,m);return}if(L.patrol&&L.hp){const[Y,j]=L.origin,ut=m*.54+L.phase+2.4,nt=j+7*Math.sin(ut),ht=ne(nt)+Y*(2.98+.58*Math.sin(ut*2.3));L.bank=Ue.damp(L.bank,Ue.clamp((L.p.x-ht)*.17,-.37,.37),8,x),L.p.set(ht,3.07+.21*Math.cos(ut*3),nt)}const k=c.distanceTo(L.p);if(L.g.visible=k<34&&!(c.z<-17&&L.p.z>-6)&&!(c.z>-6&&L.p.z<-17),L.drone&&xf(L,c,ke,x,L.g.visible),!L.g.visible)return;if(L.drone){const[Y,j]=L.origin,ut=m*1.75+L.phase,nt=Y+.94*Math.tanh(1.9*Math.sin(ut)),ht=L.p.x;L.patrol||Gr(L.p,(nt-L.p.x)*x*4,(j+.61*Math.cos(ut*.83)-L.p.z)*x*4,!0),L.patrol||(L.bank=Ue.damp(L.bank,(ht-L.p.x)/x*.16,9,x));const kt=k<13&&cr(L.p,c);L.alert=kt,mM(L,c,m,x,kt),kt&&L.flinch<=0&&(L.timer-=x,L.timer<=0&&(rf(vn.root,L,c),L.timer=3.7,gf(!0,c,ke,L.p)||fn(780,110,.28,"triangle")));return}const K=L.p.clone();K.y=1.61-L.duck;const H=k<16&&cr(K,c);L.alert=H;const ct=L.p.x-c.x,dt=L.p.z-c.z,xt=Math.hypot(ct,dt);xt<1&&xt>.001&&Gr(L.p,ct*(1-xt)/xt,dt*(1-xt)/xt);const Gt=L.p.x,Jt=L.p.z,ee=nv(L,c,H,x,$n,$l,cr,Gr),Qt=ee&&L.hidden>0,Z=be||V>=3||L.p.z<Ba[V][1]+3,Q=m*(2.65+.14*V)+L.seed,yt=Math.max(0,Math.sin(Q))**3,Pt=Math.sin(Q*.86+1.2),Et=H&&L.timer<.54,Kt=H&&!Et?Pt*(.35+2.7*Pt*Pt):0;L.duck=Ue.damp(L.duck,Qt?.77:ee?0:H?.27*Math.max(0,-Math.cos(Q*1.23))**3:0,10,x),L.burst=Ue.damp(L.burst,H&&Z&&k>4?yt:0,9,x);const he=H||ee?Math.atan2(L.lastSeen.x-L.p.x,L.lastSeen.z-L.p.z):.31*Math.sin(m*.75+V),D=he-L.g.rotation.y;if(L.g.rotation.y+=Math.atan2(Math.sin(D),Math.cos(D))*(1-Math.exp(-x*9)),!ee&&H&&xt>.01){const Y=L.flinch>0?-1.8:Et?0:k<2.3?-1.45:Z&&k>3.8?1.35+2.18*yt:0,j=x/xt;Gr(L.p,(-ct*Y+dt*Kt)*j,(-dt*Y-ct*Kt)*j)}else if(!ee&&!H){const Y=be?ts[be].guards[L.slot]:Ba[V];Gr(L.p,(Y[0]+.88*Math.sin(Q*.47)-L.p.x)*x*.77,(Y[1]+.5*Math.cos(Q*.63)-L.p.z)*x*.77)}const tt=((L.p.x-Gt)*Math.cos(he)-(L.p.z-Jt)*Math.sin(he))/x;L.lean=Ue.damp(L.lean,Ue.clamp(tt*.37,-1,1),11,x),lf(L,x,Math.hypot(L.p.x-Gt,L.p.z-Jt),m);const $=vn.root.worldToLocal(L.pulse.getWorldPosition(new ce));L.alert=H&&!Qt&&cr($,c)&&cr(K,$),L.alert&&L.flinch<=0&&(L.timer-=x,L.timer<=0&&(rf(vn.root,L,c),L.goal?.cover&&!L.goal.path.length&&(L.hidden=1.41),L.timer=3.45,gf(!1,c,ke,L.p)||fn(100,28,.37,"sawtooth")))}),hr<=0){Fi("Signal lost");return}const[v,b]=ts[be].exit,T=Math.hypot(d-v,g-b)<(be===0?2.35:1.98),A=be===5,R=A?"Take chip":"Lift to 0"+(be+1)+"F";if(Ct("take").hidden=!T,Ct("take").textContent=(Fe.using?"A / ×  ":matchMedia("(pointer:coarse)").matches?"":"[E]  ")+R,T&&(fr.KeyE||Fe.take||xo)){A?(fn(340,1060,.65),Fi("Chip secured")):e2();return}xo=!1;const[S,y,I]=be?[v,b,"0"+be+"F  /  "+(A?"Recover K-09":R)]:c.x<-7.33&&c.z>=-15.5?c.z>25&&c.x>-10?[-12.55,30,"Turn into service alley"]:c.z>-10?[-12.55,-12,"Service entrance"]:[-6,-12,"Enter reception"]:c.z>36?sv(c):c.z>-6?[0,-6,"Enter Sanei Labs"]:c.z>-16?[4,-16,"Enter Research 02"]:c.z>-27?[-3.5,-27,"Reach lift lobby"]:c.z>-36?[-3.5,-37,"Reach the lift"]:[2,-39.8,"Lift to 01F"],U=Math.atan2(S-c.x,c.z-y)+ke,O=Math.cos(U)>.88?"↑":Math.sin(U)>0?"→":"←";Ct("goal").textContent=I+"  "+O+"  "+Math.ceil(Math.hypot(S-c.x,y-c.z))+" m",Ct("hp").textContent="+ "+hr,Ct("ammo").textContent=Pn?"Recharging":gi+" / 18",Ct("hint").textContent=Ks>0?ts[be].name+"  //  "+(be===5?"K-09 LOCATED":"LIFT ARRIVED"):be?"Guards "+$n.filter(L=>!L.drone&&L.hp).length+"   •   Drones "+$n.filter(L=>L.drone&&L.hp).length:pi<5?"BUYER  //  Recover K-09 from the 05F server vault":c.z>26&&c.z<36&&c.x>-7.33?"←  SERVICE ALLEY    /    MAIN GATE  ↑":gi?"":"Recharge",Ct("dot").textContent=mo>0?"✕":"",qn.uniforms.depthFrame.value=es.depthTexture,qn.uniforms.slowMo.value=Kn.mix,qn.uniforms.time.value=pi,qn.uniforms.damage.value=ar,qn.uniforms.lensAmt.value=_f,qn.uniforms.flash.value=ba,qn.uniforms.focus.value=Ue.damp(qn.uniforms.focus.value,t?1:0,8,n),Qe.setRenderTarget(es),Qe.render(vn.world,Te),sM(Qe,Te,es,$n,pi,Fe,Kn.left),Qe.setRenderTarget(null),Qe.render(wa,Te)}let Mf=performance.now();function Fd(n){const t=Math.max(1e-4,Math.min(.08,(n-Mf)/1e3));if(Mf=n,document.querySelector("time").textContent=new Date(Ve?pi*1e3:n).toISOString().slice(11,19),CM(n,Ve,()=>Fi(),()=>Cu(!0),ic,Lu,Pu),Ve)i2(t);else{$i.clearRect(0,0,innerWidth,innerHeight),$i.strokeStyle="#c8ebf526",$i.lineWidth=.7,$i.beginPath();for(let e of $M){e[1]=(e[1]+t*(.5+e[2]))%1;const i=e[1]*innerHeight,r=e[0]*innerWidth-i*.07;$i.moveTo(r,i),$i.lineTo(r-1,i+16*e[2])}$i.stroke()}requestAnimationFrame(Fd)}requestAnimationFrame(Fd);
