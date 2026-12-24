(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const _h="180",r0=0,mf=1,o0=2,mp=1,a0=2,Fi=3,Vi=0,hn=1,Ut=2,cs=0,Pr=1,bn=2,gf=3,bf=4,c0=5,Cs=100,l0=101,u0=102,h0=103,f0=104,d0=200,p0=201,m0=202,g0=203,uu=204,hu=205,b0=206,x0=207,_0=208,v0=209,y0=210,M0=211,S0=212,w0=213,T0=214,fu=0,du=1,pu=2,Br=3,mu=4,gu=5,bu=6,xu=7,gp=0,E0=1,A0=2,ls=0,R0=1,C0=2,P0=3,I0=4,L0=5,D0=6,U0=7,xf="attached",N0="detached",bp=300,zr=301,Hr=302,_u=303,vu=304,Wc=306,hs=1e3,os=1001,Tc=1002,xn=1003,xp=1004,Ro=1005,wn=1006,lc=1007,xi=1008,Si=1009,_p=1010,vp=1011,Wo=1012,vh=1013,Hs=1014,ii=1015,Jr=1016,yh=1017,Mh=1018,jo=1020,yp=35902,Mp=35899,Sp=1021,wp=1022,Kn=1023,Xo=1026,qo=1027,Sh=1028,wh=1029,Tp=1030,Th=1031,Eh=1033,uc=33776,hc=33777,fc=33778,dc=33779,yu=35840,Mu=35841,Su=35842,wu=35843,Tu=36196,Eu=37492,Au=37496,Ru=37808,Cu=37809,Pu=37810,Iu=37811,Lu=37812,Du=37813,Uu=37814,Nu=37815,Fu=37816,Ou=37817,ku=37818,Bu=37819,zu=37820,Hu=37821,Gu=36492,Vu=36494,Wu=36495,ju=36283,Xu=36284,qu=36285,Ku=36286,F0=2200,O0=2201,k0=2202,Ko=2300,Yo=2301,ll=2302,Mr=2400,Sr=2401,Ec=2402,Ah=2500,B0=2501,z0=0,Ep=1,Yu=2,H0=3200,G0=3201,Ap=0,V0=1,ns="",Rt="srgb",_n="srgb-linear",Ac="linear",Et="srgb",Zs=7680,_f=519,W0=512,j0=513,X0=514,Rp=515,q0=516,K0=517,Y0=518,J0=519,Ju=35044,vf="300 es",_i=2e3,Rc=2001;class Xs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yf=1234567;const Do=Math.PI/180,Gr=180/Math.PI;function Yn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Rh(i,e){return(i%e+e)%e}function Z0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Q0(i,e,t){return i!==e?(t-i)/(e-i):0}function Uo(i,e,t){return(1-t)*i+t*e}function $0(i,e,t,n){return Uo(i,e,1-Math.exp(-t*n))}function eg(i,e=1){return e-Math.abs(Rh(i,e*2)-e)}function tg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ng(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ig(i,e){return i+Math.floor(Math.random()*(e-i+1))}function sg(i,e){return i+Math.random()*(e-i)}function rg(i){return i*(.5-Math.random())}function og(i){i!==void 0&&(yf=i);let e=yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ag(i){return i*Do}function cg(i){return i*Gr}function lg(i){return(i&i-1)===0&&i!==0}function ug(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fg(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ht={DEG2RAD:Do,RAD2DEG:Gr,generateUUID:Yn,clamp:tt,euclideanModulo:Rh,mapLinear:Z0,inverseLerp:Q0,lerp:Uo,damp:$0,pingpong:eg,smoothstep:tg,smootherstep:ng,randInt:ig,randFloat:sg,randFloatSpread:rg,seededRandom:og,degToRad:ag,radToDeg:cg,isPowerOfTwo:lg,ceilPowerOfTwo:ug,floorPowerOfTwo:hg,setQuaternionFromProperEuler:fg,normalize:Mt,denormalize:ni};class se{constructor(e=0,t=0){se.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class on{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=b;return}if(h!==b||c!==f||l!==d||u!==g){let m=1-a;const p=c*f+l*d+u*g+h*b,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const S=Math.sqrt(v),T=Math.atan2(S,p*x);m=Math.sin(m*T)/S,a=Math.sin(a*T)/S}const _=a*x;if(c=c*m+f*_,l=l*m+d*_,u=u*m+g*_,h=h*m+b*_,m===1-a){const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ul.copy(this).projectOnVector(e),this.sub(ul)}reflect(e){return this.sub(ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ul=new C,Mf=new on;class $e{constructor(e,t,n,s,r,o,a,c,l){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],b=s[0],m=s[3],p=s[6],x=s[1],v=s[4],_=s[7],S=s[2],T=s[5],R=s[8];return r[0]=o*b+a*x+c*S,r[3]=o*m+a*v+c*T,r[6]=o*p+a*_+c*R,r[1]=l*b+u*x+h*S,r[4]=l*m+u*v+h*T,r[7]=l*p+u*_+h*R,r[2]=f*b+d*x+g*S,r[5]=f*m+d*v+g*T,r[8]=f*p+d*_+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=h*b,e[1]=(s*l-u*n)*b,e[2]=(a*n-s*o)*b,e[3]=f*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-a*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hl=new $e;function Cp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dg(){const i=Jo("canvas");return i.style.display="block",i}const Sf={};function Zo(i){i in Sf||(Sf[i]=!0,console.warn(i))}function pg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const wf=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tf=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mg(){const i={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Ac:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_n]:{primaries:e,whitePoint:n,transfer:Ac,toXYZ:wf,fromXYZ:Tf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:wf,fromXYZ:Tf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}const ht=mg();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Qs;class gg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qs===void 0&&(Qs=Jo("canvas")),Qs.width=e.width,Qs.height=e.height;const s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Jo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bg=0;class Ch{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fl(s[o].image)):r.push(fl(s[o]))}else r=fl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xg=0;const dl=new C;class qt extends Xs{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=os,s=os,r=wn,o=xi,a=Kn,c=Si,l=qt.DEFAULT_ANISOTROPY,u=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Yn(),this.name="",this.source=new Ch(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hs:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case Tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hs:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case Tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=bp;qt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,n=0,s=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,_=(d+1)/2,S=(p+1)/2,T=(u+f)/4,R=(h+b)/4,A=(g+m)/4;return v>_&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=R/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=A/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=R/r,s=A/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-b)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _g extends Xs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new qt(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ch(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends _g{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Pp extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vg extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dn{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),va.subVectors(this.max,ao),$s.subVectors(e.a,ao),er.subVectors(e.b,ao),tr.subVectors(e.c,ao),ji.subVectors(er,$s),Xi.subVectors(tr,er),gs.subVectors($s,tr);let t=[0,-ji.z,ji.y,0,-Xi.z,Xi.y,0,-gs.z,gs.y,ji.z,0,-ji.x,Xi.z,0,-Xi.x,gs.z,0,-gs.x,-ji.y,ji.x,0,-Xi.y,Xi.x,0,-gs.y,gs.x,0];return!pl(t,$s,er,tr,va)||(t=[1,0,0,0,1,0,0,0,1],!pl(t,$s,er,tr,va))?!1:(ya.crossVectors(ji,Xi),t=[ya.x,ya.y,ya.z],pl(t,$s,er,tr,va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ci=[new C,new C,new C,new C,new C,new C,new C,new C],Zn=new C,_a=new dn,$s=new C,er=new C,tr=new C,ji=new C,Xi=new C,gs=new C,ao=new C,va=new C,ya=new C,bs=new C;function pl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bs.fromArray(i,r);const a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),c=e.dot(bs),l=t.dot(bs),u=n.dot(bs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const yg=new dn,co=new C,ml=new C;class Ei{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):yg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);const t=co.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(co,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(ml)),this.expandByPoint(co.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Pi=new C,gl=new C,Ma=new C,qi=new C,bl=new C,Sa=new C,xl=new C;class Zr{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gl.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(gl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ma),a=qi.dot(this.direction),c=-qi.dot(Ma),l=qi.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){const b=1/u;h*=b,f*=b,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(gl).addScaledVector(Ma,f),d}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);const n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){bl.subVectors(t,e),Sa.subVectors(n,e),xl.crossVectors(bl,Sa);let o=this.direction.dot(xl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qi.subVectors(this.origin,e);const c=a*this.direction.dot(Sa.crossVectors(qi,Sa));if(c<0)return null;const l=a*this.direction.dot(bl.cross(qi));if(l<0||c+l>o)return null;const u=-a*qi.dot(xl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ke{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,g,b,m){ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,b,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ke().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),o=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,d=o*h,g=a*u,b=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-b*l,t[9]=-a*c,t[2]=b-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,d=c*h,g=l*u,b=l*h;t[0]=f+b*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=b+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,d=c*h,g=l*u,b=l*h;t[0]=f-b*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=b-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,d=o*h,g=a*u,b=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+b,t[1]=c*h,t[5]=b*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=b-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-b*h}else if(e.order==="XZY"){const f=o*c,d=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+b,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mg,e,Sg)}lookAt(e,t,n){const s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Ki.crossVectors(n,An),Ki.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ki.crossVectors(n,An)),Ki.normalize(),wa.crossVectors(An,Ki),s[0]=Ki.x,s[4]=wa.x,s[8]=An.x,s[1]=Ki.y,s[5]=wa.y,s[9]=An.y,s[2]=Ki.z,s[6]=wa.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],x=n[3],v=n[7],_=n[11],S=n[15],T=s[0],R=s[4],A=s[8],M=s[12],y=s[1],D=s[5],N=s[9],O=s[13],I=s[2],G=s[6],L=s[10],V=s[14],H=s[3],ne=s[7],oe=s[11],me=s[15];return r[0]=o*T+a*y+c*I+l*H,r[4]=o*R+a*D+c*G+l*ne,r[8]=o*A+a*N+c*L+l*oe,r[12]=o*M+a*O+c*V+l*me,r[1]=u*T+h*y+f*I+d*H,r[5]=u*R+h*D+f*G+d*ne,r[9]=u*A+h*N+f*L+d*oe,r[13]=u*M+h*O+f*V+d*me,r[2]=g*T+b*y+m*I+p*H,r[6]=g*R+b*D+m*G+p*ne,r[10]=g*A+b*N+m*L+p*oe,r[14]=g*M+b*O+m*V+p*me,r[3]=x*T+v*y+_*I+S*H,r[7]=x*R+v*D+_*G+S*ne,r[11]=x*A+v*N+_*L+S*oe,r[15]=x*M+v*O+_*V+S*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+b*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],x=h*m*l-b*f*l+b*c*d-a*m*d-h*c*p+a*f*p,v=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,_=u*b*l-g*h*l+g*a*d-o*b*d-u*a*p+o*h*p,S=g*h*c-u*b*c-g*a*f+o*b*f+u*a*m-o*h*m,T=t*x+n*v+s*_+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=x*R,e[1]=(b*f*r-h*m*r-b*s*d+n*m*d+h*s*p-n*f*p)*R,e[2]=(a*m*r-b*c*r+b*s*l-n*m*l-a*s*p+n*c*p)*R,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*R,e[4]=v*R,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*R,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*R,e[8]=_*R,e[9]=(g*h*r-u*b*r-g*n*d+t*b*d+u*n*p-t*h*p)*R,e[10]=(o*b*r-g*a*r+g*n*l-t*b*l-o*n*p+t*a*p)*R,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*R,e[12]=S*R,e[13]=(u*b*s-g*h*s+g*n*f-t*b*f-u*n*m+t*h*m)*R,e[14]=(g*a*s-o*b*s-g*n*c+t*b*c+o*n*m-t*a*m)*R,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,b=o*u,m=o*h,p=a*h,x=c*l,v=c*u,_=c*h,S=n.x,T=n.y,R=n.z;return s[0]=(1-(b+p))*S,s[1]=(d+_)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+v)*R,s[9]=(m-x)*R,s[10]=(1-(f+b))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=nr.set(s[0],s[1],s[2]).length();const o=nr.set(s[4],s[5],s[6]).length(),a=nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);const l=1/r,u=1/o,h=1/a;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=_i,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let g,b;if(c)g=r/(o-r),b=o*r/(o-r);else if(a===_i)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Rc)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=_i,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let g,b;if(c)g=1/(o-r),b=o/(o-r);else if(a===_i)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===Rc)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const nr=new C,Qn=new ke,Mg=new C(0,0,0),Sg=new C(1,1,1),Ki=new C,wa=new C,An=new C,Ef=new ke,Af=new on;class Jn{constructor(e=0,t=0,n=0,s=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ef,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Af.setFromEuler(this),this.setFromQuaternion(Af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class Ip{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wg=0;const Rf=new C,ir=new on,Ii=new ke,Ta=new C,lo=new C,Tg=new C,Eg=new on,Cf=new C(1,0,0),Pf=new C(0,1,0),If=new C(0,0,1),Lf={type:"added"},Ag={type:"removed"},sr={type:"childadded",child:null},_l={type:"childremoved",child:null};class Ot extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new C,t=new Jn,n=new on,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new $e}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ip,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Cf,e)}rotateY(e){return this.rotateOnAxis(Pf,e)}rotateZ(e){return this.rotateOnAxis(If,e)}translateOnAxis(e,t){return Rf.copy(e).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cf,e)}translateY(e){return this.translateOnAxis(Pf,e)}translateZ(e){return this.translateOnAxis(If,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(lo,Ta,this.up):Ii.lookAt(Ta,lo,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Ii),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lf),sr.child=e,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ag),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lf),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,Tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Eg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ot.DEFAULT_UP=new C(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new C,Li=new C,vl=new C,Di=new C,rr=new C,or=new C,Df=new C,yl=new C,Ml=new C,Sl=new C,wl=new dt,Tl=new dt,El=new dt;class qn{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Li.subVectors(n,t),vl.subVectors(e,t);const o=$n.dot($n),a=$n.dot(Li),c=$n.dot(vl),l=Li.dot(Li),u=Li.dot(vl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return wl.setScalar(0),Tl.setScalar(0),El.setScalar(0),wl.fromBufferAttribute(e,t),Tl.fromBufferAttribute(e,n),El.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(wl,r.x),o.addScaledVector(Tl,r.y),o.addScaledVector(El,r.z),o}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Li.subVectors(e,t),$n.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),$n.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return qn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;rr.subVectors(s,n),or.subVectors(r,n),yl.subVectors(e,n);const c=rr.dot(yl),l=or.dot(yl);if(c<=0&&l<=0)return t.copy(n);Ml.subVectors(e,s);const u=rr.dot(Ml),h=or.dot(Ml);if(u>=0&&h<=u)return t.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(rr,o);Sl.subVectors(e,r);const d=rr.dot(Sl),g=or.dot(Sl);if(g>=0&&d<=g)return t.copy(r);const b=d*l-c*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(or,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Df.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Df,a);const p=1/(m+b+f);return o=b*p,a=f*p,t.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Rh(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Al(o,r,e+1/3),this.g=Al(o,r,e),this.b=Al(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){const n=Lp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return ht.workingToColorSpace(cn.copy(this),e),Math.round(tt(cn.r*255,0,255))*65536+Math.round(tt(cn.g*255,0,255))*256+Math.round(tt(cn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(cn.copy(this),t);const n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Rt){ht.workingToColorSpace(cn.copy(this),e);const t=cn.r,n=cn.g,s=cn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Ea);const n=Uo(Yi.h,Ea.h,t),s=Uo(Yi.s,Ea.s,t),r=Uo(Yi.l,Ea.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Ne;Ne.NAMES=Lp;let Rg=0;class ri extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=Pr,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uu,this.blendDst=hu,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uu&&(n.blendSrc=this.blendSrc),this.blendDst!==hu&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_f&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ve extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=gp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xt=new C,Aa=new se;let Cg=0;class Kt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ju,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ju&&(e.usage=this.usage),e}}class Dp extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Up extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ze extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Pg=0;const kn=new ke,Rl=new Ot,ar=new C,Rn=new dn,uo=new dn,Zt=new C;class pt extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cp(e)?Up:Dp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Rn.min,uo.min),Rn.expandByPoint(Zt),Zt.addVectors(Rn.max,uo.max),Rn.expandByPoint(Zt)):(Rn.expandByPoint(uo.min),Rn.expandByPoint(uo.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Zt.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(e,l),Zt.add(ar)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new C,c[A]=new C;const l=new C,u=new C,h=new C,f=new se,d=new se,g=new se,b=new C,m=new C;function p(A,M,y){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(D),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),a[A].add(b),a[M].add(b),a[y].add(b),c[A].add(m),c[M].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let A=0,M=x.length;A<M;++A){const y=x[A],D=y.start,N=y.count;for(let O=D,I=D+N;O<I;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const v=new C,_=new C,S=new C,T=new C;function R(A){S.fromBufferAttribute(s,A),T.copy(S);const M=a[A];v.copy(M),v.sub(S.multiplyScalar(S.dot(M))).normalize(),_.crossVectors(T,M);const D=_.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,D)}for(let A=0,M=x.length;A<M;++A){const y=x[A],D=y.start,N=y.count;for(let O=D,I=D+N;O<I;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,u=new C,h=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let b=0,m=c.length;b<m;b++){a.isInterleavedBufferAttribute?d=c[b]*a.data.stride+a.offset:d=c[b]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new Kt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uf=new ke,xs=new Zr,Ra=new Ei,Nf=new C,Ca=new C,Pa=new C,Ia=new C,Cl=new C,La=new C,Ff=new C,Da=new C;class pe extends Ot{constructor(e=new pt,t=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){La.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Cl.fromBufferAttribute(h,e),o?La.addScaledVector(Cl,u):La.addScaledVector(Cl.sub(t),u))}t.add(La)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(Ra.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Ra,Nf)===null||xs.origin.distanceToSquared(Nf)>(e.far-e.near)**2))&&(Uf.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Uf),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){const m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,S=v;_<S;_+=3){const T=a.getX(_),R=a.getX(_+1),A=a.getX(_+2);s=Ua(this,p,e,n,l,u,h,T,R,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){const x=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Ua(this,o,e,n,l,u,h,x,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=f.length;g<b;g++){const m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,S=v;_<S;_+=3){const T=_,R=_+1,A=_+2;s=Ua(this,p,e,n,l,u,h,T,R,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){const x=m,v=m+1,_=m+2;s=Ua(this,o,e,n,l,u,h,x,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Ig(i,e,t,n,s,r,o,a){let c;if(e.side===hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Vi,a),c===null)return null;Da.copy(a),Da.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Da);return l<t.near||l>t.far?null:{distance:l,point:Da.clone(),object:i}}function Ua(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ca),i.getVertexPosition(c,Pa),i.getVertexPosition(l,Ia);const u=Ig(i,e,t,n,Ca,Pa,Ia,Ff);if(u){const h=new C;qn.getBarycoord(Ff,Ca,Pa,Ia,h),s&&(u.uv=qn.getInterpolatedAttribute(s,a,c,l,h,new se)),r&&(u.uv1=qn.getInterpolatedAttribute(r,a,c,l,h,new se)),o&&(u.normal=qn.getInterpolatedAttribute(o,a,c,l,h,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new C,materialIndex:0};qn.getNormal(Ca,Pa,Ia,f.normal),u.face=f,u.barycoord=h}return u}class en extends pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(h,2));function g(b,m,p,x,v,_,S,T,R,A,M){const y=_/R,D=S/A,N=_/2,O=S/2,I=T/2,G=R+1,L=A+1;let V=0,H=0;const ne=new C;for(let oe=0;oe<L;oe++){const me=oe*D-O;for(let Ie=0;Ie<G;Ie++){const He=Ie*y-N;ne[b]=He*x,ne[m]=me*v,ne[p]=I,l.push(ne.x,ne.y,ne.z),ne[b]=0,ne[m]=0,ne[p]=T>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(Ie/R),h.push(1-oe/A),V+=1}}for(let oe=0;oe<A;oe++)for(let me=0;me<R;me++){const Ie=f+me+G*oe,He=f+me+G*(oe+1),nt=f+(me+1)+G*(oe+1),rt=f+(me+1)+G*oe;c.push(Ie,He,rt),c.push(He,nt,rt),H+=6}a.addGroup(d,H,M),d+=H,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){const e={};for(let t=0;t<i.length;t++){const n=Vr(i[t]);for(const s in n)e[s]=n[s]}return e}function Lg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Np(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const Fp={clone:Vr,merge:gn};var Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=Lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Op extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new C,Of=new se,kf=new se;class un extends Op{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Of,kf),t.subVectors(kf,Of)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Do*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const cr=-90,lr=1;class Ng extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(cr,lr,e,t);s.layers=this.layers,this.add(s);const r=new un(cr,lr,e,t);r.layers=this.layers,this.add(r);const o=new un(cr,lr,e,t);o.layers=this.layers,this.add(o);const a=new un(cr,lr,e,t);a.layers=this.layers,this.add(a);const c=new un(cr,lr,e,t);c.layers=this.layers,this.add(c);const l=new un(cr,lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Rc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class kp extends qt{constructor(e=[],t=zr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fg extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new kp(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:cs});r.uniforms.tEquirect.value=t;const o=new pe(s,r),a=t.minFilter;return t.minFilter===xi&&(t.minFilter=wn),new Ng(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class ct extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Og={type:"move"};class Pl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Og)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class jc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new jc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ua extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Bp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ju,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const mn=new C;class Qo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Qo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xc extends ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ur;const ho=new C,hr=new C,fr=new C,dr=new se,fo=new se,zp=new ke,Na=new C,po=new C,Fa=new C,Bf=new se,Il=new se,zf=new se;class Ph extends Ot{constructor(e=new Xc){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bp(t,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Qo(n,3,0,!1)),ur.setAttribute("uv",new Qo(n,2,3,!1))}this.geometry=ur,this.material=e,this.center=new se(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),zp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-fr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Oa(Na.set(-.5,-.5,0),fr,o,hr,s,r),Oa(po.set(.5,-.5,0),fr,o,hr,s,r),Oa(Fa.set(.5,.5,0),fr,o,hr,s,r),Bf.set(0,0),Il.set(1,0),zf.set(1,1);let a=e.ray.intersectTriangle(Na,po,Fa,!1,ho);if(a===null&&(Oa(po.set(-.5,.5,0),fr,o,hr,s,r),Il.set(0,1),a=e.ray.intersectTriangle(Na,Fa,po,!1,ho),a===null))return;const c=e.ray.origin.distanceTo(ho);c<e.near||c>e.far||t.push({distance:c,point:ho.clone(),uv:qn.getInterpolation(ho,Na,po,Fa,Bf,Il,zf,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Oa(i,e,t,n,s,r){dr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(fo.x=r*dr.x-s*dr.y,fo.y=s*dr.x+r*dr.y):fo.copy(dr),i.copy(e),i.x+=fo.x,i.y+=fo.y,i.applyMatrix4(zp)}const Hf=new C,Gf=new dt,Vf=new dt,kg=new C,Wf=new ke,ka=new C,Ll=new Ei,jf=new ke,Dl=new Zr;class Bg extends pe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xf,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ka),this.boundingBox.expandByPoint(ka)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ei),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ka),this.boundingSphere.expandByPoint(ka)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ll.copy(this.boundingSphere),Ll.applyMatrix4(s),e.ray.intersectsSphere(Ll)!==!1&&(jf.copy(s).invert(),Dl.copy(e.ray).applyMatrix4(jf),!(this.boundingBox!==null&&Dl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===N0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Gf.fromBufferAttribute(s.attributes.skinIndex,e),Vf.fromBufferAttribute(s.attributes.skinWeight,e),Hf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Vf.getComponent(r);if(o!==0){const a=Gf.getComponent(r);Wf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(kg.copy(Hf).applyMatrix4(Wf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Hp extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Gp extends qt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=xn,u=xn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xf=new ke,zg=new ke;class Ih{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:zg;Xf.multiplyMatrices(a,t[r]),Xf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ih(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Gp(t,e,e,Kn,ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Hp),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Zu extends Kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const pr=new ke,qf=new ke,Ba=[],Kf=new dn,Hg=new ke,mo=new pe,go=new Ei;class ha extends pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),Kf.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(Kf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),go.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(n),e.ray.intersectsSphere(go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),qf.multiplyMatrices(n,pr),mo.matrixWorld=qf,mo.raycast(e,Ba);for(let o=0,a=Ba.length;o<a;o++){const c=Ba[o];c.instanceId=r,c.object=this,t.push(c)}Ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gp(new Float32Array(s*this.count),s,this.count,Sh,ii));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ul=new C,Gg=new C,Vg=new $e;class es{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ul.subVectors(n,t).cross(Gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ul),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Vg.getNormalMatrix(e),s=this.coplanarPoint(Ul).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new Ei,Wg=new se(.5,.5),za=new C;class Lh{constructor(e=new es,t=new es,n=new es,s=new es,r=new es,o=new es){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],x=r[12],v=r[13],_=r[14],S=r[15];if(s[0].setComponents(l-o,d-u,p-g,S-x).normalize(),s[1].setComponents(l+o,d+u,p+g,S+x).normalize(),s[2].setComponents(l+a,d+h,p+b,S+v).normalize(),s[3].setComponents(l-a,d-h,p-b,S-v).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,S-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,S-_).normalize(),t===_i)s[5].setComponents(l+c,d+f,p+m,S+_).normalize();else if(t===Rc)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);const t=Wg.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(za.x=s.normal.x>0?e.max.x:e.min.x,za.y=s.normal.y>0?e.max.y:e.min.y,za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dh extends ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Cc=new C,Pc=new C,Yf=new ke,bo=new Zr,Ha=new Ei,Nl=new C,Jf=new C;class Uh extends Ot{constructor(e=new pt,t=new Dh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Cc.fromBufferAttribute(t,s-1),Pc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Cc.distanceTo(Pc);e.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;Yf.copy(s).invert(),bo.copy(e.ray).applyMatrix4(Yf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=l){const p=u.getX(b),x=u.getX(b+1),v=Ga(this,e,bo,c,p,x,b);v&&t.push(v)}if(this.isLineLoop){const b=u.getX(g-1),m=u.getX(d),p=Ga(this,e,bo,c,b,m,g-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=l){const p=Ga(this,e,bo,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){const b=Ga(this,e,bo,c,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ga(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(Cc.fromBufferAttribute(a,s),Pc.fromBufferAttribute(a,r),t.distanceSqToSegment(Cc,Pc,Nl,Jf)>n)return;Nl.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Nl);if(!(l<e.near||l>e.far))return{distance:l,point:Jf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Zf=new C,Qf=new C;class Vp extends Uh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Zf.fromBufferAttribute(t,s),Qf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zf.distanceTo(Qf);e.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jg extends Uh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class fa extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $f=new ke,Qu=new Zr,Va=new Ei,Wa=new C;class qc extends Ot{constructor(e=new pt,t=new fa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;$f.copy(s).invert(),Qu.copy(e.ray).applyMatrix4($f);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,b=d;g<b;g++){const m=l.getX(g);Wa.fromBufferAttribute(h,m),ed(Wa,m,c,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,b=d;g<b;g++)Wa.fromBufferAttribute(h,g),ed(Wa,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ed(i,e,t,n,s,r,o){const a=Qu.distanceSqToPoint(i);if(a<t){const c=new C;Qu.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Wi extends qt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nh extends qt{constructor(e,t,n=Hs,s,r,o,a=xn,c=xn,l,u=Xo,h=1){if(u!==Xo&&u!==qo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ch(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Wp extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Fh extends pt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=n*2+r,b=s+1,m=new C,p=new C;for(let x=0;x<=g;x++){let v=0,_=0,S=0,T=0;if(x<=n){const M=x/n,y=M*Math.PI/2;_=-u-e*Math.cos(y),S=e*Math.sin(y),T=-e*Math.cos(y),v=M*h}else if(x<=n+r){const M=(x-n)/r;_=-u+M*t,S=e,T=0,v=h+M*f}else{const M=(x-n-r)/n,y=M*Math.PI/2;_=u+e*Math.sin(y),S=e*Math.cos(y),T=e*Math.sin(y),v=h+f+M*h}const R=Math.max(0,Math.min(1,v/d));let A=0;x===0?A=.5/s:x===g&&(A=-.5/s);for(let M=0;M<=s;M++){const y=M/s,D=y*Math.PI*2,N=Math.sin(D),O=Math.cos(D);p.x=-S*O,p.y=_,p.z=S*N,a.push(p.x,p.y,p.z),m.set(-S*O,T,S*N),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+A,R)}if(x>0){const M=(x-1)*b;for(let y=0;y<s;y++){const D=M+y,N=M+y+1,O=x*b+y,I=x*b+y+1;o.push(D,N,O),o.push(N,I,O)}}}this.setIndex(o),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fh(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class da extends pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new C,u=new se;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class kt extends pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let g=0;const b=[],m=n/2;let p=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(d,2));function x(){const _=new C,S=new C;let T=0;const R=(t-e)/n;for(let A=0;A<=r;A++){const M=[],y=A/r,D=y*(t-e)+e;for(let N=0;N<=s;N++){const O=N/s,I=O*c+a,G=Math.sin(I),L=Math.cos(I);S.x=D*G,S.y=-y*n+m,S.z=D*L,h.push(S.x,S.y,S.z),_.set(G,R,L).normalize(),f.push(_.x,_.y,_.z),d.push(O,1-y),M.push(g++)}b.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){const y=b[M][A],D=b[M+1][A],N=b[M+1][A+1],O=b[M][A+1];(e>0||M!==0)&&(u.push(y,D,O),T+=3),(t>0||M!==r-1)&&(u.push(D,N,O),T+=3)}l.addGroup(p,T,0),p+=T}function v(_){const S=g,T=new se,R=new C;let A=0;const M=_===!0?e:t,y=_===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const D=g;for(let N=0;N<=s;N++){const I=N/s*c+a,G=Math.cos(I),L=Math.sin(I);R.x=M*L,R.y=m*y,R.z=M*G,h.push(R.x,R.y,R.z),f.push(0,y,0),T.x=G*.5+.5,T.y=L*.5*y+.5,d.push(T.x,T.y),g++}for(let N=0;N<s;N++){const O=S+N,I=D+N;_===!0?u.push(I,I+1,O):u.push(I+1,I,O),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Oh extends kt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Oh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kh extends pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const v=new C,_=new C,S=new C;for(let T=0;T<t.length;T+=3)d(t[T+0],v),d(t[T+1],_),d(t[T+2],S),c(v,_,S,x)}function c(x,v,_,S){const T=S+1,R=[];for(let A=0;A<=T;A++){R[A]=[];const M=x.clone().lerp(_,A/T),y=v.clone().lerp(_,A/T),D=T-A;for(let N=0;N<=D;N++)N===0&&A===T?R[A][N]=M:R[A][N]=M.clone().lerp(y,N/D)}for(let A=0;A<T;A++)for(let M=0;M<2*(T-A)-1;M++){const y=Math.floor(M/2);M%2===0?(f(R[A][y+1]),f(R[A+1][y]),f(R[A][y])):(f(R[A][y+1]),f(R[A+1][y+1]),f(R[A+1][y]))}}function l(x){const v=new C;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(x),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){const x=new C;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];const _=m(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;o.push(_,1-S)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){const v=o[x+0],_=o[x+2],S=o[x+4],T=Math.max(v,_,S),R=Math.min(v,_,S);T>.9&&R<.1&&(v<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,v){const _=x*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){const x=new C,v=new C,_=new C,S=new C,T=new se,R=new se,A=new se;for(let M=0,y=0;M<r.length;M+=9,y+=6){x.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),T.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),S.copy(x).add(v).add(_).divideScalar(3);const D=m(S);b(T,y+0,x,D),b(R,y+2,v,D),b(A,y+4,_,D)}}function b(x,v,_,S){S<0&&x.x===1&&(o[v]=x.x-1),_.x===0&&_.z===0&&(o[v]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kh(e.vertices,e.indices,e.radius,e.details)}}class Bh extends kh{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bh(e.radius,e.detail)}}class Ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new se:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new C,s=[],r=[],o=[],a=new C,c=new ke;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class zh extends Ai{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new se){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Xg extends zh{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Hh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const ja=new C,Fl=new Hh,Ol=new Hh,kl=new Hh;class Gh extends Ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ja.subVectors(s[0],s[1]).add(s[0]),l=ja);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ja.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ja),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),b=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Fl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,b,m),Ol.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,b,m),kl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,b,m)}else this.curveType==="catmullrom"&&(Fl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Ol.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),kl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Fl.calc(c),Ol.calc(c),kl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function td(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function qg(i,e){const t=1-i;return t*t*e}function Kg(i,e){return 2*(1-i)*i*e}function Yg(i,e){return i*i*e}function No(i,e,t,n){return qg(i,e)+Kg(i,t)+Yg(i,n)}function Jg(i,e){const t=1-i;return t*t*t*e}function Zg(i,e){const t=1-i;return 3*t*t*i*e}function Qg(i,e){return 3*(1-i)*i*i*e}function $g(i,e){return i*i*i*e}function Fo(i,e,t,n,s){return Jg(i,e)+Zg(i,t)+Qg(i,n)+$g(i,s)}class jp extends Ai{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(e,s.x,r.x,o.x,a.x),Fo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class eb extends Ai{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(e,s.x,r.x,o.x,a.x),Fo(e,s.y,r.y,o.y,a.y),Fo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xp extends Ai{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tb extends Ai{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qp extends Ai{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(No(e,s.x,r.x,o.x),No(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pa extends Ai{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(No(e,s.x,r.x,o.x),No(e,s.y,r.y,o.y),No(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kp extends Ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(td(a,c.x,l.x,u.x,h.x),td(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new se().fromArray(s))}return this}}var Ic=Object.freeze({__proto__:null,ArcCurve:Xg,CatmullRomCurve3:Gh,CubicBezierCurve:jp,CubicBezierCurve3:eb,EllipseCurve:zh,LineCurve:Xp,LineCurve3:tb,QuadraticBezierCurve:qp,QuadraticBezierCurve3:pa,SplineCurve:Kp});class nb extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ic[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ic[s.type]().fromJSON(s))}return this}}class nd extends nb{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Xp(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new qp(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new jp(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Kp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new zh(e,t,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Vh extends nd{constructor(e){super(e),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new nd().fromJSON(s))}return this}}function ib(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Yp(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=cb(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return $o(r,o,t,a,c,l,0),o}function Yp(i,e,t,n,s){let r;if(s===_b(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=id(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=id(o/n|0,i[o],i[o+1],r);return r&&Wr(r,r.next)&&(ta(r),r=r.next),r}function Gs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Wr(t,t.next)||Gt(t.prev,t,t.next)===0)){if(ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $o(i,e,t,n,s,r,o){if(!i)return;!o&&r&&db(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?rb(i,n,s,r):sb(i)){e.push(c.i,i.i,l.i),ta(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ob(Gs(i),e),$o(i,e,t,n,s,r,2)):o===2&&ab(i,e,t,n,s,r):$o(Gs(i),e,t,n,s,r,1);break}}}function sb(i){const e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Co(s,a,r,c,o,l,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rb(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Gt(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),b=Math.max(a,c,l),m=Math.max(u,h,f),p=$u(d,g,e,t,n),x=$u(b,m,e,t,n);let v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=x;){if(v.x>=d&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Co(a,u,c,h,l,f,v.x,v.y)&&Gt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=b&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Co(a,u,c,h,l,f,_.x,_.y)&&Gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Co(a,u,c,h,l,f,v.x,v.y)&&Gt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=b&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Co(a,u,c,h,l,f,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ob(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Wr(n,s)&&Zp(n,t,t.next,s)&&ea(n,s)&&ea(s,n)&&(e.push(n.i,t.i,s.i),ta(t),ta(t.next),t=i=s),t=t.next}while(t!==i);return Gs(t)}function ab(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gb(o,a)){let c=Qp(o,a);o=Gs(o,o.next),c=Gs(c,c.next),$o(o,e,t,n,s,r,0),$o(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function cb(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Yp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(mb(l))}s.sort(lb);for(let r=0;r<s.length;r++)t=ub(s[r],t);return t}function lb(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ub(i,e){const t=hb(i,e);if(!t)return e;const n=Qp(t,i);return Gs(n,n.next),Gs(t,t.next)}function hb(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Wr(i,t))return t;do{if(Wr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Jp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);ea(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&fb(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function fb(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function db(i,e,t,n){let s=i;do s.z===0&&(s.z=$u(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pb(s)}function pb(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function $u(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function mb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Jp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Co(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Jp(i,e,t,n,s,r,o,a)}function gb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!bb(i,e)&&(ea(i,e)&&ea(e,i)&&xb(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||Wr(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Wr(i,e){return i.x===e.x&&i.y===e.y}function Zp(i,e,t,n){const s=qa(Gt(i,e,t)),r=qa(Gt(i,e,n)),o=qa(Gt(t,n,i)),a=qa(Gt(t,n,e));return!!(s!==r&&o!==a||s===0&&Xa(i,t,e)||r===0&&Xa(i,n,e)||o===0&&Xa(t,i,n)||a===0&&Xa(t,e,n))}function Xa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function qa(i){return i>0?1:i<0?-1:0}function bb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Zp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ea(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function xb(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qp(i,e){const t=eh(i.i,i.x,i.y),n=eh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function id(i,e,t,n){const s=eh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _b(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class vb{static triangulate(e,t,n=2){return ib(e,t,n)}}class wr{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return wr.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];sd(e),rd(n,e);let o=e.length;t.forEach(sd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,rd(n,t[c]);const a=vb.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function sd(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Kc extends pt{constructor(e=new Vh([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new ze(s,3)),this.setAttribute("uv",new ze(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:yb;let v,_=!1,S,T,R,A;p&&(v=p.getSpacedPoints(u),_=!0,f=!1,S=p.computeFrenetFrames(u,!1),T=new C,R=new C,A=new C),f||(m=0,d=0,g=0,b=0);const M=a.extractPoints(l);let y=M.shape;const D=M.holes;if(!wr.isClockWise(y)){y=y.reverse();for(let ee=0,Z=D.length;ee<Z;ee++){const K=D[ee];wr.isClockWise(K)&&(D[ee]=K.reverse())}}function O(ee){const K=10000000000000001e-36;let Y=ee[0];for(let he=1;he<=ee.length;he++){const ie=he%ee.length,fe=ee[ie],Xe=fe.x-Y.x,Ke=fe.y-Y.y,P=Xe*Xe+Ke*Ke,w=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(Y.x),Math.abs(Y.y)),z=K*w*w;if(P<=z){ee.splice(ie,1),he--;continue}Y=fe}}O(y),D.forEach(O);const I=D.length,G=y;for(let ee=0;ee<I;ee++){const Z=D[ee];y=y.concat(Z)}function L(ee,Z,K){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(Z,K)}const V=y.length;function H(ee,Z,K){let Y,he,ie;const fe=ee.x-Z.x,Xe=ee.y-Z.y,Ke=K.x-ee.x,P=K.y-ee.y,w=fe*fe+Xe*Xe,z=fe*P-Xe*Ke;if(Math.abs(z)>Number.EPSILON){const X=Math.sqrt(w),te=Math.sqrt(Ke*Ke+P*P),q=Z.x-Xe/X,De=Z.y+fe/X,de=K.x-P/te,Re=K.y+Ke/te,Ce=((de-q)*P-(Re-De)*Ke)/(fe*P-Xe*Ke);Y=q+fe*Ce-ee.x,he=De+Xe*Ce-ee.y;const ae=Y*Y+he*he;if(ae<=2)return new se(Y,he);ie=Math.sqrt(ae/2)}else{let X=!1;fe>Number.EPSILON?Ke>Number.EPSILON&&(X=!0):fe<-Number.EPSILON?Ke<-Number.EPSILON&&(X=!0):Math.sign(Xe)===Math.sign(P)&&(X=!0),X?(Y=-Xe,he=fe,ie=Math.sqrt(w)):(Y=fe,he=Xe,ie=Math.sqrt(w/2))}return new se(Y/ie,he/ie)}const ne=[];for(let ee=0,Z=G.length,K=Z-1,Y=ee+1;ee<Z;ee++,K++,Y++)K===Z&&(K=0),Y===Z&&(Y=0),ne[ee]=H(G[ee],G[K],G[Y]);const oe=[];let me,Ie=ne.concat();for(let ee=0,Z=I;ee<Z;ee++){const K=D[ee];me=[];for(let Y=0,he=K.length,ie=he-1,fe=Y+1;Y<he;Y++,ie++,fe++)ie===he&&(ie=0),fe===he&&(fe=0),me[Y]=H(K[Y],K[ie],K[fe]);oe.push(me),Ie=Ie.concat(me)}let He;if(m===0)He=wr.triangulateShape(G,D);else{const ee=[],Z=[];for(let K=0;K<m;K++){const Y=K/m,he=d*Math.cos(Y*Math.PI/2),ie=g*Math.sin(Y*Math.PI/2)+b;for(let fe=0,Xe=G.length;fe<Xe;fe++){const Ke=L(G[fe],ne[fe],ie);Le(Ke.x,Ke.y,-he),Y===0&&ee.push(Ke)}for(let fe=0,Xe=I;fe<Xe;fe++){const Ke=D[fe];me=oe[fe];const P=[];for(let w=0,z=Ke.length;w<z;w++){const X=L(Ke[w],me[w],ie);Le(X.x,X.y,-he),Y===0&&P.push(X)}Y===0&&Z.push(P)}}He=wr.triangulateShape(ee,Z)}const nt=He.length,rt=g+b;for(let ee=0;ee<V;ee++){const Z=f?L(y[ee],Ie[ee],rt):y[ee];_?(R.copy(S.normals[0]).multiplyScalar(Z.x),T.copy(S.binormals[0]).multiplyScalar(Z.y),A.copy(v[0]).add(R).add(T),Le(A.x,A.y,A.z)):Le(Z.x,Z.y,0)}for(let ee=1;ee<=u;ee++)for(let Z=0;Z<V;Z++){const K=f?L(y[Z],Ie[Z],rt):y[Z];_?(R.copy(S.normals[ee]).multiplyScalar(K.x),T.copy(S.binormals[ee]).multiplyScalar(K.y),A.copy(v[ee]).add(R).add(T),Le(A.x,A.y,A.z)):Le(K.x,K.y,h/u*ee)}for(let ee=m-1;ee>=0;ee--){const Z=ee/m,K=d*Math.cos(Z*Math.PI/2),Y=g*Math.sin(Z*Math.PI/2)+b;for(let he=0,ie=G.length;he<ie;he++){const fe=L(G[he],ne[he],Y);Le(fe.x,fe.y,h+K)}for(let he=0,ie=D.length;he<ie;he++){const fe=D[he];me=oe[he];for(let Xe=0,Ke=fe.length;Xe<Ke;Xe++){const P=L(fe[Xe],me[Xe],Y);_?Le(P.x,P.y+v[u-1].y,v[u-1].x+K):Le(P.x,P.y,h+K)}}}J(),$();function J(){const ee=s.length/3;if(f){let Z=0,K=V*Z;for(let Y=0;Y<nt;Y++){const he=He[Y];Te(he[2]+K,he[1]+K,he[0]+K)}Z=u+m*2,K=V*Z;for(let Y=0;Y<nt;Y++){const he=He[Y];Te(he[0]+K,he[1]+K,he[2]+K)}}else{for(let Z=0;Z<nt;Z++){const K=He[Z];Te(K[2],K[1],K[0])}for(let Z=0;Z<nt;Z++){const K=He[Z];Te(K[0]+V*u,K[1]+V*u,K[2]+V*u)}}n.addGroup(ee,s.length/3-ee,0)}function $(){const ee=s.length/3;let Z=0;Me(G,Z),Z+=G.length;for(let K=0,Y=D.length;K<Y;K++){const he=D[K];Me(he,Z),Z+=he.length}n.addGroup(ee,s.length/3-ee,1)}function Me(ee,Z){let K=ee.length;for(;--K>=0;){const Y=K;let he=K-1;he<0&&(he=ee.length-1);for(let ie=0,fe=u+m*2;ie<fe;ie++){const Xe=V*ie,Ke=V*(ie+1),P=Z+Y+Xe,w=Z+he+Xe,z=Z+he+Ke,X=Z+Y+Ke;it(P,w,z,X)}}}function Le(ee,Z,K){c.push(ee),c.push(Z),c.push(K)}function Te(ee,Z,K){xt(ee),xt(Z),xt(K);const Y=s.length/3,he=x.generateTopUV(n,s,Y-3,Y-2,Y-1);U(he[0]),U(he[1]),U(he[2])}function it(ee,Z,K,Y){xt(ee),xt(Z),xt(Y),xt(Z),xt(K),xt(Y);const he=s.length/3,ie=x.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);U(ie[0]),U(ie[1]),U(ie[3]),U(ie[1]),U(ie[2]),U(ie[3])}function xt(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function U(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Mb(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ic[s.type]().fromJSON(s)),new Kc(n,e.options)}}const yb={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new se(r,o),new se(a,c),new se(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],b=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new se(o,1-c),new se(l,1-h),new se(f,1-g),new se(b,1-p)]:[new se(a,1-c),new se(u,1-h),new se(d,1-g),new se(m,1-p)]}};function Mb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Wh extends pt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new C,f=new se,d=new C,g=new C,b=new C;let m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,b.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(b.x,b.y,b.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),c.push(d.x,d.y,d.z),b.copy(g)}for(let x=0;x<=t;x++){const v=n+x*u*s,_=Math.sin(v),S=Math.cos(v);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*_,h.y=e[T].y,h.z=e[T].x*S,o.push(h.x,h.y,h.z),f.x=x/t,f.y=T/(e.length-1),a.push(f.x,f.y);const R=c[3*T+0]*_,A=c[3*T+1],M=c[3*T+0]*S;l.push(R,A,M)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){const _=v+x*e.length,S=_,T=_+e.length,R=_+e.length+1,A=_+1;r.push(S,T,A),r.push(R,A,T)}this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wh(e.points,e.segments,e.phiStart,e.phiLength)}}class St extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],b=[],m=[];for(let p=0;p<u;p++){const x=p*f-o;for(let v=0;v<l;v++){const _=v*h-r;g.push(_,-x,0),b.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const v=x+l*p,_=x+l*(p+1),S=x+1+l*(p+1),T=x+1+l*p;d.push(v,_,T),d.push(_,S,T)}this.setIndex(d),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.width,e.height,e.widthSegments,e.heightSegments)}}class jh extends pt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=e;const f=(t-e)/s,d=new C,g=new se;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let b=0;b<s;b++){const m=b*(n+1);for(let p=0;p<n;p++){const x=p+m,v=x,_=x+n+1,S=x+n+2,T=x+1;a.push(v,_,T),a.push(_,S,T)}}this.setIndex(a),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ti extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new C,f=new C,d=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){const x=[],v=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const T=S/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),m.push(T+_,1-v),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const v=u[p][x+1],_=u[p][x],S=u[p+1][x],T=u[p+1][x+1];(p!==0||o>0)&&d.push(v,_,T),(p!==n-1||c<Math.PI)&&d.push(_,S,T)}this.setIndex(d),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vs extends pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new C,h=new C,f=new C;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const b=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(b),h.y=(e+t*Math.cos(m))*Math.sin(b),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const b=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,x=(s+1)*d+g;o.push(b,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Qr extends pt{constructor(e=new pa(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,c=new C,l=new se;let u=new C;const h=[],f=[],d=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(d,2));function b(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),x(),p()}function m(v){u=e.getPointAt(v/t,u);const _=o.normals[v],S=o.binormals[v];for(let T=0;T<=s;T++){const R=T/s*Math.PI*2,A=Math.sin(R),M=-Math.cos(R);c.x=M*_.x+A*S.x,c.y=M*_.y+A*S.y,c.z=M*_.z+A*S.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){const S=(s+1)*(v-1)+(_-1),T=(s+1)*v+(_-1),R=(s+1)*v+_,A=(s+1)*(v-1)+_;g.push(S,T,A),g.push(T,R,A)}}function x(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)l.x=v/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Qr(new Ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class st extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ap,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class oi extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Sb extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=H0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wb extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ka(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Tb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Eb(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function od(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function $p(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class ma{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ab extends ma{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mr,endingEnd:Mr}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sr:r=e,a=2*t-n;break;case Ec:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sr:o=e,c=2*n-t;break;case Ec:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,p=-f*m+2*f*b-f*g,x=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*b+.5*g,_=d*m-d*b;for(let S=0;S!==a;++S)r[S]=p*o[u+S]+x*o[l+S]+v*o[c+S]+_*o[h+S];return r}}class em extends ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}}class Rb extends ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class ai{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ka(t,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ka(e.times,Array),values:Ka(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new em(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ab(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ko:t=this.InterpolantFactoryMethodDiscrete;break;case Yo:t=this.InterpolantFactoryMethodLinear;break;case ll:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Tb(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{const h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){const b=t[h+g];if(b!==t[f+g]||b!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Yo;class $r extends ai{constructor(e,t,n){super(e,t,n)}}$r.prototype.ValueTypeName="bool";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=Ko;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;class tm extends ai{constructor(e,t,n,s){super(e,t,n,s)}}tm.prototype.ValueTypeName="color";class jr extends ai{constructor(e,t,n,s){super(e,t,n,s)}}jr.prototype.ValueTypeName="number";class Cb extends ma{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let u=l+a;l!==u;l+=4)on.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Xr extends ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Cb(this.times,this.values,this.getValueSize(),e)}}Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;class eo extends ai{constructor(e,t,n){super(e,t,n)}}eo.prototype.ValueTypeName="string";eo.prototype.ValueBufferType=Array;eo.prototype.DefaultInterpolation=Ko;eo.prototype.InterpolantFactoryMethodLinear=void 0;eo.prototype.InterpolantFactoryMethodSmooth=void 0;class qr extends ai{constructor(e,t,n,s){super(e,t,n,s)}}qr.prototype.ValueTypeName="vector";class th{constructor(e="",t=-1,n=[],s=Ah){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ib(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ai.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Eb(c);c=od(c,1,u),l=od(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new jr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,g,b){if(d.length!==0){const m=[],p=[];$p(d,m,p,g),m.length!==0&&b.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let b=0;b<f[g].morphTargets.length;b++)d[f[g].morphTargets[b]]=-1;for(const b in d){const m=[],p=[];for(let x=0;x!==f[g].morphTargets.length;++x){const v=f[g];m.push(v.time),p.push(v.morphTarget===b?1:0)}s.push(new jr(".morphTargetInfluence["+b+"]",m,p))}c=d.length*o}else{const d=".bones["+t[h].name+"]";n(qr,d+".position",f,"pos",s),n(Xr,d+".quaternion",f,"rot",s),n(qr,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Pb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return jr;case"vector":case"vector2":case"vector3":case"vector4":return qr;case"color":return tm;case"quaternion":return Xr;case"bool":case"boolean":return $r;case"string":return eo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ib(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Pb(i.type);if(i.times===void 0){const t=[],n=[];$p(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Lb{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Db=new Lb;class to{constructor(e){this.manager=e!==void 0?e:Db,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}to.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ui={};class Ub extends Error{constructor(e,t){super(e),this.response=t}}class nm extends to{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Oi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:s});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Ui[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let b=0;const m=new ReadableStream({start(p){x();function x(){h.read().then(({done:v,value:_})=>{if(v)p.close();else{b+=_.byteLength;const S=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let T=0,R=u.length;T<R;T++){const A=u[T];A.onProgress&&A.onProgress(S)}p.enqueue(_),x()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Ub(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Oi.add(`file:${e}`,l);const u=Ui[e];delete Ui[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=Ui[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ui[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const mr=new WeakMap;class Nb extends to{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Oi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=mr.get(o);h===void 0&&(h=[],mr.set(o,h)),h.push({onLoad:t,onError:s})}return o}const a=Jo("img");function c(){u(),t&&t(this);const h=mr.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}mr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Oi.remove(`image:${e}`);const f=mr.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(h)}mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class no extends to{constructor(e){super(e)}load(e,t,n,s){const r=new qt,o=new Nb(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Yc extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class im extends Yc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Bl=new ke,ad=new C,cd=new C;class Xh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lh,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(ad),cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cd),t.updateMatrixWorld(),Bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Fb extends Xh{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class sm extends Yc{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ld=new ke,xo=new C,zl=new C;class Ob extends Xh{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xo.setFromMatrixPosition(e.matrixWorld),n.position.copy(xo),zl.copy(n.position),zl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zl),n.updateMatrixWorld(),s.makeTranslation(-xo.x,-xo.y,-xo.z),ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ld,n.coordinateSystem,n.reversedDepth)}}class qs extends Yc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ob}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class qh extends Op{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kb extends Xh{constructor(){super(new qh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rm extends Yc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new kb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Oo{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Hl=new WeakMap;class Bb extends to{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Oi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Hl.has(o)===!0)s&&s(Hl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Oi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Hl.set(c,l),Oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class zb extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Hb{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){on.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const o=this._workIndex*r;on.multiplyQuaternionsFlat(e,o,e,t,e,n),on.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){const o=1-s;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*s}}}const Kh="\\[\\]\\.:\\/",Gb=new RegExp("["+Kh+"]","g"),Yh="[^"+Kh+"]",Vb="[^"+Kh.replace("\\.","")+"]",Wb=/((?:WC+[\/:])*)/.source.replace("WC",Yh),jb=/(WCOD+)?/.source.replace("WCOD",Vb),Xb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),qb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),Kb=new RegExp("^"+Wb+jb+Xb+qb+"$"),Yb=["material","materials","bones","map"];class Jb{constructor(e,t,n){const s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class vt{constructor(e,t,n){this.path=t,this.parsedPath=n||vt.parseTrackName(t),this.node=vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new vt.Composite(e,t,n):new vt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gb,"")}static parseTrackName(e){const t=Kb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Yb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=vt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=Jb;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Zb{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Mr,endingEnd:Mr};for(let l=0;l!==o;++l){const u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=O0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case B0:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Ah:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const o=n===k0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===F0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){const a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=Sr,s.endingEnd=Sr):(e?s.endingStart=this.zeroSlopeAtStart?Sr:Mr:s.endingStart=Ec,t?s.endingEnd=this.zeroSlopeAtEnd?Sr:Mr:s.endingEnd=Ec)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const Qb=new Float32Array(1);class $b extends Xs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){const f=s[h],d=f.name;let g=u[d];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}const b=t&&t._propertyBindings[h].binding.parsedPath;g=new Hb(vt.create(n,d,b),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;const h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new em(new Float32Array(2),new Float32Array(2),1,Qb),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let o=typeof e=="string"?th.findByName(s,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ah),c!==void 0){const h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const u=new Zb(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?th.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function ud(i,e,t,n){const s=ex(n);switch(t){case Sp:return i*e;case Sh:return i*e/s.components*s.byteLength;case wh:return i*e/s.components*s.byteLength;case Tp:return i*e*2/s.components*s.byteLength;case Th:return i*e*2/s.components*s.byteLength;case wp:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case Eh:return i*e*4/s.components*s.byteLength;case uc:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fc:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mu:case wu:return Math.max(i,16)*Math.max(e,8)/4;case yu:case Su:return Math.max(i,8)*Math.max(e,8)/2;case Tu:case Eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Au:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Du:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ku:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gu:case Vu:case Wu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ju:case Xu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qu:case Ku:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ex(i){switch(i){case Si:case _p:return{byteLength:1,components:1};case Wo:case vp:case Jr:return{byteLength:2,components:1};case yh:case Mh:return{byteLength:2,components:4};case Hs:case vh:case ii:return{byteLength:4,components:1};case yp:case Mp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_h}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_h);function om(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function tx(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],b=h[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,h[f]=b)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const b=h[d];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ix=`#ifdef USE_ALPHAHASH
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
#endif`,sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cx=`#ifdef USE_AOMAP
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
#endif`,lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ux=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mx=`#ifdef USE_IRIDESCENCE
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
#endif`,gx=`#ifdef USE_BUMPMAP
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tx=`#define PI 3.141592653589793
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
} // validated`,Ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ax=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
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
}`,Wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qx=`uniform bool receiveShadow;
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
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$x=`PhysicalMaterial material;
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
#endif`,e1=`struct PhysicalMaterial {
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
}`,t1=`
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
#endif`,n1=`#if defined( RE_IndirectDiffuse )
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
#endif`,i1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h1=`#if defined( USE_POINTS_UV )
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
#endif`,f1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`#ifdef USE_MORPHTARGETS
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
#endif`,x1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w1=`#ifdef USE_NORMALMAP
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
#endif`,T1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z1=`float getShadowMask() {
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
}`,H1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G1=`#ifdef USE_SKINNING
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
#endif`,V1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W1=`#ifdef USE_SKINNING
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
#endif`,j1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y1=`#ifdef USE_TRANSMISSION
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
#endif`,J1=`#ifdef USE_TRANSMISSION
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const t_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n_=`uniform sampler2D t2D;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`#include <common>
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
}`,c_=`#if DEPTH_PACKING == 3200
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
}`,l_=`#define DISTANCE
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
}`,u_=`#define DISTANCE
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`uniform float scale;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 diffuse;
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
}`,b_=`#define LAMBERT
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
}`,x_=`#define LAMBERT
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
}`,__=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,M_=`#define NORMAL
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
}`,S_=`#define PHONG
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
}`,w_=`#define PHONG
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
}`,T_=`#define STANDARD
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
}`,E_=`#define STANDARD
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
}`,A_=`#define TOON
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
}`,R_=`#define TOON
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
}`,C_=`uniform float size;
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
}`,P_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,L_=`uniform vec3 color;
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
}`,D_=`uniform float rotation;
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
}`,U_=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:nx,alphahash_pars_fragment:ix,alphamap_fragment:sx,alphamap_pars_fragment:rx,alphatest_fragment:ox,alphatest_pars_fragment:ax,aomap_fragment:cx,aomap_pars_fragment:lx,batching_pars_vertex:ux,batching_vertex:hx,begin_vertex:fx,beginnormal_vertex:dx,bsdfs:px,iridescence_fragment:mx,bumpmap_pars_fragment:gx,clipping_planes_fragment:bx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:vx,color_fragment:yx,color_pars_fragment:Mx,color_pars_vertex:Sx,color_vertex:wx,common:Tx,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:Ax,displacementmap_pars_vertex:Rx,displacementmap_vertex:Cx,emissivemap_fragment:Px,emissivemap_pars_fragment:Ix,colorspace_fragment:Lx,colorspace_pars_fragment:Dx,envmap_fragment:Ux,envmap_common_pars_fragment:Nx,envmap_pars_fragment:Fx,envmap_pars_vertex:Ox,envmap_physical_pars_fragment:Kx,envmap_vertex:kx,fog_vertex:Bx,fog_pars_vertex:zx,fog_fragment:Hx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:Wx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:Xx,lights_pars_begin:qx,lights_toon_fragment:Yx,lights_toon_pars_fragment:Jx,lights_phong_fragment:Zx,lights_phong_pars_fragment:Qx,lights_physical_fragment:$x,lights_physical_pars_fragment:e1,lights_fragment_begin:t1,lights_fragment_maps:n1,lights_fragment_end:i1,logdepthbuf_fragment:s1,logdepthbuf_pars_fragment:r1,logdepthbuf_pars_vertex:o1,logdepthbuf_vertex:a1,map_fragment:c1,map_pars_fragment:l1,map_particle_fragment:u1,map_particle_pars_fragment:h1,metalnessmap_fragment:f1,metalnessmap_pars_fragment:d1,morphinstance_vertex:p1,morphcolor_vertex:m1,morphnormal_vertex:g1,morphtarget_pars_vertex:b1,morphtarget_vertex:x1,normal_fragment_begin:_1,normal_fragment_maps:v1,normal_pars_fragment:y1,normal_pars_vertex:M1,normal_vertex:S1,normalmap_pars_fragment:w1,clearcoat_normal_fragment_begin:T1,clearcoat_normal_fragment_maps:E1,clearcoat_pars_fragment:A1,iridescence_pars_fragment:R1,opaque_fragment:C1,packing:P1,premultiplied_alpha_fragment:I1,project_vertex:L1,dithering_fragment:D1,dithering_pars_fragment:U1,roughnessmap_fragment:N1,roughnessmap_pars_fragment:F1,shadowmap_pars_fragment:O1,shadowmap_pars_vertex:k1,shadowmap_vertex:B1,shadowmask_pars_fragment:z1,skinbase_vertex:H1,skinning_pars_vertex:G1,skinning_vertex:V1,skinnormal_vertex:W1,specularmap_fragment:j1,specularmap_pars_fragment:X1,tonemapping_fragment:q1,tonemapping_pars_fragment:K1,transmission_fragment:Y1,transmission_pars_fragment:J1,uv_pars_fragment:Z1,uv_pars_vertex:Q1,uv_vertex:$1,worldpos_vertex:e_,background_vert:t_,background_frag:n_,backgroundCube_vert:i_,backgroundCube_frag:s_,cube_vert:r_,cube_frag:o_,depth_vert:a_,depth_frag:c_,distanceRGBA_vert:l_,distanceRGBA_frag:u_,equirect_vert:h_,equirect_frag:f_,linedashed_vert:d_,linedashed_frag:p_,meshbasic_vert:m_,meshbasic_frag:g_,meshlambert_vert:b_,meshlambert_frag:x_,meshmatcap_vert:__,meshmatcap_frag:v_,meshnormal_vert:y_,meshnormal_frag:M_,meshphong_vert:S_,meshphong_frag:w_,meshphysical_vert:T_,meshphysical_frag:E_,meshtoon_vert:A_,meshtoon_frag:R_,points_vert:C_,points_frag:P_,shadow_vert:I_,shadow_frag:L_,sprite_vert:D_,sprite_frag:U_},be={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},di={basic:{uniforms:gn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:gn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ne(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:gn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:gn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:gn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ne(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:gn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:gn([be.points,be.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:gn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:gn([be.common,be.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:gn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:gn([be.sprite,be.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:gn([be.common,be.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:gn([be.lights,be.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};di.physical={uniforms:gn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const Ya={r:0,b:0,g:0},vs=new Jn,N_=new ke;function F_(i,e,t,n,s,r,o){const a=new Ne(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function b(v){let _=!1;const S=g(v);S===null?p(a,c):S&&S.isColor&&(p(S,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){const S=g(_);S&&(S.isCubeTexture||S.mapping===Wc)?(u===void 0&&(u=new pe(new en(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Vr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),vs.copy(_.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(N_.makeRotationFromEuler(vs)),u.material.toneMapped=ht.getTransfer(S.colorSpace)!==Et,(h!==S||f!==S.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new pe(new St(2,2),new fn({name:"BackgroundMaterial",uniforms:Vr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ht.getTransfer(S.colorSpace)!==Et,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(Ya,Np(i)),n.buffers.color.setClear(Ya.r,Ya.g,Ya.b,_,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:b,addToRenderList:m,dispose:x}}function O_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,D,N,O,I){let G=!1;const L=h(O,N,D);r!==L&&(r=L,l(r.object)),G=d(y,O,N,I),G&&g(y,O,N,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(y,D,N,O),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,D,N){const O=N.wireframe===!0;let I=n[y.id];I===void 0&&(I={},n[y.id]=I);let G=I[D.id];G===void 0&&(G={},I[D.id]=G);let L=G[O];return L===void 0&&(L=f(c()),G[O]=L),L}function f(y){const D=[],N=[],O=[];for(let I=0;I<t;I++)D[I]=0,N[I]=0,O[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,D,N,O){const I=r.attributes,G=D.attributes;let L=0;const V=N.getAttributes();for(const H in V)if(V[H].location>=0){const oe=I[H];let me=G[H];if(me===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(me=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(me=y.instanceColor)),oe===void 0||oe.attribute!==me||me&&oe.data!==me.data)return!0;L++}return r.attributesNum!==L||r.index!==O}function g(y,D,N,O){const I={},G=D.attributes;let L=0;const V=N.getAttributes();for(const H in V)if(V[H].location>=0){let oe=G[H];oe===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor));const me={};me.attribute=oe,oe&&oe.data&&(me.data=oe.data),I[H]=me,L++}r.attributes=I,r.attributesNum=L,r.index=O}function b(){const y=r.newAttributes;for(let D=0,N=y.length;D<N;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){const N=r.newAttributes,O=r.enabledAttributes,I=r.attributeDivisors;N[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),I[y]!==D&&(i.vertexAttribDivisor(y,D),I[y]=D)}function x(){const y=r.newAttributes,D=r.enabledAttributes;for(let N=0,O=D.length;N<O;N++)D[N]!==y[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function v(y,D,N,O,I,G,L){L===!0?i.vertexAttribIPointer(y,D,N,I,G):i.vertexAttribPointer(y,D,N,O,I,G)}function _(y,D,N,O){b();const I=O.attributes,G=N.getAttributes(),L=D.defaultAttributeValues;for(const V in G){const H=G[V];if(H.location>=0){let ne=I[V];if(ne===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){const oe=ne.normalized,me=ne.itemSize,Ie=e.get(ne);if(Ie===void 0)continue;const He=Ie.buffer,nt=Ie.type,rt=Ie.bytesPerElement,J=nt===i.INT||nt===i.UNSIGNED_INT||ne.gpuType===vh;if(ne.isInterleavedBufferAttribute){const $=ne.data,Me=$.stride,Le=ne.offset;if($.isInstancedInterleavedBuffer){for(let Te=0;Te<H.locationSize;Te++)p(H.location+Te,$.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Te=0;Te<H.locationSize;Te++)m(H.location+Te);i.bindBuffer(i.ARRAY_BUFFER,He);for(let Te=0;Te<H.locationSize;Te++)v(H.location+Te,me/H.locationSize,nt,oe,Me*rt,(Le+me/H.locationSize*Te)*rt,J)}else{if(ne.isInstancedBufferAttribute){for(let $=0;$<H.locationSize;$++)p(H.location+$,ne.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let $=0;$<H.locationSize;$++)m(H.location+$);i.bindBuffer(i.ARRAY_BUFFER,He);for(let $=0;$<H.locationSize;$++)v(H.location+$,me/H.locationSize,nt,oe,me*rt,me/H.locationSize*$*rt,J)}}else if(L!==void 0){const oe=L[V];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(H.location,oe);break;case 3:i.vertexAttrib3fv(H.location,oe);break;case 4:i.vertexAttrib4fv(H.location,oe);break;default:i.vertexAttrib1fv(H.location,oe)}}}}x()}function S(){A();for(const y in n){const D=n[y];for(const N in D){const O=D[N];for(const I in O)u(O[I].object),delete O[I];delete D[N]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const N in D){const O=D[N];for(const I in O)u(O[I].object),delete O[I];delete D[N]}delete n[y.id]}function R(y){for(const D in n){const N=n[D];if(N[y.id]===void 0)continue;const O=N[y.id];for(const I in O)u(O[I].object),delete O[I];delete N[y.id]}}function A(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function k_(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let b=0;b<h;b++)g+=u[b]*f[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function B_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Kn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const A=R===Jr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Si&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ii&&!A)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:S,maxSamples:T}}function z_(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new es,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const x=r?0:n,v=x*4;let _=p.clippingState||null;c.value=_,_=u(g,f,v,d);for(let S=0;S!==v;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){const b=h!==null?h.length:0;let m=null;if(b!==0){if(m=c.value,g!==!0||m===null){const p=d+b*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==b;++v,_+=4)o.copy(h[v]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function H_(i){let e=new WeakMap;function t(o,a){return a===_u?o.mapping=zr:a===vu&&(o.mapping=Hr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===_u||a===vu)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Fg(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Tr=4,hd=[.125,.215,.35,.446,.526,.582],Ps=20,Gl=new qh,fd=new Ne;let Vl=null,Wl=0,jl=0,Xl=!1;const As=(1+Math.sqrt(5))/2,gr=1/As,dd=[new C(-As,gr,0),new C(As,gr,0),new C(-gr,0,As),new C(gr,0,As),new C(0,As,-gr),new C(0,As,gr),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],G_=new C;class nh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=G_}=r;Vl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vl,Wl,jl),this._renderer.xr.enabled=Xl,e.scissorTest=!1,Ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zr||e.mapping===Hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Jr,format:Kn,colorSpace:_n,depthBuffer:!1},s=pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V_(r)),this._blurMaterial=W_(r,e,t)}return s}_compileMaterial(e){const t=new pe(this._lodPlanes[0],e);this._renderer.compile(t,Gl)}_sceneToCubeUV(e,t,n,s,r){const c=new un(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(fd),h.toneMapping=ls,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const b=new Ve({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new pe(new en,b);let p=!1;const x=e.background;x?x.isColor&&(b.color.copy(x),e.background=null,p=!0):(b.color.copy(fd),p=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));const S=this._cubeSize;Ja(s,_*S,v>2?S:0,S,S),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===zr||e.mapping===Hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ja(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Gl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dd[(s-r-1)%dd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new pe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ps-1),b=r/g,m=isFinite(r)?1+Math.floor(u*b):Ps;m>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ps}`);const p=[];let x=0;for(let R=0;R<Ps;++R){const A=R/b,M=Math.exp(-A*A/2);p.push(M),R===0?x+=M:R<m&&(x+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const _=this._sizeLods[s],S=3*_*(s>v-Tr?s-v+Tr:0),T=4*(this._cubeSize-_);Ja(t,S,T,3*_,2*_),c.setRenderTarget(t),c.render(h,Gl)}}function V_(i){const e=[],t=[],n=[];let s=i;const r=i-Tr+1+hd.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Tr?c=hd[o-i+Tr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,b=3,m=2,p=1,x=new Float32Array(b*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){const R=T%3*2/3-1,A=T>2?0:-1,M=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];x.set(M,b*g*T),v.set(f,m*g*T);const y=[T,T,T,T,T,T];_.set(y,p*g*T)}const S=new pt;S.setAttribute("position",new Kt(x,b)),S.setAttribute("uv",new Kt(v,m)),S.setAttribute("faceIndex",new Kt(_,p)),e.push(S),s>Tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pd(i,e,t){const n=new wi(i,e,t);return n.texture.mapping=Wc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ja(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function W_(i,e,t){const n=new Float32Array(Ps),s=new C(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function md(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function gd(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Jh(){return`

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
	`}function j_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===_u||c===vu,u=c===zr||c===Hr;if(l||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new nh(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new nh(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Zo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function q_(i,e,t,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,g=h.attributes.position;let b=0;if(d!==null){const x=d.array;b=d.version;for(let v=0,_=x.length;v<_;v+=3){const S=x[v+0],T=x[v+1],R=x[v+2];f.push(S,T,T,R,R,S)}}else if(g!==void 0){const x=g.array;b=g.version;for(let v=0,_=x.length/3-1;v<_;v+=3){const S=v+0,T=v+1,R=v+2;f.push(S,T,T,R,R,S)}}else return;const m=new(Cp(f)?Up:Dp)(f,1);m.version=b;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function K_(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,b){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,b,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*b[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Y_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J_(i,e,t){const n=new WeakMap,s=new dt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;d===!0&&(v=1),g===!0&&(v=2),b===!0&&(v=3);let _=a.attributes.position.count*v,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*S*4*h),R=new Pp(T,_,S,h);R.type=ii,R.needsUpdate=!0;const A=v*4;for(let y=0;y<h;y++){const D=m[y],N=p[y],O=x[y],I=_*S*4*y;for(let G=0;G<D.count;G++){const L=G*A;d===!0&&(s.fromBufferAttribute(D,G),T[I+L+0]=s.x,T[I+L+1]=s.y,T[I+L+2]=s.z,T[I+L+3]=0),g===!0&&(s.fromBufferAttribute(N,G),T[I+L+4]=s.x,T[I+L+5]=s.y,T[I+L+6]=s.z,T[I+L+7]=0),b===!0&&(s.fromBufferAttribute(O,G),T[I+L+8]=s.x,T[I+L+9]=s.y,T[I+L+10]=s.z,T[I+L+11]=O.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new se(_,S)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Z_(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const am=new qt,bd=new Nh(1,1),cm=new Pp,lm=new vg,um=new kp,xd=[],_d=[],vd=new Float32Array(16),yd=new Float32Array(9),Md=new Float32Array(4);function io(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=xd[s];if(r===void 0&&(r=new Float32Array(s),xd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jc(i,e){let t=_d[e];t===void 0&&(t=new Int32Array(e),_d[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Q_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function ev(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function tv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function nv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Yt(t,n))return;Md.set(n),i.uniformMatrix2fv(this.addr,!1,Md),Jt(t,n)}}function iv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Yt(t,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),Jt(t,n)}}function sv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Yt(t,n))return;vd.set(n),i.uniformMatrix4fv(this.addr,!1,vd),Jt(t,n)}}function rv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ov(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function av(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function cv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function lv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function uv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function hv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function fv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function dv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bd.compareFunction=Rp,r=bd):r=am,t.setTexture2D(e||r,s)}function pv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lm,s)}function mv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||um,s)}function gv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cm,s)}function bv(i){switch(i){case 5126:return Q_;case 35664:return $_;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return ov;case 35668:case 35672:return av;case 35669:case 35673:return cv;case 5125:return lv;case 36294:return uv;case 36295:return hv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}function xv(i,e){i.uniform1fv(this.addr,e)}function _v(i,e){const t=io(e,this.size,2);i.uniform2fv(this.addr,t)}function vv(i,e){const t=io(e,this.size,3);i.uniform3fv(this.addr,t)}function yv(i,e){const t=io(e,this.size,4);i.uniform4fv(this.addr,t)}function Mv(i,e){const t=io(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sv(i,e){const t=io(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wv(i,e){const t=io(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tv(i,e){i.uniform1iv(this.addr,e)}function Ev(i,e){i.uniform2iv(this.addr,e)}function Av(i,e){i.uniform3iv(this.addr,e)}function Rv(i,e){i.uniform4iv(this.addr,e)}function Cv(i,e){i.uniform1uiv(this.addr,e)}function Pv(i,e){i.uniform2uiv(this.addr,e)}function Iv(i,e){i.uniform3uiv(this.addr,e)}function Lv(i,e){i.uniform4uiv(this.addr,e)}function Dv(i,e,t){const n=this.cache,s=e.length,r=Jc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||am,r[o])}function Uv(i,e,t){const n=this.cache,s=e.length,r=Jc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||lm,r[o])}function Nv(i,e,t){const n=this.cache,s=e.length,r=Jc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||um,r[o])}function Fv(i,e,t){const n=this.cache,s=e.length,r=Jc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||cm,r[o])}function Ov(i){switch(i){case 5126:return xv;case 35664:return _v;case 35665:return vv;case 35666:return yv;case 35674:return Mv;case 35675:return Sv;case 35676:return wv;case 5124:case 35670:return Tv;case 35667:case 35671:return Ev;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Pv;case 36295:return Iv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Fv}}class kv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bv(t.type)}}class Bv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ov(t.type)}}class zv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const ql=/(\w+)(\])?(\[|\.)?/g;function Sd(i,e){i.seq.push(e),i.map[e.id]=e}function Hv(i,e,t){const n=i.name,s=n.length;for(ql.lastIndex=0;;){const r=ql.exec(n),o=ql.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sd(t,l===void 0?new kv(a,i,e):new Bv(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new zv(a),Sd(t,h)),t=h}}}class pc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Hv(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function wd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Gv=37297;let Vv=0;function Wv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Td=new $e;function jv(i){ht._getMatrix(Td,ht.workingColorSpace,i);const e=`mat3( ${Td.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Ac:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ed(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Wv(i.getShaderSource(e),a)}else return r}function Xv(i,e){const t=jv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qv(i,e){let t;switch(e){case R0:t="Linear";break;case C0:t="Reinhard";break;case P0:t="Cineon";break;case I0:t="ACESFilmic";break;case D0:t="AgX";break;case U0:t="Neutral";break;case L0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Za=new C;function Kv(){ht.getLuminanceCoefficients(Za);const i=Za.x.toFixed(4),e=Za.y.toFixed(4),t=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function Jv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Po(i){return i!==""}function Ad(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(Qv,ey)}const $v=new Map;function ey(i,e){let t=et[e];if(t===void 0){const n=$v.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ih(t)}const ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(i){return i.replace(ty,ny)}function ny(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function iy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===a0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fi&&(e="SHADOWMAP_TYPE_VSM"),e}function sy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zr:case Hr:e="ENVMAP_TYPE_CUBE";break;case Wc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ry(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hr&&(e="ENVMAP_MODE_REFRACTION"),e}function oy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gp:e="ENVMAP_BLENDING_MULTIPLY";break;case E0:e="ENVMAP_BLENDING_MIX";break;case A0:e="ENVMAP_BLENDING_ADD";break}return e}function ay(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function cy(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=iy(t),l=sy(t),u=ry(t),h=oy(t),f=ay(t),d=Yv(t),g=Jv(r),b=s.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Po).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Po).join(`
`),p.length>0&&(p+=`
`)):(m=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),p=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ls?"#define TONE_MAPPING":"",t.toneMapping!==ls?et.tonemapping_pars_fragment:"",t.toneMapping!==ls?qv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Xv("linearToOutputTexel",t.outputColorSpace),Kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),o=ih(o),o=Ad(o,t),o=Rd(o,t),a=ih(a),a=Ad(a,t),a=Rd(a,t),o=Cd(o),a=Cd(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=x+m+o,_=x+p+a,S=wd(s,s.VERTEX_SHADER,v),T=wd(s,s.FRAGMENT_SHADER,_);s.attachShader(b,S),s.attachShader(b,T),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function R(D){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(b)||"",O=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(T)||"",G=N.trim(),L=O.trim(),V=I.trim();let H=!0,ne=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,S,T);else{const oe=Ed(s,S,"vertex"),me=Ed(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+oe+`
`+me)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(L===""||V==="")&&(ne=!1);ne&&(D.diagnostics={runnable:H,programLog:G,vertexShader:{log:L,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(S),s.deleteShader(T),A=new pc(s,b),M=Zv(s,b)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(b,Gv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=T,this}let ly=0;class uy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new hy(e),t.set(e,n)),n}}class hy{constructor(e){this.id=ly++,this.code=e,this.usedTimes=0}}function fy(i,e,t,n,s,r,o){const a=new Ip,c=new uy,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,D,N,O){const I=N.fog,G=O.geometry,L=M.isMeshStandardMaterial?N.environment:null,V=(M.isMeshStandardMaterial?t:e).get(M.envMap||L),H=V&&V.mapping===Wc?V.image.height:null,ne=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const oe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,me=oe!==void 0?oe.length:0;let Ie=0;G.morphAttributes.position!==void 0&&(Ie=1),G.morphAttributes.normal!==void 0&&(Ie=2),G.morphAttributes.color!==void 0&&(Ie=3);let He,nt,rt,J;if(ne){const _t=di[ne];He=_t.vertexShader,nt=_t.fragmentShader}else He=M.vertexShader,nt=M.fragmentShader,c.update(M),rt=c.getVertexShaderID(M),J=c.getFragmentShaderID(M);const $=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Le=O.isInstancedMesh===!0,Te=O.isBatchedMesh===!0,it=!!M.map,xt=!!M.matcap,U=!!V,ee=!!M.aoMap,Z=!!M.lightMap,K=!!M.bumpMap,Y=!!M.normalMap,he=!!M.displacementMap,ie=!!M.emissiveMap,fe=!!M.metalnessMap,Xe=!!M.roughnessMap,Ke=M.anisotropy>0,P=M.clearcoat>0,w=M.dispersion>0,z=M.iridescence>0,X=M.sheen>0,te=M.transmission>0,q=Ke&&!!M.anisotropyMap,De=P&&!!M.clearcoatMap,de=P&&!!M.clearcoatNormalMap,Re=P&&!!M.clearcoatRoughnessMap,Ce=z&&!!M.iridescenceMap,ae=z&&!!M.iridescenceThicknessMap,ve=X&&!!M.sheenColorMap,We=X&&!!M.sheenRoughnessMap,Ue=!!M.specularMap,xe=!!M.specularColorMap,Qe=!!M.specularIntensityMap,F=te&&!!M.transmissionMap,ue=te&&!!M.thicknessMap,ge=!!M.gradientMap,Ee=!!M.alphaMap,ce=M.alphaTest>0,Q=!!M.alphaHash,Pe=!!M.extensions;let Je=ls;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Je=i.toneMapping);const Dt={shaderID:ne,shaderType:M.type,shaderName:M.name,vertexShader:He,fragmentShader:nt,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Te,batchingColor:Te&&O._colorsTexture!==null,instancing:Le,instancingColor:Le&&O.instanceColor!==null,instancingMorph:Le&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:_n,alphaToCoverage:!!M.alphaToCoverage,map:it,matcap:xt,envMap:U,envMapMode:U&&V.mapping,envMapCubeUVHeight:H,aoMap:ee,lightMap:Z,bumpMap:K,normalMap:Y,displacementMap:f&&he,emissiveMap:ie,normalMapObjectSpace:Y&&M.normalMapType===V0,normalMapTangentSpace:Y&&M.normalMapType===Ap,metalnessMap:fe,roughnessMap:Xe,anisotropy:Ke,anisotropyMap:q,clearcoat:P,clearcoatMap:De,clearcoatNormalMap:de,clearcoatRoughnessMap:Re,dispersion:w,iridescence:z,iridescenceMap:Ce,iridescenceThicknessMap:ae,sheen:X,sheenColorMap:ve,sheenRoughnessMap:We,specularMap:Ue,specularColorMap:xe,specularIntensityMap:Qe,transmission:te,transmissionMap:F,thicknessMap:ue,gradientMap:ge,opaque:M.transparent===!1&&M.blending===Pr&&M.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ce,alphaHash:Q,combine:M.combine,mapUv:it&&b(M.map.channel),aoMapUv:ee&&b(M.aoMap.channel),lightMapUv:Z&&b(M.lightMap.channel),bumpMapUv:K&&b(M.bumpMap.channel),normalMapUv:Y&&b(M.normalMap.channel),displacementMapUv:he&&b(M.displacementMap.channel),emissiveMapUv:ie&&b(M.emissiveMap.channel),metalnessMapUv:fe&&b(M.metalnessMap.channel),roughnessMapUv:Xe&&b(M.roughnessMap.channel),anisotropyMapUv:q&&b(M.anisotropyMap.channel),clearcoatMapUv:De&&b(M.clearcoatMap.channel),clearcoatNormalMapUv:de&&b(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&b(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&b(M.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&b(M.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&b(M.sheenColorMap.channel),sheenRoughnessMapUv:We&&b(M.sheenRoughnessMap.channel),specularMapUv:Ue&&b(M.specularMap.channel),specularColorMapUv:xe&&b(M.specularColorMap.channel),specularIntensityMapUv:Qe&&b(M.specularIntensityMap.channel),transmissionMapUv:F&&b(M.transmissionMap.channel),thicknessMapUv:ue&&b(M.thicknessMap.channel),alphaMapUv:Ee&&b(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Y||Ke),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(it||Ee),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ie,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,decodeVideoTexture:it&&M.map.isVideoTexture===!0&&ht.getTransfer(M.map.colorSpace)===Et,decodeVideoTextureEmissive:ie&&M.emissiveMap.isVideoTexture===!0&&ht.getTransfer(M.emissiveMap.colorSpace)===Et,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ut,flipSided:M.side===hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&M.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const D in M.defines)y.push(D),y.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(x(y,M),v(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function x(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function v(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const y=g[M.type];let D;if(y){const N=di[y];D=Fp.clone(N.uniforms)}else D=M.uniforms;return D}function S(M,y){let D;for(let N=0,O=u.length;N<O;N++){const I=u[N];if(I.cacheKey===y){D=I,++D.usedTimes;break}}return D===void 0&&(D=new cy(i,y,M,r),u.push(D)),D}function T(M){if(--M.usedTimes===0){const y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function R(M){c.remove(M)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:A}}function dy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function py(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Id(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ld(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,b,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:b,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=b,p.group=m),e++,p}function a(h,f,d,g,b,m){const p=o(h,f,d,g,b,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,b,m){const p=o(h,f,d,g,b,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||py),n.length>1&&n.sort(f||Id),s.length>1&&s.sort(f||Id)}function u(){for(let h=e,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function my(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ld,i.set(n,[o])):s>=r.length?(o=new Ld,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function gy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ne};break;case"SpotLight":t={position:new C,direction:new C,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function by(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let xy=0;function _y(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vy(i){const e=new gy,t=by(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);const s=new C,r=new ke,o=new ke;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,x=0,v=0,_=0,S=0,T=0,R=0;l.sort(_y);for(let M=0,y=l.length;M<y;M++){const D=l[M],N=D.color,O=D.intensity,I=D.distance,G=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=N.r*O,h+=N.g*O,f+=N.b*O;else if(D.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(D.sh.coefficients[L],O);R++}else if(D.isDirectionalLight){const L=e.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,H=t.get(D);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=D.shadow.matrix,x++}n.directional[d]=L,d++}else if(D.isSpotLight){const L=e.get(D);L.position.setFromMatrixPosition(D.matrixWorld),L.color.copy(N).multiplyScalar(O),L.distance=I,L.coneCos=Math.cos(D.angle),L.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),L.decay=D.decay,n.spot[b]=L;const V=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,V.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[b]=V.matrix,D.castShadow){const H=t.get(D);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.spotShadow[b]=H,n.spotShadowMap[b]=G,_++}b++}else if(D.isRectAreaLight){const L=e.get(D);L.color.copy(N).multiplyScalar(O),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=L,m++}else if(D.isPointLight){const L=e.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),L.distance=D.distance,L.decay=D.decay,D.castShadow){const V=D.shadow,H=t.get(D);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,H.shadowCameraNear=V.camera.near,H.shadowCameraFar=V.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=D.shadow.matrix,v++}n.point[g]=L,g++}else if(D.isHemisphereLight){const L=e.get(D);L.skyColor.copy(D.color).multiplyScalar(O),L.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[p]=L,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==b||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==v||A.numSpotShadows!==_||A.numSpotMaps!==S||A.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,A.directionalLength=d,A.pointLength=g,A.spotLength=b,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=S,A.numLightProbes=R,n.version=xy++)}function c(l,u){let h=0,f=0,d=0,g=0,b=0;const m=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const v=l[p];if(v.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(v.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const _=n.hemi[b];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),b++}}}return{setup:a,setupView:c,state:n}}function Dd(i){const e=new vy(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function yy(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Dd(i),e.set(s,[a])):r>=o.length?(a=new Dd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sy=`uniform sampler2D shadow_pass;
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
}`;function wy(i,e,t){let n=new Lh;const s=new se,r=new se,o=new dt,a=new Sb({depthPacking:G0}),c=new wb,l={},u=t.maxTextureSize,h={[Vi]:hn,[hn]:Vi,[Ut]:Ut},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:My,fragmentShader:Sy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new pt;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new pe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mp;let p=this.type;this.render=function(T,R,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(cs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=p!==Fi&&this.type===Fi,I=p===Fi&&this.type!==Fi;for(let G=0,L=T.length;G<L;G++){const V=T[G],H=V.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ne=H.getFrameExtents();if(s.multiply(ne),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,H.mapSize.y=r.y)),H.map===null||O===!0||I===!0){const me=this.type!==Fi?{minFilter:xn,magFilter:xn}:{};H.map!==null&&H.map.dispose(),H.map=new wi(s.x,s.y,me),H.map.texture.name=V.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const oe=H.getViewportCount();for(let me=0;me<oe;me++){const Ie=H.getViewport(me);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),N.viewport(o),H.updateMatrices(V,me),n=H.getFrustum(),_(R,A,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===Fi&&x(H,A),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,D)};function x(T,R){const A=e.update(b);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new wi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,A,f,b,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,A,d,b,null)}function v(T,R,A,M){let y=null;const D=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)y=D;else if(y=A.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=y.uuid,O=R.uuid;let I=l[N];I===void 0&&(I={},l[N]=I);let G=I[O];G===void 0&&(G=y.clone(),I[O]=G,R.addEventListener("dispose",S)),y=G}if(y.visible=R.visible,y.wireframe=R.wireframe,M===Fi?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:h[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=i.properties.get(y);N.light=A}return y}function _(T,R,A,M,y){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Fi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const O=e.update(T),I=T.material;if(Array.isArray(I)){const G=O.groups;for(let L=0,V=G.length;L<V;L++){const H=G[L],ne=I[H.materialIndex];if(ne&&ne.visible){const oe=v(T,ne,M,y);T.onBeforeShadow(i,T,R,A,O,oe,H),i.renderBufferDirect(A,null,O,oe,T,H),T.onAfterShadow(i,T,R,A,O,oe,H)}}}else if(I.visible){const G=v(T,I,M,y);T.onBeforeShadow(i,T,R,A,O,G,null),i.renderBufferDirect(A,null,O,G,T,null),T.onAfterShadow(i,T,R,A,O,G,null)}}const N=T.children;for(let O=0,I=N.length;O<I;O++)_(N[O],R,A,M,y)}function S(T){T.target.removeEventListener("dispose",S);for(const A in l){const M=l[A],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const Ty={[fu]:du,[pu]:bu,[mu]:xu,[Br]:gu,[du]:fu,[bu]:pu,[xu]:mu,[gu]:Br};function Ey(i,e){function t(){let F=!1;const ue=new dt;let ge=null;const Ee=new dt(0,0,0,0);return{setMask:function(ce){ge!==ce&&!F&&(i.colorMask(ce,ce,ce,ce),ge=ce)},setLocked:function(ce){F=ce},setClear:function(ce,Q,Pe,Je,Dt){Dt===!0&&(ce*=Je,Q*=Je,Pe*=Je),ue.set(ce,Q,Pe,Je),Ee.equals(ue)===!1&&(i.clearColor(ce,Q,Pe,Je),Ee.copy(ue))},reset:function(){F=!1,ge=null,Ee.set(-1,0,0,0)}}}function n(){let F=!1,ue=!1,ge=null,Ee=null,ce=null;return{setReversed:function(Q){if(ue!==Q){const Pe=e.get("EXT_clip_control");Q?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),ue=Q;const Je=ce;ce=null,this.setClear(Je)}},getReversed:function(){return ue},setTest:function(Q){Q?$(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(Q){ge!==Q&&!F&&(i.depthMask(Q),ge=Q)},setFunc:function(Q){if(ue&&(Q=Ty[Q]),Ee!==Q){switch(Q){case fu:i.depthFunc(i.NEVER);break;case du:i.depthFunc(i.ALWAYS);break;case pu:i.depthFunc(i.LESS);break;case Br:i.depthFunc(i.LEQUAL);break;case mu:i.depthFunc(i.EQUAL);break;case gu:i.depthFunc(i.GEQUAL);break;case bu:i.depthFunc(i.GREATER);break;case xu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=Q}},setLocked:function(Q){F=Q},setClear:function(Q){ce!==Q&&(ue&&(Q=1-Q),i.clearDepth(Q),ce=Q)},reset:function(){F=!1,ge=null,Ee=null,ce=null,ue=!1}}}function s(){let F=!1,ue=null,ge=null,Ee=null,ce=null,Q=null,Pe=null,Je=null,Dt=null;return{setTest:function(_t){F||(_t?$(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(_t){ue!==_t&&!F&&(i.stencilMask(_t),ue=_t)},setFunc:function(_t,Ri,ci){(ge!==_t||Ee!==Ri||ce!==ci)&&(i.stencilFunc(_t,Ri,ci),ge=_t,Ee=Ri,ce=ci)},setOp:function(_t,Ri,ci){(Q!==_t||Pe!==Ri||Je!==ci)&&(i.stencilOp(_t,Ri,ci),Q=_t,Pe=Ri,Je=ci)},setLocked:function(_t){F=_t},setClear:function(_t){Dt!==_t&&(i.clearStencil(_t),Dt=_t)},reset:function(){F=!1,ue=null,ge=null,Ee=null,ce=null,Q=null,Pe=null,Je=null,Dt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,x=null,v=null,_=null,S=null,T=null,R=new Ne(0,0,0),A=0,M=!1,y=null,D=null,N=null,O=null,I=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,V=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),L=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),L=V>=2);let ne=null,oe={};const me=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),He=new dt().fromArray(me),nt=new dt().fromArray(Ie);function rt(F,ue,ge,Ee){const ce=new Uint8Array(4),Q=i.createTexture();i.bindTexture(F,Q),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<ge;Pe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ue+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return Q}const J={};J[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Br),K(!1),Y(mf),$(i.CULL_FACE),ee(cs);function $(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Me(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Le(F,ue){return h[F]!==ue?(i.bindFramebuffer(F,ue),h[F]=ue,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ue),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Te(F,ue){let ge=d,Ee=!1;if(F){ge=f.get(ue),ge===void 0&&(ge=[],f.set(ue,ge));const ce=F.textures;if(ge.length!==ce.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Pe=ce.length;Q<Pe;Q++)ge[Q]=i.COLOR_ATTACHMENT0+Q;ge.length=ce.length,Ee=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(ge)}function it(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const xt={[Cs]:i.FUNC_ADD,[l0]:i.FUNC_SUBTRACT,[u0]:i.FUNC_REVERSE_SUBTRACT};xt[h0]=i.MIN,xt[f0]=i.MAX;const U={[d0]:i.ZERO,[p0]:i.ONE,[m0]:i.SRC_COLOR,[uu]:i.SRC_ALPHA,[y0]:i.SRC_ALPHA_SATURATE,[_0]:i.DST_COLOR,[b0]:i.DST_ALPHA,[g0]:i.ONE_MINUS_SRC_COLOR,[hu]:i.ONE_MINUS_SRC_ALPHA,[v0]:i.ONE_MINUS_DST_COLOR,[x0]:i.ONE_MINUS_DST_ALPHA,[M0]:i.CONSTANT_COLOR,[S0]:i.ONE_MINUS_CONSTANT_COLOR,[w0]:i.CONSTANT_ALPHA,[T0]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(F,ue,ge,Ee,ce,Q,Pe,Je,Dt,_t){if(F===cs){b===!0&&(Me(i.BLEND),b=!1);return}if(b===!1&&($(i.BLEND),b=!0),F!==c0){if(F!==m||_t!==M){if((p!==Cs||_!==Cs)&&(i.blendEquation(i.FUNC_ADD),p=Cs,_=Cs),_t)switch(F){case Pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case gf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,v=null,S=null,T=null,R.set(0,0,0),A=0,m=F,M=_t}return}ce=ce||ue,Q=Q||ge,Pe=Pe||Ee,(ue!==p||ce!==_)&&(i.blendEquationSeparate(xt[ue],xt[ce]),p=ue,_=ce),(ge!==x||Ee!==v||Q!==S||Pe!==T)&&(i.blendFuncSeparate(U[ge],U[Ee],U[Q],U[Pe]),x=ge,v=Ee,S=Q,T=Pe),(Je.equals(R)===!1||Dt!==A)&&(i.blendColor(Je.r,Je.g,Je.b,Dt),R.copy(Je),A=Dt),m=F,M=!1}function Z(F,ue){F.side===Ut?Me(i.CULL_FACE):$(i.CULL_FACE);let ge=F.side===hn;ue&&(ge=!ge),K(ge),F.blending===Pr&&F.transparent===!1?ee(cs):ee(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Ee=F.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ie(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(F){y!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),y=F)}function Y(F){F!==r0?($(i.CULL_FACE),F!==D&&(F===mf?i.cullFace(i.BACK):F===o0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),D=F}function he(F){F!==N&&(L&&i.lineWidth(F),N=F)}function ie(F,ue,ge){F?($(i.POLYGON_OFFSET_FILL),(O!==ue||I!==ge)&&(i.polygonOffset(ue,ge),O=ue,I=ge)):Me(i.POLYGON_OFFSET_FILL)}function fe(F){F?$(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function Xe(F){F===void 0&&(F=i.TEXTURE0+G-1),ne!==F&&(i.activeTexture(F),ne=F)}function Ke(F,ue,ge){ge===void 0&&(ne===null?ge=i.TEXTURE0+G-1:ge=ne);let Ee=oe[ge];Ee===void 0&&(Ee={type:void 0,texture:void 0},oe[ge]=Ee),(Ee.type!==F||Ee.texture!==ue)&&(ne!==ge&&(i.activeTexture(ge),ne=ge),i.bindTexture(F,ue||J[F]),Ee.type=F,Ee.texture=ue)}function P(){const F=oe[ne];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(F){He.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),He.copy(F))}function We(F){nt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),nt.copy(F))}function Ue(F,ue){let ge=l.get(ue);ge===void 0&&(ge=new WeakMap,l.set(ue,ge));let Ee=ge.get(F);Ee===void 0&&(Ee=i.getUniformBlockIndex(ue,F.name),ge.set(F,Ee))}function xe(F,ue){const Ee=l.get(ue).get(F);c.get(ue)!==Ee&&(i.uniformBlockBinding(ue,Ee,F.__bindingPointIndex),c.set(ue,Ee))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ne=null,oe={},h={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,x=null,v=null,_=null,S=null,T=null,R=new Ne(0,0,0),A=0,M=!1,y=null,D=null,N=null,O=null,I=null,He.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:Me,bindFramebuffer:Le,drawBuffers:Te,useProgram:it,setBlending:ee,setMaterial:Z,setFlipSided:K,setCullFace:Y,setLineWidth:he,setPolygonOffset:ie,setScissorTest:fe,activeTexture:Xe,bindTexture:Ke,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:z,texImage2D:Ce,texImage3D:ae,updateUBOMapping:Ue,uniformBlockBinding:xe,texStorage2D:de,texStorage3D:Re,texSubImage2D:X,texSubImage3D:te,compressedTexSubImage2D:q,compressedTexSubImage3D:De,scissor:ve,viewport:We,reset:Qe}}function Ay(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return d?new OffscreenCanvas(P,w):Jo("canvas")}function b(P,w,z){let X=1;const te=Ke(P);if((te.width>z||te.height>z)&&(X=z/Math.max(te.width,te.height)),X<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const q=Math.floor(X*te.width),De=Math.floor(X*te.height);h===void 0&&(h=g(q,De));const de=w?g(q,De):h;return de.width=q,de.height=De,de.getContext("2d").drawImage(P,0,0,q,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+q+"x"+De+")."),de}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,w,z,X,te=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=w;if(w===i.RED&&(z===i.FLOAT&&(q=i.R32F),z===i.HALF_FLOAT&&(q=i.R16F),z===i.UNSIGNED_BYTE&&(q=i.R8)),w===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.R8UI),z===i.UNSIGNED_SHORT&&(q=i.R16UI),z===i.UNSIGNED_INT&&(q=i.R32UI),z===i.BYTE&&(q=i.R8I),z===i.SHORT&&(q=i.R16I),z===i.INT&&(q=i.R32I)),w===i.RG&&(z===i.FLOAT&&(q=i.RG32F),z===i.HALF_FLOAT&&(q=i.RG16F),z===i.UNSIGNED_BYTE&&(q=i.RG8)),w===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RG8UI),z===i.UNSIGNED_SHORT&&(q=i.RG16UI),z===i.UNSIGNED_INT&&(q=i.RG32UI),z===i.BYTE&&(q=i.RG8I),z===i.SHORT&&(q=i.RG16I),z===i.INT&&(q=i.RG32I)),w===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(q=i.RGB16UI),z===i.UNSIGNED_INT&&(q=i.RGB32UI),z===i.BYTE&&(q=i.RGB8I),z===i.SHORT&&(q=i.RGB16I),z===i.INT&&(q=i.RGB32I)),w===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),z===i.UNSIGNED_INT&&(q=i.RGBA32UI),z===i.BYTE&&(q=i.RGBA8I),z===i.SHORT&&(q=i.RGBA16I),z===i.INT&&(q=i.RGBA32I)),w===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),w===i.RGBA){const De=te?Ac:ht.getTransfer(X);z===i.FLOAT&&(q=i.RGBA32F),z===i.HALF_FLOAT&&(q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(q=De===Et?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(P,w){let z;return P?w===null||w===Hs||w===jo?z=i.DEPTH24_STENCIL8:w===ii?z=i.DEPTH32F_STENCIL8:w===Wo&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hs||w===jo?z=i.DEPTH_COMPONENT24:w===ii?z=i.DEPTH_COMPONENT32F:w===Wo&&(z=i.DEPTH_COMPONENT16),z}function S(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==xn&&P.minFilter!==wn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){const w=P.target;w.removeEventListener("dispose",T),A(w),w.isVideoTexture&&u.delete(w)}function R(P){const w=P.target;w.removeEventListener("dispose",R),y(w)}function A(P){const w=n.get(P);if(w.__webglInit===void 0)return;const z=P.source,X=f.get(z);if(X){const te=X[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(P),Object.keys(X).length===0&&f.delete(z)}n.remove(P)}function M(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const z=P.source,X=f.get(z);delete X[w.__cacheKey],o.memory.textures--}function y(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(w.__webglFramebuffer[X]))for(let te=0;te<w.__webglFramebuffer[X].length;te++)i.deleteFramebuffer(w.__webglFramebuffer[X][te]);else i.deleteFramebuffer(w.__webglFramebuffer[X]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[X])}else{if(Array.isArray(w.__webglFramebuffer))for(let X=0;X<w.__webglFramebuffer.length;X++)i.deleteFramebuffer(w.__webglFramebuffer[X]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let X=0;X<w.__webglColorRenderbuffer.length;X++)w.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[X]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const z=P.textures;for(let X=0,te=z.length;X<te;X++){const q=n.get(z[X]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(z[X])}n.remove(P)}let D=0;function N(){D=0}function O(){const P=D;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function I(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function G(P,w){const z=n.get(P);if(P.isVideoTexture&&fe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){const X=P.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(z,P,w);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+w)}function L(P,w){const z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){J(z,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+w)}function V(P,w){const z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){J(z,P,w);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+w)}function H(P,w){const z=n.get(P);if(P.version>0&&z.__version!==P.version){$(z,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+w)}const ne={[hs]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[Tc]:i.MIRRORED_REPEAT},oe={[xn]:i.NEAREST,[xp]:i.NEAREST_MIPMAP_NEAREST,[Ro]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[lc]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},me={[W0]:i.NEVER,[J0]:i.ALWAYS,[j0]:i.LESS,[Rp]:i.LEQUAL,[X0]:i.EQUAL,[Y0]:i.GEQUAL,[q0]:i.GREATER,[K0]:i.NOTEQUAL};function Ie(P,w){if(w.type===ii&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===wn||w.magFilter===lc||w.magFilter===Ro||w.magFilter===xi||w.minFilter===wn||w.minFilter===lc||w.minFilter===Ro||w.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ne[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ne[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ne[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,oe[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,oe[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,me[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xn||w.minFilter!==Ro&&w.minFilter!==xi||w.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function He(P,w){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));const X=w.source;let te=f.get(X);te===void 0&&(te={},f.set(X,te));const q=I(w);if(q!==P.__cacheKey){te[q]===void 0&&(te[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),te[q].usedTimes++;const De=te[P.__cacheKey];De!==void 0&&(te[P.__cacheKey].usedTimes--,De.usedTimes===0&&M(w)),P.__cacheKey=q,P.__webglTexture=te[q].texture}return z}function nt(P,w,z){return Math.floor(Math.floor(P/z)/w)}function rt(P,w,z,X){const q=P.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,z,X,w.data);else{q.sort((ae,ve)=>ae.start-ve.start);let De=0;for(let ae=1;ae<q.length;ae++){const ve=q[De],We=q[ae],Ue=ve.start+ve.count,xe=nt(We.start,w.width,4),Qe=nt(ve.start,w.width,4);We.start<=Ue+1&&xe===Qe&&nt(We.start+We.count-1,w.width,4)===xe?ve.count=Math.max(ve.count,We.start+We.count-ve.start):(++De,q[De]=We)}q.length=De+1;const de=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),Ce=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ae=0,ve=q.length;ae<ve;ae++){const We=q[ae],Ue=Math.floor(We.start/4),xe=Math.ceil(We.count/4),Qe=Ue%w.width,F=Math.floor(Ue/w.width),ue=xe,ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,Qe,F,ue,ge,z,X,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function J(P,w,z){let X=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(X=i.TEXTURE_3D);const te=He(P,w),q=w.source;t.bindTexture(X,P.__webglTexture,i.TEXTURE0+z);const De=n.get(q);if(q.version!==De.__version||te===!0){t.activeTexture(i.TEXTURE0+z);const de=ht.getPrimaries(ht.workingColorSpace),Re=w.colorSpace===ns?null:ht.getPrimaries(w.colorSpace),Ce=w.colorSpace===ns||de===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ae=b(w.image,!1,s.maxTextureSize);ae=Xe(w,ae);const ve=r.convert(w.format,w.colorSpace),We=r.convert(w.type);let Ue=v(w.internalFormat,ve,We,w.colorSpace,w.isVideoTexture);Ie(X,w);let xe;const Qe=w.mipmaps,F=w.isVideoTexture!==!0,ue=De.__version===void 0||te===!0,ge=q.dataReady,Ee=S(w,ae);if(w.isDepthTexture)Ue=_(w.format===qo,w.type),ue&&(F?t.texStorage2D(i.TEXTURE_2D,1,Ue,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ae.width,ae.height,0,ve,We,null));else if(w.isDataTexture)if(Qe.length>0){F&&ue&&t.texStorage2D(i.TEXTURE_2D,Ee,Ue,Qe[0].width,Qe[0].height);for(let ce=0,Q=Qe.length;ce<Q;ce++)xe=Qe[ce],F?ge&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,xe.width,xe.height,ve,We,xe.data):t.texImage2D(i.TEXTURE_2D,ce,Ue,xe.width,xe.height,0,ve,We,xe.data);w.generateMipmaps=!1}else F?(ue&&t.texStorage2D(i.TEXTURE_2D,Ee,Ue,ae.width,ae.height),ge&&rt(w,ae,ve,We)):t.texImage2D(i.TEXTURE_2D,0,Ue,ae.width,ae.height,0,ve,We,ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Ue,Qe[0].width,Qe[0].height,ae.depth);for(let ce=0,Q=Qe.length;ce<Q;ce++)if(xe=Qe[ce],w.format!==Kn)if(ve!==null)if(F){if(ge)if(w.layerUpdates.size>0){const Pe=ud(xe.width,xe.height,w.format,w.type);for(const Je of w.layerUpdates){const Dt=xe.data.subarray(Je*Pe/xe.data.BYTES_PER_ELEMENT,(Je+1)*Pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Je,xe.width,xe.height,1,ve,Dt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,xe.width,xe.height,ae.depth,ve,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Ue,xe.width,xe.height,ae.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,xe.width,xe.height,ae.depth,ve,We,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Ue,xe.width,xe.height,ae.depth,0,ve,We,xe.data)}else{F&&ue&&t.texStorage2D(i.TEXTURE_2D,Ee,Ue,Qe[0].width,Qe[0].height);for(let ce=0,Q=Qe.length;ce<Q;ce++)xe=Qe[ce],w.format!==Kn?ve!==null?F?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,xe.width,xe.height,ve,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Ue,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ge&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,xe.width,xe.height,ve,We,xe.data):t.texImage2D(i.TEXTURE_2D,ce,Ue,xe.width,xe.height,0,ve,We,xe.data)}else if(w.isDataArrayTexture)if(F){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Ue,ae.width,ae.height,ae.depth),ge)if(w.layerUpdates.size>0){const ce=ud(ae.width,ae.height,w.format,w.type);for(const Q of w.layerUpdates){const Pe=ae.data.subarray(Q*ce/ae.data.BYTES_PER_ELEMENT,(Q+1)*ce/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ae.width,ae.height,1,ve,We,Pe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ve,We,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ae.width,ae.height,ae.depth,0,ve,We,ae.data);else if(w.isData3DTexture)F?(ue&&t.texStorage3D(i.TEXTURE_3D,Ee,Ue,ae.width,ae.height,ae.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ve,We,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ae.width,ae.height,ae.depth,0,ve,We,ae.data);else if(w.isFramebufferTexture){if(ue)if(F)t.texStorage2D(i.TEXTURE_2D,Ee,Ue,ae.width,ae.height);else{let ce=ae.width,Q=ae.height;for(let Pe=0;Pe<Ee;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ue,ce,Q,0,ve,We,null),ce>>=1,Q>>=1}}else if(Qe.length>0){if(F&&ue){const ce=Ke(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Ee,Ue,ce.width,ce.height)}for(let ce=0,Q=Qe.length;ce<Q;ce++)xe=Qe[ce],F?ge&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ve,We,xe):t.texImage2D(i.TEXTURE_2D,ce,Ue,ve,We,xe);w.generateMipmaps=!1}else if(F){if(ue){const ce=Ke(ae);t.texStorage2D(i.TEXTURE_2D,Ee,Ue,ce.width,ce.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,We,ae)}else t.texImage2D(i.TEXTURE_2D,0,Ue,ve,We,ae);m(w)&&p(X),De.__version=q.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function $(P,w,z){if(w.image.length!==6)return;const X=He(P,w),te=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+z);const q=n.get(te);if(te.version!==q.__version||X===!0){t.activeTexture(i.TEXTURE0+z);const De=ht.getPrimaries(ht.workingColorSpace),de=w.colorSpace===ns?null:ht.getPrimaries(w.colorSpace),Re=w.colorSpace===ns||De===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Ce=w.isCompressedTexture||w.image[0].isCompressedTexture,ae=w.image[0]&&w.image[0].isDataTexture,ve=[];for(let Q=0;Q<6;Q++)!Ce&&!ae?ve[Q]=b(w.image[Q],!0,s.maxCubemapSize):ve[Q]=ae?w.image[Q].image:w.image[Q],ve[Q]=Xe(w,ve[Q]);const We=ve[0],Ue=r.convert(w.format,w.colorSpace),xe=r.convert(w.type),Qe=v(w.internalFormat,Ue,xe,w.colorSpace),F=w.isVideoTexture!==!0,ue=q.__version===void 0||X===!0,ge=te.dataReady;let Ee=S(w,We);Ie(i.TEXTURE_CUBE_MAP,w);let ce;if(Ce){F&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Qe,We.width,We.height);for(let Q=0;Q<6;Q++){ce=ve[Q].mipmaps;for(let Pe=0;Pe<ce.length;Pe++){const Je=ce[Pe];w.format!==Kn?Ue!==null?F?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe,0,0,Je.width,Je.height,Ue,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe,Qe,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe,0,0,Je.width,Je.height,Ue,xe,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe,Qe,Je.width,Je.height,0,Ue,xe,Je.data)}}}else{if(ce=w.mipmaps,F&&ue){ce.length>0&&Ee++;const Q=Ke(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Qe,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ae){F?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ve[Q].width,ve[Q].height,Ue,xe,ve[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qe,ve[Q].width,ve[Q].height,0,Ue,xe,ve[Q].data);for(let Pe=0;Pe<ce.length;Pe++){const Dt=ce[Pe].image[Q].image;F?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe+1,0,0,Dt.width,Dt.height,Ue,xe,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe+1,Qe,Dt.width,Dt.height,0,Ue,xe,Dt.data)}}else{F?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ue,xe,ve[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qe,Ue,xe,ve[Q]);for(let Pe=0;Pe<ce.length;Pe++){const Je=ce[Pe];F?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe+1,0,0,Ue,xe,Je.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe+1,Qe,Ue,xe,Je.image[Q])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),q.__version=te.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Me(P,w,z,X,te,q){const De=r.convert(z.format,z.colorSpace),de=r.convert(z.type),Re=v(z.internalFormat,De,de,z.colorSpace),Ce=n.get(w),ae=n.get(z);if(ae.__renderTarget=w,!Ce.__hasExternalTextures){const ve=Math.max(1,w.width>>q),We=Math.max(1,w.height>>q);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,q,Re,ve,We,w.depth,0,De,de,null):t.texImage2D(te,q,Re,ve,We,0,De,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ie(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,te,ae.__webglTexture,0,he(w)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,te,ae.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(P,w,z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const X=w.depthTexture,te=X&&X.isDepthTexture?X.type:null,q=_(w.stencilBuffer,te),De=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=he(w);ie(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,q,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,P)}else{const X=w.textures;for(let te=0;te<X.length;te++){const q=X[te],De=r.convert(q.format,q.colorSpace),de=r.convert(q.type),Re=v(q.internalFormat,De,de,q.colorSpace),Ce=he(w);z&&ie(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Re,w.width,w.height):ie(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,Re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Re,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(w.depthTexture);X.__renderTarget=w,(!X.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);const te=X.__webglTexture,q=he(w);if(w.depthTexture.format===Xo)ie(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(w.depthTexture.format===qo)ie(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function it(P){const w=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const X=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),X){const te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,X.removeEventListener("dispose",te)};X.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=X}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const X=P.texture.mipmaps;X&&X.length>0?Te(w.__webglFramebuffer[0],P):Te(w.__webglFramebuffer,P)}else if(z){w.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[X]),w.__webglDepthbuffer[X]===void 0)w.__webglDepthbuffer[X]=i.createRenderbuffer(),Le(w.__webglDepthbuffer[X],P,!1);else{const te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=w.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,q)}}else{const X=P.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Le(w.__webglDepthbuffer,P,!1);else{const te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(P,w,z){const X=n.get(P);w!==void 0&&Me(X.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&it(P)}function U(P){const w=P.texture,z=n.get(P),X=n.get(w);P.addEventListener("dispose",R);const te=P.textures,q=P.isWebGLCubeRenderTarget===!0,De=te.length>1;if(De||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=w.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[de]=[];for(let Re=0;Re<w.mipmaps.length;Re++)z.__webglFramebuffer[de][Re]=i.createFramebuffer()}else z.__webglFramebuffer[de]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let de=0;de<w.mipmaps.length;de++)z.__webglFramebuffer[de]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(De)for(let de=0,Re=te.length;de<Re;de++){const Ce=n.get(te[de]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ie(P)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let de=0;de<te.length;de++){const Re=te[de];z.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[de]);const Ce=r.convert(Re.format,Re.colorSpace),ae=r.convert(Re.type),ve=v(Re.internalFormat,Ce,ae,Re.colorSpace,P.isXRRenderTarget===!0),We=he(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,ve,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,z.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,w);for(let de=0;de<6;de++)if(w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)Me(z.__webglFramebuffer[de][Re],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re);else Me(z.__webglFramebuffer[de],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let de=0,Re=te.length;de<Re;de++){const Ce=te[de],ae=n.get(Ce);let ve=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ae.__webglTexture),Ie(ve,Ce),Me(z.__webglFramebuffer,P,Ce,i.COLOR_ATTACHMENT0+de,ve,0),m(Ce)&&p(ve)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,X.__webglTexture),Ie(de,w),w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)Me(z.__webglFramebuffer[Re],P,w,i.COLOR_ATTACHMENT0,de,Re);else Me(z.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,de,0);m(w)&&p(de),t.unbindTexture()}P.depthBuffer&&it(P)}function ee(P){const w=P.textures;for(let z=0,X=w.length;z<X;z++){const te=w[z];if(m(te)){const q=x(P),De=n.get(te).__webglTexture;t.bindTexture(q,De),p(q),t.unbindTexture()}}}const Z=[],K=[];function Y(P){if(P.samples>0){if(ie(P)===!1){const w=P.textures,z=P.width,X=P.height;let te=i.COLOR_BUFFER_BIT;const q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(P),de=w.length>1;if(de)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const Re=P.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);const ae=n.get(w[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,z,X,0,0,z,X,te,i.NEAREST),c===!0&&(Z.length=0,K.length=0,Z.push(i.COLOR_ATTACHMENT0+Ce),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Z.push(q),K.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);const ae=n.get(w[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function he(P){return Math.min(s.maxSamples,P.samples)}function ie(P){const w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function fe(P){const w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Xe(P,w){const z=P.colorSpace,X=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==_n&&z!==ns&&(ht.getTransfer(z)===Et?(X!==Kn||te!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function Ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=L,this.setTexture3D=V,this.setTextureCube=H,this.rebindTextures=xt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ie}function Ry(i,e){function t(n,s=ns){let r;const o=ht.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===yh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_p)return i.BYTE;if(n===vp)return i.SHORT;if(n===Wo)return i.UNSIGNED_SHORT;if(n===vh)return i.INT;if(n===Hs)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===Jr)return i.HALF_FLOAT;if(n===Sp)return i.ALPHA;if(n===wp)return i.RGB;if(n===Kn)return i.RGBA;if(n===Xo)return i.DEPTH_COMPONENT;if(n===qo)return i.DEPTH_STENCIL;if(n===Sh)return i.RED;if(n===wh)return i.RED_INTEGER;if(n===Tp)return i.RG;if(n===Th)return i.RG_INTEGER;if(n===Eh)return i.RGBA_INTEGER;if(n===uc||n===hc||n===fc||n===dc)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yu||n===Mu||n===Su||n===wu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tu||n===Eu||n===Au)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tu||n===Eu)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Au)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Uu||n===Nu||n===Fu||n===Ou||n===ku||n===Bu||n===zu||n===Hu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ru)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Iu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Du)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ou)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ku)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gu||n===Vu||n===Wu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gu)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ju||n===Xu||n===qu||n===Ku)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ju)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ku)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`;class Iy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Wp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fn({vertexShader:Cy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pe(new St(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ly extends Xs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const b=typeof XRWebGLBinding<"u",m=new Iy,p={},x=t.getContextAttributes();let v=null,_=null;const S=[],T=[],R=new se;let A=null;const M=new un;M.viewport=new dt;const y=new un;y.viewport=new dt;const D=[M,y],N=new zb;let O=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let $=S[J];return $===void 0&&($=new Pl,S[J]=$),$.getTargetRaySpace()},this.getControllerGrip=function(J){let $=S[J];return $===void 0&&($=new Pl,S[J]=$),$.getGripSpace()},this.getHand=function(J){let $=S[J];return $===void 0&&($=new Pl,S[J]=$),$.getHandSpace()};function G(J){const $=T.indexOf(J.inputSource);if($===-1)return;const Me=S[$];Me!==void 0&&(Me.update(J.inputSource,J.frame,l||o),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function L(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",V);for(let J=0;J<S.length;J++){const $=T[J];$!==null&&(T[J]=null,S[J].disconnect($))}O=null,I=null,m.reset();for(const J in p)delete p[J];e.setRenderTarget(v),d=null,f=null,h=null,s=null,_=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",L),s.addEventListener("inputsourceschange",V),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Le=null,Te=null;x.depth&&(Te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=x.stencil?qo:Xo,Le=x.stencil?jo:Hs);const it={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(it),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new wi(f.textureWidth,f.textureHeight,{format:Kn,type:Si,depthTexture:new Nh(f.textureWidth,f.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new wi(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(J){for(let $=0;$<J.removed.length;$++){const Me=J.removed[$],Le=T.indexOf(Me);Le>=0&&(T[Le]=null,S[Le].disconnect(Me))}for(let $=0;$<J.added.length;$++){const Me=J.added[$];let Le=T.indexOf(Me);if(Le===-1){for(let it=0;it<S.length;it++)if(it>=T.length){T.push(Me),Le=it;break}else if(T[it]===null){T[it]=Me,Le=it;break}if(Le===-1)break}const Te=S[Le];Te&&Te.connect(Me)}}const H=new C,ne=new C;function oe(J,$,Me){H.setFromMatrixPosition($.matrixWorld),ne.setFromMatrixPosition(Me.matrixWorld);const Le=H.distanceTo(ne),Te=$.projectionMatrix.elements,it=Me.projectionMatrix.elements,xt=Te[14]/(Te[10]-1),U=Te[14]/(Te[10]+1),ee=(Te[9]+1)/Te[5],Z=(Te[9]-1)/Te[5],K=(Te[8]-1)/Te[0],Y=(it[8]+1)/it[0],he=xt*K,ie=xt*Y,fe=Le/(-K+Y),Xe=fe*-K;if($.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Xe),J.translateZ(fe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Te[10]===-1)J.projectionMatrix.copy($.projectionMatrix),J.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Ke=xt+fe,P=U+fe,w=he-Xe,z=ie+(Le-Xe),X=ee*U/P*Ke,te=Z*U/P*Ke;J.projectionMatrix.makePerspective(w,z,X,te,Ke,P),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function me(J,$){$===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices($.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let $=J.near,Me=J.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),N.near=y.near=M.near=$,N.far=y.far=M.far=Me,(O!==N.near||I!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,I=N.far),N.layers.mask=J.layers.mask|6,M.layers.mask=N.layers.mask&3,y.layers.mask=N.layers.mask&5;const Le=J.parent,Te=N.cameras;me(N,Le);for(let it=0;it<Te.length;it++)me(Te[it],Le);Te.length===2?oe(N,M,y):N.projectionMatrix.copy(M.projectionMatrix),Ie(J,N,Le)};function Ie(J,$,Me){Me===null?J.matrix.copy($.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply($.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy($.projectionMatrix),J.projectionMatrixInverse.copy($.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Gr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(J){return p[J]};let He=null;function nt(J,$){if(u=$.getViewerPose(l||o),g=$,u!==null){const Me=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Le=!1;Me.length!==N.cameras.length&&(N.cameras.length=0,Le=!0);for(let U=0;U<Me.length;U++){const ee=Me[U];let Z=null;if(d!==null)Z=d.getViewport(ee);else{const Y=h.getViewSubImage(f,ee);Z=Y.viewport,U===0&&(e.setRenderTargetTextures(_,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(_))}let K=D[U];K===void 0&&(K=new un,K.layers.enable(U),K.viewport=new dt,D[U]=K),K.matrix.fromArray(ee.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ee.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Z.x,Z.y,Z.width,Z.height),U===0&&(N.matrix.copy(K.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Le===!0&&N.cameras.push(K)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();const U=h.getDepthInformation(Me[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(Te&&Te.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let U=0;U<Me.length;U++){const ee=Me[U].camera;if(ee){let Z=p[ee];Z||(Z=new Wp,p[ee]=Z);const K=h.getCameraImage(ee);Z.sourceTexture=K}}}}for(let Me=0;Me<S.length;Me++){const Le=T[Me],Te=S[Me];Le!==null&&Te!==void 0&&Te.update(Le,$,l||o)}He&&He(J,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}const rt=new om;rt.setAnimationLoop(nt),this.setAnimationLoop=function(J){He=J},this.dispose=function(){}}}const ys=new Jn,Dy=new ke;function Uy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Np(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),v=x.envMap,_=x.envMapRotation;v&&(m.envMap.value=v,ys.copy(_),ys.x*=-1,ys.y*=-1,ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(ys)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ny(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){const _=v.program;n.uniformBlockBinding(x,_)}function l(x,v){let _=s[x.id];_===void 0&&(g(x),_=u(x),s[x.id]=_,x.addEventListener("dispose",m));const S=v.program;n.updateUBOMapping(x,S);const T=e.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function u(x){const v=h();x.__bindingPointIndex=v;const _=i.createBuffer(),S=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const v=s[x.id],_=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,R=_.length;T<R;T++){const A=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,y=A.length;M<y;M++){const D=A[M];if(d(D,T,M,S)===!0){const N=D.__offset,O=Array.isArray(D.value)?D.value:[D.value];let I=0;for(let G=0;G<O.length;G++){const L=O[G],V=b(L);typeof L=="number"||typeof L=="boolean"?(D.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,N+I,D.__data)):L.isMatrix3?(D.__data[0]=L.elements[0],D.__data[1]=L.elements[1],D.__data[2]=L.elements[2],D.__data[3]=0,D.__data[4]=L.elements[3],D.__data[5]=L.elements[4],D.__data[6]=L.elements[5],D.__data[7]=0,D.__data[8]=L.elements[6],D.__data[9]=L.elements[7],D.__data[10]=L.elements[8],D.__data[11]=0):(L.toArray(D.__data,I),I+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,v,_,S){const T=x.value,R=v+"_"+_;if(S[R]===void 0)return typeof T=="number"||typeof T=="boolean"?S[R]=T:S[R]=T.clone(),!0;{const A=S[R];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return S[R]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(x){const v=x.uniforms;let _=0;const S=16;for(let R=0,A=v.length;R<A;R++){const M=Array.isArray(v[R])?v[R]:[v[R]];for(let y=0,D=M.length;y<D;y++){const N=M[y],O=Array.isArray(N.value)?N.value:[N.value];for(let I=0,G=O.length;I<G;I++){const L=O[I],V=b(L),H=_%S,ne=H%V.boundary,oe=H+ne;_+=ne,oe!==0&&S-oe<V.storage&&(_+=S-oe),N.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=V.storage}}}const T=_%S;return T>0&&(_+=S-T),x.__size=_,x.__cache={},this}function b(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){const v=x.target;v.removeEventListener("dispose",m);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Fy{constructor(e={}){const{canvas:t=dg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),b=new Int32Array(4);let m=null,p=null;const x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let S=!1;this._outputColorSpace=Rt;let T=0,R=0,A=null,M=-1,y=null;const D=new dt,N=new dt;let O=null;const I=new Ne(0);let G=0,L=t.width,V=t.height,H=1,ne=null,oe=null;const me=new dt(0,0,L,V),Ie=new dt(0,0,L,V);let He=!1;const nt=new Lh;let rt=!1,J=!1;const $=new ke,Me=new C,Le=new dt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function xt(){return A===null?H:1}let U=n;function ee(E,k){return t.getContext(E,k)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_h}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ce,!1),U===null){const k="webgl2";if(U=ee(k,E),U===null)throw ee(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Z,K,Y,he,ie,fe,Xe,Ke,P,w,z,X,te,q,De,de,Re,Ce,ae,ve,We,Ue,xe,Qe;function F(){Z=new X_(U),Z.init(),Ue=new Ry(U,Z),K=new B_(U,Z,e,Ue),Y=new Ey(U,Z),K.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),he=new Y_(U),ie=new dy,fe=new Ay(U,Z,Y,ie,K,Ue,he),Xe=new H_(_),Ke=new j_(_),P=new tx(U),xe=new O_(U,P),w=new q_(U,P,he,xe),z=new Z_(U,w,P,he),ae=new J_(U,K,fe),de=new z_(ie),X=new fy(_,Xe,Ke,Z,K,xe,de),te=new Uy(_,ie),q=new my,De=new yy(Z),Ce=new F_(_,Xe,Ke,Y,z,d,c),Re=new wy(_,z,K),Qe=new Ny(U,he,K,Y),ve=new k_(U,Z,he),We=new K_(U,Z,he),he.programs=X.programs,_.capabilities=K,_.extensions=Z,_.properties=ie,_.renderLists=q,_.shadowMap=Re,_.state=Y,_.info=he}F();const ue=new Ly(_,U);this.xr=ue,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=Z.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Z.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(L,V,!1))},this.getSize=function(E){return E.set(L,V)},this.setSize=function(E,k,W=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=E,V=k,t.width=Math.floor(E*H),t.height=Math.floor(k*H),W===!0&&(t.style.width=E+"px",t.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(L*H,V*H).floor()},this.setDrawingBufferSize=function(E,k,W){L=E,V=k,H=W,t.width=Math.floor(E*W),t.height=Math.floor(k*W),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(me)},this.setViewport=function(E,k,W,j){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,k,W,j),Y.viewport(D.copy(me).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Ie)},this.setScissor=function(E,k,W,j){E.isVector4?Ie.set(E.x,E.y,E.z,E.w):Ie.set(E,k,W,j),Y.scissor(N.copy(Ie).multiplyScalar(H).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(E){Y.setScissorTest(He=E)},this.setOpaqueSort=function(E){ne=E},this.setTransparentSort=function(E){oe=E},this.getClearColor=function(E){return E.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,W=!0){let j=0;if(E){let B=!1;if(A!==null){const le=A.texture.format;B=le===Eh||le===Th||le===wh}if(B){const le=A.texture.type,_e=le===Si||le===Hs||le===Wo||le===jo||le===yh||le===Mh,Ae=Ce.getClearColor(),Se=Ce.getClearAlpha(),Ge=Ae.r,qe=Ae.g,Oe=Ae.b;_e?(g[0]=Ge,g[1]=qe,g[2]=Oe,g[3]=Se,U.clearBufferuiv(U.COLOR,0,g)):(b[0]=Ge,b[1]=qe,b[2]=Oe,b[3]=Se,U.clearBufferiv(U.COLOR,0,b))}else j|=U.COLOR_BUFFER_BIT}k&&(j|=U.DEPTH_BUFFER_BIT),W&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ce.dispose(),q.dispose(),De.dispose(),ie.dispose(),Xe.dispose(),Ke.dispose(),z.dispose(),xe.dispose(),Qe.dispose(),X.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ci),ue.removeEventListener("sessionend",lf),ps.stop()};function ge(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const E=he.autoReset,k=Re.enabled,W=Re.autoUpdate,j=Re.needsUpdate,B=Re.type;F(),he.autoReset=E,Re.enabled=k,Re.autoUpdate=W,Re.needsUpdate=j,Re.type=B}function ce(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){const k=E.target;k.removeEventListener("dispose",Q),Pe(k)}function Pe(E){Je(E),ie.remove(E)}function Je(E){const k=ie.get(E).programs;k!==void 0&&(k.forEach(function(W){X.releaseProgram(W)}),E.isShaderMaterial&&X.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,W,j,B,le){k===null&&(k=Te);const _e=B.isMesh&&B.matrixWorld.determinant()<0,Ae=$m(E,k,W,j,B);Y.setMaterial(j,_e);let Se=W.index,Ge=1;if(j.wireframe===!0){if(Se=w.getWireframeAttribute(W),Se===void 0)return;Ge=2}const qe=W.drawRange,Oe=W.attributes.position;let lt=qe.start*Ge,wt=(qe.start+qe.count)*Ge;le!==null&&(lt=Math.max(lt,le.start*Ge),wt=Math.min(wt,(le.start+le.count)*Ge)),Se!==null?(lt=Math.max(lt,0),wt=Math.min(wt,Se.count)):Oe!=null&&(lt=Math.max(lt,0),wt=Math.min(wt,Oe.count));const Wt=wt-lt;if(Wt<0||Wt===1/0)return;xe.setup(B,j,Ae,W,Se);let Nt,Ct=ve;if(Se!==null&&(Nt=P.get(Se),Ct=We,Ct.setIndex(Nt)),B.isMesh)j.wireframe===!0?(Y.setLineWidth(j.wireframeLinewidth*xt()),Ct.setMode(U.LINES)):Ct.setMode(U.TRIANGLES);else if(B.isLine){let Be=j.linewidth;Be===void 0&&(Be=1),Y.setLineWidth(Be*xt()),B.isLineSegments?Ct.setMode(U.LINES):B.isLineLoop?Ct.setMode(U.LINE_LOOP):Ct.setMode(U.LINE_STRIP)}else B.isPoints?Ct.setMode(U.POINTS):B.isSprite&&Ct.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Zo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Ct.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Be=B._multiDrawStarts,Bt=B._multiDrawCounts,mt=B._multiDrawCount,Tn=Se?P.get(Se).bytesPerElement:1,Js=ie.get(j).currentProgram.getUniforms();for(let En=0;En<mt;En++)Js.setValue(U,"_gl_DrawID",En),Ct.render(Be[En]/Tn,Bt[En])}else if(B.isInstancedMesh)Ct.renderInstances(lt,Wt,B.count);else if(W.isInstancedBufferGeometry){const Be=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Bt=Math.min(W.instanceCount,Be);Ct.renderInstances(lt,Wt,Bt)}else Ct.render(lt,Wt)};function Dt(E,k,W){E.transparent===!0&&E.side===Ut&&E.forceSinglePass===!1?(E.side=hn,E.needsUpdate=!0,xa(E,k,W),E.side=Vi,E.needsUpdate=!0,xa(E,k,W),E.side=Ut):xa(E,k,W)}this.compile=function(E,k,W=null){W===null&&(W=E),p=De.get(W),p.init(k),v.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==W&&E.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const j=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const le=B.material;if(le)if(Array.isArray(le))for(let _e=0;_e<le.length;_e++){const Ae=le[_e];Dt(Ae,W,B),j.add(Ae)}else Dt(le,W,B),j.add(le)}),p=v.pop(),j},this.compileAsync=function(E,k,W=null){const j=this.compile(E,k,W);return new Promise(B=>{function le(){if(j.forEach(function(_e){ie.get(_e).currentProgram.isReady()&&j.delete(_e)}),j.size===0){B(E);return}setTimeout(le,10)}Z.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let _t=null;function Ri(E){_t&&_t(E)}function ci(){ps.stop()}function lf(){ps.start()}const ps=new om;ps.setAnimationLoop(Ri),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(E){_t=E,ue.setAnimationLoop(E),E===null?ps.stop():ps.start()},ue.addEventListener("sessionstart",ci),ue.addEventListener("sessionend",lf),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(k),k=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,k,A),p=De.get(E,v.length),p.init(k),v.push(p),$.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),nt.setFromProjectionMatrix($,_i,k.reversedDepth),J=this.localClippingEnabled,rt=de.init(this.clippingPlanes,J),m=q.get(E,x.length),m.init(),x.push(m),ue.enabled===!0&&ue.isPresenting===!0){const le=_.xr.getDepthSensingMesh();le!==null&&al(le,k,-1/0,_.sortObjects)}al(E,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ne,oe),it=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,it&&Ce.addToRenderList(m,E),this.info.render.frame++,rt===!0&&de.beginShadows();const W=p.state.shadowsArray;Re.render(W,E,k),rt===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,B=m.transmissive;if(p.setupLights(),k.isArrayCamera){const le=k.cameras;if(B.length>0)for(let _e=0,Ae=le.length;_e<Ae;_e++){const Se=le[_e];hf(j,B,E,Se)}it&&Ce.render(E);for(let _e=0,Ae=le.length;_e<Ae;_e++){const Se=le[_e];uf(m,E,Se,Se.viewport)}}else B.length>0&&hf(j,B,E,k),it&&Ce.render(E),uf(m,E,k);A!==null&&R===0&&(fe.updateMultisampleRenderTarget(A),fe.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(_,E,k),xe.resetDefaultState(),M=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],rt===!0&&de.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function al(E,k,W,j){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||nt.intersectsSprite(E)){j&&Le.setFromMatrixPosition(E.matrixWorld).applyMatrix4($);const _e=z.update(E),Ae=E.material;Ae.visible&&m.push(E,_e,Ae,W,Le.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||nt.intersectsObject(E))){const _e=z.update(E),Ae=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Le.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Le.copy(_e.boundingSphere.center)),Le.applyMatrix4(E.matrixWorld).applyMatrix4($)),Array.isArray(Ae)){const Se=_e.groups;for(let Ge=0,qe=Se.length;Ge<qe;Ge++){const Oe=Se[Ge],lt=Ae[Oe.materialIndex];lt&&lt.visible&&m.push(E,_e,lt,W,Le.z,Oe)}}else Ae.visible&&m.push(E,_e,Ae,W,Le.z,null)}}const le=E.children;for(let _e=0,Ae=le.length;_e<Ae;_e++)al(le[_e],k,W,j)}function uf(E,k,W,j){const B=E.opaque,le=E.transmissive,_e=E.transparent;p.setupLightsView(W),rt===!0&&de.setGlobalState(_.clippingPlanes,W),j&&Y.viewport(D.copy(j)),B.length>0&&ba(B,k,W),le.length>0&&ba(le,k,W),_e.length>0&&ba(_e,k,W),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function hf(E,k,W,j){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new wi(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Jr:Si,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const le=p.state.transmissionRenderTarget[j.id],_e=j.viewport||D;le.setSize(_e.z*_.transmissionResolutionScale,_e.w*_.transmissionResolutionScale);const Ae=_.getRenderTarget(),Se=_.getActiveCubeFace(),Ge=_.getActiveMipmapLevel();_.setRenderTarget(le),_.getClearColor(I),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),it&&Ce.render(W);const qe=_.toneMapping;_.toneMapping=ls;const Oe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),rt===!0&&de.setGlobalState(_.clippingPlanes,j),ba(E,W,j),fe.updateMultisampleRenderTarget(le),fe.updateRenderTargetMipmap(le),Z.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let wt=0,Wt=k.length;wt<Wt;wt++){const Nt=k[wt],Ct=Nt.object,Be=Nt.geometry,Bt=Nt.material,mt=Nt.group;if(Bt.side===Ut&&Ct.layers.test(j.layers)){const Tn=Bt.side;Bt.side=hn,Bt.needsUpdate=!0,ff(Ct,W,j,Be,Bt,mt),Bt.side=Tn,Bt.needsUpdate=!0,lt=!0}}lt===!0&&(fe.updateMultisampleRenderTarget(le),fe.updateRenderTargetMipmap(le))}_.setRenderTarget(Ae,Se,Ge),_.setClearColor(I,G),Oe!==void 0&&(j.viewport=Oe),_.toneMapping=qe}function ba(E,k,W){const j=k.isScene===!0?k.overrideMaterial:null;for(let B=0,le=E.length;B<le;B++){const _e=E[B],Ae=_e.object,Se=_e.geometry,Ge=_e.group;let qe=_e.material;qe.allowOverride===!0&&j!==null&&(qe=j),Ae.layers.test(W.layers)&&ff(Ae,k,W,Se,qe,Ge)}}function ff(E,k,W,j,B,le){E.onBeforeRender(_,k,W,j,B,le),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(_,k,W,j,E,le),B.transparent===!0&&B.side===Ut&&B.forceSinglePass===!1?(B.side=hn,B.needsUpdate=!0,_.renderBufferDirect(W,k,j,B,E,le),B.side=Vi,B.needsUpdate=!0,_.renderBufferDirect(W,k,j,B,E,le),B.side=Ut):_.renderBufferDirect(W,k,j,B,E,le),E.onAfterRender(_,k,W,j,B,le)}function xa(E,k,W){k.isScene!==!0&&(k=Te);const j=ie.get(E),B=p.state.lights,le=p.state.shadowsArray,_e=B.state.version,Ae=X.getParameters(E,B.state,le,k,W),Se=X.getProgramCacheKey(Ae);let Ge=j.programs;j.environment=E.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(E.isMeshStandardMaterial?Ke:Xe).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",Q),Ge=new Map,j.programs=Ge);let qe=Ge.get(Se);if(qe!==void 0){if(j.currentProgram===qe&&j.lightsStateVersion===_e)return pf(E,Ae),qe}else Ae.uniforms=X.getUniforms(E),E.onBeforeCompile(Ae,_),qe=X.acquireProgram(Ae,Se),Ge.set(Se,qe),j.uniforms=Ae.uniforms;const Oe=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=de.uniform),pf(E,Ae),j.needsLights=t0(E),j.lightsStateVersion=_e,j.needsLights&&(Oe.ambientLightColor.value=B.state.ambient,Oe.lightProbe.value=B.state.probe,Oe.directionalLights.value=B.state.directional,Oe.directionalLightShadows.value=B.state.directionalShadow,Oe.spotLights.value=B.state.spot,Oe.spotLightShadows.value=B.state.spotShadow,Oe.rectAreaLights.value=B.state.rectArea,Oe.ltc_1.value=B.state.rectAreaLTC1,Oe.ltc_2.value=B.state.rectAreaLTC2,Oe.pointLights.value=B.state.point,Oe.pointLightShadows.value=B.state.pointShadow,Oe.hemisphereLights.value=B.state.hemi,Oe.directionalShadowMap.value=B.state.directionalShadowMap,Oe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Oe.spotShadowMap.value=B.state.spotShadowMap,Oe.spotLightMatrix.value=B.state.spotLightMatrix,Oe.spotLightMap.value=B.state.spotLightMap,Oe.pointShadowMap.value=B.state.pointShadowMap,Oe.pointShadowMatrix.value=B.state.pointShadowMatrix),j.currentProgram=qe,j.uniformsList=null,qe}function df(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=pc.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function pf(E,k){const W=ie.get(E);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function $m(E,k,W,j,B){k.isScene!==!0&&(k=Te),fe.resetTextureUnits();const le=k.fog,_e=j.isMeshStandardMaterial?k.environment:null,Ae=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:_n,Se=(j.isMeshStandardMaterial?Ke:Xe).get(j.envMap||_e),Ge=j.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qe=!!W.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Oe=!!W.morphAttributes.position,lt=!!W.morphAttributes.normal,wt=!!W.morphAttributes.color;let Wt=ls;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Wt=_.toneMapping);const Nt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ct=Nt!==void 0?Nt.length:0,Be=ie.get(j),Bt=p.state.lights;if(rt===!0&&(J===!0||E!==y)){const pn=E===y&&j.id===M;de.setState(j,E,pn)}let mt=!1;j.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Bt.state.version||Be.outputColorSpace!==Ae||B.isBatchedMesh&&Be.batching===!1||!B.isBatchedMesh&&Be.batching===!0||B.isBatchedMesh&&Be.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Be.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Be.instancing===!1||!B.isInstancedMesh&&Be.instancing===!0||B.isSkinnedMesh&&Be.skinning===!1||!B.isSkinnedMesh&&Be.skinning===!0||B.isInstancedMesh&&Be.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Be.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Be.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Be.instancingMorph===!1&&B.morphTexture!==null||Be.envMap!==Se||j.fog===!0&&Be.fog!==le||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==de.numPlanes||Be.numIntersection!==de.numIntersection)||Be.vertexAlphas!==Ge||Be.vertexTangents!==qe||Be.morphTargets!==Oe||Be.morphNormals!==lt||Be.morphColors!==wt||Be.toneMapping!==Wt||Be.morphTargetsCount!==Ct)&&(mt=!0):(mt=!0,Be.__version=j.version);let Tn=Be.currentProgram;mt===!0&&(Tn=xa(j,k,B));let Js=!1,En=!1,oo=!1;const zt=Tn.getUniforms(),Fn=Be.uniforms;if(Y.useProgram(Tn.program)&&(Js=!0,En=!0,oo=!0),j.id!==M&&(M=j.id,En=!0),Js||y!==E){Y.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),zt.setValue(U,"projectionMatrix",E.projectionMatrix),zt.setValue(U,"viewMatrix",E.matrixWorldInverse);const vn=zt.map.cameraPosition;vn!==void 0&&vn.setValue(U,Me.setFromMatrixPosition(E.matrixWorld)),K.logarithmicDepthBuffer&&zt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&zt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,En=!0,oo=!0)}if(B.isSkinnedMesh){zt.setOptional(U,B,"bindMatrix"),zt.setOptional(U,B,"bindMatrixInverse");const pn=B.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),zt.setValue(U,"boneTexture",pn.boneTexture,fe))}B.isBatchedMesh&&(zt.setOptional(U,B,"batchingTexture"),zt.setValue(U,"batchingTexture",B._matricesTexture,fe),zt.setOptional(U,B,"batchingIdTexture"),zt.setValue(U,"batchingIdTexture",B._indirectTexture,fe),zt.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&zt.setValue(U,"batchingColorTexture",B._colorsTexture,fe));const On=W.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&ae.update(B,W,Tn),(En||Be.receiveShadow!==B.receiveShadow)&&(Be.receiveShadow=B.receiveShadow,zt.setValue(U,"receiveShadow",B.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Fn.envMap.value=Se,Fn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(Fn.envMapIntensity.value=k.environmentIntensity),En&&(zt.setValue(U,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&e0(Fn,oo),le&&j.fog===!0&&te.refreshFogUniforms(Fn,le),te.refreshMaterialUniforms(Fn,j,H,V,p.state.transmissionRenderTarget[E.id]),pc.upload(U,df(Be),Fn,fe)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(pc.upload(U,df(Be),Fn,fe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&zt.setValue(U,"center",B.center),zt.setValue(U,"modelViewMatrix",B.modelViewMatrix),zt.setValue(U,"normalMatrix",B.normalMatrix),zt.setValue(U,"modelMatrix",B.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const pn=j.uniformsGroups;for(let vn=0,cl=pn.length;vn<cl;vn++){const ms=pn[vn];Qe.update(ms,Tn),Qe.bind(ms,Tn)}}return Tn}function e0(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function t0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,k,W){const j=ie.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ie.get(E.texture).__webglTexture=k,ie.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:W,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const W=ie.get(E);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};const n0=U.createFramebuffer();this.setRenderTarget=function(E,k=0,W=0){A=E,T=k,R=W;let j=!0,B=null,le=!1,_e=!1;if(E){const Se=ie.get(E);if(Se.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Se.__webglFramebuffer===void 0)fe.setupRenderTarget(E);else if(Se.__hasExternalTextures)fe.rebindTextures(E,ie.get(E.texture).__webglTexture,ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Oe=E.depthTexture;if(Se.__boundDepthTexture!==Oe){if(Oe!==null&&ie.has(Oe)&&(E.width!==Oe.image.width||E.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(E)}}const Ge=E.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(_e=!0);const qe=ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qe[k])?B=qe[k][W]:B=qe[k],le=!0):E.samples>0&&fe.useMultisampledRTT(E)===!1?B=ie.get(E).__webglMultisampledFramebuffer:Array.isArray(qe)?B=qe[W]:B=qe,D.copy(E.viewport),N.copy(E.scissor),O=E.scissorTest}else D.copy(me).multiplyScalar(H).floor(),N.copy(Ie).multiplyScalar(H).floor(),O=He;if(W!==0&&(B=n0),Y.bindFramebuffer(U.FRAMEBUFFER,B)&&j&&Y.drawBuffers(E,B),Y.viewport(D),Y.scissor(N),Y.setScissorTest(O),le){const Se=ie.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Se.__webglTexture,W)}else if(_e){const Se=k;for(let Ge=0;Ge<E.textures.length;Ge++){const qe=ie.get(E.textures[Ge]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ge,qe.__webglTexture,W,Se)}}else if(E!==null&&W!==0){const Se=ie.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Se.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(E,k,W,j,B,le,_e,Ae=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se){Y.bindFramebuffer(U.FRAMEBUFFER,Se);try{const Ge=E.textures[Ae],qe=Ge.format,Oe=Ge.type;if(!K.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-j&&W>=0&&W<=E.height-B&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae),U.readPixels(k,W,j,B,Ue.convert(qe),Ue.convert(Oe),le))}finally{const Ge=A!==null?ie.get(A).__webglFramebuffer:null;Y.bindFramebuffer(U.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(E,k,W,j,B,le,_e,Ae=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se)if(k>=0&&k<=E.width-j&&W>=0&&W<=E.height-B){Y.bindFramebuffer(U.FRAMEBUFFER,Se);const Ge=E.textures[Ae],qe=Ge.format,Oe=Ge.type;if(!K.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,lt),U.bufferData(U.PIXEL_PACK_BUFFER,le.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae),U.readPixels(k,W,j,B,Ue.convert(qe),Ue.convert(Oe),0);const wt=A!==null?ie.get(A).__webglFramebuffer:null;Y.bindFramebuffer(U.FRAMEBUFFER,wt);const Wt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await pg(U,Wt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,lt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,le),U.deleteBuffer(lt),U.deleteSync(Wt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,W=0){const j=Math.pow(2,-W),B=Math.floor(E.image.width*j),le=Math.floor(E.image.height*j),_e=k!==null?k.x:0,Ae=k!==null?k.y:0;fe.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,_e,Ae,B,le),Y.unbindTexture()};const i0=U.createFramebuffer(),s0=U.createFramebuffer();this.copyTextureToTexture=function(E,k,W=null,j=null,B=0,le=null){le===null&&(B!==0?(Zo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=B,B=0):le=0);let _e,Ae,Se,Ge,qe,Oe,lt,wt,Wt;const Nt=E.isCompressedTexture?E.mipmaps[le]:E.image;if(W!==null)_e=W.max.x-W.min.x,Ae=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Ge=W.min.x,qe=W.min.y,Oe=W.isBox3?W.min.z:0;else{const On=Math.pow(2,-B);_e=Math.floor(Nt.width*On),Ae=Math.floor(Nt.height*On),E.isDataArrayTexture?Se=Nt.depth:E.isData3DTexture?Se=Math.floor(Nt.depth*On):Se=1,Ge=0,qe=0,Oe=0}j!==null?(lt=j.x,wt=j.y,Wt=j.z):(lt=0,wt=0,Wt=0);const Ct=Ue.convert(k.format),Be=Ue.convert(k.type);let Bt;k.isData3DTexture?(fe.setTexture3D(k,0),Bt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(fe.setTexture2DArray(k,0),Bt=U.TEXTURE_2D_ARRAY):(fe.setTexture2D(k,0),Bt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const mt=U.getParameter(U.UNPACK_ROW_LENGTH),Tn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Js=U.getParameter(U.UNPACK_SKIP_PIXELS),En=U.getParameter(U.UNPACK_SKIP_ROWS),oo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Nt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Nt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ge),U.pixelStorei(U.UNPACK_SKIP_ROWS,qe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Oe);const zt=E.isDataArrayTexture||E.isData3DTexture,Fn=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const On=ie.get(E),pn=ie.get(k),vn=ie.get(On.__renderTarget),cl=ie.get(pn.__renderTarget);Y.bindFramebuffer(U.READ_FRAMEBUFFER,vn.__webglFramebuffer),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,cl.__webglFramebuffer);for(let ms=0;ms<Se;ms++)zt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.get(E).__webglTexture,B,Oe+ms),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.get(k).__webglTexture,le,Wt+ms)),U.blitFramebuffer(Ge,qe,_e,Ae,lt,wt,_e,Ae,U.DEPTH_BUFFER_BIT,U.NEAREST);Y.bindFramebuffer(U.READ_FRAMEBUFFER,null),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||ie.has(E)){const On=ie.get(E),pn=ie.get(k);Y.bindFramebuffer(U.READ_FRAMEBUFFER,i0),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,s0);for(let vn=0;vn<Se;vn++)zt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,On.__webglTexture,B,Oe+vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,On.__webglTexture,B),Fn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pn.__webglTexture,le,Wt+vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pn.__webglTexture,le),B!==0?U.blitFramebuffer(Ge,qe,_e,Ae,lt,wt,_e,Ae,U.COLOR_BUFFER_BIT,U.NEAREST):Fn?U.copyTexSubImage3D(Bt,le,lt,wt,Wt+vn,Ge,qe,_e,Ae):U.copyTexSubImage2D(Bt,le,lt,wt,Ge,qe,_e,Ae);Y.bindFramebuffer(U.READ_FRAMEBUFFER,null),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Fn?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Bt,le,lt,wt,Wt,_e,Ae,Se,Ct,Be,Nt.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Bt,le,lt,wt,Wt,_e,Ae,Se,Ct,Nt.data):U.texSubImage3D(Bt,le,lt,wt,Wt,_e,Ae,Se,Ct,Be,Nt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,le,lt,wt,_e,Ae,Ct,Be,Nt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,le,lt,wt,Nt.width,Nt.height,Ct,Nt.data):U.texSubImage2D(U.TEXTURE_2D,le,lt,wt,_e,Ae,Ct,Be,Nt);U.pixelStorei(U.UNPACK_ROW_LENGTH,mt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Js),U.pixelStorei(U.UNPACK_SKIP_ROWS,En),U.pixelStorei(U.UNPACK_SKIP_IMAGES,oo),le===0&&k.generateMipmaps&&U.generateMipmap(Bt),Y.unbindTexture()},this.initRenderTarget=function(E){ie.get(E).__webglFramebuffer===void 0&&fe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?fe.setTextureCube(E,0):E.isData3DTexture?fe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?fe.setTexture2DArray(E,0):fe.setTexture2D(E,0),Y.unbindTexture()},this.resetState=function(){T=0,R=0,A=null,Y.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}const Is=new C,Qa=new C,Ud=i=>document.getElementById(i);let Kr=!1,na=0,Io=0,mc=0;function Zh(i){i===0?Kr=!Kr:na=na===i?0:i}function Oy(){Kr=!1,na=Io=mc=0,Is.setScalar(0)}function Qh(){na=0}function ky(i){return i.position.sub(Is)}function By(i){const e=+!!i.KeyX-+!!i.KeyZ;return{low:Kr,side:e||na}}function zy(i,e,t,n,s){Io=Ht.damp(Io,n.low?1:0,16,t),mc=Ht.damp(mc,n.side,15,t);const r=i.position;r.y-=Io*.82,Is.setScalar(0);for(let a=1;a<=12;a++){const c=mc*a/12;if(Qa.set(.77*c*Math.cos(e),Io*.59*Math.abs(c),-.77*c*Math.sin(e)),Qa.add(r),!s(Qa,.13))break;Is.copy(Qa).sub(r)}r.add(Is);const o=(Is.x*Math.cos(e)-Is.z*Math.sin(e))/.77;i.rotation.z-=o*.145,Ud("stance").textContent=[Kr?"CROUCHED":"",n.side?Math.abs(o)<.04?"BLOCKED":n.side<0?"LEAN LEFT":"LEAN RIGHT":""].filter(Boolean).join("  /  ");for(const[a,c]of[["duck",Kr],["leftLean",n.side<0],["rightLean",n.side>0]])Ud(a).setAttribute("aria-pressed",String(c))}function Nd(i,e,t,n,s,r){const l={x:i.p.x,z:i.p.z,y:.5,steps:0,prev:null},u=[l],h=new Map,f=new C;function d(_,S){if(Math.abs(_)>21||Math.abs(S)>21)return null;const T=_+43*S;return h.has(T)||(f.set(l.x+_*.46,.5,l.z+S*.46),h.set(T,n(f,.405)?{x:f.x,z:f.z,i:_,j:S}:null)),h.get(T)}l.i=l.j=0,h.set(0,l);let g=null,b=-1/0;const m=i.p.x-e.x,p=i.p.z-e.z,x=Math.hypot(m,p)||1;for(let _=0;_<u.length;_++){const S=u[_];if(S.steps<21)for(let I=-1;I<=1;I++)for(let G=-1;G<=1;G++){const L=d(S.i+I,S.j+G);!L||L.steps!==void 0||I&&G&&(!d(S.i+I,S.j)||!d(S.i,S.j+G))||(L.steps=S.steps+1,L.prev=S,u.push(L))}if(S.steps<2||S.steps%2||!t&&S.steps>14)continue;const T=S.x-e.x,R=S.z-e.z,A=Math.hypot(T,R);if(A<2.7||A>13)continue;const M=(m*R-p*T)/(x*A);if(t&&Math.abs(M)<.42||!s(f.set(S.x,1.23,S.z),e))continue;const D=!s(f.set(S.x,.75,S.z),e);if(!t&&!D)continue;const N=r.some(I=>I!==i&&I.hp&&!I.drone&&Math.hypot((I.goal||I.p).x-S.x,(I.goal||I.p).z-S.z)<1.65),O=(t?Math.abs(M)*9+(M*i.bias>0?1:0):0)+(D?2:0)-S.steps*.165-Math.abs(A-5)*.29-(N?6:0);O>b&&(g=S,g.cover=D,b=O)}if(!g)return null;const v=[];for(let _=g;_.prev;_=_.prev)v.push(_);return{path:v,x:g.x,z:g.z,cover:g.cover,flank:t}}function Hy(i,e){i.memory=0,i.lastSeen=new C,i.goal=null,i.bias=e%2?1:-1,i.flanker=e%2===1,i.wait=.35+.17*(e%3),i.hold=0,i.hidden=0}function Gy(i,e,t,n,s,r,o,a){if(t||i.flinch>0){i.memory=6,i.lastSeen.copy(e);for(const u of s)u.drone||u===i||!u.hp||u.memory>3||i.p.distanceTo(u.p)>10||(u.memory=3.8,u.lastSeen.copy(e))}else i.memory=Math.max(0,i.memory-n);if(i.wait-=n,!i.memory||i.p.distanceTo(e)<1.85)return i.goal=null,!1;!i.goal&&i.wait<=0&&(i.goal=Nd(i,i.lastSeen,i.flanker,r,o,s)||Nd(i,i.lastSeen,!i.flanker,r,o,s),i.flanker=!i.flanker,i.bias*=-1,i.wait=1.45,i.hold=0,i.hidden=0,i.stuck=0);const c=i.goal;if(!c)return!1;const l=c.path.at(-1);if(l){const u=l.x-i.p.x,h=l.z-i.p.z,f=Math.hypot(u,h),d=Math.min(f,n*(c.flank?3.35:2.85)),g=i.p.x,b=i.p.z;f>.001&&a(i.p,u/f*d,h/f*d),f<=d+.002&&c.path.pop(),i.stuck=Math.hypot(i.p.x-g,i.p.z-b)<.001?i.stuck+n:0,i.stuck>.22&&(i.goal=null,i.wait=.55)}else i.hold||(i.hidden=c.cover?.94:0,i.timer=Math.min(i.timer,.55)),i.hold+=n,(i.hold>4.1||!t&&i.hold>1.7&&i.hidden<=0)&&(i.goal=null,i.wait=.23);return i.hidden=Math.max(0,i.hidden-n),!0}const gc=[[34,0],[42,4],[50,14],[58,21],[74,21],[82,19],[90,11],[98,3],[106,0]];function ot(i){for(let e=1;e<gc.length;e++){const[t,n]=gc[e-1],[s,r]=gc[e];if(i>=t&&i<=s)return n+(r-n)*(i-t)/(s-t)}return 0}function Vy(i,e,t,n,s,r){const o=ot(t-r/2),a=ot(t+r/2);return new ke().set(n,0,a-o,i+(o+a)*.5,0,s,0,e,0,0,r,t,0,0,0,1)}function hm(i,e,t){let n=i-e/2;for(const[s]of gc)s>n&&s<i+e/2&&(t((n+s)/2,s-n),n=s);t((n+i+e/2)/2,i+e/2-n)}function Wy(i){for(const e of i.children){if(e.name==="wetRoad"||e.isGroup||e.isCamera)continue;if(e.isInstancedMesh){const n=new ke;for(let s=0;s<e.count;s++)e.getMatrixAt(s,n),n.elements[12]+=ot(n.elements[14]),e.setMatrixAt(s,n);continue}const t=e.position.z;if(!t&&e.geometry?.type==="TubeGeometry"){const n=e.geometry.attributes.position;for(let s=0;s<n.count;s++)n.setX(s,n.getX(s)+ot(n.getZ(s)));continue}if(!(t<34||t>106)){if(e.geometry?.type==="PlaneGeometry"){e.updateMatrix();const n=Math.abs(e.matrix.elements[2])*e.geometry.parameters.width/2;if(n>.1){const s=ot(t-n),r=ot(t+n);e.matrix.elements[0]+=e.matrix.elements[2]*(r-s)/(2*n),e.matrix.elements[12]+=(s+r)*.5,e.matrixAutoUpdate=!1;continue}}e.position.x+=ot(t)}}}function jy(i){const e=i.z,t=Math.max(30,e-10);return e>79?[ot(t),t,"Follow the market bend"]:e>56?[ot(t)-3.2,t,"Pass the cargo truck"]:[ot(t),t,"Follow the bend to Sanei"]}const Ms=2238513,_o=11711661,$a=659478;function Xy(i,e){const t=document.createElement("canvas");t.width=512,t.height=256;const n=t.getContext("2d"),s="#"+i.toString(16).padStart(6,"0");n.fillStyle="#041117",n.fillRect(0,0,512,256),n.fillStyle=s,n.fillRect(0,0,512,5),n.font="bold 21px monospace",n.fillText("▲ SANEI    /   NODE   0"+e,18,34),n.font="13px monospace";for(let o=0;o<10;o++)n.fillStyle=o%3?"#95c9d2":s,n.fillText((1e3+o*123).toString(16).toUpperCase()+"  "+["SPECTRUM","LINK","SYNCH","BIOMETRIC"][o%4],18,64+18*o),n.fillRect(175,56+18*o,12+o*73%89,6);n.strokeStyle=s,n.lineWidth=3;for(let o=16;o<=80;o+=16)n.beginPath(),n.arc(385,132,o,o*.062,o*.062+4.8),n.stroke();for(let o=0;o<30;o++)n.fillRect(296+o*6,238,4,-4-o*13%18);const r=new Wi(t);return r.colorSpace=Rt,r.anisotropy=4,new Ve({map:r})}function qy(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");return e.filter="blur(10px)",e.fillRect(16,22,96,84),new Wi(i)}const Ky=new Ve({map:qy(),transparent:!0,depthWrite:!1,opacity:.82});function fm(i,e,t,n,s){const r=Xy(n,t);function o(c,l,u,h,f,d){e.push(new dn(new bt(c-h/2,l,u-d/2),new bt(c+h/2,l+f,u+d/2)))}function a(c,l,u,h){const f=(b,m,p,x,v,_,S,T=-1,R=!1)=>s(c+u*b,m,l+p,x,v,_,S,T,R);o(c,0,l,2.32,1.02,1.14),f(0,.48,0,2.21,.96,1.04,_o,5),f(0,.98,0,2.38,.1,1.16,Ms),f(0,1.036,0,2.37,.022,1.14,_o),f(0,.098,0,2.29,.14,1.1,$a);for(let b=0;b<3;b++)f(.68,.29+.247*b,.53,.71,.226,.04,Ms),f(.68,.33+.247*b,.56,.29,.028,.027,_o);for(let b=0;b<8;b++)f(-.75,.23+b*.058,.531,.49,.024,.024,$a);f(-.78,.83,.54,.31,.037,.029,n,-1,!0),f(-.16,1.18,-.2,.067,.27,.085,Ms),f(-.16,1.07,-.2,.49,.049,.23,Ms),f(-.16,1.495,-.2,1.14,.601,.095,$a),o(c-u*.16,1.19,l-.2,1.14,.6,.1);const d=new pe(new St(1.078,.536),r);d.position.set(c-u*.16,1.498,l-.149),i.add(d),f(-.16,1.07,.23,.79,.046,.26,$a);for(let b=0;b<5;b++)f(-.16,1.097,.14+.042*b,.74,.01,.028,5594725);f(.43,1.081,.24,.114,.069,.157,Ms);for(let b=0;b<4;b++)f(.85,1.21,-.26+b*.097,.26,.33,.076,b%2?_o:Ms);h&&(f(0,1.41,-.538,2.32,1.02,.107,_o,4),f(0,1.92,-.538,2.33,.033,.112,n,-1,!0),o(c,.94,l-.538,2.32,1,.13));const g=new pe(new St(3.48,2.31),Ky);g.rotation.x=-Math.PI/2,g.position.set(c,.024,l),i.add(g),s(c,3.91,l,2.61,.129,.43,Ms),s(c,3.83,l,2.46,.028,.29,14413823,-1,!0),yt(i,c,3.79,l,3.18,.79,13036799).material.opacity=.33}if(t)for(let c of[-1,1])a(c*5.94,2.16+c*.41*(t%3-1),c,(t+c)%3!==0),a(c*5.94,-2.19+c*.55,c,t%2===0||c===1);else{a(8.75,-10,1,!0),a(6.89,-13.54,1,!1);for(let c of[-1,1])a(c*9.08,-20.12,c,!0),a(c*8.87,-23.35,c,!1),a(c*9.16,-30.46,c,!0),a(c*8.86,-36.64,c,!0)}}function Fd(i,e){const t=new ct;we.add(t);const n={value:0},s=new fn({transparent:!0,blending:bn,side:Ut,depthWrite:!1,uniforms:{time:n},vertexShader:`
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
 }`}),r=new Ti(1,48,24),o=r.attributes.position;for(let c=0;c<o.count;c++){const l=o.getX(c),u=.76+.38*l;o.setXYZ(c,l,.43*u*o.getY(c),.36*u*o.getZ(c))}r.computeVertexNormals(),t.add(new pe(r,s));function a(c){const l=new pt;l.setAttribute("position",new ze(c.flat(),3)),l.setAttribute("uv",new ze(c.flatMap(([u,h])=>[u,h]),2)),l.setIndex([0,1,2,0,2,3]),l.computeVertexNormals(),t.add(new pe(l,s))}for(let c of[-1,1]){a([[-.76,0,0],[-1.48,c*.49,0],[-1.34,c*.19,0],[-1.18,0,0]]),a([[.4,0,c*.264],[.06,-.08,c*.32],[-.41,-.44,c*.61],[.14,-.3,c*.48]]);const l=new pe(new Ti(.059,10,8),new Ve({color:1639944}));l.position.set(.755,.096,.253*c),t.add(l),yt(t,.76,.094,.314*c,.11,.11,16767888)}return a([[.43,.28,0],[-.12,.53,0],[-.66,.33,0],[-.58,.16,0]]),t.scale.setScalar(2.55),yt(t,0,0,0,3,1.65,16724753).material.opacity=.24,c=>{n.value=c,t.position.set(ot(i)+e*(2.8+1.45*Math.sin(c*.51)),7.9+.58*Math.sin(c*.86),i+1.5*Math.cos(c*.41)),t.rotation.set(.13*Math.cos(c),e>0?Math.PI+.38*Math.sin(c*.64):.38*Math.sin(c*.64),.17*Math.sin(c*.93))}}function Yy(i){const e=[Fd(101,1),Fd(53,-1)];for(let t of[-1,1])for(let n=0;n<8;n++){const s=5+n*15,r=t*(13+n%3*2),o=26+n*13%22;i(r,o*.5,s,6,o,7,2636098,!1,4),i(r,o+2,s,1.8,4,2.3,3228499,!1,5),i(r,o+5,s,.12,7,.12,5333098),i(r,o+8.5,s,.19,.32,.19,16721945,!0);for(let a=0;a<8;a++)i(r-t*3.04,o-a*1.6,s,.085,.22,5.47,a%3?16763521:9563135,!0);for(let a of[8.46,14.53]){i(t*7.04,a,s,1.54,.17,6.2,3553604,!1,5);for(let c=-3;c<=3;c++)i(t*6.33,a+.55,s+c,.049,1.1,.05,7634304);for(let c=0;c<3;c++)i(t*6.33,a+.24+.39*c,s,.064,.043,6.12,7634304);i(t*6.35,a-.08,s,.09,.062,2.4,n%2?16734517:9563135,!0)}}return t=>e.forEach(n=>n(t))}const dm=""+new URL("skyline-DIMqY45I.webp",import.meta.url).href,Jy=""+new URL("advert-BbnsHMdX.webp",import.meta.url).href;function $h(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new pt;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=Od(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let b=0;b<o[u].length;++b)d.push(o[u][b][f]);const g=Od(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Od(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new Kt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){const b=u.getComponent(f,g);a.setComponent(f+h,g,b)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function kd(i,e){if(e===z0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Yu||e===Ep){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Yu)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const vo=new C;function Bn(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;vo.copy(e),vo[n]=0,vo.normalize();const l=.5*o/(o+a),u=1-vo.angleTo(i)/c;return Math.sign(vo[t])===1?u*l:a/(o+a)+l+l*(1-u)}class ga extends en{constructor(e=1,t=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new C,l=new C,u=new C(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,b=new C,m=.5/o;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:b.set(1,0,0),d[x+0]=Bn(b,l,"z","y",r,n),d[x+1]=1-Bn(b,l,"y","z",r,t);break;case 1:b.set(-1,0,0),d[x+0]=1-Bn(b,l,"z","y",r,n),d[x+1]=1-Bn(b,l,"y","z",r,t);break;case 2:b.set(0,1,0),d[x+0]=1-Bn(b,l,"x","z",r,e),d[x+1]=Bn(b,l,"z","x",r,n);break;case 3:b.set(0,-1,0),d[x+0]=1-Bn(b,l,"x","z",r,e),d[x+1]=1-Bn(b,l,"z","x",r,n);break;case 4:b.set(0,0,1),d[x+0]=1-Bn(b,l,"x","y",r,e),d[x+1]=1-Bn(b,l,"y","x",r,t);break;case 5:b.set(0,0,-1),d[x+0]=Bn(b,l,"x","y",r,e),d[x+1]=1-Bn(b,l,"y","x",r,t);break}}static fromJSON(e){return new ga(e.width,e.height,e.depth,e.segments,e.radius)}}const Zy=new ga(1,1,1,1,.09),Qy=new kt(.5,.5,1,14).rotateX(Math.PI/2).toNonIndexed(),$y=new st({vertexColors:!0,metalness:.41,roughness:.44}),eM=new Ve({vertexColors:!0});function tn(i,e){const t=[[],[]];function n(a,c,l=!1){const u=new Ne(c),h=new Float32Array(a.attributes.position.count*3);for(let f=0;f<h.length;f+=3)u.toArray(h,f);a.setAttribute("color",new Kt(h,3)),t[+l].push(a)}function s(a,c,l,u,h,f,d,g=0,b=!1){n(Zy.clone().scale(u,h,f).rotateZ(g).translate(a,c,l),d,b)}function r(a,c,l,u,h,f,d=!1){n(Qy.clone().scale(u,u,h).translate(a,c,l),f,d)}function o(a,c,l,u=!1){const h=new Gh(a.map(f=>new C(...f)));n(new Qr(h,12,c,6).toNonIndexed(),l,u)}e(s,r,o),t.forEach((a,c)=>{a.length&&i.add(new pe($h(a),c?eM:$y))})}const Un=2369588,Qt=11188928,Lr=16755526,Hi=16725030,pi=9109480,tM=new no;function pm(i){const e=tM.load(i);return e.colorSpace=Rt,e.anisotropy=4,e}function nM(){const i={value:0},e=new fn({uniforms:{art:{value:pm(Jy)},clock:i},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D art;uniform float clock;
 void main(){
 float sweep=fract(v.y*.82-clock*.16);
 float flicker=.94+.06*sin(clock*8.)+.21*smoothstep(.945,1.,sweep);
 float rows=1.-.18*max(0.,sin(v.y*620.))*clamp(1.-fwidth(v.y)*130.,0.,1.);
 gl_FragColor=vec4(texture2D(art,v).rgb*rows*flicker*1.42,1.);
 }`});for(const[t,n,s,r,o]of[[-5.7,8.4,105,5.4,.62],[5.83,9,53,5.7,-.68],[5.3,13,-5.8,5,0]]){const a=new pe(new St(r,r*1.5),e);a.position.set(t,n,s),a.rotation.y=o,we.add(a);const c=new pe(new en(r+.23,r*1.5+.23,.16),new st({color:Un}));c.position.z=-.11,a.add(c),yt(a,0,0,.1,r*1.7,r*2,Hi).material.opacity=.22}return i}function iM(i,e,t){e(-16,9.6,1,50,12,Qt),e(-12.5,34.35,6.5,.7,10,Qt),e(-12.5,-15.75,6.5,.5,5,Qt),e(-9,-6.3,2,.6,4,Qt),e(-8.5,-14.95,1.1,1.9,4.5,Qt),i(-12.1,4.44,-11.1,7.8,.7,10.3,Qt,!1,1);for(let n=0;n<3;n++)i(-12,-.09,-7.8-n*3.2,8,.18,3.6,Qt,!1,2);i(-12.2,4.75,30,9,.42,8,Qt,!1,1);for(let n of[26.6,33.4])i(-7.12,2.3,n,.45,4.6,.31,Qt,!1,1),i(-6.87,2.2,n,.079,4.33,.14,pi,!0);t(-7,3.65,30,6.2,1,"SANEI    //    SERVICE","#8affe8",Math.PI/2),t(-5.25,2.94,31.9,3,1,"←  SERVICE","#8affe8",.3),i(-6.46,1.46,31.49,.12,2.91,.12,Un),t(-12.51,2.45,33.8,5,1,"→  中央通り","#ffd9a6",Math.PI),t(-12.7,2.24,-15.46,4.61,1.05,"RECEPTION   →","#83ffd7"),t(-12.74,3.41,-5.51,5.21,.94,"搬入口   /   01","#8affe8"),i(-12.7,3.54,-5.75,5.7,1.33,.38,Un);for(let n=0;n<6;n++){const s=26-n*6;i(-15.39,2.1,s,.16,4.2,5.8,13424336,!1,n%2?4:7),i(-15.24,2.98,s,.19,.114,4.6,n%2?pi:Lr,!0),yt(we,-15.08,2.94,s,2,3,n%2?pi:Lr).material.opacity=.39;for(let r=0;r<3;r++)i(-15.21+r*.25,3.5,s,.215,.212,6,Qt,!1,5);i(-11.4,5.2,s,8,.29,.29,Un),n%2===0&&(e(-14.61,s,1.5,2,1.38,Qt,1),i(-14.61,1.22,s,1.51,.1,2.03,Lr,!0))}for(let n of[20,9,-3])e(-10.57,n,1.79,2.3,2.24,Qt,7),i(-10.58,2.26,n,1.8,.05,2.37,pi,!0);for(let n of[17,1,-11])i(-12.7,3.81,n,3.1,.17,.58,Un),i(-12.7,3.71,n,2.83,.07,.42,pi,!0),yt(we,-12.7,3.57,n,4,1,pi);for(let n=30;n>-12;n-=2)i(-12.7,.018,n,.086,.028,1.46,16761650)}function sM(i,e,t){e(.4,64,2.86,6.52,2.64,Qt,1),i(.4,1.59,67.28,2.64,1.87,.11,Qt,!1,7),i(.4,.44,67.36,3,.24,.25,Un),i(.4,2.68,64,3,.13,6.71,Qt,!1,5);for(let n of[-1,1]){i(.4+n*1.28,1.5,67.4,.083,1.73,.092,Hi,!0),yt(we,.4+n*1.28,.9,67.49,1.7,2,Hi);for(let s of[61.47,65.94,66.72]){const r=new pe(new kt(.442,.442,.37,18),new st({color:1118482}));r.rotation.z=Math.PI/2,r.position.set(.4+n*1.405,.43,s),we.add(r)}i(.4+n*1.44,1.37,64,.056,.16,6.47,Lr,!0)}t(.4,1.95,67.36,1.85,.51,"三栄   CARGO","#e6e2ca");for(let n of[-1,1])e(5.1*n,57,1.94,1.3,1.08,Qt,1),i(5.1*n,.91,57,1.97,.08,1.33,Lr,!0)}function rM(i,e,t){for(let n of[-6.6,6.6])for(let s of[-18,-25])e(n,s,1.74,1.62,3.59,Qt,7),i(n,3.3,s,1.78,.058,1.69,Hi,!0);for(let n of[-4,-2,0])i(n,1.47,-11,.084,.74,.085,Un),i(n,1.77,-11,.94,.56,.077,Un),t(n,1.78,-10.948,.84,.36,"▲  SANEI","#c6e9ff");for(let n of[-3.5,1.5,6.35])i(n,.009,-32.5,.06,.018,9,pi,!0);for(let n of[-28,-32.8,-37])i(0,3.42,n,15.6,.24,.31,Qt,!1,5),i(0,3.29,n,14,.028,.059,pi,!0)}function oM(i,e,t){aM(i,e,t),iM(i,e,t),sM(i,e,t),rM(i,e,t);const n=Yy(i),s=nM(),r=pm(dm);r.wrapS=hs,r.repeat.x=2;const o=new pe(new kt(116,116,146,96,1,!0),new Ve({side:hn,map:r,fog:!1,color:12442341,depthWrite:!1}));o.scale.x=-1,o.renderOrder=-1,we.add(o);const a=[];for(let c=0;c<4;c++){const l=new ct;tn(l,u=>{u(0,0,0,3.2,.61,1.49,Un),u(.14,.45,0,1.85,.52,1.29,2309451),u(-1.55,-.1,0,.25,.151,1.59,Hi,0,!0),u(1.6,-.03,0,.11,.18,1.38,pi,0,!0)}),yt(l,-1.74,-.08,0,2.4,.86,Hi),we.add(l),a.push(l)}return(c,l)=>{o.position.set(l.x,23,l.z),n(c),s.value=c,a.forEach((u,h)=>{const f=h%2?1:-1;u.position.set(((c*(7+h)+h*13)%52-26)*f,14+2*h+.42*Math.sin(c+h),[98,84,49,32][h]),u.position.x+=ot(u.position.z),u.rotation.y=f<0?Math.PI:0,u.visible=Math.abs(u.position.z-l.z)<57})}}function aM(i,e,t){const n=new ha(new Ti(1,20,18),new fn({vertexShader:`varying vec2 st; varying vec3 tint;
 void main(){st=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st; varying vec3 tint;
 void main(){
 float rim=sin(3.14159*st.y);
 float rib=.73+.27*smoothstep(.06,.24,abs(fract(st.y*18.)-.5));
 gl_FragColor=vec4(tint*rim*rim*1.8*rib+vec3(.25,.047,.003)*pow(rim,9.),1.);
 }`}),48);let s=0;for(let r of[107,94,87,43]){const o=c=>4.37+.041*c*c,a=new pa(new bt(-7,o(7),r),new bt(0,2.36,r),new bt(7,o(7),r));we.add(new pe(new Qr(a,24,.026,5),new Ve({color:658706})));for(let c=0;c<12;c++){const l=(c-5.5)*1.12,u=o(l)-.48;n.setMatrixAt(s,new ke().makeScale(.244,.353,.244).setPosition(l,u,r)),n.setColorAt(s++,new Ne(c%4===1?16760416:16727316)),i(l,u+.39,r,.061,.22,.061,Un);for(let h of[-1,1])i(l,u+.32*h,r,.219,.083,.23,Un);c%3===1&&(yt(we,l,u,r+.21,1.73,1.63,Hi).material.opacity=.37)}}we.add(n);for(let r of[-1,1]){e(r*5.25,37,.64,.68,6.4,9643802),i(r*5.25,1,37,.74,2,.78,Un);for(let o of[1.85,4.4,5.8])i(r*5.25,o,37,.78,.09,.79,Lr,!0);i(r*5.25,3.1,37.36,.048,2.42,.05,Hi,!0)}i(0,4.88,37,13,.35,.48,12398358),i(0,5.91,37,14,.46,.79,12398358),i(0,6.21,37,14.6,.22,.92,Un),i(0,5.69,37.4,13.85,.05,.07,Hi,!0),t(0,5.39,37.5,3.7,1.16,"新宿   夜市","#ffb85e"),t(-5.64,3.32,33.69,3.1,.64,"←  搬入口   SERVICE","#80ffe6");for(let r of[2.88,3.75])i(-5.65,r,33.53,3.23,.066,.21,pi,!0)}class Ws extends pe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new un;const n=this,s=t.color!==void 0?new Ne(t.color):new Ne(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||Ws.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new es,h=new C,f=new C,d=new C,g=new ke,b=new C(0,0,-1),m=new dt,p=new C,x=new C,v=new dt,_=new ke,S=this.camera,T=new wi(r,o,{samples:l,type:Jr}),R=new fn({name:c.name!==void 0?c.name:"unspecified",uniforms:Fp.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=T.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=_,this.material=R,this.onBeforeRender=function(A,M,y){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(y.matrixWorld),b.set(0,0,-1),b.applyMatrix4(g),b.add(d),x.subVectors(f,b),x.reflect(h).negate(),x.add(f),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(g),S.up.reflect(h),S.lookAt(x),S.far=y.far,S.updateMatrixWorld(),S.projectionMatrix.copy(y.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(S.projectionMatrix),_.multiply(S.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(S.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const N=S.projectionMatrix;v.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],v.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],v.z=-1,v.w=(1+N.elements[10])/N.elements[14],m.multiplyScalar(2/m.dot(v)),N.elements[2]=m.x,N.elements[6]=m.y,N.elements[10]=m.z+1-a,N.elements[14]=m.w,n.visible=!1;const O=A.getRenderTarget(),I=A.xr.enabled,G=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(T),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(M,S),A.xr.enabled=I,A.shadowMap.autoUpdate=G,A.setRenderTarget(O);const L=y.viewport;L!==void 0&&A.state.viewport(L),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}}Ws.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Lc=3.2,bc=4.4,ko=1.6;function cM(){const i=new st({color:16777215,roughness:.82,metalness:.04});return i.onBeforeCompile=e=>{e.uniforms.lightning={value:0},i.userData.shader=e,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
 fN=normalize(mat3(modelMatrix)*fn);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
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
 float k=floor((y-${bc.toFixed(2)})/${Lc.toFixed(2)}),vy=y-${bc.toFixed(2)}-k*${Lc.toFixed(2)};
 float cu=floor(u/${ko.toFixed(2)}),hu=u-cu*${ko.toFixed(2)};
 float upper=step(${bc.toFixed(2)},y);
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
totalEmissiveRadiance+=fGlow+fAlbedo*lightning*.9;`)},i}function so(i,e,t,n=!0){const s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);const r=new Wi(s);return n&&(r.colorSpace=Rt),r.anisotropy=4,r}const Ft=(()=>{let i=9;return()=>(i=i*16807%2147483647)/2147483647})();function ro(i,e,t,n=0){return i.position.set(e+ot(t),n,t),we.add(i),i}const lM=so(256,320,(i,e,t)=>{i.fillStyle="#d9d2c0",i.fillRect(0,0,e,t),i.fillStyle="#2a2826",i.font="bold 30px serif",i.fillText("新宿 NIGHT POST",12,38),i.fillRect(10,48,e-20,3);for(let s=0;s<3;s++)for(let r=0;r<20;r++)i.globalAlpha=.55,i.fillRect(12+s*80,64+r*12,62*(r%5===4?.5:1),5);i.globalAlpha=1,i.fillStyle="#57534c",i.fillRect(150,70,90,70);const n=i.createRadialGradient(e*.7,t*.8,10,e*.7,t*.8,200);n.addColorStop(0,"rgba(40,30,20,.45)"),n.addColorStop(1,"rgba(40,30,20,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)}),mm=so(512,32,(i,e,t)=>{i.fillStyle="#f2c418",i.fillRect(0,0,e,t),i.fillStyle="#111";for(let n=-40;n<e;n+=64)i.beginPath(),i.moveTo(n,0),i.lineTo(n+24,0),i.lineTo(n+48,t),i.lineTo(n+24,t),i.fill()});mm.wrapS=hs;const uM=so(256,64,(i,e,t)=>{i.fillStyle="#c9c4ba",i.fillRect(0,0,e,t),i.fillStyle="#e05a12";for(let n=-60;n<e;n+=56)i.beginPath(),i.moveTo(n,t),i.lineTo(n+28,t),i.lineTo(n+60,0),i.lineTo(n+32,0),i.fill()}),hM=so(128,128,(i,e,t)=>{i.fillStyle="#16130f",i.fillRect(0,0,e,t),i.strokeStyle="#5b5349",i.lineWidth=5,i.beginPath(),i.arc(64,64,60,0,7),i.stroke();for(let n=-4;n<=4;n++)i.fillStyle="#4a4239",i.fillRect(14,60+n*12,100,6)}),fM=so(64,128,(i,e,t)=>{const n=i.createRadialGradient(32,96,2,32,80,62);n.addColorStop(0,"rgba(255,250,220,1)"),n.addColorStop(.25,"rgba(255,190,70,.9)"),n.addColorStop(.6,"rgba(255,80,10,.45)"),n.addColorStop(1,"rgba(120,20,0,0)"),i.fillStyle=n,i.beginPath(),i.moveTo(32,0),i.quadraticCurveTo(64,70,52,110),i.quadraticCurveTo(32,128,12,110),i.quadraticCurveTo(0,70,32,0),i.fill()});function dM(){const i=new Bh(1,0),e=520,t=i.attributes.position;for(let c=0;c<t.count;c++)t.setXYZ(c,t.getX(c)*(1+Math.sin(c*3.1)*.2),t.getY(c)*(1+Math.cos(c*1.7)*.25),t.getZ(c));i.computeVertexNormals();const n=new ha(i,new st({color:16777215,roughness:.9,flatShading:!0}),e),s=new ke,r=new on,o=new Jn,a=new Ne;for(let c=0;c<e;c++){const l=20+Ft()*104,u=Ft()<.5?-1:1,h=Ft()<.35,f=h?u*(4.6+Ft()*1.6):(Ft()-.5)*10.4,d=h?.05+Ft()*.16:.025+Ft()*.07;o.set(Ft()*6,Ft()*6,Ft()*6),r.setFromEuler(o),s.compose(new C(f,d*.5,l),r,new C(d*(1+Ft()),d*(.5+Ft()*.6),d*(1+Ft()))),n.setMatrixAt(c,s);const g=Ft()<.3;n.setColorAt(c,g?a.setRGB(.32+Ft()*.1,.13,.08):a.setScalar(.26+Ft()*.2))}n.frustumCulled=!1,we.add(n)}function pM(){const i=new st({map:lM,roughness:.55,transparent:!1,side:Ut});for(let e=0;e<46;e++){const t=22+Ft()*100,n=(Ft()-.5)*13,s=new pe(new St(.42,.52),i);s.rotation.set(-Math.PI/2+(Ft()-.5)*.2,0,Ft()*6);const r=new ct;r.add(s),s.position.y=.008+Ft()*.01,ro(r,n,t)}}function Ni(i,e,t=0){const n=[[0,0],[.19,0],[.19,.03],[.16,.03],[.045,.72],[0,.74]].map(([c,l])=>new se(c,l)),s=so(8,64,c=>{c.fillStyle="#ff5a14",c.fillRect(0,0,8,64),c.fillStyle="#e8ecea",c.fillRect(0,14,8,8),c.fillRect(0,30,8,7)}),r=new pe(new Wh(n,18),new st({map:s,roughness:.45,emissive:3804928})),o=new ct;o.add(r);const a=new pe(new en(.42,.035,.42),new st({color:1776411}));return a.position.y=.017,o.add(a),o.rotation.set(t,Ft()*6,t?.3:0),t&&(o.position.y=.18),ro(o,i,e,t?.17:0)}function yo(i,e,t,n,s=.95){const r=new C(i+ot(e),s,e),o=new C(t+ot(n),s,n),a=r.clone().lerp(o,.5);a.y-=.18;const c=new pa(r,a,o),l=c.getPoints(20),u=[],h=[],f=[],d=r.distanceTo(o);l.forEach((p,x)=>{const v=Math.sin(x*.9)*.012;u.push(p.x+v,p.y+.04,p.z,p.x-v,p.y-.04,p.z),h.push(x/20*d*2,1,x/20*d*2,0),x&&f.push(x*2-2,x*2-1,x*2,x*2-1,x*2+1,x*2)});const g=new pt;g.setAttribute("position",new ze(u,3)),g.setAttribute("uv",new ze(h,2)),g.setIndex(f),g.computeVertexNormals();const b=new pe(g,new st({map:mm,side:Ut,roughness:.4,emissive:2760704}));b.frustumCulled=!1;const m=new ct;m.add(b),we.add(m);for(const p of[r,o]){const x=new pe(new kt(.03,.035,s+.05,8),new st({color:3355184,metalness:.6,roughness:.4}));x.position.set(p.x,(s+.05)/2,p.z),m.add(x)}}function Kl(i,e,t=0){const n=new Vh([[-.3,0],[.3,0],[.12,.2],[.1,.8],[-.1,.8],[-.12,.2]].map(u=>new se(...u))),s=new Kc(n,{depth:2,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1}).translate(0,0,-1),r=s.attributes.uv;for(let u=0;u<r.count;u++)r.setXY(u,r.getX(u)*.5+.5,r.getY(u)*1.25);const o=new pe(s,new st({map:uM,roughness:.8})),a=new ct;a.add(o),a.rotation.y=Math.PI/2+t,ro(a,i,e);const c=i+ot(e),l=new C(Math.abs(Math.cos(t))+.3,.8,Math.abs(Math.sin(t))+.3);Ks.push(new dn(new C(c-l.x,0,e-l.z),new C(c+l.x,.8,e+l.z)))}function mM(i,e,t){const n=new ct,s=new Vh;[[-2.2,.32],[2.2,.32],[2.25,.72],[2.05,.86],[1.15,.94],[.55,1.38],[-.85,1.42],[-1.55,.98],[-2.2,.9],[-2.3,.6]].forEach(([b,m],p)=>p?s.lineTo(b,m):s.moveTo(b,m));const r=new Kc(s,{depth:1.7,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:4}).translate(0,0,-.85),o=r.attributes.position;for(let b=0;b<o.count;b++){const m=o.getX(b);m>1.4&&(o.setY(b,o.getY(b)-(m-1.4)*.18+Math.sin(o.getZ(b)*9)*.03),o.setX(b,m-(m-1.4)*.25))}r.computeVertexNormals();const a=new st({color:7040624,metalness:.75,roughness:.32});n.add(new pe(r,a));const c=new st({color:461067,metalness:.9,roughness:.08});for(const b of[-1,1]){const m=new pe(new St(1.95,.38),c);m.position.set(-.18,1.14,b*.94),m.rotation.y=b<0?Math.PI:0,n.add(m);for(const x of[-1.4,1.45]){const v=new pe(new kt(.34,.34,.24,20),new st({color:855310,roughness:.9}));v.rotation.x=Math.PI/2,v.position.set(x,.34,b*.78),n.add(v);const _=new pe(new kt(.2,.2,.25,12),new st({color:10133411,metalness:.9,roughness:.3}));_.rotation.x=Math.PI/2,_.position.copy(v.position),n.add(_)}const p=new pe(new en(.06,.12,.36),new Ve({color:16718346}));p.position.set(-2.3,.76,b*.56),n.add(p),yt(n,-2.4,.76,b*.56,.9,.5,16722448).material.opacity=.6}const l=new pe(new en(.05,.1,.32),new Ve({color:16773846}));l.position.set(1.85,.66,-.55),n.add(l),yt(n,1.95,.66,-.55,1.4,.8,16773324).material.opacity=.55,n.rotation.y=t,n.position.y=-.04,n.rotation.z=.03,ro(n,i,e);const u=i+ot(e),h=Math.abs(Math.cos(t)),f=Math.abs(Math.sin(t)),d=2.3*h+.9*f,g=2.3*f+.9*h;Ks.push(new dn(new C(u-d,0,e-g),new C(u+d,1.4,e+g)))}function Bd(i,e,t=!0){const n=ro(new ct,i,e),s=new pe(new kt(.3,.3,.9,18,1,!0),new st({color:4008478,metalness:.6,roughness:.7,side:Ut}));s.position.y=.45,n.add(s);const r=[],o=new Xc({map:fM,blending:bn,depthWrite:!1,transparent:!0});for(let d=0;d<7;d++){const g=new Ph(o.clone());n.add(g),r.push(g)}const a=new qs(16742954,t?26:0,9);a.position.y=1.4,t&&n.add(a);const c=60,l=new Float32Array(c*3),u=Array.from({length:c},()=>[Ft(),Ft(),Ft()]),h=new pt;h.setAttribute("position",new Kt(l,3));const f=new qc(h,new fa({color:16752704,size:.05,blending:bn,transparent:!0,depthWrite:!1}));return f.frustumCulled=!1,n.add(f),d=>{r.forEach((g,b)=>{const m=(d*1.6+b/7)%1;g.position.set(Math.sin(b*2.3+d*3)*.12,.9+m*.9,Math.cos(b*1.7+d*2.6)*.12);const p=(1-m)*.75+.2;g.scale.set(p*.7,p,1),g.material.opacity=Math.sin(m*Math.PI)*.95}),a.intensity=22+6*Math.sin(d*17)+4*Math.sin(d*31),u.forEach(([g,b,m],p)=>{const x=(d*(.25+m*.3)+g)%1;l[p*3]=Math.sin(b*40+d*(1+m))*.4*x,l[p*3+1]=1+x*4.5,l[p*3+2]=Math.cos(g*40+d)*.4*x}),h.attributes.position.needsUpdate=!0}}const gm=[[-1.5,111],[2.1,93],[-2.4,73],[1.4,47],[-1.2,28]];let bm=[];function gM(){dM(),pM();const i=new st({map:hM,roughness:.5,metalness:.5});for(const[e,t]of gm){const n=new pe(new da(.42,24),i);n.rotation.x=-Math.PI/2;const s=new ct;s.add(n),n.position.y=.012,ro(s,e,t)}mM(3.7,103.5,.42),Ni(1.6,101.6),Ni(2.1,106.8,1.35),Ni(-4.9,96),Ni(-4.4,95.2),Ni(4.6,78,1.4),Ni(-.4,86.5),Ni(4.8,40),Ni(4.3,41.4),Ni(-4.8,30.5),Kl(-3.4,89,.15),Kl(-1.2,88.6,-.05),Kl(3.9,44,.5),yo(5.6,108,5.7,115.5),yo(5.7,115.5,5.6,121),yo(-5.6,82,-5.6,88),yo(-5.6,88,-5.4,93.5),yo(-3.4,89,-1.2,88.6,.86),bm=[Bd(-4.9,84.2),Bd(4.7,52,!1)]}function bM(i,e){bm.forEach(t=>t(i))}const xM=""+new URL("surfaces-CID2gnXC.png",import.meta.url).href,_M=""+new URL("detail-u0zd7Gj5.png",import.meta.url).href,vM=""+new URL("market-DRZ64UfT.webp",import.meta.url).href,bt=C,we=new ua,Ks=[],xm=cM();function zd(i){const e=new no().load(i,()=>t.forEach(n=>n.needsUpdate=!0));e.colorSpace=Rt;const t=[0,1,2,3].map(n=>{const s=e.clone();return s.repeat.set(.486,.486),s.offset.set(n%2*.5+.007,n<2?.507:.007),s.anisotropy=4,s});return t}const Dc=[...zd(xM),...zd(_M)],yM=new ga(1,1,1,2,.11),_m=new en,xc=new Map;function ki(i,e,t,n,s,r,o,a,c=!1,l=-1){const u=l===10?xm:c?new Ve({color:a}):new st({color:a,map:Dc[l]||null,bumpMap:Dc[l]||null,bumpScale:l===2?.012:.026,roughness:l===5?.39:.64,metalness:.19}),h=new pe(i===we?_m:yM,u);return h.position.set(e,t,n),h.scale.set(s,r,o),i.add(h),h}function re(i,e,t,n,s,r,o=2438208,a=!1,c=-1){const l=o+":"+a+":"+c;xc.has(l)||xc.set(l,[]),hm(t,r,(u,h)=>xc.get(l).push([i,e,u,n,s,h,o,a,c]))}function Zc(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new Wi(n);return s.colorSpace=Rt,s}const MM=Zc(128,128,i=>{const e=i.createRadialGradient(64,64,0,64,64,64);for(const[t,n]of[[0,1],[.12,.6],[.4,.19],[1,0]])e.addColorStop(t,"rgba(255,255,255,"+n+")");i.fillStyle=e,i.fillRect(0,0,128,128)});function yt(i,e,t,n,s,r,o){const a=new Ph(new Xc({map:MM,color:o,blending:bn,depthWrite:!1,transparent:!0,opacity:.8}));return a.position.set(e,t,n),a.scale.set(s,r,1),i.add(a),a}function ia(i,e,t,n=7){i.save(),i.lineJoin=i.lineCap="round",i.strokeStyle=t,i.shadowColor=t,i.shadowBlur=n*4,i.lineWidth=n,e(i),e(i),i.shadowBlur=0,i.strokeStyle="rgba(255,255,255,.82)",i.lineWidth=n*.34,e(i),i.restore()}function mi(i,e,t,n,s,r,o="#ff4433",a=0){const c=Zc(768,192,(u,h,f)=>{u.fillStyle="#05080b",u.fillRect(0,0,h,f),ia(u,d=>d.strokeRect(9,9,h-18,f-18),o,4),u.textAlign="center",u.font="bold 104px sans-serif",ia(u,d=>d.strokeText(r,h/2,132,h-70),o,5)}),l=new pe(new St(n,s),new Ve({map:c,side:Ut}));l.position.set(i,e,t),l.rotation.y=a,we.add(l)}const ln=16721686,Sn=9632511,It=1647402;function jn(i,e,t,n,s=40){const r=new qs(n,s,11);r.position.set(i,e,t),we.add(r)}function $t(i,e,t,n,s,r,o=0){re(i,s/2,e,t,s,n,r,!1,o),hm(e,n,(a,c)=>{const l=Math.max(1,Math.ceil(Math.abs(ot(a+c/2)-ot(a-c/2))/.55));for(let u=0;u<l;u++){const h=a-c/2+u*c/l,f=h+c/l;Ks.push(new dn(new bt(i+Math.min(ot(h),ot(f))-t/2,0,h),new bt(i+Math.max(ot(h),ot(f))+t/2,s,f)))}})}const vm={value:0};function SM(){const i=Ws.ReflectorShader,e=new Ws(new St(80,144),{textureWidth:832,textureHeight:480,multisample:0,shader:{...i,uniforms:{...i.uniforms,time:vm},vertexShader:`varying vec2 p;
`+i.vertexShader.replace("vUv =","p=position.xy; vUv ="),fragmentShader:`varying vec2 p;uniform float time;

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
 `+i.fragmentShader.replace(/vec4 base =[^]*?1\.0 \);/,`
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
 `)}});e.name="wetRoad",e.position.z=66,e.rotation.x=-Math.PI/2,we.add(e)}const Ln=new ct,Xn=16768940,Hd=14351103,ft=12042177;function wM(i,e,t,n){const s=Zc(160,768,o=>{o.fillStyle="#0b080a",o.fillRect(0,0,160,768),ia(o,a=>a.strokeRect(10,10,140,748),n,5),o.font="bold 112px sans-serif",o.textAlign="center",o.textBaseline="middle",Array.from(t).forEach((a,c)=>ia(o,l=>l.strokeText(a,80,60+(c+.5)*640/t.length),n,6))});re(i,4.45,e,.96,4.6,.25,It);const r=new pe(new St(.94,4.58),new Ve({map:s}));r.position.set(i,4.45,e+.13),we.add(r),yt(we,i,4.4,e+.2,2.8,7,n).material.opacity=.38}function TM(){const i=new no().load(vM);i.colorSpace=Rt;const e=[0,1,2,3].map(s=>{const r=new St(7.04,2.72),o=r.getAttribute("uv");for(let a=0;a<o.count;a++)o.setY(a,.753-s*.25+o.getY(a)*.243);return new pe(r,new Ve({map:i,color:13815504}))}),t=["大衆酒場   •   YOKOCHO","自動販売機   /   24H","コンビニ   •   MARKET","義体クリニック   +   NEO"],n=[16738857,13495039,6422508,16723824];for(let s of[-1,1]){for(let r=4;r<16;r++){if(r===9||r===6||r===4&&s<0)continue;const o=-2+r*8,a=(r+(s>0?1:3))%4,c=e[a].clone();if(c.position.set(s*7.64,1.49,o),c.rotation.y=-s*Math.PI/2,we.add(c),re(s*7.73,1.55,o,.165,3.1,7.3,It),re(s*7.19,2.94,o,.96,.18,7,It),re(s*6.76,2.82,o,.04,.064,6.82,n[a],!0),re(s*7.42,.13,o,.79,.23,7.42,ft,!1,0),mi(s*7.41,3.42,o,6.47,.66,t[a],"#fff0ce",-s*Math.PI/2),a===0)for(let l=-3;l<=3;l++){const u=new pe(new Ti(1,12,9),new Ve({color:l%2?16533788:Xn}));u.scale.set(.159,.235,.159),u.position.set(s*6.77,2.55,o+l*.92),we.add(u),re(s*6.77,2.32,o+l*.92,.127,.047,.127,It)}}for(let r of[34,67,74,99]){$t(s*5.96,r,.66,.81,7.42,ft,0);for(let o=.4;o<1.6;o+=.41)re(s*5.96,o,r,.7,.17,.84,16756530);re(s*5.96,6.24,r,.77,.14,.89,Sn,!0)}}for(let s of[-1,1]){re(s*5.39,.012,70,.049,.012,74,15903814,!1,0);for(let r=36;r<=104;r+=4)re(s*5.38,.026,r,.112,.025,.22,16760922,!0),re(s*5.2,.015,r,.16,.024,1.08,It,!1,5)}for(let s=26;s<122;s+=5)re(0,.012,s,.115,.018,2.33,ft,!1,0);for(let s of[34,99])re(0,7.42,s,14,1.03,.68,It),re(0,6.86,s,10,.069,.42,Sn,!0),mi(0,7.42,s+.39,8,.96,s===34?"↑   SANEI   /   40 m":"新宿中央駅    SHINJUKU   ↗","#ccfff5");re(0,7.32,70,23,.91,6.89,ft,!1,0);for(let s of[66.8,73.2])re(0,7.49,s,23,.62,1.16,ft,!1,5),re(0,7.57,s,21,.052,1.19,ln,!0);for(let s=-6;s<=6;s+=2)re(s,6.79,70,.33,.42,6.55,It);for(let s of[-3,3])re(s,6.5,70,.17,.19,6.4,Xn,!0)}function EM(){TM();for(let i of[-1,1]){i>0?$t(i*8.8,59,2,130,16,16777215,10):($t(-8.8,10,2,32,16,16777215,10),$t(-8.8,79,2,90,16,16777215,10),re(-8.8,11,30,2,12,8,16777215,!1,10));for(let e=0;e<16;e++){const t=-2+e*8,n=e%2===+(i>0)?ln:Sn;if(e===4&&i<0)continue;e===11||e===12||e===10||e===6?re(i*8.8,10,8*e-2,2.1,13,7.9,16777215,!1,10):re(i*8.6,19,t,2,10+e*3%17,7.9,16777215,!1,10);const s=e>=4&&e%2!==+(i>0)&&e!==9;for(let r=0;r<4;r++){const o=bc+r*Lc;for(let a=-2;a<=2;a++){const c=(Math.floor((t+a*ko)/ko)+.5)*ko;!s&&Math.random()<.3&&(re(i*7.58,o+.42,c,.36,.44,.68,8226185,!1,5),re(i*7.39,o+.42,c,.02,.3,.3,1777958),re(i*7.71,o+.18,c,.16,.035,.6,It))}if(s){re(i*7.15,o+.04,t,1.2,.06,4.2,1711392),re(i*6.58,o+1.04,t,.05,.05,4.2,1711392),re(i*6.58,o+.55,t,.03,.03,4.2,1711392);for(let a=-2;a<=2;a++)re(i*6.58,o+.52,t+a*1.02,.05,1.02,.05,1711392);if(r<3)for(let a=0;a<11;a++)re(i*7.2,o+.1+a*Lc/11,t-1.75+a*.32,.9,.035,.24,2106408)}}for(const r of[-3.92,3.92])re(i*7.68,9.5,t+r,.13,19,.13,2830388,!1,5);(e<4||e===9||e===6)&&re(i*7.74,1.55,t,.25,3.1,6.7,11974335,!1,6);for(let r of[-1,1])re(i*7.44,1.5,t+r*3.25,.42,3.04,.16,ft,!1,5),re(i*7.27,.17,t+r*3.25,.3,.33,.36,16625722,!1,1);re(i*7.4,2,t+2.89,.32,1.33,.62,ft,!1,7),re(i*7.23,2.45,t+2.89,.02,.042,.16,Xn,!0);for(let r=0;r<3;r++){re(i*(7.21-r*.21),4.66,t,.123,.16,7.98,ft,!1,5);for(let o of[-2,2])re(i*(7.21-r*.21),4.66,t+o,.155,.204,.075,It)}re(i*7.15,3.95,t,1.45,.28,7.6,It),re(i*6.48,3.83,t,.075,.06,7.3,n,!0);for(let r of[3.47,3.68])re(i*7.46,4.5,t+r,.18,9,.16,ft,!1,1);if((e<4||e===9||e===6)&&mi(i*7.46,3.48,t,6.5,.69,["焼肉  •  SUMI","夜市  NIGHT MARKET","電器  DENKI","居酒屋  KAZE"][e%4],n===ln?"#ff6547":"#ffdfa0",-i*Math.PI/2),(e<4||e%2===+(i>0))&&wM(i*6.36,t-2,["三栄研究所","ラーメン","居酒屋","カラオケ","東京電機","焼き鳥","中央通り","薬局"][e%4+(i>0?4:0)],n===ln?"#ff351b":"#90edff"),i===1&&e!==9)for(let r=0;r<4;r++){const o=new pa(new bt(-8,9+r*.35,t),new bt(0,4.5+r*.7,t+1+r*.7),new bt(8,10,t-1));we.add(new pe(new Qr(o,16,.025,5),new Ve({color:329996})))}if(e%2===0)for(let r=0;r<3;r++){const o=t+r*.7;re(i*6.32,.47,o,.17,.94,.17,It),re(i*6.32,.79,o,.18,.064,.18,Xn,!0)}}re(i*5.63,.013,59,.12,.023,130,11121323)}for(let i of[1,19,42,76,109])for(let e=-5;e<=5;e++)re(e,.012,i,.53,.017,3,ft,!1,0);$t(0,124,17,1,6,ft,1);for(let[i,e]of[[-4,14],[3.9,6],[-3,-1],[4.3,21]]){$t(i,e,2.85,1.08,1.18,ft,1);for(let t of[-1,1])re(i+1.15*t,.61,e,.18,1.27,1.14,It),re(i+.84*t,.89,e,.38,.095,1.11,Xn,!0);for(let t=0;t<5;t++)re(i,.26+t*.066,e,1.33,.033,1.1,It)}jn(-5,3,12,ln,72),jn(5,3,5,Sn,48),jn(5,3,19,ln,70)}function Yl(i,e,t,n){for(const s of[-1,1]){const r=e+s*1.65,o=(i===-6?8.4:12.4)*s;$t((r+o)/2,i,Math.abs(o-r),.55,4.6,ft);const a=Math.max(1,Math.round(Math.abs(o-r)/3.7)),c=Math.abs(o-r)/a;for(let l=0;l<a;l++){const u=r+s*c*(l+.5);re(u,2.15,i+.282,c-.03,4.29,.017,ft,!1,l===0?4:0),re(u+s*c*.5,2.12,i+.29,.048,4.22,.046,It)}re(r,1.7,i,.26,3.4,.87,ft,!1,5),re(r+s*.47,1.62,i+.32,.6,1.04,.18,15001322,!1,7),re(r+s*.47,1.36,i+.42,.25,.053,.04,n,!0);for(let l=0;l<5;l++)re(r,.27+l*.15,i+.458,.23,.069,.032,l%2?15707447:It);re(r,1.72,i+.45,.052,3,.05,n,!0),re((r+o)/2,1.05,i,Math.abs(o-r),.22,.6,8594204),re((r+o)/2,.16,i,Math.abs(o-r),.3,.63,It)}re(e,3.92,i,3.52,1.37,.76,ft,!1,1),re(e,3.21,i,3.27,.06,.7,n,!0),mi(e,3.81,i+.4,3.36,.84,t,"#ffe3ad"),yt(we,e,3.17,i+.56,5,1.42,n)}function AM(){Yl(-6,0,"01   入口   ENTRY",Hd);for(let i=0;i<10;i++){const e=(i-4.5)*3.4,t=47-Math.abs(i-4.5)*5;re(e,4.5+t/2,-17,3.39,t,21,ft,!1,0),re(e+1.64,4.5+t/2,-6.34,.25,t,.71,It);for(let n=10;n<t+3;n+=2.25){re(e,n,-6.46,3.16,1.23,.15,It);for(let s=-2;s<=2;s++)Math.random()<.52&&re(e+s*.57,n,-6.34,.45,.93,.11,9943739,!0)}re(e,t+4.6,-6.45,.18,.32,.18,ln,!0),yt(we,e,t+4.7,-6,2,2,ln)}re(0,7.36,-6.14,16,4,.68,It),mi(0,7.35,-5.78,14.7,3.34,"▲  SANEI   LABS","#c8ffff");for(let i of[-1,1]){re(i*6.9,4,-5.72,.16,8,.3,ln,!0),yt(we,i*6.9,4,-5.44,2.5,9,ln),i>0?($t(12.3,-24,.8,36,4.6,ft),$t(10,-6,4,.55,4.6,ft)):($t(-12.3,-29,.8,26,4.6,ft),$t(-8.3,-15,.8,2,4.6,ft),$t(-8.3,-8,.8,4,4.6,ft));for(let e=0;e<9;e++){if(i<0&&e===1)continue;const t=-8-e*4,n=i>0||t<-16?4:0;if(re(i*n+i*7.86,2,t,.17,4.2,3.97,13488590,!1,e%3===0?0:4),(e+i)%3===0){re(i*n+i*7.62,2.19,t,.29,2.07,1.68,ft,!1,7);for(let s=0;s<4;s++)re(i*n+i*7.59,3.58,t-.54+s*.31,.14,.87,.13,ft,!1,5),re(i*n+i*7.45,1.39,t-.54+s*.31,.045,.047,.068,s%2?ln:Sn,!0)}re(i*n+i*7.68,.48,t,.16,.052,4,It),re(i*n+i*7.66,3.48,t,.21,.26,4,ft,!1,5),re(i*n+i*7.74,1,t,.12,.19,4,9122083),re(i*n+i*7.69,.2,t,.22,.4,4,It),re(i*n+i*7.66,2,t-2,.24,4,.11,It);for(let s=0;s<3;s++)re(i*(5.7+s*.38),3.85,t,.24,.31,4,s===1?8726553:It)}}for(let i=-1;i<5;i++)for(let e=0;e<9;e++)i===-1&&e<2||(re(-6+i*4,-.1,-8-e*4,4,.2,4,15393496,!1,2),re(-6+i*4,4.32,-8-e*4,4,.3,4,ft,!1,1));for(let i=-7;i>-42;i-=4){re(0,3.99,i,24,.13,.22,It);for(let e of i===-15?[-3]:[-3,3]){const t=i<-27?Sn:i<-15?ln:Xn;re(e,3.8,i,2.65,.15,.6,It),re(e,3.7,i,2.35,.068,.4,t,!0),yt(we,e,3.64,i,4,1.1,t).material.opacity=.54}}Yl(-16,4,"02   研究   LAB",ln),Yl(-27,-3.5,"03   LIFTS",Sn),$t(0,-42,24,.6,4.5,ft,1),$t(-2,-11,6,1.28,1.12,ft,1),mi(-2,.65,-10.34,3.24,.73,"受付    RECEPTION","#dddac3"),mi(-1,2.28,-15.69,5,1.12,"RESEARCH   →","#ffcb89"),mi(2,2.18,-26.68,5.2,1.16,"←   LIFTS  03","#96fdff");for(let i of[-5,0,5]){$t(i,-21.5,2.96,1.65,1.09,ft),re(i,1.11,-21.5,3.1,.13,1.8,It);for(let e=-1;e<=1;e++)re(i+e,1.53,-21.7,.69,.48,.27,It),re(i+e,1.53,-21.54,.56,.38,.07,ft,!1,3),re(i+e,1.39,-21.49,.42,.025,.04,Sn,!0)}for(let i of[-6,-1,4])for(let e of[-31,-35]){$t(i,e,2.4,1.56,3.21,ft,1);for(let t of[-1,1])for(let n=0;n<2;n++){re(i,.8+1.55*n,e+t*.793,2.3,1.52,.039,ft,!1,3);for(let s=0;s<8;s++)re(i-1+.31*s,.32+1.55*n,e+t*.826,.065,.034,.034,s%3?Sn:ln,!0)}re(i,3.13,e,2.42,.048,1.67,Sn,!0)}jn(0,3,-6,Hd,56),jn(3,3,-13,Xn,42),jn(1,3,-19,ln,68),jn(-4,2.7,-25,ln,44),jn(-3,3,-30,Sn,52),jn(2,3,-39,Xn,53),$t(2,-39.8,1.6,1.25,1.07,ft,1),re(2,1.08,-39.8,1.62,.04,1.27,Xn,!0),mi(2,2.43,-41.65,4.4,1.05,"↑    LIFT   01F","#ffd882");for(let i of[-12,-23,-32,-39])for(let e=0;e<3;e++){const t=new Gh([new bt(-7,3.77,i),new bt(-4,3.16+e*.13,i+.5),new bt(0,3.91,i+.4),new bt(5,3.21+e*.16,i),new bt(7,3.72,i)]);we.add(new pe(new Qr(t,24,.034,6),new st({color:e===1?7480088:1512987})))}Ln.visible=!1,we.add(Ln),ki(Ln,0,0,0,.48,.48,.075,1319964),ki(Ln,0,0,.046,.26,.26,.035,16757035,!0);for(let i=-3;i<=3;i++)for(let e of[-1,1])ki(Ln,i*.062,.26*e,0,.022,.1,.022,Xn,!0),ki(Ln,.26*e,i*.062,0,.1,.022,.022,Xn,!0);yt(Ln,0,0,.09,1.8,1.8,16753960)}const RM={bowl:i=>{i.beginPath(),i.moveTo(40,120),i.quadraticCurveTo(128,250,216,120),i.closePath(),i.moveTo(70,60),i.lineTo(150,110),i.moveTo(100,40),i.lineTo(170,105),i.moveTo(90,200),i.lineTo(166,200)},eye:i=>{i.beginPath(),i.moveTo(24,128),i.quadraticCurveTo(128,30,232,128),i.quadraticCurveTo(128,226,24,128),i.moveTo(168,128),i.arc(128,128,40,0,7),i.moveTo(140,128),i.arc(128,128,12,0,7);for(let e=0;e<5;e++)i.moveTo(60+e*34,62-(e%4?6:0)),i.lineTo(52+e*38,30)},cat:i=>{i.beginPath(),i.moveTo(50,90),i.lineTo(70,30),i.lineTo(105,72),i.quadraticCurveTo(128,66,151,72),i.lineTo(186,30),i.lineTo(206,90),i.quadraticCurveTo(230,200,128,214),i.quadraticCurveTo(26,200,50,90),i.moveTo(110,120),i.arc(98,120,12,0,7),i.moveTo(170,120),i.arc(158,120,12,0,7),i.moveTo(112,160),i.quadraticCurveTo(128,176,144,160),i.moveTo(40,150),i.lineTo(90,156),i.moveTo(216,150),i.lineTo(166,156)},koi:i=>{i.beginPath(),i.moveTo(30,128),i.quadraticCurveTo(110,50,190,118),i.lineTo(232,80),i.lineTo(222,128),i.lineTo(232,176),i.lineTo(190,138),i.quadraticCurveTo(110,206,30,128),i.moveTo(74,118),i.arc(68,118,6,0,7),i.moveTo(110,80),i.quadraticCurveTo(130,128,110,176)},sake:i=>{i.beginPath(),i.moveTo(108,20),i.lineTo(148,20),i.lineTo(148,70),i.quadraticCurveTo(196,100,196,150),i.lineTo(196,236),i.lineTo(60,236),i.lineTo(60,150),i.quadraticCurveTo(60,100,108,70),i.closePath(),i.moveTo(80,140),i.lineTo(176,140),i.lineTo(176,200),i.lineTo(80,200),i.closePath()},arrows:i=>{i.beginPath();for(let e=0;e<3;e++)i.moveTo(60,60+e*58),i.lineTo(128,100+e*58),i.lineTo(196,60+e*58)}};function CM(i,e,t,n,s,r,o=1.6){const a=Zc(256,256,l=>ia(l,RM[n],s,9)),c=new pe(new St(o,o),new Ve({map:a,transparent:!0,blending:bn,depthWrite:!1,side:Ut}));c.position.set(i,e,t),c.rotation.y=r,we.add(c),yt(we,i,e,t,o*2.2,o*2.2,new Ne(s).getHex()).material.opacity=.32}function PM(){const i=["bowl","eye","cat","koi","sake","arrows"],e=["#ffb340","#ff4fd8","#ff5ad2","#ff6a3a","#5ff0ff","#ffd060"];let t=0;for(const n of[-1,1])for(let s=1;s<16;s+=2){const r=-2+s*8+(n>0?3:-1);if(r<22)continue;const o=t++%i.length;CM(n*7.45,6.6+s%3*1.4,r,i[o],e[(o+s)%e.length],-n*Math.PI/2,1.5+s%2*.4)}}function IM(){we.background=new Ne(1908777),we.fog=new jc(2500659,.017),we.add(new im(13161727,6967368,.62));const i=new rm(11850985,1.05);i.position.set(8,25,10),we.add(i),SM(),EM(),AM(),fm(we,Ks,0,Sn,(t,n,s,r,o,a,c,l=-1,u=!1)=>re(t,n,s,r,o,a,c,u,l)),jn(8,3,-11,Sn,36),jn(-8,3,-21,Xn,28),jn(8,3,-33,Sn,26);const e=oM(re,$t,mi);gM(),PM(),Wy(we);for(const t of xc.values()){const n=ki(we,...t[0]);we.remove(n);const s=new ha(_m,n.material,t.length);t.forEach(([r,o,a,c,l,u],h)=>s.setMatrixAt(h,Vy(r,o,a,c,l,u))),we.add(s)}return e}const ec=document.getElementById("slow"),gi={left:0,cool:0,clock:0,mix:0},Qc=[],LM=new bt(0,0,1),Jl=new Zr,Lo=new bt;function DM(){Object.assign(gi,{left:0,cool:0,clock:0,mix:0});for(const i of Qc)i.removeFromParent(),i.visible=!1}function UM(){return gi.cool>0?!1:(gi.left=4,gi.cool=12,!0)}function NM(i,e){const t=gi,n=Math.min(i,t.left);t.left=Math.max(0,t.left-i),t.cool=Math.max(0,t.cool-i),t.mix=Ht.damp(t.mix,t.left?1:0,12,i);const s=e?"RB / R1":matchMedia("(pointer:coarse)").matches?"":"B",r=(s?s+"  ":"")+(t.left?"SLOW "+t.left.toFixed(1)+"s":"BULLET TIME"+(t.cool?" "+Math.ceil(t.cool)+"s":""));ec.textContent!==r&&(ec.textContent=r),ec.classList.toggle("engaged",!!t.left),ec.style.setProperty("--meter",100*(t.left?t.left/4:1-t.cool/8)+"%");const o=i-.75*n;return t.clock+=o,o}function FM(){const i=new ct,e=new pe(new kt(.018,.004,.65,7).rotateX(Math.PI/2),new Ve({color:16732181}));e.position.z=-.325,i.add(e);const t=new pe(new Ti(.035,8,6),new Ve({color:16773053}));return i.add(t),yt(i,0,0,0,.54,.54,16729364),Qc.push(i),i}function Gd(i,e,t){const n=Qc.find(s=>!s.visible)||FM();i.add(n),n.visible=!0,n.position.copy((e.drone?e.aura:e.pulse).getWorldPosition(Lo)),i.worldToLocal(n.position),n.dir=new bt().subVectors(t,n.position).normalize(),n.quaternion.setFromUnitVectors(LM,n.dir),n.damage=e.drone?6:9,n.life=1.25}function OM(i,e,t){let n=0;for(const s of Qc){if(!s.visible)continue;Jl.set(s.position,s.dir);const r=i*26;let o=r;for(const c of t){if(c.containsPoint(s.position)){o=0;break}Jl.intersectBox(c,Lo)&&(o=Math.min(o,Lo.distanceTo(s.position)))}const a=Ht.clamp(Lo.subVectors(e,s.position).dot(s.dir),0,o);Jl.at(a,Lo).distanceToSquared(e)<.32**2&&o>0?(n+=s.damage,s.visible=!1):o<r||(s.life-=i)<=0?s.visible=!1:s.position.addScaledVector(s.dir,r)}return n}const is=28,Ls=22,Zl=7,_c=11,Mn=i=>document.getElementById(i),$c=new C,sh=new wi(1,1,{depthBuffer:!1}),rh=new ua,kM=new Ve({color:16777215,side:Ut,depthTest:!1}),Ql=new WeakMap,Uc=new Set,Ds=Mn("analysis"),Fe=Ds.getContext("2d");let Nc=-1/0;const Er={scan:{value:0},reach:{value:0},thermal:{value:sh.texture},depthFrame:{value:null},unproject:{value:new ke},source:{value:$c}},BM=`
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
 }`;function zM(){Uc.clear(),Nc=-1/0,Er.scan.value=0,Ds.hidden=Mn("intel").hidden=!0}function HM(i,e){return i-Nc<_c?!1:(Nc=i,Uc.clear(),e.getWorldPosition($c),!0)}function GM(i){if(!Ql.has(i)){const e=new ct;i.g.traverse(t=>{if(!t.isMesh||t.material.transparent)return;const n=new pe(t.geometry,kM);n.matrixAutoUpdate=n.matrixWorldAutoUpdate=!1,n.matrixWorld=t.matrixWorld,e.add(n)}),Ql.set(i,e)}rh.add(Ql.get(i))}function Vd(i,e,t,n){if(i.applyMatrix4(e.matrixWorldInverse),i.z>=0)return[i.x>=0?t+1:-1,n/2];i.applyMatrix4(e.projectionMatrix);const r=i.x*i.x+i.y*i.y;let o=1;for(let a=0;a<5;a++)o-=(o*(.822+.116*o*o*r)-1)/(.822+.348*o*o*r);return[(1+i.x*o)*t/2,(1-i.y*o)*n/2]}function VM(i,e,t,n){const{x:s,y:r,half:o,height:a,color:c}=i;if(Fe.strokeStyle=Fe.fillStyle=e?"#fff4d9":c,Fe.lineWidth=e?2:1.3,Fe.beginPath(),i.off){const f=s<t/2?1:-1,d=Math.min(t-12,Math.max(12,s)),g=Math.min(n*.77,Math.max(n*.23,r));Fe.moveTo(d,g),Fe.lineTo(d+f*8,g-6),Fe.lineTo(d+f*8,g+6),Fe.fill();return}const l=Math.min(13,o*.6);for(let f of[-1,1])for(let d of[-1,1]){const g=s+f*o,b=r+d*a;Fe.moveTo(g-f*l,b),Fe.lineTo(g,b),Fe.lineTo(g,b-d*l)}Fe.stroke(),e&&(Fe.textAlign="center",Fe.font="bold 12px monospace",Fe.fillText(i.id+" / "+i.dist.toFixed(1)+" M",s,Math.max(n*.18,r-a-9)));const u=i.e.hp,h=i.e.drone?2:3;Fe.fillStyle=c;for(let f=0;f<h;f++)Fe.globalAlpha=f<u?1:.26,Fe.fillRect(s-o+f*o*2/h,r+a+5,o*2/h-2,3);Fe.globalAlpha=1}function WM(i,e,t,n,s){if(t<530||n<350)return;const r=Math.min(76,n*.097,t*.078),o=e.getWorldDirection(new C),a=Math.atan2(o.x,-o.z),c=h=>{const f=h.x-e.position.x,d=h.z-e.position.z;return[f*Math.cos(a)+d*Math.sin(a),d*Math.cos(a)-f*Math.sin(a)]};Fe.save(),Fe.translate(t*.964-r,n*.19+r);const l=(h,f,d)=>{Fe.beginPath(),Fe.arc(h,f,d,0,2*Math.PI)};Fe.lineWidth=1,l(0,0,r),Fe.fillStyle="#140507bd",Fe.fill(),Fe.strokeStyle="#ff766baa",Fe.stroke(),Fe.clip(),Fe.strokeStyle="#ff887757",l(0,0,r*.5),Fe.stroke(),Fe.fillStyle="#ff786128",Fe.beginPath(),Fe.moveTo(0,0);const u=Math.atan(e.aspect*Math.tan(e.fov*Math.PI/360));if(Fe.arc(0,0,r,-Math.PI/2-u,-Math.PI/2+u),Fe.closePath(),Fe.fill(),s*Ls<is){const[h,f]=c($c);l(h*r/is,f*r/is,r*s*Ls/is),Fe.strokeStyle="#ff6246",Fe.stroke()}for(const h of i){const[f,d]=c(h.e.p),g=r/Math.max(is,Math.hypot(f,d)+2),b=f*g,m=d*g;Fe.fillStyle=h.color,h.e.drone?(l(b,m,3),Fe.fill()):Fe.fillRect(b-3,m-3,6,6),h===i[0]&&(l(b,m,6),Fe.strokeStyle="#fff",Fe.stroke())}Fe.fillStyle="white",Fe.beginPath(),Fe.moveTo(0,-5),Fe.lineTo(3,3),Fe.lineTo(-3,3),Fe.fill(),Fe.restore()}function jM(i,e,t,n,s,r,o=0){const a=s-Nc,c=a<Zl,u=(r.using?"LB / L1":matchMedia("(pointer:coarse)").matches?"◎":"Q")+"  PULSE"+(a<_c?"  "+Math.ceil(_c-a)+"s":"");if(Mn("scan").textContent!==u&&(Mn("scan").textContent=u),Mn("scan").classList.toggle("charging",a<_c),Ds.hidden=Mn("intel").hidden=!c,Er.scan.value=c?Math.min(1,(Zl-a)*3):0,!c)return;const h=innerWidth,f=innerHeight;(Ds.width!==h||Ds.height!==f)&&(Ds.width=h,Ds.height=f),Fe.clearRect(0,0,h,f),Fe.shadowColor="#160000",Fe.shadowBlur=4,Er.reach.value=a*Ls,Er.depthFrame.value=t.depthTexture,Er.unproject.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),sh.setSize(Math.ceil(t.width*.7),Math.ceil(t.height*.7)),rh.clear();const d=[];for(const[M,y]of n.entries()){if(!y.hp)continue;const D=y.g.getWorldPosition(new C);if(y.drone||(D.y+=.93),a<=is/Ls+.09&&D.distanceTo($c)<=Math.min(is,a*Ls)&&Uc.add(y),!Uc.has(y))continue;GM(y);const N=y.p.distanceTo(e.position),[O,I]=Vd(D.clone(),e,h,f),G=O<8||O>h-8||I<8||I>f-8,L=Math.min(f*.33,Math.max(11,Math.abs(I-Vd(D.add(new C(0,1,0)),e,h,f)[1]))),V=y.g.visible&&y.alert,H=V?y.timer+Math.max(0,y.flinch)<.86?"IMMINENT":"HIGH":N>(y.drone?13:16)?"OUT OF RANGE":"OBSTRUCTED",ne=V?"#ff5038":"#ffca60",oe=(y.drone?"D":"S")+String(M+1).padStart(2,"0");d.push({x:O,y:I,off:G,e:y,id:oe,dist:N,danger:V,threat:H,color:ne,half:Math.max(10,L*(y.drone?.87:.43)),height:Math.max(9,L*(y.drone?.36:1.06)),rank:G?h+f+N:Math.hypot(O-h/2,I-f/2)})}i.setRenderTarget(sh),i.render(rh,e),d.sort((M,y)=>M.rank-y.rank);const g=d[0];for(const M of d)VM(M,M===g,h,f);WM(d,e,h,f,a);const b=a*Ls<is,m=Mn("intel");m.style.borderColor=g?.color||"#ff4631";const p=(b?"SWEEP  "+Math.round(a*Ls)+" M":"TRACKING  "+d.length)+"   //   "+Math.ceil(Zl-a)+"s";if(Mn("feed").textContent=p,Mn("stats").hidden=!g,Mn("unit").textContent=g?g.id+"  "+(g.e.drone?"SENTINEL":"CYBER GUARD"):b?"Scanning…":"No contacts",!g)return;const{e:x,dist:v,danger:_,threat:S,color:T}=g;Mn("risk").style.color=T,Mn("risk").textContent="THREAT  /  "+S,Mn("readings").textContent="HP "+x.hp+"/"+(x.drone?2:3)+"   DMG "+(x.drone?6:9)+"   "+v.toFixed(1)+" M";const R=Math.max(0,x.timer)+Math.max(0,x.flinch),A=R+3*Math.min(R,o*.25);Mn("status").textContent=g.off?"TURN TO TARGET":_?"FIRE IN  "+A.toFixed(1)+" s":"NO FIRING LINE"}const Gn=2567993,Wd=9675693,XM=16744482;function ef(i,e,t,n,s,r){const o=new pe(e,t);return i.add(o),o.position.set(n,s,r),o}function oh(i,e,t,n,s,r,o){return ef(i,new Vs(s,r,7,56),new Ve({color:o}),e,t,n)}function ym(i,e,t,n,s,r,o){return ef(i,new kt(s,s,r,32),new st({color:o,metalness:.45,roughness:.31}),e,t,n)}function qM(i){const e=Ws.ReflectorShader,t=new Ws(new St(16,12),{textureWidth:432,textureHeight:256,multisample:0,shader:{...e,fragmentShader:e.fragmentShader.replace(/vec4 base =[^]*?1\.0 \);/,`
 vec2 uv=vUv.xy/vUv.w;
 vec3 reflection=.4*texture2D(tDiffuse,uv).rgb;
 for(int j=1;j<=3;j++){
 vec2 delta=vec2(.001,.004)*float(j);
 reflection+=.1*(texture2D(tDiffuse,uv+delta).rgb+texture2D(tDiffuse,uv-delta).rgb);
 }
 gl_FragColor=vec4(reflection,.265);`)}});t.material.transparent=!0,t.material.depthWrite=!1,t.rotation.x=-Math.PI/2,t.position.y=.005,i.add(t)}function KM(i,e,t,n,s,r){const o=ym(i,e,t+.081,n,.31,.16,Gn),a=new ct;o.add(a),a.position.y=.17,tn(a,(u,h,f)=>{u(.26,.43,0,.28,1,.32,s,-.52),u(.29,.41,.16,.11,.65,.023,Gn,-.52);for(let[d,g]of[[0,0],[.51,.87]])h(d,g,0,.43,.49,Gn),h(d,g,.25,.31,.035,Wd),h(d,g,.274,.18,.02,Gn);f([[-.13,.03,0],[-.1,.69,0],[.42,1.11,0],[.63,.93,0]],.045,Gn)});const c=new ct;a.add(c),c.position.set(.51,.87,0),tn(c,(u,h,f)=>{u(.47,0,0,.87,.21,.24,s),u(.92,-.096,0,.19,.42,.19,Wd),u(.92,-.315,0,.083,.16,.08,Gn);for(let d of[-1,1])u(.92+d*.094,-.404,0,.046,.19,.074,Gn,d*.29);f([[0,.14,0],[.32,.26,0],[.78,.22,0],[.92,.06,0]],.027,Gn)});const l=yt(c,.92,-.51,0,.58,.58,9236479);r.push(u=>{o.rotation.y=(e>0?Math.PI:0)+.36*Math.sin(u+e),a.rotation.z=.23*Math.cos(u*1.3+n),c.rotation.z=.24*Math.sin(u*1.8+e)-.21,l.material.opacity=Math.max(0,Math.sin(3*u+e))*(.68+.3*Math.sin(u*59))})}function YM(i,e,t,n,s,r,o,a){const c=Math.min(n,s)*.48;for(let f of[.24,r-.24]){ym(i,e,f,t,c,.48,Gn);for(let d of[-1,1])oh(i,e,f+.138*d,t,c,.024,o).rotation.x=Math.PI/2}const l=new oi({color:6938111,transparent:!0,opacity:.28,roughness:.14,metalness:.17,depthWrite:!1,side:Ut});ef(i,new kt(c*.94,c*.94,r-.96,36,1,!0),l,e,r/2,t);const u=new ct;i.add(u),u.position.set(e,r/2,t),tn(u,(f,d,g)=>{for(let b of[-1,1])f(b*c*.92,0,0,.09,r-.9,.19,Gn),f(b*c*.86,0,.112,.032,r-.9,.032,o,0,!0),g([[b*.17,.33,0],[b*.37,-.29,.07],[b*.25,-.94,0],[b*.25,-1.3,0]],.032,Gn);for(let b=0;b<10;b++)f(0,b*.156-.68,0,.36+.11*Math.sin(b*.58),.124,.31,Gn,b*.08),d(0,b*.156-.68,.163,.063,.02,o,!0)});const h=oh(i,e,1,t,c*.98,.014,12779519);h.rotation.x=Math.PI/2,yt(i,e,r-.55,t,1.44,1.45,o),a.push(f=>{h.position.y=r/2+(r/2-.6)*Math.sin(f+e),u.rotation.y=.41*Math.sin(f+t)})}function JM(i,e,t,n,s,r){const o=new ct;i.add(o),o.position.set(e,t,n);const a=[];tn(o,(l,u,h)=>{for(let f of[-1,1]){const d=[];for(let g=0;g<36;g++){const b=g*.29,m=f*.42,p=[m*Math.cos(b),g*.054,m*Math.sin(b)];d.push(p),a.push(...p),g%2===0&&h([[0,p[1],0],p],.006,9416447,!0)}h(d,.015,f===1?s:6679295,!0)}});const c=new pt;c.setAttribute("position",new ze(a,3)),o.add(new qc(c,new fa({color:16777215,size:.059}))),r.push(l=>o.rotation.y=l*.78)}function ZM(i,e,t,n,s){const r=[],o=t.color;qM(e);for(let[u,h,f,d,g]of t.props){i===2&&(s.push(new dn(new bt(u-f/2,0,h-d/2),new bt(u+f/2,g,h+d/2))),YM(e,u,h,f,d,g,o,r)),(i===1||i===3)&&g<1.7&&KM(e,u+Math.sign(u)*f*.28,g,h,i===1?XM:12464690,r),i===4&&g<1.6&&JM(e,u,g+.18,h,o,r);for(let b of[-1,1])n(u+b*(f*.5+.07),.016,h,.028,.012,d+.18,o,-1,!0),n(u,.016,h+b*(d*.5+.07),f+.16,.012,.028,o,-1,!0)}if(i===5)for(let u=0;u<3;u++){const h=oh(e,0,1.58,-5.19,.64+.15*u,.014,u===1?16761447:o);tn(h,f=>{for(let d=0;d<24;d++){const g=d*Math.PI/12,b=.64+.15*u;f(Math.cos(g)*b,Math.sin(g)*b,0,d%3?.047:.12,.018,.026,16768920,g,!0)}}),r.push(f=>{h.rotation.z=f*(u%2?-.36:.28),h.rotation.y=Math.sin(f+u)*.27})}const a=new Float32Array(900);for(let u=0;u<a.length;u+=3)a[u]=Math.random()*9-4.5,a[u+1]=Math.random()*4,a[u+2]=Math.random()*11-5.5;const c=new pt;c.setAttribute("position",new Kt(a,3));const l=new qc(c,new fa({size:1.3,sizeAttenuation:!1,color:o,transparent:!0,opacity:.68,depthWrite:!1}));return e.add(l),u=>{l.position.y=.16*Math.cos(u),l.position.x=.21*Math.sin(.7*u),r.forEach(h=>h(u))}}const Dr=[{name:"Ground",exit:[2,-39.8],bots:[[-2,-14],[1,-30],[1,99],[-1,70],[1,48],[-1,18]]},{name:"Fabrication",jp:"製造",color:16749881,exit:[3,-5.5],guards:[[-3,-3.5],[2.4,-2.8]],bots:[[.1,2.45],[2,-2.15]],props:[[-1.82,1.5,2.64,1.4,1.2],[2.67,2.37,1.5,.89,2.64],[1.9,-.66,3.5,1.7,1.48],[-.96,-2.7,1.48,1.7,2.9]]},{name:"Cryogenics",jp:"冷却",color:5499647,exit:[-3,-5.5],guards:[[-2,-3.8],[3.5,-3.6]],bots:[[0,1.25],[2.15,-3.6]],props:[[-2.45,1.8,1.55,1.55,3.25],[2.45,1.8,1.55,1.55,3.25],[0,-1.7,2,2,3.45],[3,-1,1.35,1.35,3.25]]},{name:"Robotics",jp:"機械",color:16729143,exit:[2.85,-5.5],guards:[[-3.6,0],[1,-3.45],[3.52,-1.32]],bots:[[-2.2,-3.85],[.12,2.88]],props:[[-1.91,1.6,2.04,1.1,1.18],[1.91,1.6,2.04,1.1,1.18],[-1.7,-1.28,1.42,2.4,2.52],[2,-1.2,1.38,2.11,2.52]]},{name:"Neural link",jp:"神経",color:14121727,exit:[-2.95,-5.5],guards:[[-3.5,-2.7],[1.9,-3.7],[3.68,.22]],bots:[[-1.5,3.18],[1.65,-2.45]],props:[[-2.74,1.4,3.8,1,2.25],[1.69,-.8,4,1,1.25],[-.42,-3.3,1.25,1.25,3]]},{name:"Server vault",jp:"金庫",color:5570506,exit:[0,-4.85],guards:[[-3.62,-3.9],[0,-2.38],[3.6,-3.7]],bots:[[0,1.45],[2.55,-3.95]],props:[[-2.72,1.85,1.21,2,3.06],[2.72,1.85,1.21,2,3.06],[-2,-1.64,1.21,2,3.06],[2,-1.64,1.21,2,3.06],[0,.72,1.9,.72,1.07]]}],Mm=new no().load(dm);Mm.colorSpace=Rt;const QM=new en,In=2370096,Cn=15068393,$l=16761945;function $M(i){const e=Dr[i],t=e.color,n=new ua,s=new ct,r=[];s.position.y=5*i,n.add(s),n.background=new Ne(1054761),n.fog=new jc(1517624,.026),n.add(new im(14675711,6706532,1.08));const o={value:0},a=new fn({uniforms:{sky:{value:Mm},t:o},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D sky;uniform float t;
 void main(){
 vec2 grid=v*vec2(164.,6.);
 float seed=fract(sin(floor(grid.x)*37.56)*893.03);
 grid.y+=t*(.35+seed*.88)+seed*9.;
 vec2 q=fract(grid)-.5;
 float drip=step(.47,seed)*(1.-smoothstep(.04,.2,abs(q.x)))*(1.-smoothstep(.005,.32,abs(q.y-.15)));
 vec3 city=texture2D(sky,v+drip*vec2(.003,-.007)).rgb;
 gl_FragColor=vec4(city*vec3(.35,.52,.64)+drip*vec3(.08,.13,.15),1.);
 }`}),c=new Map;function l(m,p,x,v,_,S,T,R=-1,A=!1){const M=[T,R,A].join("/");c.has(M)||c.set(M,{color:T,tex:R,lit:A,items:[]}),c.get(M).items.push(new ke().makeScale(v,_,S).setPosition(m,p,x))}function u(m,p,x,v,_,S){l(m,_/2,p,x,_,v,Cn,S),r.push(new dn(new bt(m-x/2,0,p-v/2),new bt(m+x/2,_,p+v/2)))}function h(m,p,x,v,_,S,T){const R=document.createElement("canvas");R.width=896,R.height=224;const A=R.getContext("2d");A.fillStyle="#071016",A.fillRect(0,0,896,224),A.fillStyle=A.strokeStyle="#"+T.toString(16).padStart(6,"0"),A.lineWidth=9,A.strokeRect(6,6,884,212),A.font="bold 132px sans-serif",A.textAlign="center",A.fillText(S,448,161,830);const M=new Wi(R);M.colorSpace=Rt,M.anisotropy=4;const y=new pe(new St(v,_),new Ve({map:M}));y.position.set(m,p,x),s.add(y)}for(let m=0;m<3;m++)for(let p=-1;p<4;p++){const x=(p-1)*3.2,v=(m-1)*4;l(x,-.075,v,3.2,.15,4,Cn,i===3?1:2),l(x,4.24,v,3.2,.18,4,Cn,1),m!==1&&l(x,2.05,m===0?-6.12:6.12,3.2,4.1,.24,Cn,p===1?7:4)}for(let m of[-1,1]){const p=new pe(new St(12,3.17),a);p.position.set(m*8.04,2.18,0),p.rotation.y=-m*Math.PI/2,s.add(p),l(8.1*m,.32,0,.24,.64,12,Cn,1),l(8.1*m,3.95,0,.24,.52,12,In),l(7.92*m,.68,0,.18,.054,12,t,-1,!0);for(let x=-6;x<=6;x+=2)l(7.98*m,2.09,x,.21,4.16,.16,In),l(7.89*m,2.88,x,.038,.71,.05,t,-1,!0);for(let x=0;x<3;x++)l(m*(6.98+x*.25),3.85,0,.17,.19,12,x===0?t:Cn,5),l(m*2.26,3.96,-4+x*4,.52,.21,3.52,In),l(m*2.26,3.84,-4+x*4,.33,.043,3.2,x===1?Cn:t,-1,!0);for(let x=-5;x<=5;x+=2){l(m*7.94,.33,x,.1,.44,1.74,Cn,5);for(let v=0;v<5;v++)l(m*7.876,.21+v*.058,x,.021,.029,1.33,In);l(m*7.855,.51,x+.69,.035,.034,.18,t,-1,!0),l(m*7.11,3.78,x,.91,.28,.14,Cn,5);for(let v=0;v<3;v++)l(m*4.02,.022,x+v*.15,.19,.01,.057,16760421)}l(m*7.38,.013,0,.065,.016,11.8,t,-1,!0)}for(let m of[-4,0,4]){const p=new qs(m===0?16774626:t,m===0?25:46,8);p.position.set(m/3,3.4,m),s.add(p),l(0,4.01,m,16,.13,.2,In)}const[f,d]=e.exit;if(h(i===5?0:-f*.56,3.53,-5.95,4.7,.87,i+"F   "+e.name.toUpperCase(),t),i<5){l(f,1.65,-5.892,2.46,3.3,.19,Cn,5);for(let m of[-1,1])l(f+m*.57,1.54,-5.77,1.1,3,.11,Cn,1),l(f+m*1.22,1.58,-5.64,.068,3.17,.12,t,-1,!0);h(f,3.36,-5.72,2.56,.59,"↑  LIFT   "+(i+1)+"F",Cn),h(f,1.65,-5.69,1.16,.42,"↑   上へ",t),yt(s,f,3.09,-5.57,3.8,1.8,t)}else u(0,d,1.49,1.28,1.03,7),l(0,1.06,d,1.54,.055,1.33,$l,-1,!0),h(0,2.85,-5.9,2.52,.62,"K-09  CORE",$l);for(let m of[-1,1])l(m*4.51,2,-5.89,.22,3.92,.22,Cn,5),h(m*3.98,2.81,-5.74,1.09,.43,"0"+i+" / "+e.jp,t);fm(s,r,i,t,l);const g=ZM(i,s,e,l,r),b=[];for(const[m,p,x,v,_]of e.props)if(i!==2)if(u(m,p,x,v,_,i===5?3:i===1?7:i===4?5:1),l(m,_-.09,p,x+.02,.051,v+.02,t,-1,!0),l(m,.152,p,x+.035,.22,v+.035,In),i===3&&_>2){const S=new ct;S.position.set(m,_+.32,p),s.add(S),b.push(S),tn(S,(T,R)=>{T(0,0,0,.56,.55,.54,4607316);for(let A of[-1,1])T(A*.39,.04,0,.21,.37,.38,In);R(0,0,.277,.23,.044,t,!0)})}else if(i===4)for(let S=0;S<9;S++)l(m+x*(S-4)/10,_*.52,p+v*.5+.018,.035,_*(.23+.37*Math.abs(Math.sin(S))),.042,t,-1,!0);else if(i===5)for(let S=1;S<=8;S++)l(m-.27*x,S*_/10,p+v*.5+.012,.17,.029,.033,S%3?t:$l,-1,!0);else for(let S=0;S<6;S++)l(m+x*(S-2.5)/7,_+.012,p,.09,.025,v*.91,In);for(const{items:m,tex:p,color:x,lit:v}of c.values()){const _=v?new Ve({color:x}):new st({color:x,map:Dc[p]||null,bumpMap:Dc[p]||null,bumpScale:.011,metalness:.23,roughness:.52}),S=new ha(QM,_,m.length);m.forEach((T,R)=>S.setMatrixAt(R,T)),s.add(S)}return{world:n,root:s,walls:r,update(m){o.value=m,g(m),b.forEach((p,x)=>p.rotation.y=m*(x%2?1:-1))}}}function e2(){const i=new ct,e=[];tn(i,(s,r,o)=>{s(0,0,0,.58,.322,.5,In),s(0,.151,0,.42,.091,.4,9936288),s(0,-.12,.06,.43,.11,.46,527121),r(0,0,.248,.24,.08,8951195),r(0,0,.299,.183,.064,526346),r(0,0,.341,.118,.043,16730136,!0);for(let a of[-1,1]){for(let c=0;c<4;c++)s(a*.215,.073-.04*c,.255,.108,.016,.018,593172);s(a*.277,.002,.116,.071,.279,.272,8885143,a*.14),r(a*.249,-.089,.267,.067,.035,In),r(a*.249,-.089,.29,.033,.012,16760675,!0),s(a*.174,.182,-.115,.019,.188,.02,In,-a*.23),o([[.16*a,.146,0],[.27*a,.177,-.044],[.36*a,.078,-.02]],.012,10038291),s(.32*a,.046,0,.26,.102,.15,7370362),s(.21*a,.054,.257,.095,.022,.04,16746033,0,!0)}});for(let s of[-1,1]){const r=new pe(new Vs(.216,.046,8,22),new st({color:6515063}));r.rotation.x=Math.PI/2,r.position.set(.502*s,.072,0),i.add(r);const o=new ct;r.add(o),e.push(o),tn(o,(a,c)=>{c(0,0,0,.11,.071,In);for(let l=0;l<3;l++)a(0,0,0,.39,.031,.018,1382428,l*Math.PI/3)})}const t=new ct;i.add(t),t.position.set(0,-.182,.15),tn(t,(s,r,o)=>{s(0,0,0,.238,.129,.171,In),r(0,0,.092,.122,.061,11253427),r(0,0,.13,.093,.021,857629),r(0,0,.144,.052,.012,8781820,!0);for(let a of[-1,1])r(.088*a,0,.091,.032,.024,16490819,!0),s(.112*a,.022,0,.032,.142,.128,8540741)}),tn(i,(s,r,o)=>{for(let a of[-1,1]){for(let c=0;c<6;c++){const l=c*Math.PI/3;s(.502*a+.215*Math.cos(l),.091,.215*Math.sin(l),.041,.085,.04,2172979)}s(.502*a,.073,.214,.109,.034,.048,a>0?9633791:16727839,0,!0),o([[.121*a,-.08,-.167],[.26*a,-.194,-.078],[.39*a,.028,.076]],.014,11618850),s(.34*a,.104,-.16,.057,.27,.17,4344149,-a*.51),s(.392*a,.207,-.069,.05,.039,.023,16737060,-a*.51,!0)}for(let a=0;a<12;a++){const c=a*Math.PI/6;s(.11*Math.cos(c),.11*Math.sin(c),.294,.026,.011,.018,a%3?2633268:16757326,c,a%3===0)}});const n=yt(i,0,0,.377,.9,.9,16729368);return{g:i,p:i.position,drone:!0,pods:e,aura:n,optic:t}}function t2(i,e,t,n,s){i.patrol||(i.p.y=2.47+.29*Math.sin(2.95*t+i.phase)+.13*Math.cos(t*5+i.phase)),i.optic.rotation.set(.21+.18*Math.cos(t*4),.56*Math.sin(t*3+i.phase),-i.bank),i.g.rotation.set(.135*Math.sin(t*3)+.26*Math.max(0,i.flinch/.16),Math.atan2(e.x-i.p.x,e.z-i.p.z),i.bank+.095*Math.sin(t*3+i.phase),"YXZ"),i.pods.forEach((r,o)=>{r.parent.rotation.x=Math.PI/2+.16*Math.sin(t*5+o),r.rotation.z+=n*(o?38:-38)}),i.aura.material.color.set(i.flinch>0?16777215:16728596),i.aura.scale.setScalar(s&&i.timer<.75?1.63:.57),i.flinch-=n}const{damp:br,clamp:tc,smoothstep:Mo}=Ht,tf=.96,{sin:nc,cos:n2}=Math;function i2(i,e,t){const n=new ct;i.add(n),t(n);let s=0,r=0,o=0,a=0,c=0,l=0,u=0,h=0,f=0;return({dt:d,t:g,p:b,yaw:m,pitch:p,aim:x,run:v,advance:_,strafe:S,loading:T,kick:R,damage:A,shake:M})=>{g<=d+1e-5&&(s=r=o=a=c=l=u=0,h=m,f=p);const y=_/d;s=br(s,tc(y/3,0,1),13,d),r=br(r,v&&!x&&y>5?1:0,10,d),o=br(o,x&&!T?1:0,18,d),c=br(c,tc(S,-1,1),9,d),a+=_*(1.97-.43*r),l=br(l,tc((m-h)/d,-3,3),9,d),u=br(u,tc((p-f)/d,-3,3),9,d),h=m,f=p;const D=s*(1-.71*o),N=nc(g*2.04),O=-n2(a*2)*D,I=D*nc(a),G=A*M,L=1-T/tf,V=Mo(L,0,.27)*(1-Mo(L,.72,1)),H=Mo(L,.13,.45)*(1-Mo(L,.55,.86)),ne=1-Mo(g,0,.65);b.y=1.57+M*(O*(.021+r*.014)+N*.006),e.rotation.set(p+M*(.012*R+.0035*O)+G*.017,m,M*(.013*I-.023*c)+G*.026*nc(g*35),"YXZ"),e.fov=77-25*o+4*r,e.updateProjectionMatrix();const oe=M*(1-.9*o);i.position.set(.15-.153*o+oe*(.017*I+.009*l)-.057*V-.047*r,-.226+.073*o+oe*(.011*O+.006*u+.003*N)-.046*r-.26*ne+.013*V,-.53+.2*o+R*.043+.048*V+.022*r+.009*D*nc(a*2)),i.rotation.set(.045+.109*R-.34*V-.27*r-.5*ne+oe*.022*O,.07-.05*o+.42*r+.23*V+oe*.016*l,-.05+.038*o-.52*V-.28*r+oe*(.036*I-.025*c)),n.position.set(-.012*H,-.085*H,.17*H),n.rotation.set(.12*H,.05*H,.08*H)}}function s2(){const i=new ct;tn(i,n=>{for(let s=-2;s<=2;s++){const r=s*10.3;n(r,0,0,10,2.63,2.46,5464693),n(r,.21,0,10.04,1.54,2.51,857632),n(r,-.75,0,10.02,.105,2.55,16732448,0,!0);for(let o=-3;o<4;o++)n(r+o*1.32,.18,0,1.12,1.08,2.53,10342866,0,!0),n(r+o*1.32,.19,0,.068,1.12,2.56,2304564),(s+o)%3&&n(r+o*1.32-.27,-.18,1.29,.28,.47,.072,2241081)}}),we.add(i);const e=yt(i,25.22,-.71,1.37,2,2,16723991),t=[-1,1].map(()=>{const n=new qs(16742722,48,9);return we.add(n),n});return(n,s)=>{i.position.set(21+(n*12+25)%102-51,9.21,70),i.visible=Math.abs(s-70)<60,e.material.opacity=.8+.17*Math.sin(n*5),t.forEach((r,o)=>{r.position.set(ot(s-5)+(o?6.3:-6.3),2.39,Math.max(22,s-5)),r.color.set(o?5827839:16734252),r.intensity=54*Ht.smoothstep(s,22,30)})}}class r2 extends to{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new u2(t)}),this.register(function(t){return new h2(t)}),this.register(function(t){return new v2(t)}),this.register(function(t){return new y2(t)}),this.register(function(t){return new M2(t)}),this.register(function(t){return new d2(t)}),this.register(function(t){return new p2(t)}),this.register(function(t){return new m2(t)}),this.register(function(t){return new g2(t)}),this.register(function(t){return new l2(t)}),this.register(function(t){return new b2(t)}),this.register(function(t){return new f2(t)}),this.register(function(t){return new _2(t)}),this.register(function(t){return new x2(t)}),this.register(function(t){return new a2(t)}),this.register(function(t){return new S2(t)}),this.register(function(t){return new w2(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Oo.extractUrlBase(e);o=Oo.resolveURL(l,this.path)}else o=Oo.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new nm(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Sm){try{o[at.KHR_BINARY_GLTF]=new T2(e)}catch(h){s&&s(h);return}r=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new k2(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case at.KHR_MATERIALS_UNLIT:o[h]=new c2;break;case at.KHR_DRACO_MESH_COMPRESSION:o[h]=new E2(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[h]=new A2;break;case at.KHR_MESH_QUANTIZATION:o[h]=new R2;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function o2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class a2{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new Ne(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],_n);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new rm(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new qs(u),l.distance=h;break;case"spot":l=new sm(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),hi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class c2{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Ve}extendParams(e,t,n){const s=[];e.color=new Ne(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],_n),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(s)}}class l2{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class u2{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(a,a)}return Promise.all(r)}}class h2{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class f2{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class d2{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],_n)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Rt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class p2{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class m2{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],_n),Promise.all(r)}}class g2{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class b2{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],_n),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Rt)),Promise.all(r)}}class x2{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class _2{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class v2{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class y2{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class M2{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class S2{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}}class w2{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Hn.TRIANGLES&&l.mode!==Hn.TRIANGLE_STRIP&&l.mode!==Hn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(const g of h){const b=new ke,m=new C,p=new on,x=new C(1,1,1),v=new ha(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&x.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,b.compose(m,p,x));for(const _ in c)if(_==="_COLOR_0"){const S=c[_];v.instanceColor=new Zu(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Ot.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const Sm="glTF",So=12,jd={JSON:1313821514,BIN:5130562};class T2{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,So),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-So,r=new DataView(e,So);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===jd.JSON){const l=new Uint8Array(e,So+o,a);this.content=n.decode(l)}else if(c===jd.BIN){const l=So+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class E2{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=ah[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=ah[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],d=Ur[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(const g in d.attributes){const b=d.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}h(d)},a,l,_n,f)})})}}class A2{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class R2{constructor(){this.name=at.KHR_MESH_QUANTIZATION}}class wm extends ma{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,b=g-l,m=-2*d+3*f,p=d-f,x=1-m,v=p-f+h;for(let _=0;_!==a;_++){const S=o[b+_+a],T=o[b+_+c]*u,R=o[g+_+a],A=o[g+_]*u;r[_]=x*S+v*T+m*R+p*A}return r}}const C2=new on;class P2 extends wm{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return C2.fromArray(r).normalize().toArray(r),r}}const Hn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xd={9728:xn,9729:wn,9984:xp,9985:lc,9986:Ro,9987:xi},qd={33071:os,33648:Tc,10497:hs},eu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},I2={CUBICSPLINE:void 0,LINEAR:Yo,STEP:Ko},tu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function L2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new st({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vi})),i.DefaultMaterial}function Ss(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function D2(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function U2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function N2(i){let e;const t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nu(t.attributes):e=i.indices+":"+nu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+nu(i.targets[n]);return e}function nu(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ch(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function F2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const O2=new ke;class k2{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new o2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new no(this.options.manager):this.textureLoader=new Bb(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ss(r,a,s),hi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Oo.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=eu[s.type],a=Ur[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Kt(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=eu[s.type],l=Ur[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let b,m;if(d&&d!==h){const p=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let v=t.cache.get(x);v||(b=new l(a,p*d,s.count*d/u),v=new Bp(b,d/u),t.cache.add(x,v)),m=new Qo(v,c,f%d/u,g)}else a===null?b=new l(s.count*c):b=new l(a,f,s.count*c),m=new Kt(b,c,g);if(s.sparse!==void 0){const p=eu.SCALAR,x=Ur[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,S=new x(o[1],v,s.sparse.count*p),T=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new Kt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,A=S.length;R<A;R++){const M=S[R];if(m.setX(M,T[R*c]),c>=2&&m.setY(M,T[R*c+1]),c>=3&&m.setZ(M,T[R*c+2]),c>=4&&m.setW(M,T[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Xd[f.magFilter]||wn,u.minFilter=Xd[f.minFilter]||xi,u.wrapS=qd[f.wrapS]||hs,u.wrapT=qd[f.wrapT]||hs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==xn&&u.minFilter!==wn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(b){const m=new qt(b);m.needsUpdate=!0,f(m)}),t.load(Oo.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),hi(h,o),h.userData.mimeType=o.mimeType||F2(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new fa,ri.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Dh,ri.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return st}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){const h=s[at.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Ne(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],_n),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Rt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ut);const u=r.alphaMode||tu.OPAQUE;if(u===tu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===tu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ve&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ve&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ve){const h=r.emissiveFactor;a.emissive=new Ne().setRGB(h[0],h[1],h[2],_n)}return r.emissiveTexture!==void 0&&o!==Ve&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),hi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ss(s,h,r),h})}createUniqueName(e){const t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Kd(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=N2(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Kd(new pt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?L2(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){const b=u[d],m=o[d];let p;const x=l[d];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Bg(b,x):new pe(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Hn.TRIANGLE_STRIP?p.geometry=kd(p.geometry,Ep):m.mode===Hn.TRIANGLE_FAN&&(p.geometry=kd(p.geometry,Yu));else if(m.mode===Hn.LINES)p=new Vp(b,x);else if(m.mode===Hn.LINE_STRIP)p=new Uh(b,x);else if(m.mode===Hn.LINE_LOOP)p=new jg(b,x);else if(m.mode===Hn.POINTS)p=new qc(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&U2(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),hi(p,r),m.extensions&&Ss(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Ss(s,h[0],r),h[0];const f=new ct;r.extensions&&Ss(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(Ht.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new qh(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const f=new ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ih(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const d=s.channels[h],g=s.samplers[d.sampler],b=d.target,m=b.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],g=h[2],b=h[3],m=h[4],p=[];for(let v=0,_=f.length;v<_;v++){const S=f[v],T=d[v],R=g[v],A=b[v],M=m[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const y=n._createAnimationTracks(S,T,R,A,M);if(y)for(let D=0;D<y.length;D++)p.push(y[D])}const x=new th(r,void 0,p);return hi(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,O2)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Hp:l.length>1?u=new ct:l.length===1?u=l[0]:u=new Ot,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),hi(u,r),r.extensions&&Ss(n,u,r),r.matrix!==void 0){const h=new ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new ct;n.name&&(r.name=s.createUniqueName(n.name)),hi(r,n),n.extensions&&Ss(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[f,d]of s.associations)(f instanceof ri||f instanceof qt)&&h.set(f,d);return u.traverse(f=>{const d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];Zi[r.path]===Zi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Zi[r.path]){case Zi.weights:l=jr;break;case Zi.rotation:l=Xr;break;case Zi.translation:case Zi.scale:l=qr;break;default:n.itemSize===1?l=jr:l=qr;break}const u=s.interpolation!==void 0?I2[s.interpolation]:Yo,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const g=new l(c[f]+"."+Zi[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ch(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Xr?P2:wm;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function B2(i,e,t){const n=e.attributes,s=new dn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){const u=ch(Ur[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new C,c=new C;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const b=ch(Ur[f.componentType]);c.multiplyScalar(b)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Ei;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Kd(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=ah[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ht.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),hi(i,e),B2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?D2(i,e.targets,t):i})}var z2=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?a(e):a(i),r,o=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function a(p){for(var x=new Uint8Array(p.length),v=0;v<p.length;++v){var _=p.charCodeAt(v);x[v]=_>96?_-97:_>64?_-39:_+4}for(var S=0,v=0;v<p.length;++v)x[S++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,S)}function c(p,x,v,_,S,T,R){var A=p.exports.sbrk,M=_+3&-4,y=A(M*S),D=A(T.length),N=new Uint8Array(p.exports.memory.buffer);N.set(T,D);var O=x(y,_,S,D,T.length);if(O==0&&R&&R(y,M,S),v.set(N.subarray(y,y+_*S)),A(y-A(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(v){var _=v.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),v=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(v),S=h.length;S<p;++S)h[S]=d(_);for(var S=p;S<h.length;++S)h[S].object.postMessage({});h.length=p,URL.revokeObjectURL(_)}function b(p,x,v,_,S){for(var T=h[0],R=1;R<h.length;++R)h[R].pending<T.pending&&(T=h[R]);return new Promise(function(A,M){var y=new Uint8Array(v),D=++f;T.pending+=p,T.requests[D]={resolve:A,reject:M},T.object.postMessage({id:D,count:p,size:x,source:y,mode:_,filter:S},[y.buffer])})}function m(p){var x=p.data;if(!x.id)return self.close();self.ready.then(function(v){try{var _=new Uint8Array(x.count*x.size);c(v,v.exports[x.mode],_,x.count,x.size,x.source,v.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:x.id,count:x.count,action:"reject",value:S})}})}return{ready:o,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,v,_,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,v,_,r.exports[l[S]])},decodeIndexBuffer:function(p,x,v,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,v,_)},decodeIndexSequence:function(p,x,v,_){c(r,r.exports.meshopt_decodeIndexSequence,p,x,v,_)},decodeGltfBuffer:function(p,x,v,_,S,T){c(r,r.exports[u[S]],p,x,v,_,r.exports[l[T]])},decodeGltfBufferAsync:function(p,x,v,_,S){return h.length>0?b(p,x,v,u[_],l[S]):o.then(function(){var T=new Uint8Array(p*x);return c(r,r.exports[u[_]],T,p,x,v,r.exports[l[S]]),T})}}})();function H2(i){const e=new Map,t=new Map,n=i.clone();return Tm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Tm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Tm(i.children[n],e.children[n],t)}const G2=""+new URL("people-DZ_dsWOk.glb",import.meta.url).href,yi=C,Em={value:0},Am=new st({vertexColors:!0,roughness:.7,metalness:0});Am.onBeforeCompile=i=>{i.uniforms.time=Em,i.vertexShader=`varying vec2 vFlag;
`+i.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vFlag=uv;`),i.fragmentShader=`varying vec2 vFlag;
uniform float time;
`+i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.24,vFlag.y);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor=mix(metalnessFactor,.55,vFlag.y);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*vFlag.x*(2.4+.6*sin(time*3.1+vViewPosition.y*5.));`).replace("#include <opaque_fragment>",`
 // Wet edges catch the neon; chrome mirrors the sky glow and the street.
 float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 outgoingLight+=mix(vec3(.035,.06,.085),vec3(.42,.6,.78),vFlag.y)*rim;
 outgoingLight+=vFlag.y*mix(vec3(.05,.035,.06),vec3(.16,.2,.26),.5+.5*normal.y);
 outgoingLight+=diffuseColor.rgb*vec3(.045,.05,.07)*(1.-vFlag.y);   // the city's glow fills the shadows a little
 #include <opaque_fragment>`)};const vc={salaryman:{walk:["walkUmbrella","walkUmbrella","walkCarry","walkPhone"],stand:["phone","smoke","talk"],umbrella:"black",carry:"briefcase"},officeworker:{walk:["walkUmbrella","walkUmbrella","walkPhone"],stand:["phone","talk","idle"],umbrella:"clear"},student:{walk:["walkPhone","walk","walk"],stand:["lean","phone","lookUp"]},courier:{walk:["walk"],stand:["phone","idle"],pace:1.15},grandma:{walk:["walkUmbrella","walkCarry"],stand:["idle","lookUp"],umbrella:"plum",carry:"shopping",pace:.8},vendor:{walk:["walk"],stand:["cook"]},clubber:{walk:["walkPhone","walk","walkUmbrella"],stand:["smoke","talk","lean"],umbrella:"clear"},chromearm:{walk:["walk","walkCarry"],stand:["smoke","lean","talk"],carry:"toolcase"},visor:{walk:["walkUmbrella","walk"],stand:["lookUp","talk","idle"],umbrella:"neon"},bruiser:{walk:["walk"],stand:["smoke","lean","idle"]},netrunner:{walk:["walkPhone","walk"],stand:["lean","phone"]},executive:{walk:["walkUmbrella","walkPhone"],stand:["phone","talk"],umbrella:"neonAmber"}},yc=37,iu=122,Rm=46,V2=13,Yd=new st({color:2105894,roughness:.4,metalness:.6});function W2(i){const e=new ct,t=new pe(new Ti(.52,12,4,0,Math.PI*2,0,1.12),i==="clear"?new st({color:15004922,emissive:1451564,transparent:!0,opacity:.46,roughness:.06,depthWrite:!1,side:Ut}):new st({color:{black:1118742,plum:4856366,neon:790548,neonAmber:1183242}[i]||1579292,roughness:.3,side:Ut}));t.scale.y=.42,t.position.y=.86,e.add(t);const n=new pe(new kt(.008,.008,.92,5),i.startsWith("neon")?new Ve({color:i==="neon"?6288639:16758858}):Yd);if(n.position.y=.44,e.add(n),i==="clear"){const r=new pe(new Vs(.475,.006,4,24),new st({color:15791350,roughness:.3}));r.rotation.x=Math.PI/2,r.position.y=.995,e.add(r)}if(i.startsWith("neon")){const r=new pe(new Vs(.47,.007,4,24),new Ve({color:i==="neon"?6288639:16758858}));r.rotation.x=Math.PI/2,r.position.y=.995,e.add(r)}const s=new pe(new kt(.016,.016,.11,6),Yd);return s.position.y=-.02,e.add(s),we.add(e),e}const j2={briefcase:1839886,shopping:14999764,toolcase:9344926};function X2(i){const e={briefcase:[.42,.31,.09],shopping:[.3,.34,.15],toolcase:[.4,.22,.14]}[i],t=new pe(new en(...e),new st({color:j2[i],roughness:i==="shopping"?.85:.4,metalness:i==="toolcase"?.6:.1}));return t.geometry.translate(0,-e[1]/2-.04,0),we.add(t),t}function q2(){const i=new ct;i.add(new pe(new en(.072,.148,.009),new st({color:723982,roughness:.3})));const e=new pe(new St(.064,.138),new Ve({color:[10479871,16761056,14217408,16773848][Math.floor(Math.random()*4)]}));return e.position.z=.0048,i.add(e),we.add(i),i}function K2(){const i=new ct;i.add(new pe(new kt(.004,.004,.07,5).rotateX(Math.PI/2),new Ve({color:14210248})));const e=new pe(new Ti(.006,6,4),new Ve({color:16734746}));return e.position.z=.036,i.add(e),i.userData.tip=e,we.add(i),i}let su;function Y2(){if(!su){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,31);n.addColorStop(0,"rgba(0,0,0,.55)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),su=new Wi(e)}const i=new pe(new St(.9,.9),new Ve({map:su,transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.015,i}function J2(i,e){const t=ot(i)+e*5.15,n=new ct;n.position.set(t,0,i),n.rotation.y=-Math.PI/2;const s=new st({color:5911584,roughness:.7}),r=new st({color:1708560,roughness:.8}),o=(f,d,g,b,m)=>{const p=new pe(f,d);return p.position.set(g,b,m),n.add(p),p};o(new en(1.9,.95,.75),s,0,.475,0),o(new en(2.05,.06,.9),r,0,.98,-.04);for(const f of[-.95,.95])o(new en(.06,1.4,.06),s,f,1.7,.3);o(new en(2.2,.08,1.2),r,0,2.42,.1);const a=new st({color:9050650,roughness:.9,side:Ut});for(let f=0;f<5;f++)o(new St(.37,.42),a,-.8+f*.4,2.16,-.42);const c=new st({color:9080982,roughness:.35,metalness:.7});o(new kt(.2,.18,.24,12),c,-.45,1.13,.05),o(new kt(.16,.15,.2,12),c,.25,1.11,.05);for(const f of[-1.05,1.05]){const d=o(new Ti(.17,10,8),new Ve({color:16726562}),f,2,-.45);d.scale.y=1.3}yt(n,0,1.95,-.5,3.2,1.6,16730658).material.opacity=.32;const l=new qs(16742970,9,6);l.position.set(0,2,-.6),n.add(l);const u=[],h=new Ve({color:14212576,transparent:!0,opacity:.12,depthWrite:!1});for(let f=0;f<7;f++){const d=o(new St(.35,.35),h.clone(),-.45+f%2*.7,1.3,.05);d.userData.k=f/7,u.push(d)}for(const f of[-.5,.5])o(new kt(.16,.14,.6,10),r,f,.3,-.85);return we.add(n),Ks.push(new dn().setFromObject(n).expandByScalar(-.05)),{g:n,update(f,d){for(const g of u){const b=(g.userData.k+f*.25)%1;g.position.y=1.25+b*1.1,g.material.opacity=.14*(1-b),g.scale.setScalar(.6+b*1.4),g.quaternion.copy(d.quaternion)}},vendor:new yi(t+e*.6,0,i),customer:[new yi(t-e*.95,0,i-.5),new yi(t-e*.95,0,i+.5)],face:e>0?-Math.PI/2:Math.PI/2}}let lh=null;const ei=[],Ar=(i,e)=>{let t;return i.traverse(n=>{!t&&n.isBone&&(n.name===e||new RegExp("^"+e+"_\\d+$").test(n.name))&&(t=n)}),t};function Qi(i){const e=lh.scene.getObjectByName(i),t=H2(e);t.traverse(o=>{o.isMesh&&(o.material=Am,o.frustumCulled=!1)});const n=new $b(t),s={};for(const o of lh.animations)o.name.startsWith(i+"|")&&(s[o.name.split("|")[1]]=n.clipAction(o));const r={name:i,root:t,mixer:n,actions:s,cur:null,info:vc[i],hand:Ar(t,"hand_r"),handL:Ar(t,"hand_l"),head:Ar(t,"head"),finger:Ar(t,"index_02_r"),props:{}};return t.add(Y2()),we.add(t),r}function sa(i,e,t=.35,n=1){const s=i.actions[e]||i.actions.walk;s&&(s.timeScale=n,s!==i.cur&&(s.reset().play(),s.time=Math.random()*s.getClip().duration,i.cur&&i.cur.crossFadeTo(s,t,!1),i.cur=s,i.clip=e))}const Yr={};function Z2(i){const e=Qi(i);Yr[i]={};const t=[Ar(e.root,"foot_l"),Ar(e.root,"foot_r")],n=new yi;for(const s of["walk","walkPhone","walkUmbrella","walkCarry","run"]){const r=e.actions[s];if(!r)continue;r.reset().play();const o=r.getClip().duration,a=24;let c=null,l=0,u=0;for(let h=0;h<=a;h++){e.mixer.setTime(o*h/a),e.root.updateMatrixWorld(!0);const f=t.map(b=>b.getWorldPosition(n.set(0,0,0)).y),d=t.map(b=>b.getWorldPosition(n.set(0,0,0)).z),g=f[0]<f[1]?0:1;c&&c.low===g&&(l+=Math.abs(d[g]-c.z[g]),u+=o/a),c={low:g,z:d}}r.stop(),Yr[i][s]=u?l/u:1.2}we.remove(e.root)}function uh(i,e,t,n){for(const s of Ks)if(i>s.min.x-t&&i<s.max.x+t&&e>s.min.z-t&&e<s.max.z+t&&s.min.y<1.6)return!1;for(const s of ei)if(s!==n&&Math.hypot(s.root.position.x-i,s.root.position.z-e)<t+.32)return!1;return!0}function Jd(i,e,t,n){const s=i.info;i.mode="walk",i.dir=t,i.side=n,i.lane=4.4+Math.random()*1.9,i.lat=0,i.latGoal=0,i.z=e,i.clip=s.walk[Math.floor(Math.random()*s.walk.length)],i.pace=(s.pace||1)*(.92+Math.random()*.16),el(i),sa(i,i.clip,0,i.pace),i.speed=(Yr[i.name][i.clip]||1.2)*i.pace}function el(i){for(const n of Object.keys(i.props))i.props[n]&&(we.remove(i.props[n]),i.props[n]=null);const e=i.clip,t=i.info;e==="walkUmbrella"&&(i.props.umbrella=W2(t.umbrella||"black")),e==="walkCarry"&&(i.props.carry=X2(t.carry||"briefcase")),(e==="walkPhone"||e==="phone")&&(i.props.phone=q2()),e==="smoke"&&(i.props.cig=K2())}function vr(i,e){i.mode="stand",i.spot=e,i.clip=e.clip,i.root.position.copy(e.p),i.root.rotation.y=e.face,el(i),sa(i,i.clip,0,.9+Math.random()*.2)}function Q2(){const i=[];for(let e=40;e<120;e+=4.3)for(const t of[-1,1])for(const n of[6.7,6.2,5.6]){const s=ot(e)+t*n;if(!uh(s,e,.45))continue;const r=!uh(s+t*.75,e,.2),o=Math.atan2(-t,0);i.push({p:new yi(s,0,e),side:t,face:o+(Math.random()-.5)*.6,wall:r,used:!1});break}return i}const Rs=new yi,$2=new yi,eS=new yi(0,1,0);let yr=null,Cm=!1;function tS(){const i=new r2;return i.setMeshoptDecoder(z2),i.load(G2,e=>{lh=e;for(const a of Object.keys(vc))Z2(a);yr=J2(111,-1);const t=Object.keys(vc).filter(a=>a!=="vendor"),n=Qi("vendor");vr(n,{p:yr.vendor,face:yr.face,clip:"cook"}),ei.push(n);const s=Qi("salaryman");vr(s,{p:yr.customer[0],face:yr.face+Math.PI,clip:"idle"}),ei.push(s);const r=Q2().sort(()=>Math.random()-.5);let o=0;for(const a of r){if(o>=8)break;if(Math.abs(a.p.z-111)<4&&a.side<0)continue;const c=t[(o*5+3)%t.length],l=vc[c];let u=l.stand[Math.floor(Math.random()*l.stand.length)];if(u==="lean"&&!a.wall&&(u="phone"),u==="talk"){const f=t[(o*7+1)%t.length],d=Qi(f),g=a.p.clone().add(Rs.set(0,0,.95));vr(d,{p:g,face:Math.PI+(Math.random()-.5)*.3,clip:"talk"}),ei.push(d);const b=Qi(c);vr(b,{p:a.p,face:(Math.random()-.5)*.3,clip:"talk"}),ei.push(b),o+=2;continue}const h=Qi(c);vr(h,{p:a.p,face:u==="lean"?Math.atan2(-a.side,0):a.face,clip:u}),ei.push(h),o++}for(let a=0;a<16;a++){const c=t[(a*7+2)%t.length],l=Qi(c),u=a%2?1:-1,h=Math.random()<.5?1:-1;if(Jd(l,yc+a*37%85+Math.random()*3,h,u),ei.push(l),a%5===0){const f=Qi(t[(a*3+5)%t.length]);Jd(f,l.z+.4,h,u),f.lane=l.lane+.8*u,f.pace=l.pace,f.clip=f.clip==="walkCarry"?"walk":f.clip,el(f),sa(f,f.clip,0,f.pace),f.speed=(Yr[f.name][f.clip]||1.2)*f.pace,f.buddy=l,f.lane>6.5&&(f.lane=l.lane-.8),ei.push(f)}}Cm=!0},void 0,e=>console.warn("people",e)),sS}function nS(i){for(const e of ei){const t=Math.hypot(e.root.position.x-i.x,e.root.position.z-i.z);t>34||e.mode==="flee"||(e.flee=4+Math.random()*4,e.fleeDelay=Math.random()*.35+t*.012,e.dir=Math.sign(e.root.position.z-i.z)||1,e.mode==="stand"&&(e.z=e.root.position.z,e.side=Math.sign(e.root.position.x-ot(e.z))||1,e.lane=Math.min(6.3,Math.abs(e.root.position.x-ot(e.z))),e.lat=0,e.latGoal=0),e.mode="flee")}}const ru=new yi,iS=new yi;function wo(i,e){return ru.copy(e).sub(i.position),ru.length()>Rm?!1:ru.dot(i.getWorldDirection(iS))>-2}function xr(i,e,t){return e.getWorldPosition(t)}function sS(i,e,t){if(Em.value=i,!Cm)return;yr?.update(i,t);const n=t.position.z,s=t.position.x,r=ei.map(a=>[a,Math.hypot(a.root.position.x-s,a.root.position.z-n)]).filter(([a,c])=>c<Rm&&wo(t,a.root.position)).sort((a,c)=>a[1]-c[1]),o=new Set(r.slice(0,V2).map(a=>a[0]));for(const a of ei){const c=a.root;if(a.mode==="flee")if(a.fleeDelay>0)a.fleeDelay-=e;else{if(a.clip!=="run"){if(a.props.umbrella){const g=a.props.umbrella;g.rotation.set(Math.PI/2*.9,Math.random()*6,0),g.position.y=.08,a.props.umbrella=null}a.props.cig&&(we.remove(a.props.cig),a.props.cig=null),a.clip="run",sa(a,"run",.2,1),a.speed=Yr[a.name].run||3.5}if(a.flee-=e,a.flee<=0){const g=a.info.walk.filter(b=>b!=="walkUmbrella");a.mode="walk",a.clip=g[Math.floor(Math.random()*g.length)]||"walk",a.pace=a.info.pace||1,el(a),sa(a,a.clip,.5,a.pace),a.speed=(Yr[a.name][a.clip]||1.2)*a.pace}}if(a.mode==="walk"||a.mode==="flee"&&a.fleeDelay<=0){const g=1.5*a.dir;let b=0;const m=M=>ot(M)+a.side*(a.lane+a.lat),p=a.z+g;m(p);const x=M=>{const y=ot(p)+a.side*(a.lane+M);return!uh(y,p,.36,a)||Math.hypot(y-s,p-n)<1.1};if(a.buddy&&a.buddy.mode==="walk"&&a.mode==="walk"&&(a.dir=a.buddy.dir,a.speed=a.buddy.speed),x(a.lat)){for(const M of[-.85,.85,-1.7,1.7,-2.4])if(!x(M)){b=M;break}}else Math.abs(a.lat)>.05&&!x(0)?b=0:b=a.lat;a.lane+b>7.1&&(b=7.1-a.lane),a.latGoal=b,a.lat+=(a.latGoal-a.lat)*Math.min(1,e*2.2);const v=Math.hypot(m(a.z)-s,a.z-n),_=v<1?Math.max(0,v-.45)/.55:1;if(a.cur&&(a.cur.timeScale=(a.mode==="flee"?1:a.pace)*Math.max(.25,_)),a.z+=a.dir*a.speed*e*Math.max(.25,_),a.z>iu||a.z<yc){const M=a.dir>0?yc+1:iu-1;Rs.set(ot(M)+a.side*a.lane,1,M);const y=$2.set(m(a.z),1,a.z);if(a.spot&&a.mode==="walk"&&!wo(t,y)&&!wo(t,a.spot.p)){vr(a,a.spot);continue}!wo(t,y)&&!wo(t,Rs)&&a.mode==="walk"?(a.z=M,Math.random()<.5&&(a.side*=-1)):(a.dir*=-1,a.z=Ht.clamp(a.z,yc,iu))}const S=m(a.z),T=m(a.z+.3*a.dir)-S,R=Math.atan2(T,.3*a.dir);c.position.set(S,0,a.z);let A=R-c.rotation.y;A=Math.atan2(Math.sin(A),Math.cos(A)),c.rotation.y+=A*Math.min(1,e*6)}const l=Math.hypot(c.position.x-s,c.position.z-n),u=o.has(a);c.visible=u;const h=u&&l<30;if(!u){a.skip=(a.skip||0)+e;for(const g in a.props)a.props[g]&&(a.props[g].visible=!1);continue}const f=(a.skip||0)+e;if(a.skip=0,l>22&&(a.tick=(a.tick||0)+1)%2){a.skip=f;continue}a.mixer.update(f);const d=a.props;if((d.umbrella||d.carry||d.phone||d.cig)&&c.updateMatrixWorld(!0),d.umbrella){const g=d.umbrella;xr(a,a.hand,g.position),g.position.y-=.02,g.rotation.set(-.12*Math.cos(c.rotation.y)*0,c.rotation.y,0),g.rotateX(.1),g.visible=h}if(d.carry){const g=d.carry;xr(a,a.hand,g.position),g.rotation.set(0,c.rotation.y,0),g.visible=h}if(d.phone){const g=d.phone;a.clip==="phone"?(xr(a,a.hand,g.position),xr(a,a.handL,Rs),g.position.lerp(Rs,.5)):xr(a,a.finger,g.position),g.position.y+=.02,a.head.getWorldPosition(Rs),g.lookAt(Rs),g.visible=h}if(d.cig){const g=d.cig;xr(a,a.finger,g.position),g.quaternion.setFromAxisAngle(eS,c.rotation.y+1.2),g.visible=h,g.userData.tip.material.color.setHSL(.04,1,.45+.15*Math.sin(i*7+c.position.z))}}}let ic;function rS(i){if(ic)return ic;const e=new ua;e.background=new Ne(395275);const t=(s,r,o,a,c,l,u=0,h=0)=>{const f=new pe(new St(c,l),new Ve({color:s,side:Ut}));f.position.set(r,o,a),f.rotation.set(h,u,0),e.add(f)};t(10498170,-5,2,-3,3,5,Math.PI/2),t(2746367,5,1,-2,3,5,-Math.PI/2),t(16752704,0,6,0,6,2,0,Math.PI/2),t(10135224,0,1,6,10,4,Math.PI),t(3805216,0,-4,0,10,10,0,-Math.PI/2),t(16726560,2,3,-6,2,2);const n=new nh(i);return ic=n.fromScene(e,.04).texture,n.dispose(),ic}function Zd(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const s=new Wi(n);s.colorSpace=Rt,s.anisotropy=4;const r=n.getContext("2d");return[s,(...o)=>{t(r,i,e,...o),s.needsUpdate=!0}]}function Qd(){const i=new Map;return{add:(n,s,r=0,o=0,a=0,c=0,l=0,u=0,h=1,f=1,d=1)=>{const g=new ke().compose(new C(r,o,a),new on().setFromEuler(new Jn(c,l,u)),new C(h,f,d)),b=s.index?s.toNonIndexed():s.clone();b.applyMatrix4(g);for(const m of Object.keys(b.attributes))["position","normal","uv"].includes(m)||b.deleteAttribute(m);b.attributes.uv||b.setAttribute("uv",new ze(new Float32Array(b.attributes.position.count*2),2)),i.has(n)||i.set(n,[]),i.get(n).push(b)},build:(n,s)=>{for(const[r,o]of i){const a=new pe($h(o),s[r]);a.frustumCulled=!1,n.add(a)}}}}const Ze=(i,e,t,n=.006,s=2)=>new ga(i,e,t,s,n),ws=(i,e,t,n=16,s=!1)=>new kt(i,e,t,n,1,s).rotateX(Math.PI/2),zn=(i,e)=>new Fh(i,e,4,10);function ou(i,e,t,n,s,r){const o=new C(...t),a=new C(...n),c=o.distanceTo(a),l=new kt(r,s,c,16,1),u=new on().setFromUnitVectors(new C(0,1,0),a.clone().sub(o).normalize());l.applyQuaternion(u).translate((o.x+a.x)/2,(o.y+a.y)/2,(o.z+a.z)/2),i.add(e,l)}function Bo(i,e,t,n,s,r,o=.003){const a=new C(...t),c=new C(...n),l=a.distanceTo(c),u=Ze(s,l,r,o).applyQuaternion(new on().setFromUnitVectors(new C(0,1,0),c.clone().sub(a).normalize()));u.translate((a.x+c.x)/2,(a.y+c.y)/2,(a.z+c.z)/2),i.add(e,u)}const Pn=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t);function $d(i,e,t,n,s,r){ou(i,"cable",e,t,n*.8,s*.8);const o=[[.1,.36],[.4,.66],[.7,1.05]];for(const[a,c]of o){const l=Pn(e,t,a),u=Pn(e,t,c),h=n+(s-n)*a,f=n+(s-n)*c,d=Math.hypot(u[0]-l[0],u[1]-l[1],u[2]-l[2]),g=new kt(f*1.06,h*1.06,d,8,1),b=new on().setFromUnitVectors(new C(0,1,0),new C(u[0]-l[0],u[1]-l[1],u[2]-l[2]).normalize());g.rotateY(Math.PI/8).applyQuaternion(b).translate((l[0]+u[0])/2,(l[1]+u[1])/2,(l[2]+u[2])/2),i.add("armour",g),Pn(l,u,.5),Bo(i,"cyan",Pn(l,u,.2).map((m,p)=>m+[r*h*1.02,h*.55,0][p]),Pn(l,u,.8).map((m,p)=>m+[r*f*1.02,f*.55,0][p]),.0035,.003,.001),Bo(i,"edge",Pn(l,u,.05).map((m,p)=>m+[0,h*1.05,0][p]),Pn(l,u,.95).map((m,p)=>m+[0,f*1.05,0][p]),.006,.004,.001)}for(const a of[-1,1])ou(i,"edge",Pn(e,t,.3).map((c,l)=>c+[a*n*.55,-n*.4,0][l]),Pn(e,t,.75).map((c,l)=>c+[a*s*.55,-s*.4,0][l]),.0035,.0035);for(const a of[.06,.38,.68]){const c=Pn(e,t,a),l=(n+(s-n)*a)*.95,u=new Vs(l,.0028,6,20);u.applyQuaternion(new on().setFromUnitVectors(new C(0,0,1),new C(t[0]-e[0],t[1]-e[1],t[2]-e[2]).normalize())),u.translate(...c),i.add("cyan",u)}ou(i,"dark",Pn(e,t,-.04),Pn(e,t,.08),n*.92,n*.95)}function oS(i){const e=(t,n,s,r={})=>new st({color:t,metalness:n,roughness:s,envMap:i,envMapIntensity:1.1,...r});return{metal:e(3817285,.8,.34),dark:e(1447963,.55,.5),poly:e(2105894,.1,.6),edge:e(7568260,.9,.26),armour:e(6581108,.9,.3),cable:e(723982,.4,.5),glove:e(1579291,.05,.8),knuckle:e(2763824,.3,.5),skin:e(8014904,0,.58),glass:new st({color:662052,metalness:1,roughness:.05,envMap:i,envMapIntensity:2,transparent:!0,opacity:.3}),cyan:new Ve({color:7338239}),lit:new Ve({color:16722452})}}function aS(i,e,t){const n=rS(e),s=oS(n),r=Qd(),{add:o}=r;o("metal",Ze(.052,.058,.27,.006),0,.062,.06),o("metal",Ze(.04,.014,.27,.004),0,.094,.06),o("dark",Ze(.054,.006,.26,.002),0,.052,.06);for(const L of[-1,1]){for(let V=0;V<3;V++)o("dark",Ze(.004,.03,.006,.002),L*.026,.064,.14+V*.016,.55);o("dark",Ze(.003,.016,.05,.002),L*.026,.074,0);for(let V=0;V<3;V++)o("lit",Ze(.003,.005,.005,.001),L*.0265,.038,.085+V*.009);o("edge",Ze(.004,.012,.012,.002),L*.026,.07,-.045)}for(let L=0;L<3;L++)for(let V=0;V<3;V++)o("cyan",Ze(.002,.005,.005,.001),-.0265,.07-L*.009,.155+V*.009+L*0);o("metal",Ze(.047,.05,.17,.006),0,.012,.07),o("metal",Ze(.05,.022,.06,.005),0,-.018,.02,-.12);for(let L=0;L<3;L++)o("poly",Ze(.034,.06,.07,.006),0,-.052-L*.052,.018-L*.008,.1+L*.04);o("dark",Ze(.038,.012,.074,.004),0,-.185,.002,.18);for(const L of[-1,1])o("dark",Ze(.003,.13,.022,.002),L*.0172,-.1,.03,.14);o("poly",Ze(.034,.11,.044,.01),0,-.048,.165,-.38);for(let L=0;L<5;L++)o("dark",Ze(.036,.003,.04,.001),0,-.018-L*.017,.163+L*.006,-.38);Bo(r,"metal",[0,-.016,.095],[0,-.024,.14],.008,.006),o("edge",Ze(.004,.022,.006,.002),0,-.006,.12,.3),o("metal",ws(.015,.015,.12,10),0,.058,.24),o("metal",Ze(.042,.026,.15,.006),0,.07,.32),o("poly",Ze(.03,.01,.12,.004),0,.087,.315),o("poly",Ze(.046,.12,.024,.008),0,.018,.405),o("dark",Ze(.048,.095,.006,.003),0,.014,.419),Bo(r,"metal",[0,-.035,.395],[0,.04,.23],.034,.012),Bo(r,"metal",[0,-.032,.39],[0,-.018,.3],.03,.012),o("metal",Ze(.056,.052,.33,.006),0,.06,-.24),o("metal",Ze(.042,.016,.33,.004),0,.092,-.24),o("metal",Ze(.046,.022,.3,.005),0,.026,-.225),o("dark",Ze(.058,.004,.33,.001),0,.04,-.24);for(const L of[-1,1]){for(let V=0;V<4;V++)o("dark",Ze(.004,.011,.034,.0052),L*.028,.073,-.13-V*.05);o("cyan",Ze(.003,.0045,.11,.001),L*.0285,.049,-.2),o("dark",Ze(.004,.008,.04,.002),L*.028,.049,-.29)}for(let L=0;L<7;L++)o("edge",Ze(.03,.012,.006,.0015),0,.009,-.31-L*.011);o("dark",Ze(.034,.006,.09,.002),0,.015,-.345);for(let L=0;L<34;L++)o("edge",Ze(.024,.007,.006,.0015),0,.104,.2-L*.0175);o("metal",Ze(.022,.008,.6,.002),0,.099,-.09),o("dark",Ze(.02,.016,.014,.003),0,.114,-.38),o("metal",ws(.012,.012,.03,12),0,.06,-.41),o("metal",ws(.024,.024,.19,10),0,.06,-.52,0,0,Math.PI/10),o("dark",ws(.0245,.0245,.004,10),0,.06,-.47,0,0,Math.PI/10),o("edge",ws(.022,.024,.012,10),0,.06,-.612,0,0,Math.PI/10),o("dark",ws(.008,.008,.004,12),0,.06,-.618),o("metal",Ze(.034,.012,.07,.003),0,.113,.02);for(const L of[-1,1])o("metal",Ze(.007,.05,.05,.003),L*.023,.144,.01,0,0,L*.06);o("metal",Ze(.054,.009,.058,.003),0,.174,.008,.05),o("metal",Ze(.04,.016,.03,.004),0,.112,.04),o("edge",ws(.006,.006,.01,10),.03,.15,.02,0,Math.PI/2),o("edge",Ze(.01,.006,.012,.002),0,.181,.03),o("glass",new St(.038,.042),0,.148,-.008),o("glove",Ze(.05,.07,.06,.02),.006,-.045,.18,-.38);for(let L=0;L<3;L++)o("glove",zn(.0108,.012),.012,-.05-L*.023,.137+L*.009,0,0,Math.PI/2+.25),o("skin",zn(.0086,.013),-.014,-.053-L*.023,.135+L*.009,0,0,Math.PI/2+.4),o("knuckle",zn(.0108,.012),.022,-.048-L*.023,.143+L*.008,0,0,Math.PI/2);o("glove",zn(.011,.016),.026,-.018,.128,0,0,.1),o("skin",zn(.0096,.012),.024,-.004,.121,-.6,0,.1),o("glove",zn(.012,.02),-.02,0,.15,1.25,0,.2),o("skin",zn(.0105,.016),-.026,.014,.128,1.3,0,.25),$d(r,[.02,-.09,.215],[.15,-.22,.52],.03,.045,-1),r.build(i,s);const a=Qd();a.add("glove",Ze(.03,.064,.078,.014),-.042,.034,-.175,0,0,.38);for(let L=0;L<4;L++)a.add("glove",zn(.0098,.014),-.02,.014,-.146-L*.021,0,0,Math.PI/2-.2),a.add("skin",zn(.0082,.014),.006,.01,-.146-L*.021,0,0,Math.PI/2-.5),a.add("knuckle",zn(.01,.012),-.033,.016,-.146-L*.021,0,0,Math.PI/2);a.add("glove",zn(.011,.022),-.028,.078,-.188,Math.PI/2,0,0),a.add("skin",zn(.0098,.016),-.026,.08,-.218,Math.PI/2,0,0),$d(a,[-.056,.004,-.13],[-.25,-.21,.17],.029,.044,1),a.build(t,s);const c=[-.056,.004,-.13],l=[-.25,-.21,.17],u=Pn(c,l,.24),h=new pe(new kt(.007,.009,.004,14),s.cyan);h.position.set(u[0]-.004,u[1]+.034,u[2]),h.rotation.z=.5,t.add(h);const[f,d]=Zd(256,128,(L,V,H,ne,oe,me)=>{L.clearRect(0,0,V,H),L.fillStyle="rgba(40,220,255,.22)",L.fillRect(4,4,V-8,H-8),L.strokeStyle="rgba(120,245,255,.85)",L.lineWidth=2,L.strokeRect(4,4,V-8,H-8),L.fillStyle="rgba(150,250,255,.95)",L.font="bold 22px monospace",L.textAlign="left",L.fillText("VITALS",14,30),L.textAlign="right",L.fillText(ne,V-14,30),L.strokeStyle="#9ffcff",L.lineWidth=3,L.beginPath();for(let Ie=10;Ie<V-10;Ie+=3){const He=(Ie+oe*2)%96;L.lineTo(Ie,82-(He>40&&He<56?He<46?(He-40)*6:He<50?36-(He-46)*14:-20+(He-50)*3.3:0))}L.stroke(),L.textAlign="left",L.font="bold 20px monospace",L.fillText(me+" BPM",14,116)}),g=new pe(new St(.11,.055),new Ve({map:f,transparent:!0,blending:bn,depthWrite:!1,side:Ut})),b=new C(u[0]-.075,u[1]+.085,u[2]-.015);g.position.copy(b),g.quaternion.setFromRotationMatrix(new ke().lookAt(new C(-.15,.3,.55),b,new C(0,1,0))),t.add(g);const m=new C(u[0]-.004,u[1]+.036,u[2]),p=b.clone().sub(m),x=p.length(),v=new pe(new Oh(.04,x,16,1,!0).translate(0,-x/2,0),new Ve({color:3129304,transparent:!0,opacity:.12,blending:bn,depthWrite:!1,side:Ut}));v.position.copy(b),v.quaternion.setFromUnitVectors(new C(0,-1,0),p.clone().negate().normalize()),t.add(v);const[_,S]=Zd(128,64,(L,V,H,ne,oe)=>{L.fillStyle="#03080a",L.fillRect(0,0,V,H);const me=ne<5||oe;L.fillStyle=me?"#ff4a28":"#8ff9ff",L.font="bold 40px monospace",L.textAlign="left",L.fillText(oe?"--":String(ne).padStart(2,"0"),8,44);for(let Ie=0;Ie<18;Ie++)L.fillStyle=Ie<ne?me?"#ff6a3d":"#3fe9ff":"#14262a",L.fillRect(64+Ie%6*10,10+Math.floor(Ie/6)*16,7,12)}),T=new pe(new St(.034,.017),new Ve({map:_}));T.position.set(-.0283,.074,.02),T.rotation.set(0,-Math.PI/2,0),T.rotateX(.25),i.add(T);const R=new Ve({color:1061690}),A=new Ve({color:16730664}),M=[];for(let L=0;L<6;L++){const V=new pe(Ze(.003,.012,.012,.001),s.cyan);V.position.set(-.0185,-.055-L*.02,.012-L*.0035),V.rotation.x=.14,i.add(V),M.push(V)}const y=new pe(Ze(.012,.016,.04,.003),s.edge);y.position.set(.028,.072,.08),i.add(y);const D=new pe(new da(.0024,14),new Ve({color:16723992,transparent:!0,blending:bn,depthWrite:!1,depthTest:!1}));D.position.set(0,.153,-.007),D.renderOrder=5,i.add(D);const N=[new jh(.0098,.011,36)];for(let L=0;L<4;L++)N.push(new St(.0013,.004).translate(0,.0125,0).rotateZ(L*Math.PI/2));const O=new pe($h(N.map(L=>L.toNonIndexed())),new Ve({color:16730666,transparent:!0,opacity:.9,blending:bn,depthWrite:!1,depthTest:!1}));O.position.copy(D.position),O.renderOrder=5,i.add(O);let I,G;return{muzzle:new C(0,.06,-.63),update(L,V,H,ne,oe,me){y.position.z=.08+.03*H+.045*Math.sin(ne*Math.PI),D.scale.setScalar(1+oe*.8+H*.6);const Ie=L+100*Number(V);if(Ie!==I){S(L,V),I=Ie;const rt=V?0:Math.ceil(L/3);M.forEach((J,$)=>J.material=5-$<rt?L<5?A:s.cyan:R)}const He=new Date(me*1e3).toISOString().slice(14,19),nt=Math.floor(me*30)%48;He+nt!==G&&(d(He,nt,72+Math.round(18*Math.min(1,oe+H))),G=He+nt)}}}function cS(){const i=new ct;we.add(i);const e=new sm(12380927,2100,31,.181,.53,2);we.add(e,e.target);const t=yt(i,0,0,0,4,4,13956863);ki(i,0,.51,0,2.7,.92,4.8,1054237),ki(i,0,.06,0,.59,.12,.59,15663103,!0);for(const a of[-1,1])ki(i,a*1.67,.48,0,1,.4,1.36,1186080),ki(i,a*2.12,.46,0,.14,.12,.21,16720908,!0),yt(i,a*2.16,.44,0,1.3,1.3,16717578);const n=new pe(new kt(.13,1,1,64,1,!0),new fn({transparent:!0,depthWrite:!1,blending:bn,side:hn,vertexShader:`varying vec3 viewDir;varying vec3 n;varying float level;
 void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 viewDir=-p.xyz;n=normalMatrix*normal;level=uv.y;
 gl_Position=projectionMatrix*p;
 }`,fragmentShader:`varying vec3 viewDir;varying vec3 n;varying float level;
 void main(){
 float a=abs(dot(normalize(viewDir),normalize(n)));
 float fog=pow(a,1.35)*(.117+.32*level+.65*pow(level,8.));
 gl_FragColor=vec4(.47,.77,1.,fog*smoothstep(.2,2.,length(viewDir)));
 }`}));we.add(n);const s=new pe(new St(1,1),new fn({transparent:!0,depthWrite:!1,blending:bn,vertexShader:"varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p; void main(){
 float r=length(p);
 float grit=fract(sin(dot(floor(p*vec2(370.,620.)),vec2(45.8,85.4)))*4524.);
 gl_FragColor=vec4(.42,.71,1.,(.118+.16*grit)*(1.-smoothstep(.36,1.,r)));
 }`}));s.rotation.x=-Math.PI/2,we.add(s);const r=new bt(0,1,0),o=new bt;return(a,c)=>{const l=i.position,u=e.target.position;l.set(5.65*Math.cos(a*.46),16+Math.sin(a*.83),5.6+3*Math.sin(a*.37)),u.set(5.32*Math.sin(a*.73-.35),.01,10+7.1*Math.sin(a*.42+.23));const h=Math.max(0,c-22);l.z+=h,u.z+=h,l.x+=ot(l.z),u.x+=ot(u.z),e.position.copy(l);const f=o.subVectors(l,u).length(),d=f*Math.tan(e.angle);n.position.lerpVectors(l,u,.5),n.scale.set(d,f,d),n.quaternion.setFromUnitVectors(r,o.normalize()),s.position.copy(u),s.position.y=.031,s.scale.set(2*d,2*d,1),t.material.opacity=.87+.1*Math.sin(a*27),e.intensity=2600*Ht.smoothstep(c,-8,-4)}}const lS=""+new URL("armor-C_lh4ezo.webp",import.meta.url).href,uS=""+new URL("faces-DUn-uiy5.webp",import.meta.url).href;function Pm(i,e){const t=new no().load(i);return t.colorSpace=Rt,t.anisotropy=4,new st({map:t,color:new Ne().setScalar(e),emissiveMap:t,emissive:7500402,roughness:.63,metalness:.08,side:Ut})}const ra=Pm(lS,1.24),Fc=Pm(uS,1.04),gt=1185051,nn=5989742,zo=11251886,Vn=16720392;ra.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
 float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 outgoingLight+=vec3(.10,.23,.33)*edge;
 #include <opaque_fragment>`)};ra.bumpMap=ra.map;ra.bumpScale=.0014;Fc.bumpMap=Fc.map;Fc.bumpScale=18e-5;const Os=(i,e,t,n)=>{const s=new ct;return i.add(s),s.position.set(e,t,n),s};function Rr(i,e,t=-1){const n=[],s=[],r=[],o=[],a=t>=0,c=a?64:20;for(let f=0;f<e.length;f++){const[d,g,b,m,p,x,v=0,_=0]=e[f];for(let S=0;S<=c;S++){const T=Math.PI*2*S/c,R=Math.sin(T),A=Math.cos(T),M=A>0,y=g*R;let D=b*A;if(a&&M){const O=(I,G,L,V)=>Math.exp(-(((Math.abs(y)-I)/L)**2+((d-G)/V)**2));D=b*Math.pow(A,.68)+A*(.027*O(0,-.011,.015,.024)+.012*O(0,.01,.011,.042)-.009*O(.036,.019,.021,.014)+.006*O(.038,.035,.034,.01)+.009*O(0,-.045,.04,.016)+.009*O(0,-.075,.03,.019))}if(n.push(y+_,d,D+v),a){const O=M?m+R*x:312+R*124;s.push((t%2*627+O)/1254,1-(Math.floor(t/2)*627+(M?p:6+Math.abs(A)*9))/1254)}else s.push((M?m+R*x:512+92*R)/1024,1-(M?p:475+50*A)/1536);const N=M?.58+.42*Math.min(1,A*2):.46;if(r.push(N,N,N),f&&S){const O=f*(c+1)+S;o.push(O-c-2,O-1,O,O-c-2,O,O-c-1)}}}const l=new pt;for(let[f,d,g]of[["position",n,3],["uv",s,2],["color",r,3]])l.setAttribute(f,new ze(d,g));l.setIndex(o),l.computeVertexNormals();const u=a?Fc:ra;u.vertexColors=!0;const h=new pe(l,u);return i.add(h),h}function hS(i,e){const t=Os(i,0,.727,.047),n=[[.14,.001,.01,4,5,-.024],[.135,.046,.066,6,133,-.022],[.116,.075,.097,8,193,-.022],[.092,.087,.109,30,212,-.017],[.054,.091,.115,147,222,-.013],[.02,.087,.112,253,218,-.009],[-.01,.084,.109,345,211,-.008],[-.043,.074,.097,448,191,.001],[-.073,.056,.078,540,147,.013],[-.091,.035,.048,583,94,.038],[-.096,.002,.01,593,12,.062]],s=[];for(let c=0;c<n.length-1;c++)for(let l=0;l<5;l++){const[u,h,f,d,g,b]=n[c].map((m,p)=>Ht.lerp(m,n[c+1][p],l/5));s.push([u,h,f,315,d*(e===1?1.02:1),g,b])}Rr(t,s,e);const r=[.042,.04,.047,.046][e],o=[.02,.017,.024,.02][e];tn(t,(c,l,u)=>{for(let h of[-1,1])c(.088*h,.003,0,.025,.058,.044,gt),c(.097*h,.009,.009,.012,.037,.034,nn),c(.098*h,.009,.028,.008,.018,.006,Vn,0,!0),u([[.093*h,.002,-.01],[.104*h,-.052,-.044],[.072*h,-.132,-.065],[.052*h,-.138,-.025]],.006,gt),u([[.092*h,.003,-.018],[.115*h,-.046,-.062],[.079*h,-.119,-.081],[.061*h,-.158,-.062]],.003,nn);l(r,o,.092,.017,.008,gt),l(r,o,.098,.012,.006,Vn,!0),l(r,o,.102,.005,.003,16770482,!0),u([[.078,.031,.052],[.09,.006,.035],[.081,-.033,.031],[.056,-.071,.049]],.005,nn)}),tn(t,(c,l,u)=>{l(r,o,.104,.042,.007,gt),l(r,o,.109,.034,.005,zo),l(r,o,.113,.028,.005,gt),l(r,o,.116,.018,.004,Vn,!0),l(r,o,.12,.006,.003,16770482,!0);for(let h of[-1,1]){u([[.094*h,.017,.016],[.08*h,.057,.042],[.059*h,.081,.062]],.005,gt);for(let f=0;f<3;f++)c(h*.094,.027-f*.012,.032,.018,.005,.012,f===1?Vn:zo,0,f===1);if(u([[h*.104,-.01,-.026],[h*.118,-.108,-.005],[h*.086,-.146,.064]],.007,gt),e===1||e===3){c(h*.037,-.056,.096,.071,.075,.045,gt,h*.37),l(h*.057,-.055,.121,.047,.015,nn),l(h*.057,-.055,.132,.036,.008,gt);for(let f=-1;f<=1;f++)c(h*.057,-.055+f*.008,.138,.028,.003,.003,zo)}}if(e===1||e===3){c(0,-.044,.119,.054,.065,.038,nn);for(let h=0;h<5;h++)c(0,-.025-h*.01,.139,.045-h*.004,.006,.006,gt)}if(e!==3){c(0,.031,.092,.172,.022,.03,gt);for(const h of[-1,1])l(h*.032,.031,.108,.021,.012,gt),l(h*.032,.031,.115,.016,.004,Vn,!0)}e===3&&(c(0,.03,.097,.169,.05,.024,gt),c(0,.023,.112,.145,.006,.004,Vn,0,!0))});const a=yt(t,0,.031,.13,.24,.1,Vn);return{head:t,aura:a}}function fS(i,e,t,n){const s=d=>t===1?d:1024-d,r=Os(i,t*.114,.946,0);Rr(r,[[.125,.084,.111,s(605),660,61],[.044,.118,.134,s(603),747,77],[-.12,.117,.12,s(615),867,81],[-.23,.103,.114,s(620),945,65],[-.36,.082,.09,s(623),1015,54],[-.423,.073,.077,s(626),1056,49]]);const o=Os(r,0,-.402,0);Rr(o,[[.081,.069,.071,s(627),996,44],[.014,.086,.102,s(630),1055,53],[-.059,.079,.086,s(631),1119,45],[-.17,.081,.083,s(648),1207,50,-.019],[-.302,.061,.068,s(645),1330,38],[-.393,.066,.088,s(649),1402,36,.01],[-.462,.074,.143,s(668),1461,41,.059],[-.531,.077,.151,s(671),1506,41,.061],[-.538,.002,.002,s(671),1510,1,.06]]);const a=Os(e,t*.239,.507,0);a.rotation.x=-.43,Rr(a,[[.093,.012,.022,s(683),291,13],[.058,.079,.099,s(689),316,31],[-.019,.105,.118,s(692),363,49],[-.116,.081,.098,s(705),414,37],[-.226,.075,.077,s(727),457,31],[-.303,.064,.065,s(749),505,28]]);const c=[8227218,15064784,10061941,8923938][n];tn(a,(d,g,b)=>{d(.011*t,.029,0,.167,.063,.19,c,-t*.32),d(.076*t,-.017,0,.07,.102,.168,c,-t*.51),d(.009*t,.062,0,.111,.018,.148,nn,-t*.32),d(.056*t,-.037,.036,.095,.102,.145,gt,-t*.28),d(.037*t,-.018,.111,.088,.052,.014,c,-t*.32);for(let m=0;m<=n;m++)d(t*(.012+m*.016),-.008-m*.005,.122,.007,.026,.005,gt,-t*.32);for(let m=0;m<3;m++)d(t*.083,-.083-m*.021,.033,.03,.013,.089,nn);b([[.058*t,.047,.073],[.103*t,-.024,.065],[.094*t,-.132,.042],[.068*t,-.235,.015]],.009,gt)}),tn(o,(d,g,b)=>{d(0,0,.087,.119,.132,.036,gt),d(0,.016,.108,.092,.074,.017,c);for(let m=0;m<3;m++)d(0,-.057-.038*m,.085-.008*m,.11-m*.009,.031,.025,nn);b([[t*.073,.02,.013],[t*.085,-.129,.03],[t*.059,-.334,.015]],.012,zo)});const l=Os(a,0,-.282,0),h=new bt(t===1?.006:-.12,.292,t===1?.493:.276).sub(a.position).sub(new bt(0,-.282,0).applyQuaternion(a.quaternion)),f=h.length();return l.quaternion.setFromUnitVectors(new bt(0,-1,0),h.normalize().applyQuaternion(a.quaternion.clone().invert())),Rr(l,[[.048,.052,.054,s(749),495,25],[-.026,.074,.077,s(762),540,30],[-f*.46,.069,.066,s(792),602,28],[-f*.81,.051,.049,s(814),660,22],[-f,.048,.05,s(829),693,19]]),tn(l,(d,g,b)=>{for(let m of[-1,1])b([[.055*m,0,.024],[.064*m,-f*.4,.041],[.039*m,-f*.87,.036]],.008,m>0?nn:gt);d(0,-f,0,.106,.125,.12,gt);for(let m=0;m<4;m++)d(0,-f+.042-m*.025,.056,.098,.021,.028,nn)}),{thigh:r,shin:o,arm:a,s:t}}const Oc=[[-1.62,6],[2.13,2],[.1,-3],[2,-13],[4,-19],[-2,-24],[-3,-32],[1.7,-37.6]];function dS(i){const e=Os(we,0,0,0),t=Os(e,0,.94,0),n=[0,1,3,2,3,1,2,0][i];e.scale.setScalar([1.02,.965,1,1.045][n]),Rr(t,[[.665,.071,.075,512,204,47],[.61,.116,.094,512,242,65],[.565,.169,.113,512,265,111],[.499,.222,.139,512,303,141],[.372,.221,.166,512,401,146],[.264,.196,.146,512,480,137],[.143,.17,.119,512,557,118],[.1,.179,.135,512,601,128],[.032,.196,.133,512,653,135],[-.077,.183,.124,512,732,124],[-.126,.088,.078,512,763,62]]);const{head:s,aura:r}=hS(t,n),o=[-1,1].map(l=>fS(e,t,l,n));tn(t,(l,u,h)=>{for(let f of[-1,1]){for(let d=0;d<4;d++)l(.106*f,.485-d*.043,.122+d*.009,.112,.036,.035,d%2?3488835:4542294,f*.21),l(.144*f,.496-d*.043,.155+d*.009,.014,.01,.006,zo);l(.148*f,.49,.154,.049,.105,.021,gt,-.25*f),l(.148*f,.495,.167,.035,.04,.009,nn,-.25*f);for(let d=0;d<3;d++)l(.148*f,.49+d*.009,.174,.026,.004,.004,Vn,0,!0);h([[f*.065,.608,.025],[f*.131,.56,.117],[f*.13,.469,.166],[f*.178,.301,.102]],.012,gt);for(let d=0;d<2;d++)l(f*(.044+.081*d),.13,.133,.074,.13,.059,gt),l(f*(.044+.081*d),.164,.166,.068,.041,.017,nn);l(.19*f,.065,0,.084,.117,.172,gt),l(.191*f,.081,.091,.07,.046,.017,nn),l(.198*f,.528,.088,.062,.027,.069,gt),l(.204*f,.526,.127,.031,.008,.011,Vn,0,!0),h([[f*.12,.608,-.04],[f*.2,.574,-.094],[f*.215,.368,-.146],[f*.149,.108,-.141]],.011,gt),l(.139*f,.298,-.15,.063,.411,.073,nn)}l(0,.321,-.159,.248,.408,.107,gt);for(let f=0;f<9;f++)l(0,.165+f*.041,-.215,.102,.032,.026,nn),l(0,.165+f*.041,-.231,.051,.005,.004,Vn,0,!0);l(-.089,.362,.299,.122,.143,.425,gt),l(-.089,.392,.494,.114,.102,.304,nn),l(-.089,.382,.641,.13,.113,.074,gt),l(-.089,.454,.362,.075,.058,.128,gt),u(-.089,.384,.683,.093,.025,nn),u(-.089,.384,.699,.069,.016,gt),u(-.089,.384,.71,.035,.01,Vn,!0);for(let f=0;f<7;f++)l(-.089,.411,.421+f*.028,.13,.079,.014,gt);l(-.089,.268,.375,.079,.188,.087,gt),l(-.089,.359,.594,.132,.009,.099,16733202,0,!0)});const a=yt(t,-.089,.384,.731,.2,.2,Vn),c=new pe(new da(.385,20),new Ve({color:0,transparent:!0,opacity:.5}));return c.rotation.x=-Math.PI/2,c.position.y=.036,e.add(c),{g:e,body:t,head:s,p:e.position,legs:o,pulse:a,aura:r,phase:i}}function ep(i,e,t,n){const{damp:s,smoothstep:r}=Ht,{sin:o,cos:a}=Math;if(i.down){i.down=Math.min(1,i.down+e*1.26);const g=r(i.down,0,.48),b=r(i.down,.23,.93);i.aura.visible=i.pulse.visible=!1;for(const{thigh:m,shin:p,s:x}of i.legs)m.rotation.x=-g*(1.18+.19*x)+.85*b,p.rotation.x=1.86*g-1.42*b;i.body.rotation.x=.47*g-.69*b,i.head.rotation.x=.39*g,i.body.position.y=.94-.36*g+.27*b,i.g.rotation.x=-1.39*b,i.p.y=.092*b;return}i.phase+=t*4.88,i.weight=s(i.weight,Math.min(1,t/e/1.12),12,e);const c=i.weight,l=o(i.phase),u=a(i.phase*2),h=.921-.043*c*u-i.duck-.049*i.burst;for(const{thigh:g,shin:b,arm:m,s:p}of i.legs){const x=i.lean;g.rotation.z=.058*p+x*.21*p*l*c,m.rotation.z=.066*p+.072*x+.082*p*i.burst,m.rotation.x=-.43+.074*c*l-.18*Math.max(0,i.flinch/.16);const v=p*(.072*(1-c)+.245*l*c*(1-.64*Math.abs(x))),_=(.127+.04*i.burst)*c*Math.max(0,p*a(i.phase))**2,S=h-.107-_,T=Math.acos(Ht.clamp((S*S+v*v-.402**2-.433**2)/(2*.402*.433),-1,1));g.rotation.x=-Math.atan2(v,S)-Math.atan2(.433*o(T),.402+.433*a(T)),b.rotation.x=T,g.position.y=.946+h-.929}const f=Math.max(0,i.flinch/.16),d=i.timer>3.24?(i.timer-3.24)/.21:0;i.body.position.y=h+.013*o(n*3.1+i.seed),i.body.position.x=.052*l*c+.067*i.lean,i.body.rotation.y=.126*c*a(i.phase)+.074*o(n*2.1+i.phase)+.39*f+.16*i.lean,i.body.rotation.z=.071*l*c+.26*f-.22*i.lean,i.body.rotation.x=s(i.body.rotation.x,i.alert?.032+.18*i.burst-.4*f-.19*d:.19+.083*o(n*2.6+i.seed),14,e),i.head.rotation.y=s(i.head.rotation.y,i.alert?-.7*i.body.rotation.y:.65*o(n*1.1+i.phase),8,e),i.head.rotation.z=.14*i.lean+.072*o(n*4+i.seed),i.head.rotation.x=-i.body.rotation.x+.052+.017*o(n*2.5)+f*.13,i.pulse.visible=i.alert&&(i.timer<.7||d>0),i.pulse.scale.setScalar(d?1.37*d:.15+.5*Math.max(0,1-i.timer/.7)),i.flinch-=e,i.aura.scale.setScalar(i.timer<.57?.16:.069)}function tp(i=0,e=0){const t=Math.hypot(i,e);if(t<=.17)return[0,0];const n=(Math.min(t,1)-.17)/(.83*t);return[i*n,e*n]}const Tt={x:0,z:0,turn:0,tilt:0,fire:!1,focus:!1,sprint:!1,using:!1};let sc=null,rc=[],To=0,np=0,hh=!1;function pS(){hh=!0}const Cr=i=>document.getElementById(i);let ip;function fh(i){Tt.using!==i&&(i&&(ip=Cr("info").innerHTML),Tt.using=i,document.documentElement.classList.toggle("gamepad",i),document.querySelector("#start small").textContent=i?"A / ×":"ENTER ↵",Cr("info").innerHTML=i?["Move|Left stick","Look|Right stick","Sprint|Hold L3","Fire|RT / R2","Focus|LT / L2","Crouch|B / Circle","Lean|D-pad ← / →","Threat pulse|LB / L1","Bullet time|RB / R1","Recharge|X / Square","Lift / chip|A / Cross","Pause|Menu / Options","Select|A / Cross","Back|B / Circle"].map(e=>"<label>"+e.replace("|","<span>")+"</span></label>").join(""):ip)}for(const i of["keydown","pointerdown"])window.addEventListener(i,()=>fh(!1));function sp(){return[...document.querySelectorAll("main button, main input, footer button")].filter(i=>i.offsetWidth)}function mS(i,e,t,n,s,r,o){let a=[];try{a=Array.from((globalThis.TrocaderoPad?.read()??navigator.getGamepads?.())||[]).filter(y=>y?.connected)}catch{}const c=a.find(y=>y.index===sc);!c&&sc!==null&&(e&&Tt.using&&t(),fh(!1),rc=[],To=0,sc=null);const l=c||a[0],[u,h]=tp(...l?.axes||[]),[f,d]=tp(...l?.axes.slice(2)||[]),g=l?.buttons.map(y=>y.pressed||y.value>.35)||[];hh&&(hh=!1,rc=g.map(()=>!0));const b=y=>g[y]&&!rc[y],m=b(0),p=b(1),x=b(9),v=b(2),_=b(4),S=b(5),T=u||h||f||d||g.some(Boolean);if(Tt.stance=e?p?0:b(14)?-1:b(15)?1:void 0:void 0,rc=g,Object.assign(Tt,{x:u,z:h,turn:f,tilt:d,take:m,fire:!!g[7],focus:!!g[6],sprint:!!g[10]}),!l||(sc=l.index,!document.hasFocus()))return;if(T&&fh(!0),e){To=0,x?t():S?o():_?r():v&&s();return}if(!Tt.using)return;const R=sp();let A=R.includes(document.activeElement)?document.activeElement:R[0];if(!A)return;const M=g[12]||h<-.5?-1:g[13]||h>.5?1:g[14]||u<-.5?-2:g[15]||u>.5?2:0;M&&(M!==To||i>=np)&&(np=i+(M===To?140:380),Math.abs(M)===2&&A.type==="range"?(A.value=Number(A.value)+Math.sign(M),A.dispatchEvent(new Event("input"))):A=R[(R.indexOf(A)+Math.sign(M)+R.length)%R.length]),To=M,A.focus(),p&&!Cr("panel").hidden?(Cr("back").click(),Cr("start").focus()):x&&Cr("panel").hidden||m&&A.id==="start"?n():m&&A.type!=="range"&&(A.click(),A.offsetWidth||sp()[0]?.focus())}const Ho=384,Go=216,tl=document.createElement("canvas");tl.width=Ho;tl.height=Go;const li=tl.getContext("2d"),oa=new Wi(tl);oa.minFilter=oa.magFilter=wn;oa.generateMipmaps=!1;function Im(i){const e=document.createElement("canvas");e.width=e.height=i;const t=e.getContext("2d"),n=t.createImageData(i,i),s=i/2;for(let r=0;r<i;r++)for(let o=0;o<i;o++){const a=(o+.5-s)/s,c=(r+.5-s)/s*1.08,l=a*a+c*c,u=(r*i+o)*4;if(l>=1){n.data[u+3]=0;continue}const h=Math.sqrt(1-l),f=a/(h+.25),d=c/(h+.25);n.data[u]=128+Math.max(-127,Math.min(127,f*72)),n.data[u+1]=128+Math.max(-127,Math.min(127,d*72)),n.data[u+2]=Math.min(255,255*Math.pow(1-l,.35)),n.data[u+3]=255*Math.min(1,(1-l)*9)}return t.putImageData(n,0,0),e}const gS=Im(48),rp=Im(12),$i=[],Ts=[];let Us=-1,Eo=1;function Lm(i){$i.push({x:Math.random()*Ho,y:Math.random()*Go*(i?.75:1),r:i?2.6+Math.random()*3.6:.8+Math.random()*1.4,v:0,stick:Math.random()*4,age:0})}for(let i=0;i<46;i++)Lm(i<9);function bS(){Us<0&&(Us=0)}function xS(i,e,t=0){Eo+=(e-Eo)*Math.min(1,i*(e?.6:.08)),e&&$i.length<110&&Math.random()<i*(5+t*2)&&Lm(Math.random()<.18),li.globalCompositeOperation="source-over",li.fillStyle="rgb(128,128,0)",li.globalAlpha=1,li.clearRect(0,0,Ho,Go);for(let n=Ts.length;n--;){const s=Ts[n];if(s.life-=i*.12,s.life<=0){Ts.splice(n,1);continue}li.globalAlpha=Math.min(1,s.life*1.5)*Eo,li.drawImage(rp,s.x-s.r,s.y-s.r,s.r*2,s.r*2)}for(let n=$i.length;n--;){const s=$i[n];if(s.age+=i,s.r>3.9&&(s.stick-=i)<0&&(s.v=Math.min(60,s.v+i*(18+s.r*3)),s.y+=s.v*i,s.x+=Math.sin(s.y*.09+s.r)*i*7,Math.random()<i*14&&Ts.push({x:s.x+(Math.random()-.5)*s.r*.4,y:s.y-s.r*.9,r:.7+Math.random()*1.3,life:1}),s.r-=i*.25,Math.random()<i*.8&&(s.stick=.3+Math.random()*1.5,s.v=0)),s.y>Go+12||s.r<.8||!e&&Math.random()<i*.05){$i.splice(n,1);continue}li.globalAlpha=Eo*Math.min(1,s.age*3),li.drawImage(s.r>2.6?gS:rp,s.x-s.r,s.y-s.r*1.1,s.r*2,s.r*2.2)}if(Us>=0){Us+=i*2.6;const n=Us*Ho*1.3-Ho*.15;li.globalAlpha=1,li.clearRect(0,0,Math.max(0,n),Go);for(let s=$i.length;s--;)$i[s].x<n&&$i.splice(s,1);for(let s=Ts.length;s--;)Ts[s].x<n&&Ts.splice(s,1);Us>1&&(Us=-1)}return oa.needsUpdate=!0,Eo}function Dm(i,e){const t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);const n=new Wi(t);return n.colorSpace=Rt,n}const _S=Dm(128,(i,e)=>{for(let t=0;t<14;t++){const n=e/2+(Math.random()-.5)*e*.36,s=e/2+(Math.random()-.5)*e*.36,r=e*(.16+Math.random()*.2),o=i.createRadialGradient(n,s,0,n,s,r);o.addColorStop(0,"rgba(255,255,255,.34)"),o.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=o,i.fillRect(0,0,e,e)}}),vS=Dm(64,(i,e)=>{const t=i.createLinearGradient(0,0,e,0);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.25,"rgba(205,220,255,.6)"),t.addColorStop(.38,"rgba(255,255,255,1)"),t.addColorStop(.62,"rgba(255,255,255,1)"),t.addColorStop(.75,"rgba(205,220,255,.6)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)});function yS(i,e){const t=[],n=[],s=[],r=[],o=[];function a(h,f,d){const g=t.length/3,b=new C().subVectors(f,h),m=new C(b.y,-b.x,0).normalize().multiplyScalar(d);for(const[p,x,v]of[[h,-1,0],[h,1,1],[f,-1,0],[f,1,1]])t.push(p.x+m.x*x,p.y+m.y*x,p.z),n.push(v,0),r.push(p.x+m.x*x*7,p.y+m.y*x*7,p.z),o.push(v,0);s.push(g,g+1,g+2,g+1,g+3,g+2)}function c(h,f,d,g){const b=[h];for(let m=1;m<12;m++){const p=m/12;b.push(new C().lerpVectors(h,f,p).add(new C((Math.random()-.5)*7*d,(Math.random()-.5)*2,0)))}b.push(f);for(let m=1;m<b.length;m++)if(a(b[m-1],b[m],d),g<2&&Math.random()<.22){const p=b[m].clone().add(new C((Math.random()-.5)*26,-8-Math.random()*16,0));c(b[m],p,d*.55,g+1)}}c(new C((Math.random()-.5)*10,40,0),new C((Math.random()-.5)*20,-4,0),.9,0);const l=new pt;l.setAttribute("position",new ze(t,3)),l.setAttribute("uv",new ze(n,2)),l.setIndex(s),i.geometry?.dispose(),i.geometry=l;const u=new pt;u.setAttribute("position",new ze(r,3)),u.setAttribute("uv",new ze(o,2)),u.setIndex(s),e.geometry?.dispose(),e.geometry=u}function MS(i,e,t){const n=new pe(new pt,new Ve({map:vS,color:15791359,transparent:!0,blending:bn,depthWrite:!1,fog:!1,side:Ut}));n.visible=!1,n.frustumCulled=!1,i.add(n);const s=new pe(new pt,n.material.clone());s.material.color.set(9211135),s.frustumCulled=!1,n.add(s);const r=new pe(new St(260,90),new Ve({color:9414358,transparent:!0,opacity:0,blending:bn,depthWrite:!1,fog:!1}));i.add(r);const o=[],a=new Xc({map:_S,color:12568268,transparent:!0,depthWrite:!1,opacity:.5});for(const[g,b]of e)for(let m=0;m<7;m++){const p=new Ph(a.clone());p.userData={x:g,z:b,phase:m/7,spin:Math.random()*6},i.add(p),o.push(p)}const c=i.background.clone(),l=new Ne(8226996);let u=3+Math.random()*3,h=0,f=0,d=-1;return(g,b,m,p)=>{if(u-=b,u<0&&p){u=7+Math.random()*12,h=.5,yS(n,s);const x=m.z-55-Math.random()*25,v=ot(Math.max(-6,x))+(Math.random()-.5)*5;n.position.set(v,34,x),n.scale.setScalar(1.4),r.position.set(v,30,x-20),d=.6+Math.random()*1.8}if(d>=0&&(d-=b)<0&&(t?.(),d=-1),h>0){h-=b;const x=h>.4?1:h>.3?.2:h>.22?.9:h>.12?.3:h/.12*.6;n.visible=!0,n.material.opacity=x,s.material.opacity=x*.45,r.material.opacity=x*.18,f=x}else n.visible=!1,r.material.opacity=0,f=Math.max(0,f-b*4);i.background.copy(c).lerp(l,f*.8);for(const x of o){const{x:v,z:_,phase:S,spin:T}=x.userData,R=(g*.22+S)%1;x.position.set(v+ot(_)+Math.sin(g*.7+T)*.6*R+R*.5,.1+R*2.2,_+Math.cos(g*.5+T)*.2*R);const A=.5+R*1.8;x.scale.set(A,A,1),x.material.opacity=Math.sin(R*Math.PI)*.11*(p?1:0),x.material.rotation=T+R*.8,x.visible=Math.abs(_-m.z)<46}return f}}const SS=""+new URL("s01-BokLbcY5.webp",import.meta.url).href,wS=""+new URL("s02-B9LIhqLo.webp",import.meta.url).href,TS=""+new URL("s06-COqhuCVa.webp",import.meta.url).href,ES=""+new URL("s07-DqEg0FAg.webp",import.meta.url).href,AS=""+new URL("s08-_w1zv1sB.webp",import.meta.url).href,RS=""+new URL("s09-CTmnt_9N.webp",import.meta.url).href,CS=""+new URL("s10-DTydt3G6.webp",import.meta.url).href,au="Unknown caller",oc="The Hunter",ac="The Benefactor",PS={intro:[{img:SS,from:"52% 40%",lines:[["","NEO TOKYO  //  2099"],[au,"They tell me you are the best retrieval man left in Neo Tokyo."],[au,"Sanei Labs. Fifth floor server vault. One microchip, designation K-09."],[oc,"Who is asking?"],[au,"Your benefactor. Bring me the chip and name your price."]]},{img:wS,from:"50% 60%",lines:[["","SHINJUKU  //  02:14"],[oc,"One street. Five floors. Then I get paid."]]}],ending:[{img:TS,from:"50% 50%",fx:"alarm",lines:[["SANEI SECURITY","Vault sealed. Target contained. Drop the weapon."],[oc,"No guards on the top floor. No alarms. It was a setup."]]},{img:ES,from:"40% 45%",lines:[[ac,"You really are the best. That is exactly why I chose you."],[oc,"You. You hired me."],[ac,"I never wanted the chip, hunter."]]},{img:AS,from:"50% 40%",lines:[[ac,"Goodnight."]],after:"shot"},{img:RS,from:"50% 50%",lines:[[ac,"Seal him. Keep the gene alive, whatever it takes."],["Lab technician","Subject stable. Beginning cryo-storage."]]},{card:"50 YEARS LATER",lines:[["",""]],hold:3.2},{img:CS,from:"55% 45%",fx:"alarm",lines:[["","MILITARY RESEARCH FACILITY  //  2149"],["System","Subject K. Gene fusion with alien tissue: 61 percent. Vital signs rising."],["Lab technician","He is waking up. That is not possible."]]},{card:"NIGHTFALL",sub:"Prelude complete  //  To be continued",lines:[["",""]],hold:5}]},IS=`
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
`;let je,Ye=null;function yn(i,e,t){const n=document.createElement(i);return e&&(n.className=e),t.appendChild(n),n}function LS(){const i=document.createElement("style");i.textContent=IS,document.head.appendChild(i),je=yn("div","",document.body),je.id="story",je.hidden=!0,je.imgs=[yn("div","img",je),yn("div","img",je)],je.alarm=yn("div","alarm",je),yn("div","bar t",je),yn("div","bar b",je);const e=yn("div","sub",je);je.who=yn("div","who",e),je.line=yn("div","line",e),je.card=yn("div","card",je),je.cardTitle=yn("b","",je.card),je.cardSub=yn("small","",je.card),je.flash=yn("div","flash",je),je.skip=yn("div","skip",je),je.addEventListener("pointerdown",t=>{t.stopPropagation(),t.target===je.skip?Bc():kc()}),window.addEventListener("keydown",t=>{Ye&&(t.preventDefault(),t.stopPropagation(),!t.repeat&&(t.code==="Escape"||t.code==="KeyP"?Bc():kc()))},!0)}function Um(i,e){je||LS(),Ye={shots:PS[i],hooks:e,shot:-1,line:0,t:0,lineT:0,flip:0,padPrev:[!0,!0,!0,!0]},je.hidden=!1,je.skip.textContent=document.documentElement.classList.contains("gamepad")?"A  NEXT     B  SKIP":matchMedia("(pointer:coarse)").matches?"SKIP  ›":"CLICK / ENTER  NEXT     ESC  SKIP",je.imgs.forEach(n=>{n.classList.remove("on"),n.style.backgroundImage=""}),je.card.classList.remove("on"),je.alarm.classList.remove("on"),nf(0)}const Nm=()=>!!Ye;function nf(i){const e=Ye.shots[i];if(!e){Bc();return}Ye.shot=i,Ye.line=0,Ye.t=0;const t=je.imgs[Ye.flip];je.imgs[1-Ye.flip].classList.remove("on"),e.img&&(Ye.flip=1-Ye.flip,t.style.transition="none",t.classList.remove("on"),t.style.backgroundImage=`url(${e.img})`,t.style.transformOrigin=e.from||"50% 50%",t.offsetWidth,t.style.transition="",requestAnimationFrame(()=>t.classList.add("on"))),je.alarm.classList.toggle("on",e.fx==="alarm"),e.fx==="alarm"&&Ye.hooks.sfx?.("alarm"),je.card.classList.toggle("on",!!e.card),je.cardTitle.textContent=e.card||"",je.cardSub.textContent=e.sub||"",e.card&&Ye.hooks.sfx?.("boom"),Fm()}function Fm(){const i=Ye.shots[Ye.shot],[e,t]=i.lines[Ye.line];je.who.textContent=e,je.line.textContent=t,Ye.lineT=0,Ye.lineDur=i.hold||Math.max(2.6,1.2+t.length*.055),t&&Ye.hooks.sfx?.("tick")}function kc(){if(!Ye)return;const i=Ye.shots[Ye.shot];if(Ye.line+1<i.lines.length){Ye.line++,Fm();return}if(i.after==="shot"){Ye.hooks.sfx?.("shot"),je.flash.style.transition="none",je.flash.style.opacity=1,je.imgs.forEach(t=>t.classList.remove("on")),je.who.textContent=je.line.textContent="",requestAnimationFrame(()=>{je.flash.style.transition="opacity 1.6s",je.flash.style.opacity=0});const e=Ye.shot+1;Ye.wait=1.8,Ye.waitShot=e;return}nf(Ye.shot+1)}function Bc(){if(!Ye)return;const i=Ye.hooks.done;Ye=null,je.hidden=!0,je.alarm.classList.remove("on"),i?.()}function DS(i){if(!Ye)return;if(Ye.wait){Ye.wait-=i,Ye.wait<=0&&(Ye.wait=0,nf(Ye.waitShot));return}Ye.lineT+=i,Ye.lineT>Ye.lineDur&&kc();let e=null;try{e=[...globalThis.TrocaderoPad?.read()??navigator.getGamepads?.()??[]].find(t=>t?.connected)}catch{}if(e){const t=[0,1,9,2].map(s=>e.buttons[s]?.pressed),n=s=>t[s]&&!Ye.padPrev[s];if(n(1)||n(2)){Ye.padPrev=t,Bc();return}(n(0)||n(3))&&kc(),Ye&&(Ye.padPrev=t)}}const US="?v=1",NS={carbine:["carbine1","carbine2","carbine3"],carbineStreet:["carbine-street"],carbineRoom:["carbine-room"],guard:["guard1","guard2","guard3"],guardFar:["guard-far"],droneGun:["drone-gun1","drone-gun2"],droneGunFar:["drone-gun-far"],reload:["reload"],reloadDone:["reload-done"],dry:["dry"],thunder:["thunder1","thunder2"],rain:["rain"],music:["music"],musicBuild:["music-build"],rattle:["drone-rattle"],clank:["drone-clank1","drone-clank2","drone-clank3","drone-clank4"],droneHit:["drone-hit1","drone-hit2","drone-hit3","drone-hit4"],crash:["drone-crash1","drone-crash2"],droneFail:["drone-fail1","drone-fail2","drone-fail3"],robotHit:["robot-hit1","robot-hit2","robot-hit3","robot-hit4"],robotDie:["robot-die1","robot-die2","robot-die3"]},si={},cu={};let ut,cc,zc,Nr,Gi,Ns,as;function FS(i,e,t){if(ut)return;ut=i;const n=ut.createDynamicsCompressor();n.threshold.value=-8,n.knee.value=8,n.ratio.value=6,n.attack.value=.002,n.release.value=.2,cc=e,zc=ut.createGain(),zc.connect(n).connect(cc),Ns=ut.createBiquadFilter(),Ns.type="lowpass",Ns.frequency.value=18e3,Gi=ut.createGain(),Gi.gain.value=0,Ns.connect(Gi).connect(cc),as=ut.createBiquadFilter(),as.type="lowpass",as.frequency.value=18e3,Nr=ut.createGain(),Nr.gain.value=0,as.connect(Nr).connect(cc),Om(t);for(const[s,r]of Object.entries(NS))si[s]=[],(async()=>{for(const o of r)try{const a=await fetch("audio/"+o+".mp3"+US);si[s].push(await ut.decodeAudioData(await a.arrayBuffer()))}catch(a){console.warn("Sound unavailable",o,a.message)}s==="rain"&&OS("rain",Ns),(s==="music"||s==="musicBuild")&&km()})()}let nl=.4,op=[];function Om(i){nl=i}function km(){if(!ut||!si.music?.length||!si.musicBuild?.length)return;for(const n of op)try{n.stop()}catch{}const i=ut.currentTime+.05,e=ut.createBufferSource(),t=ut.createBufferSource();e.buffer=si.musicBuild[0],t.buffer=si.music[0],t.loop=!0,e.connect(as),t.connect(as),e.start(i),t.start(i+e.buffer.duration),op=[e,t]}function OS(i,e){const t=si[i]?.[0];if(!t)return;const n=ut.createBufferSource();return n.buffer=t,n.loop=!0,n.connect(e),n.start(),n}function kS(i){const e=si[i];if(e?.length)return cu[i]=((cu[i]??-1)+1)%e.length,e[cu[i]]}function Nn(i,{gain:e=1,rate:t=1,pan:n=0,tone:s=0,delay:r=0,dest:o=zc}={}){const a=kS(i);if(!a||!ut)return!1;const c=ut.createBufferSource(),l=ut.createGain(),u=ut.createStereoPanner();c.buffer=a,c.playbackRate.value=t,l.gain.value=e,u.pan.value=Math.max(-1,Math.min(1,n));let h=c;if(s){const f=ut.createBiquadFilter();f.type="lowpass",f.frequency.value=s,c.connect(f),h=f}return h.connect(l).connect(u).connect(o),c.start(ut.currentTime+r),!0}function Ys(i,e,t){const n=t.x-i.x,s=t.z-i.z,r=Math.hypot(n,s)||.001;return{d:r,pan:(n*Math.cos(e)-s*Math.sin(e))/r*.85}}const fs=()=>.96+Math.random()*.08;function Bm(i){return Nn("carbine",{gain:.62,rate:fs()})?(Nn(i?"carbineRoom":"carbineStreet",{gain:i?.42:.5,rate:fs(),delay:.012}),!0):!1}function ap(i,e,t,n,s){const{d:r,pan:o}=Ys(e,t,n),a=r>16,c=1,l=(i?.5:.58)*c/(1+r*.085);return Nn(i?a?"droneGunFar":"droneGun":a?"guardFar":"guard",{gain:l,pan:o,rate:(i?1.12:1)*fs(),tone:16e3/(1+r*.05)})}const BS=()=>Nn("reload",{gain:.55}),zS=()=>Nn("reloadDone",{gain:.55}),HS=()=>Nn("dry",{gain:.5});function GS(){return Nn("thunder",{gain:.95,rate:.94+Math.random()*.12})}function VS(i,e,t){const{d:n,pan:s}=Ys(i,e,t);return Nn("droneHit",{gain:.55/(1+n*.06),pan:s,rate:fs()})}function WS(i,e,t){const{d:n,pan:s}=Ys(i,e,t);return Nn("droneFail",{gain:.6/(1+n*.06),pan:s,rate:fs(),tone:16e3/(1+n*.04)})}function jS(i,e,t){const{d:n,pan:s}=Ys(i,e,t);return Nn("robotHit",{gain:.6/(1+n*.06),pan:s,rate:fs()})}function XS(i,e,t){const{d:n,pan:s}=Ys(i,e,t);return Nn("robotDie",{gain:.75/(1+n*.06),pan:s,rate:fs(),tone:15e3/(1+n*.04)})}function qS(i,e,t){const{d:n,pan:s}=Ys(i,e,t);return Nn("crash",{gain:.8/(1+n*.07),pan:s,rate:fs(),tone:15e3/(1+n*.04)})}const aa=new Map;function cp(i,e,t,n,s){if(!ut||!si.rattle?.length)return;let r=aa.get(i);if(!s){r&&(r.g.gain.setTargetAtTime(0,ut.currentTime,.08),r.on=!1);return}if(!r){const c=ut.createBufferSource(),l=ut.createGain(),u=ut.createStereoPanner();c.buffer=si.rattle[0],c.loop=!0,c.playbackRate.value=.92+Math.random()*.18,l.gain.value=0,c.connect(l).connect(u).connect(zc),c.start(ut.currentTime,Math.random()*si.rattle[0].duration),r={s:c,g:l,pn:u,next:Math.random()*1.5,on:!0},aa.set(i,r)}const{d:o,pan:a}=Ys(e,t,i.p);r.on=!0,r.g.gain.setTargetAtTime(.36/(1+o*.22),ut.currentTime,.1),r.pn.pan.setTargetAtTime(a,ut.currentTime,.05),(r.next-=n)<0&&o<22&&(r.next=.55+Math.random()*1.7,Nn("clank",{gain:.4/(1+o*.16),pan:a,rate:.9+Math.random()*.25}))}function KS(){if(ut)for(const i of aa.values())i.g.gain.setTargetAtTime(0,ut.currentTime,.05)}function YS(){for(const i of aa.values())try{i.s.stop()}catch{}aa.clear()}let Hc=!1;function lp(i){if(!(i===Hc||!ut||!Gi)&&(Hc=i,i)){const e=ut.currentTime;Nr.gain.setTargetAtTime(.06*nl,e,.3),Gi.gain.setTargetAtTime(.1,e,.3)}}function JS(i,e,t){if(!ut||!Gi||Hc)return;const n=ut.currentTime;Gi.gain.setTargetAtTime(i?.5:e?.07:.16,n,.6),Ns.frequency.setTargetAtTime(i?t?2400:18e3:e?700:1300,n,.4),Nr.gain.setTargetAtTime(.42*nl*(i?1:.85),n,.8),as.frequency.setTargetAtTime(t?1800:i?18e3:5200,n,.5)}function sf(){if(!ut||!Gi||Hc)return;const i=ut.currentTime;Gi.gain.setTargetAtTime(.22,i,.6),Ns.frequency.setTargetAtTime(3e3,i,.4),Nr.gain.setTargetAtTime(.42*nl,i,.8),as.frequency.setTargetAtTime(18e3,i,.5)}const ye=i=>document.getElementById(i),dh=ye("rain"),Es=dh.getContext("2d");let zm,Hm,Gm,Mc=0,up=1,Vm,Wm,jm,Xm,sn,Lt,Fr,Sc,fi,Ao,qm,Gc,Vt=!1,ks=!1,Bs,Bi,Wn,ts,ti,jt,us,ss,ca,js,Mi,Or,rs={},kr=[0,0],wc=!1,At,zs;const bi=[],hp=new Zr,Km=new bt,ZS=Array.from({length:190},()=>[Math.random(),Math.random(),Math.random()]);function rf(){if(dh.width=innerWidth,dh.height=innerHeight,!sn)return;const i=Math.min(1,1440/innerWidth);sn.setSize(innerWidth,innerHeight),Fr.setSize(innerWidth*i,innerHeight*i),Lt.aspect=innerWidth/innerHeight,Lt.updateProjectionMatrix()}onresize=rf;rf();function il(){At||(At=new AudioContext,zs=At.createGain(),zs.connect(At.destination),FS(At,zs,ye("music").value/10)),At.resume(),zs.gain.value=wc?0:ye("volume").value/10,Om(ye("music").value/10),Vt||sf()}function Ym(){if(!At||GS())return;const i=At.currentTime,e=3.2,t=At.createBuffer(1,At.sampleRate*e,At.sampleRate),n=t.getChannelData(0);let s=0;for(let c=0;c<n.length;c++)s=s*.97+(Math.random()-.5)*.3,n[c]=s*(1+Math.sin(c/At.sampleRate*9)*.4);const r=At.createBufferSource(),o=At.createBiquadFilter(),a=At.createGain();r.buffer=t,o.type="lowpass",o.frequency.setValueAtTime(900,i),o.frequency.exponentialRampToValueAtTime(120,i+e),a.gain.setValueAtTime(0,i),a.gain.linearRampToValueAtTime(1.1,i+.08),a.gain.exponentialRampToValueAtTime(.001,i+e),r.connect(o),o.connect(a),a.connect(zs),r.start(i),r.stop(i+e)}function rn(i,e,t=.12,n="sine"){if(!At)return;const s=At.createOscillator(),r=At.createGain(),o=At.currentTime;s.type=n,s.frequency.value=i,s.frequency.exponentialRampToValueAtTime(e,o+t),s.connect(r),r.connect(zs),r.gain.value=.19,r.gain.exponentialRampToValueAtTime(.001,o+t),s.start(),s.stop(o+t)}function QS(i,e,t,n){if(!At)return;const s=At.currentTime,r=At.createBuffer(1,At.sampleRate*i,At.sampleRate),o=r.getChannelData(0);for(let u=0;u<o.length;u++)o[u]=(Math.random()*2-1)*Math.exp(-u/At.sampleRate*n);const a=At.createBufferSource(),c=At.createBiquadFilter(),l=At.createGain();a.buffer=r,c.type="lowpass",c.frequency.value=e,l.gain.value=t,a.connect(c),c.connect(l),l.connect(zs),a.start(s)}function ph(i){if(i==="tick")rn(1900,1500,.035,"square");else if(i==="alarm")for(let e=0;e<4;e++)setTimeout(()=>rn(880,440,.42,"sawtooth"),e*550);else i==="shot"?(Bm(!0)||QS(1.4,5200,1.6,7),rn(150,38,.5,"sawtooth")):i==="boom"&&Ym()}let ui=0,fp=!1,Jm=0,lu=!1;ye("sound").onclick=()=>{wc=!wc,il(),ye("waves").setAttribute("d",wc?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14")};ye("volume").oninput=il;ye("music").oninput=il;{const i=document,e=i.documentElement;i.fullscreenEnabled||i.webkitFullscreenEnabled||(ye("full").hidden=!0),ye("full").onclick=async t=>{t.stopPropagation();try{i.fullscreenElement||i.webkitFullscreenElement?await(i.exitFullscreen||i.webkitExitFullscreen).call(i):await(e.requestFullscreen||e.webkitRequestFullscreen).call(e)}catch{ye("full").title="Fullscreen unavailable in this browser"}}}ye("info").innerHTML=["Move|W A S D","Sprint|Shift","Look|Mouse / arrows","Fire|Left click / Space","Focus|Right click","Crouch|C","Lean left / right|Hold Z / X","Threat pulse|Q","Bullet time|B","Recharge|R","Lift / chip|E","Wipe lens|V","Pause|Esc / P"].map(i=>"<label>"+i.replace("|","<span>")+"</span></label>").join("")+(matchMedia("(pointer:coarse)").matches?"Drag left pad to move. Swipe to look. Hold ◎ to fire.":"");function sl(i){ye("panel").hidden=!i,ye("home").hidden=!!i,ye("info").hidden=i!=="Controls",ye("prefs").hidden=i!=="Settings",document.querySelector("h2").textContent=i||""}ye("controls").onclick=()=>sl("Controls");ye("settings").onclick=()=>sl("Settings");ye("back").onclick=()=>sl();function dp(){sn=new Fy({antialias:!1}),document.body.prepend(sn.domElement),Lt=new un(77,1,.025,180),we.add(Lt),Fr=new wi(1,1,{depthTexture:new Nh(1,1),generateMipmaps:!0,minFilter:xi}),Sc=new ua,fi=new fn({uniforms:{...Er,slowMo:{value:0},frame:{value:Fr.texture},time:{value:0},damage:{value:0},lens:{value:oa},lensAmt:{value:1},flash:{value:0},focus:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 uniform sampler2D frame,lens;uniform float time,damage,slowMo,lensAmt,flash,focus;varying vec2 v;
 ${BM}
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
 }`}),Sc.add(new pe(new St(2,2),fi)),Sc.children[0].frustumCulled=!1,zm=IM(),Wm=s2(),Hm=tS(),Xm=cS(),Gm=MS(we,gm,Ym),rf();const i=[];for(let s=0;s<2300;s++){const r=Math.random()*22-11,o=Math.random()*14,a=Math.random()*32-16;i.push(r,o,a,r-.025,o-.28,a)}const e=new pt;e.setAttribute("position",new ze(i,3)),Gc=new Vp(e,new Dh({color:11790079,transparent:!0,opacity:.21,depthWrite:!1})),we.add(Gc),Ao=new ct,Lt.add(Ao);let t;Vm=i2(Ao,Lt,s=>{t=aS(Ao,sn,s)}),jm=(s,r,o,a,c)=>t.update(s,r,o,a,c,ti),qm=yt(Ao,t.muzzle.x,t.muzzle.y,t.muzzle.z,.5,.5,16761466);const n=new qs(16774109,3.2,8);n.position.set(-.28,.34,-.3),Lt.add(n),Oc.forEach((s,r)=>gh.push(dS(r)));for(let s=0;s<6;s++)Zm.push(e2());mh.push({world:we,root:we,walls:Ks,update(){}})}const $S=ye("brief").textContent;let la=!1;ye("take").onclick=()=>{la=!0};const mh=[],gh=[],Zm=[];let Pt=0,Dn,vi=0,Vo=0;function of(i){Oy(),zM(),DM(),YS(),Pt=i,Dn=mh[i]??(mh[i]=$M(i));const e=Dr[i],t=i===5?[]:i?e.guards:Oc;Dn.root.add(Lt),Lt.position.set(0,1.57,i?5:118),jt=0,us=i?.012:.076,Ln.visible=i===5,Ln.visible&&Dn.root.add(Ln),bi.length=0,gh.forEach((n,s)=>{const r=(s+i)%gh.length;n.g.visible=!1,!(r>=t.length)&&(Dn.root.add(n.g),Hy(n,r),n.down=0,n.weight=0,n.lean=0,n.duck=0,n.burst=0,n.slot=r,n.seed=r*2.17,n.alert=!1,n.phase=r,n.hp=3,n.g.rotation.set(0,0,0),n.body.rotation.set(0,0,0),n.head.visible=!0,n.aura.visible=!0,n.pulse.visible=!1,n.timer=2.3+r%3*.56,n.flinch=0,n.p.set(t[r][0],0,t[r][1]),bi.push(n))}),Zm.forEach((n,s)=>{if(s>=e.bots.length||i===5){n.g.visible=!1;return}n.patrol=!i&&s>=2,Dn.root.add(n.g),n.hp=2,n.down=0,n.phase=2.5*s,n.timer=n.patrol?1.8+.27*(s%3):3.35+s*.84,n.flinch=0,n.g.visible=!1,n.bank=0,n.origin=e.bots[s],n.p.set(n.origin[0]+ot(n.origin[1]),2.32,n.origin[1]),bi.push(n)}),i?(Bs=Math.min(100,Bs+30),Bi=18,Vo=2.7):Vo=0,Wn=ts=ss=ca=Or=0,la=!1,ui=0,ye("alarm").hidden=!0,ye("take").hidden=!0}function ew(){vi=1.22,ye("ride").hidden=!1,ye("ride").innerHTML="<span>SANEI &nbsp; / &nbsp; ASCENDING</span><strong>0"+(Pt+1)+"F</strong><span>"+Dr[Pt+1].name+"</span>",ye("take").hidden=!0,js=!1,Mi=!1,ye("sight").setAttribute("aria-pressed",!1),rn(230,630,.45)}function rl(i=!1,e=!1){if(!(Vt||Nm()||performance.now()<Jm)){if(il(),rn(170,540,.32),!ks&&!e&&!fp){if(fp=!0,!sn)try{dp()}catch(t){console.error(t),ye("city").textContent="WebGL 2 required";return}Um("intro",{sfx:ph,done:()=>rl(i||Tt.using,!0)});return}if(!sn)try{dp()}catch(t){console.error(t),ye("city").textContent="WebGL 2 required";return}ks||(km(),Bs=100,Bi=18,Wn=ts=ti=jt=us=ss=ca=Or=0,vi=0,ye("ride").hidden=!0,of(0)),la=!1,ye("take").hidden=!0,Vt=!0,ks=!1,document.body.className="play",ye("hud").hidden=!1,!i&&matchMedia("(pointer:fine)").matches&&sn.domElement.requestPointerLock?.()?.catch(()=>{})}}ye("start").onclick=()=>rl();(["phil526.github.io","trocaderoarcade.com","www.trocaderoarcade.com"].includes(location.hostname)||/[?&]arcade\b/.test(location.search))&&(ye("arcade").hidden=!1,ye("arcade").onclick=()=>{rn(300,160,.2),setTimeout(()=>location.href="https://phil526.github.io/",200)});/[?&]debug\b/.test(location.search)&&(window.__nf={get enemies(){return bi},teleport(i,e,t=0,n=0){Lt.position.x=i,Lt.position.z=e,jt=t,us=n},get floor(){return Pt},enter:i=>of(i),get info(){return{...sn.info.render,lights:(()=>{let i=0;return we.traverse(e=>{e.isLight&&i++}),i})(),geo:sn.info.memory.geometries,tex:sn.info.memory.textures}},get flash(){return Mc}});function ds(i="Paused"){!Vt&&!ks||(Qh(),Vt=!1,ks=i==="Paused",rs={},kr=[0,0],js=Mi=!1,ye("sight").setAttribute("aria-pressed",!1),KS(),sf(),document.exitPointerLock?.(),document.body.className="",ye("hud").hidden=!0,ye("city").innerHTML="<b></b>"+i,ye("brief").textContent=i==="Prelude complete"?"The chip was bait. Fifty years later, in a military lab, he wakes. To be continued.":$S,ye("start").querySelector("strong").textContent=ks?"Resume":"Redeploy",ye("quit").hidden=!ks)}ye("quit").onclick=()=>ds("Aborted");ye("pause").onclick=()=>ds();onblur=()=>{Vt&&ds()};document.onpointerlockchange=()=>{Vt&&!document.pointerLockElement&&ds()};function af(){Vt&&!vi&&UM()&&rn(560,48,.65,"triangle")}ye("slow").onclick=af;function cf(){Vt&&!vi&&HM(ti,Lt)&&rn(1280,90,.52,"sine")}ye("scan").onclick=cf;function ol(){Vt&&!Wn&&Bi<18&&(Wn=tf,BS()||rn(220,55,.38))}ye("reload").onclick=ol;ye("sight").onclick=()=>{Vt&&(Mi=!Mi,ye("sight").setAttribute("aria-pressed",Mi))};onkeydown=i=>{if(!i.repeat){if(i.code==="Escape"||i.code==="KeyP"){Vt?ds():sl();return}if(!Vt){i.code==="Enter"&&ye("panel").hidden&&document.activeElement!==ye("full")&&document.activeElement!==ye("sound")&&document.activeElement!==ye("settings")&&document.activeElement!==ye("controls")&&document.activeElement!==ye("quit")&&(i.preventDefault(),rl());return}i.code==="KeyC"&&!vi&&Zh(0),(i.code==="KeyZ"||i.code==="KeyX")&&Qh(),i.code==="KeyB"&&af(),i.code==="KeyV"&&bS(),i.code==="KeyQ"&&cf(),rs[i.code]=!0,i.code==="KeyR"&&ol()}};onkeyup=i=>rs[i.code]=!1;oncontextmenu=i=>i.preventDefault();function bh(i,e){const t=43e-5*ye("speed").value*(Mi?.56:1);jt-=i*t,us=Ht.clamp(us-e*t,-1.25,1.25)}for(const[i,e]of[["duck",0],["leftLean",-1],["rightLean",1]])ye(i).onclick=()=>{Vt&&!vi&&Zh(e)};const Vc={};onpointerdown=i=>{!Vt||["take","pause","reload","scan","slow","duck","leftLean","rightLean","sight"].includes(i.target.id)||(i.pointerType==="touch"?(Vc[i.pointerId]={id:i.target.id,x:i.clientX,y:i.clientY},i.target.id==="fire"&&(js=!0)):(document.pointerLockElement||sn.domElement.requestPointerLock?.()?.catch(()=>{}),i.button===0&&(js=!0),i.button===2&&(Mi=!0)))};onpointermove=i=>{if(!Vt)return;const e=Vc[i.pointerId];if(e){let t=i.clientX-e.x,n=i.clientY-e.y;e.id==="move"?kr=[t/36,n/36]:(bh(t*2,n*2),e.x=i.clientX,e.y=i.clientY)}else i.pointerType==="mouse"&&bh(i.movementX,i.movementY)};onpointercancel=onpointerup=i=>{const e=Vc[i.pointerId];e?.id==="move"&&(kr=[0,0]),(e?.id==="fire"||!e&&i.button===0)&&(js=!1),i.button===2&&(Mi=!1),delete Vc[i.pointerId]};function Fs(i,e){const t=i.distanceTo(e);return hp.set(i,Km.subVectors(e,i).normalize()),!Dn.walls.some(n=>hp.intersectBox(n,new bt)?.distanceTo(i)<t)}function tw(){if(ca>0||Wn)return;if(!Bi){HS(),ol();return}Bi--,ca=.135,ss=1,Pt||nS(Lt.position),Bm(Pt>0||Lt.position.z<-7)||(rn(390,38,.2,"triangle"),rn(110,25,.22,"sawtooth"));let i,e=100;const t=Lt.getWorldDirection(new bt);for(const n of bi)if(n.hp&&n.g.visible){const s=n.p.clone();n.drone||(s.y=1.12-n.duck);const r=s.clone().sub(Lt.position).dot(t);if(r<=0||r>=e)continue;const o=t.clone().multiplyScalar(r).add(Lt.position);n.drone||(s.y=Ht.clamp(o.y,.25,1.72-n.duck)),o.distanceTo(s)<.4+r*.009&&Fs(Lt.position,s)&&Fs(Lt.position,o)&&(e=r,i=n)}if(i){Or=.13,i.flinch=.16;const n=--i.hp===0;i.drone?(n?WS:VS)(Lt.position,jt,i.p):(n?XS:jS)(Lt.position,jt,i.p),n&&(i.down=.001,rn(850,85,.18))}}function _r(i,e,t,n=!1){for(const[s,r]of[["x",e],["z",t]]){const o=i[s];i[s]+=r,xh(Km.set(i.x,n?i.y:.5,i.z),n?.78:.38)||(i[s]=o)}}function xh(i,e){const t=i.x-ot(i.z);return!(Pt?Math.abs(i.x)>7.56||Math.abs(i.z)>5.6:i.z>123.05||i.z<-41.2||t>(i.z<-6?11.36:7.33)||(i.z<-16?t<-11.36:t<-14.97||t<-7.33&&!(i.z>=26&&i.z<=34||i.z>=-14&&i.z<=-10||t<-9.88&&i.z>=-15.25&&i.z<=33.62)))&&!Dn.walls.some(s=>s.distanceToPoint(i)<e)}function nw(i){if(vi>0){if(vi=Math.max(0,vi-i),vi>0)return;of(Pt+1),ye("ride").hidden=!0,rn(850,1170,.2)}Vo=Math.max(0,Vo-i),ti+=i,ca-=i,ts=Math.max(0,ts-i*2),ss=Math.max(0,ss-i*8),Or-=i,Wn>0&&(Wn-=i)<=0&&(Wn=0,Bi=18,zS()||rn(550,990)),ui>0&&(ui-=i,rs={},kr=[0,0],js=Mi=!1,Tt.x=Tt.z=Tt.turn=Tt.tilt=0,Tt.fire=Tt.focus=!1,ts=.45+.4*Math.sin(ti*9),jt+=i*.35*Math.sin(ti*1.3),ui<=0&&(ui=0,Vt=!1,Qh(),document.exitPointerLock?.(),ye("hud").hidden=!0,Um("ending",{sfx:ph,done:()=>{Vt=!0,ds("Prelude complete"),ye("alarm").hidden=!0,Jm=performance.now()+1500}})));const e=Mi||Tt.focus,t=i*.7*ye("stickSpeed").value*(e?.47:1);jt-=Tt.turn*Math.abs(Tt.turn)*t,us=Ht.clamp(us-Tt.tilt*Math.abs(Tt.tilt)*t*.78,-1.25,1.25);const n=I=>rs[I]?1:0;bh((n("ArrowRight")-n("ArrowLeft"))*i*800,(n("ArrowDown")-n("ArrowUp"))*i*600);const s=n("KeyD")-n("KeyA")+kr[0]+Tt.x,r=n("KeyS")-n("KeyW")+kr[1]+Tt.z;Tt.stance!==void 0&&Zh(Tt.stance);const o=By(rs),a=!o.low&&!o.side&&(Tt.sprint||n("ShiftLeft")||n("ShiftRight")),c=(a?7:o.low?1.86:e||o.side?2.4:4.6)*i/Math.max(1,Math.hypot(s,r)),l=ky(Lt),u=ye("shake").value/5,h=l.x,f=l.z;_r(l,(s*Math.cos(jt)+r*Math.sin(jt))*c,(r*Math.cos(jt)-s*Math.sin(jt))*c),Vm({dt:i,t:ti,p:l,yaw:jt,pitch:us,aim:e,run:a,advance:Math.hypot(l.x-h,l.z-f),strafe:s,loading:Wn,kick:ss,damage:ts,shake:u});const d=l.x,g=l.z;zy(Lt,jt,i,o,xh);const b=NM(i,Tt.using),m=gi.clock;Pt||zm(m,l);const p=!Pt&&l.z>-7;up=xS(i,p?1:0,Math.hypot(l.x-h,l.z-f)/i),Mc=Pt?0:Gm(m,i,l,p),JS(p,Pt,gi.mix>.5),Pt||bM(m),vm.value=m;const x=xm.userData.shader;if(x&&(x.uniforms.lightning.value=Mc),Dn.update(m),qm.visible=ss>.54,jm(Bi,Wn>0,ss,Wn/tf,gi.mix),Pt||(Gc.position.set(l.x,Math.floor(m*1.2)*14-m*16.8,Math.max(10,l.z)),Gc.visible=l.z>-8,Wm(m,l.z),Hm(m,b,Lt),Xm(m,l.z),we.getObjectByName("wetRoad").visible=l.z>-7||Math.cos(jt)<.8,we.fog.color.set(l.z<-6?1052434:2500659)),Ln.position.set(0,1.58+.066*Math.sin(m*2),-4.85),Ln.rotation.y=m*1.6,(Tt.fire||js||rs.Space)&&tw(),!Vt)return;const v=OM(b,l,Dn.walls);if(v&&(Bs=Math.max(0,Bs-v),ts=v>=9?.88:.63),bi.forEach((I,G)=>{if(!I.hp){I.drone?(cp(I,l,jt,b,!1),I.p.y=Math.max(.16,I.p.y-b*5),I.g.rotation.z+=b*9,I.p.y<=.16&&I.g.visible&&(I.g.visible=!1,qS(l,jt,I.p))):I.down<1&&ep(I,b,0,m);return}if(I.patrol&&I.hp){const[K,Y]=I.origin,he=m*.54+I.phase+2.4,ie=Y+7*Math.sin(he),fe=ot(ie)+K*(2.98+.58*Math.sin(he*2.3));I.bank=Ht.damp(I.bank,Ht.clamp((I.p.x-fe)*.17,-.37,.37),8,b),I.p.set(fe,3.07+.21*Math.cos(he*3),ie)}const L=l.distanceTo(I.p);if(I.g.visible=L<34&&!(l.z<-17&&I.p.z>-6)&&!(l.z>-6&&I.p.z<-17),I.drone&&cp(I,l,jt,b,I.g.visible),!I.g.visible)return;if(I.drone){const[K,Y]=I.origin,he=m*1.75+I.phase,ie=K+.94*Math.tanh(1.9*Math.sin(he)),fe=I.p.x;I.patrol||_r(I.p,(ie-I.p.x)*b*4,(Y+.61*Math.cos(he*.83)-I.p.z)*b*4,!0),I.patrol||(I.bank=Ht.damp(I.bank,(fe-I.p.x)/b*.16,9,b));const Xe=L<13&&Fs(I.p,l);I.alert=Xe,t2(I,l,m,b,Xe),Xe&&I.flinch<=0&&(I.timer-=b,I.timer<=0&&(Gd(Dn.root,I,l),I.timer=3.7,ap(!0,l,jt,I.p)||rn(780,110,.28,"triangle")));return}const V=I.p.clone();V.y=1.61-I.duck;const H=L<16&&Fs(V,l);I.alert=H;const ne=I.p.x-l.x,oe=I.p.z-l.z,me=Math.hypot(ne,oe);me<1&&me>.001&&_r(I.p,ne*(1-me)/me,oe*(1-me)/me);const Ie=I.p.x,He=I.p.z,nt=Gy(I,l,H,b,bi,xh,Fs,_r),rt=nt&&I.hidden>0,J=Pt||G>=3||I.p.z<Oc[G][1]+3,$=m*(2.65+.14*G)+I.seed,Me=Math.max(0,Math.sin($))**3,Le=Math.sin($*.86+1.2),Te=H&&I.timer<.54,it=H&&!Te?Le*(.35+2.7*Le*Le):0;I.duck=Ht.damp(I.duck,rt?.77:nt?0:H?.27*Math.max(0,-Math.cos($*1.23))**3:0,10,b),I.burst=Ht.damp(I.burst,H&&J&&L>4?Me:0,9,b);const xt=H||nt?Math.atan2(I.lastSeen.x-I.p.x,I.lastSeen.z-I.p.z):.31*Math.sin(m*.75+G),U=xt-I.g.rotation.y;if(I.g.rotation.y+=Math.atan2(Math.sin(U),Math.cos(U))*(1-Math.exp(-b*9)),!nt&&H&&me>.01){const K=I.flinch>0?-1.8:Te?0:L<2.3?-1.45:J&&L>3.8?1.35+2.18*Me:0,Y=b/me;_r(I.p,(-ne*K+oe*it)*Y,(-oe*K-ne*it)*Y)}else if(!nt&&!H){const K=Pt?Dr[Pt].guards[I.slot]:Oc[G];_r(I.p,(K[0]+.88*Math.sin($*.47)-I.p.x)*b*.77,(K[1]+.5*Math.cos($*.63)-I.p.z)*b*.77)}const ee=((I.p.x-Ie)*Math.cos(xt)-(I.p.z-He)*Math.sin(xt))/b;I.lean=Ht.damp(I.lean,Ht.clamp(ee*.37,-1,1),11,b),ep(I,b,Math.hypot(I.p.x-Ie,I.p.z-He),m);const Z=Dn.root.worldToLocal(I.pulse.getWorldPosition(new bt));I.alert=H&&!rt&&Fs(Z,l)&&Fs(V,Z),I.alert&&I.flinch<=0&&(I.timer-=b,I.timer<=0&&(Gd(Dn.root,I,l),I.goal?.cover&&!I.goal.path.length&&(I.hidden=1.41),I.timer=3.45,ap(!1,l,jt,I.p)||rn(100,28,.37,"sawtooth")))}),Bs<=0){ds("Signal lost");return}const[_,S]=Dr[Pt].exit,T=Math.hypot(d-_,g-S)<(Pt===0?2.35:1.98),R=Pt===5,A=R?"Take chip":"Lift to 0"+(Pt+1)+"F";if(ye("take").hidden=!T||ui>0,ye("take").textContent=(Tt.using?"A / ×  ":matchMedia("(pointer:coarse)").matches?"":"[E]  ")+A,T&&!ui&&(rs.KeyE||Tt.take||la)){R?ui||(rn(340,1060,.65),ui=2.4,Ln.visible=!1,ph("alarm"),ye("alarm").hidden=!1,ye("take").hidden=!0):ew();return}la=!1;const[M,y,D]=Pt?[_,S,"0"+Pt+"F  /  "+(R?"Recover K-09":A)]:l.x<-7.33&&l.z>=-15.5?l.z>25&&l.x>-10?[-12.55,30,"Turn into service alley"]:l.z>-10?[-12.55,-12,"Service entrance"]:[-6,-12,"Enter reception"]:l.z>36?jy(l):l.z>-6?[0,-6,"Enter Sanei Labs"]:l.z>-16?[4,-16,"Enter Research 02"]:l.z>-27?[-3.5,-27,"Reach lift lobby"]:l.z>-36?[-3.5,-37,"Reach the lift"]:[2,-39.8,"Lift to 01F"],N=Math.atan2(M-l.x,l.z-y)+jt,O=Math.cos(N)>.88?"↑":Math.sin(N)>0?"→":"←";ye("goal").textContent=D+"  "+O+"  "+Math.ceil(Math.hypot(M-l.x,y-l.z))+" m",ye("hp").textContent="+ "+Bs,ye("ammo").textContent=Wn?"Recharging":Bi+" / 18",ye("hint").textContent=Vo>0?Dr[Pt].name+"  //  "+(Pt===5?"K-09 LOCATED":"LIFT ARRIVED"):Pt===5?ui?"VAULT SEALED  //  INTRUSION DETECTED":"No guards. No drones. Too quiet.":Pt?"Guards "+bi.filter(I=>!I.drone&&I.hp).length+"   •   Drones "+bi.filter(I=>I.drone&&I.hp).length:ti<5?"BENEFACTOR  //  Recover K-09 from the 05F server vault":l.z>26&&l.z<36&&l.x>-7.33?"←  SERVICE ALLEY    /    MAIN GATE  ↑":Bi?"":"Recharge",ye("dot").textContent=Or>0?"✕":"",ye("dot").style.opacity=e&&!(Or>0)?0:"",fi.uniforms.depthFrame.value=Fr.depthTexture,fi.uniforms.slowMo.value=gi.mix,fi.uniforms.time.value=ti,fi.uniforms.damage.value=ts,fi.uniforms.lensAmt.value=up,fi.uniforms.flash.value=Mc,fi.uniforms.focus.value=Ht.damp(fi.uniforms.focus.value,e?1:0,8,i),sn.setRenderTarget(Fr),sn.render(Dn.world,Lt),jM(sn,Lt,Fr,bi,ti,Tt,gi.left),sn.setRenderTarget(null),sn.render(Sc,Lt)}let pp=performance.now();function Qm(i){const e=Math.max(1e-4,Math.min(.08,(i-pp)/1e3));if(pp=i,document.querySelector("time").textContent=new Date(Vt?ti*1e3:i).toISOString().slice(11,19),Nm()?(DS(e),lu=!0,lp(!0)):(lu&&(pS(),lu=!1,lp(!1),Vt||sf()),mS(i,Vt,()=>ds(),()=>rl(!0),ol,cf,af)),Vt)nw(e);else{Es.clearRect(0,0,innerWidth,innerHeight),Es.strokeStyle="#c8ebf526",Es.lineWidth=.7,Es.beginPath();for(let t of ZS){t[1]=(t[1]+e*(.5+t[2]))%1;const n=t[1]*innerHeight,s=t[0]*innerWidth-n*.07;Es.moveTo(s,n),Es.lineTo(s-1,n+16*t[2])}Es.stroke()}requestAnimationFrame(Qm)}requestAnimationFrame(Qm);
