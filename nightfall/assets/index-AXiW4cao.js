(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const mu="180",vp=0,of=1,_p=2,qh=1,Mp=2,Si=3,Yi=0,sn=1,Fe=2,Wi=0,ns=1,hn=2,af=3,lf=4,yp=5,ur=100,Sp=101,Ep=102,bp=103,wp=104,Tp=200,Ap=201,Rp=202,Cp=203,hc=204,dc=205,Pp=206,Lp=207,Ip=208,Dp=209,Up=210,Np=211,Fp=212,Op=213,Bp=214,pc=0,mc=1,gc=2,us=3,xc=4,vc=5,_c=6,Mc=7,Yh=0,zp=1,kp=2,Xi=0,Hp=1,Vp=2,Gp=3,Wp=4,Xp=5,qp=6,Yp=7,jh=300,fs=301,hs=302,yc=303,Sc=304,Qa=306,io=1e3,vr=1001,Ec=1002,An=1003,jp=1004,Do=1005,Yn=1006,_l=1007,Vi=1008,fi=1009,Zh=1010,Kh=1011,ro=1012,gu=1013,Er=1014,oi=1015,vs=1016,xu=1017,vu=1018,so=1020,$h=35902,Jh=35899,Qh=1021,td=1022,jn=1023,oo=1026,ao=1027,_u=1028,Mu=1029,ed=1030,yu=1031,Su=1033,Sa=33776,Ea=33777,ba=33778,wa=33779,bc=35840,wc=35841,Tc=35842,Ac=35843,Rc=36196,Cc=37492,Pc=37496,Lc=37808,Ic=37809,Dc=37810,Uc=37811,Nc=37812,Fc=37813,Oc=37814,Bc=37815,zc=37816,kc=37817,Hc=37818,Vc=37819,Gc=37820,Wc=37821,Xc=36492,qc=36494,Yc=36495,jc=36283,Zc=36284,Kc=36285,$c=36286,Zp=3200,Kp=3201,nd=0,$p=1,Bi="",Ne="srgb",ds="srgb-linear",Na="linear",Se="srgb",Cr=7680,cf=519,Jp=512,Qp=513,t0=514,id=515,e0=516,n0=517,i0=518,r0=519,Jc=35044,uf="300 es",ai=2e3,Fa=2001;class _s{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ff=1234567;const Ys=Math.PI/180,ps=180/Math.PI;function ci(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function Eu(n,t){return(n%t+t)%t}function s0(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function o0(n,t,e){return n!==t?(e-n)/(t-n):0}function js(n,t,e){return(1-e)*n+e*t}function a0(n,t,e,i){return js(n,t,1-Math.exp(-e*i))}function l0(n,t=1){return t-Math.abs(Eu(n,t*2)-t)}function c0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function u0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function f0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function h0(n,t){return n+Math.random()*(t-n)}function d0(n){return n*(.5-Math.random())}function p0(n){n!==void 0&&(ff=n);let t=ff+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function m0(n){return n*Ys}function g0(n){return n*ps}function x0(n){return(n&n-1)===0&&n!==0}function v0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function M0(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),u=o((t+i)/2),f=s((t-i)/2),h=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*u,c*f,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function qn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ve(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ke={DEG2RAD:Ys,RAD2DEG:ps,generateUUID:ci,clamp:Qt,euclideanModulo:Eu,mapLinear:s0,inverseLerp:o0,lerp:js,damp:a0,pingpong:l0,smoothstep:c0,smootherstep:u0,randInt:f0,randFloat:h0,randFloatSpread:d0,seededRandom:p0,degToRad:m0,radToDeg:g0,isPowerOfTwo:x0,ceilPowerOfTwo:v0,floorPowerOfTwo:_0,setQuaternionFromProperEuler:M0,normalize:ve,denormalize:qn};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kn{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],f=i[r+3];const h=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==h||l!==d||u!==g){let m=1-a;const p=c*h+l*d+u*g+f*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const b=Math.sqrt(M),T=Math.atan2(b,p*v);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}const _=a*v;if(c=c*m+h*_,l=l*m+d*_,u=u*m+g*_,f=f*m+x*_,m===1-a){const b=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=b,l*=b,u*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],f=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+u*f+c*d-l*h,t[e+1]=c*g+u*h+l*f-a*d,t[e+2]=l*g+u*d+a*h-c*f,t[e+3]=u*g-a*f-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),f=a(s/2),h=c(i/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"YZX":this._x=h*u*f+l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f-h*d*g;break;case"XZY":this._x=h*u*f-l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,i=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),u=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+c*l+o*f-a*u,this.y=i+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ml.copy(this).projectOnVector(t),this.sub(Ml)}reflect(t){return this.sub(Ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ml=new A,hf=new Kn;class $t{constructor(t,e,i,r,s,o,a,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],h=i[2],d=i[5],g=i[8],x=r[0],m=r[3],p=r[6],v=r[1],M=r[4],_=r[7],b=r[2],T=r[5],P=r[8];return s[0]=o*x+a*v+c*b,s[3]=o*m+a*M+c*T,s[6]=o*p+a*_+c*P,s[1]=l*x+u*v+f*b,s[4]=l*m+u*M+f*T,s[7]=l*p+u*_+f*P,s[2]=h*x+d*v+g*b,s[5]=h*m+d*M+g*T,s[8]=h*p+d*_+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,h=a*c-u*s,d=l*s-o*c,g=e*f+i*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(r*l-u*i)*x,t[2]=(a*i-r*o)*x,t[3]=h*x,t[4]=(u*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yl.makeScale(t,e)),this}rotate(t){return this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yl=new $t;function rd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function y0(){const n=lo("canvas");return n.style.display="block",n}const df={};function co(n){n in df||(df[n]=!0,console.warn(n))}function S0(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const pf=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){const n={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Se&&(r.r=wi(r.r),r.g=wi(r.g),r.b=wi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(r.r=is(r.r),r.g=is(r.g),r.b=is(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bi?Na:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ds]:{primaries:t,whitePoint:i,transfer:Na,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),n}const fe=E0();function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Pr;class b0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Pr===void 0&&(Pr=lo("canvas")),Pr.width=t.width,Pr.height=t.height;const r=Pr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Pr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=wi(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wi(e[i]/255)*255):e[i]=wi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let w0=0;class bu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Sl(r[o].image)):s.push(Sl(r[o]))}else s=Sl(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function Sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?b0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let T0=0;const El=new A;class tn extends _s{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,i=vr,r=vr,s=Yn,o=Vi,a=jn,c=fi,l=tn.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=ci(),this.name="",this.source=new bu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case io:t.x=t.x-Math.floor(t.x);break;case vr:t.x=t.x<0?0:1;break;case Ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case io:t.y=t.y-Math.floor(t.y);break;case vr:t.y=t.y<0?0:1;break;case Ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=jh;tn.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,i=0,r=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(d+1)/2,b=(p+1)/2,T=(u+h)/4,P=(f+x)/4,R=(g+m)/4;return M>_&&M>b?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=T/i,s=P/i):_>b?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=T/r,s=R/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=P/s,r=R/s),this.set(i,r,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class A0 extends _s{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new tn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new bu(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends A0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class sd extends tn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class R0 extends tn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rn{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(s,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uo.copy(i.boundingBox)),Uo.applyMatrix4(t.matrixWorld),this.union(Uo)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),No.subVectors(this.max,ws),Lr.subVectors(t.a,ws),Ir.subVectors(t.b,ws),Dr.subVectors(t.c,ws),Ci.subVectors(Ir,Lr),Pi.subVectors(Dr,Ir),Qi.subVectors(Lr,Dr);let e=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Qi.z,Qi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Qi.z,0,-Qi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Qi.y,Qi.x,0];return!bl(e,Lr,Ir,Dr,No)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,Lr,Ir,Dr,No))?!1:(Fo.crossVectors(Ci,Pi),e=[Fo.x,Fo.y,Fo.z],bl(e,Lr,Ir,Dr,No))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gi=[new A,new A,new A,new A,new A,new A,new A,new A],Vn=new A,Uo=new Rn,Lr=new A,Ir=new A,Dr=new A,Ci=new A,Pi=new A,Qi=new A,ws=new A,No=new A,Fo=new A,tr=new A;function bl(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){tr.fromArray(n,s);const a=r.x*Math.abs(tr.x)+r.y*Math.abs(tr.y)+r.z*Math.abs(tr.z),c=t.dot(tr),l=e.dot(tr),u=i.dot(tr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const C0=new Rn,Ts=new A,wl=new A;class Ar{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):C0.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Ts,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(wl)),this.expandByPoint(Ts.copy(t.center).sub(wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const xi=new A,Tl=new A,Oo=new A,Li=new A,Al=new A,Bo=new A,Rl=new A;class So{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Tl.copy(t).add(e).multiplyScalar(.5),Oo.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(Tl);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Oo),a=Li.dot(this.direction),c=-Li.dot(Oo),l=Li.lengthSq(),u=Math.abs(1-o*o);let f,h,d,g;if(u>0)if(f=o*c-a,h=o*a-c,g=s*u,f>=0)if(h>=-g)if(h<=g){const x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Tl).addScaledVector(Oo,h),d}intersectSphere(t,e){xi.subVectors(t.center,this.origin);const i=xi.dot(this.direction),r=xi.dot(xi)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,r=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,r=(t.min.x-h.x)*l),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,i,r,s){Al.subVectors(e,t),Bo.subVectors(i,t),Rl.crossVectors(Al,Bo);let o=this.direction.dot(Rl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);const c=a*this.direction.dot(Bo.crossVectors(Li,Bo));if(c<0)return null;const l=a*this.direction.dot(Al.cross(Li));if(l<0||c+l>o)return null;const u=-a*Li.dot(Rl);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,i,r,s,o,a,c,l,u,f,h,d,g,x,m){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,u,f,h,d,g,x,m)}set(t,e,i,r,s,o,a,c,l,u,f,h,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/Ur.setFromMatrixColumn(t,0).length(),s=1/Ur.setFromMatrixColumn(t,1).length(),o=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const h=o*u,d=o*f,g=a*u,x=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=h-x*l,e[9]=-a*c,e[2]=x-h*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const h=c*u,d=c*f,g=l*u,x=l*f;e[0]=h+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=x+h*a,e[10]=o*c}else if(t.order==="ZXY"){const h=c*u,d=c*f,g=l*u,x=l*f;e[0]=h-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const h=o*u,d=o*f,g=a*u,x=a*f;e[0]=c*u,e[4]=g*l-d,e[8]=h*l+x,e[1]=c*f,e[5]=x*l+h,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const h=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-h*f,e[8]=g*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+g,e[10]=h-x*f}else if(t.order==="XZY"){const h=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+x,e[5]=o*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(P0,t,L0)}lookAt(t,e,i){const r=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ii.crossVectors(i,_n),Ii.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ii.crossVectors(i,_n)),Ii.normalize(),zo.crossVectors(_n,Ii),r[0]=Ii.x,r[4]=zo.x,r[8]=_n.x,r[1]=Ii.y,r[5]=zo.y,r[9]=_n.y,r[2]=Ii.z,r[6]=zo.z,r[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],h=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],M=i[7],_=i[11],b=i[15],T=r[0],P=r[4],R=r[8],S=r[12],y=r[1],D=r[5],N=r[9],O=r[13],L=r[2],V=r[6],I=r[10],G=r[14],H=r[3],nt=r[7],ot=r[11],pt=r[15];return s[0]=o*T+a*y+c*L+l*H,s[4]=o*P+a*D+c*V+l*nt,s[8]=o*R+a*N+c*I+l*ot,s[12]=o*S+a*O+c*G+l*pt,s[1]=u*T+f*y+h*L+d*H,s[5]=u*P+f*D+h*V+d*nt,s[9]=u*R+f*N+h*I+d*ot,s[13]=u*S+f*O+h*G+d*pt,s[2]=g*T+x*y+m*L+p*H,s[6]=g*P+x*D+m*V+p*nt,s[10]=g*R+x*N+m*I+p*ot,s[14]=g*S+x*O+m*G+p*pt,s[3]=v*T+M*y+_*L+b*H,s[7]=v*P+M*D+_*V+b*nt,s[11]=v*R+M*N+_*I+b*ot,s[15]=v*S+M*O+_*G+b*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*c*f-r*l*f-s*a*h+i*l*h+r*a*d-i*c*d)+x*(+e*c*d-e*l*h+s*o*h-r*o*d+r*l*u-s*c*u)+m*(+e*l*f-e*a*d-s*o*f+i*o*d+s*a*u-i*l*u)+p*(-r*a*u-e*c*f+e*a*h+r*o*f-i*o*h+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=f*m*l-x*h*l+x*c*d-a*m*d-f*c*p+a*h*p,M=g*h*l-u*m*l-g*c*d+o*m*d+u*c*p-o*h*p,_=u*x*l-g*f*l+g*a*d-o*x*d-u*a*p+o*f*p,b=g*f*c-u*x*c-g*a*h+o*x*h+u*a*m-o*f*m,T=e*v+i*M+r*_+s*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return t[0]=v*P,t[1]=(x*h*s-f*m*s-x*r*d+i*m*d+f*r*p-i*h*p)*P,t[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*P,t[3]=(f*c*s-a*h*s-f*r*l+i*h*l+a*r*d-i*c*d)*P,t[4]=M*P,t[5]=(u*m*s-g*h*s+g*r*d-e*m*d-u*r*p+e*h*p)*P,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*P,t[7]=(o*h*s-u*c*s+u*r*l-e*h*l-o*r*d+e*c*d)*P,t[8]=_*P,t[9]=(g*f*s-u*x*s-g*i*d+e*x*d+u*i*p-e*f*p)*P,t[10]=(o*x*s-g*a*s+g*i*l-e*x*l-o*i*p+e*a*p)*P,t[11]=(u*a*s-o*f*s-u*i*l+e*f*l+o*i*d-e*a*d)*P,t[12]=b*P,t[13]=(u*x*r-g*f*r+g*i*h-e*x*h-u*i*m+e*f*m)*P,t[14]=(g*a*r-o*x*r-g*i*c+e*x*c+o*i*m-e*a*m)*P,t[15]=(o*f*r-u*a*r+u*i*c-e*f*c-o*i*h+e*a*h)*P,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,f=a+a,h=s*l,d=s*u,g=s*f,x=o*u,m=o*f,p=a*f,v=c*l,M=c*u,_=c*f,b=i.x,T=i.y,P=i.z;return r[0]=(1-(x+p))*b,r[1]=(d+_)*b,r[2]=(g-M)*b,r[3]=0,r[4]=(d-_)*T,r[5]=(1-(h+p))*T,r[6]=(m+v)*T,r[7]=0,r[8]=(g+M)*P,r[9]=(m-v)*P,r[10]=(1-(h+x))*P,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=Ur.set(r[0],r[1],r[2]).length();const o=Ur.set(r[4],r[5],r[6]).length(),a=Ur.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Gn.copy(this);const l=1/s,u=1/o,f=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,e.setFromRotationMatrix(Gn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=ai,c=!1){const l=this.elements,u=2*s/(e-t),f=2*s/(i-r),h=(e+t)/(e-t),d=(i+r)/(i-r);let g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===ai)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Fa)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=ai,c=!1){const l=this.elements,u=2/(e-t),f=2/(i-r),h=-(e+t)/(e-t),d=-(i+r)/(i-r);let g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===ai)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Fa)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ur=new A,Gn=new ne,P0=new A(0,0,0),L0=new A(1,1,1),Ii=new A,zo=new A,_n=new A,gf=new ne,xf=new Kn;class kn{constructor(t=0,e=0,i=0,r=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xf.setFromEuler(this),this.setFromQuaternion(xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class od{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let I0=0;const vf=new A,Nr=new Kn,vi=new ne,ko=new A,As=new A,D0=new A,U0=new Kn,_f=new A(1,0,0),Mf=new A(0,1,0),yf=new A(0,0,1),Sf={type:"added"},N0={type:"removed"},Fr={type:"childadded",child:null},Cl={type:"childremoved",child:null};class He extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new A,e=new kn,i=new Kn,r=new A(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ne},normalMatrix:{value:new $t}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new od,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(_f,t)}rotateY(t){return this.rotateOnAxis(Mf,t)}rotateZ(t){return this.rotateOnAxis(yf,t)}translateOnAxis(t,e){return vf.copy(t).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_f,t)}translateY(t){return this.translateOnAxis(Mf,t)}translateZ(t){return this.translateOnAxis(yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ko.copy(t):ko.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(As,ko,this.up):vi.lookAt(ko,As,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),Nr.setFromRotationMatrix(vi),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sf),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sf),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,D0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,U0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}He.DEFAULT_UP=new A(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new A,_i=new A,Pl=new A,Mi=new A,Or=new A,Br=new A,Ef=new A,Ll=new A,Il=new A,Dl=new A,Ul=new xe,Nl=new xe,Fl=new xe;class zn{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Wn.subVectors(t,e),r.cross(Wn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Wn.subVectors(r,e),_i.subVectors(i,e),Pl.subVectors(t,e);const o=Wn.dot(Wn),a=Wn.dot(_i),c=Wn.dot(Pl),l=_i.dot(_i),u=_i.dot(Pl),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return Ul.setScalar(0),Nl.setScalar(0),Fl.setScalar(0),Ul.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,i),Fl.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ul,s.x),o.addScaledVector(Nl,s.y),o.addScaledVector(Fl,s.z),o}static isFrontFacing(t,e,i,r){return Wn.subVectors(i,e),_i.subVectors(t,e),Wn.cross(_i).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Wn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return zn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;Or.subVectors(r,i),Br.subVectors(s,i),Ll.subVectors(t,i);const c=Or.dot(Ll),l=Br.dot(Ll);if(c<=0&&l<=0)return e.copy(i);Il.subVectors(t,r);const u=Or.dot(Il),f=Br.dot(Il);if(u>=0&&f<=u)return e.copy(r);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Or,o);Dl.subVectors(t,s);const d=Or.dot(Dl),g=Br.dot(Dl);if(g>=0&&d<=g)return e.copy(s);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Br,a);const m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Ef.subVectors(s,r),a=(f-u)/(f-u+(d-g)),e.copy(r).addScaledVector(Ef,a);const p=1/(m+x+h);return o=x*p,a=h*p,e.copy(i).addScaledVector(Or,o).addScaledVector(Br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function Ol(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Bt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=fe.workingColorSpace){if(t=Eu(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Ol(o,s,t+1/3),this.g=Ol(o,s,t),this.b=Ol(o,s,t-1/3)}return fe.colorSpaceToWorking(this,r),this}setStyle(t,e=Ne){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const i=ad[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return fe.workingToColorSpace(nn.copy(this),t),Math.round(Qt(nn.r*255,0,255))*65536+Math.round(Qt(nn.g*255,0,255))*256+Math.round(Qt(nn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(nn.copy(this),e);const i=nn.r,r=nn.g,s=nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Ne){fe.workingToColorSpace(nn.copy(this),t);const e=nn.r,i=nn.g,r=nn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Ho);const i=js(Di.h,Ho.h,e),r=js(Di.s,Ho.s,e),s=js(Di.l,Ho.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Bt;Bt.NAMES=ad;let F0=0;class Zi extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=ns,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=dc,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hc&&(i.blendSrc=this.blendSrc),this.blendDst!==dc&&(i.blendDst=this.blendDst),this.blendEquation!==ur&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class oe extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new A,Vo=new rt;let O0=0;class on{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),r=ve(r,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jc&&(t.usage=this.usage),t}}class ld extends on{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class cd extends on{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class zt extends on{constructor(t,e,i){super(new Float32Array(t),e,i)}}let B0=0;const Ln=new ne,Bl=new He,zr=new A,Mn=new Rn,Rs=new Rn,je=new A;class de extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rd(t)?cd:ld)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $t().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return Bl.lookAt(t),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Rs.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Mn.min,Rs.min),Mn.expandByPoint(je),je.addVectors(Mn.max,Rs.max),Mn.expandByPoint(je)):(Mn.expandByPoint(Rs.min),Mn.expandByPoint(Rs.max))}Mn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)je.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(je));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)je.fromBufferAttribute(a,l),c&&(zr.fromBufferAttribute(t,l),je.add(zr)),r=Math.max(r,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new A,c[R]=new A;const l=new A,u=new A,f=new A,h=new rt,d=new rt,g=new rt,x=new A,m=new A;function p(R,S,y){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,y),h.fromBufferAttribute(s,R),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),u.sub(l),f.sub(l),d.sub(h),g.sub(h);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(D),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),a[R].add(x),a[S].add(x),a[y].add(x),c[R].add(m),c[S].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,S=v.length;R<S;++R){const y=v[R],D=y.start,N=y.count;for(let O=D,L=D+N;O<L;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const M=new A,_=new A,b=new A,T=new A;function P(R){b.fromBufferAttribute(r,R),T.copy(b);const S=a[R];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(T,S);const D=_.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,S=v.length;R<S;++R){const y=v[R],D=y.start,N=y.count;for(let O=D,L=D+N;O<L;O+=3)P(t.getX(O+0)),P(t.getX(O+1)),P(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const r=new A,s=new A,o=new A,a=new A,c=new A,l=new A,u=new A,f=new A;if(t)for(let h=0,d=t.count;h<d;h+=3){const g=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)h[g++]=l[d++]}return new on(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new de,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=t(h,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new ne,er=new So,Go=new Ar,wf=new A,Wo=new A,Xo=new A,qo=new A,zl=new A,Yo=new A,Tf=new A,jo=new A;class vt extends He{constructor(t=new de,e=new oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Yo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],f=s[c];u!==0&&(zl.fromBufferAttribute(f,t),o?Yo.addScaledVector(zl,u):Yo.addScaledVector(zl.sub(e),u))}e.add(Yo)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(s),er.copy(t.ray).recast(t.near),!(Go.containsPoint(er.origin)===!1&&(er.intersectSphere(Go,wf)===null||er.origin.distanceToSquared(wf)>(t.far-t.near)**2))&&(bf.copy(s).invert(),er.copy(t.ray).applyMatrix4(bf),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){const m=h[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,b=M;_<b;_+=3){const T=a.getX(_),P=a.getX(_+1),R=a.getX(_+2);r=Zo(this,p,t,i,l,u,f,T,P,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);r=Zo(this,o,t,i,l,u,f,v,M,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){const m=h[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,b=M;_<b;_+=3){const T=_,P=_+1,R=_+2;r=Zo(this,p,t,i,l,u,f,T,P,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=m,M=m+1,_=m+2;r=Zo(this,o,t,i,l,u,f,v,M,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function z0(n,t,e,i,r,s,o,a){let c;if(t.side===sn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Yi,a),c===null)return null;jo.copy(a),jo.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(jo);return l<e.near||l>e.far?null:{distance:l,point:jo.clone(),object:n}}function Zo(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,Wo),n.getVertexPosition(c,Xo),n.getVertexPosition(l,qo);const u=z0(n,t,e,i,Wo,Xo,qo,Tf);if(u){const f=new A;zn.getBarycoord(Tf,Wo,Xo,qo,f),r&&(u.uv=zn.getInterpolatedAttribute(r,a,c,l,f,new rt)),s&&(u.uv1=zn.getInterpolatedAttribute(s,a,c,l,f,new rt)),o&&(u.normal=zn.getInterpolatedAttribute(o,a,c,l,f,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new A,materialIndex:0};zn.getNormal(Wo,Xo,qo,h.normal),u.face=h,u.barycoord=f}return u}class Hn extends de{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function g(x,m,p,v,M,_,b,T,P,R,S){const y=_/P,D=b/R,N=_/2,O=b/2,L=T/2,V=P+1,I=R+1;let G=0,H=0;const nt=new A;for(let ot=0;ot<I;ot++){const pt=ot*D-O;for(let Pt=0;Pt<V;Pt++){const kt=Pt*y-N;nt[x]=kt*v,nt[m]=pt*M,nt[p]=L,l.push(nt.x,nt.y,nt.z),nt[x]=0,nt[m]=0,nt[p]=T>0?1:-1,u.push(nt.x,nt.y,nt.z),f.push(Pt/P),f.push(1-ot/R),G+=1}}for(let ot=0;ot<R;ot++)for(let pt=0;pt<P;pt++){const Pt=h+pt+V*ot,kt=h+pt+V*(ot+1),te=h+(pt+1)+V*(ot+1),ie=h+(pt+1)+V*ot;c.push(Pt,kt,ie),c.push(kt,te,ie),H+=6}a.addGroup(d,H,S),d+=H,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ms(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function un(n){const t={};for(let e=0;e<n.length;e++){const i=ms(n[e]);for(const r in i)t[r]=i[r]}return t}function k0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ud(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const fd={clone:ms,merge:un};var H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=V0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=k0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class hd extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new A,Af=new rt,Rf=new rt;class fn extends hd{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Af,Rf),e.subVectors(Rf,Af)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ys*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const kr=-90,Hr=1;class G0 extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new fn(kr,Hr,t,e);r.layers=this.layers,this.add(r);const s=new fn(kr,Hr,t,e);s.layers=this.layers,this.add(s);const o=new fn(kr,Hr,t,e);o.layers=this.layers,this.add(o);const a=new fn(kr,Hr,t,e);a.layers=this.layers,this.add(a);const c=new fn(kr,Hr,t,e);c.layers=this.layers,this.add(c);const l=new fn(kr,Hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class dd extends tn{constructor(t=[],e=fs,i,r,s,o,a,c,l,u){super(t,e,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class W0 extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new dd(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hn(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Wi});s.uniforms.tEquirect.value=e;const o=new vt(r,s),a=e.minFilter;return e.minFilter===Vi&&(e.minFilter=Yn),new G0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class he extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const X0={type:"move"};class kl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(X0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new he;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class tl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new tl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Eo extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class q0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const cn=new A;class Oa{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=qn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),r=ve(r,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new on(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Oa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class el extends Zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vr;const Cs=new A,Gr=new A,Wr=new A,Xr=new rt,Ps=new rt,pd=new ne,Ko=new A,Ls=new A,$o=new A,Cf=new rt,Hl=new rt,Pf=new rt;class wu extends He{constructor(t=new el){if(super(),this.isSprite=!0,this.type="Sprite",Vr===void 0){Vr=new de;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new q0(e,5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute("position",new Oa(i,3,0,!1)),Vr.setAttribute("uv",new Oa(i,2,3,!1))}this.geometry=Vr,this.material=t,this.center=new rt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),pd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Wr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Jo(Ko.set(-.5,-.5,0),Wr,o,Gr,r,s),Jo(Ls.set(.5,-.5,0),Wr,o,Gr,r,s),Jo($o.set(.5,.5,0),Wr,o,Gr,r,s),Cf.set(0,0),Hl.set(1,0),Pf.set(1,1);let a=t.ray.intersectTriangle(Ko,Ls,$o,!1,Cs);if(a===null&&(Jo(Ls.set(-.5,.5,0),Wr,o,Gr,r,s),Hl.set(0,1),a=t.ray.intersectTriangle(Ko,$o,Ls,!1,Cs),a===null))return;const c=t.ray.origin.distanceTo(Cs);c<t.near||c>t.far||e.push({distance:c,point:Cs.clone(),uv:zn.getInterpolation(Cs,Ko,Ls,$o,Cf,Hl,Pf,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Jo(n,t,e,i,r,s){Xr.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Ps.x=s*Xr.x-r*Xr.y,Ps.y=r*Xr.x+s*Xr.y):Ps.copy(Xr),n.copy(t),n.x+=Ps.x,n.y+=Ps.y,n.applyMatrix4(pd)}class Y0 extends tn{constructor(t=null,e=1,i=1,r,s,o,a,c,l=An,u=An,f,h){super(null,o,a,c,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lf extends on{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const qr=new ne,If=new ne,Qo=[],Df=new Rn,j0=new ne,Is=new vt,Ds=new Ar;class nl extends vt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,j0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qr),Df.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union(Df)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ar),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qr),Ds.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(i),t.ray.intersectsSphere(Ds)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qr),If.multiplyMatrices(i,qr),Is.matrixWorld=If,Is.raycast(t,Qo);for(let o=0,a=Qo.length;o<a;o++){const c=Qo[o];c.instanceId=s,c.object=this,e.push(c)}Qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Y0(new Float32Array(r*this.count),r,this.count,_u,oi));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vl=new A,Z0=new A,K0=new $t;class Fi{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Vl.subVectors(i,e).cross(Z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Vl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||K0.getNormalMatrix(t),r=this.coplanarPoint(Vl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const nr=new Ar,$0=new rt(.5,.5),ta=new A;class Tu{constructor(t=new Fi,e=new Fi,i=new Fi,r=new Fi,s=new Fi,o=new Fi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],h=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],v=s[12],M=s[13],_=s[14],b=s[15];if(r[0].setComponents(l-o,d-u,p-g,b-v).normalize(),r[1].setComponents(l+o,d+u,p+g,b+v).normalize(),r[2].setComponents(l+a,d+f,p+x,b+M).normalize(),r[3].setComponents(l-a,d-f,p-x,b-M).normalize(),i)r[4].setComponents(c,h,m,_).normalize(),r[5].setComponents(l-c,d-h,p-m,b-_).normalize();else if(r[4].setComponents(l-c,d-h,p-m,b-_).normalize(),e===ai)r[5].setComponents(l+c,d+h,p+m,b+_).normalize();else if(e===Fa)r[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);const e=$0.distanceTo(t.center);return nr.radius=.7071067811865476+e,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(ta.x=r.normal.x>0?t.max.x:t.min.x,ta.y=r.normal.y>0?t.max.y:t.min.y,ta.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class md extends Zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ba=new A,za=new A,Uf=new ne,Us=new So,ea=new Ar,Gl=new A,Nf=new A;class J0 extends He{constructor(t=new de,e=new md){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Ba.fromBufferAttribute(e,r-1),za.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Ba.distanceTo(za);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(r),ea.radius+=s,t.ray.intersectsSphere(ea)===!1)return;Uf.copy(r).invert(),Us.copy(t.ray).applyMatrix4(Uf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){const p=u.getX(x),v=u.getX(x+1),M=na(this,t,Us,c,p,v,x);M&&e.push(M)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(d),p=na(this,t,Us,c,x,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){const p=na(this,t,Us,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=na(this,t,Us,c,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function na(n,t,e,i,r,s,o){const a=n.geometry.attributes.position;if(Ba.fromBufferAttribute(a,r),za.fromBufferAttribute(a,s),e.distanceSqToSegment(Ba,za,Gl,Nf)>i)return;Gl.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Gl);if(!(l<t.near||l>t.far))return{distance:l,point:Nf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Ff=new A,Of=new A;class Q0 extends J0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)Ff.fromBufferAttribute(e,r),Of.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Ff.distanceTo(Of);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class il extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Bf=new ne,Qc=new So,ia=new Ar,ra=new A;class Au extends He{constructor(t=new de,e=new il){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(r),ia.radius+=s,t.ray.intersectsSphere(ia)===!1)return;Bf.copy(r).invert(),Qc.copy(t.ray).applyMatrix4(Bf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=h,x=d;g<x;g++){const m=l.getX(g);ra.fromBufferAttribute(f,m),zf(ra,m,c,r,t,e,this)}}else{const h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=h,x=d;g<x;g++)ra.fromBufferAttribute(f,g),zf(ra,g,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function zf(n,t,e,i,r,s,o){const a=Qc.distanceSqToPoint(n);if(a<e){const c=new A;Qc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ki extends tn{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ru extends tn{constructor(t,e,i=Er,r,s,o,a=An,c=An,l,u=oo,f=1){if(u!==oo&&u!==ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class gd extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Cu extends de{constructor(t=1,e=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],u=e/2,f=Math.PI/2*t,h=e,d=2*f+h,g=i*2+s,x=r+1,m=new A,p=new A;for(let v=0;v<=g;v++){let M=0,_=0,b=0,T=0;if(v<=i){const S=v/i,y=S*Math.PI/2;_=-u-t*Math.cos(y),b=t*Math.sin(y),T=-t*Math.cos(y),M=S*f}else if(v<=i+s){const S=(v-i)/s;_=-u+S*e,b=t,T=0,M=f+S*h}else{const S=(v-i-s)/i,y=S*Math.PI/2;_=u+t*Math.sin(y),b=t*Math.cos(y),T=t*Math.sin(y),M=f+h+S*f}const P=Math.max(0,Math.min(1,M/d));let R=0;v===0?R=.5/r:v===g&&(R=-.5/r);for(let S=0;S<=r;S++){const y=S/r,D=y*Math.PI*2,N=Math.sin(D),O=Math.cos(D);p.x=-b*O,p.y=_,p.z=b*N,a.push(p.x,p.y,p.z),m.set(-b*O,T,b*N),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+R,P)}if(v>0){const S=(v-1)*x;for(let y=0;y<r;y++){const D=S+y,N=S+y+1,O=v*x+y,L=v*x+y+1;o.push(D,N,O),o.push(N,L,O)}}}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cu(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class bo extends de{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new A,u=new rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const d=i+f/e*r;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Xe extends de{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],d=[];let g=0;const x=[],m=i/2;let p=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function v(){const _=new A,b=new A;let T=0;const P=(e-t)/i;for(let R=0;R<=s;R++){const S=[],y=R/s,D=y*(e-t)+t;for(let N=0;N<=r;N++){const O=N/r,L=O*c+a,V=Math.sin(L),I=Math.cos(L);b.x=D*V,b.y=-y*i+m,b.z=D*I,f.push(b.x,b.y,b.z),_.set(V,P,I).normalize(),h.push(_.x,_.y,_.z),d.push(O,1-y),S.push(g++)}x.push(S)}for(let R=0;R<r;R++)for(let S=0;S<s;S++){const y=x[S][R],D=x[S+1][R],N=x[S+1][R+1],O=x[S][R+1];(t>0||S!==0)&&(u.push(y,D,O),T+=3),(e>0||S!==s-1)&&(u.push(D,N,O),T+=3)}l.addGroup(p,T,0),p+=T}function M(_){const b=g,T=new rt,P=new A;let R=0;const S=_===!0?t:e,y=_===!0?1:-1;for(let N=1;N<=r;N++)f.push(0,m*y,0),h.push(0,y,0),d.push(.5,.5),g++;const D=g;for(let N=0;N<=r;N++){const L=N/r*c+a,V=Math.cos(L),I=Math.sin(L);P.x=S*I,P.y=m*y,P.z=S*V,f.push(P.x,P.y,P.z),h.push(0,y,0),T.x=V*.5+.5,T.y=I*.5*y+.5,d.push(T.x,T.y),g++}for(let N=0;N<r;N++){const O=b+N,L=D+N;_===!0?u.push(L,L+1,O):u.push(L+1,L,O),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pu extends Xe{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Pu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lu extends de{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(s.slice(),3)),this.setAttribute("uv",new zt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new A,_=new A,b=new A;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],_),d(e[T+2],b),c(M,_,b,v)}function c(v,M,_,b){const T=b+1,P=[];for(let R=0;R<=T;R++){P[R]=[];const S=v.clone().lerp(_,R/T),y=M.clone().lerp(_,R/T),D=T-R;for(let N=0;N<=D;N++)N===0&&R===T?P[R][N]=S:P[R][N]=S.clone().lerp(y,N/D)}for(let R=0;R<T;R++)for(let S=0;S<2*(T-R)-1;S++){const y=Math.floor(S/2);S%2===0?(h(P[R][y+1]),h(P[R+1][y]),h(P[R][y])):(h(P[R][y+1]),h(P[R+1][y+1]),h(P[R+1][y]))}}function l(v){const M=new A;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(v),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function u(){const v=new A;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];const _=m(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(_,1-b)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){const M=o[v+0],_=o[v+2],b=o[v+4],T=Math.max(M,_,b),P=Math.min(M,_,b);T>.9&&P<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function d(v,M){const _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const v=new A,M=new A,_=new A,b=new A,T=new rt,P=new rt,R=new rt;for(let S=0,y=0;S<s.length;S+=9,y+=6){v.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),T.set(o[y+0],o[y+1]),P.set(o[y+2],o[y+3]),R.set(o[y+4],o[y+5]),b.copy(v).add(M).add(_).divideScalar(3);const D=m(b);x(T,y+0,v,D),x(P,y+2,M,D),x(R,y+4,_,D)}}function x(v,M,_,b){b<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lu(t.vertices,t.indices,t.radius,t.details)}}class Iu extends Lu{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Iu(t.radius,t.detail)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let r=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const u=i[r],h=i[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new rt:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new A,r=[],s=[],o=[],a=new A,c=new ne;for(let d=0;d<=t;d++){const g=d/t;r[d]=this.getTangentAt(g,new A)}s[0]=new A,o[0]=new A;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(Qt(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Du extends pi{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new rt){const i=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class tm extends Du{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Uu(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,r(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return n+t*s+e*o+i*a}}}const sa=new A,Wl=new Uu,Xl=new Uu,ql=new Uu;class Nu extends pi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new A){const i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(sa.subVectors(r[0],r[1]).add(r[0]),l=sa);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(sa.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=sa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Wl.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,x,m),Xl.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,x,m),ql.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Xl.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),ql.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return i.set(Wl.calc(c),Xl.calc(c),ql.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new A().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kf(n,t,e,i,r){const s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function em(n,t){const e=1-n;return e*e*t}function nm(n,t){return 2*(1-n)*n*t}function im(n,t){return n*n*t}function Zs(n,t,e,i){return em(n,t)+nm(n,e)+im(n,i)}function rm(n,t){const e=1-n;return e*e*e*t}function sm(n,t){const e=1-n;return 3*e*e*n*t}function om(n,t){return 3*(1-n)*n*n*t}function am(n,t){return n*n*n*t}function Ks(n,t,e,i,r){return rm(n,t)+sm(n,e)+om(n,i)+am(n,r)}class xd extends pi{constructor(t=new rt,e=new rt,i=new rt,r=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new rt){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ks(t,r.x,s.x,o.x,a.x),Ks(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lm extends pi{constructor(t=new A,e=new A,i=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new A){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ks(t,r.x,s.x,o.x,a.x),Ks(t,r.y,s.y,o.y,a.y),Ks(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vd extends pi{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cm extends pi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _d extends pi{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Zs(t,r.x,s.x,o.x),Zs(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wo extends pi{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Zs(t,r.x,s.x,o.x),Zs(t,r.y,s.y,o.y),Zs(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Md extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(kf(a,c.x,l.x,u.x,f.x),kf(a,c.y,l.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new rt().fromArray(r))}return this}}var ka=Object.freeze({__proto__:null,ArcCurve:tm,CatmullRomCurve3:Nu,CubicBezierCurve:xd,CubicBezierCurve3:lm,EllipseCurve:Du,LineCurve:vd,LineCurve3:cm,QuadraticBezierCurve:_d,QuadraticBezierCurve3:wo,SplineCurve:Md});class um extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ka[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new ka[r.type]().fromJSON(r))}return this}}class Hf extends um{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new vd(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const s=new _d(this.currentPoint.clone(),new rt(t,e),new rt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){const a=new xd(this.currentPoint.clone(),new rt(t,e),new rt(i,r),new rt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Md(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,r,s,o,a,c),this}absellipse(t,e,i,r,s,o,a,c){const l=new Du(t,e,i,r,s,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Fu extends Hf{constructor(t){super(t),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new Hf().fromJSON(r))}return this}}function fm(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=yd(n,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=gm(n,t,s,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let h=e;h<r;h+=e){const d=n[h],g=n[h+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return uo(s,o,e,a,c,l,0),o}function yd(n,t,e,i,r){let s;if(r===Am(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=Vf(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Vf(o/i|0,n[o],n[o+1],s);return s&&gs(s,s.next)&&(ho(s),s=s.next),s}function br(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(gs(e,e.next)||Oe(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function uo(n,t,e,i,r,s,o){if(!n)return;!o&&s&&ym(n,i,r,s);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(s?dm(n,i,r,s):hm(n)){t.push(c.i,n.i,l.i),ho(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=pm(br(n),t),uo(n,t,e,i,r,s,2)):o===2&&mm(n,t,e,i,r,s):uo(br(n),t,e,i,r,s,1);break}}}function hm(n){const t=n.prev,e=n,i=n.next;if(Oe(t,e,i)>=0)return!1;const r=t.x,s=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(r,s,o),f=Math.min(a,c,l),h=Math.max(r,s,o),d=Math.max(a,c,l);let g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&Gs(r,a,s,c,o,l,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dm(n,t,e,i){const r=n.prev,s=n,o=n.next;if(Oe(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(a,c,l),g=Math.min(u,f,h),x=Math.max(a,c,l),m=Math.max(u,f,h),p=tu(d,g,t,e,i),v=tu(x,m,t,e,i);let M=n.prevZ,_=n.nextZ;for(;M&&M.z>=p&&_&&_.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Gs(a,u,c,f,l,h,M.x,M.y)&&Oe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Gs(a,u,c,f,l,h,_.x,_.y)&&Oe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Gs(a,u,c,f,l,h,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Gs(a,u,c,f,l,h,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function pm(n,t){let e=n;do{const i=e.prev,r=e.next.next;!gs(i,r)&&Ed(i,e,e.next,r)&&fo(i,r)&&fo(r,i)&&(t.push(i.i,e.i,r.i),ho(e),ho(e.next),e=n=r),e=e.next}while(e!==n);return br(e)}function mm(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bm(o,a)){let c=bd(o,a);o=br(o,o.next),c=br(c,c.next),uo(o,t,e,i,r,s,0),uo(c,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function gm(n,t,e,i){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*i,c=s<o-1?t[s+1]*i:n.length,l=yd(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(Em(l))}r.sort(xm);for(let s=0;s<r.length;s++)e=vm(r[s],e);return e}function xm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function vm(n,t){const e=_m(n,t);if(!e)return t;const i=bd(e,n);return br(i,i.next),br(e,e.next)}function _m(n,t){let e=t;const i=n.x,r=n.y;let s=-1/0,o;if(gs(n,e))return e;do{if(gs(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Sd(r<l?i:s,r,c,l,r<l?s:i,r,e.x,e.y)){const f=Math.abs(r-e.y)/(i-e.x);fo(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Mm(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Mm(n,t){return Oe(n.prev,n,t.prev)<0&&Oe(t.next,n,n.next)<0}function ym(n,t,e,i){let r=n;do r.z===0&&(r.z=tu(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Sm(r)}function Sm(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function tu(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Em(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Sd(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function Gs(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&Sd(n,t,e,i,r,s,o,a)}function bm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!wm(n,t)&&(fo(n,t)&&fo(t,n)&&Tm(n,t)&&(Oe(n.prev,n,t.prev)||Oe(n,t.prev,t))||gs(n,t)&&Oe(n.prev,n,n.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function gs(n,t){return n.x===t.x&&n.y===t.y}function Ed(n,t,e,i){const r=aa(Oe(n,t,e)),s=aa(Oe(n,t,i)),o=aa(Oe(e,i,n)),a=aa(Oe(e,i,t));return!!(r!==s&&o!==a||r===0&&oa(n,e,t)||s===0&&oa(n,i,t)||o===0&&oa(e,n,i)||a===0&&oa(e,t,i))}function oa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function aa(n){return n>0?1:n<0?-1:0}function wm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ed(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function fo(n,t){return Oe(n.prev,n,n.next)<0?Oe(n,t,n.next)>=0&&Oe(n,n.prev,t)>=0:Oe(n,t,n.prev)<0||Oe(n,n.next,t)<0}function Tm(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function bd(n,t){const e=eu(n.i,n.x,n.y),i=eu(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Vf(n,t,e,i){const r=eu(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function eu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Rm{static triangulate(t,e,i=2){return fm(t,e,i)}}class $r{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return $r.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];Gf(t),Wf(i,t);let o=t.length;e.forEach(Gf);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Wf(i,e[c]);const a=Rm.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Gf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Wf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class rl extends de{constructor(t=new Fu([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new zt(r,3)),this.setAttribute("uv",new zt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Cm;let M,_=!1,b,T,P,R;p&&(M=p.getSpacedPoints(u),_=!0,h=!1,b=p.computeFrenetFrames(u,!1),T=new A,P=new A,R=new A),h||(m=0,d=0,g=0,x=0);const S=a.extractPoints(l);let y=S.shape;const D=S.holes;if(!$r.isClockWise(y)){y=y.reverse();for(let tt=0,$=D.length;tt<$;tt++){const j=D[tt];$r.isClockWise(j)&&(D[tt]=j.reverse())}}function O(tt){const j=10000000000000001e-36;let Z=tt[0];for(let ft=1;ft<=tt.length;ft++){const it=ft%tt.length,ht=tt[it],Wt=ht.x-Z.x,qt=ht.y-Z.y,C=Wt*Wt+qt*qt,E=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(Z.x),Math.abs(Z.y)),k=j*E*E;if(C<=k){tt.splice(it,1),ft--;continue}Z=ht}}O(y),D.forEach(O);const L=D.length,V=y;for(let tt=0;tt<L;tt++){const $=D[tt];y=y.concat($)}function I(tt,$,j){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector($,j)}const G=y.length;function H(tt,$,j){let Z,ft,it;const ht=tt.x-$.x,Wt=tt.y-$.y,qt=j.x-tt.x,C=j.y-tt.y,E=ht*ht+Wt*Wt,k=ht*C-Wt*qt;if(Math.abs(k)>Number.EPSILON){const q=Math.sqrt(E),et=Math.sqrt(qt*qt+C*C),Y=$.x-Wt/q,It=$.y+ht/q,dt=j.x-C/et,At=j.y+qt/et,Rt=((dt-Y)*C-(At-It)*qt)/(ht*C-Wt*qt);Z=Y+ht*Rt-tt.x,ft=It+Wt*Rt-tt.y;const at=Z*Z+ft*ft;if(at<=2)return new rt(Z,ft);it=Math.sqrt(at/2)}else{let q=!1;ht>Number.EPSILON?qt>Number.EPSILON&&(q=!0):ht<-Number.EPSILON?qt<-Number.EPSILON&&(q=!0):Math.sign(Wt)===Math.sign(C)&&(q=!0),q?(Z=-Wt,ft=ht,it=Math.sqrt(E)):(Z=ht,ft=Wt,it=Math.sqrt(E/2))}return new rt(Z/it,ft/it)}const nt=[];for(let tt=0,$=V.length,j=$-1,Z=tt+1;tt<$;tt++,j++,Z++)j===$&&(j=0),Z===$&&(Z=0),nt[tt]=H(V[tt],V[j],V[Z]);const ot=[];let pt,Pt=nt.concat();for(let tt=0,$=L;tt<$;tt++){const j=D[tt];pt=[];for(let Z=0,ft=j.length,it=ft-1,ht=Z+1;Z<ft;Z++,it++,ht++)it===ft&&(it=0),ht===ft&&(ht=0),pt[Z]=H(j[Z],j[it],j[ht]);ot.push(pt),Pt=Pt.concat(pt)}let kt;if(m===0)kt=$r.triangulateShape(V,D);else{const tt=[],$=[];for(let j=0;j<m;j++){const Z=j/m,ft=d*Math.cos(Z*Math.PI/2),it=g*Math.sin(Z*Math.PI/2)+x;for(let ht=0,Wt=V.length;ht<Wt;ht++){const qt=I(V[ht],nt[ht],it);Lt(qt.x,qt.y,-ft),Z===0&&tt.push(qt)}for(let ht=0,Wt=L;ht<Wt;ht++){const qt=D[ht];pt=ot[ht];const C=[];for(let E=0,k=qt.length;E<k;E++){const q=I(qt[E],pt[E],it);Lt(q.x,q.y,-ft),Z===0&&C.push(q)}Z===0&&$.push(C)}}kt=$r.triangulateShape(tt,$)}const te=kt.length,ie=g+x;for(let tt=0;tt<G;tt++){const $=h?I(y[tt],Pt[tt],ie):y[tt];_?(P.copy(b.normals[0]).multiplyScalar($.x),T.copy(b.binormals[0]).multiplyScalar($.y),R.copy(M[0]).add(P).add(T),Lt(R.x,R.y,R.z)):Lt($.x,$.y,0)}for(let tt=1;tt<=u;tt++)for(let $=0;$<G;$++){const j=h?I(y[$],Pt[$],ie):y[$];_?(P.copy(b.normals[tt]).multiplyScalar(j.x),T.copy(b.binormals[tt]).multiplyScalar(j.y),R.copy(M[tt]).add(P).add(T),Lt(R.x,R.y,R.z)):Lt(j.x,j.y,f/u*tt)}for(let tt=m-1;tt>=0;tt--){const $=tt/m,j=d*Math.cos($*Math.PI/2),Z=g*Math.sin($*Math.PI/2)+x;for(let ft=0,it=V.length;ft<it;ft++){const ht=I(V[ft],nt[ft],Z);Lt(ht.x,ht.y,f+j)}for(let ft=0,it=D.length;ft<it;ft++){const ht=D[ft];pt=ot[ft];for(let Wt=0,qt=ht.length;Wt<qt;Wt++){const C=I(ht[Wt],pt[Wt],Z);_?Lt(C.x,C.y+M[u-1].y,M[u-1].x+j):Lt(C.x,C.y,f+j)}}}K(),Q();function K(){const tt=r.length/3;if(h){let $=0,j=G*$;for(let Z=0;Z<te;Z++){const ft=kt[Z];bt(ft[2]+j,ft[1]+j,ft[0]+j)}$=u+m*2,j=G*$;for(let Z=0;Z<te;Z++){const ft=kt[Z];bt(ft[0]+j,ft[1]+j,ft[2]+j)}}else{for(let $=0;$<te;$++){const j=kt[$];bt(j[2],j[1],j[0])}for(let $=0;$<te;$++){const j=kt[$];bt(j[0]+G*u,j[1]+G*u,j[2]+G*u)}}i.addGroup(tt,r.length/3-tt,0)}function Q(){const tt=r.length/3;let $=0;St(V,$),$+=V.length;for(let j=0,Z=D.length;j<Z;j++){const ft=D[j];St(ft,$),$+=ft.length}i.addGroup(tt,r.length/3-tt,1)}function St(tt,$){let j=tt.length;for(;--j>=0;){const Z=j;let ft=j-1;ft<0&&(ft=tt.length-1);for(let it=0,ht=u+m*2;it<ht;it++){const Wt=G*it,qt=G*(it+1),C=$+Z+Wt,E=$+ft+Wt,k=$+ft+qt,q=$+Z+qt;ee(C,E,k,q)}}}function Lt(tt,$,j){c.push(tt),c.push($),c.push(j)}function bt(tt,$,j){me(tt),me($),me(j);const Z=r.length/3,ft=v.generateTopUV(i,r,Z-3,Z-2,Z-1);U(ft[0]),U(ft[1]),U(ft[2])}function ee(tt,$,j,Z){me(tt),me($),me(Z),me($),me(j),me(Z);const ft=r.length/3,it=v.generateSideWallUV(i,r,ft-6,ft-3,ft-2,ft-1);U(it[0]),U(it[1]),U(it[3]),U(it[1]),U(it[2]),U(it[3])}function me(tt){r.push(c[tt*3+0]),r.push(c[tt*3+1]),r.push(c[tt*3+2])}function U(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Pm(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new ka[r.type]().fromJSON(r)),new rl(i,t.options)}}const Cm={generateTopUV:function(n,t,e,i,r){const s=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[r*3],u=t[r*3+1];return[new rt(s,o),new rt(a,c),new rt(l,u)]},generateSideWallUV:function(n,t,e,i,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[r*3],d=t[r*3+1],g=t[r*3+2],x=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new rt(o,1-c),new rt(l,1-f),new rt(h,1-g),new rt(x,1-p)]:[new rt(a,1-c),new rt(u,1-f),new rt(d,1-g),new rt(m,1-p)]}};function Pm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ou extends de{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Qt(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],u=1/e,f=new A,h=new rt,d=new A,g=new A,x=new A;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){const M=i+v*u*r,_=Math.sin(M),b=Math.cos(M);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*_,f.y=t[T].y,f.z=t[T].x*b,o.push(f.x,f.y,f.z),h.x=v/e,h.y=T/(t.length-1),a.push(h.x,h.y);const P=c[3*T+0]*_,R=c[3*T+1],S=c[3*T+0]*b;l.push(P,R,S)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){const _=M+v*t.length,b=_,T=_+t.length,P=_+t.length+1,R=_+1;s.push(b,T,R),s.push(P,R,T)}this.setIndex(s),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ou(t.points,t.segments,t.phiStart,t.phiLength)}}class Le extends de{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,f=t/a,h=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){const v=p*h-o;for(let M=0;M<l;M++){const _=M*f-s;g.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const M=v+l*p,_=v+l*(p+1),b=v+1+l*(p+1),T=v+1+l*p;d.push(M,_,T),d.push(_,b,T)}this.setIndex(d),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bu extends de{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],u=[];let f=t;const h=(e-t)/r,d=new A,g=new rt;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){const p=s+m/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}f+=h}for(let x=0;x<r;x++){const m=x*(i+1);for(let p=0;p<i;p++){const v=p+m,M=v,_=v+i+1,b=v+i+2,T=v+1;a.push(M,_,T),a.push(_,b,T)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ri extends de{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new A,h=new A,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const v=[],M=p/i;let _=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const T=b/e;f.x=-t*Math.cos(r+T*s)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(r+T*s)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(T+_,1-M),v.push(l++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){const M=u[p][v+1],_=u[p][v],b=u[p+1][v],T=u[p+1][v+1];(p!==0||o>0)&&d.push(M,_,T),(p!==i-1||c<Math.PI)&&d.push(_,b,T)}this.setIndex(d),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class To extends de{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],u=new A,f=new A,h=new A;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){const x=g/r*s,m=d/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){const x=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,v=(r+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ms extends de{constructor(t=new wo(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,c=new A,l=new rt;let u=new A;const f=[],h=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function x(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),v(),p()}function m(M){u=t.getPointAt(M/e,u);const _=o.normals[M],b=o.binormals[M];for(let T=0;T<=r;T++){const P=T/r*Math.PI*2,R=Math.sin(P),S=-Math.cos(P);c.x=S*_.x+R*b.x,c.y=S*_.y+R*b.y,c.z=S*_.z+R*b.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let _=1;_<=r;_++){const b=(r+1)*(M-1)+(_-1),T=(r+1)*M+(_-1),P=(r+1)*M+_,R=(r+1)*(M-1)+_;g.push(b,T,R),g.push(T,P,R)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=r;_++)l.x=M/e,l.y=_/r,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ms(new ka[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class be extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lm extends be{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Im extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dm extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Yl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Um{constructor(t,e,i){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Nm=new Um;class zu{constructor(t){this.manager=t!==void 0?t:Nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}zu.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yr=new WeakMap;class Fm extends zu{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Yl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=Yr.get(o);f===void 0&&(f=[],Yr.set(o,f)),f.push({onLoad:e,onError:r})}return o}const a=lo("img");function c(){u(),e&&e(this);const f=Yr.get(this)||[];for(let h=0;h<f.length;h++){const d=f[h];d.onLoad&&d.onLoad(this)}Yr.delete(this),s.manager.itemEnd(t)}function l(f){u(),r&&r(f),Yl.remove(`image:${t}`);const h=Yr.get(this)||[];for(let d=0;d<h.length;d++){const g=h[d];g.onError&&g.onError(f)}Yr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yl.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class Ao extends zu{constructor(t){super(t)}load(t,e,i,r){const s=new tn,o=new Fm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}}class sl extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wd extends sl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const jl=new ne,Xf=new A,qf=new A;class ku{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tu,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xf),qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qf),e.updateMatrixWorld(),jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Om extends ku{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=ps*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Bm extends sl{constructor(t,e,i=0,r=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Om}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Yf=new ne,Ns=new A,Zl=new A;class zm extends ku{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ns.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ns),Zl.copy(i.position),Zl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Zl),i.updateMatrixWorld(),r.makeTranslation(-Ns.x,-Ns.y,-Ns.z),Yf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yf,i.coordinateSystem,i.reversedDepth)}}class Ro extends sl{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new zm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Td extends hd{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class km extends ku{constructor(){super(new Td(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hm extends sl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new km}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Vm extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function jf(n,t,e,i){const r=Gm(i);switch(e){case Qh:return n*t;case _u:return n*t/r.components*r.byteLength;case Mu:return n*t/r.components*r.byteLength;case ed:return n*t*2/r.components*r.byteLength;case yu:return n*t*2/r.components*r.byteLength;case td:return n*t*3/r.components*r.byteLength;case jn:return n*t*4/r.components*r.byteLength;case Su:return n*t*4/r.components*r.byteLength;case Sa:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ba:case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:case Ac:return Math.max(n,16)*Math.max(t,8)/4;case bc:case Tc:return Math.max(n,8)*Math.max(t,8)/2;case Rc:case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xc:case qc:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case jc:case Zc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kc:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gm(n){switch(n){case fi:case Zh:return{byteLength:1,components:1};case ro:case Kh:case vs:return{byteLength:2,components:1};case xu:case vu:return{byteLength:2,components:4};case Er:case gu:case oi:return{byteLength:4,components:1};case $h:case Jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mu);function Ad(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Wm(n){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){const g=f[h],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){const x=f[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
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
#endif`,Jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qm=`#ifdef USE_BATCHING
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
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rg=`#ifdef USE_IRIDESCENCE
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
#endif`,sg=`#ifdef USE_BUMPMAP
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gg=`vec3 transformedNormal = objectNormal;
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
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ig=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vg=`PhysicalMaterial material;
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
#endif`,Gg=`struct PhysicalMaterial {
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
}`,Wg=`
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,e1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`#ifdef USE_MORPHTARGETS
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
#endif`,a1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d1=`#ifdef USE_NORMALMAP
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
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C1=`float getShadowMask() {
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
}`,P1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,I1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,U1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const W1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`#include <common>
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
}`,$1=`#if DEPTH_PACKING == 3200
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
}`,J1=`#define DISTANCE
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
}`,Q1=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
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
}`,ix=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,sx=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,fx=`#define NORMAL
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
}`,hx=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,px=`#define STANDARD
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
}`,mx=`#define STANDARD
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
}`,gx=`#define TOON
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
}`,xx=`#define TOON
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
}`,vx=`uniform float size;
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
}`,_x=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,yx=`uniform vec3 color;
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
}`,Sx=`uniform float rotation;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:jm,alphatest_fragment:Zm,alphatest_pars_fragment:Km,aomap_fragment:$m,aomap_pars_fragment:Jm,batching_pars_vertex:Qm,batching_vertex:tg,begin_vertex:eg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:rg,bumpmap_pars_fragment:sg,clipping_planes_fragment:og,clipping_planes_pars_fragment:ag,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:ug,color_pars_fragment:fg,color_pars_vertex:hg,color_vertex:dg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:vg,emissivemap_fragment:_g,emissivemap_pars_fragment:Mg,colorspace_fragment:yg,colorspace_pars_fragment:Sg,envmap_fragment:Eg,envmap_common_pars_fragment:bg,envmap_pars_fragment:wg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Og,envmap_vertex:Ag,fog_vertex:Rg,fog_pars_vertex:Cg,fog_fragment:Pg,fog_pars_fragment:Lg,gradientmap_pars_fragment:Ig,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:Ng,lights_pars_begin:Fg,lights_toon_fragment:Bg,lights_toon_pars_fragment:zg,lights_phong_fragment:kg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Vg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:qg,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Zg,logdepthbuf_vertex:Kg,map_fragment:$g,map_pars_fragment:Jg,map_particle_fragment:Qg,map_particle_pars_fragment:t1,metalnessmap_fragment:e1,metalnessmap_pars_fragment:n1,morphinstance_vertex:i1,morphcolor_vertex:r1,morphnormal_vertex:s1,morphtarget_pars_vertex:o1,morphtarget_vertex:a1,normal_fragment_begin:l1,normal_fragment_maps:c1,normal_pars_fragment:u1,normal_pars_vertex:f1,normal_vertex:h1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:x1,opaque_fragment:v1,packing:_1,premultiplied_alpha_fragment:M1,project_vertex:y1,dithering_fragment:S1,dithering_pars_fragment:E1,roughnessmap_fragment:b1,roughnessmap_pars_fragment:w1,shadowmap_pars_fragment:T1,shadowmap_pars_vertex:A1,shadowmap_vertex:R1,shadowmask_pars_fragment:C1,skinbase_vertex:P1,skinning_pars_vertex:L1,skinning_vertex:I1,skinnormal_vertex:D1,specularmap_fragment:U1,specularmap_pars_fragment:N1,tonemapping_fragment:F1,tonemapping_pars_fragment:O1,transmission_fragment:B1,transmission_pars_fragment:z1,uv_pars_fragment:k1,uv_pars_vertex:H1,uv_vertex:V1,worldpos_vertex:G1,background_vert:W1,background_frag:X1,backgroundCube_vert:q1,backgroundCube_frag:Y1,cube_vert:j1,cube_frag:Z1,depth_vert:K1,depth_frag:$1,distanceRGBA_vert:J1,distanceRGBA_frag:Q1,equirect_vert:tx,equirect_frag:ex,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:rx,meshbasic_frag:sx,meshlambert_vert:ox,meshlambert_frag:ax,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:ux,meshnormal_frag:fx,meshphong_vert:hx,meshphong_frag:dx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:vx,points_frag:_x,shadow_vert:Mx,shadow_frag:yx,sprite_vert:Sx,sprite_frag:Ex},gt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ei={basic:{uniforms:un([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:un([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:un([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:un([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:un([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:un([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:un([gt.points,gt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:un([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:un([gt.common,gt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:un([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:un([gt.sprite,gt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:un([gt.common,gt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:un([gt.lights,gt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ei.physical={uniforms:un([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const la={r:0,b:0,g:0},ir=new kn,bx=new ne;function wx(n,t,e,i,r,s,o){const a=new Bt(0);let c=s===!0?0:1,l,u,f=null,h=0,d=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1;const b=g(M);b===null?p(a,c):b&&b.isColor&&(p(b,1),_=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,_){const b=g(_);b&&(b.isCubeTexture||b.mapping===Qa)?(u===void 0&&(u=new vt(new Hn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:ms(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ir.copy(_.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(bx.makeRotationFromEuler(ir)),u.material.toneMapped=fe.getTransfer(b.colorSpace)!==Se,(f!==b||h!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=b,h=b.version,d=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new vt(new Le(2,2),new an({name:"BackgroundMaterial",uniforms:ms(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=fe.getTransfer(b.colorSpace)!==Se,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||h!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,h=b.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(la,ud(n)),i.buffers.color.setClear(la.r,la.g,la.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m,dispose:v}}function Tx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(y,D,N,O,L){let V=!1;const I=f(O,N,D);s!==I&&(s=I,l(s.object)),V=d(y,O,N,L),V&&g(y,O,N,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(y,D,N,O),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function f(y,D,N){const O=N.wireframe===!0;let L=i[y.id];L===void 0&&(L={},i[y.id]=L);let V=L[D.id];V===void 0&&(V={},L[D.id]=V);let I=V[O];return I===void 0&&(I=h(c()),V[O]=I),I}function h(y){const D=[],N=[],O=[];for(let L=0;L<e;L++)D[L]=0,N[L]=0,O[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,D,N,O){const L=s.attributes,V=D.attributes;let I=0;const G=N.getAttributes();for(const H in G)if(G[H].location>=0){const ot=L[H];let pt=V[H];if(pt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor)),ot===void 0||ot.attribute!==pt||pt&&ot.data!==pt.data)return!0;I++}return s.attributesNum!==I||s.index!==O}function g(y,D,N,O){const L={},V=D.attributes;let I=0;const G=N.getAttributes();for(const H in G)if(G[H].location>=0){let ot=V[H];ot===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor));const pt={};pt.attribute=ot,ot&&ot.data&&(pt.data=ot.data),L[H]=pt,I++}s.attributes=L,s.attributesNum=I,s.index=O}function x(){const y=s.newAttributes;for(let D=0,N=y.length;D<N;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){const N=s.newAttributes,O=s.enabledAttributes,L=s.attributeDivisors;N[y]=1,O[y]===0&&(n.enableVertexAttribArray(y),O[y]=1),L[y]!==D&&(n.vertexAttribDivisor(y,D),L[y]=D)}function v(){const y=s.newAttributes,D=s.enabledAttributes;for(let N=0,O=D.length;N<O;N++)D[N]!==y[N]&&(n.disableVertexAttribArray(N),D[N]=0)}function M(y,D,N,O,L,V,I){I===!0?n.vertexAttribIPointer(y,D,N,L,V):n.vertexAttribPointer(y,D,N,O,L,V)}function _(y,D,N,O){x();const L=O.attributes,V=N.getAttributes(),I=D.defaultAttributeValues;for(const G in V){const H=V[G];if(H.location>=0){let nt=L[G];if(nt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){const ot=nt.normalized,pt=nt.itemSize,Pt=t.get(nt);if(Pt===void 0)continue;const kt=Pt.buffer,te=Pt.type,ie=Pt.bytesPerElement,K=te===n.INT||te===n.UNSIGNED_INT||nt.gpuType===gu;if(nt.isInterleavedBufferAttribute){const Q=nt.data,St=Q.stride,Lt=nt.offset;if(Q.isInstancedInterleavedBuffer){for(let bt=0;bt<H.locationSize;bt++)p(H.location+bt,Q.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let bt=0;bt<H.locationSize;bt++)m(H.location+bt);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let bt=0;bt<H.locationSize;bt++)M(H.location+bt,pt/H.locationSize,te,ot,St*ie,(Lt+pt/H.locationSize*bt)*ie,K)}else{if(nt.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)p(H.location+Q,nt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Q=0;Q<H.locationSize;Q++)m(H.location+Q);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let Q=0;Q<H.locationSize;Q++)M(H.location+Q,pt/H.locationSize,te,ot,pt*ie,pt/H.locationSize*Q*ie,K)}}else if(I!==void 0){const ot=I[G];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(H.location,ot);break;case 3:n.vertexAttrib3fv(H.location,ot);break;case 4:n.vertexAttrib4fv(H.location,ot);break;default:n.vertexAttrib1fv(H.location,ot)}}}}v()}function b(){R();for(const y in i){const D=i[y];for(const N in D){const O=D[N];for(const L in O)u(O[L].object),delete O[L];delete D[N]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;const D=i[y.id];for(const N in D){const O=D[N];for(const L in O)u(O[L].object),delete O[L];delete D[N]}delete i[y.id]}function P(y){for(const D in i){const N=i[D];if(N[y.id]===void 0)continue;const O=N[y.id];for(const L in O)u(O[L].object),delete O[L];delete N[y.id]}}function R(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Ax(n,t,e){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),e.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];e.update(d,i,1)}function c(l,u,f,h){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*h[x];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rx(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(P){return!(P!==jn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const R=P===vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==fi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==oi&&!R)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:b,maxSamples:T}}function Cx(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Fi,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const v=s?0:i,M=v*4;let _=p.clippingState||null;c.value=_,_=u(g,h,M,d);for(let b=0;b!==M;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,g){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=d;M!==x;++M,_+=4)o.copy(f[M]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Px(n){let t=new WeakMap;function e(o,a){return a===yc?o.mapping=fs:a===Sc&&(o.mapping=hs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===yc||a===Sc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new W0(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Jr=4,Zf=[.125,.215,.35,.446,.526,.582],fr=20,Kl=new Td,Kf=new Bt;let $l=null,Jl=0,Ql=0,tc=!1;const cr=(1+Math.sqrt(5))/2,jr=1/cr,$f=[new A(-cr,jr,0),new A(cr,jr,0),new A(-jr,0,cr),new A(jr,0,cr),new A(0,cr,-jr),new A(0,cr,jr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Lx=new A;class nu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:o=256,position:a=Lx}=s;$l=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($l,Jl,Ql),this._renderer.xr.enabled=tc,t.scissorTest=!1,ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$l=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:vs,format:jn,colorSpace:ds,depthBuffer:!1},r=Jf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jf(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ix(s)),this._blurMaterial=Dx(s,t,e)}return r}_compileMaterial(t){const e=new vt(this._lodPlanes[0],t);this._renderer.compile(e,Kl)}_sceneToCubeUV(t,e,i,r,s){const c=new fn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Kf),f.toneMapping=Xi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const x=new oe({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new vt(new Hn,x);let p=!1;const v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(Kf),p=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[M],s.y,s.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[M]));const b=this._cubeSize;ca(r,_*b,M>2?b:0,b,b),f.setRenderTarget(r),p&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=h,t.background=v}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===fs||t.mapping===hs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qf());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new vt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;ca(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Kl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=$f[(r-s-1)%$f.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new vt(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*fr-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):fr;m>fr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fr}`);const p=[];let v=0;for(let P=0;P<fr;++P){const R=P/x,S=Math.exp(-R*R/2);p.push(S),P===0?v+=S:P<m&&(v+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/v;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-i;const _=this._sizeLods[r],b=3*_*(r>M-Jr?r-M+Jr:0),T=4*(this._cubeSize-_);ca(e,b,T,3*_,2*_),c.setRenderTarget(e),c.render(f,Kl)}}function Ix(n){const t=[],e=[],i=[];let r=n;const s=n-Jr+1+Zf.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>n-Jr?c=Zf[o-n+Jr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),M=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){const P=T%3*2/3-1,R=T>2?0:-1,S=[P,R,0,P+2/3,R,0,P+2/3,R+1,0,P,R,0,P+2/3,R+1,0,P,R+1,0];v.set(S,x*g*T),M.set(h,m*g*T);const y=[T,T,T,T,T,T];_.set(y,p*g*T)}const b=new de;b.setAttribute("position",new on(v,x)),b.setAttribute("uv",new on(M,m)),b.setAttribute("faceIndex",new on(_,p)),t.push(b),r>Jr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Jf(n,t,e){const i=new hi(n,t,e);return i.texture.mapping=Qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ca(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Dx(n,t,e){const i=new Float32Array(fr),r=new A(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Qf(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function th(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Hu(){return`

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
	`}function Ux(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===yc||c===Sc,u=c===fs||c===hs;if(l||u){let f=t.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new nu(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(e===null&&(e=new nu(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Nx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&co("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Fx(n,t,e,i){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];const d=s.get(h);d&&(t.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,e.memory.geometries++),h}function c(f){const h=f.attributes;for(const d in h)t.update(h[d],n.ARRAY_BUFFER)}function l(f){const h=[],d=f.index,g=f.attributes.position;let x=0;if(d!==null){const v=d.array;x=d.version;for(let M=0,_=v.length;M<_;M+=3){const b=v[M+0],T=v[M+1],P=v[M+2];h.push(b,T,T,P,P,b)}}else if(g!==void 0){const v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const b=M+0,T=M+1,P=M+2;h.push(b,T,T,P,P,b)}}else return;const m=new(rd(h)?cd:ld)(h,1);m.version=x;const p=s.get(f);p&&t.remove(p),s.set(f,m)}function u(f){const h=s.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Ox(n,t,e){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,s,h*o),e.update(d,i,1)}function l(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,h*o,g),e.update(d,i,g))}function u(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function f(h,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,h,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Bx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function zx(n,t,e){const i=new WeakMap,r=new xe;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let S=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const T=new Float32Array(_*b*4*f),P=new sd(T,_,b,f);P.type=oi,P.needsUpdate=!0;const R=M*4;for(let y=0;y<f;y++){const D=m[y],N=p[y],O=v[y],L=_*b*4*y;for(let V=0;V<D.count;V++){const I=V*R;d===!0&&(r.fromBufferAttribute(D,V),T[L+I+0]=r.x,T[L+I+1]=r.y,T[L+I+2]=r.z,T[L+I+3]=0),g===!0&&(r.fromBufferAttribute(N,V),T[L+I+4]=r.x,T[L+I+5]=r.y,T[L+I+6]=r.z,T[L+I+7]=0),x===!0&&(r.fromBufferAttribute(O,V),T[L+I+8]=r.x,T[L+I+9]=r.y,T[L+I+10]=r.z,T[L+I+11]=O.itemSize===4?r.w:1)}}h={count:f,texture:P,size:new rt(_,b)},i.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function kx(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return f}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const Rd=new tn,eh=new Ru(1,1),Cd=new sd,Pd=new R0,Ld=new dd,nh=[],ih=[],rh=new Float32Array(16),sh=new Float32Array(9),oh=new Float32Array(4);function ys(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=nh[r];if(s===void 0&&(s=new Float32Array(r),nh[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ol(n,t){let e=ih[t];e===void 0&&(e=new Int32Array(t),ih[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Hx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Vx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function Gx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function Wx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function Xx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;oh.set(i),n.uniformMatrix2fv(this.addr,!1,oh),Ye(e,i)}}function qx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;sh.set(i),n.uniformMatrix3fv(this.addr,!1,sh),Ye(e,i)}}function Yx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;rh.set(i),n.uniformMatrix4fv(this.addr,!1,rh),Ye(e,i)}}function jx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function Kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function $x(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function Jx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Qx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function tv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function ev(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function nv(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(eh.compareFunction=id,s=eh):s=Rd,e.setTexture2D(t||s,r)}function iv(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Pd,r)}function rv(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Ld,r)}function sv(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Cd,r)}function ov(n){switch(n){case 5126:return Hx;case 35664:return Vx;case 35665:return Gx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return jx;case 35667:case 35671:return Zx;case 35668:case 35672:return Kx;case 35669:case 35673:return $x;case 5125:return Jx;case 36294:return Qx;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return sv}}function av(n,t){n.uniform1fv(this.addr,t)}function lv(n,t){const e=ys(t,this.size,2);n.uniform2fv(this.addr,e)}function cv(n,t){const e=ys(t,this.size,3);n.uniform3fv(this.addr,e)}function uv(n,t){const e=ys(t,this.size,4);n.uniform4fv(this.addr,e)}function fv(n,t){const e=ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function hv(n,t){const e=ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function dv(n,t){const e=ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function pv(n,t){n.uniform1iv(this.addr,t)}function mv(n,t){n.uniform2iv(this.addr,t)}function gv(n,t){n.uniform3iv(this.addr,t)}function xv(n,t){n.uniform4iv(this.addr,t)}function vv(n,t){n.uniform1uiv(this.addr,t)}function _v(n,t){n.uniform2uiv(this.addr,t)}function Mv(n,t){n.uniform3uiv(this.addr,t)}function yv(n,t){n.uniform4uiv(this.addr,t)}function Sv(n,t,e){const i=this.cache,r=t.length,s=ol(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Rd,s[o])}function Ev(n,t,e){const i=this.cache,r=t.length,s=ol(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Pd,s[o])}function bv(n,t,e){const i=this.cache,r=t.length,s=ol(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Ld,s[o])}function wv(n,t,e){const i=this.cache,r=t.length,s=ol(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Cd,s[o])}function Tv(n){switch(n){case 5126:return av;case 35664:return lv;case 35665:return cv;case 35666:return uv;case 35674:return fv;case 35675:return hv;case 35676:return dv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return xv;case 5125:return vv;case 36294:return _v;case 36295:return Mv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return wv}}class Av{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ov(e.type)}}class Rv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tv(e.type)}}class Cv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const ec=/(\w+)(\])?(\[|\.)?/g;function ah(n,t){n.seq.push(t),n.map[t.id]=t}function Pv(n,t,e){const i=n.name,r=i.length;for(ec.lastIndex=0;;){const s=ec.exec(i),o=ec.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){ah(e,l===void 0?new Av(a,n,t):new Rv(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Cv(a),ah(e,f)),e=f}}}class Ta{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Pv(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function lh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Lv=37297;let Iv=0;function Dv(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const ch=new $t;function Uv(n){fe._getMatrix(ch,fe.workingColorSpace,n);const t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case Na:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function uh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Dv(n.getShaderSource(t),a)}else return s}function Nv(n,t){const e=Uv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fv(n,t){let e;switch(t){case Hp:e="Linear";break;case Vp:e="Reinhard";break;case Gp:e="Cineon";break;case Wp:e="ACESFilmic";break;case qp:e="AgX";break;case Yp:e="Neutral";break;case Xp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ua=new A;function Ov(){fe.getLuminanceCoefficients(ua);const n=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function zv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function kv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ws(n){return n!==""}function fh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(n){return n.replace(Hv,Gv)}const Vv=new Map;function Gv(n,t){let e=Jt[t];if(e===void 0){const i=Vv.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return iu(e)}const Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(n){return n.replace(Wv,Xv)}function Xv(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ph(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function qv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function Yv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fs:case hs:t="ENVMAP_TYPE_CUBE";break;case Qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===hs&&(t="ENVMAP_MODE_REFRACTION"),t}function Zv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yh:t="ENVMAP_BLENDING_MULTIPLY";break;case zp:t="ENVMAP_BLENDING_MIX";break;case kp:t="ENVMAP_BLENDING_ADD";break}return t}function Kv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function $v(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=qv(e),l=Yv(e),u=jv(e),f=Zv(e),h=Kv(e),d=Bv(e),g=zv(s),x=r.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),p.length>0&&(p+=`
`)):(m=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Xi?Fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Nv("linearToOutputTexel",e.outputColorSpace),Ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),o=iu(o),o=fh(o,e),o=hh(o,e),a=iu(a),a=fh(a,e),a=hh(a,e),o=dh(o),a=dh(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=v+m+o,_=v+p+a,b=lh(r,r.VERTEX_SHADER,M),T=lh(r,r.FRAGMENT_SHADER,_);r.attachShader(x,b),r.attachShader(x,T),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function P(D){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(x)||"",O=r.getShaderInfoLog(b)||"",L=r.getShaderInfoLog(T)||"",V=N.trim(),I=O.trim(),G=L.trim();let H=!0,nt=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,b,T);else{const ot=uh(r,b,"vertex"),pt=uh(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+ot+`
`+pt)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(I===""||G==="")&&(nt=!1);nt&&(D.diagnostics={runnable:H,programLog:V,vertexShader:{log:I,prefix:m},fragmentShader:{log:G,prefix:p}})}r.deleteShader(b),r.deleteShader(T),R=new Ta(r,x),S=kv(r,x)}let R;this.getUniforms=function(){return R===void 0&&P(this),R};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,Lv)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Iv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}let Jv=0;class Qv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new t_(t),e.set(t,i)),i}}class t_{constructor(t){this.id=Jv++,this.code=t,this.usedTimes=0}}function e_(n,t,e,i,r,s,o){const a=new od,c=new Qv,l=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,D,N,O){const L=N.fog,V=O.geometry,I=S.isMeshStandardMaterial?N.environment:null,G=(S.isMeshStandardMaterial?e:t).get(S.envMap||I),H=G&&G.mapping===Qa?G.image.height:null,nt=g[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pt=ot!==void 0?ot.length:0;let Pt=0;V.morphAttributes.position!==void 0&&(Pt=1),V.morphAttributes.normal!==void 0&&(Pt=2),V.morphAttributes.color!==void 0&&(Pt=3);let kt,te,ie,K;if(nt){const ge=ei[nt];kt=ge.vertexShader,te=ge.fragmentShader}else kt=S.vertexShader,te=S.fragmentShader,c.update(S),ie=c.getVertexShaderID(S),K=c.getFragmentShaderID(S);const Q=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Lt=O.isInstancedMesh===!0,bt=O.isBatchedMesh===!0,ee=!!S.map,me=!!S.matcap,U=!!G,tt=!!S.aoMap,$=!!S.lightMap,j=!!S.bumpMap,Z=!!S.normalMap,ft=!!S.displacementMap,it=!!S.emissiveMap,ht=!!S.metalnessMap,Wt=!!S.roughnessMap,qt=S.anisotropy>0,C=S.clearcoat>0,E=S.dispersion>0,k=S.iridescence>0,q=S.sheen>0,et=S.transmission>0,Y=qt&&!!S.anisotropyMap,It=C&&!!S.clearcoatMap,dt=C&&!!S.clearcoatNormalMap,At=C&&!!S.clearcoatRoughnessMap,Rt=k&&!!S.iridescenceMap,at=k&&!!S.iridescenceThicknessMap,Mt=q&&!!S.sheenColorMap,Vt=q&&!!S.sheenRoughnessMap,Dt=!!S.specularMap,xt=!!S.specularColorMap,Kt=!!S.specularIntensityMap,F=et&&!!S.transmissionMap,ut=et&&!!S.thicknessMap,mt=!!S.gradientMap,wt=!!S.alphaMap,lt=S.alphaTest>0,J=!!S.alphaHash,Ct=!!S.extensions;let jt=Xi;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(jt=n.toneMapping);const Ae={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:kt,fragmentShader:te,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:bt,batchingColor:bt&&O._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&O.instanceColor!==null,instancingMorph:Lt&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ds,alphaToCoverage:!!S.alphaToCoverage,map:ee,matcap:me,envMap:U,envMapMode:U&&G.mapping,envMapCubeUVHeight:H,aoMap:tt,lightMap:$,bumpMap:j,normalMap:Z,displacementMap:h&&ft,emissiveMap:it,normalMapObjectSpace:Z&&S.normalMapType===$p,normalMapTangentSpace:Z&&S.normalMapType===nd,metalnessMap:ht,roughnessMap:Wt,anisotropy:qt,anisotropyMap:Y,clearcoat:C,clearcoatMap:It,clearcoatNormalMap:dt,clearcoatRoughnessMap:At,dispersion:E,iridescence:k,iridescenceMap:Rt,iridescenceThicknessMap:at,sheen:q,sheenColorMap:Mt,sheenRoughnessMap:Vt,specularMap:Dt,specularColorMap:xt,specularIntensityMap:Kt,transmission:et,transmissionMap:F,thicknessMap:ut,gradientMap:mt,opaque:S.transparent===!1&&S.blending===ns&&S.alphaToCoverage===!1,alphaMap:wt,alphaTest:lt,alphaHash:J,combine:S.combine,mapUv:ee&&x(S.map.channel),aoMapUv:tt&&x(S.aoMap.channel),lightMapUv:$&&x(S.lightMap.channel),bumpMapUv:j&&x(S.bumpMap.channel),normalMapUv:Z&&x(S.normalMap.channel),displacementMapUv:ft&&x(S.displacementMap.channel),emissiveMapUv:it&&x(S.emissiveMap.channel),metalnessMapUv:ht&&x(S.metalnessMap.channel),roughnessMapUv:Wt&&x(S.roughnessMap.channel),anisotropyMapUv:Y&&x(S.anisotropyMap.channel),clearcoatMapUv:It&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:dt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(S.sheenRoughnessMap.channel),specularMapUv:Dt&&x(S.specularMap.channel),specularColorMapUv:xt&&x(S.specularColorMap.channel),specularIntensityMapUv:Kt&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:ut&&x(S.thicknessMap.channel),alphaMapUv:wt&&x(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Z||qt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(ee||wt),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:St,skinning:O.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Pt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:jt,decodeVideoTexture:ee&&S.map.isVideoTexture===!0&&fe.getTransfer(S.map.colorSpace)===Se,decodeVideoTextureEmissive:it&&S.emissiveMap.isVideoTexture===!0&&fe.getTransfer(S.emissiveMap.colorSpace)===Se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Fe,flipSided:S.side===sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ct&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&S.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)y.push(D),y.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(v(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function v(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const y=g[S.type];let D;if(y){const N=ei[y];D=fd.clone(N.uniforms)}else D=S.uniforms;return D}function b(S,y){let D;for(let N=0,O=u.length;N<O;N++){const L=u[N];if(L.cacheKey===y){D=L,++D.usedTimes;break}}return D===void 0&&(D=new $v(n,y,S,s),u.push(D)),D}function T(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function P(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:T,releaseShaderCache:P,programs:u,dispose:R}}function n_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function i_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function mh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gh(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(f,h,d,g,x,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,h,d,g,x,m){const p=o(f,h,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function c(f,h,d,g,x,m){const p=o(f,h,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function l(f,h){e.length>1&&e.sort(f||i_),i.length>1&&i.sort(h||mh),r.length>1&&r.sort(h||mh)}function u(){for(let f=t,h=n.length;f<h;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function r_(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new gh,n.set(i,[o])):r>=s.length?(o=new gh,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function s_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Bt};break;case"SpotLight":e={position:new A,direction:new A,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new A,halfWidth:new A,halfHeight:new A};break}return n[t.id]=e,e}}}function o_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let a_=0;function l_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function c_(n){const t=new s_,e=o_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new A);const r=new A,s=new ne,o=new ne;function a(l){let u=0,f=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,M=0,_=0,b=0,T=0,P=0;l.sort(l_);for(let S=0,y=l.length;S<y;S++){const D=l[S],N=D.color,O=D.intensity,L=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=N.r*O,f+=N.g*O,h+=N.b*O;else if(D.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(D.sh.coefficients[I],O);P++}else if(D.isDirectionalLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const G=D.shadow,H=e.get(D);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=D.shadow.matrix,v++}i.directional[d]=I,d++}else if(D.isSpotLight){const I=t.get(D);I.position.setFromMatrixPosition(D.matrixWorld),I.color.copy(N).multiplyScalar(O),I.distance=L,I.coneCos=Math.cos(D.angle),I.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),I.decay=D.decay,i.spot[x]=I;const G=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,G.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[x]=G.matrix,D.castShadow){const H=e.get(D);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=V,_++}x++}else if(D.isRectAreaLight){const I=t.get(D);I.color.copy(N).multiplyScalar(O),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=I,m++}else if(D.isPointLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),I.distance=D.distance,I.decay=D.decay,D.castShadow){const G=D.shadow,H=e.get(D);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=D.shadow.matrix,M++}i.point[g]=I,g++}else if(D.isHemisphereLight){const I=t.get(D);I.skyColor.copy(D.color).multiplyScalar(O),I.groundColor.copy(D.groundColor).multiplyScalar(O),i.hemi[p]=I,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==b||R.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=b,R.numLightProbes=P,i.version=a_++)}function c(l,u){let f=0,h=0,d=0,g=0,x=0;const m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const M=l[p];if(M.isDirectionalLight){const _=i.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(M.isSpotLight){const _=i.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const _=i.point[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function xh(n){const t=new c_(n),e=[],i=[];function r(u){l.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function u_(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new xh(n),t.set(r,[a])):s>=o.length?(a=new xh(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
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
}`;function d_(n,t,e){let i=new Tu;const r=new rt,s=new rt,o=new xe,a=new Im({depthPacking:Kp}),c=new Dm,l={},u=e.maxTextureSize,f={[Yi]:sn,[sn]:Yi,[Fe]:Fe},h=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:f_,fragmentShader:h_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new de;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new vt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qh;let p=this.type;this.render=function(T,P,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Wi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=p!==Si&&this.type===Si,L=p===Si&&this.type!==Si;for(let V=0,I=T.length;V<I;V++){const G=T[V],H=G.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const nt=H.getFrameExtents();if(r.multiply(nt),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/nt.x),r.x=s.x*nt.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/nt.y),r.y=s.y*nt.y,H.mapSize.y=s.y)),H.map===null||O===!0||L===!0){const pt=this.type!==Si?{minFilter:An,magFilter:An}:{};H.map!==null&&H.map.dispose(),H.map=new hi(r.x,r.y,pt),H.map.texture.name=G.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const ot=H.getViewportCount();for(let pt=0;pt<ot;pt++){const Pt=H.getViewport(pt);o.set(s.x*Pt.x,s.y*Pt.y,s.x*Pt.z,s.y*Pt.w),N.viewport(o),H.updateMatrices(G,pt),i=H.getFrustum(),_(P,R,H.camera,G,this.type)}H.isPointLightShadow!==!0&&this.type===Si&&v(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,D)};function v(T,P){const R=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new hi(r.x,r.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(P,null,R,h,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(P,null,R,d,x,null)}function M(T,P,R,S){let y=null;const D=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)y=D;else if(y=R.isPointLight===!0?c:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const N=y.uuid,O=P.uuid;let L=l[N];L===void 0&&(L={},l[N]=L);let V=L[O];V===void 0&&(V=y.clone(),L[O]=V,P.addEventListener("dispose",b)),y=V}if(y.visible=P.visible,y.wireframe=P.wireframe,S===Si?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:f[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=n.properties.get(y);N.light=R}return y}function _(T,P,R,S,y){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Si)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const O=t.update(T),L=T.material;if(Array.isArray(L)){const V=O.groups;for(let I=0,G=V.length;I<G;I++){const H=V[I],nt=L[H.materialIndex];if(nt&&nt.visible){const ot=M(T,nt,S,y);T.onBeforeShadow(n,T,P,R,O,ot,H),n.renderBufferDirect(R,null,O,ot,T,H),T.onAfterShadow(n,T,P,R,O,ot,H)}}}else if(L.visible){const V=M(T,L,S,y);T.onBeforeShadow(n,T,P,R,O,V,null),n.renderBufferDirect(R,null,O,V,T,null),T.onAfterShadow(n,T,P,R,O,V,null)}}const N=T.children;for(let O=0,L=N.length;O<L;O++)_(N[O],P,R,S,y)}function b(T){T.target.removeEventListener("dispose",b);for(const R in l){const S=l[R],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const p_={[pc]:mc,[gc]:_c,[xc]:Mc,[us]:vc,[mc]:pc,[_c]:gc,[Mc]:xc,[vc]:us};function m_(n,t){function e(){let F=!1;const ut=new xe;let mt=null;const wt=new xe(0,0,0,0);return{setMask:function(lt){mt!==lt&&!F&&(n.colorMask(lt,lt,lt,lt),mt=lt)},setLocked:function(lt){F=lt},setClear:function(lt,J,Ct,jt,Ae){Ae===!0&&(lt*=jt,J*=jt,Ct*=jt),ut.set(lt,J,Ct,jt),wt.equals(ut)===!1&&(n.clearColor(lt,J,Ct,jt),wt.copy(ut))},reset:function(){F=!1,mt=null,wt.set(-1,0,0,0)}}}function i(){let F=!1,ut=!1,mt=null,wt=null,lt=null;return{setReversed:function(J){if(ut!==J){const Ct=t.get("EXT_clip_control");J?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ut=J;const jt=lt;lt=null,this.setClear(jt)}},getReversed:function(){return ut},setTest:function(J){J?Q(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(J){mt!==J&&!F&&(n.depthMask(J),mt=J)},setFunc:function(J){if(ut&&(J=p_[J]),wt!==J){switch(J){case pc:n.depthFunc(n.NEVER);break;case mc:n.depthFunc(n.ALWAYS);break;case gc:n.depthFunc(n.LESS);break;case us:n.depthFunc(n.LEQUAL);break;case xc:n.depthFunc(n.EQUAL);break;case vc:n.depthFunc(n.GEQUAL);break;case _c:n.depthFunc(n.GREATER);break;case Mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=J}},setLocked:function(J){F=J},setClear:function(J){lt!==J&&(ut&&(J=1-J),n.clearDepth(J),lt=J)},reset:function(){F=!1,mt=null,wt=null,lt=null,ut=!1}}}function r(){let F=!1,ut=null,mt=null,wt=null,lt=null,J=null,Ct=null,jt=null,Ae=null;return{setTest:function(ge){F||(ge?Q(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(ge){ut!==ge&&!F&&(n.stencilMask(ge),ut=ge)},setFunc:function(ge,mi,$n){(mt!==ge||wt!==mi||lt!==$n)&&(n.stencilFunc(ge,mi,$n),mt=ge,wt=mi,lt=$n)},setOp:function(ge,mi,$n){(J!==ge||Ct!==mi||jt!==$n)&&(n.stencilOp(ge,mi,$n),J=ge,Ct=mi,jt=$n)},setLocked:function(ge){F=ge},setClear:function(ge){Ae!==ge&&(n.clearStencil(ge),Ae=ge)},reset:function(){F=!1,ut=null,mt=null,wt=null,lt=null,J=null,Ct=null,jt=null,Ae=null}}}const s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,b=null,T=null,P=new Bt(0,0,0),R=0,S=!1,y=null,D=null,N=null,O=null,L=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,G=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),I=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),I=G>=2);let nt=null,ot={};const pt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),kt=new xe().fromArray(pt),te=new xe().fromArray(Pt);function ie(F,ut,mt,wt){const lt=new Uint8Array(4),J=n.createTexture();n.bindTexture(F,J),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<mt;Ct++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(ut+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return J}const K={};K[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(us),j(!1),Z(of),Q(n.CULL_FACE),tt(Wi);function Q(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function St(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Lt(F,ut){return f[F]!==ut?(n.bindFramebuffer(F,ut),f[F]=ut,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ut),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function bt(F,ut){let mt=d,wt=!1;if(F){mt=h.get(ut),mt===void 0&&(mt=[],h.set(ut,mt));const lt=F.textures;if(mt.length!==lt.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let J=0,Ct=lt.length;J<Ct;J++)mt[J]=n.COLOR_ATTACHMENT0+J;mt.length=lt.length,wt=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,wt=!0);wt&&n.drawBuffers(mt)}function ee(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const me={[ur]:n.FUNC_ADD,[Sp]:n.FUNC_SUBTRACT,[Ep]:n.FUNC_REVERSE_SUBTRACT};me[bp]=n.MIN,me[wp]=n.MAX;const U={[Tp]:n.ZERO,[Ap]:n.ONE,[Rp]:n.SRC_COLOR,[hc]:n.SRC_ALPHA,[Up]:n.SRC_ALPHA_SATURATE,[Ip]:n.DST_COLOR,[Pp]:n.DST_ALPHA,[Cp]:n.ONE_MINUS_SRC_COLOR,[dc]:n.ONE_MINUS_SRC_ALPHA,[Dp]:n.ONE_MINUS_DST_COLOR,[Lp]:n.ONE_MINUS_DST_ALPHA,[Np]:n.CONSTANT_COLOR,[Fp]:n.ONE_MINUS_CONSTANT_COLOR,[Op]:n.CONSTANT_ALPHA,[Bp]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(F,ut,mt,wt,lt,J,Ct,jt,Ae,ge){if(F===Wi){x===!0&&(St(n.BLEND),x=!1);return}if(x===!1&&(Q(n.BLEND),x=!0),F!==yp){if(F!==m||ge!==S){if((p!==ur||_!==ur)&&(n.blendEquation(n.FUNC_ADD),p=ur,_=ur),ge)switch(F){case ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hn:n.blendFunc(n.ONE,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case af:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,M=null,b=null,T=null,P.set(0,0,0),R=0,m=F,S=ge}return}lt=lt||ut,J=J||mt,Ct=Ct||wt,(ut!==p||lt!==_)&&(n.blendEquationSeparate(me[ut],me[lt]),p=ut,_=lt),(mt!==v||wt!==M||J!==b||Ct!==T)&&(n.blendFuncSeparate(U[mt],U[wt],U[J],U[Ct]),v=mt,M=wt,b=J,T=Ct),(jt.equals(P)===!1||Ae!==R)&&(n.blendColor(jt.r,jt.g,jt.b,Ae),P.copy(jt),R=Ae),m=F,S=!1}function $(F,ut){F.side===Fe?St(n.CULL_FACE):Q(n.CULL_FACE);let mt=F.side===sn;ut&&(mt=!mt),j(mt),F.blending===ns&&F.transparent===!1?tt(Wi):tt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const wt=F.stencilWrite;a.setTest(wt),wt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),it(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(F){y!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),y=F)}function Z(F){F!==vp?(Q(n.CULL_FACE),F!==D&&(F===of?n.cullFace(n.BACK):F===_p?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),D=F}function ft(F){F!==N&&(I&&n.lineWidth(F),N=F)}function it(F,ut,mt){F?(Q(n.POLYGON_OFFSET_FILL),(O!==ut||L!==mt)&&(n.polygonOffset(ut,mt),O=ut,L=mt)):St(n.POLYGON_OFFSET_FILL)}function ht(F){F?Q(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function Wt(F){F===void 0&&(F=n.TEXTURE0+V-1),nt!==F&&(n.activeTexture(F),nt=F)}function qt(F,ut,mt){mt===void 0&&(nt===null?mt=n.TEXTURE0+V-1:mt=nt);let wt=ot[mt];wt===void 0&&(wt={type:void 0,texture:void 0},ot[mt]=wt),(wt.type!==F||wt.texture!==ut)&&(nt!==mt&&(n.activeTexture(mt),nt=mt),n.bindTexture(F,ut||K[F]),wt.type=F,wt.texture=ut)}function C(){const F=ot[nt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(F){kt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),kt.copy(F))}function Vt(F){te.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),te.copy(F))}function Dt(F,ut){let mt=l.get(ut);mt===void 0&&(mt=new WeakMap,l.set(ut,mt));let wt=mt.get(F);wt===void 0&&(wt=n.getUniformBlockIndex(ut,F.name),mt.set(F,wt))}function xt(F,ut){const wt=l.get(ut).get(F);c.get(ut)!==wt&&(n.uniformBlockBinding(ut,wt,F.__bindingPointIndex),c.set(ut,wt))}function Kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},nt=null,ot={},f={},h=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,b=null,T=null,P=new Bt(0,0,0),R=0,S=!1,y=null,D=null,N=null,O=null,L=null,kt.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:St,bindFramebuffer:Lt,drawBuffers:bt,useProgram:ee,setBlending:tt,setMaterial:$,setFlipSided:j,setCullFace:Z,setLineWidth:ft,setPolygonOffset:it,setScissorTest:ht,activeTexture:Wt,bindTexture:qt,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:k,texImage2D:Rt,texImage3D:at,updateUBOMapping:Dt,uniformBlockBinding:xt,texStorage2D:dt,texStorage3D:At,texSubImage2D:q,texSubImage3D:et,compressedTexSubImage2D:Y,compressedTexSubImage3D:It,scissor:Mt,viewport:Vt,reset:Kt}}function g_(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return d?new OffscreenCanvas(C,E):lo("canvas")}function x(C,E,k){let q=1;const et=qt(C);if((et.width>k||et.height>k)&&(q=k/Math.max(et.width,et.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Y=Math.floor(q*et.width),It=Math.floor(q*et.height);f===void 0&&(f=g(Y,It));const dt=E?g(Y,It):f;return dt.width=Y,dt.height=It,dt.getContext("2d").drawImage(C,0,0,Y,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Y+"x"+It+")."),dt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,E,k,q,et=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=E;if(E===n.RED&&(k===n.FLOAT&&(Y=n.R32F),k===n.HALF_FLOAT&&(Y=n.R16F),k===n.UNSIGNED_BYTE&&(Y=n.R8)),E===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.R8UI),k===n.UNSIGNED_SHORT&&(Y=n.R16UI),k===n.UNSIGNED_INT&&(Y=n.R32UI),k===n.BYTE&&(Y=n.R8I),k===n.SHORT&&(Y=n.R16I),k===n.INT&&(Y=n.R32I)),E===n.RG&&(k===n.FLOAT&&(Y=n.RG32F),k===n.HALF_FLOAT&&(Y=n.RG16F),k===n.UNSIGNED_BYTE&&(Y=n.RG8)),E===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RG8UI),k===n.UNSIGNED_SHORT&&(Y=n.RG16UI),k===n.UNSIGNED_INT&&(Y=n.RG32UI),k===n.BYTE&&(Y=n.RG8I),k===n.SHORT&&(Y=n.RG16I),k===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),k===n.UNSIGNED_INT&&(Y=n.RGB32UI),k===n.BYTE&&(Y=n.RGB8I),k===n.SHORT&&(Y=n.RGB16I),k===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),k===n.UNSIGNED_INT&&(Y=n.RGBA32UI),k===n.BYTE&&(Y=n.RGBA8I),k===n.SHORT&&(Y=n.RGBA16I),k===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),E===n.RGBA){const It=et?Na:fe.getTransfer(q);k===n.FLOAT&&(Y=n.RGBA32F),k===n.HALF_FLOAT&&(Y=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Y=It===Se?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(C,E){let k;return C?E===null||E===Er||E===so?k=n.DEPTH24_STENCIL8:E===oi?k=n.DEPTH32F_STENCIL8:E===ro&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Er||E===so?k=n.DEPTH_COMPONENT24:E===oi?k=n.DEPTH_COMPONENT32F:E===ro&&(k=n.DEPTH_COMPONENT16),k}function b(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==An&&C.minFilter!==Yn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function T(C){const E=C.target;E.removeEventListener("dispose",T),R(E),E.isVideoTexture&&u.delete(E)}function P(C){const E=C.target;E.removeEventListener("dispose",P),y(E)}function R(C){const E=i.get(C);if(E.__webglInit===void 0)return;const k=C.source,q=h.get(k);if(q){const et=q[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(C),Object.keys(q).length===0&&h.delete(k)}i.remove(C)}function S(C){const E=i.get(C);n.deleteTexture(E.__webglTexture);const k=C.source,q=h.get(k);delete q[E.__cacheKey],o.memory.textures--}function y(C){const E=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let et=0;et<E.__webglFramebuffer[q].length;et++)n.deleteFramebuffer(E.__webglFramebuffer[q][et]);else n.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)n.deleteFramebuffer(E.__webglFramebuffer[q]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const k=C.textures;for(let q=0,et=k.length;q<et;q++){const Y=i.get(k[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(k[q])}i.remove(C)}let D=0;function N(){D=0}function O(){const C=D;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),D+=1,C}function L(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function V(C,E){const k=i.get(C);if(C.isVideoTexture&&ht(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){const q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,C,E);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+E)}function I(C,E){const k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){K(k,C,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+E)}function G(C,E){const k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){K(k,C,E);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+E)}function H(C,E){const k=i.get(C);if(C.version>0&&k.__version!==C.version){Q(k,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+E)}const nt={[io]:n.REPEAT,[vr]:n.CLAMP_TO_EDGE,[Ec]:n.MIRRORED_REPEAT},ot={[An]:n.NEAREST,[jp]:n.NEAREST_MIPMAP_NEAREST,[Do]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[_l]:n.LINEAR_MIPMAP_NEAREST,[Vi]:n.LINEAR_MIPMAP_LINEAR},pt={[Jp]:n.NEVER,[r0]:n.ALWAYS,[Qp]:n.LESS,[id]:n.LEQUAL,[t0]:n.EQUAL,[i0]:n.GEQUAL,[e0]:n.GREATER,[n0]:n.NOTEQUAL};function Pt(C,E){if(E.type===oi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Yn||E.magFilter===_l||E.magFilter===Do||E.magFilter===Vi||E.minFilter===Yn||E.minFilter===_l||E.minFilter===Do||E.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,nt[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,nt[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,nt[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ot[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ot[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===An||E.minFilter!==Do&&E.minFilter!==Vi||E.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function kt(C,E){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",T));const q=E.source;let et=h.get(q);et===void 0&&(et={},h.set(q,et));const Y=L(E);if(Y!==C.__cacheKey){et[Y]===void 0&&(et[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),et[Y].usedTimes++;const It=et[C.__cacheKey];It!==void 0&&(et[C.__cacheKey].usedTimes--,It.usedTimes===0&&S(E)),C.__cacheKey=Y,C.__webglTexture=et[Y].texture}return k}function te(C,E,k){return Math.floor(Math.floor(C/k)/E)}function ie(C,E,k,q){const Y=C.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,k,q,E.data);else{Y.sort((at,Mt)=>at.start-Mt.start);let It=0;for(let at=1;at<Y.length;at++){const Mt=Y[It],Vt=Y[at],Dt=Mt.start+Mt.count,xt=te(Vt.start,E.width,4),Kt=te(Mt.start,E.width,4);Vt.start<=Dt+1&&xt===Kt&&te(Vt.start+Vt.count-1,E.width,4)===xt?Mt.count=Math.max(Mt.count,Vt.start+Vt.count-Mt.start):(++It,Y[It]=Vt)}Y.length=It+1;const dt=n.getParameter(n.UNPACK_ROW_LENGTH),At=n.getParameter(n.UNPACK_SKIP_PIXELS),Rt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let at=0,Mt=Y.length;at<Mt;at++){const Vt=Y[at],Dt=Math.floor(Vt.start/4),xt=Math.ceil(Vt.count/4),Kt=Dt%E.width,F=Math.floor(Dt/E.width),ut=xt,mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),e.texSubImage2D(n.TEXTURE_2D,0,Kt,F,ut,mt,k,q,E.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,dt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,At),n.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function K(C,E,k){let q=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=n.TEXTURE_3D);const et=kt(C,E),Y=E.source;e.bindTexture(q,C.__webglTexture,n.TEXTURE0+k);const It=i.get(Y);if(Y.version!==It.__version||et===!0){e.activeTexture(n.TEXTURE0+k);const dt=fe.getPrimaries(fe.workingColorSpace),At=E.colorSpace===Bi?null:fe.getPrimaries(E.colorSpace),Rt=E.colorSpace===Bi||dt===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let at=x(E.image,!1,r.maxTextureSize);at=Wt(E,at);const Mt=s.convert(E.format,E.colorSpace),Vt=s.convert(E.type);let Dt=M(E.internalFormat,Mt,Vt,E.colorSpace,E.isVideoTexture);Pt(q,E);let xt;const Kt=E.mipmaps,F=E.isVideoTexture!==!0,ut=It.__version===void 0||et===!0,mt=Y.dataReady,wt=b(E,at);if(E.isDepthTexture)Dt=_(E.format===ao,E.type),ut&&(F?e.texStorage2D(n.TEXTURE_2D,1,Dt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Dt,at.width,at.height,0,Mt,Vt,null));else if(E.isDataTexture)if(Kt.length>0){F&&ut&&e.texStorage2D(n.TEXTURE_2D,wt,Dt,Kt[0].width,Kt[0].height);for(let lt=0,J=Kt.length;lt<J;lt++)xt=Kt[lt],F?mt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,xt.width,xt.height,Mt,Vt,xt.data):e.texImage2D(n.TEXTURE_2D,lt,Dt,xt.width,xt.height,0,Mt,Vt,xt.data);E.generateMipmaps=!1}else F?(ut&&e.texStorage2D(n.TEXTURE_2D,wt,Dt,at.width,at.height),mt&&ie(E,at,Mt,Vt)):e.texImage2D(n.TEXTURE_2D,0,Dt,at.width,at.height,0,Mt,Vt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){F&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Dt,Kt[0].width,Kt[0].height,at.depth);for(let lt=0,J=Kt.length;lt<J;lt++)if(xt=Kt[lt],E.format!==jn)if(Mt!==null)if(F){if(mt)if(E.layerUpdates.size>0){const Ct=jf(xt.width,xt.height,E.format,E.type);for(const jt of E.layerUpdates){const Ae=xt.data.subarray(jt*Ct/xt.data.BYTES_PER_ELEMENT,(jt+1)*Ct/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,jt,xt.width,xt.height,1,Mt,Ae)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,xt.width,xt.height,at.depth,Mt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,Dt,xt.width,xt.height,at.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,xt.width,xt.height,at.depth,Mt,Vt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,Dt,xt.width,xt.height,at.depth,0,Mt,Vt,xt.data)}else{F&&ut&&e.texStorage2D(n.TEXTURE_2D,wt,Dt,Kt[0].width,Kt[0].height);for(let lt=0,J=Kt.length;lt<J;lt++)xt=Kt[lt],E.format!==jn?Mt!==null?F?mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,xt.width,xt.height,Mt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,Dt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?mt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,xt.width,xt.height,Mt,Vt,xt.data):e.texImage2D(n.TEXTURE_2D,lt,Dt,xt.width,xt.height,0,Mt,Vt,xt.data)}else if(E.isDataArrayTexture)if(F){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Dt,at.width,at.height,at.depth),mt)if(E.layerUpdates.size>0){const lt=jf(at.width,at.height,E.format,E.type);for(const J of E.layerUpdates){const Ct=at.data.subarray(J*lt/at.data.BYTES_PER_ELEMENT,(J+1)*lt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,at.width,at.height,1,Mt,Vt,Ct)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Mt,Vt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,at.width,at.height,at.depth,0,Mt,Vt,at.data);else if(E.isData3DTexture)F?(ut&&e.texStorage3D(n.TEXTURE_3D,wt,Dt,at.width,at.height,at.depth),mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Mt,Vt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,at.width,at.height,at.depth,0,Mt,Vt,at.data);else if(E.isFramebufferTexture){if(ut)if(F)e.texStorage2D(n.TEXTURE_2D,wt,Dt,at.width,at.height);else{let lt=at.width,J=at.height;for(let Ct=0;Ct<wt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Dt,lt,J,0,Mt,Vt,null),lt>>=1,J>>=1}}else if(Kt.length>0){if(F&&ut){const lt=qt(Kt[0]);e.texStorage2D(n.TEXTURE_2D,wt,Dt,lt.width,lt.height)}for(let lt=0,J=Kt.length;lt<J;lt++)xt=Kt[lt],F?mt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Mt,Vt,xt):e.texImage2D(n.TEXTURE_2D,lt,Dt,Mt,Vt,xt);E.generateMipmaps=!1}else if(F){if(ut){const lt=qt(at);e.texStorage2D(n.TEXTURE_2D,wt,Dt,lt.width,lt.height)}mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Vt,at)}else e.texImage2D(n.TEXTURE_2D,0,Dt,Mt,Vt,at);m(E)&&p(q),It.__version=Y.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Q(C,E,k){if(E.image.length!==6)return;const q=kt(C,E),et=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+k);const Y=i.get(et);if(et.version!==Y.__version||q===!0){e.activeTexture(n.TEXTURE0+k);const It=fe.getPrimaries(fe.workingColorSpace),dt=E.colorSpace===Bi?null:fe.getPrimaries(E.colorSpace),At=E.colorSpace===Bi||It===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Rt=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,Mt=[];for(let J=0;J<6;J++)!Rt&&!at?Mt[J]=x(E.image[J],!0,r.maxCubemapSize):Mt[J]=at?E.image[J].image:E.image[J],Mt[J]=Wt(E,Mt[J]);const Vt=Mt[0],Dt=s.convert(E.format,E.colorSpace),xt=s.convert(E.type),Kt=M(E.internalFormat,Dt,xt,E.colorSpace),F=E.isVideoTexture!==!0,ut=Y.__version===void 0||q===!0,mt=et.dataReady;let wt=b(E,Vt);Pt(n.TEXTURE_CUBE_MAP,E);let lt;if(Rt){F&&ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Kt,Vt.width,Vt.height);for(let J=0;J<6;J++){lt=Mt[J].mipmaps;for(let Ct=0;Ct<lt.length;Ct++){const jt=lt[Ct];E.format!==jn?Dt!==null?F?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct,0,0,jt.width,jt.height,Dt,jt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct,Kt,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct,0,0,jt.width,jt.height,Dt,xt,jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct,Kt,jt.width,jt.height,0,Dt,xt,jt.data)}}}else{if(lt=E.mipmaps,F&&ut){lt.length>0&&wt++;const J=qt(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Kt,J.width,J.height)}for(let J=0;J<6;J++)if(at){F?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Mt[J].width,Mt[J].height,Dt,xt,Mt[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,Mt[J].width,Mt[J].height,0,Dt,xt,Mt[J].data);for(let Ct=0;Ct<lt.length;Ct++){const Ae=lt[Ct].image[J].image;F?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct+1,0,0,Ae.width,Ae.height,Dt,xt,Ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct+1,Kt,Ae.width,Ae.height,0,Dt,xt,Ae.data)}}else{F?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Dt,xt,Mt[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,Dt,xt,Mt[J]);for(let Ct=0;Ct<lt.length;Ct++){const jt=lt[Ct];F?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct+1,0,0,Dt,xt,jt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct+1,Kt,Dt,xt,jt.image[J])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),Y.__version=et.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function St(C,E,k,q,et,Y){const It=s.convert(k.format,k.colorSpace),dt=s.convert(k.type),At=M(k.internalFormat,It,dt,k.colorSpace),Rt=i.get(E),at=i.get(k);if(at.__renderTarget=E,!Rt.__hasExternalTextures){const Mt=Math.max(1,E.width>>Y),Vt=Math.max(1,E.height>>Y);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,Y,At,Mt,Vt,E.depth,0,It,dt,null):e.texImage2D(et,Y,At,Mt,Vt,0,It,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),it(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,et,at.__webglTexture,0,ft(E)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,et,at.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(C,E,k){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){const q=E.depthTexture,et=q&&q.isDepthTexture?q.type:null,Y=_(E.stencilBuffer,et),It=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=ft(E);it(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,Y,E.width,E.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,Y,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Y,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,C)}else{const q=E.textures;for(let et=0;et<q.length;et++){const Y=q[et],It=s.convert(Y.format,Y.colorSpace),dt=s.convert(Y.type),At=M(Y.internalFormat,It,dt,Y.colorSpace),Rt=ft(E);k&&it(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,At,E.width,E.height):it(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,At,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,At,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(E.depthTexture);q.__renderTarget=E,(!q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);const et=q.__webglTexture,Y=ft(E);if(E.depthTexture.format===oo)it(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(E.depthTexture.format===ao)it(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function ee(C){const E=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const q=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){const et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",et)};q.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=q}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const q=C.texture.mipmaps;q&&q.length>0?bt(E.__webglFramebuffer[0],C):bt(E.__webglFramebuffer,C)}else if(k){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=n.createRenderbuffer(),Lt(E.__webglDepthbuffer[q],C,!1);else{const et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,Y)}}else{const q=C.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Lt(E.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(C,E,k){const q=i.get(C);E!==void 0&&St(q.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ee(C)}function U(C){const E=C.texture,k=i.get(C),q=i.get(E);C.addEventListener("dispose",P);const et=C.textures,Y=C.isWebGLCubeRenderTarget===!0,It=et.length>1;if(It||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=E.version,o.memory.textures++),Y){k.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[dt]=[];for(let At=0;At<E.mipmaps.length;At++)k.__webglFramebuffer[dt][At]=n.createFramebuffer()}else k.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let dt=0;dt<E.mipmaps.length;dt++)k.__webglFramebuffer[dt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(It)for(let dt=0,At=et.length;dt<At;dt++){const Rt=i.get(et[dt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&it(C)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){const At=et[dt];k.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[dt]);const Rt=s.convert(At.format,At.colorSpace),at=s.convert(At.type),Mt=M(At.internalFormat,Rt,at,At.colorSpace,C.isXRRenderTarget===!0),Vt=ft(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Mt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,k.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Pt(n.TEXTURE_CUBE_MAP,E);for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)St(k.__webglFramebuffer[dt][At],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,At);else St(k.__webglFramebuffer[dt],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let dt=0,At=et.length;dt<At;dt++){const Rt=et[dt],at=i.get(Rt);let Mt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Mt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,at.__webglTexture),Pt(Mt,Rt),St(k.__webglFramebuffer,C,Rt,n.COLOR_ATTACHMENT0+dt,Mt,0),m(Rt)&&p(Mt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,q.__webglTexture),Pt(dt,E),E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)St(k.__webglFramebuffer[At],C,E,n.COLOR_ATTACHMENT0,dt,At);else St(k.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,dt,0);m(E)&&p(dt),e.unbindTexture()}C.depthBuffer&&ee(C)}function tt(C){const E=C.textures;for(let k=0,q=E.length;k<q;k++){const et=E[k];if(m(et)){const Y=v(C),It=i.get(et).__webglTexture;e.bindTexture(Y,It),p(Y),e.unbindTexture()}}}const $=[],j=[];function Z(C){if(C.samples>0){if(it(C)===!1){const E=C.textures,k=C.width,q=C.height;let et=n.COLOR_BUFFER_BIT;const Y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(C),dt=E.length>1;if(dt)for(let Rt=0;Rt<E.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const At=C.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Rt=0;Rt<E.length;Rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);const at=i.get(E[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,k,q,0,0,k,q,et,n.NEAREST),c===!0&&($.length=0,j.length=0,$.push(n.COLOR_ATTACHMENT0+Rt),C.depthBuffer&&C.resolveDepthBuffer===!1&&($.push(Y),j.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,j)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Rt=0;Rt<E.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);const at=i.get(E[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ft(C){return Math.min(r.maxSamples,C.samples)}function it(C){const E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ht(C){const E=o.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Wt(C,E){const k=C.colorSpace,q=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==ds&&k!==Bi&&(fe.getTransfer(k)===Se?(q!==jn||et!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),E}function qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=I,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=me,this.setupRenderTarget=U,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=St,this.useMultisampledRTT=it}function x_(n,t){function e(i,r=Bi){let s;const o=fe.getTransfer(r);if(i===fi)return n.UNSIGNED_BYTE;if(i===xu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zh)return n.BYTE;if(i===Kh)return n.SHORT;if(i===ro)return n.UNSIGNED_SHORT;if(i===gu)return n.INT;if(i===Er)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===vs)return n.HALF_FLOAT;if(i===Qh)return n.ALPHA;if(i===td)return n.RGB;if(i===jn)return n.RGBA;if(i===oo)return n.DEPTH_COMPONENT;if(i===ao)return n.DEPTH_STENCIL;if(i===_u)return n.RED;if(i===Mu)return n.RED_INTEGER;if(i===ed)return n.RG;if(i===yu)return n.RG_INTEGER;if(i===Su)return n.RGBA_INTEGER;if(i===Sa||i===Ea||i===ba||i===wa)if(o===Se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ea)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bc||i===wc||i===Tc||i===Ac)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===bc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ac)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rc||i===Cc||i===Pc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Rc||i===Cc)return o===Se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Pc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Lc||i===Ic||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===zc||i===kc||i===Hc||i===Vc||i===Gc||i===Wc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Lc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ic)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wc)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xc||i===qc||i===Yc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Xc)return o===Se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jc||i===Zc||i===Kc||i===$c)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===jc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$c)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===so?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`;class M_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new gd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new an({vertexShader:v_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new vt(new Le(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y_ extends _s{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new M_,p={},v=e.getContextAttributes();let M=null,_=null;const b=[],T=[],P=new rt;let R=null;const S=new fn;S.viewport=new xe;const y=new fn;y.viewport=new xe;const D=[S,y],N=new Vm;let O=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=b[K];return Q===void 0&&(Q=new kl,b[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=b[K];return Q===void 0&&(Q=new kl,b[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=b[K];return Q===void 0&&(Q=new kl,b[K]=Q),Q.getHandSpace()};function V(K){const Q=T.indexOf(K.inputSource);if(Q===-1)return;const St=b[Q];St!==void 0&&(St.update(K.inputSource,K.frame,l||o),St.dispatchEvent({type:K.type,data:K.inputSource}))}function I(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",G);for(let K=0;K<b.length;K++){const Q=T[K];Q!==null&&(T[K]=null,b[K].disconnect(Q))}O=null,L=null,m.reset();for(const K in p)delete p[K];t.setRenderTarget(M),d=null,h=null,f=null,r=null,_=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",I),r.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Lt=null,bt=null;v.depth&&(bt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?ao:oo,Lt=v.stencil?so:Er);const ee={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(ee),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new hi(h.textureWidth,h.textureHeight,{format:jn,type:fi,depthTexture:new Ru(h.textureWidth,h.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,St),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new hi(d.framebufferWidth,d.framebufferHeight,{format:jn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ie.setContext(r),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(K){for(let Q=0;Q<K.removed.length;Q++){const St=K.removed[Q],Lt=T.indexOf(St);Lt>=0&&(T[Lt]=null,b[Lt].disconnect(St))}for(let Q=0;Q<K.added.length;Q++){const St=K.added[Q];let Lt=T.indexOf(St);if(Lt===-1){for(let ee=0;ee<b.length;ee++)if(ee>=T.length){T.push(St),Lt=ee;break}else if(T[ee]===null){T[ee]=St,Lt=ee;break}if(Lt===-1)break}const bt=b[Lt];bt&&bt.connect(St)}}const H=new A,nt=new A;function ot(K,Q,St){H.setFromMatrixPosition(Q.matrixWorld),nt.setFromMatrixPosition(St.matrixWorld);const Lt=H.distanceTo(nt),bt=Q.projectionMatrix.elements,ee=St.projectionMatrix.elements,me=bt[14]/(bt[10]-1),U=bt[14]/(bt[10]+1),tt=(bt[9]+1)/bt[5],$=(bt[9]-1)/bt[5],j=(bt[8]-1)/bt[0],Z=(ee[8]+1)/ee[0],ft=me*j,it=me*Z,ht=Lt/(-j+Z),Wt=ht*-j;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Wt),K.translateZ(ht),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),bt[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const qt=me+ht,C=U+ht,E=ft-Wt,k=it+(Lt-Wt),q=tt*U/C*qt,et=$*U/C*qt;K.projectionMatrix.makePerspective(E,k,q,et,qt,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function pt(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let Q=K.near,St=K.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(St=m.depthFar)),N.near=y.near=S.near=Q,N.far=y.far=S.far=St,(O!==N.near||L!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,L=N.far),N.layers.mask=K.layers.mask|6,S.layers.mask=N.layers.mask&3,y.layers.mask=N.layers.mask&5;const Lt=K.parent,bt=N.cameras;pt(N,Lt);for(let ee=0;ee<bt.length;ee++)pt(bt[ee],Lt);bt.length===2?ot(N,S,y):N.projectionMatrix.copy(S.projectionMatrix),Pt(K,N,Lt)};function Pt(K,Q,St){St===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ps*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(K){c=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return p[K]};let kt=null;function te(K,Q){if(u=Q.getViewerPose(l||o),g=Q,u!==null){const St=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Lt=!1;St.length!==N.cameras.length&&(N.cameras.length=0,Lt=!0);for(let U=0;U<St.length;U++){const tt=St[U];let $=null;if(d!==null)$=d.getViewport(tt);else{const Z=f.getViewSubImage(h,tt);$=Z.viewport,U===0&&(t.setRenderTargetTextures(_,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(_))}let j=D[U];j===void 0&&(j=new fn,j.layers.enable(U),j.viewport=new xe,D[U]=j),j.matrix.fromArray(tt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(tt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set($.x,$.y,$.width,$.height),U===0&&(N.matrix.copy(j.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Lt===!0&&N.cameras.push(j)}const bt=r.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const U=f.getDepthInformation(St[0]);U&&U.isValid&&U.texture&&m.init(U,r.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let U=0;U<St.length;U++){const tt=St[U].camera;if(tt){let $=p[tt];$||($=new gd,p[tt]=$);const j=f.getCameraImage(tt);$.sourceTexture=j}}}}for(let St=0;St<b.length;St++){const Lt=T[St],bt=b[St];Lt!==null&&bt!==void 0&&bt.update(Lt,Q,l||o)}kt&&kt(K,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const ie=new Ad;ie.setAnimationLoop(te),this.setAnimationLoop=function(K){kt=K},this.dispose=function(){}}}const rr=new kn,S_=new ne;function E_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ud(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,rr.copy(_),rr.x*=-1,rr.y*=-1,rr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),m.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(rr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function b_(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const _=M.program;i.uniformBlockBinding(v,_)}function l(v,M){let _=r[v.id];_===void 0&&(g(v),_=u(v),r[v.id]=_,v.addEventListener("dispose",m));const b=M.program;i.updateUBOMapping(v,b);const T=t.render.frame;s[v.id]!==T&&(h(v),s[v.id]=T)}function u(v){const M=f();v.__bindingPointIndex=M;const _=n.createBuffer(),b=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){const M=r[v.id],_=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,P=_.length;T<P;T++){const R=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,y=R.length;S<y;S++){const D=R[S];if(d(D,T,S,b)===!0){const N=D.__offset,O=Array.isArray(D.value)?D.value:[D.value];let L=0;for(let V=0;V<O.length;V++){const I=O[V],G=x(I);typeof I=="number"||typeof I=="boolean"?(D.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,N+L,D.__data)):I.isMatrix3?(D.__data[0]=I.elements[0],D.__data[1]=I.elements[1],D.__data[2]=I.elements[2],D.__data[3]=0,D.__data[4]=I.elements[3],D.__data[5]=I.elements[4],D.__data[6]=I.elements[5],D.__data[7]=0,D.__data[8]=I.elements[6],D.__data[9]=I.elements[7],D.__data[10]=I.elements[8],D.__data[11]=0):(I.toArray(D.__data,L),L+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,M,_,b){const T=v.value,P=M+"_"+_;if(b[P]===void 0)return typeof T=="number"||typeof T=="boolean"?b[P]=T:b[P]=T.clone(),!0;{const R=b[P];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return b[P]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(v){const M=v.uniforms;let _=0;const b=16;for(let P=0,R=M.length;P<R;P++){const S=Array.isArray(M[P])?M[P]:[M[P]];for(let y=0,D=S.length;y<D;y++){const N=S[y],O=Array.isArray(N.value)?N.value:[N.value];for(let L=0,V=O.length;L<V;L++){const I=O[L],G=x(I),H=_%b,nt=H%G.boundary,ot=H+nt;_+=nt,ot!==0&&b-ot<G.storage&&(_+=b-ot),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=G.storage}}}const T=_%b;return T>0&&(_+=b-T),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class w_{constructor(t={}){const{canvas:e=y0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let b=!1;this._outputColorSpace=Ne;let T=0,P=0,R=null,S=-1,y=null;const D=new xe,N=new xe;let O=null;const L=new Bt(0);let V=0,I=e.width,G=e.height,H=1,nt=null,ot=null;const pt=new xe(0,0,I,G),Pt=new xe(0,0,I,G);let kt=!1;const te=new Tu;let ie=!1,K=!1;const Q=new ne,St=new A,Lt=new xe,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ee=!1;function me(){return R===null?H:1}let U=i;function tt(w,B){return e.getContext(w,B)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mu}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",lt,!1),U===null){const B="webgl2";if(U=tt(B,w),U===null)throw tt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let $,j,Z,ft,it,ht,Wt,qt,C,E,k,q,et,Y,It,dt,At,Rt,at,Mt,Vt,Dt,xt,Kt;function F(){$=new Nx(U),$.init(),Dt=new x_(U,$),j=new Rx(U,$,t,Dt),Z=new m_(U,$),j.reversedDepthBuffer&&h&&Z.buffers.depth.setReversed(!0),ft=new Bx(U),it=new n_,ht=new g_(U,$,Z,it,j,Dt,ft),Wt=new Px(_),qt=new Ux(_),C=new Wm(U),xt=new Tx(U,C),E=new Fx(U,C,ft,xt),k=new kx(U,E,C,ft),at=new zx(U,j,ht),dt=new Cx(it),q=new e_(_,Wt,qt,$,j,xt,dt),et=new E_(_,it),Y=new r_,It=new u_($),Rt=new wx(_,Wt,qt,Z,k,d,c),At=new d_(_,k,j),Kt=new b_(U,ft,j,Z),Mt=new Ax(U,$,ft),Vt=new Ox(U,$,ft),ft.programs=q.programs,_.capabilities=j,_.extensions=$,_.properties=it,_.renderLists=Y,_.shadowMap=At,_.state=Z,_.info=ft}F();const ut=new y_(_,U);this.xr=ut,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=$.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=$.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(I,G,!1))},this.getSize=function(w){return w.set(I,G)},this.setSize=function(w,B,W=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=w,G=B,e.width=Math.floor(w*H),e.height=Math.floor(B*H),W===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(I*H,G*H).floor()},this.setDrawingBufferSize=function(w,B,W){I=w,G=B,H=W,e.width=Math.floor(w*W),e.height=Math.floor(B*W),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(pt)},this.setViewport=function(w,B,W,X){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,B,W,X),Z.viewport(D.copy(pt).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Pt)},this.setScissor=function(w,B,W,X){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,B,W,X),Z.scissor(N.copy(Pt).multiplyScalar(H).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(w){Z.setScissorTest(kt=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){ot=w},this.getClearColor=function(w){return w.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,W=!0){let X=0;if(w){let z=!1;if(R!==null){const ct=R.texture.format;z=ct===Su||ct===yu||ct===Mu}if(z){const ct=R.texture.type,_t=ct===fi||ct===Er||ct===ro||ct===so||ct===xu||ct===vu,Tt=Rt.getClearColor(),Et=Rt.getClearAlpha(),Ht=Tt.r,Xt=Tt.g,Ft=Tt.b;_t?(g[0]=Ht,g[1]=Xt,g[2]=Ft,g[3]=Et,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Ht,x[1]=Xt,x[2]=Ft,x[3]=Et,U.clearBufferiv(U.COLOR,0,x))}else X|=U.COLOR_BUFFER_BIT}B&&(X|=U.DEPTH_BUFFER_BIT),W&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Rt.dispose(),Y.dispose(),It.dispose(),it.dispose(),Wt.dispose(),qt.dispose(),k.dispose(),xt.dispose(),Kt.dispose(),q.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",$n),ut.removeEventListener("sessionend",Qu),$i.stop()};function mt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const w=ft.autoReset,B=At.enabled,W=At.autoUpdate,X=At.needsUpdate,z=At.type;F(),ft.autoReset=w,At.enabled=B,At.autoUpdate=W,At.needsUpdate=X,At.type=z}function lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function J(w){const B=w.target;B.removeEventListener("dispose",J),Ct(B)}function Ct(w){jt(w),it.remove(w)}function jt(w){const B=it.get(w).programs;B!==void 0&&(B.forEach(function(W){q.releaseProgram(W)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,W,X,z,ct){B===null&&(B=bt);const _t=z.isMesh&&z.matrixWorld.determinant()<0,Tt=hp(w,B,W,X,z);Z.setMaterial(X,_t);let Et=W.index,Ht=1;if(X.wireframe===!0){if(Et=E.getWireframeAttribute(W),Et===void 0)return;Ht=2}const Xt=W.drawRange,Ft=W.attributes.position;let re=Xt.start*Ht,Me=(Xt.start+Xt.count)*Ht;ct!==null&&(re=Math.max(re,ct.start*Ht),Me=Math.min(Me,(ct.start+ct.count)*Ht)),Et!==null?(re=Math.max(re,0),Me=Math.min(Me,Et.count)):Ft!=null&&(re=Math.max(re,0),Me=Math.min(Me,Ft.count));const ze=Me-re;if(ze<0||ze===1/0)return;xt.setup(z,X,Tt,W,Et);let Ce,we=Mt;if(Et!==null&&(Ce=C.get(Et),we=Vt,we.setIndex(Ce)),z.isMesh)X.wireframe===!0?(Z.setLineWidth(X.wireframeLinewidth*me()),we.setMode(U.LINES)):we.setMode(U.TRIANGLES);else if(z.isLine){let Ot=X.linewidth;Ot===void 0&&(Ot=1),Z.setLineWidth(Ot*me()),z.isLineSegments?we.setMode(U.LINES):z.isLineLoop?we.setMode(U.LINE_LOOP):we.setMode(U.LINE_STRIP)}else z.isPoints?we.setMode(U.POINTS):z.isSprite&&we.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if($.get("WEBGL_multi_draw"))we.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ot=z._multiDrawStarts,De=z._multiDrawCounts,ce=z._multiDrawCount,xn=Et?C.get(Et).bytesPerElement:1,Rr=it.get(X).currentProgram.getUniforms();for(let vn=0;vn<ce;vn++)Rr.setValue(U,"_gl_DrawID",vn),we.render(Ot[vn]/xn,De[vn])}else if(z.isInstancedMesh)we.renderInstances(re,ze,z.count);else if(W.isInstancedBufferGeometry){const Ot=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,De=Math.min(W.instanceCount,Ot);we.renderInstances(re,ze,De)}else we.render(re,ze)};function Ae(w,B,W){w.transparent===!0&&w.side===Fe&&w.forceSinglePass===!1?(w.side=sn,w.needsUpdate=!0,Io(w,B,W),w.side=Yi,w.needsUpdate=!0,Io(w,B,W),w.side=Fe):Io(w,B,W)}this.compile=function(w,B,W=null){W===null&&(W=w),p=It.get(W),p.init(B),M.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==W&&w.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const X=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ct=z.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){const Tt=ct[_t];Ae(Tt,W,z),X.add(Tt)}else Ae(ct,W,z),X.add(ct)}),p=M.pop(),X},this.compileAsync=function(w,B,W=null){const X=this.compile(w,B,W);return new Promise(z=>{function ct(){if(X.forEach(function(_t){it.get(_t).currentProgram.isReady()&&X.delete(_t)}),X.size===0){z(w);return}setTimeout(ct,10)}$.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ge=null;function mi(w){ge&&ge(w)}function $n(){$i.stop()}function Qu(){$i.start()}const $i=new Ad;$i.setAnimationLoop(mi),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(w){ge=w,ut.setAnimationLoop(w),w===null?$i.stop():$i.start()},ut.addEventListener("sessionstart",$n),ut.addEventListener("sessionend",Qu),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(B),B=ut.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,B,R),p=It.get(w,M.length),p.init(B),M.push(p),Q.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),te.setFromProjectionMatrix(Q,ai,B.reversedDepth),K=this.localClippingEnabled,ie=dt.init(this.clippingPlanes,K),m=Y.get(w,v.length),m.init(),v.push(m),ut.enabled===!0&&ut.isPresenting===!0){const ct=_.xr.getDepthSensingMesh();ct!==null&&xl(ct,B,-1/0,_.sortObjects)}xl(w,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(nt,ot),ee=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ee&&Rt.addToRenderList(m,w),this.info.render.frame++,ie===!0&&dt.beginShadows();const W=p.state.shadowsArray;At.render(W,w,B),ie===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ct=B.cameras;if(z.length>0)for(let _t=0,Tt=ct.length;_t<Tt;_t++){const Et=ct[_t];ef(X,z,w,Et)}ee&&Rt.render(w);for(let _t=0,Tt=ct.length;_t<Tt;_t++){const Et=ct[_t];tf(m,w,Et,Et.viewport)}}else z.length>0&&ef(X,z,w,B),ee&&Rt.render(w),tf(m,w,B);R!==null&&P===0&&(ht.updateMultisampleRenderTarget(R),ht.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(_,w,B),xt.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],ie===!0&&dt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function xl(w,B,W,X){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||te.intersectsSprite(w)){X&&Lt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Q);const _t=k.update(w),Tt=w.material;Tt.visible&&m.push(w,_t,Tt,W,Lt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||te.intersectsObject(w))){const _t=k.update(w),Tt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Lt.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Lt.copy(_t.boundingSphere.center)),Lt.applyMatrix4(w.matrixWorld).applyMatrix4(Q)),Array.isArray(Tt)){const Et=_t.groups;for(let Ht=0,Xt=Et.length;Ht<Xt;Ht++){const Ft=Et[Ht],re=Tt[Ft.materialIndex];re&&re.visible&&m.push(w,_t,re,W,Lt.z,Ft)}}else Tt.visible&&m.push(w,_t,Tt,W,Lt.z,null)}}const ct=w.children;for(let _t=0,Tt=ct.length;_t<Tt;_t++)xl(ct[_t],B,W,X)}function tf(w,B,W,X){const z=w.opaque,ct=w.transmissive,_t=w.transparent;p.setupLightsView(W),ie===!0&&dt.setGlobalState(_.clippingPlanes,W),X&&Z.viewport(D.copy(X)),z.length>0&&Lo(z,B,W),ct.length>0&&Lo(ct,B,W),_t.length>0&&Lo(_t,B,W),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function ef(w,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new hi(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?vs:fi,minFilter:Vi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const ct=p.state.transmissionRenderTarget[X.id],_t=X.viewport||D;ct.setSize(_t.z*_.transmissionResolutionScale,_t.w*_.transmissionResolutionScale);const Tt=_.getRenderTarget(),Et=_.getActiveCubeFace(),Ht=_.getActiveMipmapLevel();_.setRenderTarget(ct),_.getClearColor(L),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),ee&&Rt.render(W);const Xt=_.toneMapping;_.toneMapping=Xi;const Ft=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ie===!0&&dt.setGlobalState(_.clippingPlanes,X),Lo(w,W,X),ht.updateMultisampleRenderTarget(ct),ht.updateRenderTargetMipmap(ct),$.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Me=0,ze=B.length;Me<ze;Me++){const Ce=B[Me],we=Ce.object,Ot=Ce.geometry,De=Ce.material,ce=Ce.group;if(De.side===Fe&&we.layers.test(X.layers)){const xn=De.side;De.side=sn,De.needsUpdate=!0,nf(we,W,X,Ot,De,ce),De.side=xn,De.needsUpdate=!0,re=!0}}re===!0&&(ht.updateMultisampleRenderTarget(ct),ht.updateRenderTargetMipmap(ct))}_.setRenderTarget(Tt,Et,Ht),_.setClearColor(L,V),Ft!==void 0&&(X.viewport=Ft),_.toneMapping=Xt}function Lo(w,B,W){const X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ct=w.length;z<ct;z++){const _t=w[z],Tt=_t.object,Et=_t.geometry,Ht=_t.group;let Xt=_t.material;Xt.allowOverride===!0&&X!==null&&(Xt=X),Tt.layers.test(W.layers)&&nf(Tt,B,W,Et,Xt,Ht)}}function nf(w,B,W,X,z,ct){w.onBeforeRender(_,B,W,X,z,ct),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(_,B,W,X,w,ct),z.transparent===!0&&z.side===Fe&&z.forceSinglePass===!1?(z.side=sn,z.needsUpdate=!0,_.renderBufferDirect(W,B,X,z,w,ct),z.side=Yi,z.needsUpdate=!0,_.renderBufferDirect(W,B,X,z,w,ct),z.side=Fe):_.renderBufferDirect(W,B,X,z,w,ct),w.onAfterRender(_,B,W,X,z,ct)}function Io(w,B,W){B.isScene!==!0&&(B=bt);const X=it.get(w),z=p.state.lights,ct=p.state.shadowsArray,_t=z.state.version,Tt=q.getParameters(w,z.state,ct,B,W),Et=q.getProgramCacheKey(Tt);let Ht=X.programs;X.environment=w.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(w.isMeshStandardMaterial?qt:Wt).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",J),Ht=new Map,X.programs=Ht);let Xt=Ht.get(Et);if(Xt!==void 0){if(X.currentProgram===Xt&&X.lightsStateVersion===_t)return sf(w,Tt),Xt}else Tt.uniforms=q.getUniforms(w),w.onBeforeCompile(Tt,_),Xt=q.acquireProgram(Tt,Et),Ht.set(Et,Xt),X.uniforms=Tt.uniforms;const Ft=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=dt.uniform),sf(w,Tt),X.needsLights=pp(w),X.lightsStateVersion=_t,X.needsLights&&(Ft.ambientLightColor.value=z.state.ambient,Ft.lightProbe.value=z.state.probe,Ft.directionalLights.value=z.state.directional,Ft.directionalLightShadows.value=z.state.directionalShadow,Ft.spotLights.value=z.state.spot,Ft.spotLightShadows.value=z.state.spotShadow,Ft.rectAreaLights.value=z.state.rectArea,Ft.ltc_1.value=z.state.rectAreaLTC1,Ft.ltc_2.value=z.state.rectAreaLTC2,Ft.pointLights.value=z.state.point,Ft.pointLightShadows.value=z.state.pointShadow,Ft.hemisphereLights.value=z.state.hemi,Ft.directionalShadowMap.value=z.state.directionalShadowMap,Ft.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ft.spotShadowMap.value=z.state.spotShadowMap,Ft.spotLightMatrix.value=z.state.spotLightMatrix,Ft.spotLightMap.value=z.state.spotLightMap,Ft.pointShadowMap.value=z.state.pointShadowMap,Ft.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Xt,X.uniformsList=null,Xt}function rf(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=Ta.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function sf(w,B){const W=it.get(w);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function hp(w,B,W,X,z){B.isScene!==!0&&(B=bt),ht.resetTextureUnits();const ct=B.fog,_t=X.isMeshStandardMaterial?B.environment:null,Tt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ds,Et=(X.isMeshStandardMaterial?qt:Wt).get(X.envMap||_t),Ht=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!W.morphAttributes.position,re=!!W.morphAttributes.normal,Me=!!W.morphAttributes.color;let ze=Xi;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ze=_.toneMapping);const Ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,we=Ce!==void 0?Ce.length:0,Ot=it.get(X),De=p.state.lights;if(ie===!0&&(K===!0||w!==y)){const ln=w===y&&X.id===S;dt.setState(X,w,ln)}let ce=!1;X.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==De.state.version||Ot.outputColorSpace!==Tt||z.isBatchedMesh&&Ot.batching===!1||!z.isBatchedMesh&&Ot.batching===!0||z.isBatchedMesh&&Ot.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ot.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ot.instancing===!1||!z.isInstancedMesh&&Ot.instancing===!0||z.isSkinnedMesh&&Ot.skinning===!1||!z.isSkinnedMesh&&Ot.skinning===!0||z.isInstancedMesh&&Ot.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ot.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ot.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ot.instancingMorph===!1&&z.morphTexture!==null||Ot.envMap!==Et||X.fog===!0&&Ot.fog!==ct||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==dt.numPlanes||Ot.numIntersection!==dt.numIntersection)||Ot.vertexAlphas!==Ht||Ot.vertexTangents!==Xt||Ot.morphTargets!==Ft||Ot.morphNormals!==re||Ot.morphColors!==Me||Ot.toneMapping!==ze||Ot.morphTargetsCount!==we)&&(ce=!0):(ce=!0,Ot.__version=X.version);let xn=Ot.currentProgram;ce===!0&&(xn=Io(X,B,z));let Rr=!1,vn=!1,bs=!1;const Ue=xn.getUniforms(),Cn=Ot.uniforms;if(Z.useProgram(xn.program)&&(Rr=!0,vn=!0,bs=!0),X.id!==S&&(S=X.id,vn=!0),Rr||y!==w){Z.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ue.setValue(U,"projectionMatrix",w.projectionMatrix),Ue.setValue(U,"viewMatrix",w.matrixWorldInverse);const dn=Ue.map.cameraPosition;dn!==void 0&&dn.setValue(U,St.setFromMatrixPosition(w.matrixWorld)),j.logarithmicDepthBuffer&&Ue.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ue.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,vn=!0,bs=!0)}if(z.isSkinnedMesh){Ue.setOptional(U,z,"bindMatrix"),Ue.setOptional(U,z,"bindMatrixInverse");const ln=z.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Ue.setValue(U,"boneTexture",ln.boneTexture,ht))}z.isBatchedMesh&&(Ue.setOptional(U,z,"batchingTexture"),Ue.setValue(U,"batchingTexture",z._matricesTexture,ht),Ue.setOptional(U,z,"batchingIdTexture"),Ue.setValue(U,"batchingIdTexture",z._indirectTexture,ht),Ue.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&Ue.setValue(U,"batchingColorTexture",z._colorsTexture,ht));const Pn=W.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&at.update(z,W,xn),(vn||Ot.receiveShadow!==z.receiveShadow)&&(Ot.receiveShadow=z.receiveShadow,Ue.setValue(U,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Cn.envMap.value=Et,Cn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Cn.envMapIntensity.value=B.environmentIntensity),vn&&(Ue.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&dp(Cn,bs),ct&&X.fog===!0&&et.refreshFogUniforms(Cn,ct),et.refreshMaterialUniforms(Cn,X,H,G,p.state.transmissionRenderTarget[w.id]),Ta.upload(U,rf(Ot),Cn,ht)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ta.upload(U,rf(Ot),Cn,ht),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ue.setValue(U,"center",z.center),Ue.setValue(U,"modelViewMatrix",z.modelViewMatrix),Ue.setValue(U,"normalMatrix",z.normalMatrix),Ue.setValue(U,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const ln=X.uniformsGroups;for(let dn=0,vl=ln.length;dn<vl;dn++){const Ji=ln[dn];Kt.update(Ji,xn),Kt.bind(Ji,xn)}}return xn}function dp(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function pp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,B,W){const X=it.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),it.get(w.texture).__webglTexture=B,it.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){const W=it.get(w);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};const mp=U.createFramebuffer();this.setRenderTarget=function(w,B=0,W=0){R=w,T=B,P=W;let X=!0,z=null,ct=!1,_t=!1;if(w){const Et=it.get(w);if(Et.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)ht.setupRenderTarget(w);else if(Et.__hasExternalTextures)ht.rebindTextures(w,it.get(w.texture).__webglTexture,it.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ft=w.depthTexture;if(Et.__boundDepthTexture!==Ft){if(Ft!==null&&it.has(Ft)&&(w.width!==Ft.image.width||w.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(w)}}const Ht=w.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(_t=!0);const Xt=it.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[B])?z=Xt[B][W]:z=Xt[B],ct=!0):w.samples>0&&ht.useMultisampledRTT(w)===!1?z=it.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?z=Xt[W]:z=Xt,D.copy(w.viewport),N.copy(w.scissor),O=w.scissorTest}else D.copy(pt).multiplyScalar(H).floor(),N.copy(Pt).multiplyScalar(H).floor(),O=kt;if(W!==0&&(z=mp),Z.bindFramebuffer(U.FRAMEBUFFER,z)&&X&&Z.drawBuffers(w,z),Z.viewport(D),Z.scissor(N),Z.setScissorTest(O),ct){const Et=it.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Et.__webglTexture,W)}else if(_t){const Et=B;for(let Ht=0;Ht<w.textures.length;Ht++){const Xt=it.get(w.textures[Ht]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ht,Xt.__webglTexture,W,Et)}}else if(w!==null&&W!==0){const Et=it.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Et.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(w,B,W,X,z,ct,_t,Tt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(Et=Et[_t]),Et){Z.bindFramebuffer(U.FRAMEBUFFER,Et);try{const Ht=w.textures[Tt],Xt=Ht.format,Ft=Ht.type;if(!j.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-X&&W>=0&&W<=w.height-z&&(w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt),U.readPixels(B,W,X,z,Dt.convert(Xt),Dt.convert(Ft),ct))}finally{const Ht=R!==null?it.get(R).__webglFramebuffer:null;Z.bindFramebuffer(U.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,B,W,X,z,ct,_t,Tt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(Et=Et[_t]),Et)if(B>=0&&B<=w.width-X&&W>=0&&W<=w.height-z){Z.bindFramebuffer(U.FRAMEBUFFER,Et);const Ht=w.textures[Tt],Xt=Ht.format,Ft=Ht.type;if(!j.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.bufferData(U.PIXEL_PACK_BUFFER,ct.byteLength,U.STREAM_READ),w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt),U.readPixels(B,W,X,z,Dt.convert(Xt),Dt.convert(Ft),0);const Me=R!==null?it.get(R).__webglFramebuffer:null;Z.bindFramebuffer(U.FRAMEBUFFER,Me);const ze=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await S0(U,ze,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ct),U.deleteBuffer(re),U.deleteSync(ze),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,W=0){const X=Math.pow(2,-W),z=Math.floor(w.image.width*X),ct=Math.floor(w.image.height*X),_t=B!==null?B.x:0,Tt=B!==null?B.y:0;ht.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,_t,Tt,z,ct),Z.unbindTexture()};const gp=U.createFramebuffer(),xp=U.createFramebuffer();this.copyTextureToTexture=function(w,B,W=null,X=null,z=0,ct=null){ct===null&&(z!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=z,z=0):ct=0);let _t,Tt,Et,Ht,Xt,Ft,re,Me,ze;const Ce=w.isCompressedTexture?w.mipmaps[ct]:w.image;if(W!==null)_t=W.max.x-W.min.x,Tt=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,Ht=W.min.x,Xt=W.min.y,Ft=W.isBox3?W.min.z:0;else{const Pn=Math.pow(2,-z);_t=Math.floor(Ce.width*Pn),Tt=Math.floor(Ce.height*Pn),w.isDataArrayTexture?Et=Ce.depth:w.isData3DTexture?Et=Math.floor(Ce.depth*Pn):Et=1,Ht=0,Xt=0,Ft=0}X!==null?(re=X.x,Me=X.y,ze=X.z):(re=0,Me=0,ze=0);const we=Dt.convert(B.format),Ot=Dt.convert(B.type);let De;B.isData3DTexture?(ht.setTexture3D(B,0),De=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ht.setTexture2DArray(B,0),De=U.TEXTURE_2D_ARRAY):(ht.setTexture2D(B,0),De=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);const ce=U.getParameter(U.UNPACK_ROW_LENGTH),xn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Rr=U.getParameter(U.UNPACK_SKIP_PIXELS),vn=U.getParameter(U.UNPACK_SKIP_ROWS),bs=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ce.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),U.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ft);const Ue=w.isDataArrayTexture||w.isData3DTexture,Cn=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const Pn=it.get(w),ln=it.get(B),dn=it.get(Pn.__renderTarget),vl=it.get(ln.__renderTarget);Z.bindFramebuffer(U.READ_FRAMEBUFFER,dn.__webglFramebuffer),Z.bindFramebuffer(U.DRAW_FRAMEBUFFER,vl.__webglFramebuffer);for(let Ji=0;Ji<Et;Ji++)Ue&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,it.get(w).__webglTexture,z,Ft+Ji),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,it.get(B).__webglTexture,ct,ze+Ji)),U.blitFramebuffer(Ht,Xt,_t,Tt,re,Me,_t,Tt,U.DEPTH_BUFFER_BIT,U.NEAREST);Z.bindFramebuffer(U.READ_FRAMEBUFFER,null),Z.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||it.has(w)){const Pn=it.get(w),ln=it.get(B);Z.bindFramebuffer(U.READ_FRAMEBUFFER,gp),Z.bindFramebuffer(U.DRAW_FRAMEBUFFER,xp);for(let dn=0;dn<Et;dn++)Ue?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pn.__webglTexture,z,Ft+dn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pn.__webglTexture,z),Cn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,ct,ze+dn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,ct),z!==0?U.blitFramebuffer(Ht,Xt,_t,Tt,re,Me,_t,Tt,U.COLOR_BUFFER_BIT,U.NEAREST):Cn?U.copyTexSubImage3D(De,ct,re,Me,ze+dn,Ht,Xt,_t,Tt):U.copyTexSubImage2D(De,ct,re,Me,Ht,Xt,_t,Tt);Z.bindFramebuffer(U.READ_FRAMEBUFFER,null),Z.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Cn?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(De,ct,re,Me,ze,_t,Tt,Et,we,Ot,Ce.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(De,ct,re,Me,ze,_t,Tt,Et,we,Ce.data):U.texSubImage3D(De,ct,re,Me,ze,_t,Tt,Et,we,Ot,Ce):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ct,re,Me,_t,Tt,we,Ot,Ce.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ct,re,Me,Ce.width,Ce.height,we,Ce.data):U.texSubImage2D(U.TEXTURE_2D,ct,re,Me,_t,Tt,we,Ot,Ce);U.pixelStorei(U.UNPACK_ROW_LENGTH,ce),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Rr),U.pixelStorei(U.UNPACK_SKIP_ROWS,vn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,bs),ct===0&&B.generateMipmaps&&U.generateMipmap(De),Z.unbindTexture()},this.initRenderTarget=function(w){it.get(w).__webglFramebuffer===void 0&&ht.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ht.setTextureCube(w,0):w.isData3DTexture?ht.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ht.setTexture2DArray(w,0):ht.setTexture2D(w,0),Z.unbindTexture()},this.resetState=function(){T=0,P=0,R=null,Z.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const hr=new A,fa=new A,vh=n=>document.getElementById(n);let xs=!1,po=0,Xs=0,Aa=0;function Vu(n){n===0?xs=!xs:po=po===n?0:n}function T_(){xs=!1,po=Xs=Aa=0,hr.setScalar(0)}function Gu(){po=0}function A_(n){return n.position.sub(hr)}function R_(n){const t=+!!n.KeyX-+!!n.KeyZ;return{low:xs,side:t||po}}function C_(n,t,e,i,r){Xs=ke.damp(Xs,i.low?1:0,16,e),Aa=ke.damp(Aa,i.side,15,e);const s=n.position;s.y-=Xs*.82,hr.setScalar(0);for(let a=1;a<=12;a++){const c=Aa*a/12;if(fa.set(.77*c*Math.cos(t),Xs*.59*Math.abs(c),-.77*c*Math.sin(t)),fa.add(s),!r(fa,.13))break;hr.copy(fa).sub(s)}s.add(hr);const o=(hr.x*Math.cos(t)-hr.z*Math.sin(t))/.77;n.rotation.z-=o*.145,vh("stance").textContent=[xs?"CROUCHED":"",i.side?Math.abs(o)<.04?"BLOCKED":i.side<0?"LEAN LEFT":"LEAN RIGHT":""].filter(Boolean).join("  /  ");for(const[a,c]of[["duck",xs],["leftLean",i.side<0],["rightLean",i.side>0]])vh(a).setAttribute("aria-pressed",String(c))}function _h(n,t,e,i,r,s){const l={x:n.p.x,z:n.p.z,y:.5,steps:0,prev:null},u=[l],f=new Map,h=new A;function d(_,b){if(Math.abs(_)>21||Math.abs(b)>21)return null;const T=_+43*b;return f.has(T)||(h.set(l.x+_*.46,.5,l.z+b*.46),f.set(T,i(h,.405)?{x:h.x,z:h.z,i:_,j:b}:null)),f.get(T)}l.i=l.j=0,f.set(0,l);let g=null,x=-1/0;const m=n.p.x-t.x,p=n.p.z-t.z,v=Math.hypot(m,p)||1;for(let _=0;_<u.length;_++){const b=u[_];if(b.steps<21)for(let L=-1;L<=1;L++)for(let V=-1;V<=1;V++){const I=d(b.i+L,b.j+V);!I||I.steps!==void 0||L&&V&&(!d(b.i+L,b.j)||!d(b.i,b.j+V))||(I.steps=b.steps+1,I.prev=b,u.push(I))}if(b.steps<2||b.steps%2||!e&&b.steps>14)continue;const T=b.x-t.x,P=b.z-t.z,R=Math.hypot(T,P);if(R<2.7||R>13)continue;const S=(m*P-p*T)/(v*R);if(e&&Math.abs(S)<.42||!r(h.set(b.x,1.23,b.z),t))continue;const D=!r(h.set(b.x,.75,b.z),t);if(!e&&!D)continue;const N=s.some(L=>L!==n&&L.hp&&!L.drone&&Math.hypot((L.goal||L.p).x-b.x,(L.goal||L.p).z-b.z)<1.65),O=(e?Math.abs(S)*9+(S*n.bias>0?1:0):0)+(D?2:0)-b.steps*.165-Math.abs(R-5)*.29-(N?6:0);O>x&&(g=b,g.cover=D,x=O)}if(!g)return null;const M=[];for(let _=g;_.prev;_=_.prev)M.push(_);return{path:M,x:g.x,z:g.z,cover:g.cover,flank:e}}function P_(n,t){n.memory=0,n.lastSeen=new A,n.goal=null,n.bias=t%2?1:-1,n.flanker=t%2===1,n.wait=.35+.17*(t%3),n.hold=0,n.hidden=0}function L_(n,t,e,i,r,s,o,a){if(e||n.flinch>0){n.memory=6,n.lastSeen.copy(t);for(const u of r)u.drone||u===n||!u.hp||u.memory>3||n.p.distanceTo(u.p)>10||(u.memory=3.8,u.lastSeen.copy(t))}else n.memory=Math.max(0,n.memory-i);if(n.wait-=i,!n.memory||n.p.distanceTo(t)<1.85)return n.goal=null,!1;!n.goal&&n.wait<=0&&(n.goal=_h(n,n.lastSeen,n.flanker,s,o,r)||_h(n,n.lastSeen,!n.flanker,s,o,r),n.flanker=!n.flanker,n.bias*=-1,n.wait=1.45,n.hold=0,n.hidden=0,n.stuck=0);const c=n.goal;if(!c)return!1;const l=c.path.at(-1);if(l){const u=l.x-n.p.x,f=l.z-n.p.z,h=Math.hypot(u,f),d=Math.min(h,i*(c.flank?3.35:2.85)),g=n.p.x,x=n.p.z;h>.001&&a(n.p,u/h*d,f/h*d),h<=d+.002&&c.path.pop(),n.stuck=Math.hypot(n.p.x-g,n.p.z-x)<.001?n.stuck+i:0,n.stuck>.22&&(n.goal=null,n.wait=.55)}else n.hold||(n.hidden=c.cover?.94:0,n.timer=Math.min(n.timer,.55)),n.hold+=i,(n.hold>4.1||!e&&n.hold>1.7&&n.hidden<=0)&&(n.goal=null,n.wait=.23);return n.hidden=Math.max(0,n.hidden-i),!0}const Ra=[[34,0],[42,4],[50,14],[58,21],[74,21],[82,19],[90,11],[98,3],[106,0]];function ae(n){for(let t=1;t<Ra.length;t++){const[e,i]=Ra[t-1],[r,s]=Ra[t];if(n>=e&&n<=r)return i+(s-i)*(n-e)/(r-e)}return 0}function I_(n,t,e,i,r,s){const o=ae(e-s/2),a=ae(e+s/2);return new ne().set(i,0,a-o,n+(o+a)*.5,0,r,0,t,0,0,s,e,0,0,0,1)}function Id(n,t,e){let i=n-t/2;for(const[r]of Ra)r>i&&r<n+t/2&&(e((i+r)/2,r-i),i=r);e((i+n+t/2)/2,n+t/2-i)}function D_(n){for(const t of n.children){if(t.name==="wetRoad"||t.isGroup||t.isCamera)continue;if(t.isInstancedMesh){const i=new ne;for(let r=0;r<t.count;r++)t.getMatrixAt(r,i),i.elements[12]+=ae(i.elements[14]),t.setMatrixAt(r,i);continue}const e=t.position.z;if(!e&&t.geometry?.type==="TubeGeometry"){const i=t.geometry.attributes.position;for(let r=0;r<i.count;r++)i.setX(r,i.getX(r)+ae(i.getZ(r)));continue}if(!(e<34||e>106)){if(t.geometry?.type==="PlaneGeometry"){t.updateMatrix();const i=Math.abs(t.matrix.elements[2])*t.geometry.parameters.width/2;if(i>.1){const r=ae(e-i),s=ae(e+i);t.matrix.elements[0]+=t.matrix.elements[2]*(s-r)/(2*i),t.matrix.elements[12]+=(r+s)*.5,t.matrixAutoUpdate=!1;continue}}t.position.x+=ae(e)}}}function U_(n){const t=n.z,e=Math.max(30,t-10);return t>79?[ae(e),e,"Follow the market bend"]:t>56?[ae(e)-3.2,e,"Pass the cargo truck"]:[ae(e),e,"Follow the bend to Sanei"]}const sr=2238513,Fs=11711661,ha=659478;function N_(n,t){const e=document.createElement("canvas");e.width=512,e.height=256;const i=e.getContext("2d"),r="#"+n.toString(16).padStart(6,"0");i.fillStyle="#041117",i.fillRect(0,0,512,256),i.fillStyle=r,i.fillRect(0,0,512,5),i.font="bold 21px monospace",i.fillText("▲ SANEI    /   NODE   0"+t,18,34),i.font="13px monospace";for(let o=0;o<10;o++)i.fillStyle=o%3?"#95c9d2":r,i.fillText((1e3+o*123).toString(16).toUpperCase()+"  "+["SPECTRUM","LINK","SYNCH","BIOMETRIC"][o%4],18,64+18*o),i.fillRect(175,56+18*o,12+o*73%89,6);i.strokeStyle=r,i.lineWidth=3;for(let o=16;o<=80;o+=16)i.beginPath(),i.arc(385,132,o,o*.062,o*.062+4.8),i.stroke();for(let o=0;o<30;o++)i.fillRect(296+o*6,238,4,-4-o*13%18);const s=new Ki(e);return s.colorSpace=Ne,s.anisotropy=4,new oe({map:s})}function F_(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");return t.filter="blur(10px)",t.fillRect(16,22,96,84),new Ki(n)}const O_=new oe({map:F_(),transparent:!0,depthWrite:!1,opacity:.82});function Dd(n,t,e,i,r){const s=N_(i,e);function o(c,l,u,f,h,d){t.push(new Rn(new pe(c-f/2,l,u-d/2),new pe(c+f/2,l+h,u+d/2)))}function a(c,l,u,f){const h=(x,m,p,v,M,_,b,T=-1,P=!1)=>r(c+u*x,m,l+p,v,M,_,b,T,P);o(c,0,l,2.32,1.02,1.14),h(0,.48,0,2.21,.96,1.04,Fs,5),h(0,.98,0,2.38,.1,1.16,sr),h(0,1.036,0,2.37,.022,1.14,Fs),h(0,.098,0,2.29,.14,1.1,ha);for(let x=0;x<3;x++)h(.68,.29+.247*x,.53,.71,.226,.04,sr),h(.68,.33+.247*x,.56,.29,.028,.027,Fs);for(let x=0;x<8;x++)h(-.75,.23+x*.058,.531,.49,.024,.024,ha);h(-.78,.83,.54,.31,.037,.029,i,-1,!0),h(-.16,1.18,-.2,.067,.27,.085,sr),h(-.16,1.07,-.2,.49,.049,.23,sr),h(-.16,1.495,-.2,1.14,.601,.095,ha),o(c-u*.16,1.19,l-.2,1.14,.6,.1);const d=new vt(new Le(1.078,.536),s);d.position.set(c-u*.16,1.498,l-.149),n.add(d),h(-.16,1.07,.23,.79,.046,.26,ha);for(let x=0;x<5;x++)h(-.16,1.097,.14+.042*x,.74,.01,.028,5594725);h(.43,1.081,.24,.114,.069,.157,sr);for(let x=0;x<4;x++)h(.85,1.21,-.26+x*.097,.26,.33,.076,x%2?Fs:sr);f&&(h(0,1.41,-.538,2.32,1.02,.107,Fs,4),h(0,1.92,-.538,2.33,.033,.112,i,-1,!0),o(c,.94,l-.538,2.32,1,.13));const g=new vt(new Le(3.48,2.31),O_);g.rotation.x=-Math.PI/2,g.position.set(c,.024,l),n.add(g),r(c,3.91,l,2.61,.129,.43,sr),r(c,3.83,l,2.46,.028,.29,14413823,-1,!0),_e(n,c,3.79,l,3.18,.79,13036799).material.opacity=.33}if(e)for(let c of[-1,1])a(c*5.94,2.16+c*.41*(e%3-1),c,(e+c)%3!==0),a(c*5.94,-2.19+c*.55,c,e%2===0||c===1);else{a(8.75,-10,1,!0),a(6.89,-13.54,1,!1);for(let c of[-1,1])a(c*9.08,-20.12,c,!0),a(c*8.87,-23.35,c,!1),a(c*9.16,-30.46,c,!0),a(c*8.86,-36.64,c,!0)}}function Mh(n,t){const e=new he;Ut.add(e);const i={value:0},r=new an({transparent:!0,blending:hn,side:Fe,depthWrite:!1,uniforms:{time:i},vertexShader:`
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
 }`}),s=new Ri(1,48,24),o=s.attributes.position;for(let c=0;c<o.count;c++){const l=o.getX(c),u=.76+.38*l;o.setXYZ(c,l,.43*u*o.getY(c),.36*u*o.getZ(c))}s.computeVertexNormals(),e.add(new vt(s,r));function a(c){const l=new de;l.setAttribute("position",new zt(c.flat(),3)),l.setAttribute("uv",new zt(c.flatMap(([u,f])=>[u,f]),2)),l.setIndex([0,1,2,0,2,3]),l.computeVertexNormals(),e.add(new vt(l,r))}for(let c of[-1,1]){a([[-.76,0,0],[-1.48,c*.49,0],[-1.34,c*.19,0],[-1.18,0,0]]),a([[.4,0,c*.264],[.06,-.08,c*.32],[-.41,-.44,c*.61],[.14,-.3,c*.48]]);const l=new vt(new Ri(.059,10,8),new oe({color:1639944}));l.position.set(.755,.096,.253*c),e.add(l),_e(e,.76,.094,.314*c,.11,.11,16767888)}return a([[.43,.28,0],[-.12,.53,0],[-.66,.33,0],[-.58,.16,0]]),e.scale.setScalar(2.55),_e(e,0,0,0,3,1.65,16724753).material.opacity=.24,c=>{i.value=c,e.position.set(ae(n)+t*(2.8+1.45*Math.sin(c*.51)),7.9+.58*Math.sin(c*.86),n+1.5*Math.cos(c*.41)),e.rotation.set(.13*Math.cos(c),t>0?Math.PI+.38*Math.sin(c*.64):.38*Math.sin(c*.64),.17*Math.sin(c*.93))}}function B_(n){const t=[Mh(101,1),Mh(53,-1)];for(let e of[-1,1])for(let i=0;i<8;i++){const r=5+i*15,s=e*(13+i%3*2),o=26+i*13%22;n(s,o*.5,r,6,o,7,2636098,!1,4),n(s,o+2,r,1.8,4,2.3,3228499,!1,5),n(s,o+5,r,.12,7,.12,5333098),n(s,o+8.5,r,.19,.32,.19,16721945,!0);for(let a=0;a<8;a++)n(s-e*3.04,o-a*1.6,r,.085,.22,5.47,a%3?16763521:9563135,!0);for(let a of[8.46,14.53]){n(e*7.04,a,r,1.54,.17,6.2,3553604,!1,5);for(let c=-3;c<=3;c++)n(e*6.33,a+.55,r+c,.049,1.1,.05,7634304);for(let c=0;c<3;c++)n(e*6.33,a+.24+.39*c,r,.064,.043,6.12,7634304);n(e*6.35,a-.08,r,.09,.062,2.4,i%2?16734517:9563135,!0)}}return e=>t.forEach(i=>i(e))}const Ud=""+new URL("skyline-DIMqY45I.webp",import.meta.url).href,z_=""+new URL("advert-BbnsHMdX.webp",import.meta.url).href;function Wu(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new de;let l=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=n[h].attributes.position.count}c.setIndex(f)}for(const u in s){const f=yh(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][h]);const g=yh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function yh(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){const u=n[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new on(o,e,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const f=c/e;for(let h=0,d=u.count;h<d;h++)for(let g=0;g<e;g++){const x=u.getComponent(h,g);a.setComponent(h+f,g,x)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}const Os=new A;function In(n,t,e,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Os.copy(t),Os[i]=0,Os.normalize();const l=.5*o/(o+a),u=1-Os.angleTo(n)/c;return Math.sign(Os[e])===1?u*l:a/(o+a)+l+l*(1-u)}class Co extends Hn{constructor(t=1,e=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new A,l=new A,u=new A(t,e,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,x=new A,m=.5/o;for(let p=0,v=0;p<f.length;p+=3,v+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[p+0]=u.x*Math.sign(c.x)+l.x*s,f[p+1]=u.y*Math.sign(c.y)+l.y*s,f[p+2]=u.z*Math.sign(c.z)+l.z*s,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=In(x,l,"z","y",s,i),d[v+1]=1-In(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),d[v+0]=1-In(x,l,"z","y",s,i),d[v+1]=1-In(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),d[v+0]=1-In(x,l,"x","z",s,t),d[v+1]=In(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),d[v+0]=1-In(x,l,"x","z",s,t),d[v+1]=1-In(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),d[v+0]=1-In(x,l,"x","y",s,t),d[v+1]=1-In(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),d[v+0]=In(x,l,"x","y",s,t),d[v+1]=1-In(x,l,"y","x",s,e);break}}static fromJSON(t){return new Co(t.width,t.height,t.depth,t.segments,t.radius)}}const k_=new Co(1,1,1,1,.09),H_=new Xe(.5,.5,1,14).rotateX(Math.PI/2).toNonIndexed(),V_=new be({vertexColors:!0,metalness:.41,roughness:.44}),G_=new oe({vertexColors:!0});function We(n,t){const e=[[],[]];function i(a,c,l=!1){const u=new Bt(c),f=new Float32Array(a.attributes.position.count*3);for(let h=0;h<f.length;h+=3)u.toArray(f,h);a.setAttribute("color",new on(f,3)),e[+l].push(a)}function r(a,c,l,u,f,h,d,g=0,x=!1){i(k_.clone().scale(u,f,h).rotateZ(g).translate(a,c,l),d,x)}function s(a,c,l,u,f,h,d=!1){i(H_.clone().scale(u,u,f).translate(a,c,l),h,d)}function o(a,c,l,u=!1){const f=new Nu(a.map(h=>new A(...h)));i(new Ms(f,12,c,6).toNonIndexed(),l,u)}t(r,s,o),e.forEach((a,c)=>{a.length&&n.add(new vt(Wu(a),c?G_:V_))})}const Tn=2369588,Ze=11188928,rs=16755526,Ti=16725030,ni=9109480,W_=new Ao;function Nd(n){const t=W_.load(n);return t.colorSpace=Ne,t.anisotropy=4,t}function X_(){const n={value:0},t=new an({uniforms:{art:{value:Nd(z_)},clock:n},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D art;uniform float clock;
 void main(){
 float sweep=fract(v.y*.82-clock*.16);
 float flicker=.94+.06*sin(clock*8.)+.21*smoothstep(.945,1.,sweep);
 float rows=1.-.18*max(0.,sin(v.y*620.))*clamp(1.-fwidth(v.y)*130.,0.,1.);
 gl_FragColor=vec4(texture2D(art,v).rgb*rows*flicker*1.42,1.);
 }`});for(const[e,i,r,s,o]of[[-5.7,8.4,105,5.4,.62],[5.83,9,53,5.7,-.68],[5.3,13,-5.8,5,0]]){const a=new vt(new Le(s,s*1.5),t);a.position.set(e,i,r),a.rotation.y=o,Ut.add(a);const c=new vt(new Hn(s+.23,s*1.5+.23,.16),new be({color:Tn}));c.position.z=-.11,a.add(c),_e(a,0,0,.1,s*1.7,s*2,Ti).material.opacity=.22}return n}function q_(n,t,e){t(-16,9.6,1,50,12,Ze),t(-12.5,34.35,6.5,.7,10,Ze),t(-12.5,-15.75,6.5,.5,5,Ze),t(-9,-6.3,2,.6,4,Ze),t(-8.5,-14.95,1.1,1.9,4.5,Ze),n(-12.1,4.44,-11.1,7.8,.7,10.3,Ze,!1,1);for(let i=0;i<3;i++)n(-12,-.09,-7.8-i*3.2,8,.18,3.6,Ze,!1,2);n(-12.2,4.75,30,9,.42,8,Ze,!1,1);for(let i of[26.6,33.4])n(-7.12,2.3,i,.45,4.6,.31,Ze,!1,1),n(-6.87,2.2,i,.079,4.33,.14,ni,!0);e(-7,3.65,30,6.2,1,"SANEI    //    SERVICE","#8affe8",Math.PI/2),e(-5.25,2.94,31.9,3,1,"←  SERVICE","#8affe8",.3),n(-6.46,1.46,31.49,.12,2.91,.12,Tn),e(-12.51,2.45,33.8,5,1,"→  中央通り","#ffd9a6",Math.PI),e(-12.7,2.24,-15.46,4.61,1.05,"RECEPTION   →","#83ffd7"),e(-12.74,3.41,-5.51,5.21,.94,"搬入口   /   01","#8affe8"),n(-12.7,3.54,-5.75,5.7,1.33,.38,Tn);for(let i=0;i<6;i++){const r=26-i*6;n(-15.39,2.1,r,.16,4.2,5.8,13424336,!1,i%2?4:7),n(-15.24,2.98,r,.19,.114,4.6,i%2?ni:rs,!0),_e(Ut,-15.08,2.94,r,2,3,i%2?ni:rs).material.opacity=.39;for(let s=0;s<3;s++)n(-15.21+s*.25,3.5,r,.215,.212,6,Ze,!1,5);n(-11.4,5.2,r,8,.29,.29,Tn),i%2===0&&(t(-14.61,r,1.5,2,1.38,Ze,1),n(-14.61,1.22,r,1.51,.1,2.03,rs,!0))}for(let i of[20,9,-3])t(-10.57,i,1.79,2.3,2.24,Ze,7),n(-10.58,2.26,i,1.8,.05,2.37,ni,!0);for(let i of[17,1,-11])n(-12.7,3.81,i,3.1,.17,.58,Tn),n(-12.7,3.71,i,2.83,.07,.42,ni,!0),_e(Ut,-12.7,3.57,i,4,1,ni);for(let i=30;i>-12;i-=2)n(-12.7,.018,i,.086,.028,1.46,16761650)}function Y_(n,t,e){t(.4,64,2.86,6.52,2.64,Ze,1),n(.4,1.59,67.28,2.64,1.87,.11,Ze,!1,7),n(.4,.44,67.36,3,.24,.25,Tn),n(.4,2.68,64,3,.13,6.71,Ze,!1,5);for(let i of[-1,1]){n(.4+i*1.28,1.5,67.4,.083,1.73,.092,Ti,!0),_e(Ut,.4+i*1.28,.9,67.49,1.7,2,Ti);for(let r of[61.47,65.94,66.72]){const s=new vt(new Xe(.442,.442,.37,18),new be({color:1118482}));s.rotation.z=Math.PI/2,s.position.set(.4+i*1.405,.43,r),Ut.add(s)}n(.4+i*1.44,1.37,64,.056,.16,6.47,rs,!0)}e(.4,1.95,67.36,1.85,.51,"三栄   CARGO","#e6e2ca");for(let i of[-1,1])t(5.1*i,57,1.94,1.3,1.08,Ze,1),n(5.1*i,.91,57,1.97,.08,1.33,rs,!0)}function j_(n,t,e){for(let i of[-6.6,6.6])for(let r of[-18,-25])t(i,r,1.74,1.62,3.59,Ze,7),n(i,3.3,r,1.78,.058,1.69,Ti,!0);for(let i of[-4,-2,0])n(i,1.47,-11,.084,.74,.085,Tn),n(i,1.77,-11,.94,.56,.077,Tn),e(i,1.78,-10.948,.84,.36,"▲  SANEI","#c6e9ff");for(let i of[-3.5,1.5,6.35])n(i,.009,-32.5,.06,.018,9,ni,!0);for(let i of[-28,-32.8,-37])n(0,3.42,i,15.6,.24,.31,Ze,!1,5),n(0,3.29,i,14,.028,.059,ni,!0)}function Z_(n,t,e){K_(n,t,e),q_(n,t,e),Y_(n,t,e),j_(n,t,e);const i=B_(n),r=X_(),s=Nd(Ud);s.wrapS=io,s.repeat.x=2;const o=new vt(new Xe(116,116,146,96,1,!0),new oe({side:sn,map:s,fog:!1,color:12442341,depthWrite:!1}));o.scale.x=-1,o.renderOrder=-1,Ut.add(o);const a=[];for(let c=0;c<4;c++){const l=new he;We(l,u=>{u(0,0,0,3.2,.61,1.49,Tn),u(.14,.45,0,1.85,.52,1.29,2309451),u(-1.55,-.1,0,.25,.151,1.59,Ti,0,!0),u(1.6,-.03,0,.11,.18,1.38,ni,0,!0)}),_e(l,-1.74,-.08,0,2.4,.86,Ti),Ut.add(l),a.push(l)}return(c,l)=>{o.position.set(l.x,23,l.z),i(c),r.value=c,a.forEach((u,f)=>{const h=f%2?1:-1;u.position.set(((c*(7+f)+f*13)%52-26)*h,14+2*f+.42*Math.sin(c+f),[98,84,49,32][f]),u.position.x+=ae(u.position.z),u.rotation.y=h<0?Math.PI:0,u.visible=Math.abs(u.position.z-l.z)<57})}}function K_(n,t,e){const i=new nl(new Ri(1,20,18),new an({vertexShader:`varying vec2 st; varying vec3 tint;
 void main(){st=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st; varying vec3 tint;
 void main(){
 float rim=sin(3.14159*st.y);
 float rib=.73+.27*smoothstep(.06,.24,abs(fract(st.y*18.)-.5));
 gl_FragColor=vec4(tint*rim*rim*1.8*rib+vec3(.25,.047,.003)*pow(rim,9.),1.);
 }`}),48);let r=0;for(let s of[107,94,87,43]){const o=c=>4.37+.041*c*c,a=new wo(new pe(-7,o(7),s),new pe(0,2.36,s),new pe(7,o(7),s));Ut.add(new vt(new Ms(a,24,.026,5),new oe({color:658706})));for(let c=0;c<12;c++){const l=(c-5.5)*1.12,u=o(l)-.48;i.setMatrixAt(r,new ne().makeScale(.244,.353,.244).setPosition(l,u,s)),i.setColorAt(r++,new Bt(c%4===1?16760416:16727316)),n(l,u+.39,s,.061,.22,.061,Tn);for(let f of[-1,1])n(l,u+.32*f,s,.219,.083,.23,Tn);c%3===1&&(_e(Ut,l,u,s+.21,1.73,1.63,Ti).material.opacity=.37)}}Ut.add(i);for(let s of[-1,1]){t(s*5.25,37,.64,.68,6.4,9643802),n(s*5.25,1,37,.74,2,.78,Tn);for(let o of[1.85,4.4,5.8])n(s*5.25,o,37,.78,.09,.79,rs,!0);n(s*5.25,3.1,37.36,.048,2.42,.05,Ti,!0)}n(0,4.88,37,13,.35,.48,12398358),n(0,5.91,37,14,.46,.79,12398358),n(0,6.21,37,14.6,.22,.92,Tn),n(0,5.69,37.4,13.85,.05,.07,Ti,!0),e(0,5.39,37.5,3.7,1.16,"新宿   夜市","#ffb85e"),e(-5.64,3.32,33.69,3.1,.64,"←  搬入口   SERVICE","#80ffe6");for(let s of[2.88,3.75])n(-5.65,s,33.53,3.23,.066,.21,ni,!0)}class wr extends vt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new fn;const i=this,r=e.color!==void 0?new Bt(e.color):new Bt(8355711),s=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||wr.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,u=new Fi,f=new A,h=new A,d=new A,g=new ne,x=new A(0,0,-1),m=new xe,p=new A,v=new A,M=new xe,_=new ne,b=this.camera,T=new hi(s,o,{samples:l,type:vs}),P=new an({name:c.name!==void 0?c.name:"unspecified",uniforms:fd.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});P.uniforms.tDiffuse.value=T.texture,P.uniforms.color.value=r,P.uniforms.textureMatrix.value=_,this.material=P,this.onBeforeRender=function(R,S,y){if(h.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(y.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),p.subVectors(h,d),p.dot(f)>0===!0&&this.forceUpdate===!1)return;p.reflect(f).negate(),p.add(h),g.extractRotation(y.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),v.subVectors(h,x),v.reflect(f).negate(),v.add(h),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(f),b.lookAt(v),b.far=y.far,b.updateMatrixWorld(),b.projectionMatrix.copy(y.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(b.projectionMatrix),_.multiply(b.matrixWorldInverse),_.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(b.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const N=b.projectionMatrix;M.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],M.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],M.z=-1,M.w=(1+N.elements[10])/N.elements[14],m.multiplyScalar(2/m.dot(M)),N.elements[2]=m.x,N.elements[6]=m.y,N.elements[10]=m.z+1-a,N.elements[14]=m.w,i.visible=!1;const O=R.getRenderTarget(),L=R.xr.enabled,V=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(T),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(S,b),R.xr.enabled=L,R.shadowMap.autoUpdate=V,R.setRenderTarget(O);const I=y.viewport;I!==void 0&&R.state.viewport(I),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()}}}wr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Ha=3.2,Ca=4.4,$s=1.6;function $_(){const n=new be({color:16777215,roughness:.82,metalness:.04});return n.onBeforeCompile=t=>{t.uniforms.lightning={value:0},n.userData.shader=t,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
 float k=floor((y-${Ca.toFixed(2)})/${Ha.toFixed(2)}),vy=y-${Ca.toFixed(2)}-k*${Ha.toFixed(2)};
 float cu=floor(u/${$s.toFixed(2)}),hu=u-cu*${$s.toFixed(2)};
 float upper=step(${Ca.toFixed(2)},y);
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
totalEmissiveRadiance+=fGlow+fAlbedo*lightning*.9;`)},n}function Ss(n,t,e,i=!0){const r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);const s=new Ki(r);return i&&(s.colorSpace=Ne),s.anisotropy=4,s}const Pe=(()=>{let n=9;return()=>(n=n*16807%2147483647)/2147483647})();function Es(n,t,e,i=0){return n.position.set(t+ae(e),i,e),Ut.add(n),n}const J_=Ss(256,320,(n,t,e)=>{n.fillStyle="#d9d2c0",n.fillRect(0,0,t,e),n.fillStyle="#2a2826",n.font="bold 30px serif",n.fillText("新宿 NIGHT POST",12,38),n.fillRect(10,48,t-20,3);for(let r=0;r<3;r++)for(let s=0;s<20;s++)n.globalAlpha=.55,n.fillRect(12+r*80,64+s*12,62*(s%5===4?.5:1),5);n.globalAlpha=1,n.fillStyle="#57534c",n.fillRect(150,70,90,70);const i=n.createRadialGradient(t*.7,e*.8,10,t*.7,e*.8,200);i.addColorStop(0,"rgba(40,30,20,.45)"),i.addColorStop(1,"rgba(40,30,20,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)}),Fd=Ss(512,32,(n,t,e)=>{n.fillStyle="#f2c418",n.fillRect(0,0,t,e),n.fillStyle="#111";for(let i=-40;i<t;i+=64)n.beginPath(),n.moveTo(i,0),n.lineTo(i+24,0),n.lineTo(i+48,e),n.lineTo(i+24,e),n.fill()});Fd.wrapS=io;const Q_=Ss(256,64,(n,t,e)=>{n.fillStyle="#c9c4ba",n.fillRect(0,0,t,e),n.fillStyle="#e05a12";for(let i=-60;i<t;i+=56)n.beginPath(),n.moveTo(i,e),n.lineTo(i+28,e),n.lineTo(i+60,0),n.lineTo(i+32,0),n.fill()}),t2=Ss(128,128,(n,t,e)=>{n.fillStyle="#16130f",n.fillRect(0,0,t,e),n.strokeStyle="#5b5349",n.lineWidth=5,n.beginPath(),n.arc(64,64,60,0,7),n.stroke();for(let i=-4;i<=4;i++)n.fillStyle="#4a4239",n.fillRect(14,60+i*12,100,6)}),e2=Ss(64,128,(n,t,e)=>{const i=n.createRadialGradient(32,96,2,32,80,62);i.addColorStop(0,"rgba(255,250,220,1)"),i.addColorStop(.25,"rgba(255,190,70,.9)"),i.addColorStop(.6,"rgba(255,80,10,.45)"),i.addColorStop(1,"rgba(120,20,0,0)"),n.fillStyle=i,n.beginPath(),n.moveTo(32,0),n.quadraticCurveTo(64,70,52,110),n.quadraticCurveTo(32,128,12,110),n.quadraticCurveTo(0,70,32,0),n.fill()});function n2(){const n=new Iu(1,0),t=520,e=n.attributes.position;for(let c=0;c<e.count;c++)e.setXYZ(c,e.getX(c)*(1+Math.sin(c*3.1)*.2),e.getY(c)*(1+Math.cos(c*1.7)*.25),e.getZ(c));n.computeVertexNormals();const i=new nl(n,new be({color:16777215,roughness:.9,flatShading:!0}),t),r=new ne,s=new Kn,o=new kn,a=new Bt;for(let c=0;c<t;c++){const l=20+Pe()*104,u=Pe()<.5?-1:1,f=Pe()<.35,h=f?u*(4.6+Pe()*1.6):(Pe()-.5)*10.4,d=f?.05+Pe()*.16:.025+Pe()*.07;o.set(Pe()*6,Pe()*6,Pe()*6),s.setFromEuler(o),r.compose(new A(h,d*.5,l),s,new A(d*(1+Pe()),d*(.5+Pe()*.6),d*(1+Pe()))),i.setMatrixAt(c,r);const g=Pe()<.3;i.setColorAt(c,g?a.setRGB(.32+Pe()*.1,.13,.08):a.setScalar(.26+Pe()*.2))}i.frustumCulled=!1,Ut.add(i)}function i2(){const n=new be({map:J_,roughness:.55,transparent:!1,side:Fe});for(let t=0;t<46;t++){const e=22+Pe()*100,i=(Pe()-.5)*13,r=new vt(new Le(.42,.52),n);r.rotation.set(-Math.PI/2+(Pe()-.5)*.2,0,Pe()*6);const s=new he;s.add(r),r.position.y=.008+Pe()*.01,Es(s,i,e)}}function yi(n,t,e=0){const i=[[0,0],[.19,0],[.19,.03],[.16,.03],[.045,.72],[0,.74]].map(([c,l])=>new rt(c,l)),r=Ss(8,64,c=>{c.fillStyle="#ff5a14",c.fillRect(0,0,8,64),c.fillStyle="#e8ecea",c.fillRect(0,14,8,8),c.fillRect(0,30,8,7)}),s=new vt(new Ou(i,18),new be({map:r,roughness:.45,emissive:3804928})),o=new he;o.add(s);const a=new vt(new Hn(.42,.035,.42),new be({color:1776411}));return a.position.y=.017,o.add(a),o.rotation.set(e,Pe()*6,e?.3:0),e&&(o.position.y=.18),Es(o,n,t,e?.17:0)}function Bs(n,t,e,i,r=.95){const s=new A(n+ae(t),r,t),o=new A(e+ae(i),r,i),a=s.clone().lerp(o,.5);a.y-=.18;const c=new wo(s,a,o),l=c.getPoints(20),u=[],f=[],h=[],d=s.distanceTo(o);l.forEach((p,v)=>{const M=Math.sin(v*.9)*.012;u.push(p.x+M,p.y+.04,p.z,p.x-M,p.y-.04,p.z),f.push(v/20*d*2,1,v/20*d*2,0),v&&h.push(v*2-2,v*2-1,v*2,v*2-1,v*2+1,v*2)});const g=new de;g.setAttribute("position",new zt(u,3)),g.setAttribute("uv",new zt(f,2)),g.setIndex(h),g.computeVertexNormals();const x=new vt(g,new be({map:Fd,side:Fe,roughness:.4,emissive:2760704}));x.frustumCulled=!1;const m=new he;m.add(x),Ut.add(m);for(const p of[s,o]){const v=new vt(new Xe(.03,.035,r+.05,8),new be({color:3355184,metalness:.6,roughness:.4}));v.position.set(p.x,(r+.05)/2,p.z),m.add(v)}}function nc(n,t,e=0){const i=new Fu([[-.3,0],[.3,0],[.12,.2],[.1,.8],[-.1,.8],[-.12,.2]].map(u=>new rt(...u))),r=new rl(i,{depth:2,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1}).translate(0,0,-1),s=r.attributes.uv;for(let u=0;u<s.count;u++)s.setXY(u,s.getX(u)*.5+.5,s.getY(u)*1.25);const o=new vt(r,new be({map:Q_,roughness:.8})),a=new he;a.add(o),a.rotation.y=Math.PI/2+e,Es(a,n,t);const c=n+ae(t),l=new A(Math.abs(Math.cos(e))+.3,.8,Math.abs(Math.sin(e))+.3);Po.push(new Rn(new A(c-l.x,0,t-l.z),new A(c+l.x,.8,t+l.z)))}function r2(n,t,e){const i=new he,r=new Fu;[[-2.2,.32],[2.2,.32],[2.25,.72],[2.05,.86],[1.15,.94],[.55,1.38],[-.85,1.42],[-1.55,.98],[-2.2,.9],[-2.3,.6]].forEach(([x,m],p)=>p?r.lineTo(x,m):r.moveTo(x,m));const s=new rl(r,{depth:1.7,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:4}).translate(0,0,-.85),o=s.attributes.position;for(let x=0;x<o.count;x++){const m=o.getX(x);m>1.4&&(o.setY(x,o.getY(x)-(m-1.4)*.18+Math.sin(o.getZ(x)*9)*.03),o.setX(x,m-(m-1.4)*.25))}s.computeVertexNormals();const a=new be({color:7040624,metalness:.75,roughness:.32});i.add(new vt(s,a));const c=new be({color:461067,metalness:.9,roughness:.08});for(const x of[-1,1]){const m=new vt(new Le(1.95,.38),c);m.position.set(-.18,1.14,x*.94),m.rotation.y=x<0?Math.PI:0,i.add(m);for(const v of[-1.4,1.45]){const M=new vt(new Xe(.34,.34,.24,20),new be({color:855310,roughness:.9}));M.rotation.x=Math.PI/2,M.position.set(v,.34,x*.78),i.add(M);const _=new vt(new Xe(.2,.2,.25,12),new be({color:10133411,metalness:.9,roughness:.3}));_.rotation.x=Math.PI/2,_.position.copy(M.position),i.add(_)}const p=new vt(new Hn(.06,.12,.36),new oe({color:16718346}));p.position.set(-2.3,.76,x*.56),i.add(p),_e(i,-2.4,.76,x*.56,.9,.5,16722448).material.opacity=.6}const l=new vt(new Hn(.05,.1,.32),new oe({color:16773846}));l.position.set(1.85,.66,-.55),i.add(l),_e(i,1.95,.66,-.55,1.4,.8,16773324).material.opacity=.55,i.rotation.y=e,i.position.y=-.04,i.rotation.z=.03,Es(i,n,t);const u=n+ae(t),f=Math.abs(Math.cos(e)),h=Math.abs(Math.sin(e)),d=2.3*f+.9*h,g=2.3*h+.9*f;Po.push(new Rn(new A(u-d,0,t-g),new A(u+d,1.4,t+g)))}function Sh(n,t,e=!0){const i=Es(new he,n,t),r=new vt(new Xe(.3,.3,.9,18,1,!0),new be({color:4008478,metalness:.6,roughness:.7,side:Fe}));r.position.y=.45,i.add(r);const s=[],o=new el({map:e2,blending:hn,depthWrite:!1,transparent:!0});for(let d=0;d<7;d++){const g=new wu(o.clone());i.add(g),s.push(g)}const a=new Ro(16742954,e?26:0,9);a.position.y=1.4,e&&i.add(a);const c=60,l=new Float32Array(c*3),u=Array.from({length:c},()=>[Pe(),Pe(),Pe()]),f=new de;f.setAttribute("position",new on(l,3));const h=new Au(f,new il({color:16752704,size:.05,blending:hn,transparent:!0,depthWrite:!1}));return h.frustumCulled=!1,i.add(h),d=>{s.forEach((g,x)=>{const m=(d*1.6+x/7)%1;g.position.set(Math.sin(x*2.3+d*3)*.12,.9+m*.9,Math.cos(x*1.7+d*2.6)*.12);const p=(1-m)*.75+.2;g.scale.set(p*.7,p,1),g.material.opacity=Math.sin(m*Math.PI)*.95}),a.intensity=22+6*Math.sin(d*17)+4*Math.sin(d*31),u.forEach(([g,x,m],p)=>{const v=(d*(.25+m*.3)+g)%1;l[p*3]=Math.sin(x*40+d*(1+m))*.4*v,l[p*3+1]=1+v*4.5,l[p*3+2]=Math.cos(g*40+d)*.4*v}),f.attributes.position.needsUpdate=!0}}const Od=[[-1.5,111],[2.1,93],[-2.4,73],[1.4,47],[-1.2,28]];let Bd=[];function s2(){n2(),i2();const n=new be({map:t2,roughness:.5,metalness:.5});for(const[t,e]of Od){const i=new vt(new bo(.42,24),n);i.rotation.x=-Math.PI/2;const r=new he;r.add(i),i.position.y=.012,Es(r,t,e)}r2(3.7,103.5,.42),yi(1.6,101.6),yi(2.1,106.8,1.35),yi(-4.9,96),yi(-4.4,95.2),yi(4.6,78,1.4),yi(-.4,86.5),yi(4.8,40),yi(4.3,41.4),yi(-4.8,30.5),nc(-3.4,89,.15),nc(-1.2,88.6,-.05),nc(3.9,44,.5),Bs(5.6,108,5.7,115.5),Bs(5.7,115.5,5.6,121),Bs(-5.6,82,-5.6,88),Bs(-5.6,88,-5.4,93.5),Bs(-3.4,89,-1.2,88.6,.86),Bd=[Sh(-4.9,84.2),Sh(4.7,52,!1)]}function o2(n,t){Bd.forEach(e=>e(n))}const a2=""+new URL("surfaces-CID2gnXC.png",import.meta.url).href,l2=""+new URL("detail-u0zd7Gj5.png",import.meta.url).href,c2=""+new URL("market-DRZ64UfT.webp",import.meta.url).href,pe=A,Ut=new Eo,Po=[],zd=$_();function Eh(n){const t=new Ao().load(n,()=>e.forEach(i=>i.needsUpdate=!0));t.colorSpace=Ne;const e=[0,1,2,3].map(i=>{const r=t.clone();return r.repeat.set(.486,.486),r.offset.set(i%2*.5+.007,i<2?.507:.007),r.anisotropy=4,r});return e}const Va=[...Eh(a2),...Eh(l2)],u2=new Co(1,1,1,2,.11),kd=new Hn,Pa=new Map;function Ei(n,t,e,i,r,s,o,a,c=!1,l=-1){const u=l===10?zd:c?new oe({color:a}):new be({color:a,map:Va[l]||null,bumpMap:Va[l]||null,bumpScale:l===2?.012:.026,roughness:l===5?.39:.64,metalness:.19}),f=new vt(n===Ut?kd:u2,u);return f.position.set(t,e,i),f.scale.set(r,s,o),n.add(f),f}function st(n,t,e,i,r,s,o=2438208,a=!1,c=-1){const l=o+":"+a+":"+c;Pa.has(l)||Pa.set(l,[]),Id(e,s,(u,f)=>Pa.get(l).push([n,t,u,i,r,f,o,a,c]))}function al(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);const r=new Ki(i);return r.colorSpace=Ne,r}const f2=al(128,128,n=>{const t=n.createRadialGradient(64,64,0,64,64,64);for(const[e,i]of[[0,1],[.12,.6],[.4,.19],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+i+")");n.fillStyle=t,n.fillRect(0,0,128,128)});function _e(n,t,e,i,r,s,o){const a=new wu(new el({map:f2,color:o,blending:hn,depthWrite:!1,transparent:!0,opacity:.8}));return a.position.set(t,e,i),a.scale.set(r,s,1),n.add(a),a}function mo(n,t,e,i=7){n.save(),n.lineJoin=n.lineCap="round",n.strokeStyle=e,n.shadowColor=e,n.shadowBlur=i*4,n.lineWidth=i,t(n),t(n),n.shadowBlur=0,n.strokeStyle="rgba(255,255,255,.82)",n.lineWidth=i*.34,t(n),n.restore()}function ii(n,t,e,i,r,s,o="#ff4433",a=0){const c=al(768,192,(u,f,h)=>{u.fillStyle="#05080b",u.fillRect(0,0,f,h),mo(u,d=>d.strokeRect(9,9,f-18,h-18),o,4),u.textAlign="center",u.font="bold 104px sans-serif",mo(u,d=>d.strokeText(s,f/2,132,f-70),o,5)}),l=new vt(new Le(i,r),new oe({map:c,side:Fe}));l.position.set(n,t,e),l.rotation.y=a,Ut.add(l)}const rn=16721686,gn=9632511,Te=1647402;function On(n,t,e,i,r=40){const s=new Ro(i,r,11);s.position.set(n,t,e),Ut.add(s)}function Ke(n,t,e,i,r,s,o=0){st(n,r/2,t,e,r,i,s,!1,o),Id(t,i,(a,c)=>{const l=Math.max(1,Math.ceil(Math.abs(ae(a+c/2)-ae(a-c/2))/.55));for(let u=0;u<l;u++){const f=a-c/2+u*c/l,h=f+c/l;Po.push(new Rn(new pe(n+Math.min(ae(f),ae(h))-e/2,0,f),new pe(n+Math.max(ae(f),ae(h))+e/2,r,h)))}})}const Hd={value:0};function h2(){const n=wr.ReflectorShader,t=new wr(new Le(80,144),{textureWidth:832,textureHeight:480,multisample:0,shader:{...n,uniforms:{...n.uniforms,time:Hd},vertexShader:`varying vec2 p;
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
 `)}});t.name="wetRoad",t.position.z=66,t.rotation.x=-Math.PI/2,Ut.add(t)}const bn=new he,Bn=16768940,bh=14351103,le=12042177;function d2(n,t,e,i){const r=al(160,768,o=>{o.fillStyle="#0b080a",o.fillRect(0,0,160,768),mo(o,a=>a.strokeRect(10,10,140,748),i,5),o.font="bold 112px sans-serif",o.textAlign="center",o.textBaseline="middle",Array.from(e).forEach((a,c)=>mo(o,l=>l.strokeText(a,80,60+(c+.5)*640/e.length),i,6))});st(n,4.45,t,.96,4.6,.25,Te);const s=new vt(new Le(.94,4.58),new oe({map:r}));s.position.set(n,4.45,t+.13),Ut.add(s),_e(Ut,n,4.4,t+.2,2.8,7,i).material.opacity=.38}function p2(){const n=new Ao().load(c2);n.colorSpace=Ne;const t=[0,1,2,3].map(r=>{const s=new Le(7.04,2.72),o=s.getAttribute("uv");for(let a=0;a<o.count;a++)o.setY(a,.753-r*.25+o.getY(a)*.243);return new vt(s,new oe({map:n,color:13815504}))}),e=["大衆酒場   •   YOKOCHO","自動販売機   /   24H","コンビニ   •   MARKET","義体クリニック   +   NEO"],i=[16738857,13495039,6422508,16723824];for(let r of[-1,1]){for(let s=4;s<16;s++){if(s===9||s===6||s===4&&r<0)continue;const o=-2+s*8,a=(s+(r>0?1:3))%4,c=t[a].clone();if(c.position.set(r*7.64,1.49,o),c.rotation.y=-r*Math.PI/2,Ut.add(c),st(r*7.73,1.55,o,.165,3.1,7.3,Te),st(r*7.19,2.94,o,.96,.18,7,Te),st(r*6.76,2.82,o,.04,.064,6.82,i[a],!0),st(r*7.42,.13,o,.79,.23,7.42,le,!1,0),ii(r*7.41,3.42,o,6.47,.66,e[a],"#fff0ce",-r*Math.PI/2),a===0)for(let l=-3;l<=3;l++){const u=new vt(new Ri(1,12,9),new oe({color:l%2?16533788:Bn}));u.scale.set(.159,.235,.159),u.position.set(r*6.77,2.55,o+l*.92),Ut.add(u),st(r*6.77,2.32,o+l*.92,.127,.047,.127,Te)}}for(let s of[34,67,74,99]){Ke(r*5.96,s,.66,.81,7.42,le,0);for(let o=.4;o<1.6;o+=.41)st(r*5.96,o,s,.7,.17,.84,16756530);st(r*5.96,6.24,s,.77,.14,.89,gn,!0)}}for(let r of[-1,1]){st(r*5.39,.012,70,.049,.012,74,15903814,!1,0);for(let s=36;s<=104;s+=4)st(r*5.38,.026,s,.112,.025,.22,16760922,!0),st(r*5.2,.015,s,.16,.024,1.08,Te,!1,5)}for(let r=26;r<122;r+=5)st(0,.012,r,.115,.018,2.33,le,!1,0);for(let r of[34,99])st(0,7.42,r,14,1.03,.68,Te),st(0,6.86,r,10,.069,.42,gn,!0),ii(0,7.42,r+.39,8,.96,r===34?"↑   SANEI   /   40 m":"新宿中央駅    SHINJUKU   ↗","#ccfff5");st(0,7.32,70,23,.91,6.89,le,!1,0);for(let r of[66.8,73.2])st(0,7.49,r,23,.62,1.16,le,!1,5),st(0,7.57,r,21,.052,1.19,rn,!0);for(let r=-6;r<=6;r+=2)st(r,6.79,70,.33,.42,6.55,Te);for(let r of[-3,3])st(r,6.5,70,.17,.19,6.4,Bn,!0)}function m2(){p2();for(let n of[-1,1]){n>0?Ke(n*8.8,59,2,130,16,16777215,10):(Ke(-8.8,10,2,32,16,16777215,10),Ke(-8.8,79,2,90,16,16777215,10),st(-8.8,11,30,2,12,8,16777215,!1,10));for(let t=0;t<16;t++){const e=-2+t*8,i=t%2===+(n>0)?rn:gn;if(t===4&&n<0)continue;t===11||t===12||t===10||t===6?st(n*8.8,10,8*t-2,2.1,13,7.9,16777215,!1,10):st(n*8.6,19,e,2,10+t*3%17,7.9,16777215,!1,10);const r=t>=4&&t%2!==+(n>0)&&t!==9;for(let s=0;s<4;s++){const o=Ca+s*Ha;for(let a=-2;a<=2;a++){const c=(Math.floor((e+a*$s)/$s)+.5)*$s;!r&&Math.random()<.3&&(st(n*7.58,o+.42,c,.36,.44,.68,8226185,!1,5),st(n*7.39,o+.42,c,.02,.3,.3,1777958),st(n*7.71,o+.18,c,.16,.035,.6,Te))}if(r){st(n*7.15,o+.04,e,1.2,.06,4.2,1711392),st(n*6.58,o+1.04,e,.05,.05,4.2,1711392),st(n*6.58,o+.55,e,.03,.03,4.2,1711392);for(let a=-2;a<=2;a++)st(n*6.58,o+.52,e+a*1.02,.05,1.02,.05,1711392);if(s<3)for(let a=0;a<11;a++)st(n*7.2,o+.1+a*Ha/11,e-1.75+a*.32,.9,.035,.24,2106408)}}for(const s of[-3.92,3.92])st(n*7.68,9.5,e+s,.13,19,.13,2830388,!1,5);(t<4||t===9||t===6)&&st(n*7.74,1.55,e,.25,3.1,6.7,11974335,!1,6);for(let s of[-1,1])st(n*7.44,1.5,e+s*3.25,.42,3.04,.16,le,!1,5),st(n*7.27,.17,e+s*3.25,.3,.33,.36,16625722,!1,1);st(n*7.4,2,e+2.89,.32,1.33,.62,le,!1,7),st(n*7.23,2.45,e+2.89,.02,.042,.16,Bn,!0);for(let s=0;s<3;s++){st(n*(7.21-s*.21),4.66,e,.123,.16,7.98,le,!1,5);for(let o of[-2,2])st(n*(7.21-s*.21),4.66,e+o,.155,.204,.075,Te)}st(n*7.15,3.95,e,1.45,.28,7.6,Te),st(n*6.48,3.83,e,.075,.06,7.3,i,!0);for(let s of[3.47,3.68])st(n*7.46,4.5,e+s,.18,9,.16,le,!1,1);if((t<4||t===9||t===6)&&ii(n*7.46,3.48,e,6.5,.69,["焼肉  •  SUMI","夜市  NIGHT MARKET","電器  DENKI","居酒屋  KAZE"][t%4],i===rn?"#ff6547":"#ffdfa0",-n*Math.PI/2),(t<4||t%2===+(n>0))&&d2(n*6.36,e-2,["三栄研究所","ラーメン","居酒屋","カラオケ","東京電機","焼き鳥","中央通り","薬局"][t%4+(n>0?4:0)],i===rn?"#ff351b":"#90edff"),n===1&&t!==9)for(let s=0;s<4;s++){const o=new wo(new pe(-8,9+s*.35,e),new pe(0,4.5+s*.7,e+1+s*.7),new pe(8,10,e-1));Ut.add(new vt(new Ms(o,16,.025,5),new oe({color:329996})))}if(t%2===0)for(let s=0;s<3;s++){const o=e+s*.7;st(n*6.32,.47,o,.17,.94,.17,Te),st(n*6.32,.79,o,.18,.064,.18,Bn,!0)}}st(n*5.63,.013,59,.12,.023,130,11121323)}for(let n of[1,19,42,76,109])for(let t=-5;t<=5;t++)st(t,.012,n,.53,.017,3,le,!1,0);Ke(0,124,17,1,6,le,1);for(let[n,t]of[[-4,14],[3.9,6],[-3,-1],[4.3,21]]){Ke(n,t,2.85,1.08,1.18,le,1);for(let e of[-1,1])st(n+1.15*e,.61,t,.18,1.27,1.14,Te),st(n+.84*e,.89,t,.38,.095,1.11,Bn,!0);for(let e=0;e<5;e++)st(n,.26+e*.066,t,1.33,.033,1.1,Te)}On(-5,3,12,rn,72),On(5,3,5,gn,48),On(5,3,19,rn,70)}function ic(n,t,e,i){for(const r of[-1,1]){const s=t+r*1.65,o=(n===-6?8.4:12.4)*r;Ke((s+o)/2,n,Math.abs(o-s),.55,4.6,le);const a=Math.max(1,Math.round(Math.abs(o-s)/3.7)),c=Math.abs(o-s)/a;for(let l=0;l<a;l++){const u=s+r*c*(l+.5);st(u,2.15,n+.282,c-.03,4.29,.017,le,!1,l===0?4:0),st(u+r*c*.5,2.12,n+.29,.048,4.22,.046,Te)}st(s,1.7,n,.26,3.4,.87,le,!1,5),st(s+r*.47,1.62,n+.32,.6,1.04,.18,15001322,!1,7),st(s+r*.47,1.36,n+.42,.25,.053,.04,i,!0);for(let l=0;l<5;l++)st(s,.27+l*.15,n+.458,.23,.069,.032,l%2?15707447:Te);st(s,1.72,n+.45,.052,3,.05,i,!0),st((s+o)/2,1.05,n,Math.abs(o-s),.22,.6,8594204),st((s+o)/2,.16,n,Math.abs(o-s),.3,.63,Te)}st(t,3.92,n,3.52,1.37,.76,le,!1,1),st(t,3.21,n,3.27,.06,.7,i,!0),ii(t,3.81,n+.4,3.36,.84,e,"#ffe3ad"),_e(Ut,t,3.17,n+.56,5,1.42,i)}function g2(){ic(-6,0,"01   入口   ENTRY",bh);for(let n=0;n<10;n++){const t=(n-4.5)*3.4,e=47-Math.abs(n-4.5)*5;st(t,4.5+e/2,-17,3.39,e,21,le,!1,0),st(t+1.64,4.5+e/2,-6.34,.25,e,.71,Te);for(let i=10;i<e+3;i+=2.25){st(t,i,-6.46,3.16,1.23,.15,Te);for(let r=-2;r<=2;r++)Math.random()<.52&&st(t+r*.57,i,-6.34,.45,.93,.11,9943739,!0)}st(t,e+4.6,-6.45,.18,.32,.18,rn,!0),_e(Ut,t,e+4.7,-6,2,2,rn)}st(0,7.36,-6.14,16,4,.68,Te),ii(0,7.35,-5.78,14.7,3.34,"▲  SANEI   LABS","#c8ffff");for(let n of[-1,1]){st(n*6.9,4,-5.72,.16,8,.3,rn,!0),_e(Ut,n*6.9,4,-5.44,2.5,9,rn),n>0?(Ke(12.3,-24,.8,36,4.6,le),Ke(10,-6,4,.55,4.6,le)):(Ke(-12.3,-29,.8,26,4.6,le),Ke(-8.3,-15,.8,2,4.6,le),Ke(-8.3,-8,.8,4,4.6,le));for(let t=0;t<9;t++){if(n<0&&t===1)continue;const e=-8-t*4,i=n>0||e<-16?4:0;if(st(n*i+n*7.86,2,e,.17,4.2,3.97,13488590,!1,t%3===0?0:4),(t+n)%3===0){st(n*i+n*7.62,2.19,e,.29,2.07,1.68,le,!1,7);for(let r=0;r<4;r++)st(n*i+n*7.59,3.58,e-.54+r*.31,.14,.87,.13,le,!1,5),st(n*i+n*7.45,1.39,e-.54+r*.31,.045,.047,.068,r%2?rn:gn,!0)}st(n*i+n*7.68,.48,e,.16,.052,4,Te),st(n*i+n*7.66,3.48,e,.21,.26,4,le,!1,5),st(n*i+n*7.74,1,e,.12,.19,4,9122083),st(n*i+n*7.69,.2,e,.22,.4,4,Te),st(n*i+n*7.66,2,e-2,.24,4,.11,Te);for(let r=0;r<3;r++)st(n*(5.7+r*.38),3.85,e,.24,.31,4,r===1?8726553:Te)}}for(let n=-1;n<5;n++)for(let t=0;t<9;t++)n===-1&&t<2||(st(-6+n*4,-.1,-8-t*4,4,.2,4,15393496,!1,2),st(-6+n*4,4.32,-8-t*4,4,.3,4,le,!1,1));for(let n=-7;n>-42;n-=4){st(0,3.99,n,24,.13,.22,Te);for(let t of n===-15?[-3]:[-3,3]){const e=n<-27?gn:n<-15?rn:Bn;st(t,3.8,n,2.65,.15,.6,Te),st(t,3.7,n,2.35,.068,.4,e,!0),_e(Ut,t,3.64,n,4,1.1,e).material.opacity=.54}}ic(-16,4,"02   研究   LAB",rn),ic(-27,-3.5,"03   LIFTS",gn),Ke(0,-42,24,.6,4.5,le,1),Ke(-2,-11,6,1.28,1.12,le,1),ii(-2,.65,-10.34,3.24,.73,"受付    RECEPTION","#dddac3"),ii(-1,2.28,-15.69,5,1.12,"RESEARCH   →","#ffcb89"),ii(2,2.18,-26.68,5.2,1.16,"←   LIFTS  03","#96fdff");for(let n of[-5,0,5]){Ke(n,-21.5,2.96,1.65,1.09,le),st(n,1.11,-21.5,3.1,.13,1.8,Te);for(let t=-1;t<=1;t++)st(n+t,1.53,-21.7,.69,.48,.27,Te),st(n+t,1.53,-21.54,.56,.38,.07,le,!1,3),st(n+t,1.39,-21.49,.42,.025,.04,gn,!0)}for(let n of[-6,-1,4])for(let t of[-31,-35]){Ke(n,t,2.4,1.56,3.21,le,1);for(let e of[-1,1])for(let i=0;i<2;i++){st(n,.8+1.55*i,t+e*.793,2.3,1.52,.039,le,!1,3);for(let r=0;r<8;r++)st(n-1+.31*r,.32+1.55*i,t+e*.826,.065,.034,.034,r%3?gn:rn,!0)}st(n,3.13,t,2.42,.048,1.67,gn,!0)}On(0,3,-6,bh,56),On(3,3,-13,Bn,42),On(1,3,-19,rn,68),On(-4,2.7,-25,rn,44),On(-3,3,-30,gn,52),On(2,3,-39,Bn,53),Ke(2,-39.8,1.6,1.25,1.07,le,1),st(2,1.08,-39.8,1.62,.04,1.27,Bn,!0),ii(2,2.43,-41.65,4.4,1.05,"↑    LIFT   01F","#ffd882");for(let n of[-12,-23,-32,-39])for(let t=0;t<3;t++){const e=new Nu([new pe(-7,3.77,n),new pe(-4,3.16+t*.13,n+.5),new pe(0,3.91,n+.4),new pe(5,3.21+t*.16,n),new pe(7,3.72,n)]);Ut.add(new vt(new Ms(e,24,.034,6),new be({color:t===1?7480088:1512987})))}bn.visible=!1,Ut.add(bn),Ei(bn,0,0,0,.48,.48,.075,1319964),Ei(bn,0,0,.046,.26,.26,.035,16757035,!0);for(let n=-3;n<=3;n++)for(let t of[-1,1])Ei(bn,n*.062,.26*t,0,.022,.1,.022,Bn,!0),Ei(bn,.26*t,n*.062,0,.1,.022,.022,Bn,!0);_e(bn,0,0,.09,1.8,1.8,16753960)}const x2={bowl:n=>{n.beginPath(),n.moveTo(40,120),n.quadraticCurveTo(128,250,216,120),n.closePath(),n.moveTo(70,60),n.lineTo(150,110),n.moveTo(100,40),n.lineTo(170,105),n.moveTo(90,200),n.lineTo(166,200)},eye:n=>{n.beginPath(),n.moveTo(24,128),n.quadraticCurveTo(128,30,232,128),n.quadraticCurveTo(128,226,24,128),n.moveTo(168,128),n.arc(128,128,40,0,7),n.moveTo(140,128),n.arc(128,128,12,0,7);for(let t=0;t<5;t++)n.moveTo(60+t*34,62-(t%4?6:0)),n.lineTo(52+t*38,30)},cat:n=>{n.beginPath(),n.moveTo(50,90),n.lineTo(70,30),n.lineTo(105,72),n.quadraticCurveTo(128,66,151,72),n.lineTo(186,30),n.lineTo(206,90),n.quadraticCurveTo(230,200,128,214),n.quadraticCurveTo(26,200,50,90),n.moveTo(110,120),n.arc(98,120,12,0,7),n.moveTo(170,120),n.arc(158,120,12,0,7),n.moveTo(112,160),n.quadraticCurveTo(128,176,144,160),n.moveTo(40,150),n.lineTo(90,156),n.moveTo(216,150),n.lineTo(166,156)},koi:n=>{n.beginPath(),n.moveTo(30,128),n.quadraticCurveTo(110,50,190,118),n.lineTo(232,80),n.lineTo(222,128),n.lineTo(232,176),n.lineTo(190,138),n.quadraticCurveTo(110,206,30,128),n.moveTo(74,118),n.arc(68,118,6,0,7),n.moveTo(110,80),n.quadraticCurveTo(130,128,110,176)},sake:n=>{n.beginPath(),n.moveTo(108,20),n.lineTo(148,20),n.lineTo(148,70),n.quadraticCurveTo(196,100,196,150),n.lineTo(196,236),n.lineTo(60,236),n.lineTo(60,150),n.quadraticCurveTo(60,100,108,70),n.closePath(),n.moveTo(80,140),n.lineTo(176,140),n.lineTo(176,200),n.lineTo(80,200),n.closePath()},arrows:n=>{n.beginPath();for(let t=0;t<3;t++)n.moveTo(60,60+t*58),n.lineTo(128,100+t*58),n.lineTo(196,60+t*58)}};function v2(n,t,e,i,r,s,o=1.6){const a=al(256,256,l=>mo(l,x2[i],r,9)),c=new vt(new Le(o,o),new oe({map:a,transparent:!0,blending:hn,depthWrite:!1,side:Fe}));c.position.set(n,t,e),c.rotation.y=s,Ut.add(c),_e(Ut,n,t,e,o*2.2,o*2.2,new Bt(r).getHex()).material.opacity=.32}function _2(){const n=["bowl","eye","cat","koi","sake","arrows"],t=["#ffb340","#ff4fd8","#ff5ad2","#ff6a3a","#5ff0ff","#ffd060"];let e=0;for(const i of[-1,1])for(let r=1;r<16;r+=2){const s=-2+r*8+(i>0?3:-1);if(s<22)continue;const o=e++%n.length;v2(i*7.45,6.6+r%3*1.4,s,n[o],t[(o+r)%t.length],-i*Math.PI/2,1.5+r%2*.4)}}function M2(){Ut.background=new Bt(1908777),Ut.fog=new tl(2500659,.017),Ut.add(new wd(13161727,6967368,.62));const n=new Hm(11850985,1.05);n.position.set(8,25,10),Ut.add(n),h2(),m2(),g2(),Dd(Ut,Po,0,gn,(e,i,r,s,o,a,c,l=-1,u=!1)=>st(e,i,r,s,o,a,c,u,l)),On(8,3,-11,gn,36),On(-8,3,-21,Bn,28),On(8,3,-33,gn,26);const t=Z_(st,Ke,ii);s2(),_2(),D_(Ut);for(const e of Pa.values()){const i=Ei(Ut,...e[0]);Ut.remove(i);const r=new nl(kd,i.material,e.length);e.forEach(([s,o,a,c,l,u],f)=>r.setMatrixAt(f,I_(s,o,a,c,l,u))),Ut.add(r)}return t}const da=document.getElementById("slow"),ri={left:0,cool:0,clock:0,mix:0},ll=[],y2=new pe(0,0,1),rc=new So,qs=new pe;function S2(){Object.assign(ri,{left:0,cool:0,clock:0,mix:0});for(const n of ll)n.removeFromParent(),n.visible=!1}function E2(){return ri.cool>0?!1:(ri.left=4,ri.cool=12,!0)}function b2(n,t){const e=ri,i=Math.min(n,e.left);e.left=Math.max(0,e.left-n),e.cool=Math.max(0,e.cool-n),e.mix=ke.damp(e.mix,e.left?1:0,12,n);const r=t?"RB / R1":matchMedia("(pointer:coarse)").matches?"":"B",s=(r?r+"  ":"")+(e.left?"SLOW "+e.left.toFixed(1)+"s":"BULLET TIME"+(e.cool?" "+Math.ceil(e.cool)+"s":""));da.textContent!==s&&(da.textContent=s),da.classList.toggle("engaged",!!e.left),da.style.setProperty("--meter",100*(e.left?e.left/4:1-e.cool/8)+"%");const o=n-.75*i;return e.clock+=o,o}function w2(){const n=new he,t=new vt(new Xe(.018,.004,.65,7).rotateX(Math.PI/2),new oe({color:16732181}));t.position.z=-.325,n.add(t);const e=new vt(new Ri(.035,8,6),new oe({color:16773053}));return n.add(e),_e(n,0,0,0,.54,.54,16729364),ll.push(n),n}function wh(n,t,e){const i=ll.find(r=>!r.visible)||w2();n.add(i),i.visible=!0,i.position.copy((t.drone?t.aura:t.pulse).getWorldPosition(qs)),n.worldToLocal(i.position),i.dir=new pe().subVectors(e,i.position).normalize(),i.quaternion.setFromUnitVectors(y2,i.dir),i.damage=t.drone?6:9,i.life=1.25}function T2(n,t,e){let i=0;for(const r of ll){if(!r.visible)continue;rc.set(r.position,r.dir);const s=n*26;let o=s;for(const c of e){if(c.containsPoint(r.position)){o=0;break}rc.intersectBox(c,qs)&&(o=Math.min(o,qs.distanceTo(r.position)))}const a=ke.clamp(qs.subVectors(t,r.position).dot(r.dir),0,o);rc.at(a,qs).distanceToSquared(t)<.32**2&&o>0?(i+=r.damage,r.visible=!1):o<s||(r.life-=n)<=0?r.visible=!1:r.position.addScaledVector(r.dir,s)}return i}const zi=28,dr=22,sc=7,La=11,mn=n=>document.getElementById(n),cl=new A,ru=new hi(1,1,{depthBuffer:!1}),su=new Eo,A2=new oe({color:16777215,side:Fe,depthTest:!1}),oc=new WeakMap,Ga=new Set,pr=mn("analysis"),Nt=pr.getContext("2d");let Wa=-1/0;const Qr={scan:{value:0},reach:{value:0},thermal:{value:ru.texture},depthFrame:{value:null},unproject:{value:new ne},source:{value:cl}},R2=`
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
 }`;function C2(){Ga.clear(),Wa=-1/0,Qr.scan.value=0,pr.hidden=mn("intel").hidden=!0}function P2(n,t){return n-Wa<La?!1:(Wa=n,Ga.clear(),t.getWorldPosition(cl),!0)}function L2(n){if(!oc.has(n)){const t=new he;n.g.traverse(e=>{if(!e.isMesh||e.material.transparent)return;const i=new vt(e.geometry,A2);i.matrixAutoUpdate=i.matrixWorldAutoUpdate=!1,i.matrixWorld=e.matrixWorld,t.add(i)}),oc.set(n,t)}su.add(oc.get(n))}function Th(n,t,e,i){if(n.applyMatrix4(t.matrixWorldInverse),n.z>=0)return[n.x>=0?e+1:-1,i/2];n.applyMatrix4(t.projectionMatrix);const s=n.x*n.x+n.y*n.y;let o=1;for(let a=0;a<5;a++)o-=(o*(.822+.116*o*o*s)-1)/(.822+.348*o*o*s);return[(1+n.x*o)*e/2,(1-n.y*o)*i/2]}function I2(n,t,e,i){const{x:r,y:s,half:o,height:a,color:c}=n;if(Nt.strokeStyle=Nt.fillStyle=t?"#fff4d9":c,Nt.lineWidth=t?2:1.3,Nt.beginPath(),n.off){const h=r<e/2?1:-1,d=Math.min(e-12,Math.max(12,r)),g=Math.min(i*.77,Math.max(i*.23,s));Nt.moveTo(d,g),Nt.lineTo(d+h*8,g-6),Nt.lineTo(d+h*8,g+6),Nt.fill();return}const l=Math.min(13,o*.6);for(let h of[-1,1])for(let d of[-1,1]){const g=r+h*o,x=s+d*a;Nt.moveTo(g-h*l,x),Nt.lineTo(g,x),Nt.lineTo(g,x-d*l)}Nt.stroke(),t&&(Nt.textAlign="center",Nt.font="bold 12px monospace",Nt.fillText(n.id+" / "+n.dist.toFixed(1)+" M",r,Math.max(i*.18,s-a-9)));const u=n.e.hp,f=n.e.drone?2:3;Nt.fillStyle=c;for(let h=0;h<f;h++)Nt.globalAlpha=h<u?1:.26,Nt.fillRect(r-o+h*o*2/f,s+a+5,o*2/f-2,3);Nt.globalAlpha=1}function D2(n,t,e,i,r){if(e<530||i<350)return;const s=Math.min(76,i*.097,e*.078),o=t.getWorldDirection(new A),a=Math.atan2(o.x,-o.z),c=f=>{const h=f.x-t.position.x,d=f.z-t.position.z;return[h*Math.cos(a)+d*Math.sin(a),d*Math.cos(a)-h*Math.sin(a)]};Nt.save(),Nt.translate(e*.964-s,i*.19+s);const l=(f,h,d)=>{Nt.beginPath(),Nt.arc(f,h,d,0,2*Math.PI)};Nt.lineWidth=1,l(0,0,s),Nt.fillStyle="#140507bd",Nt.fill(),Nt.strokeStyle="#ff766baa",Nt.stroke(),Nt.clip(),Nt.strokeStyle="#ff887757",l(0,0,s*.5),Nt.stroke(),Nt.fillStyle="#ff786128",Nt.beginPath(),Nt.moveTo(0,0);const u=Math.atan(t.aspect*Math.tan(t.fov*Math.PI/360));if(Nt.arc(0,0,s,-Math.PI/2-u,-Math.PI/2+u),Nt.closePath(),Nt.fill(),r*dr<zi){const[f,h]=c(cl);l(f*s/zi,h*s/zi,s*r*dr/zi),Nt.strokeStyle="#ff6246",Nt.stroke()}for(const f of n){const[h,d]=c(f.e.p),g=s/Math.max(zi,Math.hypot(h,d)+2),x=h*g,m=d*g;Nt.fillStyle=f.color,f.e.drone?(l(x,m,3),Nt.fill()):Nt.fillRect(x-3,m-3,6,6),f===n[0]&&(l(x,m,6),Nt.strokeStyle="#fff",Nt.stroke())}Nt.fillStyle="white",Nt.beginPath(),Nt.moveTo(0,-5),Nt.lineTo(3,3),Nt.lineTo(-3,3),Nt.fill(),Nt.restore()}function U2(n,t,e,i,r,s,o=0){const a=r-Wa,c=a<sc,u=(s.using?"LB / L1":matchMedia("(pointer:coarse)").matches?"◎":"Q")+"  PULSE"+(a<La?"  "+Math.ceil(La-a)+"s":"");if(mn("scan").textContent!==u&&(mn("scan").textContent=u),mn("scan").classList.toggle("charging",a<La),pr.hidden=mn("intel").hidden=!c,Qr.scan.value=c?Math.min(1,(sc-a)*3):0,!c)return;const f=innerWidth,h=innerHeight;(pr.width!==f||pr.height!==h)&&(pr.width=f,pr.height=h),Nt.clearRect(0,0,f,h),Nt.shadowColor="#160000",Nt.shadowBlur=4,Qr.reach.value=a*dr,Qr.depthFrame.value=e.depthTexture,Qr.unproject.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),ru.setSize(Math.ceil(e.width*.7),Math.ceil(e.height*.7)),su.clear();const d=[];for(const[S,y]of i.entries()){if(!y.hp)continue;const D=y.g.getWorldPosition(new A);if(y.drone||(D.y+=.93),a<=zi/dr+.09&&D.distanceTo(cl)<=Math.min(zi,a*dr)&&Ga.add(y),!Ga.has(y))continue;L2(y);const N=y.p.distanceTo(t.position),[O,L]=Th(D.clone(),t,f,h),V=O<8||O>f-8||L<8||L>h-8,I=Math.min(h*.33,Math.max(11,Math.abs(L-Th(D.add(new A(0,1,0)),t,f,h)[1]))),G=y.g.visible&&y.alert,H=G?y.timer+Math.max(0,y.flinch)<.86?"IMMINENT":"HIGH":N>(y.drone?13:16)?"OUT OF RANGE":"OBSTRUCTED",nt=G?"#ff5038":"#ffca60",ot=(y.drone?"D":"S")+String(S+1).padStart(2,"0");d.push({x:O,y:L,off:V,e:y,id:ot,dist:N,danger:G,threat:H,color:nt,half:Math.max(10,I*(y.drone?.87:.43)),height:Math.max(9,I*(y.drone?.36:1.06)),rank:V?f+h+N:Math.hypot(O-f/2,L-h/2)})}n.setRenderTarget(ru),n.render(su,t),d.sort((S,y)=>S.rank-y.rank);const g=d[0];for(const S of d)I2(S,S===g,f,h);D2(d,t,f,h,a);const x=a*dr<zi,m=mn("intel");m.style.borderColor=g?.color||"#ff4631";const p=(x?"SWEEP  "+Math.round(a*dr)+" M":"TRACKING  "+d.length)+"   //   "+Math.ceil(sc-a)+"s";if(mn("feed").textContent=p,mn("stats").hidden=!g,mn("unit").textContent=g?g.id+"  "+(g.e.drone?"SENTINEL":"CYBER GUARD"):x?"Scanning…":"No contacts",!g)return;const{e:v,dist:M,danger:_,threat:b,color:T}=g;mn("risk").style.color=T,mn("risk").textContent="THREAT  /  "+b,mn("readings").textContent="HP "+v.hp+"/"+(v.drone?2:3)+"   DMG "+(v.drone?6:9)+"   "+M.toFixed(1)+" M";const P=Math.max(0,v.timer)+Math.max(0,v.flinch),R=P+3*Math.min(P,o*.25);mn("status").textContent=g.off?"TURN TO TARGET":_?"FIRE IN  "+R.toFixed(1)+" s":"NO FIRING LINE"}const Un=2567993,Ah=9675693,N2=16744482;function Xu(n,t,e,i,r,s){const o=new vt(t,e);return n.add(o),o.position.set(i,r,s),o}function ou(n,t,e,i,r,s,o){return Xu(n,new To(r,s,7,56),new oe({color:o}),t,e,i)}function Vd(n,t,e,i,r,s,o){return Xu(n,new Xe(r,r,s,32),new be({color:o,metalness:.45,roughness:.31}),t,e,i)}function F2(n){const t=wr.ReflectorShader,e=new wr(new Le(16,12),{textureWidth:432,textureHeight:256,multisample:0,shader:{...t,fragmentShader:t.fragmentShader.replace(/vec4 base =[^]*?1\.0 \);/,`
 vec2 uv=vUv.xy/vUv.w;
 vec3 reflection=.4*texture2D(tDiffuse,uv).rgb;
 for(int j=1;j<=3;j++){
 vec2 delta=vec2(.001,.004)*float(j);
 reflection+=.1*(texture2D(tDiffuse,uv+delta).rgb+texture2D(tDiffuse,uv-delta).rgb);
 }
 gl_FragColor=vec4(reflection,.265);`)}});e.material.transparent=!0,e.material.depthWrite=!1,e.rotation.x=-Math.PI/2,e.position.y=.005,n.add(e)}function O2(n,t,e,i,r,s){const o=Vd(n,t,e+.081,i,.31,.16,Un),a=new he;o.add(a),a.position.y=.17,We(a,(u,f,h)=>{u(.26,.43,0,.28,1,.32,r,-.52),u(.29,.41,.16,.11,.65,.023,Un,-.52);for(let[d,g]of[[0,0],[.51,.87]])f(d,g,0,.43,.49,Un),f(d,g,.25,.31,.035,Ah),f(d,g,.274,.18,.02,Un);h([[-.13,.03,0],[-.1,.69,0],[.42,1.11,0],[.63,.93,0]],.045,Un)});const c=new he;a.add(c),c.position.set(.51,.87,0),We(c,(u,f,h)=>{u(.47,0,0,.87,.21,.24,r),u(.92,-.096,0,.19,.42,.19,Ah),u(.92,-.315,0,.083,.16,.08,Un);for(let d of[-1,1])u(.92+d*.094,-.404,0,.046,.19,.074,Un,d*.29);h([[0,.14,0],[.32,.26,0],[.78,.22,0],[.92,.06,0]],.027,Un)});const l=_e(c,.92,-.51,0,.58,.58,9236479);s.push(u=>{o.rotation.y=(t>0?Math.PI:0)+.36*Math.sin(u+t),a.rotation.z=.23*Math.cos(u*1.3+i),c.rotation.z=.24*Math.sin(u*1.8+t)-.21,l.material.opacity=Math.max(0,Math.sin(3*u+t))*(.68+.3*Math.sin(u*59))})}function B2(n,t,e,i,r,s,o,a){const c=Math.min(i,r)*.48;for(let h of[.24,s-.24]){Vd(n,t,h,e,c,.48,Un);for(let d of[-1,1])ou(n,t,h+.138*d,e,c,.024,o).rotation.x=Math.PI/2}const l=new Lm({color:6938111,transparent:!0,opacity:.28,roughness:.14,metalness:.17,depthWrite:!1,side:Fe});Xu(n,new Xe(c*.94,c*.94,s-.96,36,1,!0),l,t,s/2,e);const u=new he;n.add(u),u.position.set(t,s/2,e),We(u,(h,d,g)=>{for(let x of[-1,1])h(x*c*.92,0,0,.09,s-.9,.19,Un),h(x*c*.86,0,.112,.032,s-.9,.032,o,0,!0),g([[x*.17,.33,0],[x*.37,-.29,.07],[x*.25,-.94,0],[x*.25,-1.3,0]],.032,Un);for(let x=0;x<10;x++)h(0,x*.156-.68,0,.36+.11*Math.sin(x*.58),.124,.31,Un,x*.08),d(0,x*.156-.68,.163,.063,.02,o,!0)});const f=ou(n,t,1,e,c*.98,.014,12779519);f.rotation.x=Math.PI/2,_e(n,t,s-.55,e,1.44,1.45,o),a.push(h=>{f.position.y=s/2+(s/2-.6)*Math.sin(h+t),u.rotation.y=.41*Math.sin(h+e)})}function z2(n,t,e,i,r,s){const o=new he;n.add(o),o.position.set(t,e,i);const a=[];We(o,(l,u,f)=>{for(let h of[-1,1]){const d=[];for(let g=0;g<36;g++){const x=g*.29,m=h*.42,p=[m*Math.cos(x),g*.054,m*Math.sin(x)];d.push(p),a.push(...p),g%2===0&&f([[0,p[1],0],p],.006,9416447,!0)}f(d,.015,h===1?r:6679295,!0)}});const c=new de;c.setAttribute("position",new zt(a,3)),o.add(new Au(c,new il({color:16777215,size:.059}))),s.push(l=>o.rotation.y=l*.78)}function k2(n,t,e,i,r){const s=[],o=e.color;F2(t);for(let[u,f,h,d,g]of e.props){n===2&&(r.push(new Rn(new pe(u-h/2,0,f-d/2),new pe(u+h/2,g,f+d/2))),B2(t,u,f,h,d,g,o,s)),(n===1||n===3)&&g<1.7&&O2(t,u+Math.sign(u)*h*.28,g,f,n===1?N2:12464690,s),n===4&&g<1.6&&z2(t,u,g+.18,f,o,s);for(let x of[-1,1])i(u+x*(h*.5+.07),.016,f,.028,.012,d+.18,o,-1,!0),i(u,.016,f+x*(d*.5+.07),h+.16,.012,.028,o,-1,!0)}if(n===5)for(let u=0;u<3;u++){const f=ou(t,0,1.58,-5.19,.64+.15*u,.014,u===1?16761447:o);We(f,h=>{for(let d=0;d<24;d++){const g=d*Math.PI/12,x=.64+.15*u;h(Math.cos(g)*x,Math.sin(g)*x,0,d%3?.047:.12,.018,.026,16768920,g,!0)}}),s.push(h=>{f.rotation.z=h*(u%2?-.36:.28),f.rotation.y=Math.sin(h+u)*.27})}const a=new Float32Array(900);for(let u=0;u<a.length;u+=3)a[u]=Math.random()*9-4.5,a[u+1]=Math.random()*4,a[u+2]=Math.random()*11-5.5;const c=new de;c.setAttribute("position",new on(a,3));const l=new Au(c,new il({size:1.3,sizeAttenuation:!1,color:o,transparent:!0,opacity:.68,depthWrite:!1}));return t.add(l),u=>{l.position.y=.16*Math.cos(u),l.position.x=.21*Math.sin(.7*u),s.forEach(f=>f(u))}}const ss=[{name:"Ground",exit:[2,-39.8],bots:[[-2,-14],[1,-30],[1,99],[-1,70],[1,48],[-1,18]]},{name:"Fabrication",jp:"製造",color:16749881,exit:[3,-5.5],guards:[[-3,-3.5],[2.4,-2.8]],bots:[[.1,2.45],[2,-2.15]],props:[[-1.82,1.5,2.64,1.4,1.2],[2.67,2.37,1.5,.89,2.64],[1.9,-.66,3.5,1.7,1.48],[-.96,-2.7,1.48,1.7,2.9]]},{name:"Cryogenics",jp:"冷却",color:5499647,exit:[-3,-5.5],guards:[[-2,-3.8],[3.5,-3.6]],bots:[[0,1.25],[2.15,-3.6]],props:[[-2.45,1.8,1.55,1.55,3.25],[2.45,1.8,1.55,1.55,3.25],[0,-1.7,2,2,3.45],[3,-1,1.35,1.35,3.25]]},{name:"Robotics",jp:"機械",color:16729143,exit:[2.85,-5.5],guards:[[-3.6,0],[1,-3.45],[3.52,-1.32]],bots:[[-2.2,-3.85],[.12,2.88]],props:[[-1.91,1.6,2.04,1.1,1.18],[1.91,1.6,2.04,1.1,1.18],[-1.7,-1.28,1.42,2.4,2.52],[2,-1.2,1.38,2.11,2.52]]},{name:"Neural link",jp:"神経",color:14121727,exit:[-2.95,-5.5],guards:[[-3.5,-2.7],[1.9,-3.7],[3.68,.22]],bots:[[-1.5,3.18],[1.65,-2.45]],props:[[-2.74,1.4,3.8,1,2.25],[1.69,-.8,4,1,1.25],[-.42,-3.3,1.25,1.25,3]]},{name:"Server vault",jp:"金庫",color:5570506,exit:[0,-4.85],guards:[[-3.62,-3.9],[0,-2.38],[3.6,-3.7]],bots:[[0,1.45],[2.55,-3.95]],props:[[-2.72,1.85,1.21,2,3.06],[2.72,1.85,1.21,2,3.06],[-2,-1.64,1.21,2,3.06],[2,-1.64,1.21,2,3.06],[0,.72,1.9,.72,1.07]]}],Gd=new Ao().load(Ud);Gd.colorSpace=Ne;const H2=new Hn,En=2370096,yn=15068393,ac=16761945;function V2(n){const t=ss[n],e=t.color,i=new Eo,r=new he,s=[];r.position.y=5*n,i.add(r),i.background=new Bt(1054761),i.fog=new tl(1517624,.026),i.add(new wd(14675711,6706532,1.08));const o={value:0},a=new an({uniforms:{sky:{value:Gd},t:o},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D sky;uniform float t;
 void main(){
 vec2 grid=v*vec2(164.,6.);
 float seed=fract(sin(floor(grid.x)*37.56)*893.03);
 grid.y+=t*(.35+seed*.88)+seed*9.;
 vec2 q=fract(grid)-.5;
 float drip=step(.47,seed)*(1.-smoothstep(.04,.2,abs(q.x)))*(1.-smoothstep(.005,.32,abs(q.y-.15)));
 vec3 city=texture2D(sky,v+drip*vec2(.003,-.007)).rgb;
 gl_FragColor=vec4(city*vec3(.35,.52,.64)+drip*vec3(.08,.13,.15),1.);
 }`}),c=new Map;function l(m,p,v,M,_,b,T,P=-1,R=!1){const S=[T,P,R].join("/");c.has(S)||c.set(S,{color:T,tex:P,lit:R,items:[]}),c.get(S).items.push(new ne().makeScale(M,_,b).setPosition(m,p,v))}function u(m,p,v,M,_,b){l(m,_/2,p,v,_,M,yn,b),s.push(new Rn(new pe(m-v/2,0,p-M/2),new pe(m+v/2,_,p+M/2)))}function f(m,p,v,M,_,b,T){const P=document.createElement("canvas");P.width=896,P.height=224;const R=P.getContext("2d");R.fillStyle="#071016",R.fillRect(0,0,896,224),R.fillStyle=R.strokeStyle="#"+T.toString(16).padStart(6,"0"),R.lineWidth=9,R.strokeRect(6,6,884,212),R.font="bold 132px sans-serif",R.textAlign="center",R.fillText(b,448,161,830);const S=new Ki(P);S.colorSpace=Ne,S.anisotropy=4;const y=new vt(new Le(M,_),new oe({map:S}));y.position.set(m,p,v),r.add(y)}for(let m=0;m<3;m++)for(let p=-1;p<4;p++){const v=(p-1)*3.2,M=(m-1)*4;l(v,-.075,M,3.2,.15,4,yn,n===3?1:2),l(v,4.24,M,3.2,.18,4,yn,1),m!==1&&l(v,2.05,m===0?-6.12:6.12,3.2,4.1,.24,yn,p===1?7:4)}for(let m of[-1,1]){const p=new vt(new Le(12,3.17),a);p.position.set(m*8.04,2.18,0),p.rotation.y=-m*Math.PI/2,r.add(p),l(8.1*m,.32,0,.24,.64,12,yn,1),l(8.1*m,3.95,0,.24,.52,12,En),l(7.92*m,.68,0,.18,.054,12,e,-1,!0);for(let v=-6;v<=6;v+=2)l(7.98*m,2.09,v,.21,4.16,.16,En),l(7.89*m,2.88,v,.038,.71,.05,e,-1,!0);for(let v=0;v<3;v++)l(m*(6.98+v*.25),3.85,0,.17,.19,12,v===0?e:yn,5),l(m*2.26,3.96,-4+v*4,.52,.21,3.52,En),l(m*2.26,3.84,-4+v*4,.33,.043,3.2,v===1?yn:e,-1,!0);for(let v=-5;v<=5;v+=2){l(m*7.94,.33,v,.1,.44,1.74,yn,5);for(let M=0;M<5;M++)l(m*7.876,.21+M*.058,v,.021,.029,1.33,En);l(m*7.855,.51,v+.69,.035,.034,.18,e,-1,!0),l(m*7.11,3.78,v,.91,.28,.14,yn,5);for(let M=0;M<3;M++)l(m*4.02,.022,v+M*.15,.19,.01,.057,16760421)}l(m*7.38,.013,0,.065,.016,11.8,e,-1,!0)}for(let m of[-4,0,4]){const p=new Ro(m===0?16774626:e,m===0?25:46,8);p.position.set(m/3,3.4,m),r.add(p),l(0,4.01,m,16,.13,.2,En)}const[h,d]=t.exit;if(f(n===5?0:-h*.56,3.53,-5.95,4.7,.87,n+"F   "+t.name.toUpperCase(),e),n<5){l(h,1.65,-5.892,2.46,3.3,.19,yn,5);for(let m of[-1,1])l(h+m*.57,1.54,-5.77,1.1,3,.11,yn,1),l(h+m*1.22,1.58,-5.64,.068,3.17,.12,e,-1,!0);f(h,3.36,-5.72,2.56,.59,"↑  LIFT   "+(n+1)+"F",yn),f(h,1.65,-5.69,1.16,.42,"↑   上へ",e),_e(r,h,3.09,-5.57,3.8,1.8,e)}else u(0,d,1.49,1.28,1.03,7),l(0,1.06,d,1.54,.055,1.33,ac,-1,!0),f(0,2.85,-5.9,2.52,.62,"K-09  CORE",ac);for(let m of[-1,1])l(m*4.51,2,-5.89,.22,3.92,.22,yn,5),f(m*3.98,2.81,-5.74,1.09,.43,"0"+n+" / "+t.jp,e);Dd(r,s,n,e,l);const g=k2(n,r,t,l,s),x=[];for(const[m,p,v,M,_]of t.props)if(n!==2)if(u(m,p,v,M,_,n===5?3:n===1?7:n===4?5:1),l(m,_-.09,p,v+.02,.051,M+.02,e,-1,!0),l(m,.152,p,v+.035,.22,M+.035,En),n===3&&_>2){const b=new he;b.position.set(m,_+.32,p),r.add(b),x.push(b),We(b,(T,P)=>{T(0,0,0,.56,.55,.54,4607316);for(let R of[-1,1])T(R*.39,.04,0,.21,.37,.38,En);P(0,0,.277,.23,.044,e,!0)})}else if(n===4)for(let b=0;b<9;b++)l(m+v*(b-4)/10,_*.52,p+M*.5+.018,.035,_*(.23+.37*Math.abs(Math.sin(b))),.042,e,-1,!0);else if(n===5)for(let b=1;b<=8;b++)l(m-.27*v,b*_/10,p+M*.5+.012,.17,.029,.033,b%3?e:ac,-1,!0);else for(let b=0;b<6;b++)l(m+v*(b-2.5)/7,_+.012,p,.09,.025,M*.91,En);for(const{items:m,tex:p,color:v,lit:M}of c.values()){const _=M?new oe({color:v}):new be({color:v,map:Va[p]||null,bumpMap:Va[p]||null,bumpScale:.011,metalness:.23,roughness:.52}),b=new nl(H2,_,m.length);m.forEach((T,P)=>b.setMatrixAt(P,T)),r.add(b)}return{world:i,root:r,walls:s,update(m){o.value=m,g(m),x.forEach((p,v)=>p.rotation.y=m*(v%2?1:-1))}}}function G2(){const n=new he,t=[];We(n,(r,s,o)=>{r(0,0,0,.58,.322,.5,En),r(0,.151,0,.42,.091,.4,9936288),r(0,-.12,.06,.43,.11,.46,527121),s(0,0,.248,.24,.08,8951195),s(0,0,.299,.183,.064,526346),s(0,0,.341,.118,.043,16730136,!0);for(let a of[-1,1]){for(let c=0;c<4;c++)r(a*.215,.073-.04*c,.255,.108,.016,.018,593172);r(a*.277,.002,.116,.071,.279,.272,8885143,a*.14),s(a*.249,-.089,.267,.067,.035,En),s(a*.249,-.089,.29,.033,.012,16760675,!0),r(a*.174,.182,-.115,.019,.188,.02,En,-a*.23),o([[.16*a,.146,0],[.27*a,.177,-.044],[.36*a,.078,-.02]],.012,10038291),r(.32*a,.046,0,.26,.102,.15,7370362),r(.21*a,.054,.257,.095,.022,.04,16746033,0,!0)}});for(let r of[-1,1]){const s=new vt(new To(.216,.046,8,22),new be({color:6515063}));s.rotation.x=Math.PI/2,s.position.set(.502*r,.072,0),n.add(s);const o=new he;s.add(o),t.push(o),We(o,(a,c)=>{c(0,0,0,.11,.071,En);for(let l=0;l<3;l++)a(0,0,0,.39,.031,.018,1382428,l*Math.PI/3)})}const e=new he;n.add(e),e.position.set(0,-.182,.15),We(e,(r,s,o)=>{r(0,0,0,.238,.129,.171,En),s(0,0,.092,.122,.061,11253427),s(0,0,.13,.093,.021,857629),s(0,0,.144,.052,.012,8781820,!0);for(let a of[-1,1])s(.088*a,0,.091,.032,.024,16490819,!0),r(.112*a,.022,0,.032,.142,.128,8540741)}),We(n,(r,s,o)=>{for(let a of[-1,1]){for(let c=0;c<6;c++){const l=c*Math.PI/3;r(.502*a+.215*Math.cos(l),.091,.215*Math.sin(l),.041,.085,.04,2172979)}r(.502*a,.073,.214,.109,.034,.048,a>0?9633791:16727839,0,!0),o([[.121*a,-.08,-.167],[.26*a,-.194,-.078],[.39*a,.028,.076]],.014,11618850),r(.34*a,.104,-.16,.057,.27,.17,4344149,-a*.51),r(.392*a,.207,-.069,.05,.039,.023,16737060,-a*.51,!0)}for(let a=0;a<12;a++){const c=a*Math.PI/6;r(.11*Math.cos(c),.11*Math.sin(c),.294,.026,.011,.018,a%3?2633268:16757326,c,a%3===0)}});const i=_e(n,0,0,.377,.9,.9,16729368);return{g:n,p:n.position,drone:!0,pods:t,aura:i,optic:e}}function W2(n,t,e,i,r){n.patrol||(n.p.y=2.47+.29*Math.sin(2.95*e+n.phase)+.13*Math.cos(e*5+n.phase)),n.optic.rotation.set(.21+.18*Math.cos(e*4),.56*Math.sin(e*3+n.phase),-n.bank),n.g.rotation.set(.135*Math.sin(e*3)+.26*Math.max(0,n.flinch/.16),Math.atan2(t.x-n.p.x,t.z-n.p.z),n.bank+.095*Math.sin(e*3+n.phase),"YXZ"),n.pods.forEach((s,o)=>{s.parent.rotation.x=Math.PI/2+.16*Math.sin(e*5+o),s.rotation.z+=i*(o?38:-38)}),n.aura.material.color.set(n.flinch>0?16777215:16728596),n.aura.scale.setScalar(r&&n.timer<.75?1.63:.57),n.flinch-=i}const{damp:Zr,clamp:pa,smoothstep:zs}=ke,qu=.96,{sin:ma,cos:X2}=Math;function q2(n,t,e){const i=new he;n.add(i),e(i);let r=0,s=0,o=0,a=0,c=0,l=0,u=0,f=0,h=0;return({dt:d,t:g,p:x,yaw:m,pitch:p,aim:v,run:M,advance:_,strafe:b,loading:T,kick:P,damage:R,shake:S})=>{g<=d+1e-5&&(r=s=o=a=c=l=u=0,f=m,h=p);const y=_/d;r=Zr(r,pa(y/3,0,1),13,d),s=Zr(s,M&&!v&&y>5?1:0,10,d),o=Zr(o,v&&!T?1:0,18,d),c=Zr(c,pa(b,-1,1),9,d),a+=_*(1.97-.43*s),l=Zr(l,pa((m-f)/d,-3,3),9,d),u=Zr(u,pa((p-h)/d,-3,3),9,d),f=m,h=p;const D=r*(1-.71*o),N=ma(g*2.04),O=-X2(a*2)*D,L=D*ma(a),V=R*S,I=1-T/qu,G=zs(I,0,.27)*(1-zs(I,.72,1)),H=zs(I,.13,.45)*(1-zs(I,.55,.86)),nt=1-zs(g,0,.65);x.y=1.57+S*(O*(.021+s*.014)+N*.006),t.rotation.set(p+S*(.012*P+.0035*O)+V*.017,m,S*(.013*L-.023*c)+V*.026*ma(g*35),"YXZ"),t.fov=77-25*o+4*s,t.updateProjectionMatrix();const ot=S*(1-.9*o);n.position.set(.15-.153*o+ot*(.017*L+.009*l)-.057*G-.047*s,-.226+.073*o+ot*(.011*O+.006*u+.003*N)-.046*s-.26*nt+.013*G,-.53+.2*o+P*.043+.048*G+.022*s+.009*D*ma(a*2)),n.rotation.set(.045+.109*P-.34*G-.27*s-.5*nt+ot*.022*O,.07-.05*o+.42*s+.23*G+ot*.016*l,-.05+.038*o-.52*G-.28*s+ot*(.036*L-.025*c)),i.position.set(-.012*H,-.085*H,.17*H),i.rotation.set(.12*H,.05*H,.08*H)}}function Y2(n){const t=new he,e=[1251620,4534316,5592903,2105902][n%4],i=new be({color:e,roughness:.57}),r=new vt(new Ri(.147,12,10),i);r.position.set(0,1.59,0),r.scale.y=1.28,t.add(r);const s=new vt(new Xe(.195,.287,.84,12),i);s.scale.z=.67,s.position.y=1.008,t.add(s);const o=new vt(new Ri(.669,12,5,0,Math.PI*2,0,1.36),new be({color:[7345963,1450283,3558741,2566966,10188858][n%5],side:Fe,roughness:.34}));o.position.set(.072,1.735,.056),o.scale.y=.39,o.rotation.z=-.11,t.add(o),We(t,(u,f,h)=>{u(.084,1.508,.112,.018,.88,.018,1381658),u(.055,1.16,.185,.12,.088,.143,e),u(-.179,1.117,-.037,.113,.549,.164,e,-.11),u(.104,1.163,-.173,.205,.379,.113,1513249);for(let d of[-1,1])u(.103*d,1.35,-.157,.031,.264,.038,592916,d*.26)});const a=[-1,1].map(u=>{const f=new he;return We(f,h=>{h(0,-.357,0,.143,.689,.157,1382175),h(0,-.662,.036,.151,.113,.24,921617)}),f.position.set(.099*u,.715,0),t.add(f),f});Ut.add(t);const c=n%2?1:-1,l=.88+n%4*.11;return t.scale.setScalar(.92+n%3*.048),(u,f)=>{const h=u*l+n*13.74+8,d=h%180,g=d<1?1-d:d>179?181-d:ke.smoothstep(d,89,91)*2;t.rotation.y=Math.PI*.5*g,t.position.set(c*(3.77+n%3*.53+.33*Math.sin(h*.29)),.027+.016*Math.sin(10*h),29+Math.min(d,180-d)),t.position.x+=ae(t.position.z),t.rotation.y+=Math.atan((ae(t.position.z+.1)-ae(t.position.z-.1))*5),t.visible=Math.abs(t.position.z-f)<41,t.visible&&(a[0].rotation.x=.384*Math.cos(5*h),a[1].rotation.x=-a[0].rotation.x,o.rotation.x=.072*Math.sin(2.5*h))}}function j2(){const n=Array.from({length:14},(r,s)=>Y2(s)),t=new he;We(t,r=>{for(let s=-2;s<=2;s++){const o=s*10.3;r(o,0,0,10,2.63,2.46,5464693),r(o,.21,0,10.04,1.54,2.51,857632),r(o,-.75,0,10.02,.105,2.55,16732448,0,!0);for(let a=-3;a<4;a++)r(o+a*1.32,.18,0,1.12,1.08,2.53,10342866,0,!0),r(o+a*1.32,.19,0,.068,1.12,2.56,2304564),(s+a)%3&&r(o+a*1.32-.27,-.18,1.29,.28,.47,.072,2241081)}}),Ut.add(t);const e=_e(t,25.22,-.71,1.37,2,2,16723991),i=[-1,1].map(()=>{const r=new Ro(16742722,48,9);return Ut.add(r),r});return(r,s)=>{for(let o of n)o(r,s);t.position.set(21+(r*12+25)%102-51,9.21,70),t.visible=Math.abs(s-70)<60,e.material.opacity=.8+.17*Math.sin(r*5),i.forEach((o,a)=>{o.position.set(ae(s-5)+(a?6.3:-6.3),2.39,Math.max(22,s-5)),o.color.set(a?5827839:16734252),o.intensity=54*ke.smoothstep(s,22,30)})}}let ga;function Z2(n){if(ga)return ga;const t=new Eo;t.background=new Bt(395275);const e=(r,s,o,a,c,l,u=0,f=0)=>{const h=new vt(new Le(c,l),new oe({color:r,side:Fe}));h.position.set(s,o,a),h.rotation.set(f,u,0),t.add(h)};e(10498170,-5,2,-3,3,5,Math.PI/2),e(2746367,5,1,-2,3,5,-Math.PI/2),e(16752704,0,6,0,6,2,0,Math.PI/2),e(10135224,0,1,6,10,4,Math.PI),e(3805216,0,-4,0,10,10,0,-Math.PI/2),e(16726560,2,3,-6,2,2);const i=new nu(n);return ga=i.fromScene(t,.04).texture,i.dispose(),ga}function Rh(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t;const r=new Ki(i);r.colorSpace=Ne,r.anisotropy=4;const s=i.getContext("2d");return[r,(...o)=>{e(s,n,t,...o),r.needsUpdate=!0}]}function Ch(){const n=new Map;return{add:(i,r,s=0,o=0,a=0,c=0,l=0,u=0,f=1,h=1,d=1)=>{const g=new ne().compose(new A(s,o,a),new Kn().setFromEuler(new kn(c,l,u)),new A(f,h,d)),x=r.index?r.toNonIndexed():r.clone();x.applyMatrix4(g);for(const m of Object.keys(x.attributes))["position","normal","uv"].includes(m)||x.deleteAttribute(m);x.attributes.uv||x.setAttribute("uv",new zt(new Float32Array(x.attributes.position.count*2),2)),n.has(i)||n.set(i,[]),n.get(i).push(x)},build:(i,r)=>{for(const[s,o]of n){const a=new vt(Wu(o),r[s]);a.frustumCulled=!1,i.add(a)}}}}const Zt=(n,t,e,i=.006,r=2)=>new Co(n,t,e,r,i),or=(n,t,e,i=16,r=!1)=>new Xe(n,t,e,i,1,r).rotateX(Math.PI/2),Dn=(n,t)=>new Cu(n,t,4,10);function lc(n,t,e,i,r,s){const o=new A(...e),a=new A(...i),c=o.distanceTo(a),l=new Xe(s,r,c,16,1),u=new Kn().setFromUnitVectors(new A(0,1,0),a.clone().sub(o).normalize());l.applyQuaternion(u).translate((o.x+a.x)/2,(o.y+a.y)/2,(o.z+a.z)/2),n.add(t,l)}function Js(n,t,e,i,r,s,o=.003){const a=new A(...e),c=new A(...i),l=a.distanceTo(c),u=Zt(r,l,s,o).applyQuaternion(new Kn().setFromUnitVectors(new A(0,1,0),c.clone().sub(a).normalize()));u.translate((a.x+c.x)/2,(a.y+c.y)/2,(a.z+c.z)/2),n.add(t,u)}const Sn=(n,t,e)=>n.map((i,r)=>i+(t[r]-i)*e);function Ph(n,t,e,i,r,s){lc(n,"cable",t,e,i*.8,r*.8);const o=[[.1,.36],[.4,.66],[.7,1.05]];for(const[a,c]of o){const l=Sn(t,e,a),u=Sn(t,e,c),f=i+(r-i)*a,h=i+(r-i)*c,d=Math.hypot(u[0]-l[0],u[1]-l[1],u[2]-l[2]),g=new Xe(h*1.06,f*1.06,d,8,1),x=new Kn().setFromUnitVectors(new A(0,1,0),new A(u[0]-l[0],u[1]-l[1],u[2]-l[2]).normalize());g.rotateY(Math.PI/8).applyQuaternion(x).translate((l[0]+u[0])/2,(l[1]+u[1])/2,(l[2]+u[2])/2),n.add("armour",g),Sn(l,u,.5),Js(n,"cyan",Sn(l,u,.2).map((m,p)=>m+[s*f*1.02,f*.55,0][p]),Sn(l,u,.8).map((m,p)=>m+[s*h*1.02,h*.55,0][p]),.0035,.003,.001),Js(n,"edge",Sn(l,u,.05).map((m,p)=>m+[0,f*1.05,0][p]),Sn(l,u,.95).map((m,p)=>m+[0,h*1.05,0][p]),.006,.004,.001)}for(const a of[-1,1])lc(n,"edge",Sn(t,e,.3).map((c,l)=>c+[a*i*.55,-i*.4,0][l]),Sn(t,e,.75).map((c,l)=>c+[a*r*.55,-r*.4,0][l]),.0035,.0035);for(const a of[.06,.38,.68]){const c=Sn(t,e,a),l=(i+(r-i)*a)*.95,u=new To(l,.0028,6,20);u.applyQuaternion(new Kn().setFromUnitVectors(new A(0,0,1),new A(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize())),u.translate(...c),n.add("cyan",u)}lc(n,"dark",Sn(t,e,-.04),Sn(t,e,.08),i*.92,i*.95)}function K2(n){const t=(e,i,r,s={})=>new be({color:e,metalness:i,roughness:r,envMap:n,envMapIntensity:1.1,...s});return{metal:t(3817285,.8,.34),dark:t(1447963,.55,.5),poly:t(2105894,.1,.6),edge:t(7568260,.9,.26),armour:t(6581108,.9,.3),cable:t(723982,.4,.5),glove:t(1579291,.05,.8),knuckle:t(2763824,.3,.5),skin:t(8014904,0,.58),glass:new be({color:662052,metalness:1,roughness:.05,envMap:n,envMapIntensity:2,transparent:!0,opacity:.3}),cyan:new oe({color:7338239}),lit:new oe({color:16722452})}}function $2(n,t,e){const i=Z2(t),r=K2(i),s=Ch(),{add:o}=s;o("metal",Zt(.052,.058,.27,.006),0,.062,.06),o("metal",Zt(.04,.014,.27,.004),0,.094,.06),o("dark",Zt(.054,.006,.26,.002),0,.052,.06);for(const I of[-1,1]){for(let G=0;G<3;G++)o("dark",Zt(.004,.03,.006,.002),I*.026,.064,.14+G*.016,.55);o("dark",Zt(.003,.016,.05,.002),I*.026,.074,0);for(let G=0;G<3;G++)o("lit",Zt(.003,.005,.005,.001),I*.0265,.038,.085+G*.009);o("edge",Zt(.004,.012,.012,.002),I*.026,.07,-.045)}for(let I=0;I<3;I++)for(let G=0;G<3;G++)o("cyan",Zt(.002,.005,.005,.001),-.0265,.07-I*.009,.155+G*.009+I*0);o("metal",Zt(.047,.05,.17,.006),0,.012,.07),o("metal",Zt(.05,.022,.06,.005),0,-.018,.02,-.12);for(let I=0;I<3;I++)o("poly",Zt(.034,.06,.07,.006),0,-.052-I*.052,.018-I*.008,.1+I*.04);o("dark",Zt(.038,.012,.074,.004),0,-.185,.002,.18);for(const I of[-1,1])o("dark",Zt(.003,.13,.022,.002),I*.0172,-.1,.03,.14);o("poly",Zt(.034,.11,.044,.01),0,-.048,.165,-.38);for(let I=0;I<5;I++)o("dark",Zt(.036,.003,.04,.001),0,-.018-I*.017,.163+I*.006,-.38);Js(s,"metal",[0,-.016,.095],[0,-.024,.14],.008,.006),o("edge",Zt(.004,.022,.006,.002),0,-.006,.12,.3),o("metal",or(.015,.015,.12,10),0,.058,.24),o("metal",Zt(.042,.026,.15,.006),0,.07,.32),o("poly",Zt(.03,.01,.12,.004),0,.087,.315),o("poly",Zt(.046,.12,.024,.008),0,.018,.405),o("dark",Zt(.048,.095,.006,.003),0,.014,.419),Js(s,"metal",[0,-.035,.395],[0,.04,.23],.034,.012),Js(s,"metal",[0,-.032,.39],[0,-.018,.3],.03,.012),o("metal",Zt(.056,.052,.33,.006),0,.06,-.24),o("metal",Zt(.042,.016,.33,.004),0,.092,-.24),o("metal",Zt(.046,.022,.3,.005),0,.026,-.225),o("dark",Zt(.058,.004,.33,.001),0,.04,-.24);for(const I of[-1,1]){for(let G=0;G<4;G++)o("dark",Zt(.004,.011,.034,.0052),I*.028,.073,-.13-G*.05);o("cyan",Zt(.003,.0045,.11,.001),I*.0285,.049,-.2),o("dark",Zt(.004,.008,.04,.002),I*.028,.049,-.29)}for(let I=0;I<7;I++)o("edge",Zt(.03,.012,.006,.0015),0,.009,-.31-I*.011);o("dark",Zt(.034,.006,.09,.002),0,.015,-.345);for(let I=0;I<34;I++)o("edge",Zt(.024,.007,.006,.0015),0,.104,.2-I*.0175);o("metal",Zt(.022,.008,.6,.002),0,.099,-.09),o("dark",Zt(.02,.016,.014,.003),0,.114,-.38),o("metal",or(.012,.012,.03,12),0,.06,-.41),o("metal",or(.024,.024,.19,10),0,.06,-.52,0,0,Math.PI/10),o("dark",or(.0245,.0245,.004,10),0,.06,-.47,0,0,Math.PI/10),o("edge",or(.022,.024,.012,10),0,.06,-.612,0,0,Math.PI/10),o("dark",or(.008,.008,.004,12),0,.06,-.618),o("metal",Zt(.034,.012,.07,.003),0,.113,.02);for(const I of[-1,1])o("metal",Zt(.007,.05,.05,.003),I*.023,.144,.01,0,0,I*.06);o("metal",Zt(.054,.009,.058,.003),0,.174,.008,.05),o("metal",Zt(.04,.016,.03,.004),0,.112,.04),o("edge",or(.006,.006,.01,10),.03,.15,.02,0,Math.PI/2),o("edge",Zt(.01,.006,.012,.002),0,.181,.03),o("glass",new Le(.038,.042),0,.148,-.008),o("glove",Zt(.05,.07,.06,.02),.006,-.045,.18,-.38);for(let I=0;I<3;I++)o("glove",Dn(.0108,.012),.012,-.05-I*.023,.137+I*.009,0,0,Math.PI/2+.25),o("skin",Dn(.0086,.013),-.014,-.053-I*.023,.135+I*.009,0,0,Math.PI/2+.4),o("knuckle",Dn(.0108,.012),.022,-.048-I*.023,.143+I*.008,0,0,Math.PI/2);o("glove",Dn(.011,.016),.026,-.018,.128,0,0,.1),o("skin",Dn(.0096,.012),.024,-.004,.121,-.6,0,.1),o("glove",Dn(.012,.02),-.02,0,.15,1.25,0,.2),o("skin",Dn(.0105,.016),-.026,.014,.128,1.3,0,.25),Ph(s,[.02,-.09,.215],[.15,-.22,.52],.03,.045,-1),s.build(n,r);const a=Ch();a.add("glove",Zt(.03,.064,.078,.014),-.042,.034,-.175,0,0,.38);for(let I=0;I<4;I++)a.add("glove",Dn(.0098,.014),-.02,.014,-.146-I*.021,0,0,Math.PI/2-.2),a.add("skin",Dn(.0082,.014),.006,.01,-.146-I*.021,0,0,Math.PI/2-.5),a.add("knuckle",Dn(.01,.012),-.033,.016,-.146-I*.021,0,0,Math.PI/2);a.add("glove",Dn(.011,.022),-.028,.078,-.188,Math.PI/2,0,0),a.add("skin",Dn(.0098,.016),-.026,.08,-.218,Math.PI/2,0,0),Ph(a,[-.056,.004,-.13],[-.25,-.21,.17],.029,.044,1),a.build(e,r);const c=[-.056,.004,-.13],l=[-.25,-.21,.17],u=Sn(c,l,.24),f=new vt(new Xe(.007,.009,.004,14),r.cyan);f.position.set(u[0]-.004,u[1]+.034,u[2]),f.rotation.z=.5,e.add(f);const[h,d]=Rh(256,128,(I,G,H,nt,ot,pt)=>{I.clearRect(0,0,G,H),I.fillStyle="rgba(40,220,255,.22)",I.fillRect(4,4,G-8,H-8),I.strokeStyle="rgba(120,245,255,.85)",I.lineWidth=2,I.strokeRect(4,4,G-8,H-8),I.fillStyle="rgba(150,250,255,.95)",I.font="bold 22px monospace",I.textAlign="left",I.fillText("VITALS",14,30),I.textAlign="right",I.fillText(nt,G-14,30),I.strokeStyle="#9ffcff",I.lineWidth=3,I.beginPath();for(let Pt=10;Pt<G-10;Pt+=3){const kt=(Pt+ot*2)%96;I.lineTo(Pt,82-(kt>40&&kt<56?kt<46?(kt-40)*6:kt<50?36-(kt-46)*14:-20+(kt-50)*3.3:0))}I.stroke(),I.textAlign="left",I.font="bold 20px monospace",I.fillText(pt+" BPM",14,116)}),g=new vt(new Le(.11,.055),new oe({map:h,transparent:!0,blending:hn,depthWrite:!1,side:Fe})),x=new A(u[0]-.075,u[1]+.085,u[2]-.015);g.position.copy(x),g.quaternion.setFromRotationMatrix(new ne().lookAt(new A(-.15,.3,.55),x,new A(0,1,0))),e.add(g);const m=new A(u[0]-.004,u[1]+.036,u[2]),p=x.clone().sub(m),v=p.length(),M=new vt(new Pu(.04,v,16,1,!0).translate(0,-v/2,0),new oe({color:3129304,transparent:!0,opacity:.12,blending:hn,depthWrite:!1,side:Fe}));M.position.copy(x),M.quaternion.setFromUnitVectors(new A(0,-1,0),p.clone().negate().normalize()),e.add(M);const[_,b]=Rh(128,64,(I,G,H,nt,ot)=>{I.fillStyle="#03080a",I.fillRect(0,0,G,H);const pt=nt<5||ot;I.fillStyle=pt?"#ff4a28":"#8ff9ff",I.font="bold 40px monospace",I.textAlign="left",I.fillText(ot?"--":String(nt).padStart(2,"0"),8,44);for(let Pt=0;Pt<18;Pt++)I.fillStyle=Pt<nt?pt?"#ff6a3d":"#3fe9ff":"#14262a",I.fillRect(64+Pt%6*10,10+Math.floor(Pt/6)*16,7,12)}),T=new vt(new Le(.034,.017),new oe({map:_}));T.position.set(-.0283,.074,.02),T.rotation.set(0,-Math.PI/2,0),T.rotateX(.25),n.add(T);const P=new oe({color:1061690}),R=new oe({color:16730664}),S=[];for(let I=0;I<6;I++){const G=new vt(Zt(.003,.012,.012,.001),r.cyan);G.position.set(-.0185,-.055-I*.02,.012-I*.0035),G.rotation.x=.14,n.add(G),S.push(G)}const y=new vt(Zt(.012,.016,.04,.003),r.edge);y.position.set(.028,.072,.08),n.add(y);const D=new vt(new bo(.0024,14),new oe({color:16723992,transparent:!0,blending:hn,depthWrite:!1,depthTest:!1}));D.position.set(0,.153,-.007),D.renderOrder=5,n.add(D);const N=[new Bu(.0098,.011,36)];for(let I=0;I<4;I++)N.push(new Le(.0013,.004).translate(0,.0125,0).rotateZ(I*Math.PI/2));const O=new vt(Wu(N.map(I=>I.toNonIndexed())),new oe({color:16730666,transparent:!0,opacity:.9,blending:hn,depthWrite:!1,depthTest:!1}));O.position.copy(D.position),O.renderOrder=5,n.add(O);let L,V;return{muzzle:new A(0,.06,-.63),update(I,G,H,nt,ot,pt){y.position.z=.08+.03*H+.045*Math.sin(nt*Math.PI),D.scale.setScalar(1+ot*.8+H*.6);const Pt=I+100*Number(G);if(Pt!==L){b(I,G),L=Pt;const ie=G?0:Math.ceil(I/3);S.forEach((K,Q)=>K.material=5-Q<ie?I<5?R:r.cyan:P)}const kt=new Date(pt*1e3).toISOString().slice(14,19),te=Math.floor(pt*30)%48;kt+te!==V&&(d(kt,te,72+Math.round(18*Math.min(1,ot+H))),V=kt+te)}}}function J2(){const n=new he;Ut.add(n);const t=new Bm(12380927,2100,31,.181,.53,2);Ut.add(t,t.target);const e=_e(n,0,0,0,4,4,13956863);Ei(n,0,.51,0,2.7,.92,4.8,1054237),Ei(n,0,.06,0,.59,.12,.59,15663103,!0);for(const a of[-1,1])Ei(n,a*1.67,.48,0,1,.4,1.36,1186080),Ei(n,a*2.12,.46,0,.14,.12,.21,16720908,!0),_e(n,a*2.16,.44,0,1.3,1.3,16717578);const i=new vt(new Xe(.13,1,1,64,1,!0),new an({transparent:!0,depthWrite:!1,blending:hn,side:sn,vertexShader:`varying vec3 viewDir;varying vec3 n;varying float level;
 void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 viewDir=-p.xyz;n=normalMatrix*normal;level=uv.y;
 gl_Position=projectionMatrix*p;
 }`,fragmentShader:`varying vec3 viewDir;varying vec3 n;varying float level;
 void main(){
 float a=abs(dot(normalize(viewDir),normalize(n)));
 float fog=pow(a,1.35)*(.117+.32*level+.65*pow(level,8.));
 gl_FragColor=vec4(.47,.77,1.,fog*smoothstep(.2,2.,length(viewDir)));
 }`}));Ut.add(i);const r=new vt(new Le(1,1),new an({transparent:!0,depthWrite:!1,blending:hn,vertexShader:"varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p; void main(){
 float r=length(p);
 float grit=fract(sin(dot(floor(p*vec2(370.,620.)),vec2(45.8,85.4)))*4524.);
 gl_FragColor=vec4(.42,.71,1.,(.118+.16*grit)*(1.-smoothstep(.36,1.,r)));
 }`}));r.rotation.x=-Math.PI/2,Ut.add(r);const s=new pe(0,1,0),o=new pe;return(a,c)=>{const l=n.position,u=t.target.position;l.set(5.65*Math.cos(a*.46),16+Math.sin(a*.83),5.6+3*Math.sin(a*.37)),u.set(5.32*Math.sin(a*.73-.35),.01,10+7.1*Math.sin(a*.42+.23));const f=Math.max(0,c-22);l.z+=f,u.z+=f,l.x+=ae(l.z),u.x+=ae(u.z),t.position.copy(l);const h=o.subVectors(l,u).length(),d=h*Math.tan(t.angle);i.position.lerpVectors(l,u,.5),i.scale.set(d,h,d),i.quaternion.setFromUnitVectors(s,o.normalize()),r.position.copy(u),r.position.y=.031,r.scale.set(2*d,2*d,1),e.material.opacity=.87+.1*Math.sin(a*27),t.intensity=2600*ke.smoothstep(c,-8,-4)}}const Q2=""+new URL("armor-C_lh4ezo.webp",import.meta.url).href,tM=""+new URL("faces-DUn-uiy5.webp",import.meta.url).href;function Wd(n,t){const e=new Ao().load(n);return e.colorSpace=Ne,e.anisotropy=4,new be({map:e,color:new Bt().setScalar(t),emissiveMap:e,emissive:7500402,roughness:.63,metalness:.08,side:Fe})}const go=Wd(Q2,1.24),Xa=Wd(tM,1.04),ue=1185051,$e=5989742,Qs=11251886,Nn=16720392;go.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
 float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 outgoingLight+=vec3(.10,.23,.33)*edge;
 #include <opaque_fragment>`)};go.bumpMap=go.map;go.bumpScale=.0014;Xa.bumpMap=Xa.map;Xa.bumpScale=18e-5;const _r=(n,t,e,i)=>{const r=new he;return n.add(r),r.position.set(t,e,i),r};function ts(n,t,e=-1){const i=[],r=[],s=[],o=[],a=e>=0,c=a?64:20;for(let h=0;h<t.length;h++){const[d,g,x,m,p,v,M=0,_=0]=t[h];for(let b=0;b<=c;b++){const T=Math.PI*2*b/c,P=Math.sin(T),R=Math.cos(T),S=R>0,y=g*P;let D=x*R;if(a&&S){const O=(L,V,I,G)=>Math.exp(-(((Math.abs(y)-L)/I)**2+((d-V)/G)**2));D=x*Math.pow(R,.68)+R*(.027*O(0,-.011,.015,.024)+.012*O(0,.01,.011,.042)-.009*O(.036,.019,.021,.014)+.006*O(.038,.035,.034,.01)+.009*O(0,-.045,.04,.016)+.009*O(0,-.075,.03,.019))}if(i.push(y+_,d,D+M),a){const O=S?m+P*v:312+P*124;r.push((e%2*627+O)/1254,1-(Math.floor(e/2)*627+(S?p:6+Math.abs(R)*9))/1254)}else r.push((S?m+P*v:512+92*P)/1024,1-(S?p:475+50*R)/1536);const N=S?.58+.42*Math.min(1,R*2):.46;if(s.push(N,N,N),h&&b){const O=h*(c+1)+b;o.push(O-c-2,O-1,O,O-c-2,O,O-c-1)}}}const l=new de;for(let[h,d,g]of[["position",i,3],["uv",r,2],["color",s,3]])l.setAttribute(h,new zt(d,g));l.setIndex(o),l.computeVertexNormals();const u=a?Xa:go;u.vertexColors=!0;const f=new vt(l,u);return n.add(f),f}function eM(n,t){const e=_r(n,0,.727,.047),i=[[.14,.001,.01,4,5,-.024],[.135,.046,.066,6,133,-.022],[.116,.075,.097,8,193,-.022],[.092,.087,.109,30,212,-.017],[.054,.091,.115,147,222,-.013],[.02,.087,.112,253,218,-.009],[-.01,.084,.109,345,211,-.008],[-.043,.074,.097,448,191,.001],[-.073,.056,.078,540,147,.013],[-.091,.035,.048,583,94,.038],[-.096,.002,.01,593,12,.062]],r=[];for(let c=0;c<i.length-1;c++)for(let l=0;l<5;l++){const[u,f,h,d,g,x]=i[c].map((m,p)=>ke.lerp(m,i[c+1][p],l/5));r.push([u,f,h,315,d*(t===1?1.02:1),g,x])}ts(e,r,t);const s=[.042,.04,.047,.046][t],o=[.02,.017,.024,.02][t];We(e,(c,l,u)=>{for(let f of[-1,1])c(.088*f,.003,0,.025,.058,.044,ue),c(.097*f,.009,.009,.012,.037,.034,$e),c(.098*f,.009,.028,.008,.018,.006,Nn,0,!0),u([[.093*f,.002,-.01],[.104*f,-.052,-.044],[.072*f,-.132,-.065],[.052*f,-.138,-.025]],.006,ue),u([[.092*f,.003,-.018],[.115*f,-.046,-.062],[.079*f,-.119,-.081],[.061*f,-.158,-.062]],.003,$e);l(s,o,.092,.017,.008,ue),l(s,o,.098,.012,.006,Nn,!0),l(s,o,.102,.005,.003,16770482,!0),u([[.078,.031,.052],[.09,.006,.035],[.081,-.033,.031],[.056,-.071,.049]],.005,$e)}),We(e,(c,l,u)=>{l(s,o,.104,.042,.007,ue),l(s,o,.109,.034,.005,Qs),l(s,o,.113,.028,.005,ue),l(s,o,.116,.018,.004,Nn,!0),l(s,o,.12,.006,.003,16770482,!0);for(let f of[-1,1]){u([[.094*f,.017,.016],[.08*f,.057,.042],[.059*f,.081,.062]],.005,ue);for(let h=0;h<3;h++)c(f*.094,.027-h*.012,.032,.018,.005,.012,h===1?Nn:Qs,0,h===1);if(u([[f*.104,-.01,-.026],[f*.118,-.108,-.005],[f*.086,-.146,.064]],.007,ue),t===1||t===3){c(f*.037,-.056,.096,.071,.075,.045,ue,f*.37),l(f*.057,-.055,.121,.047,.015,$e),l(f*.057,-.055,.132,.036,.008,ue);for(let h=-1;h<=1;h++)c(f*.057,-.055+h*.008,.138,.028,.003,.003,Qs)}}if(t===1||t===3){c(0,-.044,.119,.054,.065,.038,$e);for(let f=0;f<5;f++)c(0,-.025-f*.01,.139,.045-f*.004,.006,.006,ue)}if(t!==3){c(0,.031,.092,.172,.022,.03,ue);for(const f of[-1,1])l(f*.032,.031,.108,.021,.012,ue),l(f*.032,.031,.115,.016,.004,Nn,!0)}t===3&&(c(0,.03,.097,.169,.05,.024,ue),c(0,.023,.112,.145,.006,.004,Nn,0,!0))});const a=_e(e,0,.031,.13,.24,.1,Nn);return{head:e,aura:a}}function nM(n,t,e,i){const r=d=>e===1?d:1024-d,s=_r(n,e*.114,.946,0);ts(s,[[.125,.084,.111,r(605),660,61],[.044,.118,.134,r(603),747,77],[-.12,.117,.12,r(615),867,81],[-.23,.103,.114,r(620),945,65],[-.36,.082,.09,r(623),1015,54],[-.423,.073,.077,r(626),1056,49]]);const o=_r(s,0,-.402,0);ts(o,[[.081,.069,.071,r(627),996,44],[.014,.086,.102,r(630),1055,53],[-.059,.079,.086,r(631),1119,45],[-.17,.081,.083,r(648),1207,50,-.019],[-.302,.061,.068,r(645),1330,38],[-.393,.066,.088,r(649),1402,36,.01],[-.462,.074,.143,r(668),1461,41,.059],[-.531,.077,.151,r(671),1506,41,.061],[-.538,.002,.002,r(671),1510,1,.06]]);const a=_r(t,e*.239,.507,0);a.rotation.x=-.43,ts(a,[[.093,.012,.022,r(683),291,13],[.058,.079,.099,r(689),316,31],[-.019,.105,.118,r(692),363,49],[-.116,.081,.098,r(705),414,37],[-.226,.075,.077,r(727),457,31],[-.303,.064,.065,r(749),505,28]]);const c=[8227218,15064784,10061941,8923938][i];We(a,(d,g,x)=>{d(.011*e,.029,0,.167,.063,.19,c,-e*.32),d(.076*e,-.017,0,.07,.102,.168,c,-e*.51),d(.009*e,.062,0,.111,.018,.148,$e,-e*.32),d(.056*e,-.037,.036,.095,.102,.145,ue,-e*.28),d(.037*e,-.018,.111,.088,.052,.014,c,-e*.32);for(let m=0;m<=i;m++)d(e*(.012+m*.016),-.008-m*.005,.122,.007,.026,.005,ue,-e*.32);for(let m=0;m<3;m++)d(e*.083,-.083-m*.021,.033,.03,.013,.089,$e);x([[.058*e,.047,.073],[.103*e,-.024,.065],[.094*e,-.132,.042],[.068*e,-.235,.015]],.009,ue)}),We(o,(d,g,x)=>{d(0,0,.087,.119,.132,.036,ue),d(0,.016,.108,.092,.074,.017,c);for(let m=0;m<3;m++)d(0,-.057-.038*m,.085-.008*m,.11-m*.009,.031,.025,$e);x([[e*.073,.02,.013],[e*.085,-.129,.03],[e*.059,-.334,.015]],.012,Qs)});const l=_r(a,0,-.282,0),f=new pe(e===1?.006:-.12,.292,e===1?.493:.276).sub(a.position).sub(new pe(0,-.282,0).applyQuaternion(a.quaternion)),h=f.length();return l.quaternion.setFromUnitVectors(new pe(0,-1,0),f.normalize().applyQuaternion(a.quaternion.clone().invert())),ts(l,[[.048,.052,.054,r(749),495,25],[-.026,.074,.077,r(762),540,30],[-h*.46,.069,.066,r(792),602,28],[-h*.81,.051,.049,r(814),660,22],[-h,.048,.05,r(829),693,19]]),We(l,(d,g,x)=>{for(let m of[-1,1])x([[.055*m,0,.024],[.064*m,-h*.4,.041],[.039*m,-h*.87,.036]],.008,m>0?$e:ue);d(0,-h,0,.106,.125,.12,ue);for(let m=0;m<4;m++)d(0,-h+.042-m*.025,.056,.098,.021,.028,$e)}),{thigh:s,shin:o,arm:a,s:e}}const qa=[[-1.62,6],[2.13,2],[.1,-3],[2,-13],[4,-19],[-2,-24],[-3,-32],[1.7,-37.6]];function iM(n){const t=_r(Ut,0,0,0),e=_r(t,0,.94,0),i=[0,1,3,2,3,1,2,0][n];t.scale.setScalar([1.02,.965,1,1.045][i]),ts(e,[[.665,.071,.075,512,204,47],[.61,.116,.094,512,242,65],[.565,.169,.113,512,265,111],[.499,.222,.139,512,303,141],[.372,.221,.166,512,401,146],[.264,.196,.146,512,480,137],[.143,.17,.119,512,557,118],[.1,.179,.135,512,601,128],[.032,.196,.133,512,653,135],[-.077,.183,.124,512,732,124],[-.126,.088,.078,512,763,62]]);const{head:r,aura:s}=eM(e,i),o=[-1,1].map(l=>nM(t,e,l,i));We(e,(l,u,f)=>{for(let h of[-1,1]){for(let d=0;d<4;d++)l(.106*h,.485-d*.043,.122+d*.009,.112,.036,.035,d%2?3488835:4542294,h*.21),l(.144*h,.496-d*.043,.155+d*.009,.014,.01,.006,Qs);l(.148*h,.49,.154,.049,.105,.021,ue,-.25*h),l(.148*h,.495,.167,.035,.04,.009,$e,-.25*h);for(let d=0;d<3;d++)l(.148*h,.49+d*.009,.174,.026,.004,.004,Nn,0,!0);f([[h*.065,.608,.025],[h*.131,.56,.117],[h*.13,.469,.166],[h*.178,.301,.102]],.012,ue);for(let d=0;d<2;d++)l(h*(.044+.081*d),.13,.133,.074,.13,.059,ue),l(h*(.044+.081*d),.164,.166,.068,.041,.017,$e);l(.19*h,.065,0,.084,.117,.172,ue),l(.191*h,.081,.091,.07,.046,.017,$e),l(.198*h,.528,.088,.062,.027,.069,ue),l(.204*h,.526,.127,.031,.008,.011,Nn,0,!0),f([[h*.12,.608,-.04],[h*.2,.574,-.094],[h*.215,.368,-.146],[h*.149,.108,-.141]],.011,ue),l(.139*h,.298,-.15,.063,.411,.073,$e)}l(0,.321,-.159,.248,.408,.107,ue);for(let h=0;h<9;h++)l(0,.165+h*.041,-.215,.102,.032,.026,$e),l(0,.165+h*.041,-.231,.051,.005,.004,Nn,0,!0);l(-.089,.362,.299,.122,.143,.425,ue),l(-.089,.392,.494,.114,.102,.304,$e),l(-.089,.382,.641,.13,.113,.074,ue),l(-.089,.454,.362,.075,.058,.128,ue),u(-.089,.384,.683,.093,.025,$e),u(-.089,.384,.699,.069,.016,ue),u(-.089,.384,.71,.035,.01,Nn,!0);for(let h=0;h<7;h++)l(-.089,.411,.421+h*.028,.13,.079,.014,ue);l(-.089,.268,.375,.079,.188,.087,ue),l(-.089,.359,.594,.132,.009,.099,16733202,0,!0)});const a=_e(e,-.089,.384,.731,.2,.2,Nn),c=new vt(new bo(.385,20),new oe({color:0,transparent:!0,opacity:.5}));return c.rotation.x=-Math.PI/2,c.position.y=.036,t.add(c),{g:t,body:e,head:r,p:t.position,legs:o,pulse:a,aura:s,phase:n}}function Lh(n,t,e,i){const{damp:r,smoothstep:s}=ke,{sin:o,cos:a}=Math;if(n.down){n.down=Math.min(1,n.down+t*1.26);const g=s(n.down,0,.48),x=s(n.down,.23,.93);n.aura.visible=n.pulse.visible=!1;for(const{thigh:m,shin:p,s:v}of n.legs)m.rotation.x=-g*(1.18+.19*v)+.85*x,p.rotation.x=1.86*g-1.42*x;n.body.rotation.x=.47*g-.69*x,n.head.rotation.x=.39*g,n.body.position.y=.94-.36*g+.27*x,n.g.rotation.x=-1.39*x,n.p.y=.092*x;return}n.phase+=e*4.88,n.weight=r(n.weight,Math.min(1,e/t/1.12),12,t);const c=n.weight,l=o(n.phase),u=a(n.phase*2),f=.921-.043*c*u-n.duck-.049*n.burst;for(const{thigh:g,shin:x,arm:m,s:p}of n.legs){const v=n.lean;g.rotation.z=.058*p+v*.21*p*l*c,m.rotation.z=.066*p+.072*v+.082*p*n.burst,m.rotation.x=-.43+.074*c*l-.18*Math.max(0,n.flinch/.16);const M=p*(.072*(1-c)+.245*l*c*(1-.64*Math.abs(v))),_=(.127+.04*n.burst)*c*Math.max(0,p*a(n.phase))**2,b=f-.107-_,T=Math.acos(ke.clamp((b*b+M*M-.402**2-.433**2)/(2*.402*.433),-1,1));g.rotation.x=-Math.atan2(M,b)-Math.atan2(.433*o(T),.402+.433*a(T)),x.rotation.x=T,g.position.y=.946+f-.929}const h=Math.max(0,n.flinch/.16),d=n.timer>3.24?(n.timer-3.24)/.21:0;n.body.position.y=f+.013*o(i*3.1+n.seed),n.body.position.x=.052*l*c+.067*n.lean,n.body.rotation.y=.126*c*a(n.phase)+.074*o(i*2.1+n.phase)+.39*h+.16*n.lean,n.body.rotation.z=.071*l*c+.26*h-.22*n.lean,n.body.rotation.x=r(n.body.rotation.x,n.alert?.032+.18*n.burst-.4*h-.19*d:.19+.083*o(i*2.6+n.seed),14,t),n.head.rotation.y=r(n.head.rotation.y,n.alert?-.7*n.body.rotation.y:.65*o(i*1.1+n.phase),8,t),n.head.rotation.z=.14*n.lean+.072*o(i*4+n.seed),n.head.rotation.x=-n.body.rotation.x+.052+.017*o(i*2.5)+h*.13,n.pulse.visible=n.alert&&(n.timer<.7||d>0),n.pulse.scale.setScalar(d?1.37*d:.15+.5*Math.max(0,1-n.timer/.7)),n.flinch-=t,n.aura.scale.setScalar(n.timer<.57?.16:.069)}function Ih(n=0,t=0){const e=Math.hypot(n,t);if(e<=.17)return[0,0];const i=(Math.min(e,1)-.17)/(.83*e);return[n*i,t*i]}const ye={x:0,z:0,turn:0,tilt:0,fire:!1,focus:!1,sprint:!1,using:!1};let xa=null,va=[],ks=0,Dh=0,au=!1;function rM(){au=!0}const es=n=>document.getElementById(n);let Uh;function lu(n){ye.using!==n&&(n&&(Uh=es("info").innerHTML),ye.using=n,document.documentElement.classList.toggle("gamepad",n),document.querySelector("#start small").textContent=n?"A / ×":"ENTER ↵",es("info").innerHTML=n?["Move|Left stick","Look|Right stick","Sprint|Hold L3","Fire|RT / R2","Focus|LT / L2","Crouch|B / Circle","Lean|D-pad ← / →","Threat pulse|LB / L1","Bullet time|RB / R1","Recharge|X / Square","Lift / chip|A / Cross","Pause|Menu / Options","Select|A / Cross","Back|B / Circle"].map(t=>"<label>"+t.replace("|","<span>")+"</span></label>").join(""):Uh)}for(const n of["keydown","pointerdown"])window.addEventListener(n,()=>lu(!1));function Nh(){return[...document.querySelectorAll("main button, main input, footer button")].filter(n=>n.offsetWidth)}function sM(n,t,e,i,r,s,o){let a=[];try{a=Array.from((globalThis.TrocaderoPad?.read()??navigator.getGamepads?.())||[]).filter(y=>y?.connected)}catch{}const c=a.find(y=>y.index===xa);!c&&xa!==null&&(t&&ye.using&&e(),lu(!1),va=[],ks=0,xa=null);const l=c||a[0],[u,f]=Ih(...l?.axes||[]),[h,d]=Ih(...l?.axes.slice(2)||[]),g=l?.buttons.map(y=>y.pressed||y.value>.35)||[];au&&(au=!1,va=g.map(()=>!0));const x=y=>g[y]&&!va[y],m=x(0),p=x(1),v=x(9),M=x(2),_=x(4),b=x(5),T=u||f||h||d||g.some(Boolean);if(ye.stance=t?p?0:x(14)?-1:x(15)?1:void 0:void 0,va=g,Object.assign(ye,{x:u,z:f,turn:h,tilt:d,take:m,fire:!!g[7],focus:!!g[6],sprint:!!g[10]}),!l||(xa=l.index,!document.hasFocus()))return;if(T&&lu(!0),t){ks=0,v?e():b?o():_?s():M&&r();return}if(!ye.using)return;const P=Nh();let R=P.includes(document.activeElement)?document.activeElement:P[0];if(!R)return;const S=g[12]||f<-.5?-1:g[13]||f>.5?1:g[14]||u<-.5?-2:g[15]||u>.5?2:0;S&&(S!==ks||n>=Dh)&&(Dh=n+(S===ks?140:380),Math.abs(S)===2&&R.type==="range"?(R.value=Number(R.value)+Math.sign(S),R.dispatchEvent(new Event("input"))):R=P[(P.indexOf(R)+Math.sign(S)+P.length)%P.length]),ks=S,R.focus(),p&&!es("panel").hidden?(es("back").click(),es("start").focus()):v&&es("panel").hidden||m&&R.id==="start"?i():m&&R.type!=="range"&&(R.click(),R.offsetWidth||Nh()[0]?.focus())}const to=384,eo=216,ul=document.createElement("canvas");ul.width=to;ul.height=eo;const Jn=ul.getContext("2d"),xo=new Ki(ul);xo.minFilter=xo.magFilter=Yn;xo.generateMipmaps=!1;function Xd(n){const t=document.createElement("canvas");t.width=t.height=n;const e=t.getContext("2d"),i=e.createImageData(n,n),r=n/2;for(let s=0;s<n;s++)for(let o=0;o<n;o++){const a=(o+.5-r)/r,c=(s+.5-r)/r*1.08,l=a*a+c*c,u=(s*n+o)*4;if(l>=1){i.data[u+3]=0;continue}const f=Math.sqrt(1-l),h=a/(f+.25),d=c/(f+.25);i.data[u]=128+Math.max(-127,Math.min(127,h*72)),i.data[u+1]=128+Math.max(-127,Math.min(127,d*72)),i.data[u+2]=Math.min(255,255*Math.pow(1-l,.35)),i.data[u+3]=255*Math.min(1,(1-l)*9)}return e.putImageData(i,0,0),t}const oM=Xd(48),Fh=Xd(12),Ni=[],ar=[];let mr=-1,Hs=1;function qd(n){Ni.push({x:Math.random()*to,y:Math.random()*eo*(n?.75:1),r:n?2.6+Math.random()*3.6:.8+Math.random()*1.4,v:0,stick:Math.random()*4,age:0})}for(let n=0;n<46;n++)qd(n<9);function aM(){mr<0&&(mr=0)}function lM(n,t,e=0){Hs+=(t-Hs)*Math.min(1,n*(t?.6:.08)),t&&Ni.length<110&&Math.random()<n*(5+e*2)&&qd(Math.random()<.18),Jn.globalCompositeOperation="source-over",Jn.fillStyle="rgb(128,128,0)",Jn.globalAlpha=1,Jn.clearRect(0,0,to,eo);for(let i=ar.length;i--;){const r=ar[i];if(r.life-=n*.12,r.life<=0){ar.splice(i,1);continue}Jn.globalAlpha=Math.min(1,r.life*1.5)*Hs,Jn.drawImage(Fh,r.x-r.r,r.y-r.r,r.r*2,r.r*2)}for(let i=Ni.length;i--;){const r=Ni[i];if(r.age+=n,r.r>3.9&&(r.stick-=n)<0&&(r.v=Math.min(60,r.v+n*(18+r.r*3)),r.y+=r.v*n,r.x+=Math.sin(r.y*.09+r.r)*n*7,Math.random()<n*14&&ar.push({x:r.x+(Math.random()-.5)*r.r*.4,y:r.y-r.r*.9,r:.7+Math.random()*1.3,life:1}),r.r-=n*.25,Math.random()<n*.8&&(r.stick=.3+Math.random()*1.5,r.v=0)),r.y>eo+12||r.r<.8||!t&&Math.random()<n*.05){Ni.splice(i,1);continue}Jn.globalAlpha=Hs*Math.min(1,r.age*3),Jn.drawImage(r.r>2.6?oM:Fh,r.x-r.r,r.y-r.r*1.1,r.r*2,r.r*2.2)}if(mr>=0){mr+=n*2.6;const i=mr*to*1.3-to*.15;Jn.globalAlpha=1,Jn.clearRect(0,0,Math.max(0,i),eo);for(let r=Ni.length;r--;)Ni[r].x<i&&Ni.splice(r,1);for(let r=ar.length;r--;)ar[r].x<i&&ar.splice(r,1);mr>1&&(mr=-1)}return xo.needsUpdate=!0,Hs}function Yd(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new Ki(e);return i.colorSpace=Ne,i}const cM=Yd(128,(n,t)=>{for(let e=0;e<14;e++){const i=t/2+(Math.random()-.5)*t*.36,r=t/2+(Math.random()-.5)*t*.36,s=t*(.16+Math.random()*.2),o=n.createRadialGradient(i,r,0,i,r,s);o.addColorStop(0,"rgba(255,255,255,.34)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o,n.fillRect(0,0,t,t)}}),uM=Yd(64,(n,t)=>{const e=n.createLinearGradient(0,0,t,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.25,"rgba(205,220,255,.6)"),e.addColorStop(.38,"rgba(255,255,255,1)"),e.addColorStop(.62,"rgba(255,255,255,1)"),e.addColorStop(.75,"rgba(205,220,255,.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,t,t)});function fM(n,t){const e=[],i=[],r=[],s=[],o=[];function a(f,h,d){const g=e.length/3,x=new A().subVectors(h,f),m=new A(x.y,-x.x,0).normalize().multiplyScalar(d);for(const[p,v,M]of[[f,-1,0],[f,1,1],[h,-1,0],[h,1,1]])e.push(p.x+m.x*v,p.y+m.y*v,p.z),i.push(M,0),s.push(p.x+m.x*v*7,p.y+m.y*v*7,p.z),o.push(M,0);r.push(g,g+1,g+2,g+1,g+3,g+2)}function c(f,h,d,g){const x=[f];for(let m=1;m<12;m++){const p=m/12;x.push(new A().lerpVectors(f,h,p).add(new A((Math.random()-.5)*7*d,(Math.random()-.5)*2,0)))}x.push(h);for(let m=1;m<x.length;m++)if(a(x[m-1],x[m],d),g<2&&Math.random()<.22){const p=x[m].clone().add(new A((Math.random()-.5)*26,-8-Math.random()*16,0));c(x[m],p,d*.55,g+1)}}c(new A((Math.random()-.5)*10,40,0),new A((Math.random()-.5)*20,-4,0),.9,0);const l=new de;l.setAttribute("position",new zt(e,3)),l.setAttribute("uv",new zt(i,2)),l.setIndex(r),n.geometry?.dispose(),n.geometry=l;const u=new de;u.setAttribute("position",new zt(s,3)),u.setAttribute("uv",new zt(o,2)),u.setIndex(r),t.geometry?.dispose(),t.geometry=u}function hM(n,t,e){const i=new vt(new de,new oe({map:uM,color:15791359,transparent:!0,blending:hn,depthWrite:!1,fog:!1,side:Fe}));i.visible=!1,i.frustumCulled=!1,n.add(i);const r=new vt(new de,i.material.clone());r.material.color.set(9211135),r.frustumCulled=!1,i.add(r);const s=new vt(new Le(260,90),new oe({color:9414358,transparent:!0,opacity:0,blending:hn,depthWrite:!1,fog:!1}));n.add(s);const o=[],a=new el({map:cM,color:12568268,transparent:!0,depthWrite:!1,opacity:.5});for(const[g,x]of t)for(let m=0;m<7;m++){const p=new wu(a.clone());p.userData={x:g,z:x,phase:m/7,spin:Math.random()*6},n.add(p),o.push(p)}const c=n.background.clone(),l=new Bt(8226996);let u=3+Math.random()*3,f=0,h=0,d=-1;return(g,x,m,p)=>{if(u-=x,u<0&&p){u=7+Math.random()*12,f=.5,fM(i,r);const v=m.z-55-Math.random()*25,M=ae(Math.max(-6,v))+(Math.random()-.5)*5;i.position.set(M,34,v),i.scale.setScalar(1.4),s.position.set(M,30,v-20),d=.6+Math.random()*1.8}if(d>=0&&(d-=x)<0&&(e?.(),d=-1),f>0){f-=x;const v=f>.4?1:f>.3?.2:f>.22?.9:f>.12?.3:f/.12*.6;i.visible=!0,i.material.opacity=v,r.material.opacity=v*.45,s.material.opacity=v*.18,h=v}else i.visible=!1,s.material.opacity=0,h=Math.max(0,h-x*4);n.background.copy(c).lerp(l,h*.8);for(const v of o){const{x:M,z:_,phase:b,spin:T}=v.userData,P=(g*.22+b)%1;v.position.set(M+ae(_)+Math.sin(g*.7+T)*.6*P+P*.5,.1+P*2.2,_+Math.cos(g*.5+T)*.2*P);const R=.5+P*1.8;v.scale.set(R,R,1),v.material.opacity=Math.sin(P*Math.PI)*.11*(p?1:0),v.material.rotation=T+P*.8,v.visible=Math.abs(_-m.z)<46}return h}}const dM=""+new URL("s01-BokLbcY5.webp",import.meta.url).href,pM=""+new URL("s02-B9LIhqLo.webp",import.meta.url).href,mM=""+new URL("s06-COqhuCVa.webp",import.meta.url).href,gM=""+new URL("s07-DqEg0FAg.webp",import.meta.url).href,xM=""+new URL("s08-_w1zv1sB.webp",import.meta.url).href,vM=""+new URL("s09-CTmnt_9N.webp",import.meta.url).href,_M=""+new URL("s10-DTydt3G6.webp",import.meta.url).href,cc="Unknown caller",_a="The Hunter",Ma="The Benefactor",MM={intro:[{img:dM,from:"52% 40%",lines:[["","NEO TOKYO  //  2099"],[cc,"They tell me you are the best retrieval man left in Neo Tokyo."],[cc,"Sanei Labs. Fifth floor server vault. One microchip, designation K-09."],[_a,"Who is asking?"],[cc,"Your benefactor. Bring me the chip and name your price."]]},{img:pM,from:"50% 60%",lines:[["","SHINJUKU  //  02:14"],[_a,"One street. Five floors. Then I get paid."]]}],ending:[{img:mM,from:"50% 50%",fx:"alarm",lines:[["SANEI SECURITY","Vault sealed. Target contained. Drop the weapon."],[_a,"No guards on the top floor. No alarms. It was a setup."]]},{img:gM,from:"40% 45%",lines:[[Ma,"You really are the best. That is exactly why I chose you."],[_a,"You. You hired me."],[Ma,"I never wanted the chip, hunter."]]},{img:xM,from:"50% 40%",lines:[[Ma,"Goodnight."]],after:"shot"},{img:vM,from:"50% 50%",lines:[[Ma,"Seal him. Keep the gene alive, whatever it takes."],["Lab technician","Subject stable. Beginning cryo-storage."]]},{card:"50 YEARS LATER",lines:[["",""]],hold:3.2},{img:_M,from:"55% 45%",fx:"alarm",lines:[["","MILITARY RESEARCH FACILITY  //  2149"],["System","Subject K. Gene fusion with alien tissue: 61 percent. Vital signs rising."],["Lab technician","He is waking up. That is not possible."]]},{card:"NIGHTFALL",sub:"Prelude complete  //  To be continued",lines:[["",""]],hold:5}]},yM=`
#story{position:fixed;inset:0;z-index:20;background:#000;overflow:hidden;cursor:pointer;touch-action:none}
#story .img{position:absolute;inset:-2%;background:center/cover no-repeat;opacity:0;transform:scale(1);transition:opacity .9s ease,transform 14s linear}
#story .img.on{opacity:1;transform:scale(1.09)}
#story .bar{position:absolute;left:0;right:0;height:11vh;background:#000;z-index:2}
#story .bar.t{top:0}#story .bar.b{bottom:0}
#story .alarm{position:absolute;inset:0;z-index:1;background:radial-gradient(ellipse at center,transparent 40%,#ff1a0a55);opacity:0;mix-blend-mode:screen;pointer-events:none}
#story .alarm.on{animation:storyAlarm 1.1s infinite}
@keyframes storyAlarm{50%{opacity:1}}
#story .flash{position:absolute;inset:0;z-index:4;background:#fff;opacity:0;pointer-events:none}
#story .sub{position:absolute;left:8vw;right:8vw;bottom:13.5vh;z-index:3;text-align:center;text-shadow:0 2px 8px #000,0 0 2px #000}
#story .who{font:500 clamp(11px,1vw,15px) 'IBM Plex Mono';color:var(--red);letter-spacing:.2em;min-height:1.3em}
#story .line{font:600 clamp(19px,2.2vw,36px)/1.25 'Barlow Condensed';letter-spacing:.05em;text-transform:none;color:#f2f2eb;margin-top:.3em;min-height:1.25em}
#story .card{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:opacity 1.2s}
#story .card.on{opacity:1}
#story .card b{font:400 clamp(44px,8vw,130px)/1 Anton;letter-spacing:.04em;color:#eeeee7;width:auto;height:auto;background:none;box-shadow:none;transform:none;margin:0}
#story .card small{font:500 clamp(12px,1.2vw,18px) 'IBM Plex Mono';color:var(--red);letter-spacing:.25em;margin:1.4em 0 0}
#story .skip{position:absolute;right:3.6vw;top:3.4vh;z-index:5;padding:10px 0 10px 16px;font:500 11px 'IBM Plex Mono';letter-spacing:.14em;color:#ffffffa0}
`;let Gt,Yt=null;function pn(n,t,e){const i=document.createElement(n);return t&&(i.className=t),e.appendChild(i),i}function SM(){const n=document.createElement("style");n.textContent=yM,document.head.appendChild(n),Gt=pn("div","",document.body),Gt.id="story",Gt.hidden=!0,Gt.imgs=[pn("div","img",Gt),pn("div","img",Gt)],Gt.alarm=pn("div","alarm",Gt),pn("div","bar t",Gt),pn("div","bar b",Gt);const t=pn("div","sub",Gt);Gt.who=pn("div","who",t),Gt.line=pn("div","line",t),Gt.card=pn("div","card",Gt),Gt.cardTitle=pn("b","",Gt.card),Gt.cardSub=pn("small","",Gt.card),Gt.flash=pn("div","flash",Gt),Gt.skip=pn("div","skip",Gt),Gt.addEventListener("pointerdown",e=>{e.stopPropagation(),e.target===Gt.skip?ja():Ya()}),window.addEventListener("keydown",e=>{Yt&&(e.preventDefault(),e.stopPropagation(),!e.repeat&&(e.code==="Escape"||e.code==="KeyP"?ja():Ya()))},!0)}function jd(n,t){Gt||SM(),Yt={shots:MM[n],hooks:t,shot:-1,line:0,t:0,lineT:0,flip:0,padPrev:[!0,!0,!0,!0]},Gt.hidden=!1,Gt.skip.textContent=document.documentElement.classList.contains("gamepad")?"A  NEXT     B  SKIP":matchMedia("(pointer:coarse)").matches?"SKIP  ›":"CLICK / ENTER  NEXT     ESC  SKIP",Gt.imgs.forEach(i=>{i.classList.remove("on"),i.style.backgroundImage=""}),Gt.card.classList.remove("on"),Gt.alarm.classList.remove("on"),Yu(0)}const Zd=()=>!!Yt;function Yu(n){const t=Yt.shots[n];if(!t){ja();return}Yt.shot=n,Yt.line=0,Yt.t=0;const e=Gt.imgs[Yt.flip];Gt.imgs[1-Yt.flip].classList.remove("on"),t.img&&(Yt.flip=1-Yt.flip,e.style.transition="none",e.classList.remove("on"),e.style.backgroundImage=`url(${t.img})`,e.style.transformOrigin=t.from||"50% 50%",e.offsetWidth,e.style.transition="",requestAnimationFrame(()=>e.classList.add("on"))),Gt.alarm.classList.toggle("on",t.fx==="alarm"),t.fx==="alarm"&&Yt.hooks.sfx?.("alarm"),Gt.card.classList.toggle("on",!!t.card),Gt.cardTitle.textContent=t.card||"",Gt.cardSub.textContent=t.sub||"",t.card&&Yt.hooks.sfx?.("boom"),Kd()}function Kd(){const n=Yt.shots[Yt.shot],[t,e]=n.lines[Yt.line];Gt.who.textContent=t,Gt.line.textContent=e,Yt.lineT=0,Yt.lineDur=n.hold||Math.max(2.6,1.2+e.length*.055),e&&Yt.hooks.sfx?.("tick")}function Ya(){if(!Yt)return;const n=Yt.shots[Yt.shot];if(Yt.line+1<n.lines.length){Yt.line++,Kd();return}if(n.after==="shot"){Yt.hooks.sfx?.("shot"),Gt.flash.style.transition="none",Gt.flash.style.opacity=1,Gt.imgs.forEach(e=>e.classList.remove("on")),Gt.who.textContent=Gt.line.textContent="",requestAnimationFrame(()=>{Gt.flash.style.transition="opacity 1.6s",Gt.flash.style.opacity=0});const t=Yt.shot+1;Yt.wait=1.8,Yt.waitShot=t;return}Yu(Yt.shot+1)}function ja(){if(!Yt)return;const n=Yt.hooks.done;Yt=null,Gt.hidden=!0,Gt.alarm.classList.remove("on"),n?.()}function EM(n){if(!Yt)return;if(Yt.wait){Yt.wait-=n,Yt.wait<=0&&(Yt.wait=0,Yu(Yt.waitShot));return}Yt.lineT+=n,Yt.lineT>Yt.lineDur&&Ya();let t=null;try{t=[...globalThis.TrocaderoPad?.read()??navigator.getGamepads?.()??[]].find(e=>e?.connected)}catch{}if(t){const e=[0,1,9,2].map(r=>t.buttons[r]?.pressed),i=r=>e[r]&&!Yt.padPrev[r];if(i(1)||i(2)){Yt.padPrev=e,ja();return}(i(0)||i(3))&&Ya(),Yt&&(Yt.padPrev=e)}}const bM="?v=1",wM={carbine:["carbine1","carbine2","carbine3"],carbineStreet:["carbine-street"],carbineRoom:["carbine-room"],guard:["guard1","guard2","guard3"],guardFar:["guard-far"],droneGun:["drone-gun1","drone-gun2"],droneGunFar:["drone-gun-far"],reload:["reload"],reloadDone:["reload-done"],dry:["dry"],thunder:["thunder1","thunder2"],rain:["rain"],music:["music"],musicBuild:["music-build"],rattle:["drone-rattle"],clank:["drone-clank1","drone-clank2","drone-clank3","drone-clank4"],droneHit:["drone-hit1","drone-hit2","drone-hit3"],crash:["drone-crash1","drone-crash2"]},Zn={},uc={};let se,ya,Za,os,Ai,gr,Gi;function TM(n,t,e){if(se)return;se=n;const i=se.createDynamicsCompressor();i.threshold.value=-8,i.knee.value=8,i.ratio.value=6,i.attack.value=.002,i.release.value=.2,ya=t,Za=se.createGain(),Za.connect(i).connect(ya),gr=se.createBiquadFilter(),gr.type="lowpass",gr.frequency.value=18e3,Ai=se.createGain(),Ai.gain.value=0,gr.connect(Ai).connect(ya),Gi=se.createBiquadFilter(),Gi.type="lowpass",Gi.frequency.value=18e3,os=se.createGain(),os.gain.value=0,Gi.connect(os).connect(ya),$d(e);for(const[r,s]of Object.entries(wM))Zn[r]=[],(async()=>{for(const o of s)try{const a=await fetch("audio/"+o+".mp3"+bM);Zn[r].push(await se.decodeAudioData(await a.arrayBuffer()))}catch(a){console.warn("Sound unavailable",o,a.message)}r==="rain"&&AM("rain",gr),(r==="music"||r==="musicBuild")&&Jd()})()}let fl=.4,Oh=[];function $d(n){fl=n}function Jd(){if(!se||!Zn.music?.length||!Zn.musicBuild?.length)return;for(const i of Oh)try{i.stop()}catch{}const n=se.currentTime+.05,t=se.createBufferSource(),e=se.createBufferSource();t.buffer=Zn.musicBuild[0],e.buffer=Zn.music[0],e.loop=!0,t.connect(Gi),e.connect(Gi),t.start(n),e.start(n+t.buffer.duration),Oh=[t,e]}function AM(n,t){const e=Zn[n]?.[0];if(!e)return;const i=se.createBufferSource();return i.buffer=e,i.loop=!0,i.connect(t),i.start(),i}function RM(n){const t=Zn[n];if(t?.length)return uc[n]=((uc[n]??-1)+1)%t.length,t[uc[n]]}function di(n,{gain:t=1,rate:e=1,pan:i=0,tone:r=0,delay:s=0,dest:o=Za}={}){const a=RM(n);if(!a||!se)return!1;const c=se.createBufferSource(),l=se.createGain(),u=se.createStereoPanner();c.buffer=a,c.playbackRate.value=e,l.gain.value=t,u.pan.value=Math.max(-1,Math.min(1,i));let f=c;if(r){const h=se.createBiquadFilter();h.type="lowpass",h.frequency.value=r,c.connect(h),f=h}return f.connect(l).connect(u).connect(o),c.start(se.currentTime+s),!0}function hl(n,t,e){const i=e.x-n.x,r=e.z-n.z,s=Math.hypot(i,r)||.001;return{d:s,pan:(i*Math.cos(t)-r*Math.sin(t))/s*.85}}const vo=()=>.96+Math.random()*.08;function Qd(n){return di("carbine",{gain:.62,rate:vo()})?(di(n?"carbineRoom":"carbineStreet",{gain:n?.42:.5,rate:vo(),delay:.012}),!0):!1}function Bh(n,t,e,i,r){const{d:s,pan:o}=hl(t,e,i),a=s>16,c=1,l=(n?.5:.58)*c/(1+s*.085);return di(n?a?"droneGunFar":"droneGun":a?"guardFar":"guard",{gain:l,pan:o,rate:(n?1.12:1)*vo(),tone:16e3/(1+s*.05)})}const CM=()=>di("reload",{gain:.55}),PM=()=>di("reloadDone",{gain:.55}),LM=()=>di("dry",{gain:.5});function IM(){return di("thunder",{gain:.95,rate:.94+Math.random()*.12})}function DM(n,t,e){const{d:i,pan:r}=hl(n,t,e);return di("droneHit",{gain:.55/(1+i*.06),pan:r,rate:vo()})}function UM(n,t,e){const{d:i,pan:r}=hl(n,t,e);return di("crash",{gain:.8/(1+i*.07),pan:r,rate:vo(),tone:15e3/(1+i*.04)})}const _o=new Map;function zh(n,t,e,i,r){if(!se||!Zn.rattle?.length)return;let s=_o.get(n);if(!r){s&&(s.g.gain.setTargetAtTime(0,se.currentTime,.08),s.on=!1);return}if(!s){const c=se.createBufferSource(),l=se.createGain(),u=se.createStereoPanner();c.buffer=Zn.rattle[0],c.loop=!0,c.playbackRate.value=.92+Math.random()*.18,l.gain.value=0,c.connect(l).connect(u).connect(Za),c.start(se.currentTime,Math.random()*Zn.rattle[0].duration),s={s:c,g:l,pn:u,next:Math.random()*1.5,on:!0},_o.set(n,s)}const{d:o,pan:a}=hl(t,e,n.p);s.on=!0,s.g.gain.setTargetAtTime(.36/(1+o*.22),se.currentTime,.1),s.pn.pan.setTargetAtTime(a,se.currentTime,.05),(s.next-=i)<0&&o<22&&(s.next=.55+Math.random()*1.7,di("clank",{gain:.4/(1+o*.16),pan:a,rate:.9+Math.random()*.25}))}function NM(){if(se)for(const n of _o.values())n.g.gain.setTargetAtTime(0,se.currentTime,.05)}function FM(){for(const n of _o.values())try{n.s.stop()}catch{}_o.clear()}let Ka=!1;function kh(n){if(!(n===Ka||!se||!Ai)&&(Ka=n,n)){const t=se.currentTime;os.gain.setTargetAtTime(.06*fl,t,.3),Ai.gain.setTargetAtTime(.1,t,.3)}}function OM(n,t,e){if(!se||!Ai||Ka)return;const i=se.currentTime;Ai.gain.setTargetAtTime(n?.5:t?.07:.16,i,.6),gr.frequency.setTargetAtTime(n?e?2400:18e3:t?700:1300,i,.4),os.gain.setTargetAtTime(.42*fl*(n?1:.85),i,.8),Gi.frequency.setTargetAtTime(e?1800:n?18e3:5200,i,.5)}function ju(){if(!se||!Ai||Ka)return;const n=se.currentTime;Ai.gain.setTargetAtTime(.22,n,.6),gr.frequency.setTargetAtTime(3e3,n,.4),os.gain.setTargetAtTime(.42*fl,n,.8),Gi.frequency.setTargetAtTime(18e3,n,.5)}const yt=n=>document.getElementById(n),cu=yt("rain"),lr=cu.getContext("2d");let tp,ep,Ia=0,Hh=1,np,ip,rp,sp,Je,Ie,as,Da,ti,Vs,op,$a,Be=!1,Mr=!1,yr,bi,Fn,Oi,Xn,Ge,qi,ki,Mo,Tr,ui,ls,Hi={},cs=[0,0],Ua=!1,Ee,Sr;const si=[],Vh=new So,ap=new pe,BM=Array.from({length:190},()=>[Math.random(),Math.random(),Math.random()]);function Zu(){if(cu.width=innerWidth,cu.height=innerHeight,!Je)return;const n=Math.min(1,1440/innerWidth);Je.setSize(innerWidth,innerHeight),as.setSize(innerWidth*n,innerHeight*n),Ie.aspect=innerWidth/innerHeight,Ie.updateProjectionMatrix()}onresize=Zu;Zu();function dl(){Ee||(Ee=new AudioContext,Sr=Ee.createGain(),Sr.connect(Ee.destination),TM(Ee,Sr,yt("music").value/10)),Ee.resume(),Sr.gain.value=Ua?0:yt("volume").value/10,$d(yt("music").value/10),Be||ju()}function lp(){if(!Ee||IM())return;const n=Ee.currentTime,t=3.2,e=Ee.createBuffer(1,Ee.sampleRate*t,Ee.sampleRate),i=e.getChannelData(0);let r=0;for(let c=0;c<i.length;c++)r=r*.97+(Math.random()-.5)*.3,i[c]=r*(1+Math.sin(c/Ee.sampleRate*9)*.4);const s=Ee.createBufferSource(),o=Ee.createBiquadFilter(),a=Ee.createGain();s.buffer=e,o.type="lowpass",o.frequency.setValueAtTime(900,n),o.frequency.exponentialRampToValueAtTime(120,n+t),a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(1.1,n+.08),a.gain.exponentialRampToValueAtTime(.001,n+t),s.connect(o),o.connect(a),a.connect(Sr),s.start(n),s.stop(n+t)}function Qe(n,t,e=.12,i="sine"){if(!Ee)return;const r=Ee.createOscillator(),s=Ee.createGain(),o=Ee.currentTime;r.type=i,r.frequency.value=n,r.frequency.exponentialRampToValueAtTime(t,o+e),r.connect(s),s.connect(Sr),s.gain.value=.19,s.gain.exponentialRampToValueAtTime(.001,o+e),r.start(),r.stop(o+e)}function zM(n,t,e,i){if(!Ee)return;const r=Ee.currentTime,s=Ee.createBuffer(1,Ee.sampleRate*n,Ee.sampleRate),o=s.getChannelData(0);for(let u=0;u<o.length;u++)o[u]=(Math.random()*2-1)*Math.exp(-u/Ee.sampleRate*i);const a=Ee.createBufferSource(),c=Ee.createBiquadFilter(),l=Ee.createGain();a.buffer=s,c.type="lowpass",c.frequency.value=t,l.gain.value=e,a.connect(c),c.connect(l),l.connect(Sr),a.start(r)}function uu(n){if(n==="tick")Qe(1900,1500,.035,"square");else if(n==="alarm")for(let t=0;t<4;t++)setTimeout(()=>Qe(880,440,.42,"sawtooth"),t*550);else n==="shot"?(Qd(!0)||zM(1.4,5200,1.6,7),Qe(150,38,.5,"sawtooth")):n==="boom"&&lp()}let Qn=0,Gh=!1,cp=0,fc=!1;yt("sound").onclick=()=>{Ua=!Ua,dl(),yt("waves").setAttribute("d",Ua?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14")};yt("volume").oninput=dl;yt("music").oninput=dl;{const n=document,t=n.documentElement;n.fullscreenEnabled||n.webkitFullscreenEnabled||(yt("full").hidden=!0),yt("full").onclick=async e=>{e.stopPropagation();try{n.fullscreenElement||n.webkitFullscreenElement?await(n.exitFullscreen||n.webkitExitFullscreen).call(n):await(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}catch{yt("full").title="Fullscreen unavailable in this browser"}}}yt("info").innerHTML=["Move|W A S D","Sprint|Shift","Look|Mouse / arrows","Fire|Left click / Space","Focus|Right click","Crouch|C","Lean left / right|Hold Z / X","Threat pulse|Q","Bullet time|B","Recharge|R","Lift / chip|E","Wipe lens|V","Pause|Esc / P"].map(n=>"<label>"+n.replace("|","<span>")+"</span></label>").join("")+(matchMedia("(pointer:coarse)").matches?"Drag left pad to move. Swipe to look. Hold ◎ to fire.":"");function pl(n){yt("panel").hidden=!n,yt("home").hidden=!!n,yt("info").hidden=n!=="Controls",yt("prefs").hidden=n!=="Settings",document.querySelector("h2").textContent=n||""}yt("controls").onclick=()=>pl("Controls");yt("settings").onclick=()=>pl("Settings");yt("back").onclick=()=>pl();function Wh(){Je=new w_({antialias:!1}),document.body.prepend(Je.domElement),Ie=new fn(77,1,.025,180),Ut.add(Ie),as=new hi(1,1,{depthTexture:new Ru(1,1),generateMipmaps:!0,minFilter:Vi}),Da=new Eo,ti=new an({uniforms:{...Qr,slowMo:{value:0},frame:{value:as.texture},time:{value:0},damage:{value:0},lens:{value:xo},lensAmt:{value:1},flash:{value:0},focus:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 uniform sampler2D frame,lens;uniform float time,damage,slowMo,lensAmt,flash,focus;varying vec2 v;
 ${R2}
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
 }`}),Da.add(new vt(new Le(2,2),ti)),Da.children[0].frustumCulled=!1,tp=M2(),ip=j2(),sp=J2(),ep=hM(Ut,Od,lp),Zu();const n=[];for(let r=0;r<2300;r++){const s=Math.random()*22-11,o=Math.random()*14,a=Math.random()*32-16;n.push(s,o,a,s-.025,o-.28,a)}const t=new de;t.setAttribute("position",new zt(n,3)),$a=new Q0(t,new md({color:11790079,transparent:!0,opacity:.21,depthWrite:!1})),Ut.add($a),Vs=new he,Ie.add(Vs);let e;np=q2(Vs,Ie,r=>{e=$2(Vs,Je,r)}),rp=(r,s,o,a,c)=>e.update(r,s,o,a,c,Xn),op=_e(Vs,e.muzzle.x,e.muzzle.y,e.muzzle.z,.5,.5,16761466);const i=new Ro(16774109,3.2,8);i.position.set(-.28,.34,-.3),Ie.add(i),qa.forEach((r,s)=>hu.push(iM(s)));for(let r=0;r<6;r++)up.push(G2());fu.push({world:Ut,root:Ut,walls:Po,update(){}})}const kM=yt("brief").textContent;let yo=!1;yt("take").onclick=()=>{yo=!0};const fu=[],hu=[],up=[];let Re=0,wn,li=0,no=0;function Ku(n){T_(),C2(),S2(),FM(),Re=n,wn=fu[n]??(fu[n]=V2(n));const t=ss[n],e=n===5?[]:n?t.guards:qa;wn.root.add(Ie),Ie.position.set(0,1.57,n?5:118),Ge=0,qi=n?.012:.076,bn.visible=n===5,bn.visible&&wn.root.add(bn),si.length=0,hu.forEach((i,r)=>{const s=(r+n)%hu.length;i.g.visible=!1,!(s>=e.length)&&(wn.root.add(i.g),P_(i,s),i.down=0,i.weight=0,i.lean=0,i.duck=0,i.burst=0,i.slot=s,i.seed=s*2.17,i.alert=!1,i.phase=s,i.hp=3,i.g.rotation.set(0,0,0),i.body.rotation.set(0,0,0),i.head.visible=!0,i.aura.visible=!0,i.pulse.visible=!1,i.timer=2.3+s%3*.56,i.flinch=0,i.p.set(e[s][0],0,e[s][1]),si.push(i))}),up.forEach((i,r)=>{if(r>=t.bots.length||n===5){i.g.visible=!1;return}i.patrol=!n&&r>=2,wn.root.add(i.g),i.hp=2,i.down=0,i.phase=2.5*r,i.timer=i.patrol?1.8+.27*(r%3):3.35+r*.84,i.flinch=0,i.g.visible=!1,i.bank=0,i.origin=t.bots[r],i.p.set(i.origin[0]+ae(i.origin[1]),2.32,i.origin[1]),si.push(i)}),n?(yr=Math.min(100,yr+30),bi=18,no=2.7):no=0,Fn=Oi=ki=Mo=ls=0,yo=!1,Qn=0,yt("alarm").hidden=!0,yt("take").hidden=!0}function HM(){li=1.22,yt("ride").hidden=!1,yt("ride").innerHTML="<span>SANEI &nbsp; / &nbsp; ASCENDING</span><strong>0"+(Re+1)+"F</strong><span>"+ss[Re+1].name+"</span>",yt("take").hidden=!0,Tr=!1,ui=!1,yt("sight").setAttribute("aria-pressed",!1),Qe(230,630,.45)}function ml(n=!1,t=!1){if(!(Be||Zd()||performance.now()<cp)){if(dl(),Qe(170,540,.32),!Mr&&!t&&!Gh){if(Gh=!0,!Je)try{Wh()}catch(e){console.error(e),yt("city").textContent="WebGL 2 required";return}jd("intro",{sfx:uu,done:()=>ml(n||ye.using,!0)});return}if(!Je)try{Wh()}catch(e){console.error(e),yt("city").textContent="WebGL 2 required";return}Mr||(Jd(),yr=100,bi=18,Fn=Oi=Xn=Ge=qi=ki=Mo=ls=0,li=0,yt("ride").hidden=!0,Ku(0)),yo=!1,yt("take").hidden=!0,Be=!0,Mr=!1,document.body.className="play",yt("hud").hidden=!1,!n&&matchMedia("(pointer:fine)").matches&&Je.domElement.requestPointerLock?.()?.catch(()=>{})}}yt("start").onclick=()=>ml();(["phil526.github.io","trocaderoarcade.com","www.trocaderoarcade.com"].includes(location.hostname)||/[?&]arcade\b/.test(location.search))&&(yt("arcade").hidden=!1,yt("arcade").onclick=()=>{Qe(300,160,.2),setTimeout(()=>location.href="https://phil526.github.io/",200)});/[?&]debug\b/.test(location.search)&&(window.__nf={get enemies(){return si},teleport(n,t,e=0,i=0){Ie.position.x=n,Ie.position.z=t,Ge=e,qi=i},get floor(){return Re},enter:n=>Ku(n),get info(){return{...Je.info.render,lights:(()=>{let n=0;return Ut.traverse(t=>{t.isLight&&n++}),n})(),geo:Je.info.memory.geometries,tex:Je.info.memory.textures}},get flash(){return Ia}});function ji(n="Paused"){!Be&&!Mr||(Gu(),Be=!1,Mr=n==="Paused",Hi={},cs=[0,0],Tr=ui=!1,yt("sight").setAttribute("aria-pressed",!1),NM(),ju(),document.exitPointerLock?.(),document.body.className="",yt("hud").hidden=!0,yt("city").innerHTML="<b></b>"+n,yt("brief").textContent=n==="Prelude complete"?"The chip was bait. Fifty years later, in a military lab, he wakes. To be continued.":kM,yt("start").querySelector("strong").textContent=Mr?"Resume":"Redeploy",yt("quit").hidden=!Mr)}yt("quit").onclick=()=>ji("Aborted");yt("pause").onclick=()=>ji();onblur=()=>{Be&&ji()};document.onpointerlockchange=()=>{Be&&!document.pointerLockElement&&ji()};function $u(){Be&&!li&&E2()&&Qe(560,48,.65,"triangle")}yt("slow").onclick=$u;function Ju(){Be&&!li&&P2(Xn,Ie)&&Qe(1280,90,.52,"sine")}yt("scan").onclick=Ju;function gl(){Be&&!Fn&&bi<18&&(Fn=qu,CM()||Qe(220,55,.38))}yt("reload").onclick=gl;yt("sight").onclick=()=>{Be&&(ui=!ui,yt("sight").setAttribute("aria-pressed",ui))};onkeydown=n=>{if(!n.repeat){if(n.code==="Escape"||n.code==="KeyP"){Be?ji():pl();return}if(!Be){n.code==="Enter"&&yt("panel").hidden&&document.activeElement!==yt("full")&&document.activeElement!==yt("sound")&&document.activeElement!==yt("settings")&&document.activeElement!==yt("controls")&&document.activeElement!==yt("quit")&&(n.preventDefault(),ml());return}n.code==="KeyC"&&!li&&Vu(0),(n.code==="KeyZ"||n.code==="KeyX")&&Gu(),n.code==="KeyB"&&$u(),n.code==="KeyV"&&aM(),n.code==="KeyQ"&&Ju(),Hi[n.code]=!0,n.code==="KeyR"&&gl()}};onkeyup=n=>Hi[n.code]=!1;oncontextmenu=n=>n.preventDefault();function du(n,t){const e=43e-5*yt("speed").value*(ui?.56:1);Ge-=n*e,qi=ke.clamp(qi-t*e,-1.25,1.25)}for(const[n,t]of[["duck",0],["leftLean",-1],["rightLean",1]])yt(n).onclick=()=>{Be&&!li&&Vu(t)};const Ja={};onpointerdown=n=>{!Be||["take","pause","reload","scan","slow","duck","leftLean","rightLean","sight"].includes(n.target.id)||(n.pointerType==="touch"?(Ja[n.pointerId]={id:n.target.id,x:n.clientX,y:n.clientY},n.target.id==="fire"&&(Tr=!0)):(document.pointerLockElement||Je.domElement.requestPointerLock?.()?.catch(()=>{}),n.button===0&&(Tr=!0),n.button===2&&(ui=!0)))};onpointermove=n=>{if(!Be)return;const t=Ja[n.pointerId];if(t){let e=n.clientX-t.x,i=n.clientY-t.y;t.id==="move"?cs=[e/36,i/36]:(du(e*2,i*2),t.x=n.clientX,t.y=n.clientY)}else n.pointerType==="mouse"&&du(n.movementX,n.movementY)};onpointercancel=onpointerup=n=>{const t=Ja[n.pointerId];t?.id==="move"&&(cs=[0,0]),(t?.id==="fire"||!t&&n.button===0)&&(Tr=!1),n.button===2&&(ui=!1),delete Ja[n.pointerId]};function xr(n,t){const e=n.distanceTo(t);return Vh.set(n,ap.subVectors(t,n).normalize()),!wn.walls.some(i=>Vh.intersectBox(i,new pe)?.distanceTo(n)<e)}function VM(){if(Mo>0||Fn)return;if(!bi){LM(),gl();return}bi--,Mo=.135,ki=1,Qd(Re>0||Ie.position.z<-7)||(Qe(390,38,.2,"triangle"),Qe(110,25,.22,"sawtooth"));let n,t=100;const e=Ie.getWorldDirection(new pe);for(const i of si)if(i.hp&&i.g.visible){const r=i.p.clone();i.drone||(r.y=1.12-i.duck);const s=r.clone().sub(Ie.position).dot(e);if(s<=0||s>=t)continue;const o=e.clone().multiplyScalar(s).add(Ie.position);i.drone||(r.y=ke.clamp(o.y,.25,1.72-i.duck)),o.distanceTo(r)<.4+s*.009&&xr(Ie.position,r)&&xr(Ie.position,o)&&(t=s,n=i)}n&&(ls=.13,n.flinch=.16,n.drone&&DM(Ie.position,Ge,n.p),--n.hp===0&&(n.down=.001,Qe(850,85,.42)))}function Kr(n,t,e,i=!1){for(const[r,s]of[["x",t],["z",e]]){const o=n[r];n[r]+=s,pu(ap.set(n.x,i?n.y:.5,n.z),i?.78:.38)||(n[r]=o)}}function pu(n,t){const e=n.x-ae(n.z);return!(Re?Math.abs(n.x)>7.56||Math.abs(n.z)>5.6:n.z>123.05||n.z<-41.2||e>(n.z<-6?11.36:7.33)||(n.z<-16?e<-11.36:e<-14.97||e<-7.33&&!(n.z>=26&&n.z<=34||n.z>=-14&&n.z<=-10||e<-9.88&&n.z>=-15.25&&n.z<=33.62)))&&!wn.walls.some(r=>r.distanceToPoint(n)<t)}function GM(n){if(li>0){if(li=Math.max(0,li-n),li>0)return;Ku(Re+1),yt("ride").hidden=!0,Qe(850,1170,.2)}no=Math.max(0,no-n),Xn+=n,Mo-=n,Oi=Math.max(0,Oi-n*2),ki=Math.max(0,ki-n*8),ls-=n,Fn>0&&(Fn-=n)<=0&&(Fn=0,bi=18,PM()||Qe(550,990)),Qn>0&&(Qn-=n,Hi={},cs=[0,0],Tr=ui=!1,ye.x=ye.z=ye.turn=ye.tilt=0,ye.fire=ye.focus=!1,Oi=.45+.4*Math.sin(Xn*9),Ge+=n*.35*Math.sin(Xn*1.3),Qn<=0&&(Qn=0,Be=!1,Gu(),document.exitPointerLock?.(),yt("hud").hidden=!0,jd("ending",{sfx:uu,done:()=>{Be=!0,ji("Prelude complete"),yt("alarm").hidden=!0,cp=performance.now()+1500}})));const t=ui||ye.focus,e=n*.7*yt("stickSpeed").value*(t?.47:1);Ge-=ye.turn*Math.abs(ye.turn)*e,qi=ke.clamp(qi-ye.tilt*Math.abs(ye.tilt)*e*.78,-1.25,1.25);const i=L=>Hi[L]?1:0;du((i("ArrowRight")-i("ArrowLeft"))*n*800,(i("ArrowDown")-i("ArrowUp"))*n*600);const r=i("KeyD")-i("KeyA")+cs[0]+ye.x,s=i("KeyS")-i("KeyW")+cs[1]+ye.z;ye.stance!==void 0&&Vu(ye.stance);const o=R_(Hi),a=!o.low&&!o.side&&(ye.sprint||i("ShiftLeft")||i("ShiftRight")),c=(a?7:o.low?1.86:t||o.side?2.4:4.6)*n/Math.max(1,Math.hypot(r,s)),l=A_(Ie),u=yt("shake").value/5,f=l.x,h=l.z;Kr(l,(r*Math.cos(Ge)+s*Math.sin(Ge))*c,(s*Math.cos(Ge)-r*Math.sin(Ge))*c),np({dt:n,t:Xn,p:l,yaw:Ge,pitch:qi,aim:t,run:a,advance:Math.hypot(l.x-f,l.z-h),strafe:r,loading:Fn,kick:ki,damage:Oi,shake:u});const d=l.x,g=l.z;C_(Ie,Ge,n,o,pu);const x=b2(n,ye.using),m=ri.clock;Re||tp(m,l);const p=!Re&&l.z>-7;Hh=lM(n,p?1:0,Math.hypot(l.x-f,l.z-h)/n),Ia=Re?0:ep(m,n,l,p),OM(p,Re,ri.mix>.5),Re||o2(m),Hd.value=m;const v=zd.userData.shader;if(v&&(v.uniforms.lightning.value=Ia),wn.update(m),op.visible=ki>.54,rp(bi,Fn>0,ki,Fn/qu,ri.mix),Re||($a.position.set(l.x,Math.floor(m*1.2)*14-m*16.8,Math.max(10,l.z)),$a.visible=l.z>-8,ip(m,l.z),sp(m,l.z),Ut.getObjectByName("wetRoad").visible=l.z>-7||Math.cos(Ge)<.8,Ut.fog.color.set(l.z<-6?1052434:2500659)),bn.position.set(0,1.58+.066*Math.sin(m*2),-4.85),bn.rotation.y=m*1.6,(ye.fire||Tr||Hi.Space)&&VM(),!Be)return;const M=T2(x,l,wn.walls);if(M&&(yr=Math.max(0,yr-M),Oi=M>=9?.88:.63),si.forEach((L,V)=>{if(!L.hp){L.drone?(zh(L,l,Ge,x,!1),L.p.y=Math.max(.16,L.p.y-x*5),L.g.rotation.z+=x*9,L.p.y<=.16&&L.g.visible&&(L.g.visible=!1,UM(l,Ge,L.p))):L.down<1&&Lh(L,x,0,m);return}if(L.patrol&&L.hp){const[j,Z]=L.origin,ft=m*.54+L.phase+2.4,it=Z+7*Math.sin(ft),ht=ae(it)+j*(2.98+.58*Math.sin(ft*2.3));L.bank=ke.damp(L.bank,ke.clamp((L.p.x-ht)*.17,-.37,.37),8,x),L.p.set(ht,3.07+.21*Math.cos(ft*3),it)}const I=l.distanceTo(L.p);if(L.g.visible=I<34&&!(l.z<-17&&L.p.z>-6)&&!(l.z>-6&&L.p.z<-17),L.drone&&zh(L,l,Ge,x,L.g.visible),!L.g.visible)return;if(L.drone){const[j,Z]=L.origin,ft=m*1.75+L.phase,it=j+.94*Math.tanh(1.9*Math.sin(ft)),ht=L.p.x;L.patrol||Kr(L.p,(it-L.p.x)*x*4,(Z+.61*Math.cos(ft*.83)-L.p.z)*x*4,!0),L.patrol||(L.bank=ke.damp(L.bank,(ht-L.p.x)/x*.16,9,x));const Wt=I<13&&xr(L.p,l);L.alert=Wt,W2(L,l,m,x,Wt),Wt&&L.flinch<=0&&(L.timer-=x,L.timer<=0&&(wh(wn.root,L,l),L.timer=3.7,Bh(!0,l,Ge,L.p)||Qe(780,110,.28,"triangle")));return}const G=L.p.clone();G.y=1.61-L.duck;const H=I<16&&xr(G,l);L.alert=H;const nt=L.p.x-l.x,ot=L.p.z-l.z,pt=Math.hypot(nt,ot);pt<1&&pt>.001&&Kr(L.p,nt*(1-pt)/pt,ot*(1-pt)/pt);const Pt=L.p.x,kt=L.p.z,te=L_(L,l,H,x,si,pu,xr,Kr),ie=te&&L.hidden>0,K=Re||V>=3||L.p.z<qa[V][1]+3,Q=m*(2.65+.14*V)+L.seed,St=Math.max(0,Math.sin(Q))**3,Lt=Math.sin(Q*.86+1.2),bt=H&&L.timer<.54,ee=H&&!bt?Lt*(.35+2.7*Lt*Lt):0;L.duck=ke.damp(L.duck,ie?.77:te?0:H?.27*Math.max(0,-Math.cos(Q*1.23))**3:0,10,x),L.burst=ke.damp(L.burst,H&&K&&I>4?St:0,9,x);const me=H||te?Math.atan2(L.lastSeen.x-L.p.x,L.lastSeen.z-L.p.z):.31*Math.sin(m*.75+V),U=me-L.g.rotation.y;if(L.g.rotation.y+=Math.atan2(Math.sin(U),Math.cos(U))*(1-Math.exp(-x*9)),!te&&H&&pt>.01){const j=L.flinch>0?-1.8:bt?0:I<2.3?-1.45:K&&I>3.8?1.35+2.18*St:0,Z=x/pt;Kr(L.p,(-nt*j+ot*ee)*Z,(-ot*j-nt*ee)*Z)}else if(!te&&!H){const j=Re?ss[Re].guards[L.slot]:qa[V];Kr(L.p,(j[0]+.88*Math.sin(Q*.47)-L.p.x)*x*.77,(j[1]+.5*Math.cos(Q*.63)-L.p.z)*x*.77)}const tt=((L.p.x-Pt)*Math.cos(me)-(L.p.z-kt)*Math.sin(me))/x;L.lean=ke.damp(L.lean,ke.clamp(tt*.37,-1,1),11,x),Lh(L,x,Math.hypot(L.p.x-Pt,L.p.z-kt),m);const $=wn.root.worldToLocal(L.pulse.getWorldPosition(new pe));L.alert=H&&!ie&&xr($,l)&&xr(G,$),L.alert&&L.flinch<=0&&(L.timer-=x,L.timer<=0&&(wh(wn.root,L,l),L.goal?.cover&&!L.goal.path.length&&(L.hidden=1.41),L.timer=3.45,Bh(!1,l,Ge,L.p)||Qe(100,28,.37,"sawtooth")))}),yr<=0){ji("Signal lost");return}const[_,b]=ss[Re].exit,T=Math.hypot(d-_,g-b)<(Re===0?2.35:1.98),P=Re===5,R=P?"Take chip":"Lift to 0"+(Re+1)+"F";if(yt("take").hidden=!T||Qn>0,yt("take").textContent=(ye.using?"A / ×  ":matchMedia("(pointer:coarse)").matches?"":"[E]  ")+R,T&&!Qn&&(Hi.KeyE||ye.take||yo)){P?Qn||(Qe(340,1060,.65),Qn=2.4,bn.visible=!1,uu("alarm"),yt("alarm").hidden=!1,yt("take").hidden=!0):HM();return}yo=!1;const[S,y,D]=Re?[_,b,"0"+Re+"F  /  "+(P?"Recover K-09":R)]:l.x<-7.33&&l.z>=-15.5?l.z>25&&l.x>-10?[-12.55,30,"Turn into service alley"]:l.z>-10?[-12.55,-12,"Service entrance"]:[-6,-12,"Enter reception"]:l.z>36?U_(l):l.z>-6?[0,-6,"Enter Sanei Labs"]:l.z>-16?[4,-16,"Enter Research 02"]:l.z>-27?[-3.5,-27,"Reach lift lobby"]:l.z>-36?[-3.5,-37,"Reach the lift"]:[2,-39.8,"Lift to 01F"],N=Math.atan2(S-l.x,l.z-y)+Ge,O=Math.cos(N)>.88?"↑":Math.sin(N)>0?"→":"←";yt("goal").textContent=D+"  "+O+"  "+Math.ceil(Math.hypot(S-l.x,y-l.z))+" m",yt("hp").textContent="+ "+yr,yt("ammo").textContent=Fn?"Recharging":bi+" / 18",yt("hint").textContent=no>0?ss[Re].name+"  //  "+(Re===5?"K-09 LOCATED":"LIFT ARRIVED"):Re===5?Qn?"VAULT SEALED  //  INTRUSION DETECTED":"No guards. No drones. Too quiet.":Re?"Guards "+si.filter(L=>!L.drone&&L.hp).length+"   •   Drones "+si.filter(L=>L.drone&&L.hp).length:Xn<5?"BENEFACTOR  //  Recover K-09 from the 05F server vault":l.z>26&&l.z<36&&l.x>-7.33?"←  SERVICE ALLEY    /    MAIN GATE  ↑":bi?"":"Recharge",yt("dot").textContent=ls>0?"✕":"",yt("dot").style.opacity=t&&!(ls>0)?0:"",ti.uniforms.depthFrame.value=as.depthTexture,ti.uniforms.slowMo.value=ri.mix,ti.uniforms.time.value=Xn,ti.uniforms.damage.value=Oi,ti.uniforms.lensAmt.value=Hh,ti.uniforms.flash.value=Ia,ti.uniforms.focus.value=ke.damp(ti.uniforms.focus.value,t?1:0,8,n),Je.setRenderTarget(as),Je.render(wn.world,Ie),U2(Je,Ie,as,si,Xn,ye,ri.left),Je.setRenderTarget(null),Je.render(Da,Ie)}let Xh=performance.now();function fp(n){const t=Math.max(1e-4,Math.min(.08,(n-Xh)/1e3));if(Xh=n,document.querySelector("time").textContent=new Date(Be?Xn*1e3:n).toISOString().slice(11,19),Zd()?(EM(t),fc=!0,kh(!0)):(fc&&(rM(),fc=!1,kh(!1),Be||ju()),sM(n,Be,()=>ji(),()=>ml(!0),gl,Ju,$u)),Be)GM(t);else{lr.clearRect(0,0,innerWidth,innerHeight),lr.strokeStyle="#c8ebf526",lr.lineWidth=.7,lr.beginPath();for(let e of BM){e[1]=(e[1]+t*(.5+e[2]))%1;const i=e[1]*innerHeight,r=e[0]*innerWidth-i*.07;lr.moveTo(r,i),lr.lineTo(r-1,i+16*e[2])}lr.stroke()}requestAnimationFrame(fp)}requestAnimationFrame(fp);
