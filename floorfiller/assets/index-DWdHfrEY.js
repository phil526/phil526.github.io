(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const uo="182",Qc=0,qo=1,eh=2,rr=1,th=2,vs=3,ni=0,jt=1,fn=2,Hn=0,Wi=1,dr=2,$o=3,Ko=4,nh=5,mi=100,ih=101,sh=102,rh=103,ah=104,oh=200,lh=201,ch=202,hh=203,da=204,pa=205,uh=206,fh=207,dh=208,ph=209,mh=210,gh=211,xh=212,_h=213,vh=214,ma=0,ga=1,xa=2,Yi=3,_a=4,va=5,Ma=6,ya=7,fo=0,Mh=1,yh=2,Ln=0,ec=1,tc=2,nc=3,po=4,ic=5,sc=6,rc=7,ac=300,Mi=301,qi=302,Sa=303,ba=304,yr=306,Ea=1e3,Gn=1001,wa=1002,Nt=1003,Sh=1004,Us=1005,zt=1006,Pr=1007,_i=1008,on=1009,oc=1010,lc=1011,Ss=1012,mo=1013,Un=1014,dn=1015,Wn=1016,go=1017,xo=1018,bs=1020,cc=35902,hc=35899,uc=1021,fc=1022,pn=1023,Xn=1026,vi=1027,_o=1028,vo=1029,$i=1030,Mo=1031,yo=1033,ar=33776,or=33777,lr=33778,cr=33779,Ta=35840,Aa=35841,Ca=35842,Ra=35843,Ia=36196,Pa=37492,La=37496,Da=37488,Ua=37489,Na=37490,Fa=37491,Oa=37808,Ba=37809,ka=37810,za=37811,Ga=37812,Ha=37813,Va=37814,Wa=37815,Xa=37816,Ya=37817,qa=37818,$a=37819,Ka=37820,Za=37821,ja=36492,Ja=36494,Qa=36495,eo=36283,to=36284,no=36285,io=36286,bh=3200,So=0,Eh=1,Qn="",Lt="srgb",Ki="srgb-linear",pr="linear",nt="srgb",Ei=7680,Zo=519,wh=512,Th=513,Ah=514,bo=515,Ch=516,Rh=517,Eo=518,Ih=519,jo=35044,Lr=35048,Jo="300 es",Pn=2e3,mr=2001;function dc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ph(){const i=Es("canvas");return i.style.display="block",i}const Qo={};function el(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ue(...i){const e="THREE."+i.shift();console.warn(e,...i)}function qe(...i){const e="THREE."+i.shift();console.error(e,...i)}function ws(...i){const e=i.join(" ");e in Qo||(Qo[e]=!0,Ue(...i))}function Lh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class Qi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dr=Math.PI/180,gr=180/Math.PI;function Rs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function Dh(i,e){return(i%e+e)%e}function Ur(i,e,t){return(1-t)*i+t*e}function ss(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ne{constructor(e=0,t=0){Ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class es{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o>=1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==f||c!==p||u!==g){let m=l*f+c*p+u*g+h*_;m<0&&(f=-f,p=-p,g=-g,_=-_,m=-m);let d=1-o;if(m<.9995){const M=Math.acos(m),E=Math.sin(M);d=Math.sin(d*M)/E,o=Math.sin(o*M)/E,l=l*d+f*o,c=c*d+p*o,u=u*d+g*o,h=h*d+_*o}else{l=l*d+f*o,c=c*d+p*o,u=u*d+g*o,h=h*d+_*o;const M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-o*p,e[t+2]=c*g+u*p+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nr.copy(this).projectOnVector(e),this.sub(Nr)}reflect(e){return this.sub(Nr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Nr=new O,tl=new es;class Oe{constructor(e,t,n,s,r,a,o,l,c){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],M=s[1],E=s[4],w=s[7],C=s[2],b=s[5],A=s[8];return r[0]=a*_+o*M+l*C,r[3]=a*m+o*E+l*b,r[6]=a*d+o*w+l*A,r[1]=c*_+u*M+h*C,r[4]=c*m+u*E+h*b,r[7]=c*d+u*w+h*A,r[2]=f*_+p*M+g*C,r[5]=f*m+p*E+g*b,r[8]=f*d+p*w+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,g=t*h+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fr.makeScale(e,t)),this}rotate(e){return this.premultiply(Fr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fr=new Oe,nl=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),il=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uh(){const i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ws("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ws("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:nl,fromXYZ:il,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:nl,fromXYZ:il,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}const $e=Uh();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let wi;class Nh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wi===void 0&&(wi=Es("canvas")),wi.width=e.width,wi.height=e.height;const s=wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Es("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fh=0;class wo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Or(s[a].image)):r.push(Or(s[a]))}else r=Or(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Or(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}let Oh=0;const Br=new O;class Gt extends Qi{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=Gn,s=Gn,r=zt,a=_i,o=pn,l=on,c=Gt.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=Rs(),this.name="",this.source=new wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Br).x}get height(){return this.source.getSize(Br).y}get depth(){return this.source.getSize(Br).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ea:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ea:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=ac;Gt.DEFAULT_ANISOTROPY=1;class it{constructor(e=0,t=0,n=0,s=1){it.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,w=(p+1)/2,C=(d+1)/2,b=(u+f)/4,A=(h+_)/4,I=(g+m)/4;return E>w&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=A/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=I/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=I/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-_)/M,this.z=(f-u)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bh extends Qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Gt(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new wo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends Bh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class pc extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kh extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yi{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ns.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ns.copy(n.boundingBox)),Ns.applyMatrix4(e.matrixWorld),this.union(Ns)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),Fs.subVectors(this.max,rs),Ti.subVectors(e.a,rs),Ai.subVectors(e.b,rs),Ci.subVectors(e.c,rs),Yn.subVectors(Ai,Ti),qn.subVectors(Ci,Ai),ai.subVectors(Ti,Ci);let t=[0,-Yn.z,Yn.y,0,-qn.z,qn.y,0,-ai.z,ai.y,Yn.z,0,-Yn.x,qn.z,0,-qn.x,ai.z,0,-ai.x,-Yn.y,Yn.x,0,-qn.y,qn.x,0,-ai.y,ai.x,0];return!kr(t,Ti,Ai,Ci,Fs)||(t=[1,0,0,0,1,0,0,0,1],!kr(t,Ti,Ai,Ci,Fs))?!1:(Os.crossVectors(Yn,qn),t=[Os.x,Os.y,Os.z],kr(t,Ti,Ai,Ci,Fs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Fn=[new O,new O,new O,new O,new O,new O,new O,new O],xn=new O,Ns=new yi,Ti=new O,Ai=new O,Ci=new O,Yn=new O,qn=new O,ai=new O,rs=new O,Fs=new O,Os=new O,oi=new O;function kr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){oi.fromArray(i,r);const o=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=e.dot(oi),c=t.dot(oi),u=n.dot(oi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const zh=new yi,as=new O,zr=new O;class Is{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):zh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);const t=as.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(zr)),this.expandByPoint(as.copy(e.center).sub(zr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const On=new O,Gr=new O,Bs=new O,$n=new O,Hr=new O,ks=new O,Vr=new O;class mc{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gr.copy(e).add(t).multiplyScalar(.5),Bs.copy(t).sub(e).normalize(),$n.copy(this.origin).sub(Gr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Bs),o=$n.dot(this.direction),l=-$n.dot(Bs),c=$n.lengthSq(),u=Math.abs(1-a*a);let h,f,p,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gr).addScaledVector(Bs,f),p}intersectSphere(e,t){On.subVectors(e.center,this.origin);const n=On.dot(this.direction),s=On.dot(On)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,n,s,r){Hr.subVectors(t,e),ks.subVectors(n,e),Vr.crossVectors(Hr,ks);let a=this.direction.dot(Vr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$n.subVectors(this.origin,e);const l=o*this.direction.dot(ks.crossVectors($n,ks));if(l<0)return null;const c=o*this.direction.dot(Hr.cross($n));if(c<0||l+c>a)return null;const u=-o*$n.dot(Vr);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,n,s,r,a,o,l,c,u,h,f,p,g,_,m){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,p,g,_,m)}set(e,t,n,s,r,a,o,l,c,u,h,f,p,g,_,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ri.setFromMatrixColumn(e,0).length(),r=1/Ri.setFromMatrixColumn(e,1).length(),a=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*u,p=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,p=l*h,g=c*u,_=c*h;t[0]=f+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,p=l*h,g=c*u,_=c*h;t[0]=f-_*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,p=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-_*h}else if(e.order==="XZY"){const f=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gh,e,Hh)}lookAt(e,t,n){const s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),Kn.crossVectors(n,sn),Kn.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),Kn.crossVectors(n,sn)),Kn.normalize(),zs.crossVectors(sn,Kn),s[0]=Kn.x,s[4]=zs.x,s[8]=sn.x,s[1]=Kn.y,s[5]=zs.y,s[9]=sn.y,s[2]=Kn.z,s[6]=zs.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],M=n[3],E=n[7],w=n[11],C=n[15],b=s[0],A=s[4],I=s[8],v=s[12],S=s[1],R=s[5],U=s[9],N=s[13],z=s[2],X=s[6],W=s[10],V=s[14],K=s[3],fe=s[7],re=s[11],me=s[15];return r[0]=a*b+o*S+l*z+c*K,r[4]=a*A+o*R+l*X+c*fe,r[8]=a*I+o*U+l*W+c*re,r[12]=a*v+o*N+l*V+c*me,r[1]=u*b+h*S+f*z+p*K,r[5]=u*A+h*R+f*X+p*fe,r[9]=u*I+h*U+f*W+p*re,r[13]=u*v+h*N+f*V+p*me,r[2]=g*b+_*S+m*z+d*K,r[6]=g*A+_*R+m*X+d*fe,r[10]=g*I+_*U+m*W+d*re,r[14]=g*v+_*N+m*V+d*me,r[3]=M*b+E*S+w*z+C*K,r[7]=M*A+E*R+w*X+C*fe,r[11]=M*I+E*U+w*W+C*re,r[15]=M*v+E*N+w*V+C*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15],M=l*p-c*f,E=o*p-c*h,w=o*f-l*h,C=a*p-c*u,b=a*f-l*u,A=a*h-o*u;return t*(_*M-m*E+d*w)-n*(g*M-m*C+d*b)+s*(g*E-_*C+d*A)-r*(g*w-_*b+m*A)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],M=h*m*c-_*f*c+_*l*p-o*m*p-h*l*d+o*f*d,E=g*f*c-u*m*c-g*l*p+a*m*p+u*l*d-a*f*d,w=u*_*c-g*h*c+g*o*p-a*_*p-u*o*d+a*h*d,C=g*h*l-u*_*l-g*o*f+a*_*f+u*o*m-a*h*m,b=t*M+n*E+s*w+r*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=M*A,e[1]=(_*f*r-h*m*r-_*s*p+n*m*p+h*s*d-n*f*d)*A,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*d+n*l*d)*A,e[3]=(h*l*r-o*f*r-h*s*c+n*f*c+o*s*p-n*l*p)*A,e[4]=E*A,e[5]=(u*m*r-g*f*r+g*s*p-t*m*p-u*s*d+t*f*d)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*d-t*l*d)*A,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*p+t*l*p)*A,e[8]=w*A,e[9]=(g*h*r-u*_*r-g*n*p+t*_*p+u*n*d-t*h*d)*A,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*d+t*o*d)*A,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*p-t*o*p)*A,e[12]=C*A,e[13]=(u*_*s-g*h*s+g*n*f-t*_*f-u*n*m+t*h*m)*A,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*A,e[15]=(a*h*s-u*o*s+u*n*l-t*h*l-a*n*f+t*o*f)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,g=r*h,_=a*u,m=a*h,d=o*h,M=l*c,E=l*u,w=l*h,C=n.x,b=n.y,A=n.z;return s[0]=(1-(_+d))*C,s[1]=(p+w)*C,s[2]=(g-E)*C,s[3]=0,s[4]=(p-w)*b,s[5]=(1-(f+d))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(g+E)*A,s[9]=(m-M)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;if(e.x=s[12],e.y=s[13],e.z=s[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let r=Ri.set(s[0],s[1],s[2]).length();const a=Ri.set(s[4],s[5],s[6]).length(),o=Ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),_n.copy(this);const c=1/r,u=1/a,h=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=h,_n.elements[9]*=h,_n.elements[10]*=h,t.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Pn,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Pn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===mr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Pn,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Pn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===mr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ri=new O,_n=new rt,Gh=new O(0,0,0),Hh=new O(1,1,1),Kn=new O,zs=new O,sn=new O,sl=new rt,rl=new es;class En{constructor(e=0,t=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rl.setFromEuler(this),this.setFromQuaternion(rl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class To{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vh=0;const al=new O,Ii=new es,Bn=new rt,Gs=new O,os=new O,Wh=new O,Xh=new es,ol=new O(1,0,0),ll=new O(0,1,0),cl=new O(0,0,1),hl={type:"added"},Yh={type:"removed"},Pi={type:"childadded",child:null},Wr={type:"childremoved",child:null};class Tt extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new O,t=new En,n=new es,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Oe}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.premultiply(Ii),this}rotateX(e){return this.rotateOnAxis(ol,e)}rotateY(e){return this.rotateOnAxis(ll,e)}rotateZ(e){return this.rotateOnAxis(cl,e)}translateOnAxis(e,t){return al.copy(e).applyQuaternion(this.quaternion),this.position.add(al.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ol,e)}translateY(e){return this.translateOnAxis(ll,e)}translateZ(e){return this.translateOnAxis(cl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gs.copy(e):Gs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(os,Gs,this.up):Bn.lookAt(Gs,os,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Bn),this.quaternion.premultiply(Ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hl),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yh),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hl),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,Wh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,Xh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Tt.DEFAULT_UP=new O(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new O,kn=new O,Xr=new O,zn=new O,Li=new O,Di=new O,ul=new O,Yr=new O,qr=new O,$r=new O,Kr=new it,Zr=new it,jr=new it;class Sn{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vn.subVectors(e,t),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vn.subVectors(s,t),kn.subVectors(n,t),Xr.subVectors(e,t);const a=vn.dot(vn),o=vn.dot(kn),l=vn.dot(Xr),c=kn.dot(kn),u=kn.dot(Xr),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Kr.setScalar(0),Zr.setScalar(0),jr.setScalar(0),Kr.fromBufferAttribute(e,t),Zr.fromBufferAttribute(e,n),jr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Kr,r.x),a.addScaledVector(Zr,r.y),a.addScaledVector(jr,r.z),a}static isFrontFacing(e,t,n,s){return vn.subVectors(n,t),kn.subVectors(e,t),vn.cross(kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),vn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Sn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Li.subVectors(s,n),Di.subVectors(r,n),Yr.subVectors(e,n);const l=Li.dot(Yr),c=Di.dot(Yr);if(l<=0&&c<=0)return t.copy(n);qr.subVectors(e,s);const u=Li.dot(qr),h=Di.dot(qr);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Li,a);$r.subVectors(e,r);const p=Li.dot($r),g=Di.dot($r);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Di,o);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return ul.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(ul,o);const d=1/(m+_+f);return a=_*d,o=f*d,t.copy(n).addScaledVector(Li,a).addScaledVector(Di,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function Jr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ae{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=Dh(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jr(a,r,e+1/3),this.g=Jr(a,r,e),this.b=Jr(a,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=gc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return $e.workingToColorSpace(Vt.copy(this),e),Math.round(We(Vt.r*255,0,255))*65536+Math.round(We(Vt.g*255,0,255))*256+Math.round(We(Vt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Vt.copy(this),t);const n=Vt.r,s=Vt.g,r=Vt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Lt){$e.workingToColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,s=Vt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(Hs);const n=Ur(Zn.h,Hs.h,t),s=Ur(Zn.s,Hs.s,t),r=Ur(Zn.l,Hs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Ae;Ae.NAMES=gc;let qh=0;class ts extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=Wi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=pa,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==pa&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Bt extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new O,Vs=new Ne;let $h=0;class kt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$h++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jo,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vs.fromBufferAttribute(this,t),Vs.applyMatrix3(e),this.setXY(t,Vs.x,Vs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ss(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jo&&(e.usage=this.usage),e}}class xc extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class _c extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ft extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Kh=0;const hn=new rt,Qr=new Tt,Ui=new O,rn=new yi,ls=new yi,It=new O;class ln extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dc(e)?_c:xc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return Qr.lookAt(e),Qr.updateMatrix(),this.applyMatrix4(Qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(rn.min,ls.min),rn.expandByPoint(It),It.addVectors(rn.max,ls.max),rn.expandByPoint(It)):(rn.expandByPoint(ls.min),rn.expandByPoint(ls.max))}rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)It.fromBufferAttribute(o,c),l&&(Ui.fromBufferAttribute(e,c),It.add(Ui)),s=Math.max(s,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new O,l[I]=new O;const c=new O,u=new O,h=new O,f=new Ne,p=new Ne,g=new Ne,_=new O,m=new O;function d(I,v,S){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,v),g.fromBufferAttribute(r,S),u.sub(c),h.sub(c),p.sub(f),g.sub(f);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(R),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),o[I].add(_),o[v].add(_),o[S].add(_),l[I].add(m),l[v].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,v=M.length;I<v;++I){const S=M[I],R=S.start,U=S.count;for(let N=R,z=R+U;N<z;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const E=new O,w=new O,C=new O,b=new O;function A(I){C.fromBufferAttribute(s,I),b.copy(C);const v=o[I];E.copy(v),E.sub(C.multiplyScalar(C.dot(v))).normalize(),w.crossVectors(b,v);const R=w.dot(l[I])<0?-1:1;a.setXYZW(I,E.x,E.y,E.z,R)}for(let I=0,v=M.length;I<v;++I){const S=M[I],R=S.start,U=S.count;for(let N=R,z=R+U;N<z;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new kt(f,u,h)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ln,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fl=new rt,li=new mc,Ws=new Is,dl=new O,Xs=new O,Ys=new O,qs=new O,ea=new O,$s=new O,pl=new O,Ks=new O;class we extends Tt{constructor(e=new ln,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){$s.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(ea.fromBufferAttribute(h,e),a?$s.addScaledVector(ea,u):$s.addScaledVector(ea.sub(t),u))}t.add($s)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),li.copy(e.ray).recast(e.near),!(Ws.containsPoint(li.origin)===!1&&(li.intersectSphere(Ws,dl)===null||li.origin.distanceToSquared(dl)>(e.far-e.near)**2))&&(fl.copy(r).invert(),li.copy(e.ray).applyMatrix4(fl),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=M,C=E;w<C;w+=3){const b=o.getX(w),A=o.getX(w+1),I=o.getX(w+2);s=Zs(this,d,e,n,c,u,h,b,A,I),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const M=o.getX(m),E=o.getX(m+1),w=o.getX(m+2);s=Zs(this,a,e,n,c,u,h,M,E,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=M,C=E;w<C;w+=3){const b=w,A=w+1,I=w+2;s=Zs(this,d,e,n,c,u,h,b,A,I),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const M=m,E=m+1,w=m+2;s=Zs(this,a,e,n,c,u,h,M,E,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Zh(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ni,o),l===null)return null;Ks.copy(o),Ks.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ks);return c<t.near||c>t.far?null:{distance:c,point:Ks.clone(),object:i}}function Zs(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Xs),i.getVertexPosition(l,Ys),i.getVertexPosition(c,qs);const u=Zh(i,e,t,n,Xs,Ys,qs,pl);if(u){const h=new O;Sn.getBarycoord(pl,Xs,Ys,qs,h),s&&(u.uv=Sn.getInterpolatedAttribute(s,o,l,c,h,new Ne)),r&&(u.uv1=Sn.getInterpolatedAttribute(r,o,l,c,h,new Ne)),a&&(u.normal=Sn.getInterpolatedAttribute(a,o,l,c,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new O,materialIndex:0};Sn.getNormal(Xs,Ys,qs,f.normal),u.face=f,u.barycoord=h}return u}class mt extends ln{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(h,2));function g(_,m,d,M,E,w,C,b,A,I,v){const S=w/A,R=C/I,U=w/2,N=C/2,z=b/2,X=A+1,W=I+1;let V=0,K=0;const fe=new O;for(let re=0;re<W;re++){const me=re*R-N;for(let He=0;He<X;He++){const ke=He*S-U;fe[_]=ke*M,fe[m]=me*E,fe[d]=z,c.push(fe.x,fe.y,fe.z),fe[_]=0,fe[m]=0,fe[d]=b>0?1:-1,u.push(fe.x,fe.y,fe.z),h.push(He/A),h.push(1-re/I),V+=1}}for(let re=0;re<I;re++)for(let me=0;me<A;me++){const He=f+me+X*re,ke=f+me+X*(re+1),pt=f+(me+1)+X*(re+1),dt=f+(me+1)+X*re;l.push(He,ke,dt),l.push(ke,pt,dt),K+=6}o.addGroup(p,K,v),p+=K,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function $t(i){const e={};for(let t=0;t<i.length;t++){const n=Zi(i[t]);for(const s in n)e[s]=n[s]}return e}function jh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const Jh={clone:Zi,merge:$t};var Qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wt extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qh,this.fragmentShader=eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=jh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Mc extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new O,ml=new Ne,gl=new Ne;class Zt extends Mc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,ml,gl),t.subVectors(gl,ml)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ni=-90,Fi=1;class tu extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zt(Ni,Fi,e,t);s.layers=this.layers,this.add(s);const r=new Zt(Ni,Fi,e,t);r.layers=this.layers,this.add(r);const a=new Zt(Ni,Fi,e,t);a.layers=this.layers,this.add(a);const o=new Zt(Ni,Fi,e,t);o.layers=this.layers,this.add(o);const l=new Zt(Ni,Fi,e,t);l.layers=this.layers,this.add(l);const c=new Zt(Ni,Fi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class yc extends Gt{constructor(e=[],t=Mi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Sc extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mt(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Hn});r.uniforms.tEquirect.value=t;const a=new we(s,r),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=zt),new tu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Kt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nu={type:"move"};class ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class xr extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ao extends Gt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Nt,u=Nt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Oi=new rt,xl=new rt,js=[],_l=new yi,iu=new rt,cs=new we,hs=new Is;class Co extends we{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),_l.copy(e.boundingBox).applyMatrix4(Oi),this.boundingBox.union(_l)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),hs.copy(e.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),e.ray.intersectsSphere(hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oi),xl.multiplyMatrices(n,Oi),cs.matrixWorld=xl,cs.raycast(e,js);for(let a=0,o=js.length;a<o;a++){const l=js[a];l.instanceId=r,l.object=this,t.push(l)}js.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ao(new Float32Array(s*this.count),s,this.count,_o,dn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const na=new O,su=new O,ru=new Oe;class Jn{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=na.subVectors(n,t).cross(su.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(na),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ru.getNormalMatrix(e),s=this.coplanarPoint(na).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new Is,au=new Ne(.5,.5),Js=new O;class Ro{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],d=r[11],M=r[12],E=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-a,p-u,d-g,C-M).normalize(),s[1].setComponents(c+a,p+u,d+g,C+M).normalize(),s[2].setComponents(c+o,p+h,d+_,C+E).normalize(),s[3].setComponents(c-o,p-h,d-_,C-E).normalize(),n)s[4].setComponents(l,f,m,w).normalize(),s[5].setComponents(c-l,p-f,d-m,C-w).normalize();else if(s[4].setComponents(c-l,p-f,d-m,C-w).normalize(),t===Pn)s[5].setComponents(c+l,p+f,d+m,C+w).normalize();else if(t===mr)s[5].setComponents(l,f,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);const t=au.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Js.x=s.normal.x>0?e.max.x:e.min.x,Js.y=s.normal.y>0?e.max.y:e.min.y,Js.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Js)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qs extends Gt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ts extends Gt{constructor(e,t,n=Un,s,r,a,o=Nt,l=Nt,c,u=Xn,h=1){if(u!==Xn&&u!==vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ou extends Ts{constructor(e,t=Un,n=Mi,s,r,a=Nt,o=Nt,l,c=Xn){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class bc extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Io extends ln{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new O,u=new Ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=n+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(o,3)),this.setAttribute("uv",new Ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class an extends ln{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],p=[];let g=0;const _=[],m=n/2;let d=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(p,2));function M(){const w=new O,C=new O;let b=0;const A=(t-e)/n;for(let I=0;I<=r;I++){const v=[],S=I/r,R=S*(t-e)+e;for(let U=0;U<=s;U++){const N=U/s,z=N*l+o,X=Math.sin(z),W=Math.cos(z);C.x=R*X,C.y=-S*n+m,C.z=R*W,h.push(C.x,C.y,C.z),w.set(X,A,W).normalize(),f.push(w.x,w.y,w.z),p.push(N,1-S),v.push(g++)}_.push(v)}for(let I=0;I<s;I++)for(let v=0;v<r;v++){const S=_[v][I],R=_[v+1][I],U=_[v+1][I+1],N=_[v][I+1];(e>0||v!==0)&&(u.push(S,R,N),b+=3),(t>0||v!==r-1)&&(u.push(R,U,N),b+=3)}c.addGroup(d,b,0),d+=b}function E(w){const C=g,b=new Ne,A=new O;let I=0;const v=w===!0?e:t,S=w===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),g++;const R=g;for(let U=0;U<=s;U++){const z=U/s*l+o,X=Math.cos(z),W=Math.sin(z);A.x=v*W,A.y=m*S,A.z=v*X,h.push(A.x,A.y,A.z),f.push(0,S,0),b.x=X*.5+.5,b.y=W*.5*S+.5,p.push(b.x,b.y),g++}for(let U=0;U<s;U++){const N=C+U,z=R+U;w===!0?u.push(z,z+1,N):u.push(z+1,z,N),I+=3}c.addGroup(d,I,w===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mn extends ln{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,p=[],g=[],_=[],m=[];for(let d=0;d<u;d++){const M=d*f-a;for(let E=0;E<c;E++){const w=E*h-r;g.push(w,-M,0),_.push(0,0,1),m.push(E/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){const E=M+c*d,w=M+c*(d+1),C=M+1+c*(d+1),b=M+1+c*d;p.push(E,w,b),p.push(w,C,b)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.width,e.height,e.widthSegments,e.heightSegments)}}class _r extends ln{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new O,h=new O,f=new O;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,M=(s+1)*p+g;a.push(_,m,M),a.push(m,d,M)}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class lu extends Wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ot extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cu extends ts{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hu extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class uu extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ia={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class fu{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const du=new fu;class Po{constructor(e){this.manager=e!==void 0?e:du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Po.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bi=new WeakMap;class pu extends Po{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ia.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Bi.get(a);h===void 0&&(h=[],Bi.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Es("img");function l(){u(),t&&t(this);const h=Bi.get(this)||[];for(let f=0;f<h.length;f++){const p=h[f];p.onLoad&&p.onLoad(this)}Bi.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ia.remove(`image:${e}`);const f=Bi.get(this)||[];for(let p=0;p<f.length;p++){const g=f[p];g.onError&&g.onError(h)}Bi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ia.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class mu extends Po{constructor(e){super(e)}load(e,t,n,s){const r=new Gt,a=new pu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Sr extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class gu extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const sa=new rt,vl=new O,Ml=new O;class Lo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;vl.setFromMatrixPosition(e.matrixWorld),t.position.copy(vl),Ml.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ml),t.updateMatrixWorld(),sa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class xu extends Lo{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class _u extends Sr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new xu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class vu extends Lo{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}}class Ec extends Sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class br extends Mc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mu extends Lo{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yu extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Mu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Su extends ln{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class bu extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const yl=new rt;class Eu{constructor(e,t,n=0,s=1/0){this.ray=new mc(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new To,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yl),this}intersectObject(e,t=!0,n=[]){return so(e,this,n,t),n.sort(Sl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)so(e[s],this,n,t);return n.sort(Sl),n}}function Sl(i,e){return i.distance-e.distance}function so(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)so(r[a],e,t,!0)}}function bl(i,e,t,n){const s=wu(n);switch(t){case uc:return i*e;case _o:return i*e/s.components*s.byteLength;case vo:return i*e/s.components*s.byteLength;case $i:return i*e*2/s.components*s.byteLength;case Mo:return i*e*2/s.components*s.byteLength;case fc:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case yo:return i*e*4/s.components*s.byteLength;case ar:case or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:case Ra:return Math.max(i,16)*Math.max(e,8)/4;case Ta:case Ca:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case Pa:case Da:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case Na:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ja:case Ja:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case eo:case to:return Math.ceil(i/4)*Math.ceil(e/4)*8;case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wu(i){switch(i){case on:case oc:return{byteLength:1,components:1};case Ss:case lc:case Wn:return{byteLength:2,components:1};case go:case xo:return{byteLength:2,components:4};case Un:case mo:case dn:return{byteLength:4,components:1};case cc:case hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uo}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uo);function wc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tu(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cu=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Du=`#ifdef USE_AOMAP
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
#endif`,Uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nu=`#ifdef USE_BATCHING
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
#endif`,Fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ou=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ku=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zu=`#ifdef USE_IRIDESCENCE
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
#endif`,Gu=`#ifdef USE_BUMPMAP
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zu=`#define PI 3.141592653589793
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
} // validated`,ju=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ju=`vec3 transformedNormal = objectNormal;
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
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mf=`#ifdef USE_GRADIENTMAP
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
}`,gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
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
#endif`,Mf=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Tf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Af=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,If=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hf=`#ifdef USE_MORPHNORMALS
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
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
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
#endif`,jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ed=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,td=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,id=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ad=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,od=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ld=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ud=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fd=`float getShadowMask() {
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
}`,dd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pd=`#ifdef USE_SKINNING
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
#endif`,md=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gd=`#ifdef USE_SKINNING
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
#endif`,xd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_d=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Md=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yd=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sd=`#ifdef USE_TRANSMISSION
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
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Td=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ad=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cd=`uniform sampler2D t2D;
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
}`,Rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Id=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ld=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dd=`#include <common>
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
}`,Ud=`#if DEPTH_PACKING == 3200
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
}`,Nd=`#define DISTANCE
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
}`,Fd=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kd=`uniform float scale;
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
}`,zd=`uniform vec3 diffuse;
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
}`,Gd=`#include <common>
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
}`,Hd=`uniform vec3 diffuse;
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
}`,Vd=`#define LAMBERT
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
}`,Wd=`#define LAMBERT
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
}`,Xd=`#define MATCAP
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
}`,Yd=`#define MATCAP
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
}`,qd=`#define NORMAL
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
}`,$d=`#define NORMAL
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
}`,Kd=`#define PHONG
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
}`,Zd=`#define PHONG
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
}`,jd=`#define STANDARD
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
}`,Jd=`#define STANDARD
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
}`,Qd=`#define TOON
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
}`,ep=`#define TOON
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
}`,tp=`uniform float size;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,sp=`uniform vec3 color;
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
}`,rp=`uniform float rotation;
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
}`,ap=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Au,alphahash_pars_fragment:Cu,alphamap_fragment:Ru,alphamap_pars_fragment:Iu,alphatest_fragment:Pu,alphatest_pars_fragment:Lu,aomap_fragment:Du,aomap_pars_fragment:Uu,batching_pars_vertex:Nu,batching_vertex:Fu,begin_vertex:Ou,beginnormal_vertex:Bu,bsdfs:ku,iridescence_fragment:zu,bumpmap_pars_fragment:Gu,clipping_planes_fragment:Hu,clipping_planes_pars_fragment:Vu,clipping_planes_pars_vertex:Wu,clipping_planes_vertex:Xu,color_fragment:Yu,color_pars_fragment:qu,color_pars_vertex:$u,color_vertex:Ku,common:Zu,cube_uv_reflection_fragment:ju,defaultnormal_vertex:Ju,displacementmap_pars_vertex:Qu,displacementmap_vertex:ef,emissivemap_fragment:tf,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:rf,envmap_fragment:af,envmap_common_pars_fragment:of,envmap_pars_fragment:lf,envmap_pars_vertex:cf,envmap_physical_pars_fragment:Mf,envmap_vertex:hf,fog_vertex:uf,fog_pars_vertex:ff,fog_fragment:df,fog_pars_fragment:pf,gradientmap_pars_fragment:mf,lightmap_pars_fragment:gf,lights_lambert_fragment:xf,lights_lambert_pars_fragment:_f,lights_pars_begin:vf,lights_toon_fragment:yf,lights_toon_pars_fragment:Sf,lights_phong_fragment:bf,lights_phong_pars_fragment:Ef,lights_physical_fragment:wf,lights_physical_pars_fragment:Tf,lights_fragment_begin:Af,lights_fragment_maps:Cf,lights_fragment_end:Rf,logdepthbuf_fragment:If,logdepthbuf_pars_fragment:Pf,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Df,map_fragment:Uf,map_pars_fragment:Nf,map_particle_fragment:Ff,map_particle_pars_fragment:Of,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:kf,morphinstance_vertex:zf,morphcolor_vertex:Gf,morphnormal_vertex:Hf,morphtarget_pars_vertex:Vf,morphtarget_vertex:Wf,normal_fragment_begin:Xf,normal_fragment_maps:Yf,normal_pars_fragment:qf,normal_pars_vertex:$f,normal_vertex:Kf,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:jf,clearcoat_normal_fragment_maps:Jf,clearcoat_pars_fragment:Qf,iridescence_pars_fragment:ed,opaque_fragment:td,packing:nd,premultiplied_alpha_fragment:id,project_vertex:sd,dithering_fragment:rd,dithering_pars_fragment:ad,roughnessmap_fragment:od,roughnessmap_pars_fragment:ld,shadowmap_pars_fragment:cd,shadowmap_pars_vertex:hd,shadowmap_vertex:ud,shadowmask_pars_fragment:fd,skinbase_vertex:dd,skinning_pars_vertex:pd,skinning_vertex:md,skinnormal_vertex:gd,specularmap_fragment:xd,specularmap_pars_fragment:_d,tonemapping_fragment:vd,tonemapping_pars_fragment:Md,transmission_fragment:yd,transmission_pars_fragment:Sd,uv_pars_fragment:bd,uv_pars_vertex:Ed,uv_vertex:wd,worldpos_vertex:Td,background_vert:Ad,background_frag:Cd,backgroundCube_vert:Rd,backgroundCube_frag:Id,cube_vert:Pd,cube_frag:Ld,depth_vert:Dd,depth_frag:Ud,distance_vert:Nd,distance_frag:Fd,equirect_vert:Od,equirect_frag:Bd,linedashed_vert:kd,linedashed_frag:zd,meshbasic_vert:Gd,meshbasic_frag:Hd,meshlambert_vert:Vd,meshlambert_frag:Wd,meshmatcap_vert:Xd,meshmatcap_frag:Yd,meshnormal_vert:qd,meshnormal_frag:$d,meshphong_vert:Kd,meshphong_frag:Zd,meshphysical_vert:jd,meshphysical_frag:Jd,meshtoon_vert:Qd,meshtoon_frag:ep,points_vert:tp,points_frag:np,shadow_vert:ip,shadow_frag:sp,sprite_vert:rp,sprite_frag:ap},ue={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Cn={basic:{uniforms:$t([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:$t([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:$t([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:$t([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:$t([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:$t([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:$t([ue.points,ue.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:$t([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:$t([ue.common,ue.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:$t([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:$t([ue.sprite,ue.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:$t([ue.common,ue.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:$t([ue.lights,ue.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Cn.physical={uniforms:$t([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const er={r:0,b:0,g:0},hi=new En,op=new rt;function lp(i,e,t,n,s,r,a){const o=new Ae(0);let l=r===!0?0:1,c,u,h=null,f=0,p=null;function g(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?t:e).get(w)),w}function _(E){let w=!1;const C=g(E);C===null?d(o,l):C&&C.isColor&&(d(C,1),w=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,w){const C=g(w);C&&(C.isCubeTexture||C.mapping===yr)?(u===void 0&&(u=new we(new mt(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Zi(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),hi.copy(w.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(op.makeRotationFromEuler(hi)),u.material.toneMapped=$e.getTransfer(C.colorSpace)!==nt,(h!==C||f!==C.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=C,f=C.version,p=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new we(new mn(2,2),new Wt({name:"BackgroundMaterial",uniforms:Zi(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=$e.getTransfer(C.colorSpace)!==nt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||f!==C.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=C,f=C.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function d(E,w){E.getRGB(er,vc(i)),n.buffers.color.setClear(er.r,er.g,er.b,w,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),l=w,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,d(o,l)},render:_,addToRenderList:m,dispose:M}}function cp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(S,R,U,N,z){let X=!1;const W=h(N,U,R);r!==W&&(r=W,c(r.object)),X=p(S,N,U,z),X&&g(S,N,U,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,w(S,R,U,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,R,U){const N=U.wireframe===!0;let z=n[S.id];z===void 0&&(z={},n[S.id]=z);let X=z[R.id];X===void 0&&(X={},z[R.id]=X);let W=X[N];return W===void 0&&(W=f(l()),X[N]=W),W}function f(S){const R=[],U=[],N=[];for(let z=0;z<t;z++)R[z]=0,U[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:N,object:S,attributes:{},index:null}}function p(S,R,U,N){const z=r.attributes,X=R.attributes;let W=0;const V=U.getAttributes();for(const K in V)if(V[K].location>=0){const re=z[K];let me=X[K];if(me===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(me=S.instanceColor)),re===void 0||re.attribute!==me||me&&re.data!==me.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function g(S,R,U,N){const z={},X=R.attributes;let W=0;const V=U.getAttributes();for(const K in V)if(V[K].location>=0){let re=X[K];re===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(re=S.instanceColor));const me={};me.attribute=re,re&&re.data&&(me.data=re.data),z[K]=me,W++}r.attributes=z,r.attributesNum=W,r.index=N}function _(){const S=r.newAttributes;for(let R=0,U=S.length;R<U;R++)S[R]=0}function m(S){d(S,0)}function d(S,R){const U=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;U[S]=1,N[S]===0&&(i.enableVertexAttribArray(S),N[S]=1),z[S]!==R&&(i.vertexAttribDivisor(S,R),z[S]=R)}function M(){const S=r.newAttributes,R=r.enabledAttributes;for(let U=0,N=R.length;U<N;U++)R[U]!==S[U]&&(i.disableVertexAttribArray(U),R[U]=0)}function E(S,R,U,N,z,X,W){W===!0?i.vertexAttribIPointer(S,R,U,z,X):i.vertexAttribPointer(S,R,U,N,z,X)}function w(S,R,U,N){_();const z=N.attributes,X=U.getAttributes(),W=R.defaultAttributeValues;for(const V in X){const K=X[V];if(K.location>=0){let fe=z[V];if(fe===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),fe!==void 0){const re=fe.normalized,me=fe.itemSize,He=e.get(fe);if(He===void 0)continue;const ke=He.buffer,pt=He.type,dt=He.bytesPerElement,$=pt===i.INT||pt===i.UNSIGNED_INT||fe.gpuType===mo;if(fe.isInterleavedBufferAttribute){const Q=fe.data,_e=Q.stride,Fe=fe.offset;if(Q.isInstancedInterleavedBuffer){for(let ye=0;ye<K.locationSize;ye++)d(K.location+ye,Q.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ye=0;ye<K.locationSize;ye++)m(K.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let ye=0;ye<K.locationSize;ye++)E(K.location+ye,me/K.locationSize,pt,re,_e*dt,(Fe+me/K.locationSize*ye)*dt,$)}else{if(fe.isInstancedBufferAttribute){for(let Q=0;Q<K.locationSize;Q++)d(K.location+Q,fe.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Q=0;Q<K.locationSize;Q++)m(K.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let Q=0;Q<K.locationSize;Q++)E(K.location+Q,me/K.locationSize,pt,re,me*dt,me/K.locationSize*Q*dt,$)}}else if(W!==void 0){const re=W[V];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(K.location,re);break;case 3:i.vertexAttrib3fv(K.location,re);break;case 4:i.vertexAttrib4fv(K.location,re);break;default:i.vertexAttrib1fv(K.location,re)}}}}M()}function C(){I();for(const S in n){const R=n[S];for(const U in R){const N=R[U];for(const z in N)u(N[z].object),delete N[z];delete R[U]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const U in R){const N=R[U];for(const z in N)u(N[z].object),delete N[z];delete R[U]}delete n[S.id]}function A(S){for(const R in n){const U=n[R];if(U[S.id]===void 0)continue;const N=U[S.id];for(const z in N)u(N[z].object),delete N[z];delete U[S.id]}}function I(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function hp(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function l(c,u,h,f){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function up(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const I=A===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==on&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==dn&&!I)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ue("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:w,maxSamples:C,samples:b}}function fp(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Jn,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const M=r?0:n,E=M*4;let w=d.clippingState||null;l.value=w,w=u(g,f,E,p);for(let C=0;C!==E;++C)w[C]=t[C];d.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const d=p+_*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let E=0,w=p;E!==_;++E,w+=4)a.copy(h[E]).applyMatrix4(M,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function dp(i){let e=new WeakMap;function t(a,o){return o===Sa?a.mapping=Mi:o===ba&&(a.mapping=qi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Sa||o===ba)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Sc(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ei=4,El=[.125,.215,.35,.446,.526,.582],gi=20,pp=256,us=new br,wl=new Ae;let ra=null,aa=0,oa=0,la=!1;const mp=new O;class ro{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=mp}=r;ra=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ra,aa,oa),this._renderer.xr.enabled=la,e.scissorTest=!1,ki(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ra=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:Wn,format:pn,colorSpace:Ki,depthBuffer:!1},s=Tl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tl(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=gp(r)),this._blurMaterial=_p(r,e,t),this._ggxMaterial=xp(r,e,t)}return s}_compileMaterial(e){const t=new we(new ln,e);this._renderer.compile(t,us)}_sceneToCubeUV(e,t,n,s,r){const l=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(wl),h.toneMapping=Ln,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new we(new mt,new Bt({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let d=!1;const M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,d=!0):(m.color.copy(wl),d=!0);for(let E=0;E<6;E++){const w=E%3;w===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[E],r.y,r.z)):w===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[E]));const C=this._cubeSize;ki(s,w*C,E>2?C:0,C,C),h.setRenderTarget(s),d&&h.render(_,l),h.render(e,l)}h.toneMapping=p,h.autoClear=f,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Mi||e.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Al());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;ki(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,us)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=0+c*1.25,p=h*f,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-ei?n-g+ei:0),d=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,ki(r,m,d,3*_,2*_),s.setRenderTarget(r),s.render(o,us),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,ki(e,m,d,3*_,2*_),s.setRenderTarget(e),s.render(o,us)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&qe("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[s];h.material=c;const f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*gi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):gi;m>gi&&Ue(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const d=[];let M=0;for(let A=0;A<gi;++A){const I=A/_,v=Math.exp(-I*I/2);d.push(v),A===0?M+=v:A<m&&(M+=2*v)}for(let A=0;A<d.length;A++)d[A]=d[A]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;const w=this._sizeLods[s],C=3*w*(s>E-ei?s-E+ei:0),b=4*(this._cubeSize-w);ki(t,C,b,3*w,2*w),l.setRenderTarget(t),l.render(h,us)}}function gp(i){const e=[],t=[],n=[];let s=i;const r=i-ei+1+El.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ei?l=El[a-i+ei-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,d=1,M=new Float32Array(_*g*p),E=new Float32Array(m*g*p),w=new Float32Array(d*g*p);for(let b=0;b<p;b++){const A=b%3*2/3-1,I=b>2?0:-1,v=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];M.set(v,_*g*b),E.set(f,m*g*b);const S=[b,b,b,b,b,b];w.set(S,d*g*b)}const C=new ln;C.setAttribute("position",new kt(M,_)),C.setAttribute("uv",new kt(E,m)),C.setAttribute("faceIndex",new kt(w,d)),n.push(new we(C,null)),s>ei&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Tl(i,e,t){const n=new Dn(i,e,t);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ki(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xp(i,e,t){return new Wt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:pp,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Er(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function _p(i,e,t){const n=new Float32Array(gi),s=new O(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Er(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Al(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Er(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Cl(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Er(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Er(){return`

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
	`}function vp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Sa||l===ba,u=l===Mi||l===qi;if(c||u){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ro(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new ro(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Mp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ws("WebGLRenderer: "+n+" extension not supported."),s}}}function yp(i,e,t,n){const s={},r=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(h){const f=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const M=p.array;_=p.version;for(let E=0,w=M.length;E<w;E+=3){const C=M[E+0],b=M[E+1],A=M[E+2];f.push(C,b,b,A,A,C)}}else if(g!==void 0){const M=g.array;_=g.version;for(let E=0,w=M.length/3-1;E<w;E+=3){const C=E+0,b=E+1,A=E+2;f.push(C,b,b,A,A,C)}}else return;const m=new(dc(f)?_c:xc)(f,1);m.version=_;const d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){const f=r.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Sp(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function h(f,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let M=0;M<g;M++)d+=p[M]*_[M];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function bp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ep(i,e,t){const n=new WeakMap,s=new it;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let v=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let E=0;p===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let w=o.attributes.position.count*E,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const b=new Float32Array(w*C*4*h),A=new pc(b,w,C,h);A.type=dn,A.needsUpdate=!0;const I=E*4;for(let S=0;S<h;S++){const R=m[S],U=d[S],N=M[S],z=w*C*4*S;for(let X=0;X<R.count;X++){const W=X*I;p===!0&&(s.fromBufferAttribute(R,X),b[z+W+0]=s.x,b[z+W+1]=s.y,b[z+W+2]=s.z,b[z+W+3]=0),g===!0&&(s.fromBufferAttribute(U,X),b[z+W+4]=s.x,b[z+W+5]=s.y,b[z+W+6]=s.z,b[z+W+7]=0),_===!0&&(s.fromBufferAttribute(N,X),b[z+W+8]=s.x,b[z+W+9]=s.y,b[z+W+10]=s.z,b[z+W+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new Ne(w,C)},n.set(o,f),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wp(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Tp={[ec]:"LINEAR_TONE_MAPPING",[tc]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[po]:"ACES_FILMIC_TONE_MAPPING",[sc]:"AGX_TONE_MAPPING",[rc]:"NEUTRAL_TONE_MAPPING",[ic]:"CUSTOM_TONE_MAPPING"};function Ap(i,e,t,n,s){const r=new Dn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new Dn(e,t,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),o=new ln;o.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ft([0,2,0,0,2,0],2));const l=new lu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new we(o,l),u=new br(-1,1,1,-1,0,1);let h=null,f=null,p=!1,g,_=null,m=[],d=!1;this.setSize=function(M,E){r.setSize(M,E),a.setSize(M,E);for(let w=0;w<m.length;w++){const C=m[w];C.setSize&&C.setSize(M,E)}},this.setEffects=function(M){m=M,d=m.length>0&&m[0].isRenderPass===!0;const E=r.width,w=r.height;for(let C=0;C<m.length;C++){const b=m[C];b.setSize&&b.setSize(E,w)}},this.begin=function(M,E){if(p||M.toneMapping===Ln&&m.length===0)return!1;if(_=E,E!==null){const w=E.width,C=E.height;(r.width!==w||r.height!==C)&&this.setSize(w,C)}return d===!1&&M.setRenderTarget(r),g=M.toneMapping,M.toneMapping=Ln,!0},this.hasRenderPass=function(){return d},this.end=function(M,E){M.toneMapping=g,p=!0;let w=r,C=a;for(let b=0;b<m.length;b++){const A=m[b];if(A.enabled!==!1&&(A.render(M,C,w,E),A.needsSwap!==!1)){const I=w;w=C,C=I}}if(h!==M.outputColorSpace||f!==M.toneMapping){h=M.outputColorSpace,f=M.toneMapping,l.defines={},$e.getTransfer(h)===nt&&(l.defines.SRGB_TRANSFER="");const b=Tp[f];b&&(l.defines[b]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(_),M.render(c,u),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}const Tc=new Gt,ao=new Ts(1,1),Ac=new pc,Cc=new kh,Rc=new yc,Rl=[],Il=[],Pl=new Float32Array(16),Ll=new Float32Array(9),Dl=new Float32Array(4);function ns(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Rl[s];if(r===void 0&&(r=new Float32Array(s),Rl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wr(i,e){let t=Il[e];t===void 0&&(t=new Int32Array(e),Il[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function Ip(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function Pp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function Lp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;Dl.set(n),i.uniformMatrix2fv(this.addr,!1,Dl),Ct(t,n)}}function Dp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;Ll.set(n),i.uniformMatrix3fv(this.addr,!1,Ll),Ct(t,n)}}function Up(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;Pl.set(n),i.uniformMatrix4fv(this.addr,!1,Pl),Ct(t,n)}}function Np(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function Op(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function Bp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function kp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function Gp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function Hp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function Vp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ao.compareFunction=t.isReversedDepthBuffer()?Eo:bo,r=ao):r=Tc,t.setTexture2D(e||r,s)}function Wp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cc,s)}function Xp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rc,s)}function Yp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ac,s)}function qp(i){switch(i){case 5126:return Cp;case 35664:return Rp;case 35665:return Ip;case 35666:return Pp;case 35674:return Lp;case 35675:return Dp;case 35676:return Up;case 5124:case 35670:return Np;case 35667:case 35671:return Fp;case 35668:case 35672:return Op;case 35669:case 35673:return Bp;case 5125:return kp;case 36294:return zp;case 36295:return Gp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return Vp;case 35679:case 36299:case 36307:return Wp;case 35680:case 36300:case 36308:case 36293:return Xp;case 36289:case 36303:case 36311:case 36292:return Yp}}function $p(i,e){i.uniform1fv(this.addr,e)}function Kp(i,e){const t=ns(e,this.size,2);i.uniform2fv(this.addr,t)}function Zp(i,e){const t=ns(e,this.size,3);i.uniform3fv(this.addr,t)}function jp(i,e){const t=ns(e,this.size,4);i.uniform4fv(this.addr,t)}function Jp(i,e){const t=ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qp(i,e){const t=ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function em(i,e){const t=ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tm(i,e){i.uniform1iv(this.addr,e)}function nm(i,e){i.uniform2iv(this.addr,e)}function im(i,e){i.uniform3iv(this.addr,e)}function sm(i,e){i.uniform4iv(this.addr,e)}function rm(i,e){i.uniform1uiv(this.addr,e)}function am(i,e){i.uniform2uiv(this.addr,e)}function om(i,e){i.uniform3uiv(this.addr,e)}function lm(i,e){i.uniform4uiv(this.addr,e)}function cm(i,e,t){const n=this.cache,s=e.length,r=wr(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ao:a=Tc;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function hm(i,e,t){const n=this.cache,s=e.length,r=wr(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cc,r[a])}function um(i,e,t){const n=this.cache,s=e.length,r=wr(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Rc,r[a])}function fm(i,e,t){const n=this.cache,s=e.length,r=wr(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ac,r[a])}function dm(i){switch(i){case 5126:return $p;case 35664:return Kp;case 35665:return Zp;case 35666:return jp;case 35674:return Jp;case 35675:return Qp;case 35676:return em;case 5124:case 35670:return tm;case 35667:case 35671:return nm;case 35668:case 35672:return im;case 35669:case 35673:return sm;case 5125:return rm;case 36294:return am;case 36295:return om;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return fm}}class pm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qp(t.type)}}class mm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dm(t.type)}}class gm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ca=/(\w+)(\])?(\[|\.)?/g;function Ul(i,e){i.seq.push(e),i.map[e.id]=e}function xm(i,e,t){const n=i.name,s=n.length;for(ca.lastIndex=0;;){const r=ca.exec(n),a=ca.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ul(t,c===void 0?new pm(o,i,e):new mm(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new gm(o),Ul(t,h)),t=h}}}class hr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);xm(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Nl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const _m=37297;let vm=0;function Mm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Fl=new Oe;function ym(i){$e._getMatrix(Fl,$e.workingColorSpace,i);const e=`mat3( ${Fl.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ol(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Mm(i.getShaderSource(e),o)}else return r}function Sm(i,e){const t=ym(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const bm={[ec]:"Linear",[tc]:"Reinhard",[nc]:"Cineon",[po]:"ACESFilmic",[sc]:"AgX",[rc]:"Neutral",[ic]:"Custom"};function Em(i,e){const t=bm[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const tr=new O;function wm(){$e.getLuminanceCoefficients(tr);const i=tr.x.toFixed(4),e=tr.y.toFixed(4),t=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function Am(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ms(i){return i!==""}function Bl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function oo(i){return i.replace(Rm,Pm)}const Im=new Map;function Pm(i,e){let t=Be[e];if(t===void 0){const n=Im.get(e);if(n!==void 0)t=Be[n],Ue('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oo(t)}const Lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zl(i){return i.replace(Lm,Dm)}function Dm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Um={[rr]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function Nm(i){return Um[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Fm={[Mi]:"ENVMAP_TYPE_CUBE",[qi]:"ENVMAP_TYPE_CUBE",[yr]:"ENVMAP_TYPE_CUBE_UV"};function Om(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Fm[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Bm={[qi]:"ENVMAP_MODE_REFRACTION"};function km(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const zm={[fo]:"ENVMAP_BLENDING_MULTIPLY",[Mh]:"ENVMAP_BLENDING_MIX",[yh]:"ENVMAP_BLENDING_ADD"};function Gm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zm[i.combine]||"ENVMAP_BLENDING_NONE"}function Hm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Vm(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Nm(t),c=Om(t),u=km(t),h=Gm(t),f=Hm(t),p=Tm(t),g=Am(r),_=s.createProgram();let m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ms).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ms).join(`
`),d.length>0&&(d+=`
`)):(m=[Gl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),d=[Gl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?Be.tonemapping_pars_fragment:"",t.toneMapping!==Ln?Em("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Sm("linearToOutputTexel",t.outputColorSpace),wm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ms).join(`
`)),a=oo(a),a=Bl(a,t),a=kl(a,t),o=oo(o),o=Bl(o,t),o=kl(o,t),a=zl(a),o=zl(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const E=M+m+a,w=M+d+o,C=Nl(s,s.VERTEX_SHADER,E),b=Nl(s,s.FRAGMENT_SHADER,w);s.attachShader(_,C),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(R){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(C)||"",z=s.getShaderInfoLog(b)||"",X=U.trim(),W=N.trim(),V=z.trim();let K=!0,fe=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,b);else{const re=Ol(s,C,"vertex"),me=Ol(s,b,"fragment");qe("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+re+`
`+me)}else X!==""?Ue("WebGLProgram: Program Info Log:",X):(W===""||V==="")&&(fe=!1);fe&&(R.diagnostics={runnable:K,programLog:X,vertexShader:{log:W,prefix:m},fragmentShader:{log:V,prefix:d}})}s.deleteShader(C),s.deleteShader(b),I=new hr(s,_),v=Cm(s,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,_m)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=b,this}let Wm=0;class Xm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ym(e),t.set(e,n)),n}}class Ym{constructor(e){this.id=Wm++,this.code=e,this.usedTimes=0}}function qm(i,e,t,n,s,r,a){const o=new To,l=new Xm,c=new Set,u=[],h=new Map,f=s.logarithmicDepthBuffer;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,S,R,U,N){const z=U.fog,X=N.geometry,W=v.isMeshStandardMaterial?U.environment:null,V=(v.isMeshStandardMaterial?t:e).get(v.envMap||W),K=V&&V.mapping===yr?V.image.height:null,fe=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&Ue("WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const re=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,me=re!==void 0?re.length:0;let He=0;X.morphAttributes.position!==void 0&&(He=1),X.morphAttributes.normal!==void 0&&(He=2),X.morphAttributes.color!==void 0&&(He=3);let ke,pt,dt,$;if(fe){const et=Cn[fe];ke=et.vertexShader,pt=et.fragmentShader}else ke=v.vertexShader,pt=v.fragmentShader,l.update(v),dt=l.getVertexShaderID(v),$=l.getFragmentShaderID(v);const Q=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Fe=N.isInstancedMesh===!0,ye=N.isBatchedMesh===!0,Ke=!!v.map,Rt=!!v.matcap,Xe=!!V,Qe=!!v.aoMap,at=!!v.lightMap,ze=!!v.bumpMap,Mt=!!v.normalMap,P=!!v.displacementMap,yt=!!v.emissiveMap,Je=!!v.metalnessMap,ct=!!v.roughnessMap,be=v.anisotropy>0,T=v.clearcoat>0,x=v.dispersion>0,D=v.iridescence>0,q=v.sheen>0,J=v.transmission>0,Y=be&&!!v.anisotropyMap,Te=T&&!!v.clearcoatMap,ae=T&&!!v.clearcoatNormalMap,Se=T&&!!v.clearcoatRoughnessMap,Le=D&&!!v.iridescenceMap,ne=D&&!!v.iridescenceThicknessMap,ce=q&&!!v.sheenColorMap,Me=q&&!!v.sheenRoughnessMap,Ee=!!v.specularMap,oe=!!v.specularColorMap,Ge=!!v.specularIntensityMap,L=J&&!!v.transmissionMap,pe=J&&!!v.thicknessMap,ie=!!v.gradientMap,ge=!!v.alphaMap,ee=v.alphaTest>0,Z=!!v.alphaHash,se=!!v.extensions;let De=Ln;v.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(De=i.toneMapping);const ht={shaderID:fe,shaderType:v.type,shaderName:v.name,vertexShader:ke,fragmentShader:pt,defines:v.defines,customVertexShaderID:dt,customFragmentShaderID:$,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:ye,batchingColor:ye&&N._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&N.instanceColor!==null,instancingMorph:Fe&&N.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ki,alphaToCoverage:!!v.alphaToCoverage,map:Ke,matcap:Rt,envMap:Xe,envMapMode:Xe&&V.mapping,envMapCubeUVHeight:K,aoMap:Qe,lightMap:at,bumpMap:ze,normalMap:Mt,displacementMap:P,emissiveMap:yt,normalMapObjectSpace:Mt&&v.normalMapType===Eh,normalMapTangentSpace:Mt&&v.normalMapType===So,metalnessMap:Je,roughnessMap:ct,anisotropy:be,anisotropyMap:Y,clearcoat:T,clearcoatMap:Te,clearcoatNormalMap:ae,clearcoatRoughnessMap:Se,dispersion:x,iridescence:D,iridescenceMap:Le,iridescenceThicknessMap:ne,sheen:q,sheenColorMap:ce,sheenRoughnessMap:Me,specularMap:Ee,specularColorMap:oe,specularIntensityMap:Ge,transmission:J,transmissionMap:L,thicknessMap:pe,gradientMap:ie,opaque:v.transparent===!1&&v.blending===Wi&&v.alphaToCoverage===!1,alphaMap:ge,alphaTest:ee,alphaHash:Z,combine:v.combine,mapUv:Ke&&_(v.map.channel),aoMapUv:Qe&&_(v.aoMap.channel),lightMapUv:at&&_(v.lightMap.channel),bumpMapUv:ze&&_(v.bumpMap.channel),normalMapUv:Mt&&_(v.normalMap.channel),displacementMapUv:P&&_(v.displacementMap.channel),emissiveMapUv:yt&&_(v.emissiveMap.channel),metalnessMapUv:Je&&_(v.metalnessMap.channel),roughnessMapUv:ct&&_(v.roughnessMap.channel),anisotropyMapUv:Y&&_(v.anisotropyMap.channel),clearcoatMapUv:Te&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:ae&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(v.sheenRoughnessMap.channel),specularMapUv:Ee&&_(v.specularMap.channel),specularColorMapUv:oe&&_(v.specularColorMap.channel),specularIntensityMapUv:Ge&&_(v.specularIntensityMap.channel),transmissionMapUv:L&&_(v.transmissionMap.channel),thicknessMapUv:pe&&_(v.thicknessMap.channel),alphaMapUv:ge&&_(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Mt||be),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(Ke||ge),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:He,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:Ke&&v.map.isVideoTexture===!0&&$e.getTransfer(v.map.colorSpace)===nt,decodeVideoTextureEmissive:yt&&v.emissiveMap.isVideoTexture===!0&&$e.getTransfer(v.emissiveMap.colorSpace)===nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===fn,flipSided:v.side===jt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:se&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&v.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function d(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)S.push(R),S.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(M(S,v),E(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function M(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function E(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),v.push(o.mask)}function w(v){const S=g[v.type];let R;if(S){const U=Cn[S];R=Jh.clone(U.uniforms)}else R=v.uniforms;return R}function C(v,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new Vm(i,S,v,r),u.push(R),h.set(S,R)),R}function b(v){if(--v.usedTimes===0){const S=u.indexOf(v);u[S]=u[u.length-1],u.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){l.remove(v)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:w,acquireProgram:C,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:I}}function $m(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Km(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,f,p,g,_,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=m),e++,d}function o(h,f,p,g,_,m){const d=a(h,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(h,f,p,g,_,m){const d=a(h,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||Km),n.length>1&&n.sort(f||Hl),s.length>1&&s.sort(f||Hl)}function u(){for(let h=e,f=i.length;h<f;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Zm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Vl,i.set(n,[a])):s>=r.length?(a=new Vl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ae};break;case"SpotLight":t={position:new O,direction:new O,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Jm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Qm=0;function e0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t0(i){const e=new jm,t=Jm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const s=new O,r=new rt,a=new rt;function o(c){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,M=0,E=0,w=0,C=0,b=0,A=0;c.sort(e0);for(let v=0,S=c.length;v<S;v++){const R=c[v],U=R.color,N=R.intensity,z=R.distance;let X=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===$i?X=R.shadow.map.texture:X=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=U.r*N,h+=U.g*N,f+=U.b*N;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],N);A++}else if(R.isDirectionalLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const V=R.shadow,K=t.get(R);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=R.shadow.matrix,M++}n.directional[p]=W,p++}else if(R.isSpotLight){const W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(U).multiplyScalar(N),W.distance=z,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[_]=W;const V=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,V.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[_]=V.matrix,R.castShadow){const K=t.get(R);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=X,w++}_++}else if(R.isRectAreaLight){const W=e.get(R);W.color.copy(U).multiplyScalar(N),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=W,m++}else if(R.isPointLight){const W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const V=R.shadow,K=t.get(R);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,K.shadowCameraNear=V.camera.near,K.shadowCameraFar=V.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=R.shadow.matrix,E++}n.point[g]=W,g++}else if(R.isHemisphereLight){const W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(N),W.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[d]=W,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==M||I.numPointShadows!==E||I.numSpotShadows!==w||I.numSpotMaps!==C||I.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=w+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=M,I.numPointShadows=E,I.numSpotShadows=w,I.numSpotMaps=C,I.numLightProbes=A,n.version=Qm++)}function l(c,u){let h=0,f=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){const E=c[d];if(E.isDirectionalLight){const w=n.directional[h];w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(E.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const w=n.rectArea[g];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const w=n.hemi[_];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Wl(i){const e=new t0(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function n0(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Wl(i),e.set(s,[o])):r>=a.length?(o=new Wl(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const i0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,r0=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],a0=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Xl=new rt,fs=new O,ha=new O;function o0(i,e,t){let n=new Ro;const s=new Ne,r=new Ne,a=new it,o=new hu,l=new uu,c={},u=t.maxTextureSize,h={[ni]:jt,[jt]:ni,[fn]:fn},f=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:i0,fragmentShader:s0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new ln;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new we(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let d=this.type;this.render=function(b,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;b.type===th&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),b.type=rr);const v=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Hn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=d!==this.type;N&&A.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(X=>X.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,X=b.length;z<X;z++){const W=b[z],V=W.shadow;if(V===void 0){Ue("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const K=V.getFrameExtents();if(s.multiply(K),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,V.mapSize.y=r.y)),V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===vs){if(W.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Dn(s.x,s.y,{format:$i,type:Wn,minFilter:zt,magFilter:zt,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new Ts(s.x,s.y,dn),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=Xn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Nt,V.map.depthTexture.magFilter=Nt}else{W.isPointLight?(V.map=new Sc(s.x),V.map.depthTexture=new ou(s.x,Un)):(V.map=new Dn(s.x,s.y),V.map.depthTexture=new Ts(s.x,s.y,Un)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=Xn;const re=i.state.buffers.depth.getReversed();this.type===rr?(V.map.depthTexture.compareFunction=re?Eo:bo,V.map.depthTexture.minFilter=zt,V.map.depthTexture.magFilter=zt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Nt,V.map.depthTexture.magFilter=Nt)}V.camera.updateProjectionMatrix()}const fe=V.map.isWebGLCubeRenderTarget?6:1;for(let re=0;re<fe;re++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,re),i.clear();else{re===0&&(i.setRenderTarget(V.map),i.clear());const me=V.getViewport(re);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),U.viewport(a)}if(W.isPointLight){const me=V.camera,He=V.matrix,ke=W.distance||me.far;ke!==me.far&&(me.far=ke,me.updateProjectionMatrix()),fs.setFromMatrixPosition(W.matrixWorld),me.position.copy(fs),ha.copy(me.position),ha.add(r0[re]),me.up.copy(a0[re]),me.lookAt(ha),me.updateMatrixWorld(),He.makeTranslation(-fs.x,-fs.y,-fs.z),Xl.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Xl,me.coordinateSystem,me.reversedDepth)}else V.updateMatrices(W);n=V.getFrustum(),w(A,I,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===vs&&M(V,I),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(v,S,R)};function M(b,A){const I=e.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Dn(s.x,s.y,{format:$i,type:Wn})),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,I,f,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,I,p,_,null)}function E(b,A,I,v){let S=null;const R=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)S=R;else if(S=I.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=S.uuid,N=A.uuid;let z=c[U];z===void 0&&(z={},c[U]=z);let X=z[N];X===void 0&&(X=S.clone(),z[N]=X,A.addEventListener("dispose",C)),S=X}if(S.visible=A.visible,S.wireframe=A.wireframe,v===vs?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=i.properties.get(S);U.light=I}return S}function w(b,A,I,v,S){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===vs)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);const N=e.update(b),z=b.material;if(Array.isArray(z)){const X=N.groups;for(let W=0,V=X.length;W<V;W++){const K=X[W],fe=z[K.materialIndex];if(fe&&fe.visible){const re=E(b,fe,v,S);b.onBeforeShadow(i,b,A,I,N,re,K),i.renderBufferDirect(I,null,N,re,b,K),b.onAfterShadow(i,b,A,I,N,re,K)}}}else if(z.visible){const X=E(b,z,v,S);b.onBeforeShadow(i,b,A,I,N,X,null),i.renderBufferDirect(I,null,N,X,b,null),b.onAfterShadow(i,b,A,I,N,X,null)}}const U=b.children;for(let N=0,z=U.length;N<z;N++)w(U[N],A,I,v,S)}function C(b){b.target.removeEventListener("dispose",C);for(const I in c){const v=c[I],S=b.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}const l0={[ma]:ga,[xa]:Ma,[_a]:ya,[Yi]:va,[ga]:ma,[Ma]:xa,[ya]:_a,[va]:Yi};function c0(i,e){function t(){let L=!1;const pe=new it;let ie=null;const ge=new it(0,0,0,0);return{setMask:function(ee){ie!==ee&&!L&&(i.colorMask(ee,ee,ee,ee),ie=ee)},setLocked:function(ee){L=ee},setClear:function(ee,Z,se,De,ht){ht===!0&&(ee*=De,Z*=De,se*=De),pe.set(ee,Z,se,De),ge.equals(pe)===!1&&(i.clearColor(ee,Z,se,De),ge.copy(pe))},reset:function(){L=!1,ie=null,ge.set(-1,0,0,0)}}}function n(){let L=!1,pe=!1,ie=null,ge=null,ee=null;return{setReversed:function(Z){if(pe!==Z){const se=e.get("EXT_clip_control");Z?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),pe=Z;const De=ee;ee=null,this.setClear(De)}},getReversed:function(){return pe},setTest:function(Z){Z?Q(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(Z){ie!==Z&&!L&&(i.depthMask(Z),ie=Z)},setFunc:function(Z){if(pe&&(Z=l0[Z]),ge!==Z){switch(Z){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Z}},setLocked:function(Z){L=Z},setClear:function(Z){ee!==Z&&(pe&&(Z=1-Z),i.clearDepth(Z),ee=Z)},reset:function(){L=!1,ie=null,ge=null,ee=null,pe=!1}}}function s(){let L=!1,pe=null,ie=null,ge=null,ee=null,Z=null,se=null,De=null,ht=null;return{setTest:function(et){L||(et?Q(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(et){pe!==et&&!L&&(i.stencilMask(et),pe=et)},setFunc:function(et,wn,Nn){(ie!==et||ge!==wn||ee!==Nn)&&(i.stencilFunc(et,wn,Nn),ie=et,ge=wn,ee=Nn)},setOp:function(et,wn,Nn){(Z!==et||se!==wn||De!==Nn)&&(i.stencilOp(et,wn,Nn),Z=et,se=wn,De=Nn)},setLocked:function(et){L=et},setClear:function(et){ht!==et&&(i.clearStencil(et),ht=et)},reset:function(){L=!1,pe=null,ie=null,ge=null,ee=null,Z=null,se=null,De=null,ht=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,M=null,E=null,w=null,C=null,b=null,A=new Ae(0,0,0),I=0,v=!1,S=null,R=null,U=null,N=null,z=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,V=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=V>=1):K.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=V>=2);let fe=null,re={};const me=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),ke=new it().fromArray(me),pt=new it().fromArray(He);function dt(L,pe,ie,ge){const ee=new Uint8Array(4),Z=i.createTexture();i.bindTexture(L,Z),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<ie;se++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(pe+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return Z}const $={};$[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(Yi),ze(!1),Mt(qo),Q(i.CULL_FACE),Qe(Hn);function Q(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function _e(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Fe(L,pe){return h[L]!==pe?(i.bindFramebuffer(L,pe),h[L]=pe,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pe),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function ye(L,pe){let ie=p,ge=!1;if(L){ie=f.get(pe),ie===void 0&&(ie=[],f.set(pe,ie));const ee=L.textures;if(ie.length!==ee.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,se=ee.length;Z<se;Z++)ie[Z]=i.COLOR_ATTACHMENT0+Z;ie.length=ee.length,ge=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ge=!0);ge&&i.drawBuffers(ie)}function Ke(L){return g!==L?(i.useProgram(L),g=L,!0):!1}const Rt={[mi]:i.FUNC_ADD,[ih]:i.FUNC_SUBTRACT,[sh]:i.FUNC_REVERSE_SUBTRACT};Rt[rh]=i.MIN,Rt[ah]=i.MAX;const Xe={[oh]:i.ZERO,[lh]:i.ONE,[ch]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[mh]:i.SRC_ALPHA_SATURATE,[dh]:i.DST_COLOR,[uh]:i.DST_ALPHA,[hh]:i.ONE_MINUS_SRC_COLOR,[pa]:i.ONE_MINUS_SRC_ALPHA,[ph]:i.ONE_MINUS_DST_COLOR,[fh]:i.ONE_MINUS_DST_ALPHA,[gh]:i.CONSTANT_COLOR,[xh]:i.ONE_MINUS_CONSTANT_COLOR,[_h]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(L,pe,ie,ge,ee,Z,se,De,ht,et){if(L===Hn){_===!0&&(_e(i.BLEND),_=!1);return}if(_===!1&&(Q(i.BLEND),_=!0),L!==nh){if(L!==m||et!==v){if((d!==mi||w!==mi)&&(i.blendEquation(i.FUNC_ADD),d=mi,w=mi),et)switch(L){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dr:i.blendFunc(i.ONE,i.ONE);break;case $o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ko:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",L);break}else switch(L){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $o:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ko:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",L);break}M=null,E=null,C=null,b=null,A.set(0,0,0),I=0,m=L,v=et}return}ee=ee||pe,Z=Z||ie,se=se||ge,(pe!==d||ee!==w)&&(i.blendEquationSeparate(Rt[pe],Rt[ee]),d=pe,w=ee),(ie!==M||ge!==E||Z!==C||se!==b)&&(i.blendFuncSeparate(Xe[ie],Xe[ge],Xe[Z],Xe[se]),M=ie,E=ge,C=Z,b=se),(De.equals(A)===!1||ht!==I)&&(i.blendColor(De.r,De.g,De.b,ht),A.copy(De),I=ht),m=L,v=!1}function at(L,pe){L.side===fn?_e(i.CULL_FACE):Q(i.CULL_FACE);let ie=L.side===jt;pe&&(ie=!ie),ze(ie),L.blending===Wi&&L.transparent===!1?Qe(Hn):Qe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const ge=L.stencilWrite;o.setTest(ge),ge&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),yt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(L){S!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),S=L)}function Mt(L){L!==Qc?(Q(i.CULL_FACE),L!==R&&(L===qo?i.cullFace(i.BACK):L===eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),R=L}function P(L){L!==U&&(W&&i.lineWidth(L),U=L)}function yt(L,pe,ie){L?(Q(i.POLYGON_OFFSET_FILL),(N!==pe||z!==ie)&&(i.polygonOffset(pe,ie),N=pe,z=ie)):_e(i.POLYGON_OFFSET_FILL)}function Je(L){L?Q(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function ct(L){L===void 0&&(L=i.TEXTURE0+X-1),fe!==L&&(i.activeTexture(L),fe=L)}function be(L,pe,ie){ie===void 0&&(fe===null?ie=i.TEXTURE0+X-1:ie=fe);let ge=re[ie];ge===void 0&&(ge={type:void 0,texture:void 0},re[ie]=ge),(ge.type!==L||ge.texture!==pe)&&(fe!==ie&&(i.activeTexture(ie),fe=ie),i.bindTexture(L,pe||$[L]),ge.type=L,ge.texture=pe)}function T(){const L=re[fe];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function q(){try{i.texSubImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function J(){try{i.texSubImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function ae(){try{i.texStorage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function Se(){try{i.texStorage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function Le(){try{i.texImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function ne(){try{i.texImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function ce(L){ke.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ke.copy(L))}function Me(L){pt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),pt.copy(L))}function Ee(L,pe){let ie=c.get(pe);ie===void 0&&(ie=new WeakMap,c.set(pe,ie));let ge=ie.get(L);ge===void 0&&(ge=i.getUniformBlockIndex(pe,L.name),ie.set(L,ge))}function oe(L,pe){const ge=c.get(pe).get(L);l.get(pe)!==ge&&(i.uniformBlockBinding(pe,ge,L.__bindingPointIndex),l.set(pe,ge))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},fe=null,re={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,M=null,E=null,w=null,C=null,b=null,A=new Ae(0,0,0),I=0,v=!1,S=null,R=null,U=null,N=null,z=null,ke.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:_e,bindFramebuffer:Fe,drawBuffers:ye,useProgram:Ke,setBlending:Qe,setMaterial:at,setFlipSided:ze,setCullFace:Mt,setLineWidth:P,setPolygonOffset:yt,setScissorTest:Je,activeTexture:ct,bindTexture:be,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:D,texImage2D:Le,texImage3D:ne,updateUBOMapping:Ee,uniformBlockBinding:oe,texStorage2D:ae,texStorage3D:Se,texSubImage2D:q,texSubImage3D:J,compressedTexSubImage2D:Y,compressedTexSubImage3D:Te,scissor:ce,viewport:Me,reset:Ge}}function h0(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return p?new OffscreenCanvas(T,x):Es("canvas")}function _(T,x,D){let q=1;const J=be(T);if((J.width>D||J.height>D)&&(q=D/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Y=Math.floor(q*J.width),Te=Math.floor(q*J.height);h===void 0&&(h=g(Y,Te));const ae=x?g(Y,Te):h;return ae.width=Y,ae.height=Te,ae.getContext("2d").drawImage(T,0,0,Y,Te),Ue("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+Te+")."),ae}else return"data"in T&&Ue("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,x,D,q,J=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=x;if(x===i.RED&&(D===i.FLOAT&&(Y=i.R32F),D===i.HALF_FLOAT&&(Y=i.R16F),D===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.R8UI),D===i.UNSIGNED_SHORT&&(Y=i.R16UI),D===i.UNSIGNED_INT&&(Y=i.R32UI),D===i.BYTE&&(Y=i.R8I),D===i.SHORT&&(Y=i.R16I),D===i.INT&&(Y=i.R32I)),x===i.RG&&(D===i.FLOAT&&(Y=i.RG32F),D===i.HALF_FLOAT&&(Y=i.RG16F),D===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RG8UI),D===i.UNSIGNED_SHORT&&(Y=i.RG16UI),D===i.UNSIGNED_INT&&(Y=i.RG32UI),D===i.BYTE&&(Y=i.RG8I),D===i.SHORT&&(Y=i.RG16I),D===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),D===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),D===i.UNSIGNED_INT&&(Y=i.RGB32UI),D===i.BYTE&&(Y=i.RGB8I),D===i.SHORT&&(Y=i.RGB16I),D===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),D===i.UNSIGNED_INT&&(Y=i.RGBA32UI),D===i.BYTE&&(Y=i.RGBA8I),D===i.SHORT&&(Y=i.RGBA16I),D===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(D===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){const Te=J?pr:$e.getTransfer(q);D===i.FLOAT&&(Y=i.RGBA32F),D===i.HALF_FLOAT&&(Y=i.RGBA16F),D===i.UNSIGNED_BYTE&&(Y=Te===nt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function w(T,x){let D;return T?x===null||x===Un||x===bs?D=i.DEPTH24_STENCIL8:x===dn?D=i.DEPTH32F_STENCIL8:x===Ss&&(D=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Un||x===bs?D=i.DEPTH_COMPONENT24:x===dn?D=i.DEPTH_COMPONENT32F:x===Ss&&(D=i.DEPTH_COMPONENT16),D}function C(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Nt&&T.minFilter!==zt?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function b(T){const x=T.target;x.removeEventListener("dispose",b),I(x),x.isVideoTexture&&u.delete(x)}function A(T){const x=T.target;x.removeEventListener("dispose",A),S(x)}function I(T){const x=n.get(T);if(x.__webglInit===void 0)return;const D=T.source,q=f.get(D);if(q){const J=q[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&v(T),Object.keys(q).length===0&&f.delete(D)}n.remove(T)}function v(T){const x=n.get(T);i.deleteTexture(x.__webglTexture);const D=T.source,q=f.get(D);delete q[x.__cacheKey],a.memory.textures--}function S(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let J=0;J<x.__webglFramebuffer[q].length;J++)i.deleteFramebuffer(x.__webglFramebuffer[q][J]);else i.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)i.deleteFramebuffer(x.__webglFramebuffer[q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const D=T.textures;for(let q=0,J=D.length;q<J;q++){const Y=n.get(D[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(D[q])}n.remove(T)}let R=0;function U(){R=0}function N(){const T=R;return T>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function z(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function X(T,x){const D=n.get(T);if(T.isVideoTexture&&Je(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&D.__version!==T.version){const q=T.image;if(q===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{$(D,T,x);return}}else T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+x)}function W(T,x){const D=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){$(D,T,x);return}else T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+x)}function V(T,x){const D=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){$(D,T,x);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+x)}function K(T,x){const D=n.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&D.__version!==T.version){Q(D,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+x)}const fe={[Ea]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},re={[Nt]:i.NEAREST,[Sh]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[Pr]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},me={[wh]:i.NEVER,[Ih]:i.ALWAYS,[Th]:i.LESS,[bo]:i.LEQUAL,[Ah]:i.EQUAL,[Eo]:i.GEQUAL,[Ch]:i.GREATER,[Rh]:i.NOTEQUAL};function He(T,x){if(x.type===dn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===zt||x.magFilter===Pr||x.magFilter===Us||x.magFilter===_i||x.minFilter===zt||x.minFilter===Pr||x.minFilter===Us||x.minFilter===_i)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,fe[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,fe[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,fe[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,re[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,re[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,me[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Nt||x.minFilter!==Us&&x.minFilter!==_i||x.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ke(T,x){let D=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",b));const q=x.source;let J=f.get(q);J===void 0&&(J={},f.set(q,J));const Y=z(x);if(Y!==T.__cacheKey){J[Y]===void 0&&(J[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),J[Y].usedTimes++;const Te=J[T.__cacheKey];Te!==void 0&&(J[T.__cacheKey].usedTimes--,Te.usedTimes===0&&v(x)),T.__cacheKey=Y,T.__webglTexture=J[Y].texture}return D}function pt(T,x,D){return Math.floor(Math.floor(T/D)/x)}function dt(T,x,D,q){const Y=T.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,D,q,x.data);else{Y.sort((ne,ce)=>ne.start-ce.start);let Te=0;for(let ne=1;ne<Y.length;ne++){const ce=Y[Te],Me=Y[ne],Ee=ce.start+ce.count,oe=pt(Me.start,x.width,4),Ge=pt(ce.start,x.width,4);Me.start<=Ee+1&&oe===Ge&&pt(Me.start+Me.count-1,x.width,4)===oe?ce.count=Math.max(ce.count,Me.start+Me.count-ce.start):(++Te,Y[Te]=Me)}Y.length=Te+1;const ae=i.getParameter(i.UNPACK_ROW_LENGTH),Se=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ne=0,ce=Y.length;ne<ce;ne++){const Me=Y[ne],Ee=Math.floor(Me.start/4),oe=Math.ceil(Me.count/4),Ge=Ee%x.width,L=Math.floor(Ee/x.width),pe=oe,ie=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Ge,L,pe,ie,D,q,x.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function $(T,x,D){let q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=i.TEXTURE_3D);const J=ke(T,x),Y=x.source;t.bindTexture(q,T.__webglTexture,i.TEXTURE0+D);const Te=n.get(Y);if(Y.version!==Te.__version||J===!0){t.activeTexture(i.TEXTURE0+D);const ae=$e.getPrimaries($e.workingColorSpace),Se=x.colorSpace===Qn?null:$e.getPrimaries(x.colorSpace),Le=x.colorSpace===Qn||ae===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ne=_(x.image,!1,s.maxTextureSize);ne=ct(x,ne);const ce=r.convert(x.format,x.colorSpace),Me=r.convert(x.type);let Ee=E(x.internalFormat,ce,Me,x.colorSpace,x.isVideoTexture);He(q,x);let oe;const Ge=x.mipmaps,L=x.isVideoTexture!==!0,pe=Te.__version===void 0||J===!0,ie=Y.dataReady,ge=C(x,ne);if(x.isDepthTexture)Ee=w(x.format===vi,x.type),pe&&(L?t.texStorage2D(i.TEXTURE_2D,1,Ee,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Ee,ne.width,ne.height,0,ce,Me,null));else if(x.isDataTexture)if(Ge.length>0){L&&pe&&t.texStorage2D(i.TEXTURE_2D,ge,Ee,Ge[0].width,Ge[0].height);for(let ee=0,Z=Ge.length;ee<Z;ee++)oe=Ge[ee],L?ie&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,oe.width,oe.height,ce,Me,oe.data):t.texImage2D(i.TEXTURE_2D,ee,Ee,oe.width,oe.height,0,ce,Me,oe.data);x.generateMipmaps=!1}else L?(pe&&t.texStorage2D(i.TEXTURE_2D,ge,Ee,ne.width,ne.height),ie&&dt(x,ne,ce,Me)):t.texImage2D(i.TEXTURE_2D,0,Ee,ne.width,ne.height,0,ce,Me,ne.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Ee,Ge[0].width,Ge[0].height,ne.depth);for(let ee=0,Z=Ge.length;ee<Z;ee++)if(oe=Ge[ee],x.format!==pn)if(ce!==null)if(L){if(ie)if(x.layerUpdates.size>0){const se=bl(oe.width,oe.height,x.format,x.type);for(const De of x.layerUpdates){const ht=oe.data.subarray(De*se/oe.data.BYTES_PER_ELEMENT,(De+1)*se/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,De,oe.width,oe.height,1,ce,ht)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,oe.width,oe.height,ne.depth,ce,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Ee,oe.width,oe.height,ne.depth,0,oe.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,oe.width,oe.height,ne.depth,ce,Me,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Ee,oe.width,oe.height,ne.depth,0,ce,Me,oe.data)}else{L&&pe&&t.texStorage2D(i.TEXTURE_2D,ge,Ee,Ge[0].width,Ge[0].height);for(let ee=0,Z=Ge.length;ee<Z;ee++)oe=Ge[ee],x.format!==pn?ce!==null?L?ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,oe.width,oe.height,ce,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Ee,oe.width,oe.height,0,oe.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ie&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,oe.width,oe.height,ce,Me,oe.data):t.texImage2D(i.TEXTURE_2D,ee,Ee,oe.width,oe.height,0,ce,Me,oe.data)}else if(x.isDataArrayTexture)if(L){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Ee,ne.width,ne.height,ne.depth),ie)if(x.layerUpdates.size>0){const ee=bl(ne.width,ne.height,x.format,x.type);for(const Z of x.layerUpdates){const se=ne.data.subarray(Z*ee/ne.data.BYTES_PER_ELEMENT,(Z+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,ce,Me,se)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ce,Me,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,ne.width,ne.height,ne.depth,0,ce,Me,ne.data);else if(x.isData3DTexture)L?(pe&&t.texStorage3D(i.TEXTURE_3D,ge,Ee,ne.width,ne.height,ne.depth),ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ce,Me,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,ne.width,ne.height,ne.depth,0,ce,Me,ne.data);else if(x.isFramebufferTexture){if(pe)if(L)t.texStorage2D(i.TEXTURE_2D,ge,Ee,ne.width,ne.height);else{let ee=ne.width,Z=ne.height;for(let se=0;se<ge;se++)t.texImage2D(i.TEXTURE_2D,se,Ee,ee,Z,0,ce,Me,null),ee>>=1,Z>>=1}}else if(Ge.length>0){if(L&&pe){const ee=be(Ge[0]);t.texStorage2D(i.TEXTURE_2D,ge,Ee,ee.width,ee.height)}for(let ee=0,Z=Ge.length;ee<Z;ee++)oe=Ge[ee],L?ie&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ce,Me,oe):t.texImage2D(i.TEXTURE_2D,ee,Ee,ce,Me,oe);x.generateMipmaps=!1}else if(L){if(pe){const ee=be(ne);t.texStorage2D(i.TEXTURE_2D,ge,Ee,ee.width,ee.height)}ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Me,ne)}else t.texImage2D(i.TEXTURE_2D,0,Ee,ce,Me,ne);m(x)&&d(q),Te.__version=Y.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Q(T,x,D){if(x.image.length!==6)return;const q=ke(T,x),J=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+D);const Y=n.get(J);if(J.version!==Y.__version||q===!0){t.activeTexture(i.TEXTURE0+D);const Te=$e.getPrimaries($e.workingColorSpace),ae=x.colorSpace===Qn?null:$e.getPrimaries(x.colorSpace),Se=x.colorSpace===Qn||Te===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const Le=x.isCompressedTexture||x.image[0].isCompressedTexture,ne=x.image[0]&&x.image[0].isDataTexture,ce=[];for(let Z=0;Z<6;Z++)!Le&&!ne?ce[Z]=_(x.image[Z],!0,s.maxCubemapSize):ce[Z]=ne?x.image[Z].image:x.image[Z],ce[Z]=ct(x,ce[Z]);const Me=ce[0],Ee=r.convert(x.format,x.colorSpace),oe=r.convert(x.type),Ge=E(x.internalFormat,Ee,oe,x.colorSpace),L=x.isVideoTexture!==!0,pe=Y.__version===void 0||q===!0,ie=J.dataReady;let ge=C(x,Me);He(i.TEXTURE_CUBE_MAP,x);let ee;if(Le){L&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Ge,Me.width,Me.height);for(let Z=0;Z<6;Z++){ee=ce[Z].mipmaps;for(let se=0;se<ee.length;se++){const De=ee[se];x.format!==pn?Ee!==null?L?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se,0,0,De.width,De.height,Ee,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se,Ge,De.width,De.height,0,De.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se,0,0,De.width,De.height,Ee,oe,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se,Ge,De.width,De.height,0,Ee,oe,De.data)}}}else{if(ee=x.mipmaps,L&&pe){ee.length>0&&ge++;const Z=be(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Ge,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){L?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ce[Z].width,ce[Z].height,Ee,oe,ce[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ge,ce[Z].width,ce[Z].height,0,Ee,oe,ce[Z].data);for(let se=0;se<ee.length;se++){const ht=ee[se].image[Z].image;L?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se+1,0,0,ht.width,ht.height,Ee,oe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se+1,Ge,ht.width,ht.height,0,Ee,oe,ht.data)}}else{L?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ee,oe,ce[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ge,Ee,oe,ce[Z]);for(let se=0;se<ee.length;se++){const De=ee[se];L?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se+1,0,0,Ee,oe,De.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se+1,Ge,Ee,oe,De.image[Z])}}}m(x)&&d(i.TEXTURE_CUBE_MAP),Y.__version=J.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function _e(T,x,D,q,J,Y){const Te=r.convert(D.format,D.colorSpace),ae=r.convert(D.type),Se=E(D.internalFormat,Te,ae,D.colorSpace),Le=n.get(x),ne=n.get(D);if(ne.__renderTarget=x,!Le.__hasExternalTextures){const ce=Math.max(1,x.width>>Y),Me=Math.max(1,x.height>>Y);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,Y,Se,ce,Me,x.depth,0,Te,ae,null):t.texImage2D(J,Y,Se,ce,Me,0,Te,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,J,ne.__webglTexture,0,P(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,J,ne.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(T,x,D){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){const q=x.depthTexture,J=q&&q.isDepthTexture?q.type:null,Y=w(x.stencilBuffer,J),Te=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(x),Y,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(x),Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,T)}else{const q=x.textures;for(let J=0;J<q.length;J++){const Y=q[J],Te=r.convert(Y.format,Y.colorSpace),ae=r.convert(Y.type),Se=E(Y.internalFormat,Te,ae,Y.colorSpace);yt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(x),Se,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(x),Se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Se,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(T,x,D){const q=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(x.depthTexture);if(J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q){if(J.__webglInit===void 0&&(J.__webglInit=!0,x.depthTexture.addEventListener("dispose",b)),J.__webglTexture===void 0){J.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),He(i.TEXTURE_CUBE_MAP,x.depthTexture);const Le=r.convert(x.depthTexture.format),ne=r.convert(x.depthTexture.type);let ce;x.depthTexture.format===Xn?ce=i.DEPTH_COMPONENT24:x.depthTexture.format===vi&&(ce=i.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ce,x.width,x.height,0,Le,ne,null)}}else X(x.depthTexture,0);const Y=J.__webglTexture,Te=P(x),ae=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,Se=x.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Xn)yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ae,Y,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ae,Y,0);else if(x.depthTexture.format===vi)yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ae,Y,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ae,Y,0);else throw new Error("Unknown depthTexture format")}function Ke(T){const x=n.get(T),D=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const q=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){const J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=q}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(D)for(let q=0;q<6;q++)ye(x.__webglFramebuffer[q],T,q);else{const q=T.texture.mipmaps;q&&q.length>0?ye(x.__webglFramebuffer[0],T,0):ye(x.__webglFramebuffer,T,0)}else if(D){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=i.createRenderbuffer(),Fe(x.__webglDepthbuffer[q],T,!1);else{const J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}else{const q=T.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Fe(x.__webglDepthbuffer,T,!1);else{const J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(T,x,D){const q=n.get(T);x!==void 0&&_e(q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Ke(T)}function Xe(T){const x=T.texture,D=n.get(T),q=n.get(x);T.addEventListener("dispose",A);const J=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Te=J.length>1;if(Te||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=x.version,a.memory.textures++),Y){D.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[ae]=[];for(let Se=0;Se<x.mipmaps.length;Se++)D.__webglFramebuffer[ae][Se]=i.createFramebuffer()}else D.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let ae=0;ae<x.mipmaps.length;ae++)D.__webglFramebuffer[ae]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ae=0,Se=J.length;ae<Se;ae++){const Le=n.get(J[ae]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&yt(T)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let ae=0;ae<J.length;ae++){const Se=J[ae];D.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[ae]);const Le=r.convert(Se.format,Se.colorSpace),ne=r.convert(Se.type),ce=E(Se.internalFormat,Le,ne,Se.colorSpace,T.isXRRenderTarget===!0),Me=P(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,ce,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,D.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(D.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),He(i.TEXTURE_CUBE_MAP,x);for(let ae=0;ae<6;ae++)if(x.mipmaps&&x.mipmaps.length>0)for(let Se=0;Se<x.mipmaps.length;Se++)_e(D.__webglFramebuffer[ae][Se],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se);else _e(D.__webglFramebuffer[ae],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(x)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ae=0,Se=J.length;ae<Se;ae++){const Le=J[ae],ne=n.get(Le);let ce=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ce=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ne.__webglTexture),He(ce,Le),_e(D.__webglFramebuffer,T,Le,i.COLOR_ATTACHMENT0+ae,ce,0),m(Le)&&d(ce)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ae=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,q.__webglTexture),He(ae,x),x.mipmaps&&x.mipmaps.length>0)for(let Se=0;Se<x.mipmaps.length;Se++)_e(D.__webglFramebuffer[Se],T,x,i.COLOR_ATTACHMENT0,ae,Se);else _e(D.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,ae,0);m(x)&&d(ae),t.unbindTexture()}T.depthBuffer&&Ke(T)}function Qe(T){const x=T.textures;for(let D=0,q=x.length;D<q;D++){const J=x[D];if(m(J)){const Y=M(T),Te=n.get(J).__webglTexture;t.bindTexture(Y,Te),d(Y),t.unbindTexture()}}}const at=[],ze=[];function Mt(T){if(T.samples>0){if(yt(T)===!1){const x=T.textures,D=T.width,q=T.height;let J=i.COLOR_BUFFER_BIT;const Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(T),ae=x.length>1;if(ae)for(let Le=0;Le<x.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const Se=T.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Le=0;Le<x.length;Le++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Le]);const ne=n.get(x[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,D,q,0,0,D,q,J,i.NEAREST),l===!0&&(at.length=0,ze.length=0,at.push(i.COLOR_ATTACHMENT0+Le),T.depthBuffer&&T.resolveDepthBuffer===!1&&(at.push(Y),ze.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ze)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Le=0;Le<x.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Le]);const ne=n.get(x[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function P(T){return Math.min(s.maxSamples,T.samples)}function yt(T){const x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Je(T){const x=a.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function ct(T,x){const D=T.colorSpace,q=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||D!==Ki&&D!==Qn&&($e.getTransfer(D)===nt?(q!==pn||J!==on)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",D)),x}function be(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=V,this.setTextureCube=K,this.rebindTextures=Rt,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=yt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function u0(i,e){function t(n,s=Qn){let r;const a=$e.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oc)return i.BYTE;if(n===lc)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===mo)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===uc)return i.ALPHA;if(n===fc)return i.RGB;if(n===pn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===_o)return i.RED;if(n===vo)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===Mo)return i.RG_INTEGER;if(n===yo)return i.RGBA_INTEGER;if(n===ar||n===or||n===lr||n===cr)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Aa||n===Ca||n===Ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Da)return r.COMPRESSED_R11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oa||n===Ba||n===ka||n===za||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===Ya||n===qa||n===$a||n===Ka||n===Za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ka)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ga)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ha)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Za)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===Ja||n===Qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ja)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eo||n===to||n===no||n===io)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const f0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d0=`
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

}`;class p0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new bc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Wt({vertexShader:f0,fragmentShader:d0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class m0 extends Qi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new p0,d={},M=t.getContextAttributes();let E=null,w=null;const C=[],b=[],A=new Ne;let I=null;const v=new Zt;v.viewport=new it;const S=new Zt;S.viewport=new it;const R=[v,S],U=new bu;let N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=C[$];return Q===void 0&&(Q=new ta,C[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=C[$];return Q===void 0&&(Q=new ta,C[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=C[$];return Q===void 0&&(Q=new ta,C[$]=Q),Q.getHandSpace()};function X($){const Q=b.indexOf($.inputSource);if(Q===-1)return;const _e=C[Q];_e!==void 0&&(_e.update($.inputSource,$.frame,c||a),_e.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",V);for(let $=0;$<C.length;$++){const Q=b[$];Q!==null&&(b[$]=null,C[$].disconnect(Q))}N=null,z=null,m.reset();for(const $ in d)delete d[$];e.setRenderTarget(E),p=null,f=null,h=null,s=null,w=null,dt.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",W),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Fe=null,ye=null;M.depth&&(ye=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?vi:Xn,Fe=M.stencil?bs:Un);const Ke={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Dn(f.textureWidth,f.textureHeight,{format:pn,type:on,depthTexture:new Ts(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Dn(p.framebufferWidth,p.framebufferHeight,{format:pn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V($){for(let Q=0;Q<$.removed.length;Q++){const _e=$.removed[Q],Fe=b.indexOf(_e);Fe>=0&&(b[Fe]=null,C[Fe].disconnect(_e))}for(let Q=0;Q<$.added.length;Q++){const _e=$.added[Q];let Fe=b.indexOf(_e);if(Fe===-1){for(let Ke=0;Ke<C.length;Ke++)if(Ke>=b.length){b.push(_e),Fe=Ke;break}else if(b[Ke]===null){b[Ke]=_e,Fe=Ke;break}if(Fe===-1)break}const ye=C[Fe];ye&&ye.connect(_e)}}const K=new O,fe=new O;function re($,Q,_e){K.setFromMatrixPosition(Q.matrixWorld),fe.setFromMatrixPosition(_e.matrixWorld);const Fe=K.distanceTo(fe),ye=Q.projectionMatrix.elements,Ke=_e.projectionMatrix.elements,Rt=ye[14]/(ye[10]-1),Xe=ye[14]/(ye[10]+1),Qe=(ye[9]+1)/ye[5],at=(ye[9]-1)/ye[5],ze=(ye[8]-1)/ye[0],Mt=(Ke[8]+1)/Ke[0],P=Rt*ze,yt=Rt*Mt,Je=Fe/(-ze+Mt),ct=Je*-ze;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ct),$.translateZ(Je),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ye[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const be=Rt+Je,T=Xe+Je,x=P-ct,D=yt+(Fe-ct),q=Qe*Xe/T*be,J=at*Xe/T*be;$.projectionMatrix.makePerspective(x,D,q,J,be,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function me($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Q=$.near,_e=$.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),U.near=S.near=v.near=Q,U.far=S.far=v.far=_e,(N!==U.near||z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,z=U.far),U.layers.mask=$.layers.mask|6,v.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;const Fe=$.parent,ye=U.cameras;me(U,Fe);for(let Ke=0;Ke<ye.length;Ke++)me(ye[Ke],Fe);ye.length===2?re(U,v,S):U.projectionMatrix.copy(v.projectionMatrix),He($,U,Fe)};function He($,Q,_e){_e===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(_e.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=gr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function($){return d[$]};let ke=null;function pt($,Q){if(u=Q.getViewerPose(c||a),g=Q,u!==null){const _e=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let Fe=!1;_e.length!==U.cameras.length&&(U.cameras.length=0,Fe=!0);for(let Xe=0;Xe<_e.length;Xe++){const Qe=_e[Xe];let at=null;if(p!==null)at=p.getViewport(Qe);else{const Mt=h.getViewSubImage(f,Qe);at=Mt.viewport,Xe===0&&(e.setRenderTargetTextures(w,Mt.colorTexture,Mt.depthStencilTexture),e.setRenderTarget(w))}let ze=R[Xe];ze===void 0&&(ze=new Zt,ze.layers.enable(Xe),ze.viewport=new it,R[Xe]=ze),ze.matrix.fromArray(Qe.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Qe.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(at.x,at.y,at.width,at.height),Xe===0&&(U.matrix.copy(ze.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Fe===!0&&U.cameras.push(ze)}const ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Xe=h.getDepthInformation(_e[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,s.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Xe=0;Xe<_e.length;Xe++){const Qe=_e[Xe].camera;if(Qe){let at=d[Qe];at||(at=new bc,d[Qe]=at);const ze=h.getCameraImage(Qe);at.sourceTexture=ze}}}}for(let _e=0;_e<C.length;_e++){const Fe=b[_e],ye=C[_e];Fe!==null&&ye!==void 0&&ye.update(Fe,Q,c||a)}ke&&ke($,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const dt=new wc;dt.setAnimationLoop(pt),this.setAnimationLoop=function($){ke=$},this.dispose=function(){}}}const ui=new En,g0=new rt;function x0(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,vc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,E,w){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,w)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,E):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===jt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===jt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=e.get(d),E=M.envMap,w=M.envMapRotation;E&&(m.envMap.value=E,ui.copy(w),ui.x*=-1,ui.y*=-1,ui.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),m.envMapRotation.value.setFromMatrix4(g0.makeRotationFromEuler(ui)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,E){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=E*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===jt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _0(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,E){const w=E.program;n.uniformBlockBinding(M,w)}function c(M,E){let w=s[M.id];w===void 0&&(g(M),w=u(M),s[M.id]=w,M.addEventListener("dispose",m));const C=E.program;n.updateUBOMapping(M,C);const b=e.render.frame;r[M.id]!==b&&(f(M),r[M.id]=b)}function u(M){const E=h();M.__bindingPointIndex=E;const w=i.createBuffer(),C=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,C,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,w),w}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const E=s[M.id],w=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,A=w.length;b<A;b++){const I=Array.isArray(w[b])?w[b]:[w[b]];for(let v=0,S=I.length;v<S;v++){const R=I[v];if(p(R,b,v,C)===!0){const U=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let z=0;for(let X=0;X<N.length;X++){const W=N[X],V=_(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,U+z,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,z),z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,E,w,C){const b=M.value,A=E+"_"+w;if(C[A]===void 0)return typeof b=="number"||typeof b=="boolean"?C[A]=b:C[A]=b.clone(),!0;{const I=C[A];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return C[A]=b,!0}else if(I.equals(b)===!1)return I.copy(b),!0}return!1}function g(M){const E=M.uniforms;let w=0;const C=16;for(let A=0,I=E.length;A<I;A++){const v=Array.isArray(E[A])?E[A]:[E[A]];for(let S=0,R=v.length;S<R;S++){const U=v[S],N=Array.isArray(U.value)?U.value:[U.value];for(let z=0,X=N.length;z<X;z++){const W=N[z],V=_(W),K=w%C,fe=K%V.boundary,re=K+fe;w+=fe,re!==0&&C-re<V.storage&&(w+=C-re),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=w,w+=V.storage}}}const b=w%C;return b>0&&(w+=C-b),M.__size=w,M.__cache={},this}function _(M){const E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ue("WebGLRenderer: Unsupported uniform value type.",M),E}function m(M){const E=M.target;E.removeEventListener("dispose",m);const w=a.indexOf(E.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}const v0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Tn=null;function M0(){return Tn===null&&(Tn=new Ao(v0,16,16,$i,Wn),Tn.name="DFG_LUT",Tn.minFilter=zt,Tn.magFilter=zt,Tn.wrapS=Gn,Tn.wrapT=Gn,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}class y0{constructor(e={}){const{canvas:t=Ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=on}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=p,m=new Set([yo,Mo,vo]),d=new Set([on,Un,Ss,bs,go,xo]),M=new Uint32Array(4),E=new Int32Array(4);let w=null,C=null;const b=[],A=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let S=!1;this._outputColorSpace=Lt;let R=0,U=0,N=null,z=-1,X=null;const W=new it,V=new it;let K=null;const fe=new Ae(0);let re=0,me=t.width,He=t.height,ke=1,pt=null,dt=null;const $=new it(0,0,me,He),Q=new it(0,0,me,He);let _e=!1;const Fe=new Ro;let ye=!1,Ke=!1;const Rt=new rt,Xe=new O,Qe=new it,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function Mt(){return N===null?ke:1}let P=n;function yt(y,F){return t.getContext(y,F)}try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uo}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",et,!1),P===null){const F="webgl2";if(P=yt(F,y),P===null)throw yt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw qe("WebGLRenderer: "+y.message),y}let Je,ct,be,T,x,D,q,J,Y,Te,ae,Se,Le,ne,ce,Me,Ee,oe,Ge,L,pe,ie,ge,ee;function Z(){Je=new Mp(P),Je.init(),ie=new u0(P,Je),ct=new up(P,Je,e,ie),be=new c0(P,Je),ct.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),T=new bp(P),x=new $m,D=new h0(P,Je,be,x,ct,ie,T),q=new dp(v),J=new vp(v),Y=new Tu(P),ge=new cp(P,Y),Te=new yp(P,Y,T,ge),ae=new wp(P,Te,Y,T),Ge=new Ep(P,ct,D),Me=new fp(x),Se=new qm(v,q,J,Je,ct,ge,Me),Le=new x0(v,x),ne=new Zm,ce=new n0(Je),oe=new lp(v,q,J,be,ae,g,l),Ee=new o0(v,ae,ct),ee=new _0(P,T,ct,be),L=new hp(P,Je,T),pe=new Sp(P,Je,T),T.programs=Se.programs,v.capabilities=ct,v.extensions=Je,v.properties=x,v.renderLists=ne,v.shadowMap=Ee,v.state=be,v.info=T}Z(),_!==on&&(I=new Ap(_,t.width,t.height,s,r));const se=new m0(v,P);this.xr=se,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const y=Je.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Je.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ke},this.setPixelRatio=function(y){y!==void 0&&(ke=y,this.setSize(me,He,!1))},this.getSize=function(y){return y.set(me,He)},this.setSize=function(y,F,H=!0){if(se.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}me=y,He=F,t.width=Math.floor(y*ke),t.height=Math.floor(F*ke),H===!0&&(t.style.width=y+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(me*ke,He*ke).floor()},this.setDrawingBufferSize=function(y,F,H){me=y,He=F,ke=H,t.width=Math.floor(y*H),t.height=Math.floor(F*H),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(_===on){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(W)},this.getViewport=function(y){return y.copy($)},this.setViewport=function(y,F,H,G){y.isVector4?$.set(y.x,y.y,y.z,y.w):$.set(y,F,H,G),be.viewport(W.copy($).multiplyScalar(ke).round())},this.getScissor=function(y){return y.copy(Q)},this.setScissor=function(y,F,H,G){y.isVector4?Q.set(y.x,y.y,y.z,y.w):Q.set(y,F,H,G),be.scissor(V.copy(Q).multiplyScalar(ke).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(y){be.setScissorTest(_e=y)},this.setOpaqueSort=function(y){pt=y},this.setTransparentSort=function(y){dt=y},this.getClearColor=function(y){return y.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,H=!0){let G=0;if(y){let k=!1;if(N!==null){const he=N.texture.format;k=m.has(he)}if(k){const he=N.texture.type,xe=d.has(he),de=oe.getClearColor(),ve=oe.getClearAlpha(),Ce=de.r,Pe=de.g,Re=de.b;xe?(M[0]=Ce,M[1]=Pe,M[2]=Re,M[3]=ve,P.clearBufferuiv(P.COLOR,0,M)):(E[0]=Ce,E[1]=Pe,E[2]=Re,E[3]=ve,P.clearBufferiv(P.COLOR,0,E))}else G|=P.COLOR_BUFFER_BIT}F&&(G|=P.DEPTH_BUFFER_BIT),H&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",et,!1),oe.dispose(),ne.dispose(),ce.dispose(),x.dispose(),q.dispose(),J.dispose(),ae.dispose(),ge.dispose(),ee.dispose(),Se.dispose(),se.dispose(),se.removeEventListener("sessionstart",zo),se.removeEventListener("sessionend",Go),si.stop()};function De(y){y.preventDefault(),el("WebGLRenderer: Context Lost."),S=!0}function ht(){el("WebGLRenderer: Context Restored."),S=!1;const y=T.autoReset,F=Ee.enabled,H=Ee.autoUpdate,G=Ee.needsUpdate,k=Ee.type;Z(),T.autoReset=y,Ee.enabled=F,Ee.autoUpdate=H,Ee.needsUpdate=G,Ee.type=k}function et(y){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function wn(y){const F=y.target;F.removeEventListener("dispose",wn),Nn(F)}function Nn(y){Xc(y),x.remove(y)}function Xc(y){const F=x.get(y).programs;F!==void 0&&(F.forEach(function(H){Se.releaseProgram(H)}),y.isShaderMaterial&&Se.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,H,G,k,he){F===null&&(F=at);const xe=k.isMesh&&k.matrixWorld.determinant()<0,de=qc(y,F,H,G,k);be.setMaterial(G,xe);let ve=H.index,Ce=1;if(G.wireframe===!0){if(ve=Te.getWireframeAttribute(H),ve===void 0)return;Ce=2}const Pe=H.drawRange,Re=H.attributes.position;let Ve=Pe.start*Ce,st=(Pe.start+Pe.count)*Ce;he!==null&&(Ve=Math.max(Ve,he.start*Ce),st=Math.min(st,(he.start+he.count)*Ce)),ve!==null?(Ve=Math.max(Ve,0),st=Math.min(st,ve.count)):Re!=null&&(Ve=Math.max(Ve,0),st=Math.min(st,Re.count));const gt=st-Ve;if(gt<0||gt===1/0)return;ge.setup(k,G,de,H,ve);let xt,ot=L;if(ve!==null&&(xt=Y.get(ve),ot=pe,ot.setIndex(xt)),k.isMesh)G.wireframe===!0?(be.setLineWidth(G.wireframeLinewidth*Mt()),ot.setMode(P.LINES)):ot.setMode(P.TRIANGLES);else if(k.isLine){let Ie=G.linewidth;Ie===void 0&&(Ie=1),be.setLineWidth(Ie*Mt()),k.isLineSegments?ot.setMode(P.LINES):k.isLineLoop?ot.setMode(P.LINE_LOOP):ot.setMode(P.LINE_STRIP)}else k.isPoints?ot.setMode(P.POINTS):k.isSprite&&ot.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ws("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Je.get("WEBGL_multi_draw"))ot.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ie=k._multiDrawStarts,tt=k._multiDrawCounts,Ze=k._multiDrawCount,tn=ve?Y.get(ve).bytesPerElement:1,bi=x.get(G).currentProgram.getUniforms();for(let nn=0;nn<Ze;nn++)bi.setValue(P,"_gl_DrawID",nn),ot.render(Ie[nn]/tn,tt[nn])}else if(k.isInstancedMesh)ot.renderInstances(Ve,gt,k.count);else if(H.isInstancedBufferGeometry){const Ie=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,tt=Math.min(H.instanceCount,Ie);ot.renderInstances(Ve,gt,tt)}else ot.render(Ve,gt)};function ko(y,F,H){y.transparent===!0&&y.side===fn&&y.forceSinglePass===!1?(y.side=jt,y.needsUpdate=!0,Ds(y,F,H),y.side=ni,y.needsUpdate=!0,Ds(y,F,H),y.side=fn):Ds(y,F,H)}this.compile=function(y,F,H=null){H===null&&(H=y),C=ce.get(H),C.init(F),A.push(C),H.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(C.pushLight(k),k.castShadow&&C.pushShadow(k))}),y!==H&&y.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(C.pushLight(k),k.castShadow&&C.pushShadow(k))}),C.setupLights();const G=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const he=k.material;if(he)if(Array.isArray(he))for(let xe=0;xe<he.length;xe++){const de=he[xe];ko(de,H,k),G.add(de)}else ko(he,H,k),G.add(he)}),C=A.pop(),G},this.compileAsync=function(y,F,H=null){const G=this.compile(y,F,H);return new Promise(k=>{function he(){if(G.forEach(function(xe){x.get(xe).currentProgram.isReady()&&G.delete(xe)}),G.size===0){k(y);return}setTimeout(he,10)}Je.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Cr=null;function Yc(y){Cr&&Cr(y)}function zo(){si.stop()}function Go(){si.start()}const si=new wc;si.setAnimationLoop(Yc),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(y){Cr=y,se.setAnimationLoop(y),y===null?si.stop():si.start()},se.addEventListener("sessionstart",zo),se.addEventListener("sessionend",Go),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;const H=se.enabled===!0&&se.isPresenting===!0,G=I!==null&&(N===null||H)&&I.begin(v,N);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,F,N),C=ce.get(y,A.length),C.init(F),A.push(C),Rt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Fe.setFromProjectionMatrix(Rt,Pn,F.reversedDepth),Ke=this.localClippingEnabled,ye=Me.init(this.clippingPlanes,Ke),w=ne.get(y,b.length),w.init(),b.push(w),se.enabled===!0&&se.isPresenting===!0){const xe=v.xr.getDepthSensingMesh();xe!==null&&Rr(xe,F,-1/0,v.sortObjects)}Rr(y,F,0,v.sortObjects),w.finish(),v.sortObjects===!0&&w.sort(pt,dt),ze=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ze&&oe.addToRenderList(w,y),this.info.render.frame++,ye===!0&&Me.beginShadows();const k=C.state.shadowsArray;if(Ee.render(k,y,F),ye===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&I.hasRenderPass())===!1){const xe=w.opaque,de=w.transmissive;if(C.setupLights(),F.isArrayCamera){const ve=F.cameras;if(de.length>0)for(let Ce=0,Pe=ve.length;Ce<Pe;Ce++){const Re=ve[Ce];Vo(xe,de,y,Re)}ze&&oe.render(y);for(let Ce=0,Pe=ve.length;Ce<Pe;Ce++){const Re=ve[Ce];Ho(w,y,Re,Re.viewport)}}else de.length>0&&Vo(xe,de,y,F),ze&&oe.render(y),Ho(w,y,F)}N!==null&&U===0&&(D.updateMultisampleRenderTarget(N),D.updateRenderTargetMipmap(N)),G&&I.end(v),y.isScene===!0&&y.onAfterRender(v,y,F),ge.resetDefaultState(),z=-1,X=null,A.pop(),A.length>0?(C=A[A.length-1],ye===!0&&Me.setGlobalState(v.clippingPlanes,C.state.camera)):C=null,b.pop(),b.length>0?w=b[b.length-1]:w=null};function Rr(y,F,H,G){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)C.pushLight(y),y.castShadow&&C.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Fe.intersectsSprite(y)){G&&Qe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Rt);const xe=ae.update(y),de=y.material;de.visible&&w.push(y,xe,de,H,Qe.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Fe.intersectsObject(y))){const xe=ae.update(y),de=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Qe.copy(y.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Qe.copy(xe.boundingSphere.center)),Qe.applyMatrix4(y.matrixWorld).applyMatrix4(Rt)),Array.isArray(de)){const ve=xe.groups;for(let Ce=0,Pe=ve.length;Ce<Pe;Ce++){const Re=ve[Ce],Ve=de[Re.materialIndex];Ve&&Ve.visible&&w.push(y,xe,Ve,H,Qe.z,Re)}}else de.visible&&w.push(y,xe,de,H,Qe.z,null)}}const he=y.children;for(let xe=0,de=he.length;xe<de;xe++)Rr(he[xe],F,H,G)}function Ho(y,F,H,G){const{opaque:k,transmissive:he,transparent:xe}=y;C.setupLightsView(H),ye===!0&&Me.setGlobalState(v.clippingPlanes,H),G&&be.viewport(W.copy(G)),k.length>0&&Ls(k,F,H),he.length>0&&Ls(he,F,H),xe.length>0&&Ls(xe,F,H),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Vo(y,F,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[G.id]===void 0){const Ve=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[G.id]=new Dn(1,1,{generateMipmaps:!0,type:Ve?Wn:on,minFilter:_i,samples:ct.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace})}const he=C.state.transmissionRenderTarget[G.id],xe=G.viewport||W;he.setSize(xe.z*v.transmissionResolutionScale,xe.w*v.transmissionResolutionScale);const de=v.getRenderTarget(),ve=v.getActiveCubeFace(),Ce=v.getActiveMipmapLevel();v.setRenderTarget(he),v.getClearColor(fe),re=v.getClearAlpha(),re<1&&v.setClearColor(16777215,.5),v.clear(),ze&&oe.render(H);const Pe=v.toneMapping;v.toneMapping=Ln;const Re=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),C.setupLightsView(G),ye===!0&&Me.setGlobalState(v.clippingPlanes,G),Ls(y,H,G),D.updateMultisampleRenderTarget(he),D.updateRenderTargetMipmap(he),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let st=0,gt=F.length;st<gt;st++){const xt=F[st],{object:ot,geometry:Ie,material:tt,group:Ze}=xt;if(tt.side===fn&&ot.layers.test(G.layers)){const tn=tt.side;tt.side=jt,tt.needsUpdate=!0,Wo(ot,H,G,Ie,tt,Ze),tt.side=tn,tt.needsUpdate=!0,Ve=!0}}Ve===!0&&(D.updateMultisampleRenderTarget(he),D.updateRenderTargetMipmap(he))}v.setRenderTarget(de,ve,Ce),v.setClearColor(fe,re),Re!==void 0&&(G.viewport=Re),v.toneMapping=Pe}function Ls(y,F,H){const G=F.isScene===!0?F.overrideMaterial:null;for(let k=0,he=y.length;k<he;k++){const xe=y[k],{object:de,geometry:ve,group:Ce}=xe;let Pe=xe.material;Pe.allowOverride===!0&&G!==null&&(Pe=G),de.layers.test(H.layers)&&Wo(de,F,H,ve,Pe,Ce)}}function Wo(y,F,H,G,k,he){y.onBeforeRender(v,F,H,G,k,he),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(v,F,H,G,y,he),k.transparent===!0&&k.side===fn&&k.forceSinglePass===!1?(k.side=jt,k.needsUpdate=!0,v.renderBufferDirect(H,F,G,k,y,he),k.side=ni,k.needsUpdate=!0,v.renderBufferDirect(H,F,G,k,y,he),k.side=fn):v.renderBufferDirect(H,F,G,k,y,he),y.onAfterRender(v,F,H,G,k,he)}function Ds(y,F,H){F.isScene!==!0&&(F=at);const G=x.get(y),k=C.state.lights,he=C.state.shadowsArray,xe=k.state.version,de=Se.getParameters(y,k.state,he,F,H),ve=Se.getProgramCacheKey(de);let Ce=G.programs;G.environment=y.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(y.isMeshStandardMaterial?J:q).get(y.envMap||G.environment),G.envMapRotation=G.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Ce===void 0&&(y.addEventListener("dispose",wn),Ce=new Map,G.programs=Ce);let Pe=Ce.get(ve);if(Pe!==void 0){if(G.currentProgram===Pe&&G.lightsStateVersion===xe)return Yo(y,de),Pe}else de.uniforms=Se.getUniforms(y),y.onBeforeCompile(de,v),Pe=Se.acquireProgram(de,ve),Ce.set(ve,Pe),G.uniforms=de.uniforms;const Re=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Re.clippingPlanes=Me.uniform),Yo(y,de),G.needsLights=Kc(y),G.lightsStateVersion=xe,G.needsLights&&(Re.ambientLightColor.value=k.state.ambient,Re.lightProbe.value=k.state.probe,Re.directionalLights.value=k.state.directional,Re.directionalLightShadows.value=k.state.directionalShadow,Re.spotLights.value=k.state.spot,Re.spotLightShadows.value=k.state.spotShadow,Re.rectAreaLights.value=k.state.rectArea,Re.ltc_1.value=k.state.rectAreaLTC1,Re.ltc_2.value=k.state.rectAreaLTC2,Re.pointLights.value=k.state.point,Re.pointLightShadows.value=k.state.pointShadow,Re.hemisphereLights.value=k.state.hemi,Re.directionalShadowMap.value=k.state.directionalShadowMap,Re.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Re.spotShadowMap.value=k.state.spotShadowMap,Re.spotLightMatrix.value=k.state.spotLightMatrix,Re.spotLightMap.value=k.state.spotLightMap,Re.pointShadowMap.value=k.state.pointShadowMap,Re.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Pe,G.uniformsList=null,Pe}function Xo(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=hr.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function Yo(y,F){const H=x.get(y);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function qc(y,F,H,G,k){F.isScene!==!0&&(F=at),D.resetTextureUnits();const he=F.fog,xe=G.isMeshStandardMaterial?F.environment:null,de=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ki,ve=(G.isMeshStandardMaterial?J:q).get(G.envMap||xe),Ce=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Pe=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Re=!!H.morphAttributes.position,Ve=!!H.morphAttributes.normal,st=!!H.morphAttributes.color;let gt=Ln;G.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(gt=v.toneMapping);const xt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ot=xt!==void 0?xt.length:0,Ie=x.get(G),tt=C.state.lights;if(ye===!0&&(Ke===!0||y!==X)){const Yt=y===X&&G.id===z;Me.setState(G,y,Yt)}let Ze=!1;G.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==tt.state.version||Ie.outputColorSpace!==de||k.isBatchedMesh&&Ie.batching===!1||!k.isBatchedMesh&&Ie.batching===!0||k.isBatchedMesh&&Ie.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ie.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ie.instancing===!1||!k.isInstancedMesh&&Ie.instancing===!0||k.isSkinnedMesh&&Ie.skinning===!1||!k.isSkinnedMesh&&Ie.skinning===!0||k.isInstancedMesh&&Ie.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ie.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ie.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ie.instancingMorph===!1&&k.morphTexture!==null||Ie.envMap!==ve||G.fog===!0&&Ie.fog!==he||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Me.numPlanes||Ie.numIntersection!==Me.numIntersection)||Ie.vertexAlphas!==Ce||Ie.vertexTangents!==Pe||Ie.morphTargets!==Re||Ie.morphNormals!==Ve||Ie.morphColors!==st||Ie.toneMapping!==gt||Ie.morphTargetsCount!==ot)&&(Ze=!0):(Ze=!0,Ie.__version=G.version);let tn=Ie.currentProgram;Ze===!0&&(tn=Ds(G,F,k));let bi=!1,nn=!1,is=!1;const ut=tn.getUniforms(),Jt=Ie.uniforms;if(be.useProgram(tn.program)&&(bi=!0,nn=!0,is=!0),G.id!==z&&(z=G.id,nn=!0),bi||X!==y){be.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ut.setValue(P,"projectionMatrix",y.projectionMatrix),ut.setValue(P,"viewMatrix",y.matrixWorldInverse);const Qt=ut.map.cameraPosition;Qt!==void 0&&Qt.setValue(P,Xe.setFromMatrixPosition(y.matrixWorld)),ct.logarithmicDepthBuffer&&ut.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ut.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),X!==y&&(X=y,nn=!0,is=!0)}if(Ie.needsLights&&(tt.state.directionalShadowMap.length>0&&ut.setValue(P,"directionalShadowMap",tt.state.directionalShadowMap,D),tt.state.spotShadowMap.length>0&&ut.setValue(P,"spotShadowMap",tt.state.spotShadowMap,D),tt.state.pointShadowMap.length>0&&ut.setValue(P,"pointShadowMap",tt.state.pointShadowMap,D)),k.isSkinnedMesh){ut.setOptional(P,k,"bindMatrix"),ut.setOptional(P,k,"bindMatrixInverse");const Yt=k.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),ut.setValue(P,"boneTexture",Yt.boneTexture,D))}k.isBatchedMesh&&(ut.setOptional(P,k,"batchingTexture"),ut.setValue(P,"batchingTexture",k._matricesTexture,D),ut.setOptional(P,k,"batchingIdTexture"),ut.setValue(P,"batchingIdTexture",k._indirectTexture,D),ut.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&ut.setValue(P,"batchingColorTexture",k._colorsTexture,D));const cn=H.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Ge.update(k,H,tn),(nn||Ie.receiveShadow!==k.receiveShadow)&&(Ie.receiveShadow=k.receiveShadow,ut.setValue(P,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Jt.envMap.value=ve,Jt.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(Jt.envMapIntensity.value=F.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=M0()),nn&&(ut.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ie.needsLights&&$c(Jt,is),he&&G.fog===!0&&Le.refreshFogUniforms(Jt,he),Le.refreshMaterialUniforms(Jt,G,ke,He,C.state.transmissionRenderTarget[y.id]),hr.upload(P,Xo(Ie),Jt,D)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(hr.upload(P,Xo(Ie),Jt,D),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ut.setValue(P,"center",k.center),ut.setValue(P,"modelViewMatrix",k.modelViewMatrix),ut.setValue(P,"normalMatrix",k.normalMatrix),ut.setValue(P,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Yt=G.uniformsGroups;for(let Qt=0,Ir=Yt.length;Qt<Ir;Qt++){const ri=Yt[Qt];ee.update(ri,tn),ee.bind(ri,tn)}}return tn}function $c(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function Kc(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(y,F,H){const G=x.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),x.get(y.texture).__webglTexture=F,x.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){const H=x.get(y);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};const Zc=P.createFramebuffer();this.setRenderTarget=function(y,F=0,H=0){N=y,R=F,U=H;let G=null,k=!1,he=!1;if(y){const de=x.get(y);if(de.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(P.FRAMEBUFFER,de.__webglFramebuffer),W.copy(y.viewport),V.copy(y.scissor),K=y.scissorTest,be.viewport(W),be.scissor(V),be.setScissorTest(K),z=-1;return}else if(de.__webglFramebuffer===void 0)D.setupRenderTarget(y);else if(de.__hasExternalTextures)D.rebindTextures(y,x.get(y.texture).__webglTexture,x.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Pe=y.depthTexture;if(de.__boundDepthTexture!==Pe){if(Pe!==null&&x.has(Pe)&&(y.width!==Pe.image.width||y.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(y)}}const ve=y.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(he=!0);const Ce=x.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ce[F])?G=Ce[F][H]:G=Ce[F],k=!0):y.samples>0&&D.useMultisampledRTT(y)===!1?G=x.get(y).__webglMultisampledFramebuffer:Array.isArray(Ce)?G=Ce[H]:G=Ce,W.copy(y.viewport),V.copy(y.scissor),K=y.scissorTest}else W.copy($).multiplyScalar(ke).floor(),V.copy(Q).multiplyScalar(ke).floor(),K=_e;if(H!==0&&(G=Zc),be.bindFramebuffer(P.FRAMEBUFFER,G)&&be.drawBuffers(y,G),be.viewport(W),be.scissor(V),be.setScissorTest(K),k){const de=x.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,de.__webglTexture,H)}else if(he){const de=F;for(let ve=0;ve<y.textures.length;ve++){const Ce=x.get(y.textures[ve]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ve,Ce.__webglTexture,H,de)}}else if(y!==null&&H!==0){const de=x.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,de.__webglTexture,H)}z=-1},this.readRenderTargetPixels=function(y,F,H,G,k,he,xe,de=0){if(!(y&&y.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=x.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xe!==void 0&&(ve=ve[xe]),ve){be.bindFramebuffer(P.FRAMEBUFFER,ve);try{const Ce=y.textures[de],Pe=Ce.format,Re=Ce.type;if(!ct.textureFormatReadable(Pe)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Re)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-G&&H>=0&&H<=y.height-k&&(y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+de),P.readPixels(F,H,G,k,ie.convert(Pe),ie.convert(Re),he))}finally{const Ce=N!==null?x.get(N).__webglFramebuffer:null;be.bindFramebuffer(P.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(y,F,H,G,k,he,xe,de=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=x.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xe!==void 0&&(ve=ve[xe]),ve)if(F>=0&&F<=y.width-G&&H>=0&&H<=y.height-k){be.bindFramebuffer(P.FRAMEBUFFER,ve);const Ce=y.textures[de],Pe=Ce.format,Re=Ce.type;if(!ct.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ve=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ve),P.bufferData(P.PIXEL_PACK_BUFFER,he.byteLength,P.STREAM_READ),y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+de),P.readPixels(F,H,G,k,ie.convert(Pe),ie.convert(Re),0);const st=N!==null?x.get(N).__webglFramebuffer:null;be.bindFramebuffer(P.FRAMEBUFFER,st);const gt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Lh(P,gt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ve),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,he),P.deleteBuffer(Ve),P.deleteSync(gt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,H=0){const G=Math.pow(2,-H),k=Math.floor(y.image.width*G),he=Math.floor(y.image.height*G),xe=F!==null?F.x:0,de=F!==null?F.y:0;D.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,xe,de,k,he),be.unbindTexture()};const jc=P.createFramebuffer(),Jc=P.createFramebuffer();this.copyTextureToTexture=function(y,F,H=null,G=null,k=0,he=null){he===null&&(k!==0?(ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=k,k=0):he=0);let xe,de,ve,Ce,Pe,Re,Ve,st,gt;const xt=y.isCompressedTexture?y.mipmaps[he]:y.image;if(H!==null)xe=H.max.x-H.min.x,de=H.max.y-H.min.y,ve=H.isBox3?H.max.z-H.min.z:1,Ce=H.min.x,Pe=H.min.y,Re=H.isBox3?H.min.z:0;else{const cn=Math.pow(2,-k);xe=Math.floor(xt.width*cn),de=Math.floor(xt.height*cn),y.isDataArrayTexture?ve=xt.depth:y.isData3DTexture?ve=Math.floor(xt.depth*cn):ve=1,Ce=0,Pe=0,Re=0}G!==null?(Ve=G.x,st=G.y,gt=G.z):(Ve=0,st=0,gt=0);const ot=ie.convert(F.format),Ie=ie.convert(F.type);let tt;F.isData3DTexture?(D.setTexture3D(F,0),tt=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(D.setTexture2DArray(F,0),tt=P.TEXTURE_2D_ARRAY):(D.setTexture2D(F,0),tt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const Ze=P.getParameter(P.UNPACK_ROW_LENGTH),tn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),bi=P.getParameter(P.UNPACK_SKIP_PIXELS),nn=P.getParameter(P.UNPACK_SKIP_ROWS),is=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,xt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ce),P.pixelStorei(P.UNPACK_SKIP_ROWS,Pe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Re);const ut=y.isDataArrayTexture||y.isData3DTexture,Jt=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){const cn=x.get(y),Yt=x.get(F),Qt=x.get(cn.__renderTarget),Ir=x.get(Yt.__renderTarget);be.bindFramebuffer(P.READ_FRAMEBUFFER,Qt.__webglFramebuffer),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ir.__webglFramebuffer);for(let ri=0;ri<ve;ri++)ut&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,x.get(y).__webglTexture,k,Re+ri),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,x.get(F).__webglTexture,he,gt+ri)),P.blitFramebuffer(Ce,Pe,xe,de,Ve,st,xe,de,P.DEPTH_BUFFER_BIT,P.NEAREST);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||x.has(y)){const cn=x.get(y),Yt=x.get(F);be.bindFramebuffer(P.READ_FRAMEBUFFER,jc),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,Jc);for(let Qt=0;Qt<ve;Qt++)ut?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,cn.__webglTexture,k,Re+Qt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,cn.__webglTexture,k),Jt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Yt.__webglTexture,he,gt+Qt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yt.__webglTexture,he),k!==0?P.blitFramebuffer(Ce,Pe,xe,de,Ve,st,xe,de,P.COLOR_BUFFER_BIT,P.NEAREST):Jt?P.copyTexSubImage3D(tt,he,Ve,st,gt+Qt,Ce,Pe,xe,de):P.copyTexSubImage2D(tt,he,Ve,st,Ce,Pe,xe,de);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Jt?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(tt,he,Ve,st,gt,xe,de,ve,ot,Ie,xt.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(tt,he,Ve,st,gt,xe,de,ve,ot,xt.data):P.texSubImage3D(tt,he,Ve,st,gt,xe,de,ve,ot,Ie,xt):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,he,Ve,st,xe,de,ot,Ie,xt.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,he,Ve,st,xt.width,xt.height,ot,xt.data):P.texSubImage2D(P.TEXTURE_2D,he,Ve,st,xe,de,ot,Ie,xt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ze),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,tn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,bi),P.pixelStorei(P.UNPACK_SKIP_ROWS,nn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,is),he===0&&F.generateMipmaps&&P.generateMipmap(tt),be.unbindTexture()},this.initRenderTarget=function(y){x.get(y).__webglFramebuffer===void 0&&D.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?D.setTextureCube(y,0):y.isData3DTexture?D.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?D.setTexture2DArray(y,0):D.setTexture2D(y,0),be.unbindTexture()},this.resetState=function(){R=0,U=0,N=null,be.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}const S0="data:text/javascript;base64,Ly8gRkxPT1JGSUxMRVIg4oCiIG9uZSBtZWRpYSBwbGF5ZXIuIFBsYXlzIGEgMTYtYml0IHN0ZXJlbyB0cmFjayBhdCBhIHZhcmlhYmxlIHJhdGUgd2l0aCBjdWJpYyBpbnRlcnBvbGF0aW9uLAovLyBzdXBwb3J0cyBqb2cgbnVkZ2UsIHZpbnlsLXN0eWxlIHNjcmF0Y2hpbmcsIHNlYW1sZXNzIGxvb3BzLCBob3QtY3VlIGp1bXBzIHdpdGggbWljcm8gY3Jvc3NmYWRlcy4KY2xhc3MgRGVja1Byb2Nlc3NvciBleHRlbmRzIEF1ZGlvV29ya2xldFByb2Nlc3NvciB7CiAgY29uc3RydWN0b3IoKSB7CiAgICBzdXBlcigpOwogICAgdGhpcy5MID0gbnVsbDsgdGhpcy5SID0gbnVsbDsgdGhpcy5uID0gMDsgdGhpcy5zcmNSYXRlID0gNDQxMDA7CiAgICB0aGlzLnBvcyA9IDA7IHRoaXMucGxheWluZyA9IGZhbHNlOyB0aGlzLnJhdGUgPSAxOyB0aGlzLmJlbmQgPSAwOwogICAgdGhpcy5zY3JhdGNoID0gZmFsc2U7IHRoaXMuc2NyYXRjaFZlbCA9IDA7IHRoaXMudmVsID0gMDsgLy8gc21vb3RoZWQgYWN0dWFsIHZlbG9jaXR5IChzcmMgc2FtcGxlcyBwZXIgb3V0IHNhbXBsZSkKICAgIHRoaXMubG9vcE9uID0gZmFsc2U7IHRoaXMubG9vcEEgPSAwOyB0aGlzLmxvb3BCID0gMDsKICAgIHRoaXMuZmFkZSA9IDA7IHRoaXMuZmFkZVBvcyA9IDA7IC8vIGNyb3NzZmFkZSBmcm9tIGFuIG9sZCBwb3NpdGlvbiBhZnRlciBqdW1wcwogICAgdGhpcy5nYXRlID0gMDsgLy8gcGxheS9wYXVzZSBkZWNsaWNrCiAgICB0aGlzLnRpY2sgPSAwOwogICAgdGhpcy5wb3J0Lm9ubWVzc2FnZSA9IGUgPT4gdGhpcy5tc2coZS5kYXRhKTsKICB9CiAgbXNnKGQpIHsKICAgIHN3aXRjaCAoZC50KSB7CiAgICAgIGNhc2UgJ2xvYWQnOiB0aGlzLkwgPSBkLkw7IHRoaXMuUiA9IGQuUjsgdGhpcy5uID0gZC5MLmxlbmd0aDsgdGhpcy5zcmNSYXRlID0gZC5zcjsgdGhpcy5wb3MgPSAwOyB0aGlzLnBsYXlpbmcgPSBmYWxzZTsgdGhpcy5sb29wT24gPSBmYWxzZTsgdGhpcy52ZWwgPSAwOyBicmVhazsKICAgICAgY2FzZSAndW5sb2FkJzogdGhpcy5MID0gdGhpcy5SID0gbnVsbDsgdGhpcy5uID0gMDsgdGhpcy5wbGF5aW5nID0gZmFsc2U7IGJyZWFrOwogICAgICBjYXNlICdwbGF5JzogdGhpcy5wbGF5aW5nID0gZC5vbjsgYnJlYWs7CiAgICAgIGNhc2UgJ3JhdGUnOiB0aGlzLnJhdGUgPSBkLnY7IGJyZWFrOwogICAgICBjYXNlICdiZW5kJzogdGhpcy5iZW5kID0gZC52OyBicmVhazsKICAgICAgY2FzZSAnc2Vlayc6IHRoaXMuanVtcChkLnBvcyk7IGJyZWFrOwogICAgICBjYXNlICdzY3JhdGNoJzogdGhpcy5zY3JhdGNoID0gZC5vbjsgaWYgKGQub24pIHRoaXMuc2NyYXRjaFZlbCA9IDA7IGJyZWFrOwogICAgICBjYXNlICdzY3JhdGNoVmVsJzogdGhpcy5zY3JhdGNoVmVsID0gZC52OyBicmVhazsKICAgICAgY2FzZSAnbG9vcCc6IHRoaXMubG9vcE9uID0gZC5vbjsgaWYgKGQub24pIHsgdGhpcy5sb29wQSA9IGQuYTsgdGhpcy5sb29wQiA9IGQuYjsgaWYgKHRoaXMucG9zID49IGQuYiB8fCB0aGlzLnBvcyA8IGQuYSkgdGhpcy5qdW1wKGQuYSk7IH0gYnJlYWs7CiAgICB9CiAgfQogIGp1bXAocCkgewogICAgaWYgKCF0aGlzLm4pIHJldHVybjsKICAgIHRoaXMuZmFkZVBvcyA9IHRoaXMucG9zOyB0aGlzLmZhZGUgPSAxOwogICAgdGhpcy5wb3MgPSBNYXRoLm1heCgwLCBNYXRoLm1pbih0aGlzLm4gLSA0LCBwKSk7CiAgfQogIHNhbXBsZShjaCwgcCkgewogICAgY29uc3QgaSA9IE1hdGguZmxvb3IocCksIGYgPSBwIC0gaTsKICAgIGlmIChpIDwgMSB8fCBpICsgMiA+PSB0aGlzLm4pIHJldHVybiAwOwogICAgY29uc3QgeTAgPSBjaFtpIC0gMV0gLyAzMjc2OCwgeTEgPSBjaFtpXSAvIDMyNzY4LCB5MiA9IGNoW2kgKyAxXSAvIDMyNzY4LCB5MyA9IGNoW2kgKyAyXSAvIDMyNzY4OwogICAgY29uc3QgYzEgPSAwLjUgKiAoeTIgLSB5MCksIGMyID0geTAgLSAyLjUgKiB5MSArIDIgKiB5MiAtIDAuNSAqIHkzLCBjMyA9IDAuNSAqICh5MyAtIHkwKSArIDEuNSAqICh5MSAtIHkyKTsKICAgIHJldHVybiAoKGMzICogZiArIGMyKSAqIGYgKyBjMSkgKiBmICsgeTE7CiAgfQogIHByb2Nlc3MoXywgb3V0cHV0cykgewogICAgY29uc3Qgb3V0ID0gb3V0cHV0c1swXSwgb0wgPSBvdXRbMF0sIG9SID0gb3V0WzFdIHx8IG91dFswXTsKICAgIGNvbnN0IE4gPSBvTC5sZW5ndGg7CiAgICBpZiAoIXRoaXMubikgeyBvTC5maWxsKDApOyBpZiAob1IgIT09IG9MKSBvUi5maWxsKDApOyByZXR1cm4gdHJ1ZTsgfQogICAgY29uc3QgcmF0aW8gPSB0aGlzLnNyY1JhdGUgLyBzYW1wbGVSYXRlOwogICAgZm9yIChsZXQgayA9IDA7IGsgPCBOOyBrKyspIHsKICAgICAgLy8gdGFyZ2V0IHZlbG9jaXR5OiBzY3JhdGNoaW5nIGZvbGxvd3MgdGhlIGhhbmQ7IG90aGVyd2lzZSB0aGUgbW90b3IKICAgICAgbGV0IHRhcmdldDsKICAgICAgaWYgKHRoaXMuc2NyYXRjaCkgdGFyZ2V0ID0gdGhpcy5zY3JhdGNoVmVsICogcmF0aW87CiAgICAgIGVsc2UgdGFyZ2V0ID0gdGhpcy5wbGF5aW5nID8gKHRoaXMucmF0ZSArIHRoaXMuYmVuZCkgKiByYXRpbyA6IDA7CiAgICAgIC8vIG1vdG9yIHRvcnF1ZTogZmFzdCBzdGFydC9zdG9wIGxpa2UgYSBtb2Rlcm4gcGxheWVyLCBoYW5kIG1vdmVzIGluc3RhbnRseS1pc2gKICAgICAgY29uc3QgazEgPSB0aGlzLnNjcmF0Y2ggPyAwLjAyIDogKHRoaXMucGxheWluZyA/IDAuMDA0IDogMC4wMDYpOwogICAgICB0aGlzLnZlbCArPSAodGFyZ2V0IC0gdGhpcy52ZWwpICogazE7CiAgICAgIGlmICghdGhpcy5zY3JhdGNoICYmICF0aGlzLnBsYXlpbmcgJiYgTWF0aC5hYnModGhpcy52ZWwpIDwgMWUtNCkgdGhpcy52ZWwgPSAwOwogICAgICBjb25zdCBtb3ZpbmcgPSBNYXRoLmFicyh0aGlzLnZlbCkgPiAxZS01OwogICAgICBsZXQgbCA9IDAsIHIgPSAwOwogICAgICBpZiAobW92aW5nIHx8IHRoaXMuZmFkZSA+IDApIHsKICAgICAgICBsID0gdGhpcy5zYW1wbGUodGhpcy5MLCB0aGlzLnBvcyk7IHIgPSB0aGlzLnNhbXBsZSh0aGlzLlIsIHRoaXMucG9zKTsKICAgICAgICBpZiAodGhpcy5mYWRlID4gMCkgewogICAgICAgICAgY29uc3QgZyA9IHRoaXMuZmFkZTsgY29uc3QgZmwgPSB0aGlzLnNhbXBsZSh0aGlzLkwsIHRoaXMuZmFkZVBvcyksIGZyID0gdGhpcy5zYW1wbGUodGhpcy5SLCB0aGlzLmZhZGVQb3MpOwogICAgICAgICAgbCA9IGwgKiAoMSAtIGcpICsgZmwgKiBnOyByID0gciAqICgxIC0gZykgKyBmciAqIGc7CiAgICAgICAgICB0aGlzLmZhZGVQb3MgKz0gdGhpcy52ZWw7IHRoaXMuZmFkZSAtPSAxIC8gOTY7IGlmICh0aGlzLmZhZGUgPCAwKSB0aGlzLmZhZGUgPSAwOwogICAgICAgIH0KICAgICAgICAvLyBzbG93IHNwZWVkcyBnZXQgYSB0b3VjaCBvZiBsZXZlbCBkcm9wLCBsaWtlIGEgcGxhdHRlciBkcmFnZ2luZwogICAgICAgIGNvbnN0IHNwID0gTWF0aC5taW4oMSwgTWF0aC5hYnModGhpcy52ZWwpIC8gcmF0aW8gKiAzKTsKICAgICAgICBsICo9IHNwOyByICo9IHNwOwogICAgICB9CiAgICAgIG9MW2tdID0gbDsgb1Jba10gPSByOwogICAgICB0aGlzLnBvcyArPSB0aGlzLnZlbDsKICAgICAgaWYgKHRoaXMubG9vcE9uICYmIHRoaXMudmVsID4gMCAmJiB0aGlzLnBvcyA+PSB0aGlzLmxvb3BCKSB7IHRoaXMuZmFkZVBvcyA9IHRoaXMucG9zOyB0aGlzLmZhZGUgPSAxOyB0aGlzLnBvcyAtPSAodGhpcy5sb29wQiAtIHRoaXMubG9vcEEpOyB9CiAgICAgIGlmICh0aGlzLnBvcyA8IDApIHsgdGhpcy5wb3MgPSAwOyB0aGlzLnZlbCA9IDA7IH0KICAgICAgaWYgKHRoaXMucG9zID49IHRoaXMubiAtIDQpIHsgdGhpcy5wb3MgPSB0aGlzLm4gLSA0OyB0aGlzLnBsYXlpbmcgPSBmYWxzZTsgdGhpcy52ZWwgPSAwOyB9CiAgICB9CiAgICBpZiAoKCsrdGhpcy50aWNrICYgMSkgPT09IDApIHRoaXMucG9ydC5wb3N0TWVzc2FnZSh7IHBvczogdGhpcy5wb3MsIHZlbDogdGhpcy52ZWwgLyByYXRpbywgdDogY3VycmVudFRpbWUsIHBsYXlpbmc6IHRoaXMucGxheWluZyB9KTsKICAgIHJldHVybiB0cnVlOwogIH0KfQpyZWdpc3RlclByb2Nlc3NvcignZmYtZGVjaycsIERlY2tQcm9jZXNzb3IpOwo=",b0={8:"1A",3:"2A",10:"3A",5:"4A",0:"5A",7:"6A",2:"7A",9:"8A",4:"9A",11:"10A",6:"11A",1:"12A"},E0=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],bn=[{id:"bermondsey",title:"Bermondsey Drums",artist:"Kofi Mensah-Reid",genre:"tribal",bpm:124,key:9,energy:4,seed:11,style:{bass:"pluck",chant:"low",stab:!1,pad:!0,toms:.5,congas:1,mood:"deep"}},{id:"gaunt",title:"Gaunt Street Ritual",artist:"Ayo & The Night Bus",genre:"tribal",bpm:125,key:4,energy:5,seed:23,style:{bass:"offbeat",chant:"call",stab:!1,pad:!0,toms:.8,congas:1,mood:"deep"}},{id:"southwark",title:"Southwark Stomp",artist:"Kaya Bloom",genre:"tribal",bpm:126,key:11,energy:6,seed:37,style:{bass:"offbeat",chant:"hey",stab:!0,pad:!1,toms:1,congas:.8,mood:"drive"}},{id:"congaline",title:"Conga Line SE1",artist:"Mantra Collective",genre:"tribal",bpm:126,key:2,energy:7,seed:41,style:{bass:"rolling",chant:"call",stab:!0,pad:!0,toms:.9,congas:1,mood:"drive"}},{id:"thamestribe",title:"Thames Tribe",artist:"Dele Okafor",genre:"tribal",bpm:127,key:7,energy:8,seed:53,style:{bass:"rolling",chant:"hey",stab:!0,pad:!1,toms:1,congas:.9,mood:"peak"}},{id:"bassritual",title:"Bass Ritual (Warehouse Dub)",artist:"The Rotation",genre:"tribal",bpm:128,key:5,energy:9,seed:67,style:{bass:"reese4",chant:"hey",stab:!0,pad:!1,toms:1,congas:.7,mood:"peak"}},{id:"sundayroast",title:"Sunday Roast Shuffle",artist:"Lady Saffron",genre:"garage",bpm:130,key:9,energy:4,seed:71,style:{bass:"organ",chords:"keys",vox:"oh",speed:!1,mood:"smooth",swing:.2}},{id:"pirate",title:"Pirate Frequencies",artist:"Deptford Prince",genre:"garage",bpm:131,key:4,energy:5,seed:83,style:{bass:"organ",chords:"organ",vox:"yeah",speed:!1,mood:"smooth",swing:.22}},{id:"rooftop",title:"Peckham Rooftop",artist:"Two Tone Tina",genre:"garage",bpm:132,key:0,energy:6,seed:97,style:{bass:"reese",chords:"organ",vox:"oh",speed:!1,mood:"bounce",swing:.21}},{id:"twostep",title:"Two-Step Lover",artist:"Marcus Vale ft. Jade",genre:"garage",bpm:132,key:7,energy:6,seed:101,style:{bass:"organ",chords:"keys",vox:"yeah",speed:!1,mood:"bounce",swing:.23}},{id:"oldkent",title:"Old Kent Road Bump",artist:"Sub Dynamics",genre:"garage",bpm:133,key:2,energy:8,seed:113,style:{bass:"reese",chords:"organ",vox:"oh",speed:!0,mood:"bump",swing:.16}},{id:"palace",title:"Crystal Palace Skank",artist:"Rude Boy Rennie",genre:"garage",bpm:134,key:5,energy:9,seed:127,style:{bass:"wobble",chords:"organ",vox:"yeah",speed:!0,mood:"bump",swing:.15}}];for(const i of bn)i.camelot=b0[i.key],i.keyName=E0[i.key]+"m";function vr(i){return bn.find(e=>e.id===i)}function As(i,e){const t=parseInt(i.camelot),n=parseInt(e.camelot),s=Math.abs(t-n)%12;return Math.min(s,12-s)}const yn=(i,e,t)=>i<e?e:i>t?t:i,ds=i=>i<.5?i<.02?0:Math.pow(i/.5,2.2):Math.pow(10,(i-.5)/.5*6/20);function nr(i,e,t){const n=i.createBiquadFilter(),s=i.createBiquadFilter();return n.type=s.type=e,n.frequency.value=s.frequency.value=t,n.Q.value=s.Q.value=Math.SQRT1_2,n.connect(s),{input:n,output:s}}function Yl(i,{seconds:e,decay:t,pre:n=.01,bright:s=.6,early:r=[]}){const a=i.sampleRate,o=Math.round(e*a),l=i.createBuffer(2,o,a);for(let c=0;c<2;c++){const u=l.getChannelData(c);let h=0;for(let f=Math.round(n*a);f<o;f++){const p=f/a,g=Math.pow(10,-3*p/t),_=Math.random()*2-1;h=h+(_-h)*(s*Math.exp(-p*2.5)+.05),u[f]=h*g}for(const[f,p]of r){const g=Math.round((f+(c?.0013:0))*a);g<o&&(u[g]+=p*(c?.9:1))}}return l}const w0={small:{ir:{seconds:1,decay:.55,bright:.5,early:[[.011,.5],[.019,.35],[.027,.25]]},wet:.13,slap:0},main:{ir:{seconds:2.2,decay:1.25,bright:.55,early:[[.021,.45],[.037,.3],[.052,.22]]},wet:.16,slap:0},festival:{ir:{seconds:1.4,decay:.7,bright:.35,early:[]},wet:.06,slap:.12}};class ql{constructor(e,t){this.e=e,this.idx=t,this.name="AB"[t],this.node=new AudioWorkletNode(e.ctx,"ff-deck",{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]}),this.node.port.onmessage=n=>{this.rep=n.data},this.rep={pos:0,vel:0,t:0,playing:!1},this.track=null,this.data=null,this.playing=!1,this.cue=0,this.cueHeld=!1,this.pitch=0,this.range=.08,this.bend=0,this.hot=[null,null,null,null,null,null,null,null],this.loop={on:!1,beats:4,a:0,b:0},this.sync=!1,this.scratching=!1,this.loading=0}get loaded(){return!!this.data}load(e,t){this.track=e,this.data=t,this.node.port.postMessage({t:"load",L:t.L,R:t.R,sr:t.sr},[t.L.buffer,t.R.buffer]),t.L=t.R=null,this.playing=!1,this.cue=0,this.hot=[null,null,null,null,null,null,null,null],this.loop.on=!1,this.pitch=0,this.sendRate(),this.rep={pos:0,vel:0,t:this.e.ctx.currentTime,playing:!1},this.sync=!1}pos(e=this.e.ctx.currentTime){const t=this.rep;if(!this.data)return 0;const n=yn(e-t.t,-.05,.5);return t.pos+t.vel*this.data.sr*n}heardPos(){return this.pos(this.e.ctx.currentTime-this.e.latency)}beat(e=this.pos()){return this.data?e/this.data.spb:0}bpm(){return this.data?this.data.bpm*(1+this.pitch):0}secLeft(){return this.data?(this.data.length-this.pos())/this.data.sr/Math.max(.01,1+this.pitch):0}sendRate(){this.node.port.postMessage({t:"rate",v:1+this.pitch})}setPitch(e){this.pitch=yn(e,-this.range,this.range),this.sendRate()}nudge(e){this.bend=e,this.node.port.postMessage({t:"bend",v:e})}seek(e){this.node.port.postMessage({t:"seek",pos:e}),this.rep={...this.rep,pos:e,t:this.e.ctx.currentTime}}play(){this.data&&(this.playing=!0,this.node.port.postMessage({t:"play",on:!0}))}pause(){this.playing=!1,this.node.port.postMessage({t:"play",on:!1})}toggle(){this.playing?this.pause():this.play()}cueDown(){if(this.data){if(this.playing&&!this.cueHeld){this.pause(),this.seek(this.cue);return}if(!this.playing){const e=this.pos();Math.abs(e-this.cue)>64&&(this.cue=this.snap(e)),this.seek(this.cue),this.cueHeld=!0,this.play()}}}cueUp(){this.cueHeld&&(this.cueHeld=!1,this.e.cueLatch[this.idx]?this.e.cueLatch[this.idx]=!1:(this.pause(),this.seek(this.cue)))}snap(e){const t=this.data.spb;return Math.round(e/t)*t}hotCue(e,t=!1){if(this.data)return this.hot[e]==null||t?(this.hot[e]=this.snap(this.pos()),"set"):(this.seek(this.hot[e]),this.playing||this.play(),"jump")}setLoop(e){if(!this.data)return;if(this.loop.on&&this.loop.beats===e){this.exitLoop();return}const t=this.data.spb,n=this.pos(),s=Math.floor(n/t)*t;this.loop={on:!0,beats:e,a:s,b:s+e*t},this.node.port.postMessage({t:"loop",on:!0,a:s,b:s+e*t})}resizeLoop(e){if(!this.loop.on)return;const t=yn(this.loop.beats*e,.25,32);this.loop.beats=t,this.loop.b=this.loop.a+t*this.data.spb,this.node.port.postMessage({t:"loop",on:!0,a:this.loop.a,b:this.loop.b})}exitLoop(){this.loop.on=!1,this.node.port.postMessage({t:"loop",on:!1})}beatJump(e){this.data&&this.seek(Math.max(0,this.pos()+e*this.data.spb))}scratchStart(){this.scratching=!0,this.node.port.postMessage({t:"scratch",on:!0})}scratchVel(e){this.node.port.postMessage({t:"scratchVel",v:e})}scratchEnd(){this.scratching=!1,this.node.port.postMessage({t:"scratch",on:!1})}syncTo(e,t=!0){if(!this.data||!e.data)return!1;if(this.playing&&!this.rep.playing||e.playing&&!e.rep.playing)return setTimeout(()=>this.syncTo(e,t),60),!0;const n=e.bpm()/this.data.bpm-1;Math.abs(n)>this.range&&(this.range=Math.abs(n)>.16?.5:.16),this.setPitch(n);const s=t?4:1,r=e.beat(),a=this.beat(),o=(r%s+s)%s,l=(a%s+s)%s;let c=o-l;return c>s/2&&(c-=s),c<-s/2&&(c+=s),this.seek(Math.max(0,this.pos()+c*this.data.spb)),!0}}class T0{async init(){const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e({latencyHint:"interactive"}),await this.ctx.audioWorklet.addModule(S0);const t=this.ctx;this.latency=(t.outputLatency||0)+(t.baseLatency||0),this.cueLatch=[!1,!1],this.masterIn=t.createGain(),this.master=t.createGain(),this.master.gain.value=.9,this.limiter=t.createDynamicsCompressor(),Object.assign(this.limiter,{}),this.limiter.threshold.value=-4,this.limiter.knee.value=3,this.limiter.ratio.value=14,this.limiter.attack.value=.002,this.limiter.release.value=.12,this.masterIn.connect(this.master),this.master.connect(this.limiter),this.roomIn=t.createGain(),this.limiter.connect(this.roomIn),this.dry=t.createGain(),this.wet=t.createGain(),this.conv=t.createConvolver(),this.slap=t.createDelay(.5),this.slapG=t.createGain(),this.slapLP=t.createBiquadFilter(),this.slapLP.type="lowpass",this.slapLP.frequency.value=2500,this.roomIn.connect(this.dry),this.roomIn.connect(this.conv),this.conv.connect(this.wet),this.roomIn.connect(this.slap),this.slap.connect(this.slapLP),this.slapLP.connect(this.slapG),this.speakers=t.createGain(),this.dry.connect(this.speakers),this.wet.connect(this.speakers),this.slapG.connect(this.speakers),this.cueBus=t.createGain(),this.phones={on:!1,mix:.35,split:!1},this.out=t.createGain(),this.out.gain.value=1,this.spkToOut=t.createGain(),this.cueToOut=t.createGain(),this.cueToOut.gain.value=0,this.speakers.connect(this.spkToOut),this.cueBus.connect(this.cueToOut),this.merger=t.createChannelMerger(2),this.cueMono=t.createGain(),this.spkMono=t.createGain(),this.cueMono.channelCount=1,this.cueMono.channelCountMode="explicit",this.spkMono.channelCount=1,this.spkMono.channelCountMode="explicit",this.cueBus.connect(this.cueMono),this.speakers.connect(this.spkMono),this.cueMono.connect(this.merger,0,0),this.spkMono.connect(this.merger,0,1),this.splitG=t.createGain(),this.splitG.gain.value=0,this.merger.connect(this.splitG),this.spkToOut.connect(this.out),this.cueToOut.connect(this.out),this.splitG.connect(this.out),this.crowdBus=t.createGain(),this.crowdBus.gain.value=.55,this.crowdBus.connect(this.speakers),this.out.connect(t.destination),this.masterAn=t.createAnalyser(),this.masterAn.fftSize=1024,this.limiter.connect(this.masterAn),this.decks=[new ql(this,0),new ql(this,1)],this.ch=this.decks.map((n,s)=>this.makeChannel(n,s)),this.xf={v:.5,curve:"sharp"},this.applyXf(),this.makeFx(),this.setVenue("main"),this.crowdKit=null}makeChannel(e,t){const n=this.ctx,s=n.createGain();e.node.connect(s);const r=nr(n,"lowpass",220),a=nr(n,"highpass",2600),o=nr(n,"highpass",220),l=nr(n,"lowpass",2600);o.output.connect(l.input);const c=n.createGain(),u=n.createGain(),h=n.createGain();s.connect(r.input),s.connect(o.input),s.connect(a.input),r.output.connect(c),l.output.connect(u),a.output.connect(h);const f=n.createGain();c.connect(f),u.connect(f),h.connect(f);const p=n.createBiquadFilter(),g=n.createBiquadFilter();p.type="lowpass",g.type="highpass",p.frequency.value=22e3,g.frequency.value=10,f.connect(p),p.connect(g);const _=n.createGain(),m=n.createGain();g.connect(_),_.connect(m),m.connect(this.masterIn);const d=n.createGain();d.gain.value=0,g.connect(d),d.connect(this.cueBus);const M=n.createAnalyser();M.fftSize=512,g.connect(M);const E={trim:s,gL:c,gM:u,gH:h,lp:p,hp:g,fader:_,xg:m,cue:d,an:M,eq:[.5,.5,.5],filter:0,fv:.8,cueOn:!1,fxSend:null};return this.setFader(t,t===0?.8:0,E),E}makeFx(){const e=this.ctx;this.fx={type:"echo",on:!1,target:"M",depth:.5,beats:.75},this.fxIn=e.createGain(),this.fxIn.gain.value=0,this.dl=e.createDelay(4),this.fb=e.createGain(),this.dlLP=e.createBiquadFilter(),this.dlLP.type="lowpass",this.dlLP.frequency.value=3800,this.dlHP=e.createBiquadFilter(),this.dlHP.type="highpass",this.dlHP.frequency.value=300,this.echoG=e.createGain(),this.echoG.gain.value=0,this.fxIn.connect(this.dl),this.dl.connect(this.dlLP),this.dlLP.connect(this.dlHP),this.dlHP.connect(this.fb),this.fb.connect(this.dl),this.dlHP.connect(this.echoG),this.fxConv=e.createConvolver(),this.fxConv.buffer=Yl(e,{seconds:3.6,decay:2.8,bright:.7}),this.revG=e.createGain(),this.revG.gain.value=0,this.fxIn.connect(this.fxConv),this.fxConv.connect(this.revG),this.fl=e.createDelay(.02),this.fl.delayTime.value=.004,this.flFb=e.createGain(),this.flFb.gain.value=.6,this.flLfo=e.createOscillator(),this.flLfoG=e.createGain(),this.flLfoG.gain.value=.0032,this.flLfo.frequency.value=.25,this.flLfo.connect(this.flLfoG),this.flLfoG.connect(this.fl.delayTime),this.flLfo.start(),this.flG=e.createGain(),this.flG.gain.value=0,this.fxIn.connect(this.fl),this.fl.connect(this.flFb),this.flFb.connect(this.fl),this.fl.connect(this.flG);for(const t of[this.echoG,this.revG,this.flG])t.connect(this.limiter);this.sendM=e.createGain(),this.sendM.gain.value=0,this.masterIn.connect(this.sendM),this.sendM.connect(this.fxIn),this.ch.forEach((t,n)=>{t.fxSend=e.createGain(),t.fxSend.gain.value=0,t.xg.connect(t.fxSend),t.fxSend.connect(this.fxIn)})}setVenue(e){const t=w0[e];this.venue=e,this.conv.buffer=Yl(this.ctx,t.ir),this.wet.gain.value=t.wet,this.dry.gain.value=1-t.wet*.5,this.slapG.gain.value=t.slap,this.slap.delayTime.value=.14}setEQ(e,t,n){const s=this.ch[e];s.eq[t]=yn(n,0,1),[s.gL,s.gM,s.gH][t].gain.setTargetAtTime(ds(s.eq[t]),this.ctx.currentTime,.008)}setFilter(e,t){const n=this.ch[e];n.filter=yn(t,-1,1);const s=this.ctx.currentTime,r=Math.abs(n.filter),a=.75+5*Math.pow(r,.7)*.5;n.filter<-.03?(n.lp.frequency.setTargetAtTime(2e4*Math.pow(140/2e4,(r-.03)/.97),s,.012),n.hp.frequency.setTargetAtTime(10,s,.012),n.lp.Q.value=a,n.hp.Q.value=.7):n.filter>.03?(n.hp.frequency.setTargetAtTime(20*Math.pow(9e3/20,(r-.03)/.97),s,.012),n.lp.frequency.setTargetAtTime(22e3,s,.012),n.hp.Q.value=a,n.lp.Q.value=.7):(n.lp.frequency.setTargetAtTime(22e3,s,.012),n.hp.frequency.setTargetAtTime(10,s,.012),n.lp.Q.value=n.hp.Q.value=.7)}setFader(e,t,n=this.ch[e]){n.fv=yn(t,0,1),n.fader.gain.setTargetAtTime(Math.pow(n.fv,1.7),this.ctx.currentTime,.006)}setTrim(e,t){this.ch[e].trim.gain.value=yn(t,0,2)}xfGains(e=this.xf.v){if(this.xf.curve==="smooth")return[Math.cos(e*Math.PI/2),Math.sin(e*Math.PI/2)];const t=e<.5?1:yn((1-e)/.06,0,1),n=e>.5?1:yn(e/.06,0,1);return[t,n]}setXf(e){this.xf.v=yn(e,0,1),this.applyXf()}applyXf(){const[e,t]=this.xfGains(),n=this.ctx.currentTime;this.ch[0].xg.gain.setTargetAtTime(e,n,.004),this.ch[1].xg.gain.setTargetAtTime(t,n,.004)}setCue(e,t){const n=this.ch[e];n.cueOn=t,n.cue.gain.setTargetAtTime(t?1:0,this.ctx.currentTime,.01)}setPhones(e,t=this.phones.mix,n=this.phones.split){this.phones={on:e,mix:t,split:n};const s=this.ctx.currentTime;if(!e){this.spkToOut.gain.setTargetAtTime(1,s,.02),this.cueToOut.gain.setTargetAtTime(0,s,.02),this.splitG.gain.setTargetAtTime(0,s,.02);return}if(n){this.spkToOut.gain.setTargetAtTime(0,s,.02),this.cueToOut.gain.setTargetAtTime(0,s,.02),this.splitG.gain.setTargetAtTime(1,s,.02);return}this.splitG.gain.setTargetAtTime(0,s,.02),this.spkToOut.gain.setTargetAtTime(.25+.75*t,s,.02),this.cueToOut.gain.setTargetAtTime(1-t,s,.02)}setFx(e){Object.assign(this.fx,e);const t=this.fx,n=this.ctx.currentTime,s=this.masterBpm()||126,r=60/s;this.dl.delayTime.setTargetAtTime(yn(r*t.beats,.02,3.9),n,.05),this.fb.gain.setTargetAtTime(.25+.5*t.depth,n,.05),this.flLfo.frequency.value=1/(r*16);const a=t.on?1:0;this.echoG.gain.setTargetAtTime(t.type==="echo"?(.5+.5*t.depth)*a:0,n,.02),this.revG.gain.setTargetAtTime(t.type==="reverb"?(.35+.9*t.depth)*a:0,n,.05),this.flG.gain.setTargetAtTime(t.type==="flanger"?(.4+.6*t.depth)*a:0,n,.02);const o=t.on?1:0;this.sendM.gain.setTargetAtTime(t.target==="M"?o:0,n,.01),this.ch.forEach((l,c)=>l.fxSend.gain.setTargetAtTime(t.target==="AB"[c]?o:0,n,.01)),this.fxIn.gain.value=1}masterBpm(){const e=this.masterDeck();return e?e.bpm():0}audible(e){const t=this.decks[e],n=this.ch[e];if(!t.data||!t.playing&&!t.scratching)return 0;const s=this.xfGains()[e],r=ds(n.eq[0])*.5+ds(n.eq[1])*.3+ds(n.eq[2])*.2,a=n.filter<-.03?1-Math.abs(n.filter)*.85:n.filter>.03?1-Math.abs(n.filter)*.7:1;return Math.pow(n.fv,1.7)*s*r*a*n.trim.gain.value}bassLevel(e){const t=this.decks[e];if(!t.data||!t.playing)return 0;const n=this.ch[e];return Math.pow(n.fv,1.7)*this.xfGains()[e]*ds(n.eq[0])*(n.filter>.15?.2:1)}masterDeck(){const e=this.audible(0),t=this.audible(1);return!e&&!t?null:e>=t?this.decks[0]:this.decks[1]}level(e){const t=new Float32Array(e.fftSize);e.getFloatTimeDomainData(t);let n=0;for(let s=0;s<t.length;s++)n=Math.max(n,Math.abs(t[s]));return n}playCrowd(e,t=1,n=0){if(!this.crowdKit)return;const s=this.crowdKit[e+"L"],r=this.crowdKit[e+"R"];if(!s)return;const a=this.ctx.createBuffer(2,s.length,44100);a.copyToChannel(s,0),a.copyToChannel(r,1);const o=this.ctx.createBufferSource();o.buffer=a;const l=this.ctx.createGain();l.gain.value=t;const c=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null;o.connect(l),c?(c.pan.value=n,l.connect(c),c.connect(this.crowdBus)):l.connect(this.crowdBus),o.start()}resume(){this.ctx.state!=="running"&&this.ctx.resume()}}class A0{constructor(){this.workers=[],this.queue=[],this.busy=new Map,this.audio=new Map,this.meta=new Map,this.wait=new Map,this.progress=new Map;const e=Math.min(2,Math.max(1,(navigator.hardwareConcurrency||2)-1));for(let t=0;t<e;t++)this.workers.push(this.mkWorker());this.crowdKit=null}mkWorker(){const e=new Worker(new URL(""+new URL("render-worker-oZWYRkH2.js",import.meta.url).href,import.meta.url),{type:"module"});return e.onmessage=t=>this.msg(e,t.data),e.onerror=t=>{console.error("render worker",t.message||t),this.onError?.(t.message||"worker failed")},e.idle=!0,e}msg(e,t){if(t.t==="progress"){this.progress.set(t.id,t.p);return}if(t.t==="crowd"){this.crowdKit=t.kit,e.idle=!0,this.pump(),this.crowdWait?.(t.kit);return}if(t.t==="done"){e.idle=!0,this.busy.delete(t.id),this.progress.set(t.id,1);const n={id:t.id,sr:t.sr,bpm:t.bpm,spb:t.spb,bars:t.bars,beats:t.beats,sections:t.sections,wave:t.wave,energy:t.energy,kickBars:t.kickBars,bassBars:t.bassBars,length:t.length,track:vr(t.id)};let s=0;for(const r of t.energy)s=Math.max(s,r);n.energyN=Float32Array.from(t.energy,r=>r/(s||1)),this.meta.set(t.id,n),this.audio.set(t.id,{L:t.L,R:t.R});for(const r of this.wait.get(t.id)||[])r(n);this.wait.delete(t.id),this.pump()}}pump(){for(const e of this.workers){if(!e.idle)continue;if(this.wantCrowd){this.wantCrowd=!1,e.idle=!1,e.postMessage({t:"crowd"});continue}const t=this.queue.shift();if(!t)return;this.audio.has(t)||this.busy.has(t)||(e.idle=!1,this.busy.set(t,e),this.progress.set(t,0),e.postMessage({t:"render",id:t}))}}loadCrowd(){return new Promise(e=>{this.crowdWait=e,this.wantCrowd=!0,this.pump()})}ready(e){return this.audio.has(e)}request(e,t=!1){return new Promise(n=>{if(this.audio.has(e)){n(this.meta.get(e));return}if(this.wait.has(e)||this.wait.set(e,[]),this.wait.get(e).push(n),!this.busy.has(e)&&!this.queue.includes(e))t?this.queue.unshift(e):this.queue.push(e);else if(t){const s=this.queue.indexOf(e);s>0&&(this.queue.splice(s,1),this.queue.unshift(e))}this.pump()})}take(e){const t=this.audio.get(e);return this.audio.delete(e),t}trim(e){for(const t of[...this.audio.keys()])e.includes(t)||this.audio.delete(t);this.queue=this.queue.filter(t=>e.includes(t))}}const ji={loft:{name:"The Loft",sub:"The Depot, SE1 • upstairs",night:"Tuesday, 10:40pm",plate:"plates/loft.jpg",W:1672,H:941,f:800,cx:836,cy:349,h:1.7,box:{x0:-5.6,x1:4.3,z1:-11,y1:2.75},floor:[[-4.6,-3.8],[3,-3.8],[3.6,-10.2],[-4.9,-10.2]],keepOut:[[-6,-2,-4.3,-11]],crowd:{start:12,max:46},view:{u:.5,hz:.42,zoom:1},led:[.85,.06,.03],wash:[.55,.05,.03],lights:{ball:{x:-.2,y:2.45,z:-6.2},spots:[{x:-1.9,y:2.6,z:-3.4},{x:1.6,y:2.6,z:-3.6},{x:-1.2,y:2.65,z:-8.4},{x:1.9,y:2.65,z:-8.4}]},acoustics:"small",energyTarget:[.25,.55]},box:{name:"The Box",sub:"The Depot, SE1 • main room",night:"Saturday, 1:15am",plate:"plates/box.jpg",W:1672,H:941,f:650,cx:836,cy:470,h:1.7,box:{x0:-14.5,x1:14.5,z1:-15.8,y1:9.5},floor:[[-9.8,-2.9],[9.8,-2.9],[13.2,-15],[-13.2,-15]],keepOut:[],crowd:{start:380,max:520},balcony:{y:3.45,front:-15.8,z0:-16.1,z1:-17.4,x0:-8.6,x1:9.7,n:40,top:4.5},view:{u:.5,hz:.6,zoom:1},led:[1,.1,.05],wash:[.7,.07,.04],lights:{heads:[[520,197,6],[662,172,6],[858,167,6],[1022,172,6],[1210,197,6],[677,283,6],[779,283,6],[940,283,6],[1010,283,6]],lasers:[[836,118,6.3]]},acoustics:"main",energyTarget:[.6,.9]},field:{name:"Estuary Weekender",sub:"Main stage • Thames Estuary",night:"Saturday, 8:20pm",plate:"plates/field-sunset.jpg",plateNight:"plates/field-night.jpg",W:1914,H:822,f:1100,cx:957,cy:434,h:3,box:null,floor:[[-16,-6],[16,-6],[60,-70],[-60,-70]],keepOut:[],crowd:{start:1150,max:1150,far:5200},view:{u:.5,hz:.5,zoom:1},led:[1,.55,.2],wash:[1,1,1],lights:{},acoustics:"festival",energyTarget:[.65,1]}};function C0(i,e,t,n){const s=-(t-i.cy)/i.f,r=(e-i.cx)/i.f,a=(n-i.h)/s;return{x:r*a,y:n,z:-a}}const Pt={idle:0,groove:1,bounce:2,hands:3,sway:4,shuffle:5,point:6},R0={black:.6,white:.2,asian:.05,mixed:.15},I0=.6,P0=`
  precision highp float;
  precision highp sampler2D;
  uniform sampler2D uBones; uniform float uFrames, uBeat, uTime, uClips, uBounce;
  attribute vec4 skinIndex; attribute vec4 skinWeight; attribute vec3 color;
  attribute vec4 iPose;   // x, z, yaw, scale
  attribute float iLift;  // standing height (balcony), metres
  attribute vec4 iAnim;   // clipA, clipB, blend, phase (beats)
  attribute vec4 iLook;   // tint hue shift, brightness, fade (0..1), mirror (+1 / -1)
  varying vec3 vCol; varying vec3 vN; varying vec3 vW; varying float vFade; varying float vH; varying float vSkin;
  mat4 bone(float clip, float frame, float b) {
    float y = clip * uFrames + frame + 0.5;
    float x = b * 3.0;
    vec4 r0 = texture2D(uBones, vec2((x + 0.5) / 66.0, y / (uFrames * uClips)));
    vec4 r1 = texture2D(uBones, vec2((x + 1.5) / 66.0, y / (uFrames * uClips)));
    vec4 r2 = texture2D(uBones, vec2((x + 2.5) / 66.0, y / (uFrames * uClips)));
    return mat4(vec4(r0.x, r1.x, r2.x, 0.0), vec4(r0.y, r1.y, r2.y, 0.0), vec4(r0.z, r1.z, r2.z, 0.0), vec4(r0.w, r1.w, r2.w, 1.0));
  }
  mat4 skin(float clip, float f0, float f1, float t) {
    mat4 m = mat4(0.0);
    for (int i = 0; i < 4; i++) {
      float w = skinWeight[i]; if (w <= 0.0) continue;
      float b = skinIndex[i];
      m += w * ((1.0 - t) * bone(clip, f0, b) + t * bone(clip, f1, b));
    }
    return m;
  }
  void main() {
    float beats = uBeat + iAnim.w;
    float fr = fract(beats / 4.0) * uFrames;
    float f0 = floor(fr), t = fr - f0, f1 = mod(f0 + 1.0, uFrames);
    mat4 M = skin(iAnim.x, f0, f1, t);
    if (iAnim.z > 0.001) M = M * (1.0 - iAnim.z) + skin(iAnim.y, f0, f1, t) * iAnim.z;
    vec3 p = (M * vec4(position, 1.0)).xyz;
    vec3 n = mat3(M) * normal;
    p.x *= iLook.w; n.x *= iLook.w;
    p *= iPose.w;
    float c = cos(iPose.z), s = sin(iPose.z);
    p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
    n = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z);
    // knees give on every kick: a small dip on the beat, bigger when the room is going, never the same for two people
    float bh = fract(sin(iPose.x * 12.9898 + iPose.y * 78.233) * 43758.5453);
    float kb = fract(beats); float dip = -uBounce * (0.012 + 0.028 * bh) * exp(-kb * 6.0) * smoothstep(0.0, 0.04, kb) ;
    vec3 w = p + vec3(iPose.x, iLift + dip * smoothstep(0.3, 1.2, position.y) * iPose.w, iPose.y);
    vW = w; vN = normalize(n); vH = position.y;
    // vertex colours are sRGB bytes -> linear, with a per-person tint so outfits never repeat exactly
    vec3 col = pow(color, vec3(2.2));
    float lum = dot(col, vec3(0.3, 0.59, 0.11));
    vec3 sat = col - lum;
    // skin is warm (r > g > b); keep it exactly as built. Everything else is clothing or hair.
    float warm = (col.r - col.b) / max(col.r, 1e-3);
    float skin = step(col.b, col.g) * step(col.g, col.r) * smoothstep(0.1, 0.22, warm) * (1.0 - smoothstep(0.75, 0.9, warm)) * step(0.004, lum);
    // most club outfits are dark: white garments become one of a few night-out colours (a quarter stay white)
    float pick = fract(iLook.x * 13.71 + 0.37);
    vec3 tint = pick < 0.25 ? col : pick < 0.45 ? vec3(0.012) : pick < 0.58 ? vec3(0.03, 0.035, 0.06) : pick < 0.68 ? vec3(0.13, 0.012, 0.025)
              : pick < 0.78 ? vec3(0.05, 0.055, 0.025) : pick < 0.88 ? vec3(0.32, 0.2, 0.1) : vec3(0.5, 0.42, 0.04);
    float white = smoothstep(0.3, 0.55, lum) * (1.0 - smoothstep(0.03, 0.1, length(sat))) * (1.0 - skin);
    col = mix(col, tint, white);
    lum = dot(col, vec3(0.3, 0.59, 0.11)); sat = col - lum;
    float h = iLook.x * (1.0 - skin);
    vec3 rot = sat * cos(h) + cross(vec3(0.577), sat) * sin(h) + vec3(0.577) * dot(vec3(0.577), sat) * (1.0 - cos(h));
    vCol = max(vec3(0.0), (lum + rot) * mix(iLook.y * 0.8, 1.0, skin));
    vSkin = skin;
    vFade = iLook.z;
    gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  }`,L0=`
  precision highp float;
  uniform vec3 uWash, uKey, uRim, uRimDir, uFog; uniform float uFogNear, uFogFar, uStrobe, uExposure;
  uniform vec4 uSpots[8]; uniform vec3 uSpotCol[8]; uniform vec3 uCam;
  uniform vec4 uBall; uniform float uBallRot;
  varying vec3 vCol; varying vec3 vN; varying vec3 vW; varying float vFade; varying float vH; varying float vSkin;
  float bayer(vec2 p) { vec2 q = mod(floor(p), 4.0); return mod(q.x * 2.0 + q.y * 3.0 + q.x * q.y * 5.0, 16.0) / 16.0; }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  void main() {
    if (vFade < 0.999 && bayer(gl_FragCoord.xy) > vFade) discard;
    vec3 N = normalize(vN); vec3 V = normalize(uCam - vW);
    if (dot(N, V) < -0.2) N = -N;
    float dist = length(uCam - vW);
    vec3 L = vec3(0.0), S = vec3(0.0);
    // soft wash from the room, darker towards the feet
    L += uWash * (0.55 + 0.45 * N.y) * (0.35 + 0.65 * smoothstep(0.0, 1.6, vH));
    // booth spill: only the first rows catch it
    vec3 Lk = normalize(uCam - vW + vec3(0.0, 1.2, 0.0));
    float near = 1.0 / (1.0 + 0.05 * dist * dist);
    float kd = max(0.0, dot(N, Lk)); L += uKey * kd * kd * (0.5 + 1.4 * near);   // squared: shape on faces, not a flat flash
    // rim light from the rig behind and above: the classic club silhouette
    vec3 Lr = normalize(uRimDir);
    float rim = pow(1.0 - max(0.0, dot(N, V)), 2.4);
    L += uRim * (max(0.0, dot(N, Lr)) * 0.6 + rim * smoothstep(-0.2, 0.6, N.y + 0.3) * 1.1);
    // pools of light on the floor (moving-head spots) light whoever stands in them, mostly from above
    for (int i = 0; i < 8; i++) {
      vec4 s = uSpots[i]; if (s.w <= 0.0) continue;
      float d = length(vW.xz - s.xy);
      float k = exp(-d * d / (s.z * s.z)) * s.w;
      L += uSpotCol[i] * k * (0.3 + 0.7 * max(0.0, N.y + 0.2));
      S += uSpotCol[i] * k * 0.5 * pow(max(0.0, dot(N, normalize(vec3(0.0, 1.0, 0.0) + V))), 18.0);
    }
    // mirror-ball dots crawl over people too
    if (uBall.w > 0.0) {
      vec3 v = vW + vec3(0.0, vH * 0.0, 0.0) - uBall.xyz; float db = length(v); v /= db;
      float az = atan(v.z, v.x) + uBallRot, el = asin(clamp(v.y, -1.0, 1.0));
      vec2 g = vec2(az * 26.0 * max(0.2, cos(el)), el * 26.0);
      vec2 cell = floor(g), f = fract(g) - 0.5;
      float h = hash(cell);
      float sz = 0.08 + 0.12 * hash(cell + 1.7);
      float dot1 = smoothstep(sz + 0.06, sz * 0.5, length(f + (vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5) * 0.75));
      L += vec3(1.0, 0.95, 0.9) * dot1 * step(0.25, h) * (0.5 + h) * uBall.w * max(0.0, dot(N, -v)) * 6.0 / (db * db + 2.0);
    }
    // strobe from the rig: tops of heads and shoulders
    L += vec3(uStrobe) * (0.15 + 0.85 * max(0.0, N.y));
    // skin sheen: dark skin reads by its highlights, not by being lifted to grey
    vec3 H = normalize(Lk + V), Hr = normalize(Lr + V);
    float fres = 0.04 + 0.96 * pow(1.0 - max(0.0, dot(N, V)), 5.0);
    vec3 sheen = (uKey * (0.5 + 1.4 * near) * pow(max(0.0, dot(N, H)), 28.0) * 1.6 + uRim * pow(max(0.0, dot(N, Hr)), 16.0) * 0.9 + uWash * 0.25 * fres) * vSkin;
    vec3 c = (vCol * L * mix(vec3(1.0), vec3(1.12, 0.96, 0.9), vSkin) + sheen * 0.8 + S * (0.15 + 0.5 * vSkin)) * uExposure;
    float fd = clamp((dist - uFogNear) / (uFogFar - uFogNear), 0.0, 1.0);
    c = mix(c, uFog, fd * 0.7);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`;function D0(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}class U0{constructor(){this.group=new Kt,this.people=[],this.meshes=[],this.ready=!1}async load(e){const[t,n]=await Promise.all([fetch(e+"crowd/crowd.json").then(r=>r.json()),fetch(e+"crowd/crowd.bin").then(r=>r.arrayBuffer())]);this.man=t,this.F=t.frames;const s=(r,[a,o])=>new r(n,a,o);this.uniforms={uBeat:{value:0},uTime:{value:0},uBounce:{value:0},uFrames:{value:t.frames},uWash:{value:new Ae(.05,.01,.01)},uKey:{value:new Ae(.06,.05,.05)},uRim:{value:new Ae(.3,.05,.05)},uRimDir:{value:new O(0,.6,-1)},uFog:{value:new Ae(.02,0,0)},uFogNear:{value:4},uFogFar:{value:30},uStrobe:{value:0},uExposure:{value:1},uCam:{value:new O(0,1.7,0)},uSpots:{value:Array.from({length:8},()=>new it)},uSpotCol:{value:Array.from({length:8},()=>new Ae)},uBall:{value:new it},uBallRot:{value:0},uClips:{value:t.clips.length}},this.bodies=t.bodies.map(r=>{const a=new Su;a.setAttribute("position",new kt(s(Float32Array,r.pos),3)),a.setAttribute("normal",new kt(s(Int8Array,r.nrm),3,!0)),a.setAttribute("color",new kt(s(Uint8Array,r.col),3,!0)),a.setAttribute("skinIndex",new kt(s(Uint8Array,r.si),4,!1)),a.setAttribute("skinWeight",new kt(s(Uint8Array,r.sw),4,!0)),a.setIndex(new kt(s(Uint16Array,r.idx),1));const o=t.bones.length,l=t.frames,c=t.clips.length,u=new Float32Array(o*3*4*l*c);t.clips.forEach((p,g)=>{const _=s(Float32Array,r.clips[p]);for(let m=0;m<l;m++)for(let d=0;d<o;d++)for(let M=0;M<3;M++){const E=((m*o+d)*3+M)*4,w=((g*l+m)*o*3+d*3+M)*4;u[w]=_[E],u[w+1]=_[E+1],u[w+2]=_[E+2],u[w+3]=_[E+3]}});const h=new Ao(u,o*3,l*c,pn,dn);h.magFilter=h.minFilter=Nt,h.needsUpdate=!0;const f=new Wt({vertexShader:P0,fragmentShader:L0,uniforms:{...this.uniforms,uBones:{value:h}},side:fn});return{info:r,geo:a,mat:f,tex:h}}),this.ready=!0}pickBody(e){const t=e();let n=0,s="black";for(const[o,l]of Object.entries(R0))if(n+=l,t<n){s=o;break}const r=e()<I0?"female":"male";let a=this.bodies.filter(o=>o.info.ethnic===s&&o.info.gender===r);return a.length||(a=this.bodies.filter(o=>o.info.ethnic===s)),a[Math.floor(e()*a.length)]}populate(e,t,n=7,s=0){for(const b of this.meshes)this.group.remove(b);this.meshes=[],this.people=[];const r=D0(n),a=e.floor,o=e.keepOut||[],l=(b,A)=>{let I=!1;for(let v=0,S=a.length-1;v<a.length;S=v++){const[R,U]=a[v],[N,z]=a[S];U>A!=z>A&&b<(N-R)*(A-U)/(z-U)+R&&(I=!I)}return I},c=Math.min(...a.map(b=>b[0])),u=Math.max(...a.map(b=>b[0])),h=Math.min(...a.map(b=>b[1])),f=Math.max(...a.map(b=>b[1])),p=[],g=t>300,_=t>600?.5:g?.47:.75;let m=0;for(;p.length<t&&m<t*400;){m++;let b,A;if(p.length&&r()<.55){const v=p[Math.floor(r()*p.length)],S=r()*Math.PI*2,R=_*(1.05+.4*r());b=v.x+Math.cos(S)*R,A=v.z+Math.sin(S)*R}else{const v=r();A=f-(f-h)*Math.pow(v,t>600?1.5:g?1.05:.75),b=c+(u-c)*r()}if(!l(b,A)||o.some(([v,S,R,U])=>b>Math.min(v,R)&&b<Math.max(v,R)&&A<Math.max(S,U)&&A>Math.min(S,U)))continue;const I=_*(.8+.4*r())*(1+-A*.01);p.some(v=>(v.x-b)**2+(v.z-A)**2<I*I)||p.push({x:b,z:A})}for(const b of p)b.k=Math.hypot(b.x*.55,b.z-f)+r()*4.5;const d=e.balcony;if(d){const b=Math.round(d.n*Math.min(1,t/e.crowd.max));let A=0;for(;b>0&&p.filter(I=>I.y).length<b&&A++<b*200;){const I=d.z0+(d.z1-d.z0)*Math.pow(r(),1.6),v=d.x0+(d.x1-d.x0)*r();p.some(S=>S.y&&(S.x-v)**2+(S.z-I)**2<.36)||p.push({x:v,z:I,y:d.y,k:3+r()*16})}}p.sort((b,A)=>b.k-A.k);const M=new Map,E=[];p.forEach((b,A)=>{let I=this.pickBody(r);for(let U=0;U<6&&E.some(N=>N.body===I&&(N.x-b.x)**2+(N.z-b.z)**2<5);U++)I=this.pickBody(r);E.push({body:I,x:b.x,z:b.z});const v=Math.atan2(-b.x,-b.z)+(r()-.5)*(b.y?.3:.7),S=r()<.18,R={i:A,body:I,x:b.x,z:b.z,y:b.y||0,yaw:v+(S?(r()<.5?1:-1)*(.9+r()*.8):0),scale:Math.max(.94+r()*.1,1.64/(I.info.height||1.7)),phase:Math.floor(r()*4)+(r()-.5)*.2,style:r(),delay:0,hue:(r()-.5)*.8,bright:.8+r()*.35,mirror:r()<.5?-1:1,clip:Pt.idle,target:Pt.idle,blend:0,prev:Pt.idle,fade:A<s?1:0,want:0,lazy:r(),keen:r(),slot:-1};this.people.push(R),M.has(I)||M.set(I,[]),M.get(I).push(R)});for(const[b,A]of M){const I=b.geo.clone(),v=A.length,S=new Float32Array(v*4),R=new Float32Array(v*4),U=new Float32Array(v*4);I.setAttribute("iPose",new Gi(S,4).setUsage(Lr)),I.setAttribute("iAnim",new Gi(R,4).setUsage(Lr)),I.setAttribute("iLook",new Gi(U,4).setUsage(Lr)),I.setAttribute("iLift",new Gi(new Float32Array(A.map(z=>z.y)),1)),I.instanceCount=v;const N=new we(I,b.mat);N.frustumCulled=!1,N.userData={list:A},A.forEach((z,X)=>{z.slot=X,z.mesh=N}),this.meshes.push(N),this.group.add(N)}this.shadows&&(this.group.remove(this.shadows),this.shadows.geometry.dispose());const w=new mn(1,1);w.rotateX(-Math.PI/2);const C=new Wt({transparent:!0,depthWrite:!1,uniforms:{uK:{value:e.crowd.max>600?.5:.72}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uK; varying vec2 vUv; void main() { float r = length(vUv - 0.5) * 2.0; gl_FragColor = vec4(0.0, 0.0, 0.0, uK * smoothstep(1.0, 0.15, r)); }"});return this.shadows=new Co(w,C,this.people.length),this.shadows.frustumCulled=!1,this.shadows.renderOrder=-1,this.group.add(this.shadows),this.shadowT=0,this.updateShadows(),this.writeAll(),p.length}updateShadows(){const e=new rt,t=new es,n=new O,s=new O,r=this.sunShadow||0,a=new O(0,1,0);this.people.forEach((o,l)=>{const c=o.fade>.5?.62*o.scale:0,u=1+3.2*r,h=Math.hypot(o.x,o.z)||1,f=-o.x/h,p=-o.z/h;t.setFromAxisAngle(a,Math.atan2(f,p)),e.compose(n.set(o.x+f*.55*(u-1)*c,o.y+.004,o.z+p*.55*(u-1)*c),t,s.set(c*(1-.25*r),1,c*.85*u)),this.shadows.setMatrixAt(l,e)}),this.shadows.instanceMatrix.needsUpdate=!0}writeAll(){for(const e of this.meshes){const{list:t}=e.userData,n=e.geometry,s=n.attributes.iPose.array,r=n.attributes.iAnim.array,a=n.attributes.iLook.array;t.forEach((o,l)=>{s.set([o.x,o.z,o.yaw,o.scale],l*4),r.set([o.prev,o.clip,o.blend,o.phase],l*4),a.set([o.hue,o.bright,o.fade,o.mirror],l*4)}),n.attributes.iPose.needsUpdate=n.attributes.iAnim.needsUpdate=n.attributes.iLook.needsUpdate=!0}}update(e,t,n,s,r){if(!this.ready)return;this.uniforms.uBeat.value=t,this.uniforms.uTime.value+=e,this.uniforms.uBounce.value+=(Math.min(1,Math.max(0,(n-.25)/.6))-this.uniforms.uBounce.value)*Math.min(1,e);const a=this.people.length;for(let o=0;o<a;o++){const l=this.people[o];l.want=o<s?1:0,l.fade+=Math.sign(l.want-l.fade)*Math.min(Math.abs(l.want-l.fade),e*5);const c=n+(l.keen-.5)*.35,u=l.style;let h;c<.22?h=u<.5?Pt.idle:Pt.sway:c<.55?h=u<.45?Pt.groove:u<.75?Pt.sway:Pt.shuffle:c<.8?h=u<.35?Pt.bounce:u<.65?Pt.shuffle:u<.85?Pt.groove:Pt.point:h=l.keen>.78?Pt.hands:u<.4?Pt.bounce:u<.7?Pt.shuffle:Pt.point,r>0&&(l.keen>.72?h=Pt.hands:l.keen>.58&&(h=Pt.point)),h!==l.target&&l.blend===0&&Math.random()<e*(.5+1.5*l.keen)*(r>0?3:1)&&(l.target=h,l.prev=l.clip,l.clip=h,l.blend=1e-4,l.dir=1),l.blend>0&&(l.blend+=e*2.5,l.blend>=1&&(l.blend=0,l.prev=l.clip))}this.shadows&&(this.shadowT+=e)>.3&&(this.shadowT=0,this.updateShadows());for(const o of this.meshes){const{list:l}=o.userData,c=o.geometry,u=c.attributes.iAnim.array,h=c.attributes.iLook.array;for(let f=0;f<l.length;f++){const p=l[f];u[f*4]=p.blend>0?p.prev:p.clip,u[f*4+1]=p.clip,u[f*4+2]=p.blend>0?Math.min(1,p.blend):0,h[f*4+2]=p.fade}c.attributes.iAnim.needsUpdate=!0,c.attributes.iLook.needsUpdate=!0}}}const N0="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",F0=`
  precision highp float;
  uniform sampler2D uPlate, uNight; uniform float uNightMix;
  uniform vec4 uCrop; uniform vec2 uSize; uniform float uF; uniform vec2 uC; uniform float uH;
  uniform vec4 uBox; uniform float uHasBox;
  uniform vec3 uWash; uniform float uWashMix; uniform vec3 uLed; uniform float uLedGain, uLedMask;
  uniform vec4 uSpot[10]; uniform vec3 uSpotCol[10];
  uniform vec4 uBall; uniform vec3 uBallCol; uniform float uBallRot;
  uniform float uStrobe, uHaze, uTime, uExposure; uniform vec3 uHazeCol;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  void main() {
    vec2 pp = uCrop.xy + vec2(vUv.x, 1.0 - vUv.y) * uCrop.zw;           // plate pixels, y down
    vec2 uv = vec2(pp.x / uSize.x, 1.0 - pp.y / uSize.y);
    vec3 base = texture2D(uPlate, uv).rgb;
    if (uNightMix > 0.0) base = mix(base, texture2D(uNight, uv).rgb, uNightMix);
    vec3 d = normalize(vec3((pp.x - uC.x) / uF, -(pp.y - uC.y) / uF, -1.0));
    vec3 cam = vec3(0.0, uH, 0.0);
    float t = 1e5; vec3 N = vec3(0.0, 1.0, 0.0);
    if (d.y < 0.0) { t = uH / -d.y; }
    if (uHasBox > 0.5) {
      float tb = uBox.z / d.z; if (tb > 0.0 && tb < t) { t = tb; N = vec3(0.0, 0.0, 1.0); }
      if (d.x < 0.0) { float tl = uBox.x / d.x; if (tl < t) { t = tl; N = vec3(1.0, 0.0, 0.0); } }
      if (d.x > 0.0) { float tr = uBox.y / d.x; if (tr < t) { t = tr; N = vec3(-1.0, 0.0, 0.0); } }
      if (d.y > 0.0) { float tc = (uBox.w - uH) / d.y; if (tc < t) { t = tc; N = vec3(0.0, -1.0, 0.0); } }
    }
    vec3 P = cam + d * t;
    float lum = dot(base, vec3(0.299, 0.587, 0.114));
    // LED bars and fittings: the saturated, bright reds in the plate, recoloured to the current look
    float sat = max(base.r, max(base.g, base.b)) - min(base.r, min(base.g, base.b));
    float led = smoothstep(0.32, 0.75, base.r) * smoothstep(0.25, 0.6, sat) * uLedMask;
    // the room's own light recoloured: luminance times the current wash, kept a touch of the original
    vec3 tint = uWash / max(max(uWash.r, uWash.g), max(uWash.b, 1e-3));
    vec3 col = base * mix(vec3(1.0), (0.3 + 0.7 * tint) * (0.38 + 0.22 * uLedGain), uWashMix) + lum * uWash * 0.35 * uWashMix;
    col = mix(col, uLed * (0.35 + 1.6 * lum) * uLedGain, led);
    // surface reflectance for live light: a dim, de-saturated version of the photo
    vec3 alb = vec3(0.06) + vec3(lum) * 0.9;
    vec3 add = vec3(0.0);
    if (t < 1e4) {
      for (int i = 0; i < 10; i++) {
        vec4 s = uSpot[i]; if (s.w <= 0.0) continue;
        vec3 sp = s.xyz; float r = 0.55 + 0.05 * length(sp);
        vec3 o = P - sp; float k = exp(-dot(o, o) / (r * r)) * s.w;
        add += uSpotCol[i] * k;
      }
      if (uBall.w > 0.0) {
        vec3 v = P - uBall.xyz; float dist = length(v); v /= dist;
        float az = atan(v.z, v.x) + uBallRot, el = asin(clamp(v.y, -1.0, 1.0));
        vec2 g = vec2(az * 26.0 * max(0.2, cos(el)), el * 26.0);
        vec2 cell = floor(g), f = fract(g) - 0.5;
        float h = hash(cell);
        float sz = 0.08 + 0.12 * hash(cell + 1.7);
        float dot1 = smoothstep(sz + 0.06, sz * 0.5, length((f + (vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5) * 0.75) * vec2(1.0, 0.6 + 0.4 * abs(dot(N, v)))));
        float facing = max(0.0, dot(N, -v));
        add += uBallCol * dot1 * step(0.25, h) * (0.5 + h) * uBall.w * facing * 14.0 / (dist * dist + 2.0);
      }
    }
    col += alb * add;
    col += alb * uStrobe * (0.25 + 0.75 * max(N.y, 0.0)) * 1.1;
    // haze: light scattering in the air, more with distance
    float fogK = 1.0 - exp(-min(t, 60.0) * 0.035);
    col += uHazeCol * uHaze * fogK;
    gl_FragColor = vec4(col * uExposure, 1.0);
    #include <colorspace_fragment>
  }`,O0=`
  varying float vAlong; varying vec3 vN; varying vec3 vW;
  void main() { vAlong = -position.y; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(transpose(inverse(mat3(modelMatrix))) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,B0=`
  precision highp float;
  uniform vec3 uCol; uniform float uI, uTime; uniform vec3 uCam; uniform vec2 uHalo;
  varying float vAlong; varying vec3 vN; varying vec3 vW;
  float n3(vec3 p) { return fract(sin(dot(floor(p), vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float noise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(n3(i), n3(i + vec3(1,0,0)), f.x), mix(n3(i + vec3(0,1,0)), n3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(n3(i + vec3(0,0,1)), n3(i + vec3(1,0,1)), f.x), mix(n3(i + vec3(0,1,1)), n3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  void main() {
    vec3 V = normalize(uCam - vW);
    float edge = abs(dot(normalize(vN), V));
    float core = pow(edge, 3.0) * 0.85 + 0.15 * edge;
    float fall = pow(max(0.0, 1.0 - vAlong), 1.4) * smoothstep(0.0, 0.02, vAlong);
    float haze = 0.55 + 0.9 * noise(vW * 1.3 + vec3(0.0, uTime * 0.25, uTime * 0.1)) * noise(vW * 0.4 - uTime * 0.05);
    float a = core * fall * haze * uI;
    gl_FragColor = vec4(uCol * a * uHalo.x + uCol * edge * fall * haze * uI * uHalo.y, 1.0);
  }`,k0=`
  precision highp float; uniform vec3 uCol; uniform float uI; varying vec2 vUv;
  void main() { float r = length(vUv - 0.5) * 2.0; float a = exp(-r * r * 9.0) + 0.25 * exp(-r * r * 2.0); gl_FragColor = vec4(uCol * a * uI, 1.0); }`,z0="varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); mv.xy += position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz)); gl_Position = projectionMatrix * mv; }",$l=[[[1,.05,.03],[1,.2,.05]],[[.15,.25,1],[.6,.1,1]],[[1,.45,.05],[1,.85,.5]],[[.1,1,.5],[.2,.6,1]],[[1,.1,.5],[.3,.1,1]],[[1,1,1],[.8,.85,1]]];class G0{constructor(e){this.r=e,this.scene=new xr,this.bgScene=new xr,this.bgCam=new br(-1,1,1,-1,0,1),this.camera=new Zt(50,1,.1,400),this.buildFront(),this.crowd=new U0,this.scene.add(this.crowd.group),this.beams=[],this.glows=[],this.lasers=[],this.t=0,this.pan={x:0,y:0},this.zoom=1,this.loader=new mu,this.look={pal:0,mode:0,modeT:0,strobe:0,flash:0,washMix:.65,night:0}}async init(e){this.base=e,await this.crowd.load(e)}tex(e){return new Promise((t,n)=>this.loader.load(this.base+e,s=>{s.colorSpace=Lt,s.minFilter=zt,s.generateMipmaps=!1,t(s)},void 0,n))}async setVenue(e){const t=this.v=ji[e];this.key=e;const[n,s]=await Promise.all([this.tex(t.plate),t.plateNight?this.tex(t.plateNight):null]);this.bgScene.clear();const r=this.bgU={uPlate:{value:n},uNight:{value:s||n},uNightMix:{value:0},uCrop:{value:new it(0,0,t.W,t.H)},uSize:{value:new Ne(t.W,t.H)},uF:{value:t.f},uC:{value:new Ne(t.cx,t.cy)},uH:{value:t.h},uBox:{value:t.box?new it(t.box.x0,t.box.x1,t.box.z1,t.box.y1):new it},uHasBox:{value:t.box?1:0},uWash:{value:new Ae(...t.wash)},uWashMix:{value:0},uLed:{value:new Ae(...t.led)},uLedGain:{value:1},uLedMask:{value:e==="field"?0:1},uSpot:{value:Array.from({length:10},()=>new it)},uSpotCol:{value:Array.from({length:10},()=>new Ae)},uBall:{value:new it},uBallCol:{value:new Ae(1,.95,.9)},uBallRot:{value:0},uStrobe:{value:0},uHaze:{value:.02},uHazeCol:{value:new Ae(.3,.05,.05)},uTime:{value:0},uExposure:{value:1}},a=new we(new mn(2,2),new Wt({vertexShader:N0,fragmentShader:F0,uniforms:r,depthWrite:!1,depthTest:!1}));a.frustumCulled=!1,this.bgScene.add(a);for(const u of this.beams)this.scene.remove(u.mesh);for(const u of this.glows)this.scene.remove(u);if(this.beams=[],this.glows=[],this.balcOcc&&(this.scene.remove(this.balcOcc),this.balcOcc.geometry.dispose(),this.balcOcc=null),t.balcony){const u=t.balcony,h=u.x1-u.x0+3,f=u.y-.6,p=u.top-f,g=new mn(h,p);g.translate(u.x0-1.5+h/2,f+p/2,u.front);const _=new Wt({colorWrite:!1,depthWrite:!0,uniforms:{uY:{value:new Ne(u.y,u.top)}},vertexShader:"varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec2 uY; varying vec3 vW;
          void main() {
            float solid = step(vW.y, uY.x + 0.06) + step(uY.y - 0.08, vW.y) + step(abs(vW.y - (uY.x + uY.y) * 0.5), 0.025);
            float bar = step(fract(vW.x * 8.0), 0.22) + step(fract(vW.x * 0.45), 0.03);
            if (solid + bar < 0.5) discard;
            gl_FragColor = vec4(0.0);
          }`});this.balcOcc=new we(g,_),this.balcOcc.renderOrder=-10,this.balcOcc.frustumCulled=!1,this.scene.add(this.balcOcc)}const o=new an(.02,1,1,28,1,!0);o.translate(0,-.5,0);const l=(t.lights.heads||[]).map(([u,h,f])=>C0(t,u,h,f));if(e==="loft")for(const u of t.lights.spots)l.push(u);if(e==="field"){for(let u=0;u<12;u++)l.push({x:(u-5.5)*2.4,y:9.5,z:1.5});for(const u of[-15.3,12.6])for(let h=0;h<4;h++)l.push({x:u+(h-1.5)*.55,y:9.4,z:-38,tower:!0})}l.forEach((u,h)=>{const f=M=>new Wt({vertexShader:O0,fragmentShader:B0,uniforms:{uCol:{value:new Ae(1,0,0)},uI:{value:0},uTime:{value:0},uCam:{value:new O(0,t.h,0)},uHalo:{value:new Ne(M?0:1,M?.07:.15)}},transparent:!0,blending:dr,depthWrite:!1,side:fn}),p=f(!1),g=f(!0),_=new we(o,p);_.position.set(u.x,u.y,u.z),_.frustumCulled=!1;const m=new we(o,g);m.frustumCulled=!1,m.scale.set(3.2,1,3.2),_.add(m),_.userData.halo=m,this.scene.add(_);const d=new we(new mn(1,1),new Wt({vertexShader:z0,fragmentShader:k0,uniforms:{uCol:{value:new Ae},uI:{value:0}},transparent:!0,blending:dr,depthWrite:!1}));d.position.copy(_.position),d.scale.setScalar(e==="field"?2.2:.9),this.scene.add(d),this.glows.push(d),this.beams.push({mesh:_,mat:p,hmat:g,glow:d,home:u,tower:!!u.tower,sp:null,i:h,dir:new O(0,-1,0),pan:0,tilt:0,len:10,I:0,side:u.x<0?-1:1,small:e==="loft"})}),this.crowd.populate(t,Math.round(t.crowd.max*(t.crowd.max>100&&this.crowdScale||1)),e.length*101,this.instantCrowd??t.crowd.start),this.present=t.crowd.start;const c=this.crowd.uniforms;c.uCam.value.set(0,t.h,0),c.uFogNear.value=e==="field"?15:4,c.uFogFar.value=e==="field"?90:t.box?-t.box.z1*1.6:30,this.layout(this.vp||{w:16,h:9})}buildFront(){const e=this.front=new Kt,t=new Bt({color:328966});this.frontTop=new Bt({color:1315862});const n=new we(new mt(6,.04,.16),this.frontTop);n.position.set(0,-.02,-.42),e.add(n),this.frontEdge=new Bt({color:2763310});const s=new we(new mt(6,.006,.006),this.frontEdge);s.position.set(0,.001,-.34),e.add(s);const r=new we(new mt(6,1.2,.04),t);r.position.set(0,-.62,-.5),e.add(r),this.frontLed=new Bt({color:16719888});const a=new we(new mt(6,.012,.012),this.frontLed);a.position.set(0,-.06,-.52),e.add(a);const o=new Bt({color:723725}),l=new Bt({color:1710621});for(const c of[-1,1]){const u=new Kt,h=new we(new mt(.46,.3,.36),l);u.add(h);const f=new we(new mn(.4,.25),o);f.position.z=.182,u.add(f),u.rotation.set(-.5,c*-.4,0),u.position.set(c*1.6,-.1,-.3),e.add(u)}this.scene.add(e)}placeFront(){const e=this.v,t=this.crop;if(!e||!t)return;const n=1.1,s=t.y0+t.ch*(this.key==="field"?.96:.955),r=e.h-(s-e.cy)*n/e.f;this.front.position.set(0,r,-n+.25),this.front.visible=!0}layout(e,t=0){this.vp=e,this.hud=t;const n=this.v;if(!n)return;const s=e.w/e.h;let r=n.H*.985,a=r*s;a>n.W*.985&&(a=n.W*.985,r=a/s),a/=this.zoom,r/=this.zoom;const o=Math.min(.5,t/e.h),l=o+(1-o)*(n.view.hz??.45),c=n.W*n.view.u+this.pan.x*(n.W-a)*.5,u=n.cy-(l-.5)*r+this.pan.y*(n.H-r)*.5;let h=Math.min(Math.max(0,c-a/2),n.W-a),f=Math.min(Math.max(0,u-r/2),n.H-r);this.crop={x0:h,y0:f,cw:a,ch:r},this.bgU&&this.bgU.uCrop.value.set(h,f,a,r);const p=2*Math.max(n.cx,n.W-n.cx),g=2*Math.max(n.cy,n.H-n.cy),_=this.camera;_.fov=2*Math.atan(g/2/n.f)*180/Math.PI,_.aspect=p/g,_.position.set(0,n.h,0),_.rotation.set(0,0,0),_.setViewOffset(p,g,p/2-n.cx+h,g/2-n.cy+f,a,r),_.updateProjectionMatrix(),this.placeFront()}update(e,t){this.t+=e;const n=this.v;if(!n)return;const s=this.look,r=this.bgU,a=this.crowd.uniforms,o=t.playing?t.energy:0,l=t.beat%1,c=Math.floor(t.beat/4);Math.floor(t.beat),t.playing&&c!==s.lastBar&&(s.lastBar=c,(c%8===0||t.dropHit)&&(s.pal=(s.pal+1+c*7%3)%$l.length,this.key==="loft"&&s.pal===5&&(s.pal=0),s.mode=(s.mode+1)%5));const u=$l[t.breakdown?1:s.pal],h=new Ae(...u[0]),f=new Ae(...u[1]);let p=0;const g=(M,E)=>this.t*M%1<E?1:0;t.build>.5&&t.playing&&(p=(l<.05?1:0)*(t.build-.5)*2*(this.key==="loft"?.3:.6)),t.dropHit>0&&(p=Math.max(p,(this.fullFlash?g(9,.18):l<.06?1:0)*t.dropHit*(this.fullFlash?.8:.5))),s.flash=Math.max(s.flash-e*6,0),r.uStrobe.value=p*.9,a.uStrobe.value=p*.7;const _=new Ae().copy(h).lerp(f,.3+.3*Math.sin(this.t*.2));r.uWash.value.lerp(_,Math.min(1,e*1.5)),r.uWashMix.value=this.key==="field"?0:1,r.uLed.value.lerp(h,Math.min(1,e*3)),this.frontLed&&(this.frontLed.color.copy(r.uLed.value).multiplyScalar(.5+.5*r.uLedGain.value),this.frontTop.color.setRGB(.008,.008,.009).lerp(r.uLed.value,.008),this.frontEdge.color.setRGB(.03,.03,.034).lerp(r.uLed.value,.05)),r.uLedGain.value=.35+.65*(.25+.75*o)*(.55+.45*(t.kick||0)),r.uHaze.value=.015+.05*o,r.uHazeCol.value.copy(h).multiplyScalar(.35),r.uTime.value=this.t;const m=this.beams.length;let d=0;for(const M of r.uSpot.value)M.w=0;this.beams.forEach((M,E)=>{const w=E/Math.max(1,m-1)-.5,C=t.beat*Math.PI/2;let b=0,A=.35,I=0;const v=t.breakdown?4:s.mode;if(M.tower){const V=M.home.x<0?-1:1,K=E%4-1.5;A=Math.PI-(.75+.2*Math.abs(K)+.2*Math.sin(C*.25+K)),b=V*(.5+K*.28)+.35*Math.sin(C*.125)*V,I=(.2+.8*o)*(.08+.92*(this.look.night||0))*(t.dropHit?1.4:1)}else if(this.key==="field")A=1.15+.25*Math.sin(C*.5+E),b=w*1.3+.35*Math.sin(C*.25+(E%2?0:Math.PI)),I=(.25+.75*o)*(t.dropHit?1.4:1);else if(M.small)b=Math.sin(this.t*.4+E*1.7)*.6,A=.25+.2*Math.sin(this.t*.31+E),I=.15+.4*o;else{switch(v){case 0:b=w*1.6*Math.sin(C*.25),A=.45+.25*Math.sin(C*.5+E);break;case 1:b=.8*Math.sin(C*.5),A=.4+.3*Math.cos(C*.5);break;case 2:b=w*2,A=.2+.5*(.5+.5*Math.sin(C+E*.8));break;case 3:b=Math.sin(this.t*1.3+E*2.1)*.9,A=.3+.35*Math.sin(this.t*1.7+E);break;case 4:b=w*.9,A=1+.15*Math.sin(this.t*.4+E);break}I=t.breakdown?.35:(.15+.85*o)*(t.build>.6?.6:1),t.dropHit>0&&(I*=1.5)}t.playing||(I*=.2),M.I+=(I-M.I)*Math.min(1,e*5),M.sp||(M.sp={pan:b,tilt:A});const S=e*3.2;M.sp.pan+=Math.max(-S,Math.min(S,b-M.sp.pan)),M.sp.tilt+=Math.max(-S,Math.min(S,A-M.sp.tilt)),b=M.sp.pan,A=M.sp.tilt;const R=new O(Math.sin(b)*Math.sin(A),-Math.cos(A),-Math.cos(b)*Math.sin(A));this.key==="field"&&R.set(Math.sin(b)*Math.sin(A),-Math.cos(A),-Math.cos(b)*Math.sin(A)),R.normalize();let U=40;const N=M.home;R.y<0&&(U=Math.min(U,N.y/-R.y)),n.box&&(R.z<0&&(U=Math.min(U,(n.box.z1-N.z)/R.z)),R.x<0&&(U=Math.min(U,(n.box.x0-N.x)/R.x)),R.x>0&&(U=Math.min(U,(n.box.x1-N.x)/R.x)));const z=M.small?.07:M.tower?.022:this.key==="field"?.03:.032;M.mesh.quaternion.setFromUnitVectors(new O(0,-1,0),R),M.mesh.scale.set(U*Math.tan(z),U,U*Math.tan(z)),M.col||(M.col=new Ae().copy(E%2?f:h)),M.col.lerp(E%2?f:h,Math.min(1,e*7));const X=M.col;M.mat.uniforms.uCol.value.copy(X),M.mat.uniforms.uI.value=M.hmat.uniforms.uI.value=M.I*(M.small?.35:M.tower?1.3:this.key==="field"?.9:1.15),M.hmat.uniforms.uCol.value.copy(X),M.hmat.uniforms.uTime.value=this.t,M.mat.uniforms.uTime.value=this.t;const W=new O(0,n.h,0).sub(N).normalize();if(M.glow.material.uniforms.uCol.value.copy(X),M.glow.material.uniforms.uI.value=M.I*(.25+1.8*Math.pow(Math.max(0,R.dot(W)),6)),d<10&&U<39){N.clone?N.clone():new O(N.x,N.y,N.z);const V=new O(N.x,N.y,N.z).addScaledVector(R,U);r.uSpot.value[d].set(V.x,V.y,V.z,M.I*(M.small?.6:.9)),r.uSpotCol.value[d].copy(X),d<8&&(a.uSpots.value[d].set(V.x,V.z,.6+U*.05,V.y<.3?M.I*.5:0),a.uSpotCol.value[d].copy(X)),d++}});for(let M=d;M<8;M++)a.uSpots.value[M].w=0;if(this.key==="loft"){const M=n.lights.ball;r.uBall.value.set(M.x,M.y,M.z,t.playing?.25+.5*o:.05),r.uBallRot.value=this.t*.25,a.uBall.value.copy(r.uBall.value),a.uBallRot.value=r.uBallRot.value}else r.uBall.value.w=0,a.uBall.value.w=0;if(a.uWash.value.copy(r.uWash.value).multiplyScalar(this.key==="field"?0:.09+.06*o),a.uRim.value.copy(h).lerp(f,.5).multiplyScalar(.35+1.1*o),a.uKey.value.setRGB(.035,.03,.028).multiplyScalar(this.key==="loft"?1.3:1),a.uFog.value.copy(r.uHazeCol.value).multiplyScalar(.25),this.key==="field"){const M=this.look.night;r.uNightMix.value=M,a.uWash.value.setRGB(.5,.4,.38).multiplyScalar(.22*(1-M)).add(new Ae(.05,.06,.12).multiplyScalar(M)),a.uKey.value.setRGB(.08,.065,.06).multiplyScalar(1-M*.7),a.uRimDir.value.set(0,.25,-1),a.uRim.value.copy(h).lerp(f,.5).multiplyScalar((.15+.7*o)*(.3+.7*M)).add(new Ae(1,.55,.3).multiplyScalar(1.5*(1-M))),a.uFog.value.setRGB(.16,.1,.07).multiplyScalar(1-M).add(new Ae(.015,.02,.04).multiplyScalar(M)),r.uHazeCol.value.copy(h).multiplyScalar(.2*M)}this.crowd.sunShadow=this.key==="field"?Math.max(0,1-1.6*(this.look.night||0))*.8:0,this.crowd.update(e,t.beat,o,this.present,t.dropHit)}render(e,t,n,s,r){e.setViewport(t,n,s,r),e.setScissor(t,n,s,r),e.setScissorTest(!0),e.autoClear=!1,e.clear(),e.render(this.bgScene,this.bgCam),e.render(this.scene,this.camera)}}const ps=new O;function un(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ps.copy(e),ps[n]=0,ps.normalize();const c=.5*a/(a+o),u=1-ps.angleTo(i)/l;return Math.sign(ps[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Hi extends mt{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new O,c=new O,u=new O(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,_=new O,m=.5/a;for(let d=0,M=0;d<h.length;d+=3,M+=2)switch(l.fromArray(h,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[d+0]=u.x*Math.sign(l.x)+c.x*r,h[d+1]=u.y*Math.sign(l.y)+c.y*r,h[d+2]=u.z*Math.sign(l.z)+c.z*r,f[d+0]=c.x,f[d+1]=c.y,f[d+2]=c.z,Math.floor(d/g)){case 0:_.set(1,0,0),p[M+0]=un(_,c,"z","y",r,n),p[M+1]=1-un(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[M+0]=1-un(_,c,"z","y",r,n),p[M+1]=1-un(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[M+0]=1-un(_,c,"x","z",r,e),p[M+1]=un(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[M+0]=1-un(_,c,"x","z",r,e),p[M+1]=1-un(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[M+0]=1-un(_,c,"x","y",r,e),p[M+1]=1-un(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[M+0]=un(_,c,"x","y",r,e),p[M+1]=1-un(_,c,"y","x",r,t);break}}static fromJSON(e){return new Hi(e.width,e.height,e.depth,e.segments,e.radius)}}class H0 extends xr{constructor(){super(),this.name="RoomEnvironment";const e=new mt;e.deleteAttribute("uv");const t=new Ot({side:jt}),n=new Ot,s=new Ec(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new we(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Co(e,n,6),o=new Tt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new we(e,zi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new we(e,zi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new we(e,zi(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const h=new we(e,zi(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const f=new we(e,zi(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const p=new we(e,zi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function zi(i){return new cu({color:0,emissive:16777215,emissiveIntensity:i})}const j=.001,Mn=.98,ms={W:320,D:420,H:92},gs={W:300,D:420,H:88},ir=18,An='"Barlow Condensed", "Arial Narrow", sans-serif';function V0(i,e,t){const n=document.createElement("canvas");return n.width=Math.round(i*t),n.height=Math.round(e*t),n}const W0={screen:{x:38,z:18,w:244,h:132},pads:[0,1,2,3,4,5,6,7].map(i=>({id:"hot"+i,x:41+i*28.6,z:170,w:24,h:20})),loops:[["loop4","LOOP 4"],["loophalf","1/2X"],["loopdbl","2X"],["loopexit","EXIT"]].map(([i,e],t)=>({id:i,lab:e,x:62+t*54,z:200,w:44,h:14})),jog:{x:160,z:312,r:86},cue:{x:34,z:338,r:19},play:{x:34,z:392,r:19},sync:{x:286,z:172,w:40,h:16},range:{x:286,z:198,w:40,h:12},tempo:{x:290,z0:228,z1:402}},X0={ch:[92,208],trim:40,hi:92,mid:140,low:188,filter:244,cue:292,fader:[312,392],meters:{x:[140,160],z0:56,z1:280},xf:{z:408,x0:98,x1:202},left:{x:30,phmix:60,phlvl:110,split:160,horn:214,rewind:250},right:{x:270,types:[44,70,96],beats:[128,150,172,194],target:[222,244,266],depth:300,on:344}};class Y0{constructor(e){this.r=e,this.scene=new xr,this.camera=new Zt(40,3,.05,20),this.controls=[],this.byId={},this.hover=null,this.focus=null,this.t=0,this.onAction=()=>{};const t=new ro(e);this.scene.environment=t.fromScene(new H0,.04).texture,this.scene.environmentIntensity=.35,this.ray=new Eu,this.build()}mats(){const e={};return e.body=new Ot({color:1776671,roughness:.42,metalness:.55}),e.side=new Ot({color:921361,roughness:.6,metalness:.4}),e.knob=new Ot({color:1381914,roughness:.55,metalness:.2}),e.knobCap=new Ot({color:2763825,roughness:.35,metalness:.7}),e.white=new Bt({color:15921906}),e.rubber=new Ot({color:2303016,roughness:.85,metalness:0}),e.chrome=new Ot({color:13620184,roughness:.22,metalness:1}),e.platter=new Ot({color:1052947,roughness:.28,metalness:.6}),e.desk=new Ot({color:723724,roughness:.75,metalness:.1}),e.glass=new Ot({color:0,roughness:.05,metalness:0}),e}build(){const e=this.M=this.mats(),t=this.scene,n=new we(new mt(2.4,.06,.9),e.desk);n.position.set(0,Mn-.03,-.55),t.add(n);const s=new we(new mt(2.4,.12,.05),e.desk);s.position.set(0,Mn+.03,-1.02),t.add(s),this.strip=new we(new mt(2.4,.008,.008),new Bt({color:16719888})),this.strip.position.set(0,Mn+.088,-1),t.add(this.strip);const r=new we(new mt(1.34,.004,.56),e.rubber);r.position.set(0,Mn+.002,-.53),t.add(r);const a=new Kt,o=new we(new _r(.085,.009,8,32,Math.PI),new Ot({color:1118483,roughness:.5}));o.rotation.x=-Math.PI/2,a.add(o);for(const f of[-1,1]){const p=new we(new an(.045,.045,.035,24),new Ot({color:1579035,roughness:.45,metalness:.3}));p.position.set(f*.085,0,0),a.add(p)}a.position.set(-.68,Mn+.02,-.78),a.rotation.y=.3,t.add(a);const l=new we(new an(.036,.028,.11,24,1,!0),new Ot({color:10133672,roughness:.25,transparent:!0,opacity:.35,side:fn}));l.scale.setScalar(.62),l.position.set(.74,Mn+.035,-.66),t.add(l);const c=new we(new mt(.018,.008,.05),new Ot({color:12591152,roughness:.4}));c.position.set(.66,Mn+.004,-.62),c.rotation.y=.7,t.add(c);const u=new _u(16769728,3.2,3,.9,.7,1.2);u.position.set(0,Mn+.55,-.98),u.target.position.set(0,Mn,-.45),t.add(u,u.target),this.spill=new yu(16719888,.8),this.spill.position.set(.3,2.5,-3),t.add(this.spill),this.fill=new gu(3156016,328965,.6),t.add(this.fill),this.flash=new Ec(16777215,0,6,1.5),this.flash.position.set(0,2.6,-2.5),t.add(this.flash);const h=(gs.W/2+ir+ms.W/2)*j;this.players=[this.buildPlayer(0,-h),this.buildPlayer(1,h)],this.mixer=this.buildMixer(0)}printPanel(e,t,n){const r=V0(e,t,4),a=r.getContext("2d");a.scale(4,4),a.fillStyle="#1a1b1e",a.fillRect(0,0,e,t);for(let l=0;l<900;l++)a.fillStyle=`rgba(255,255,255,${Math.random()*.025})`,a.fillRect(0,Math.random()*t,e,.3);a.strokeStyle="rgba(255,255,255,0.08)",a.lineWidth=.6,a.strokeRect(3,3,e-6,t-6),a.textAlign="center",a.textBaseline="middle",a.fillStyle="#c9ccd2",n(a);const o=new Qs(r);return o.colorSpace=Lt,o.anisotropy=8,o}unit(e,t,n,s,r){const a=new Kt;a.position.set(s,Mn,-.3-t*j/2-.02);const o=new we(new Hi(e*j,n*j,t*j,3,.006),this.M.side);o.position.y=n*j/2,a.add(o);const l=new we(new mn(e*j-.004,t*j-.004),new Ot({map:r,roughness:.45,metalness:.5}));return l.rotation.x=-Math.PI/2,l.position.y=n*j+5e-4,a.add(l),a.userData={W:e,D:t,H:n,top:n*j+.001},this.scene.add(a),a}at(e,t,n,s=0){const{W:r,D:a,top:o}=e.userData;return new O((t-r/2)*j,o+s,(n-a/2)*j)}reg(e){return this.controls.push(e),this.byId[e.id]=e,e.mesh.traverse(t=>{t.userData.ctl=e}),e}knob(e,t,n,s,r=10.5,a={}){const o=new Kt,l=new we(new an(r*j*1.06,r*j*1.12,4*j,28),this.M.knob);l.position.y=2*j,o.add(l);const c=new we(new an(r*j*.82,r*j*.95,13*j,28),this.M.knob);c.position.y=9*j,o.add(c);const u=new we(new an(r*j*.78,r*j*.8,1*j,28),this.M.knobCap);u.position.y=16*j,o.add(u);const h=new we(new mt(1.4*j,1.2*j,r*j*.75),this.M.white);return h.position.set(0,16.3*j,-r*j*.42),o.add(h),o.position.copy(this.at(e,n,s)),e.add(o),this.reg({id:t,type:"knob",mesh:o,unit:e,value:a.value??.5,center:a.center??!0,r,x:n,z:s})}button(e,t,n,s,r,a,o,l={}){const c=new Kt,u=l.round?new an(r*j,r*j,6*j,32):new Hi(r*j,6*j,a*j,2,1.5*j),h=new Ot({color:l.body??1974051,roughness:.5,metalness:.2,emissive:new Ae(o),emissiveIntensity:.05}),f=new we(u,h);if(f.position.y=3*j,c.add(f),l.round){const p=new we(new _r(r*j*.92,1.4*j,8,40),new Bt({color:o}));p.rotation.x=Math.PI/2,p.position.y=6.2*j,c.add(p),l.ring=p}if(l.label){const p=document.createElement("canvas");p.width=256,p.height=Math.round(256*(l.round?1:a/r));const g=p.getContext("2d");g.fillStyle=l.labelCol||"#e8e8e8",g.font=`700 ${l.round?70:Math.round(p.height*.62)}px ${An}`,g.textAlign="center",g.textBaseline="middle";const _=g.measureText(l.label).width,m=l.round?150:222;_>m&&(g.font=g.font.replace(/\d+px/,E=>Math.floor(parseInt(E)*m/_)+"px")),g.fillText(l.label,128,p.height/2+4);const d=new Qs(p);d.colorSpace=Lt;const M=new we(new mn((l.round?r*1.4:r)*j,(l.round?r*1.4:a)*j),new Bt({map:d,transparent:!0,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.position.y=6.3*j,c.add(M)}return c.position.copy(this.at(e,n,s)),e.add(c),this.reg({id:t,type:"button",mesh:c,unit:e,mat:h,color:new Ae(o),lit:0,ring:l.ring,hold:!!l.hold,x:n,z:s})}fader(e,t,n,s,r,a=!1,o=0){const l=new Kt,c=(r-s)*j,u=new we(new mt(a?c:2.2*j,.6*j,a?2.2*j:c),new Bt({color:197379}));u.position.y=.2*j,l.add(u);const h=new Kt,f=new we(new Hi(a?11*j:19*j,11*j,a?19*j:11*j,2,2*j),this.M.rubber);f.position.y=7*j,h.add(f);const p=new we(new mt(a?1.2*j:17*j,.5*j,a?17*j:1.2*j),this.M.white);p.position.y=12.6*j,h.add(p);const g=new we(new mt(2*j,6*j,2*j),this.M.side);g.position.y=1.5*j,h.add(g),l.add(h);const _=a?this.at(e,(s+r)/2,n):this.at(e,n,(s+r)/2);return l.position.copy(_),e.add(l),this.reg({id:t,type:"fader",mesh:l,cap:h,unit:e,horizontal:a,len:c,value:o,x:n,z0:s,z1:r})}jog(e,t,n,s,r){const a=new Kt,o=new we(new an(r*j+3*j,r*j+4*j,6*j,64),this.M.side);o.position.y=2*j,a.add(o);const l=new we(new an(r*j,r*j,12*j,64,1,!0),this.M.chrome);l.position.y=9*j,a.add(l);const c=new Kt;a.add(c);const u=new we(new an(r*j*.985,r*j*.985,2*j,64),this.M.platter);u.position.y=14.5*j,c.add(u);const h=new we(new an(2*j,2*j,.6*j,10),this.M.knobCap);for(let m=0;m<36;m++){const d=h.clone(),M=m/36*Math.PI*2;d.position.set(Math.cos(M)*r*j*.86,15.6*j,Math.sin(M)*r*j*.86),c.add(d)}const f=document.createElement("canvas");f.width=f.height=256;const p=new Qs(f);p.colorSpace=Lt;const g=new we(new Io(r*j*.42,48),new Bt({map:p}));g.rotation.x=-Math.PI/2,g.position.y=15.7*j,a.add(g);const _=new we(new mt(3*j,.6*j,14*j),new Bt({color:15790320}));return _.position.set(0,15.8*j,-r*j*.68),c.add(_),a.position.copy(this.at(e,n,s)),e.add(a),this.reg({id:t,type:"jog",mesh:a,spin:c,unit:e,r,x:n,z:s,angle:0,canvas:f,tex:p})}screen(e,t,n,s,r){const a=document.createElement("canvas");a.width=960,a.height=Math.round(960*r/s);const o=new Qs(a);o.colorSpace=Lt,o.anisotropy=8;const l=new we(new Hi((s+8)*j,5*j,(r+8)*j,2,1.5*j),this.M.side);l.position.copy(this.at(e,t+s/2,n+r/2,2*j)),e.add(l);const c=new we(new mn(s*j,r*j),new Bt({map:o,toneMapped:!1}));return c.rotation.x=-Math.PI/2,c.position.copy(this.at(e,t+s/2,n+r/2,4.7*j)),e.add(c),{canvas:a,ctx:a.getContext("2d"),tex:o,w:a.width,h:a.height}}buildPlayer(e,t){const n=W0,{W:s,D:r,H:a}=ms,o=this.printPanel(s,r,h=>{h.font=`600 7px ${An}`,h.fillText("CUE",n.cue.x,n.cue.z-25),h.fillText("PLAY/PAUSE",n.play.x,n.play.z-25),h.fillText("TEMPO",n.tempo.x,n.tempo.z0-8),h.font=`600 6px ${An}`;for(let f=0;f<=8;f++){const p=n.tempo.z0+(n.tempo.z1-n.tempo.z0)*f/8;h.fillRect(n.tempo.x-11,p-.25,f===4?7:4,.5)}h.fillText("−",n.tempo.x-16,n.tempo.z0+3),h.fillText("+",n.tempo.x-16,n.tempo.z1-3),h.font=`700 10px ${An}`,h.fillStyle="#8c9098",h.textAlign="left",h.textAlign="left",h.fillText(e===0?"DECK 1":"DECK 2",62,412),h.textAlign="center",h.textAlign="center",h.fillStyle="#5c6068",h.font=`600 7px ${An}`,h.fillText("FF-3K  MULTI PLAYER",160,412),h.strokeStyle="rgba(255,255,255,0.12)",h.lineWidth=.5,h.beginPath(),h.arc(n.jog.x,n.jog.z,n.jog.r+9,0,Math.PI*2),h.stroke()}),l=this.unit(s,r,a,t,o),c={u:l,d:e};c.scr=this.screen(l,n.screen.x,n.screen.z,n.screen.w,n.screen.h);const u=[16722522,2806271,8257338,16753178,11558143,16736210,2224312,16769082];return n.pads.forEach((h,f)=>this.button(l,`${e}.hot${f}`,h.x+h.w/2,h.z,h.w,h.h,u[f],{label:"ABCDEFGH"[f],body:1316120})),n.loops.forEach(h=>this.button(l,`${e}.${h.id}`,h.x+22,h.z,h.w,h.h,16756768,{label:h.lab})),this.button(l,`${e}.cue`,n.cue.x,n.cue.z,n.cue.r,n.cue.r,16751120,{round:!0,label:"CUE",hold:!0}),this.button(l,`${e}.play`,n.play.x,n.play.z,n.play.r,n.play.r,2293589,{round:!0,label:"▶/II"}),this.button(l,`${e}.sync`,n.sync.x,n.sync.z,n.sync.w,n.sync.h,3844351,{label:"SYNC"}),this.button(l,`${e}.range`,n.range.x,n.range.z,n.range.w,n.range.h,16726586,{label:"±8%"}),c.tempo=this.fader(l,`${e}.tempo`,n.tempo.x,n.tempo.z0+6,n.tempo.z1-6,!1,.5),c.jog=this.jog(l,`${e}.jog`,n.jog.x,n.jog.z,n.jog.r),c}buildMixer(){const e=X0,{W:t,D:n,H:s}=gs,r=this.printPanel(t,n,l=>{l.font=`600 6.5px ${An}`,e.ch.forEach((c,u)=>{for(const[h,f]of[["TRIM",e.trim],["HI",e.hi],["MID",e.mid],["LOW",e.low],["FILTER",e.filter]]){l.fillText(h,c,f+21);for(let p=0;p<=10;p++){const g=(-135+27*p)*Math.PI/180-Math.PI/2;l.fillRect(c+Math.cos(g)*15-.3,f+Math.sin(g)*15-.3,.6,.6)}}l.font=`700 11px ${An}`,l.fillText(String(u+1),c,e.fader[1]+9),l.font=`600 6.5px ${An}`,l.fillText("CUE",c,e.cue-12);for(let h=0;h<=10;h++){const f=e.fader[0]+(e.fader[1]-e.fader[0])*h/10;l.fillRect(c-14,f-.2,h%5?3:5,.4)}l.fillText("LP",c-16,e.filter+12),l.fillText("HP",c+16,e.filter+12)}),l.fillText("PHONES MIX",e.left.x,e.left.phmix+16),l.fillText("CUE ⟷ MST",e.left.x,e.left.phmix+23),l.fillText("PHONES LVL",e.left.x,e.left.phlvl+17),l.fillText("SAMPLER",e.left.x,e.left.rewind+17),l.fillText("BEAT FX",e.right.x,e.right.types[0]-19),l.fillText("BEATS",e.right.x,e.right.beats[0]-15),l.fillText("CH",e.right.x,e.right.target[0]-14),l.fillText("DEPTH",e.right.x,e.right.depth+17),l.fillText("CROSSFADER",(e.xf.x0+e.xf.x1)/2,e.xf.z+10),l.fillStyle="#5c6068",l.font=`700 8px ${An}`,l.fillText("FF-M2  CLUB MIXER",t/2,14),l.fillStyle="#050505";for(const c of e.meters.x)l.fillRect(c-4,e.meters.z0-2,8,e.meters.z1-e.meters.z0+4);l.fillStyle="#c9ccd2",l.font=`600 6px ${An}`,l.fillText("1",e.meters.x[0],e.meters.z1+8),l.fillText("2",e.meters.x[1],e.meters.z1+8)}),a=this.unit(t,n,s,0,r),o={u:a};return e.ch.forEach((l,c)=>{this.knob(a,`${c}.trim`,l,e.trim,9.5,{value:.5}),this.knob(a,`${c}.hi`,l,e.hi),this.knob(a,`${c}.mid`,l,e.mid),this.knob(a,`${c}.low`,l,e.low),this.knob(a,`${c}.filter`,l,e.filter,11.5),this.button(a,`${c}.chcue`,l,e.cue,22,11,16752672,{label:"CUE"}),this.fader(a,`${c}.fader`,l,e.fader[0],e.fader[1],!1,c===0?.8:0)}),this.fader(a,"xf",e.xf.z,e.xf.x0,e.xf.x1,!0,.5),this.knob(a,"phmix",e.left.x,e.left.phmix,9,{value:.3}),this.knob(a,"phlvl",e.left.x,e.left.phlvl,9,{value:.7}),this.button(a,"split",e.left.x,e.left.split,24,10,4243711,{label:"SPLIT"}),this.button(a,"horn",e.left.x,e.left.horn,26,18,16724064,{label:"HORN",body:1316120}),this.button(a,"rewind",e.left.x,e.left.rewind,26,18,16764992,{label:"REWIND",body:1316120}),["ECHO","REVERB","FLANGER"].forEach((l,c)=>this.button(a,"fx."+l.toLowerCase(),e.right.x,e.right.types[c],34,12,4259792,{label:l})),["1/2","3/4","1","2"].forEach((l,c)=>this.button(a,"fxb."+c,e.right.x,e.right.beats[c],26,11,4259792,{label:l})),["1","M","2"].forEach((l,c)=>this.button(a,"fxt."+c,e.right.x,e.right.target[c],26,11,4259792,{label:l})),this.knob(a,"fxdepth",e.right.x,e.right.depth,10,{value:.5,center:!1}),this.button(a,"fxon",e.right.x,e.right.on,30,20,16724016,{label:"ON"}),o.meters=e.meters.x.map(l=>{const u=new Co(new mt(5*j,.8*j,11*j),new Bt({color:16777215}),15);for(let h=0;h<15;h++){const f=e.meters.z1-(h+.5)*(e.meters.z1-e.meters.z0)/15;u.setMatrixAt(h,new rt().makeTranslation(...this.at(a,l,f,.3*j).toArray())),u.setColorAt(h,new Ae(1052688))}return a.add(u),{seg:u,n:15}}),o.fxScr=null,o}setZoom(e){this.zoom=e}tickZoom(e){const t=this.zoom||0,n=this.zv||0;if(Math.abs(t-n)<.001){n!==t&&(this.zv=t,this.layout(this.lw,this.lh));return}this.zv=n+(t-n)*Math.min(1,e*8),this.layout(this.lw,this.lh)}layout(e,t){this.lw=e,this.lh=t;const n=e/t;this.aspect=n;const s=this.camera,r=this.zv||0,a=Math.abs(r),o=r*(gs.W/2+ir+ms.W/2)/2*j;s.position.set(o,1.72,.02);const l=new O(o,Mn+.08,-.53+.035*a),c=(ms.W*2+gs.W+ir*2+50)*j,u=(ms.W+gs.W+ir+30)*j,h=(c+(u-c)*a)/(n>2.2?.84:.96),f=s.position.distanceTo(l);let p=2*Math.atan(h/2/f),g=2*Math.atan(Math.tan(p/2)/n);const _=2*Math.atan((.19-.02*a)/f);g<_&&(g=_),s.fov=g*180/Math.PI,s.aspect=n,s.lookAt(l),s.updateProjectionMatrix()}pick(e,t,n,s){this.ray.setFromCamera(e,this.camera);const r=this.ray.intersectObjects(this.controls.map(c=>c.mesh),!0);if(r.length)return{c:r[0].object.userData.ctl,p:r[0].point};let a=null,o=t;const l=new O;for(const c of this.controls){c.mesh.getWorldPosition(l),l.project(this.camera);const u=(l.x-e.x)*n/2,h=(l.y-e.y)*s/2,f=c.type==="jog"?c.r*.9:0,p=Math.hypot(u,h)-f;p<o&&(o=p,a=c)}return a?{c:a,p:null}:null}planePoint(e,t){this.ray.setFromCamera(e,this.camera);const n=new O(0,1,0),s=t.position.y+t.userData.top,r=new Jn(n,-s),a=new O;return this.ray.ray.intersectPlane(r,a)?t.worldToLocal(a):null}sync(e,t){this.t+=t;for(const n of this.controls){const s=e.values[n.id];if(n.type==="knob"&&s!==void 0)n.value=s,n.mesh.rotation.y=-(-135+270*s)*Math.PI/180;else if(n.type==="fader"&&s!==void 0){n.value=s;const a=(s-.5)*n.len;n.horizontal?n.cap.position.x=a:n.cap.position.z=n.id.endsWith("tempo")?a:-a}else if(n.type==="button"){const a=e.lit[n.id]||0,o=Math.min(1,(n.pressed?.6:0)+a);n.mat.emissiveIntensity=n.ring?.02+.1*o:.03+.9*o,n.mat.color.setHex(n.ring?1184532:1974051).lerp(n.color,(n.ring?.04:.25)*o),n.ring&&n.ring.material.color.copy(n.color).multiplyScalar(.15+.85*a),n.mesh.children[0].position.y=(n.pressed?1.5:3)*j}else if(n.type==="jog"){const a=e.jog[n.id]||0;n.spin.rotation.y=-a}this.focus===n?n.mesh.scale.setScalar(1+.06*(.5+.5*Math.sin(this.t*8))):n.mesh.scale.x!==1&&n.mesh.scale.setScalar(1)}e.meters.forEach((n,s)=>{const r=this.mixer.meters[s],a=Math.round(n*r.n);for(let o=0;o<r.n;o++){const l=o<a?o>=r.n-2?16719904:o>=r.n-5?16756768:3211104:789516;r.seg.setColorAt(o,new Ae(l))}r.seg.instanceColor.needsUpdate=!0}),this.spill.color.copy(e.spill),this.spill.intensity=.4+1.6*e.spillI,this.strip.material.color.copy(e.spill).multiplyScalar(.6+.8*e.spillI),this.flash.intensity=e.strobe*5}render(e,t,n,s,r){e.setViewport(t,n,s,r),e.setScissor(t,n,s,r),e.setScissorTest(!0),e.autoClear=!1,e.clearDepth(),e.render(this.scene,this.camera)}}const Rn='"Barlow Condensed", "Arial Narrow", sans-serif',xi='"IBM Plex Mono", ui-monospace, monospace',Kl=["#3fb6ff","#ff4f6d"];function Ic(i){i=Math.max(0,i);const e=Math.floor(i/60),t=Math.floor(i%60);return`${e}:${String(t).padStart(2,"0")}`}function Zl(i,e){return(i%e+e)%e}const ua=new Map;function q0(i,e,t){const n=i.id+":"+e+"x"+t;if(ua.has(n))return ua.get(n);const s=document.createElement("canvas");s.width=e,s.height=t;const r=s.getContext("2d"),{low:a,mid:o,high:l}=i.wave,c=a.length;for(let u=0;u<e;u++){const h=Math.floor(u/e*c),f=Math.max(h+1,Math.floor((u+1)/e*c));let p=0,g=0,_=0;for(let w=h;w<f;w++)p=Math.max(p,a[w]),g=Math.max(g,o[w]),_=Math.max(_,l[w]);const m=t/2;r.fillStyle="#1d4f9a";const d=p/255*t*.5;r.fillRect(u,m-d,1,d*2),r.fillStyle="#e0a03a";const M=g/255*t*.42;r.fillRect(u,m-M,1,M*2),r.fillStyle="#f4efe6";const E=_/255*t*.3;r.fillRect(u,m-E,1,E*2)}return ua.set(n,s),s}function Pc(i,e,t,n,s,r,a=6,o={}){i.save(),i.beginPath(),i.rect(t,n,s,r),i.clip(),i.fillStyle="#060607",i.fillRect(t,n,s,r);const l=e.data;if(!l){i.fillStyle="#3a3c42",i.font=`600 ${Math.round(r*.32)}px ${Rn}`,i.textAlign="center",i.textBaseline="middle",i.fillText(o.empty||"NO TRACK LOADED",t+s/2,n+r/2),i.restore();return}const c=1+e.pitch,u=l.sr,h=e.heardPos(),f=l.wave.hop,p=l.wave.low.length,g=a*u*c/s,_=t+s*.5,m=n+r/2;if(e.loop.on){const b=_+(e.loop.a-h)/g,A=_+(e.loop.b-h)/g;i.fillStyle="rgba(255,176,32,0.16)",i.fillRect(b,n,A-b,r)}const d=o.step||1;for(let b=0;b<s;b+=d){const A=h+(b-s*.5)*g,I=A+g*d;if(I<0||A>l.length)continue;const v=Math.max(0,Math.floor(A/f)),S=Math.min(p,Math.max(v+1,Math.ceil(I/f)));let R=0,U=0,N=0;for(let K=v;K<S;K++){const fe=l.wave.low[K],re=l.wave.mid[K],me=l.wave.high[K];fe>R&&(R=fe),re>U&&(U=re),me>N&&(N=me)}const z=b<s*.5,X=Math.pow(R/255,1.4)*r*.42,W=Math.pow(U/255,1.1)*r*.34,V=N/255*r*.25;i.fillStyle=z?"#12284c":"#1f55b0",i.fillRect(t+b,m-X,d,X*2),i.fillStyle=z?"#7a5620":"#f0a93a",i.fillRect(t+b,m-W,d,W*2),i.fillStyle=z?"#8a8780":"#fbf6ec",i.fillRect(t+b,m-V,d,V*2)}const M=l.spb,E=Math.floor((h-s*.5*g)/M),w=Math.ceil((h+s*.5*g)/M);for(let b=E;b<=w;b++){if(b<0)continue;const A=_+(b*M-h)/g,I=b%4===0,v=b%64===0;i.fillStyle=v?"rgba(255,60,60,0.95)":I?"rgba(255,255,255,0.55)":"rgba(255,255,255,0.18)",i.fillRect(A-(v?1:.5),n,v?2:1,I?r:r*.18),I&&!v&&i.fillRect(A-.5,n+r*.82,1,r*.18)}e.hot.forEach((b,A)=>{if(b==null)return;const I=_+(b-h)/g;i.fillStyle=["#ff2a5a","#2ad1ff","#7dff3a","#ffa21a","#b05cff","#ff5fd2","#21f0b8","#ffe03a"],i.fillRect(I-1,n,2,r),i.font=`700 ${Math.round(r*.22)}px ${Rn}`,i.textAlign="left",i.textBaseline="top",i.fillText("ABCDEFGH"[A],I+3,n+2)});const C=_+(e.cue-h)/g;i.fillStyle="#ff8a00",i.beginPath(),i.moveTo(C-5,n),i.lineTo(C+5,n),i.lineTo(C,n+7),i.fill(),i.fillStyle="#ffffff",i.fillRect(_-1,n,2,r),i.restore()}function Lc(i,e,t,n,s,r){const a=e.data;if(i.fillStyle="#060607",i.fillRect(t,n,s,r),!a)return;const o={Intro:"#203040",Groove:"#253a28",Build:"#4a3a18",Breakdown:"#2a2440",Drop:"#4a1a1e",Outro:"#203040"};for(const c of a.sections)i.fillStyle=o[c.name]||"#222",i.fillRect(t+c.start/a.bars*s,n+r-3,c.bars/a.bars*s,3);i.drawImage(q0(a,Math.max(8,Math.round(s)),Math.max(8,Math.round(r-4))),t,n,s,r-4);const l=e.heardPos()/a.length;i.fillStyle="rgba(0,0,0,0.55)",i.fillRect(t,n,s*l,r-4),i.fillStyle="#fff",i.fillRect(t+s*l-1,n,2,r),e.hot.forEach((c,u)=>{c!=null&&(i.fillStyle=["#ff2a5a","#2ad1ff","#7dff3a","#ffa21a","#b05cff","#ff5fd2","#21f0b8","#ffe03a"],i.fillRect(t+c/a.length*s-1,n,2,r))})}class $0{constructor(e){this.c=e,this.g=e.getContext("2d")}resize(e,t,n){this.c.width=Math.round(e*n),this.c.height=Math.round(t*n),this.c.style.width=e+"px",this.c.style.height=t+"px",this.dpr=n,this.w=e,this.h=t}draw(e){const t=this.g,n=this.dpr,s=this.w,r=this.h;t.setTransform(n,0,0,n,0,0),t.clearRect(0,0,s,r);const{decks:a,session:o,layout:l,geo:c}=e,u=l.waveH,h=c.pad,f=t.createLinearGradient(0,0,0,u+24);f.addColorStop(0,"rgba(0,0,0,0.86)"),f.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=f,t.fillRect(0,0,s,u+24);const p=c.infoW,g=c.wx,_=s-g*2,m=c.rowH;if(a.forEach((d,M)=>{const E=c.top+h+M*(m+h),w=Math.max(6,Math.round(m*.2));Pc(t,d,g,E,_,m-w-1,7,{step:s>1400?1:2,empty:M===0?"DECK 1 — open the crate to load a record":"DECK 2 — open the crate to load a record"}),Lc(t,d,g,E+m-w,_,w),t.strokeStyle=Kl[M],t.globalAlpha=.6,t.lineWidth=1,t.strokeRect(g+.5,E+.5,_-1,m-1),t.globalAlpha=1;const C=M===0?h+c.sf:s-h-p-c.sf;this.deckInfo(t,d,C,E,p,m,M,o)}),o&&o.phaseView!=null){const d=o.phaseView,M=s/2,E=c.top+h+m+h/2,w=9,C=Math.max(10,Math.round(s*.012)),b=Math.max(4,h*.9),A=3,I=Math.max(-4,Math.min(4,Math.round(d/10)));t.fillStyle="rgba(0,0,0,0.85)",t.fillRect(M-w*(C+A)/2-4,E-b/2-3,w*(C+A)+8,b+6);for(let v=0;v<w;v++){const S=v-4,R=M-w*(C+A)/2+v*(C+A)+A/2,U=I===0?S===0:I>0?S>0&&S<=I:S<0&&S>=I;t.fillStyle=U?Math.abs(I)<=1?"#40ff80":Math.abs(I)<=3?"#ffb020":"#ff3040":S===0?"#1d3a26":"#222",t.fillRect(R,E-b/2,C,b)}}}deckInfo(e,t,n,s,r,a,o,l){e.fillStyle="rgba(8,8,10,0.75)",e.fillRect(n,s,r,a),e.fillStyle=Kl[o],e.fillRect(o===0?n:n+r-3,s,3,a);const c=o===0?"left":"right",u=o===0?n+10:n+r-10;if(e.textAlign=c,e.textBaseline="top",!t.data){e.fillStyle="#6b6e76",e.font=`600 ${Math.round(a*.22)}px ${Rn}`,e.fillText(`DECK ${o+1}`,u,s+6);return}const h=t.track;e.fillStyle="#f4f4f4",e.font=`700 ${Math.round(a*.3)}px ${Rn}`,e.fillText(jl(e,h.title.toUpperCase(),r-20),u,s+a*.07),e.fillStyle="#8f939c",e.font=`500 ${Math.round(a*.2)}px ${Rn}`,e.fillText(jl(e,h.artist,r-20),u,s+a*.42);const f=(t.pitch>=0?"+":"")+(t.pitch*100).toFixed(1)+"%",p=[[t.bpm().toFixed(1),"#fff"],[h.camelot,"#fff"],[f,Math.abs(t.pitch)<5e-4?"#8f939c":"#ffb020"],["-"+Ic(t.secLeft()),t.secLeft()<30?"#ff4050":"#8f939c"]];e.font=`600 ${Math.round(a*.2)}px ${xi}`;const g=o===0?p:p.slice().reverse();let _=u;const m=Math.round(a*.22);for(const[d,M]of g)e.fillStyle=M,e.fillText(d,_,s+a*.7),_+=(o===0?1:-1)*(e.measureText(d).width+m);t.secLeft()<30&&t.playing&&(e.fillStyle=performance.now()%600<300?"#ff3040":"transparent",e.fillRect(o===0?n+r-8:n+4,s+4,4,a-8))}}function jl(i,e,t){if(i.measureText(e).width<=t)return e;for(;e.length>3&&i.measureText(e+"…").width>t;)e=e.slice(0,-1);return e+"…"}function K0(i,e,t,n){const s=i.ctx,r=i.w,a=i.h;s.fillStyle="#050608",s.fillRect(0,0,r,a);const o=e.data;if(s.textBaseline="top",!o){s.fillStyle="#2b2e34",s.font=`700 64px ${Rn}`,s.textAlign="center",s.fillText("NO TRACK",r/2,a*.36),s.font=`500 32px ${Rn}`,s.fillStyle="#4a4e56",s.fillText("OPEN THE CRATE TO LOAD",r/2,a*.52),i.tex.needsUpdate=!0;return}const l=e.track;s.textAlign="left",s.fillStyle="#fff",s.font=`700 54px ${Rn}`,s.fillText(l.title.toUpperCase().slice(0,28),24,18),s.fillStyle="#9aa0aa",s.font=`500 36px ${Rn}`,s.fillText(l.artist,24,78),s.textAlign="right",s.fillStyle="#fff",s.font=`600 70px ${xi}`,s.fillText(e.bpm().toFixed(1),r-24,14),s.font=`500 30px ${xi}`,s.fillStyle=Math.abs(e.pitch)<5e-4?"#9aa0aa":"#ffb020",s.fillText(`${e.pitch>=0?"+":""}${(e.pitch*100).toFixed(2)}%`,r-24,92),s.textAlign="left",s.fillStyle="#7dff9a",s.font=`600 38px ${xi}`,s.fillText(l.camelot+"  "+l.keyName,24,128),s.fillStyle="#fff",s.textAlign="center",s.font=`600 44px ${xi}`,s.fillText("-"+Ic(e.secLeft()),r*.5,124);const c=e.heardPos()/o.spb,u=Math.floor(c/4),h=Math.floor(Zl(u,16))+1,f=Math.floor(Zl(c,4))+1;s.textAlign="right",s.fillStyle="#ffb020",s.font=`600 38px ${xi}`,s.fillText(`${String(h).padStart(2,"0")}.${f}`,r-24,128),n&&(s.fillStyle="#3aa8ff",s.font=`700 30px ${Rn}`,s.textAlign="left",s.fillText("MASTER",r*.62-120,132)),Pc(s,e,0,184,r,a-184-92,5,{step:3}),Lc(s,e,0,a-86,r,86),e.playing&&e.secLeft()<30&&performance.now()%1e3<500&&(s.strokeStyle="#ff2030",s.lineWidth=10,s.strokeRect(5,5,r-10,a-10)),i.tex.needsUpdate=!0}function Z0(i,e,t,n){const s=i.getContext("2d"),r=i.width;if(s.fillStyle="#05070a",s.beginPath(),s.arc(r/2,r/2,r/2,0,Math.PI*2),s.fill(),t.data){for(let l=0;l<60;l++){const c=l/60*Math.PI*2-Math.PI/2;s.fillStyle="rgba(255,255,255,0.12)",s.fillRect(r/2+Math.cos(c)*r*.42-3,r/2+Math.sin(c)*r*.42-3,6,6)}const a=n-Math.PI/2;s.fillStyle="#ffffff",s.beginPath(),s.arc(r/2+Math.cos(a)*r*.42,r/2+Math.sin(a)*r*.42,9,0,Math.PI*2),s.fill();const o=t.heardPos()/t.data.length;s.strokeStyle=t.playing?"#3aa8ff":"#ff8a00",s.lineWidth=10,s.beginPath(),s.arc(r/2,r/2,r*.34,-Math.PI/2,-Math.PI/2+o*Math.PI*2),s.stroke(),s.fillStyle="#fff",s.font=`600 44px ${xi}`,s.textAlign="center",s.textBaseline="middle",s.fillText(t.bpm().toFixed(1),r/2,r/2)}e.needsUpdate=!0}const fi=(i,e,t)=>i<e?e:i>t?t:i,di=(i,e)=>(i%e+e)%e,Do={loft:{venue:"loft",title:"Warm-up at The Loft",when:"Tuesday night, upstairs at The Depot",brief:"Twelve people and a barman. Warm the room up: mix three records in without a trainwreck and grow the floor past thirty. Keep it deep, nothing above energy 7.",goals:[{id:"mixes",n:3,text:"Mix in 3 records"},{id:"crowd",n:30,text:"Grow the floor to 30 people"},{id:"warm",text:"Keep the energy at 7 or under"}],start:["bermondsey","gaunt"],maxEnergy:7,crowdGrow:!0},box:{venue:"box",title:"Peak time in The Box",when:"Saturday, 1:15am, main room",brief:"The main room is rammed and the last DJ left it hot. Keep it there: four clean mixes, land two drops on the phrase, and keep the crowd above 70% for most of the set.",goals:[{id:"mixes",n:4,text:"Mix in 4 records"},{id:"drops",n:2,text:"Land 2 drops on the phrase"},{id:"hot",p:.7,text:"Crowd above 70% for most of the set"}],start:["congaline","thamestribe"],minEnergy:6},field:{venue:"field",title:"Main stage, sunset to dark",when:"Saturday 8:20pm, Thames Estuary",brief:"Sunset on the main stage, thousands in front of you. Take them from golden hour into the night: four mixes, build it up, and land a perfect drop after dark for the fireworks.",goals:[{id:"mixes",n:4,text:"Mix in 4 records"},{id:"night",text:"Land a drop after dark"},{id:"peak",p:.85,text:"Hit 85% crowd energy"}],start:["rooftop","twostep"],night:!0},free:{venue:"box",title:"Free play",when:"",brief:"No goals. Just play.",goals:[],start:["southwark","sundayroast"],free:!0}};class j0{constructor(e,t,n,s={}){this.e=e,this.store=t,this.L=n,this.opts=s,this.assist=s.assist??"tempo",this.energy=n.venue==="box"?.72:n.venue==="field"?.55:.4,this.score=0,this.mult=1,this.events=[],this.popups=[],this.mixes=0,this.drops=0,this.synced=!1,this.hotTime=0,this.time=0,this.peak=0,this.nightDrop=!1,this.silence=0,this.wreck=0,this.clash=0,this.flam=0,this.lastMaster=null,this.trans=null,this.played=new Set,this.hornT=-99,this.rewound=new Set,this.night=0,this.present=0,this.lastBeat={},this.goalState={},this.kick=0,this.dropHit=0}toast(e,t="info",n=""){this.popups.push({text:e,kind:t,sub:n,t:0})}musicInfo(){const e=this.e.masterDeck();if(!e||!e.data)return{playing:!1,beat:this.lastBeatV||0,energy:0,kick:0,dropHit:this.dropHit,build:0,breakdown:!1,section:""};const t=e.heardPos(),n=t/e.data.spb,s=Math.floor(n/4),r=e.data.sections.find(p=>s>=p.start&&s<p.start+p.bars)||e.data.sections[0],a=e.data.energyN[Math.min(e.data.bars-1,Math.max(0,s))]||0,o=e.track.energy/9,l=Math.min(1,this.e.audible(e.idx)),c=fi(a*(.45+.55*o)*(.4+.6*l),0,1),u=r.name==="Build"?(s-r.start+n%4/4)/r.bars:0,h=di(n,1),f=e.data.kickBars?e.data.kickBars[s]:1;return this.kick=f?Math.exp(-h*7):0,this.lastBeatV=n,{playing:!0,beat:n,bar:s,energy:c,section:r.name,build:u,breakdown:r.name==="Breakdown",kick:this.kick,dropHit:this.dropHit,deck:e.idx}}update(e){const t=this.e,[n,s]=t.decks;this.time+=e,this.dropHit=Math.max(0,this.dropHit-e*.8);const r=[t.audible(0),t.audible(1)],a=r[0]+r[1],o=t.masterDeck(),l=this.musicInfo();let c=l.playing?.15+l.energy*.95:0,u=1;if(n.playing&&s.playing&&n.data&&s.data&&o){const g=o===n?s:n,_=di(o.heardPos()/o.data.spb,1);let d=di(g.heardPos()/g.data.spb,1)-_;d>.5&&(d-=1),d<-.5&&(d+=1),this.phaseView=d*(o.data.spb/(1+o.pitch)/o.data.sr)*1e3,this.driftView=g.bpm()-o.bpm()}else this.phaseView=null;const h=r[0]>.12&&r[1]>.12&&n.playing&&s.playing;if(h){const g=n.data.spb/(1+n.pitch);s.data.spb/(1+s.pitch);const _=Math.abs(n.bpm()-s.bpm())/n.bpm(),m=di(n.heardPos()/n.data.spb,1),d=di(s.heardPos()/s.data.spb,1);let M=m-d;M>.5&&(M-=1),M<-.5&&(M+=1);const E=Math.abs(M)*(g/n.data.sr)*1e3;this.phaseMs=E,this.tempoDiff=_;const w=Math.min(r[0],r[1])/Math.max(r[0],r[1]);E>60||_>.015?(this.wreck+=e*w,u-=.9*w):E>22?(this.flam+=e*w,u-=.35*w*(E-22)/38):(this.wreck=Math.max(0,this.wreck-e*2),this.flam=Math.max(0,this.flam-e));const C=Math.floor(n.heardPos()/n.data.spb/4),b=Math.floor(s.heardPos()/s.data.spb/4),A=(n.data.bassBars?.[C]?1:.2)*t.bassLevel(0),I=(s.data.bassBars?.[b]?1:.2)*t.bassLevel(1);A>.45&&I>.45?(this.clash+=e,u-=.25):this.clash=Math.max(0,this.clash-e);const v=As(n.track,s.track);v>2&&w>.5&&(u-=.12),this.wreck>1.2&&!this.wreckSaid&&(this.wreckSaid=!0,this.toast("TRAINWRECK","bad","the beats are apart — nudge or sync"),t.playCrowd("groan",.9)),this.clash>3&&!this.clashSaid&&(this.clashSaid=!0,this.toast("BASS CLASH","bad","cut the low on one deck")),this.trans||(this.trans={from:o?o.idx:0,start:this.time,wreck:0,clash:0,flam:0,phrase:null,key:v})}else this.phaseMs=null,h||(this.wreckSaid=!1,this.clashSaid=!1);this.trans&&(this.trans.wreck=Math.max(this.trans.wreck,this.wreck),this.trans.clash=Math.max(this.trans.clash,this.clash),this.trans.flam=Math.max(this.trans.flam,this.flam)),a<.04?(this.silence+=e,this.silence>1.2&&(u=0,c=0,!this.silenceSaid&&this.time>3&&this.everPlayed&&(this.silenceSaid=!0,this.toast("DEAD AIR","bad","never let the music stop"),t.playCrowd("groan",1)))):(this.silence=0,this.silenceSaid=!1,this.everPlayed=!0),o&&this.L.maxEnergy&&o.track.energy>this.L.maxEnergy&&r[o.idx]>.3&&(c*=.55,this.tooHard||(this.tooHard=!0,this.toast("TOO HARD, TOO EARLY","bad","it's a warm-up — keep it deep"))),o&&this.L.minEnergy&&o.track.energy<this.L.minEnergy&&r[o.idx]>.3&&(c*=.75,this.tooSoft||(this.tooSoft=!0,this.toast("LOSING THEM","bad","peak time needs bigger records"))),o&&this.lastMaster&&o!==this.lastMaster&&r[o.idx]>.4&&this.handover(this.lastMaster,o),o&&(this.lastMaster=o),o&&!this.played.has(o.track.id)&&r[o.idx]>.3&&this.played.add(o.track.id),o&&l.section==="Drop"&&this.lastSection==="Breakdown"&&o===this.lastSecDeck&&this.drop(o,l),this.lastSection=l.section,this.lastSecDeck=o;const f=fi(c*fi(u,0,1),0,1),p=f<this.energy?.55:.12;this.energy+=(f-this.energy)*Math.min(1,e*p),this.peak=Math.max(this.peak,this.energy),this.energy>.7&&(this.hotTime+=e),this.L.night&&(this.night=fi((this.mixes-1.2)/2.2+this.time/600,0,1)),l.playing&&(this.score+=e*10*this.energy*this.mult*(this.synced?.85:1)),this.L.venue;for(const g of this.popups)g.t+=e;return this.popups=this.popups.filter(g=>g.t<3.2),l}handover(e,t){const n=this.trans||{wreck:0,clash:0,flam:0};if(this.trans=null,!e.data||!t.data)return;const s=Math.floor(e.heardPos()/e.data.spb/4),r=Math.floor(t.heardPos()/t.data.spb/4),a=di(s-r,8)===0||di(s-r,8)===0,o=As(e.track,t.track);let l="A";const c=[];n.wreck>.6?(l="D",c.push("trainwreck")):n.flam>2||n.clash>3?(l="C",c.push(n.clash>3?"bass clash":"flamming beats")):a||(l="B",c.push("off the phrase")),l==="A"&&o<=1&&(l="A+",c.push("in key")),a&&l!=="D"&&c.push("on the phrase");const u={"A+":500,A:380,B:220,C:100,D:0}[l];this.score+=u*this.mult,this.mult=l==="D"?1:Math.min(4,this.mult+(l.startsWith("A")?.5:.25)),this.mixes++,this.toast(l==="D"?"MESSY MIX":l.startsWith("A")?"CLEAN MIX":"MIX",l==="D"?"bad":"good",`${l} · ${c.join(" · ")}`),l.startsWith("A")&&this.e.playCrowd("cheerS",.6),this.energy=fi(this.energy+(l.startsWith("A")?.06:l==="D"?-.15:0),0,1)}drop(e,t){const n=this.energy>.35;this.dropHit=1,n&&(this.drops++,this.score+=300*this.mult,this.e.playCrowd(this.L.venue==="loft"?"cheerS":"cheerL",this.L.venue==="loft"?.5:1),this.energy=fi(this.energy+.12,0,1),this.toast("DROP","good",e.track.title),this.L.night&&this.night>.75&&(this.nightDrop=!0,this.fireworks=1))}horn(){this.time-this.hornT<6?(this.energy-=.03,this.toast("EASY ON THE HORN","bad")):this.lastSection==="Drop"&&(this.energy=fi(this.energy+.03,0,1),this.score+=40),this.hornT=this.time,this.e.playCrowd("horn",.8)}goals(){const e=[];for(const t of this.L.goals){let n=!1,s="";if(t.id==="mixes"&&(n=this.mixes>=t.n,s=`${Math.min(this.mixes,t.n)}/${t.n}`),t.id==="crowd"&&(n=this.present>=t.n,s=`${Math.round(this.present)}/${t.n}`),t.id==="warm"&&(n=!this.tooHard,s=this.tooHard?"missed":"ok"),t.id==="drops"&&(n=this.drops>=t.n,s=`${Math.min(this.drops,t.n)}/${t.n}`),t.id==="hot"){const r=this.time>0?this.hotTime/this.time:0;n=r>=.6&&this.time>120,s=`${Math.round(r*100)}%`}t.id==="night"&&(n=this.nightDrop,s=n?"yes":"—"),t.id==="peak"&&(n=this.peak>=t.p,s=`${Math.round(this.peak*100)}%`),e.push({...t,done:n,prog:s})}return e}}const te=i=>document.getElementById(i),Uo="./",Mr=/\bXbox\b/i.test(navigator.userAgent),Vi=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&/Macintosh|iPad/.test(navigator.userAgent),Dc=["phil526.github.io","trocaderoarcade.com","www.trocaderoarcade.com"].includes(location.hostname)||/[?&]arcade\b/.test(location.search),No=new URLSearchParams(location.search),Dt=(i,e,t)=>i<e?e:i>t?t:i,Uc="floorfiller.v1";window.addEventListener("error",i=>{const e=te("err");e&&(e.textContent+=(i.message||i)+`
`)});window.addEventListener("unhandledrejection",i=>{const e=te("err");e&&(e.textContent+="Promise: "+(i.reason?.message||i.reason)+`
`)});const Et=(()=>{try{return JSON.parse(localStorage.getItem(Uc))||{}}catch{return{}}})();Et.stars??={};Et.assist??="tempo";Et.best??={};Et.flash??="reduced";function lo(){try{localStorage.setItem(Uc,JSON.stringify(Et))}catch{}}const B={mode:"boot",session:null,level:null,camUp:0,camTarget:0,crateOpen:!1,focusDeck:0,eqSel:1,padUsed:!1,coach:[]};let bt,Ye,lt,In,le,wt;async function J0(){if(Vi&&document.body.classList.add("touch"),Mr){document.body.classList.add("xbox");for(const[e,t]of[["bCrate","VIEW"],["bCam","L3+R3"],["bPause","MENU"]])te(e).querySelector("kbd").textContent=t}bt=new y0({canvas:te("gl"),antialias:!0,powerPreference:"high-performance"}),bt.outputColorSpace=Lt,bt.toneMapping=po,bt.toneMappingExposure=1;const i=Mr||Vi||No.get("q")==="low";B.dpr=Math.min(window.devicePixelRatio||1,i?1.25:2),bt.setPixelRatio(B.dpr),In=new $0(te("hud")),le=new T0,await le.init(),wt=new A0,wt.onError=e=>{te("err").textContent+=e+`
`},Ye=new G0(bt),Ye.crowdScale=i?.6:1,Ye.fullFlash=Et.flash==="full",await Ye.init(Uo),lt=new Y0(bt),lt.onAction=je,await Ye.setVenue("box"),wt.loadCrowd().then(e=>{le.crowdKit=e});for(const e of Do.loft.start)wt.request(e);Jl(),addEventListener("resize",Jl),tg(),dg(),te("boot").hidden=!0,Si(),history.pushState({ff:1},""),addEventListener("popstate",()=>{history.pushState({ff:1},""),Ar()}),requestAnimationFrame(Bo)}function Jl(){const i=innerWidth,e=innerHeight;bt.setSize(i,e,!1),In.resize(i,e,B.dpr);const t=i/e<1.45;B.layout={W:i,H:e,boothFrac:t?.48:.4,waveH:Math.round(Dt(e*(Mr?.17:t?.13:.145),92,210)),safe:Mr?Math.round(i*.035):0},Oc()}function Nc(i){const e=Math.max(4,Math.round(i.W*.004)),t=Math.round(Dt(i.W*.17,150,330)),n=i.safe||0;return{pad:e,infoW:t,rowH:(i.waveH-n*.6-e*3)/2,wx:t+e*2+n,sf:n,top:n*.6}}function ys(){const{W:i,H:e,boothFrac:t}=B.layout,n=(t+(.62-t)*Math.abs(lt.zv||0))*(1-B.camUp),s=Math.round(e*n);return{room:{x:0,y:s,w:i,h:e-s},booth:{x:0,y:0,w:i,h:s}}}function Fc(i){lt.setZoom(i),document.querySelectorAll("#zoomTabs button").forEach(e=>e.classList.toggle("on",+e.dataset.z===i))}document.querySelectorAll("#zoomTabs button").forEach(i=>i.addEventListener("click",e=>{e.stopPropagation(),Fc(+i.dataset.z)}));function Oc(){const i=B.layout;if(!i)return;const e=ys(),t=i.waveH+8,n=i.H-e.booth.h,s=Nc(i);Object.assign(te("topbar").style,{left:s.pad+s.sf+"px",top:s.top+s.pad*2+s.rowH+"px",width:s.infoW+"px",height:s.rowH+"px"}),Object.assign(te("tbtns").style,{left:i.W-s.pad-s.infoW-s.sf+"px",top:s.top+s.pad+"px",width:s.infoW+"px",height:s.rowH+"px"}),te("goals").style.left=te("coach").style.left=12+s.sf+"px",te("padhint").style.right=12+s.sf+"px",te("goals").style.top=t+"px",te("coach").style.top=t+"px",te("padhint").style.top=t+"px",te("crate").style.top=t+"px",Object.assign(te("zoomTabs").style,{top:Math.max(t,n-50)+"px"}),te("crate").style.maxHeight=`calc(100vh - ${t+20}px)`}const qt={},ft={};function Cs(i){return le.decks[1-i.idx]}function je(i,e,t){le.resume();const n=B.session,[s,r]=i.includes(".")?i.split("."):[null,i];if(s==="0"||s==="1"){const o=le.decks[+s],l=+s;switch(r){case"play":e==="down"&&(o.playing||Q0(o),o.toggle());break;case"cue":e==="down"?o.cueDown():e==="up"&&o.cueUp();break;case"sync":e==="down"&&Cs(o).data&&(o.syncTo(Cs(o)),n&&(n.synced=!0),ft[`${s}.tempo`]=.5+o.pitch/(2*o.range));break;case"range":e==="down"&&(o.range=o.range<.1?.16:o.range<.2?.5:.08,ft[`${s}.tempo`]=Dt(.5+o.pitch/(2*o.range),0,1));break;case"tempo":e==="move"&&(ft[i]=t,o.setPitch((t-.5)*2*o.range));break;case"loop4":e==="down"&&o.setLoop(4);break;case"loophalf":e==="down"&&(o.loop.on?o.resizeLoop(.5):o.setLoop(2));break;case"loopdbl":e==="down"&&(o.loop.on?o.resizeLoop(2):o.setLoop(8));break;case"loopexit":e==="down"&&o.exitLoop();break;case"trim":e==="move"&&(ft[i]=t,le.setTrim(l,t<.5?t*2:1+(t-.5)*2));break;case"hi":case"mid":case"low":e==="move"&&(ft[i]=t,le.setEQ(l,{hi:2,mid:1,low:0}[r],t));break;case"filter":e==="move"&&(ft[i]=t,le.setFilter(l,(t-.5)*2));break;case"fader":e==="move"&&(ft[i]=t,le.setFader(l,t));break;case"chcue":if(e==="down"){const c=!le.ch[l].cueOn;le.setCue(l,c),ur()}break;case"jog":break;default:r.startsWith("hot")&&e==="down"&&o.hotCue(+r[3])==="jump"&&n&&n.toast("","info")}return}switch(i){case"xf":e==="move"&&(ft.xf=t,le.setXf(t));break;case"phmix":e==="move"&&(ft.phmix=t,ur());break;case"phlvl":e==="move"&&(ft.phlvl=t,le.out.gain.value=.2+t*1.1);break;case"split":e==="down"&&(le.phones.split=!le.phones.split,ur());break;case"horn":e==="down"&&n&&n.horn();break;case"rewind":e==="down"&&eg();break;case"fxdepth":e==="move"&&(ft.fxdepth=t,le.setFx({depth:t}));break;case"fxon":e==="down"&&le.setFx({on:!le.fx.on});break;default:i.startsWith("fx.")&&e==="down"&&le.setFx({type:i.slice(3)}),i.startsWith("fxb.")&&e==="down"&&le.setFx({beats:[.5,.75,1,2][+i[4]]}),i.startsWith("fxt.")&&e==="down"&&le.setFx({target:["A","M","B"][+i[4]]})}}function ur(){const i=le.ch.some(e=>e.cueOn);le.setPhones(i,ft.phmix??.3,le.phones.split)}function Q0(i){const e=Cs(i),t=B.session;if(!(!e.data||!e.playing||!t)){if(t.assist==="tempo"||t.assist==="full"){const n=e.bpm()/i.data.bpm-1;Math.abs(n)<=.16&&(Math.abs(n)>i.range&&(i.range=.16),i.setPitch(n),ft[`${i.idx}.tempo`]=.5+i.pitch/(2*i.range))}t.assist==="full"&&i.syncTo(e,!0)}}function eg(){const i=le.masterDeck(),e=B.session;if(!i||!i.playing)return;const t=i.pos(),n=Math.floor(t/i.data.spb/4),s=i.data.sections.find(o=>n>=o.start&&n<o.start+o.bars);i.scratchStart();let r=0;const a=setInterval(()=>{r+=.03,i.scratchVel(-3.2*Math.min(1,r*4)*Math.max(0,1-r/.9)),r>=.9&&(clearInterval(a),i.scratchEnd(),i.seek(s.start*4*i.data.spb))},30);le.playCrowd("horn",.7),e&&(!e.rewound.has(i.track.id)&&(s.name==="Drop"||s.name==="Groove")?(e.rewound.add(i.track.id),e.energy=Math.min(1,e.energy+.1),e.score+=250*e.mult,e.toast("REWIND!","good","pull up selecta"),setTimeout(()=>le.playCrowd("cheerM",.9),900)):(e.energy-=.08,e.toast("NOT AGAIN","bad","one rewind per record")))}const xs=new Map;function _s(i,e){const t=te("gl").getBoundingClientRect(),n=i.clientX-t.left,s=t.height-(i.clientY-t.top);return{x:(n-e.x)/e.w*2-1,y:(s-e.y)/e.h*2-1,inside:n>=e.x&&n<=e.x+e.w&&s>=e.y&&s<=e.y+e.h,px:n,py:s}}function tg(){const i=te("gl");i.addEventListener("pointerdown",n=>{if(B.mode!=="play")return;le.resume();const s=ys(),r=_s(n,s.booth);if(i.setPointerCapture(n.pointerId),r.inside&&s.booth.h>20){const a=lt.pick(new Ne(r.x,r.y),Vi?34:14,s.booth.w,s.booth.h);if(!a)return;const o=a.c,l={c:o,x:n.clientX,y:n.clientY,t:performance.now(),v0:o.value};if(o.type==="button")o.pressed=!0,je(o.id,"down");else if(o.type==="jog"){const c=lt.planePoint(new Ne(r.x,r.y),o.unit),u=(o.x-o.unit.userData.W/2)/1e3,h=(o.z-o.unit.userData.D/2)/1e3,f=c?c.x-u:0,p=c?c.z-h:0;l.ang=Math.atan2(p,f),l.top=Math.hypot(f,p)<o.r/1e3*.78,l.lt=performance.now();const g=le.decks[+o.id[0]];l.top&&(g.scratchStart(),g.scratchVel(0))}else o.type==="knob"&&performance.now()-(o.lastTap||0)<320&&o.center&&je(o.id,"move",.5);o.lastTap=performance.now(),xs.set(n.pointerId,l)}else _s(n,s.room).inside&&xs.set(n.pointerId,{room:!0,x:n.clientX,y:n.clientY,px:Ye.pan.x,py:Ye.pan.y})}),i.addEventListener("pointermove",n=>{const s=xs.get(n.pointerId),r=ys();if(!s){if(B.mode==="play"&&!Vi){const l=_s(n,r.booth),c=l.inside?lt.pick(new Ne(l.x,l.y),0,r.booth.w,r.booth.h):null;i.style.cursor=c?c.c.type==="button"?"pointer":"grab":"default"}return}if(s.room){Ye.pan.x=Dt(s.px-(n.clientX-s.x)/(r.room.w*.5),-1,1),Ye.pan.y=Dt(s.py-(n.clientY-s.y)/(r.room.h*.5),-1,1),Ye.layout(r.room,B.layout.waveH);return}const a=s.c,o=_s(n,r.booth);if(a.type==="knob"){const l=Dt(s.v0-(n.clientY-s.y)/(Vi?160:200)+(n.clientX-s.x)/(Vi?400:600),0,1);je(a.id,"move",l)}else if(a.type==="fader"){const l=lt.planePoint(new Ne(o.x,o.y),a.unit);if(!l)return;const c=a.unit.userData;let u;a.horizontal?u=(l.x*1e3+c.W/2-a.z0)/(a.z1-a.z0):(u=(l.z*1e3+c.D/2-a.z0)/(a.z1-a.z0),a.id.endsWith("tempo")||(u=1-u)),je(a.id,"move",Dt(u,0,1))}else if(a.type==="jog"){const l=lt.planePoint(new Ne(o.x,o.y),a.unit);if(!l)return;const c=(a.x-a.unit.userData.W/2)/1e3,u=(a.z-a.unit.userData.D/2)/1e3,h=Math.atan2(l.z-u,l.x-c);let f=h-s.ang;f>Math.PI&&(f-=Math.PI*2),f<-Math.PI&&(f+=Math.PI*2),s.ang=h;const p=performance.now(),g=Math.max(.008,(p-s.lt)/1e3);s.lt=p;const _=le.decks[+a.id[0]],m=f/(Math.PI*2);s.top?_.scratchVel(m/g*1.8):(_.nudge(Dt(m/g*.35,-.12,.12)),s.nudging=!0)}});const e=n=>{const s=xs.get(n.pointerId);if(xs.delete(n.pointerId),!s||s.room)return;const r=s.c;if(r.type==="button"&&(r.pressed=!1,je(r.id,"up")),r.type==="jog"){const a=le.decks[+r.id[0]];s.top&&a.scratchEnd(),a.nudge(0)}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("wheel",n=>{if(B.mode!=="play")return;const s=ys(),r=_s(n,s.booth);if(r.inside){const a=lt.pick(new Ne(r.x,r.y),0,s.booth.w,s.booth.h);a&&(a.c.type==="knob"||a.c.type==="fader")&&(n.preventDefault(),je(a.c.id,"move",Dt(a.c.value-Math.sign(n.deltaY)*.04,0,1)))}else Ye.zoom=Dt(Ye.zoom*(n.deltaY<0?1.06:1/1.06),1,1.8),Ye.layout(s.room,B.layout.waveH)},{passive:!1});const t=new Set;addEventListener("keydown",n=>{if(n.repeat)return;if(t.add(n.code),B.mode==="menu"){ug(n);return}if(B.mode!=="play"){n.code==="Escape"&&Ar();return}if(B.crateOpen){lg(n);return}const s=ng[n.code];s&&(n.preventDefault(),s(!0))}),addEventListener("keyup",n=>{if(t.delete(n.code),B.mode==="play"){const s=ig[n.code];s&&s()}}),B.held=t}const _t=i=>{const e=lt.byId[i];e&&(e.pressed=!0,setTimeout(()=>e.pressed=!1,120)),je(i,"down")},ng={KeyQ:()=>_t("0.play"),KeyW:()=>{lt.byId["0.cue"].pressed=!0,je("0.cue","down")},KeyE:()=>_t("0.sync"),KeyP:()=>_t("1.play"),KeyO:()=>{lt.byId["1.cue"].pressed=!0,je("1.cue","down")},KeyI:()=>_t("1.sync"),Digit1:()=>_t("0.hot0"),Digit2:()=>_t("0.hot1"),Digit3:()=>_t("0.hot2"),Digit4:()=>_t("0.hot3"),Digit7:()=>_t("1.hot0"),Digit8:()=>_t("1.hot1"),Digit9:()=>_t("1.hot2"),Digit0:()=>_t("1.hot3"),KeyR:()=>_t("0.loop4"),KeyU:()=>_t("1.loop4"),KeyF:()=>_t("0.chcue"),KeyJ:()=>_t("1.chcue"),KeyH:()=>_t("horn"),KeyC:()=>ii(),Space:()=>Tr(),Escape:()=>Ps(),KeyB:()=>_t("rewind")},ig={KeyW:()=>{lt.byId["0.cue"].pressed=!1,je("0.cue","up")},KeyO:()=>{lt.byId["1.cue"].pressed=!1,je("1.cue","up")}};function sg(i){const e=B.held;if(!e||B.mode!=="play"||B.crateOpen)return;const[t,n]=le.decks;t.nudge(e.has("KeyA")?-.06:e.has("KeyS")?.06:t._padNudge||0),n.nudge(e.has("KeyK")?-.06:e.has("KeyL")?.06:n._padNudge||0);const s=(a,o,l)=>{if(e.has(o)||e.has(l)){const c=Dt((ft[`${a}.tempo`]??.5)+(e.has(l)?1:-1)*i*.025,0,1);je(`${a}.tempo`,"move",c)}};s(0,"KeyZ","KeyX"),s(1,"Comma","Period"),(e.has("ArrowLeft")||e.has("ArrowRight"))&&je("xf","move",Dt((ft.xf??.5)+(e.has("ArrowRight")?1:-1)*i*1.2,0,1));const r=(a,o,l)=>{(e.has(o)||e.has(l))&&je(`${a}.fader`,"move",Dt((ft[`${a}.fader`]??0)+(e.has(l)?1:-1)*i*1.2,0,1))};if(r(0,"KeyD","KeyG"),r(1,"Semicolon","Quote"),e.has("ArrowUp")||e.has("ArrowDown")){const a=B.focusDeck;r(a,"ArrowDown","ArrowUp")}}const pi={};function rg(i){const e=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[],t=e.find(d=>d.mapping==="standard")||e[0];if(!t)return;const n=d=>t.buttons[d]&&t.buttons[d].pressed,s=d=>t.buttons[d]?t.buttons[d].value:0,r=d=>{const M=t.axes[d]||0;return Math.abs(M)<.16?0:M},a={};for(let d=0;d<17;d++)a[d]=n(d);const o=d=>a[d]&&!pi[d],l=d=>!a[d]&&pi[d];if((Object.values(a).some(Boolean)||t.axes.some(d=>Math.abs(d)>.4))&&(B.padUsed||(B.padUsed=!0,document.body.classList.add("hasPad"),te("bCrate").querySelector("kbd").textContent="VIEW",te("bCam").querySelector("kbd").textContent="L3+R3",te("bPause").querySelector("kbd").textContent="MENU",ag()),le.resume()),B.mode==="menu"||B.mode==="results"||B.mode==="pause"||B.mode==="soundcheck"){fg(o),Object.assign(pi,a);return}if(B.mode!=="play"){Object.assign(pi,a);return}if(B.crateOpen){cg(o),Object.assign(pi,a);return}const c=B.focusDeck,u=le.decks[c];if(o(4)&&(B.focusDeck=0),o(5)&&(B.focusDeck=1),o(0)&&_t(`${c}.play`),o(2)&&(lt.byId[`${c}.cue`].pressed=!0,je(`${c}.cue`,"down")),l(2)&&(lt.byId[`${c}.cue`].pressed=!1,je(`${c}.cue`,"up")),o(3)&&_t(`${c}.sync`),o(1)&&_t(`${c}.chcue`),u._padNudge=(s(7)-s(6))*.1,Cs(u)._padNudge=0,a[10]&&a[11]&&(o(10)||o(11))){Tr(),Object.assign(pi,a);return}o(10)&&_t(`${c}.loop4`);const h=["trim","hi","mid","low"];o(12)&&(B.eqSel=(B.eqSel+3)%4),o(13)&&(B.eqSel=(B.eqSel+1)%4);const f=`${c}.${h[B.eqSel]}`;(a[14]||a[15])&&je(f,"move",Dt((ft[f]??.5)+(a[15]?1:-1)*i*.6,0,1)),o(11)&&je(f,"move",(ft[f]??.5)<.1?.5:0),lt.focus=lt.byId[f];const p=r(1),g=r(0),_=r(2),m=r(3);p&&je(`${c}.fader`,"move",Dt((ft[`${c}.fader`]??0)-p*i*1.1,0,1)),(g||B._filterHeld)&&(B._filterHeld=!!g,je(`${c}.filter`,"move",.5+g*.5)),_&&je("xf","move",Dt((ft.xf??.5)+_*i*1.1,0,1)),m&&je(`${c}.tempo`,"move",Dt((ft[`${c}.tempo`]??.5)+m*i*.05,0,1)),o(8)&&ii(),o(9)&&Ps(),Object.assign(pi,a)}function ag(){const i=te("padhint");i.innerHTML="<b>PAD</b> · LB/RB pick deck · A play · X cue · Y sync · B headphones<br>LT/RT nudge · L-stick ↕ fader · ↔ filter · R-stick ↔ crossfader · ↕ tempo<br>D-pad ↕ pick EQ · ↔ turn it · R3 kill · L3 loop · VIEW crate · MENU pause",i.hidden=B.mode!=="play",clearTimeout(B._ph),B._ph=setTimeout(()=>i.hidden=!0,14e3)}let Ut=0,fr=0;function ii(i){B.crateOpen=i??!B.crateOpen,te("crate").hidden=!B.crateOpen,B.crateOpen&&og()}function og(){const i=le.masterDeck(),e=te("tracks");e.innerHTML="",B.level,bn.forEach((t,n)=>{const s=document.createElement("li"),r=i?As(i.track,t):9,a=r<=1?"ok":r===2?"near":"",o=wt.busy.has(t.id)?`pressing ${Math.round((wt.progress.get(t.id)||0)*100)}%`:"",l=B.session&&B.session.played.has(t.id)||le.decks.some(c=>c.track&&c.track.id===t.id);s.className=(l?"played ":"")+(n===Ut?"f":""),s.innerHTML=`<div><span class="t">${t.title}</span><span class="a">${t.artist}</span></div><span>${t.genre==="tribal"?"Tribal":"UKG"}</span><span>${t.bpm}</span><span class="k ${a}">${t.camelot}</span><span class="len">3:15</span><span class="en">${"▮".repeat(t.energy)}<span style="opacity:.2">${"▮".repeat(9-t.energy)}</span></span><span class="ld"><button data-d="0">◀ DECK 1</button><button data-d="1">DECK 2 ▶</button></span>${o?`<span class="busy">${o}</span>`:""}`,s.querySelectorAll("button").forEach(c=>c.onclick=u=>{u.stopPropagation(),ti(+c.dataset.d,t.id)}),s.onclick=()=>{Ut=n,[...e.children].forEach((c,u)=>c.classList.toggle("f",u===n))},e.appendChild(s)}),Fo()}function Fo(){const i=[...te("tracks").children];i.forEach((e,t)=>{e.classList.toggle("f",t===Ut),e.querySelectorAll("button").forEach((n,s)=>n.classList.toggle("f",t===Ut&&B.padUsed&&s===fr))}),i[Ut]?.scrollIntoView({block:"nearest"})}function lg(i){if(i.code==="ArrowDown")Ut=Math.min(bn.length-1,Ut+1);else if(i.code==="ArrowUp")Ut=Math.max(0,Ut-1);else if(i.code==="ArrowLeft"||i.code==="Digit1"){ti(0,bn[Ut].id);return}else if(i.code==="ArrowRight"||i.code==="Digit2"){ti(1,bn[Ut].id);return}else(i.code==="Escape"||i.code==="KeyC")&&ii(!1);Fo()}function cg(i,e,t){i(13)&&(Ut=Math.min(bn.length-1,Ut+1)),i(12)&&(Ut=Math.max(0,Ut-1)),i(14)&&(fr=0),i(15)&&(fr=1),i(4)&&ti(0,bn[Ut].id),i(5)&&ti(1,bn[Ut].id),i(0)&&ti(fr,bn[Ut].id),(i(1)||i(8))&&ii(!1),Fo()}async function ti(i,e){const t=le.decks[i];if(t.playing&&le.audible(i)>.05){B.session?.toast("DECK "+(i+1)+" IS ON AIR","bad","load the other deck");return}ii(!1),t.loading=e;const n=await wt.request(e,!0);if(t.loading!==e)return;const s=wt.take(e);if(!s){wt.request(e,!0).then(()=>ti(i,e));return}t.load(vr(e),{...n,L:s.L,R:s.R}),t.loading=0,ft[`${i}.tempo`]=.5;const r=Cs(t);if(B.session&&B.session.assist!=="off"&&r.data){const o=r.bpm()/t.data.bpm-1;Math.abs(o)<=.16&&(Math.abs(o)>t.range&&(t.range=.16),t.setPitch(o),ft[`${i}.tempo`]=.5+t.pitch/(2*t.range))}const a=[le.decks[0].track?.id,le.decks[1].track?.id];Bc(a)}function Bc(i){const e=le.masterDeck();if(!e)return;const n=bn.filter(s=>!i.includes(s.id)&&!(B.session&&B.session.played.has(s.id))).sort((s,r)=>As(e.track,s)-As(e.track,r)+Math.abs(s.energy-e.track.energy-1)*.5-Math.abs(r.energy-e.track.energy-1)*.5).slice(0,2).map(s=>s.id);wt.trim(n);for(const s of n)wt.request(s)}const sr=[{id:"start",text:"<b>YOU'RE ON</b> Deck 1 is playing. Deck 2 has the next record loaded. Press <b>CUE</b> on the mixer's channel 2 to hear it in your headphones.",done:i=>le.ch[1].cueOn},{id:"play",text:"<b>DROP IT IN</b> Wait for a bar to start (the white line on deck 1's waveform), then press <b>PLAY</b> on deck 2 — its fader is still down, so the crowd can't hear it yet.",done:i=>le.decks[1].playing},{id:"match",text:"<b>MATCH IT</b> Watch the two beat grids. If they drift, nudge deck 2 by spinning the jog wheel's outer ring (or press SYNC). When the lines sit together, you're matched.",done:i=>i.phaseMs!=null&&i.phaseMs<20||le.decks[1].playing&&le.decks[0].playing&&Math.abs(le.decks[0].bpm()-le.decks[1].bpm())<.05&&B._matchT>4},{id:"fader",text:"<b>BRING IT UP</b> At the start of a 16-bar phrase (red line), turn deck 2's <b>LOW</b> down, slide its <b>fader</b> up, then swap the lows over and pull deck 1 out.",done:i=>i.mixes>0},{id:"next",text:"<b>NICE</b> Open the <b>CRATE</b> and load your next record on the free deck. Green keys mix in key with what's playing.",done:i=>le.decks.some(e=>!e.playing&&e.data&&!i.played.has(e.track.id))}];function hg(i){const e=te("coach"),t=B.session;if(!t||B.level!=="loft"||B.coachDone){e.hidden=!0;return}le.decks[0].playing&&le.decks[1].playing&&(B._matchT=(B._matchT||0)+i);let n=B.coachI||0;for(;n<sr.length&&sr[n].done(t);)n++;if(B.coachI=n,n>=sr.length){B.coachDone=!0,e.hidden=!0;return}e.dataset.i!==String(n)&&(e.innerHTML=sr[n].text,e.dataset.i=n),e.hidden=B.crateOpen}let Xt=[],vt=0;function Oo(i,e){i.innerHTML="",Xt=e.map((t,n)=>{const s=document.createElement("button");return s.innerHTML=t.label+(t.sub?`<small>${t.sub}</small>`:""),t.disabled&&(s.disabled=!0),s.onclick=()=>{le.resume(),t.go()},s.onmouseenter=()=>{vt=n,gn()},i.appendChild(s),s}),vt=0,gn()}function gn(){Xt.forEach((i,e)=>i.classList.toggle("f",e===vt&&(B.padUsed||B.keyNav)))}function ug(i){B.keyNav=!0,i.code==="ArrowDown"||i.code==="ArrowRight"?vt=(vt+1)%Xt.length:i.code==="ArrowUp"||i.code==="ArrowLeft"?vt=(vt+Xt.length-1)%Xt.length:i.code==="Enter"||i.code==="Space"?Xt[vt]?.click():i.code==="Escape"&&Ar(),gn()}function fg(i,e){(i(13)||i(15))&&(vt=(vt+1)%Xt.length),(i(12)||i(14))&&(vt=(vt+Xt.length-1)%Xt.length),i(0)&&Xt[vt]?.click(),i(1)&&Ar(),i(9)&&B.mode==="pause"&&co(),gn()}function dg(){te("bCrate").onclick=()=>ii(),te("crateX").onclick=()=>ii(!1),te("bCam").onclick=()=>Tr(),te("bPause").onclick=()=>Ps(),te("scGo").onclick=()=>Hc(),window.FSB&&(window.FSB.style({bg:"rgba(8,8,10,.8)",fg:"#ff2a3a",border:"1px solid rgba(255,42,58,.8)",radius:"0px"}),window.FSB.when(()=>B.mode==="menu"))}function Si(){B.mode="menu",te("menu").hidden=!1,te("game").hidden=!0,te("pause").hidden=!0,te("results").hidden=!0,te("soundcheck").hidden=!0,te("levelCards").hidden=!0,te("panel").hidden=!0,te("mainNav").hidden=!1;const i=[{label:"Play the career",sub:"three nights, from a quiet Tuesday to the main stage",go:mg},{label:"Free play",sub:"any room, any records, no goals",go:gg},{label:"How to play",go:()=>kc(Gc)},{label:"Settings",go:zc}];Dc&&i.push({label:"Back to arcade",go:()=>{location.href="https://phil526.github.io/"}}),Oo(te("mainNav"),i),pg()}function pg(){B.menuView=!0}function mg(){te("mainNav").hidden=!0;const i=te("levelCards");i.hidden=!1,i.innerHTML="";const e=["loft","box","field"];Xt=e.map((t,n)=>{const s=Do[t],r=ji[s.venue],a=n>0&&!Et.stars[e[n-1]]&&!No.has("unlock"),o=document.createElement("button");return o.className="card"+(a?" locked":""),o.innerHTML=`<img src="${Uo}plates/${t==="field"?"field-sunset":r.plate.split("/")[1].replace(".jpg","")}.jpg" alt=""><div><h3>${n+1}. ${r.name}</h3><p>${s.when}</p><div class="stars">${"★".repeat(Et.stars[t]||0)}<span class="off">${"☆".repeat(3-(Et.stars[t]||0))}</span></div>${a?"<p>Finish the night before to unlock</p>":""}</div>`,o.onclick=()=>{a||Ji(t)},o.onmouseenter=()=>{vt=n,gn()},i.appendChild(o),o}),vt=0,gn(),B.back=Si}function gg(){te("mainNav").hidden=!0;const i=te("levelCards");i.hidden=!1,i.innerHTML="",Xt=["loft","box","field"].map((e,t)=>{const n=ji[e],s=document.createElement("button");return s.className="card",s.innerHTML=`<img src="${Uo}plates/${e==="field"?"field-sunset":n.plate.split("/")[1].replace(".jpg","")}.jpg" alt=""><div><h3>${n.name}</h3><p>${n.sub}</p></div>`,s.onclick=()=>Ji("free",e),s.onmouseenter=()=>{vt=t,gn()},i.appendChild(s),s}),vt=0,gn(),B.back=Si}function kc(i){te("mainNav").hidden=!0;const e=te("panel");e.hidden=!1,e.innerHTML=i+"<p><br>Press Esc / B to go back.</p>",Xt=[],B.back=Si}function zc(){te("mainNav").hidden=!0;const i=te("panel");i.hidden=!1;const e=[["off","Off"],["tempo","Tempo"],["full","Tempo + beat"]],t=[["reduced","Reduced"],["full","Full strobe"]];i.innerHTML=`<h2>SETTINGS</h2><div class="opt"><b>Mixing help</b>${e.map(([n,s])=>`<button data-a="${n}" class="${Et.assist===n?"on":""}">${s}</button>`).join("")}</div>
  <p>Off: you match tempo and beats yourself (score bonus). Tempo: the incoming record's tempo is matched for you; you still have to start it on the beat. Tempo + beat: it also starts in time.</p>
  <div class="opt"><b>Flashing lights</b>${t.map(([n,s])=>`<button data-f="${n}" class="${Et.flash===n?"on":""}">${s}</button>`).join("")}</div>
  <p>Reduced keeps the strobe to one short flash per beat at most. Full adds the fast strobe chase on drops. It may affect people with photosensitive epilepsy.</p>`,Xt=[...i.querySelectorAll("button")],Xt.forEach((n,s)=>{n.onclick=()=>{n.dataset.a&&(Et.assist=n.dataset.a),n.dataset.f&&(Et.flash=n.dataset.f,Ye.fullFlash=Et.flash==="full"),lo();const r=s;zc(),vt=r,gn()},n.onmouseenter=()=>{vt=s,gn()}}),vt=Math.max(0,e.findIndex(n=>n[0]===Et.assist)),gn(),B.back=Si}const Gc=`<h2>HOW TO PLAY</h2>
<p>You're the DJ. Keep the floor moving: mix one record into the next without the beats clashing, without a silent gap, and with the energy right for the room and the hour.</p>
<h3>THE MIX</h3>
<p>1. Load the next record on the free deck from the <b>crate</b>. 2. Press the mixer's <b>CUE</b> for that channel to hear it in your headphones. 3. Start it on a bar. 4. Line its beat grid up with the playing one (jog wheel ring to nudge, tempo fader to match, or SYNC). 5. On a 16-bar phrase, swap the basslines with the <b>LOW</b> knobs and move the faders over.</p>
<h3>MOUSE AND TOUCH</h3><p>Drag knobs up and down (double-tap to centre). Drag faders. Press buttons. Jog wheel: the outer ring nudges, the top platter scratches and holds. Drag the room to look around, wheel to zoom.</p>
<h3>KEYBOARD</h3><table>
<tr><td>Deck 1</td><td>Q play · W cue · E sync · A/S nudge · Z/X tempo · 1–4 hot cues · R loop · F headphones · D/G fader</td></tr>
<tr><td>Deck 2</td><td>P play · O cue · I sync · K/L nudge · , . tempo · 7–0 hot cues · U loop · J headphones · ; ' fader</td></tr>
<tr><td>Mixer</td><td>← → crossfader · H air horn · B rewind · C crate · Space crowd cam · Esc pause</td></tr></table>
<h3>CONTROLLER</h3><table>
<tr><td>LB / RB</td><td>pick deck 1 / deck 2</td></tr><tr><td>A · X · Y · B</td><td>play · cue (hold) · sync · headphones</td></tr>
<tr><td>LT / RT</td><td>nudge slower / faster</td></tr><tr><td>Left stick</td><td>↕ channel fader · ↔ filter</td></tr>
<tr><td>Right stick</td><td>↔ crossfader · ↕ tempo</td></tr><tr><td>D-pad</td><td>↕ pick EQ band · ↔ turn it · R3 kill it · L3 4-beat loop</td></tr>
<tr><td>View · Menu</td><td>crate · pause</td></tr></table>
<h3>THE CROWD</h3><p>Two records out of time ("trainwreck"), two basslines on top of each other, keys that clash, dead air, or records too hard for a warm-up all cool the floor. Clean mixes on the phrase, drops that land, and the odd well-timed air horn or rewind heat it up.</p>`;async function Ji(i,e){const t={...Do[i]};e&&(t.venue=e),B.level=i,B.levelDef=t,B.mode="soundcheck",te("menu").hidden=!0,te("soundcheck").hidden=!1,te("scGo").hidden=!0;const n=ji[t.venue];te("scTitle").textContent=t.free?n.name.toUpperCase():t.title.toUpperCase(),te("scWhen").textContent=t.free?n.sub:t.when,te("scBrief").textContent=t.brief;for(const o of le.decks)o.pause();const s=Ye.setVenue(t.venue);le.setVenue(ji[t.venue].acoustics);const r=t.start.map(o=>wt.request(o,!0)),a=setInterval(()=>{const o=t.start.map(l=>wt.ready(l)?1:wt.progress.get(l)||0);te("scBar").style.width=o.reduce((l,c)=>l+c,0)/o.length*100+"%"},150);await Promise.all([s,...r]),clearInterval(a),te("scBar").style.width="100%",te("scMsg").textContent="Records pressed. The room's waiting.",te("scGo").hidden=!1,Xt=[te("scGo")],vt=0,gn(),B.back=Si}function Hc(){le.resume();const i=B.levelDef,e=B.level;te("soundcheck").hidden=!0,te("game").hidden=!1,B.mode="play",B.coachI=0,B.coachDone=!1,B._matchT=0,B.crateOpen=!1,te("crate").hidden=!0;const t=B.session=new j0(le,wt,i,{assist:Et.assist});t.present=ji[i.venue].crowd.start;for(let c=0;c<2;c++){for(const u of["hi","mid","low","filter","trim"])je(`${c}.${u}`,"move",.5);le.setCue(c,!1)}je("0.fader","move",.85),je("1.fader","move",0),je("xf","move",.5),je("phmix","move",.3),je("phlvl","move",.7),je("fxdepth","move",.5),ur();const[n,s]=le.decks,r=wt.meta.get(i.start[0]),a=wt.take(i.start[0]);n.load(vr(i.start[0]),{...r,L:a.L,R:a.R});const o=wt.meta.get(i.start[1]),l=wt.take(i.start[1]);s.load(vr(i.start[1]),{...o,L:l.L,R:l.R}),e==="box"&&n.seek(160*n.data.spb),t.assist!=="off"&&s.setPitch(n.bpm()/s.data.bpm-1),ft["0.tempo"]=.5,ft["1.tempo"]=.5+s.pitch/(2*s.range),n.play(),Bc([n.track.id,s.track.id]),Ye.look.night=0}function Tr(){B.camTarget=B.camTarget?0:1}function Ps(){B.mode==="play"&&(B.mode="pause",te("pause").hidden=!1,Oo(te("pauseNav"),[{label:"Resume",go:co},{label:"End the set",sub:"see how you did",go:Vc},{label:"Restart",go:()=>{te("pause").hidden=!0;for(const i of le.decks)i.pause();Ji(B.level,B.levelDef.venue)}},{label:"How to play",go:()=>{te("pause").hidden=!0,B.mode="menu",te("menu").hidden=!1,kc(Gc),B.back=()=>{te("menu").hidden=!0,B.mode="pause",te("pause").hidden=!1,xg()}}},{label:"Quit to menu",go:ho},...Dc?[{label:"Back to arcade",go:()=>location.href="https://phil526.github.io/"}]:[]]),B.back=co)}function xg(){B.mode="play",Ps()}function co(){te("pause").hidden=!0,B.mode="play"}function ho(){for(const i of le.decks)i.pause();B.session=null,Si()}function Vc(){const i=B.session;te("pause").hidden=!0,B.mode="results";for(const o of le.decks)o.pause();const e=i.goals(),t=e.filter(o=>o.done).length,n=B.levelDef.free?0:Math.min(3,t+(i.score>3e3,0)),s=t===e.length?"A":t>=e.length-1?"B":t>0?"C":"D";!B.levelDef.free&&n>(Et.stars[B.level]||0)&&(Et.stars[B.level]=n,lo()),Et.best[B.level]=Math.max(Et.best[B.level]||0,Math.round(i.score)),lo(),te("resBox").innerHTML=`<div class="res-grade">${B.levelDef.free?"":s}</div><h2>${B.levelDef.free?"SET OVER":"SET COMPLETE"}</h2><p>${B.levelDef.title}</p>
    <div class="res-row"><span>Score</span><span>${Math.round(i.score)}</span></div>
    <div class="res-row"><span>Mixes</span><span>${i.mixes}</span></div><div class="res-row"><span>Drops</span><span>${i.drops}</span></div>
    <div class="res-row"><span>Peak crowd</span><span>${Math.round(i.peak*100)}%</span></div>
    ${e.map(o=>`<div class="res-row ${o.done?"done":""}"><span>${o.text}</span><span>${o.done?"✓":o.prog}</span></div>`).join("")}
    <nav id="resNav" style="margin-top:16px"></nav>`,te("results").hidden=!1;const r=["loft","box","field"],a=r.indexOf(B.level)+1;Oo(te("resNav"),[...a>0&&a<3&&n>0?[{label:"Next night",go:()=>{te("results").hidden=!0,Ji(r[a])}}]:[],{label:"Play it again",go:()=>{te("results").hidden=!0,Ji(B.level,B.levelDef.venue)}},{label:"Menu",go:()=>{te("results").hidden=!0,ho()}}]),B.back=()=>{te("results").hidden=!0,ho()}}function Ar(){if(B.mode==="play"){B.crateOpen?ii(!1):Ps();return}if(B.back){const i=B.back;B.back=null,i()}}let Ql=performance.now(),fa=0;const Wc=No.has("capture");function Bo(i,e){Wc||requestAnimationFrame(Bo);const t=e??Math.min(.05,(i-Ql)/1e3);Ql=i,rg(t),sg(t);const n=B.session;let s;n&&(B.mode==="play"||B.mode==="pause")?(s=n.update(B.mode==="play"?t:0),B.levelDef.crowdGrow?n.present=Dt(n.present+t*(n.energy-.34)*.55,8,Ye.crowd.people.length):n.present=Ye.crowd.people.length,Ye.present=Math.round(n.present),Ye.look.night=n.night,_g(t),hg(t)):(s={playing:!0,beat:i/1e3*2.1,energy:.55,kick:Math.exp(-(i/1e3*2.1%1)*7),dropHit:0,build:0,breakdown:!1},Ye.present=Ye.crowd.people.length),B.camUp+=(B.camTarget-B.camUp)*Math.min(1,t*5);const r=ys();if((!B._lastRoomH||Math.abs(B._lastRoomH-r.room.h)>.5||B._lastW!==r.room.w)&&(Ye.layout(r.room,B.layout.waveH),Oc(),lt.layout(r.booth.w,Math.max(1,r.booth.h)),B._lastRoomH=r.room.h,B._lastW=r.room.w),Ye.update(t,s),lt.tickZoom(t),B._pm!==B.mode&&(B._pm=B.mode,document.body.classList.toggle("playing",B.mode==="play"),B.mode==="menu"&&Fc(0)),B.mode==="play"||B.mode==="pause"){const a={};le.decks.forEach((c,u)=>{a[`${u}.jog`]=c.data?c.pos()/c.data.sr/1.8*Math.PI*2:0});for(let c=0;c<2;c++){const u=le.decks[c],h=i%1e3<500?1:.15;qt[`${c}.play`]=u.playing?1:u.data?h:0,qt[`${c}.cue`]=u.data&&!u.playing||u.cueHeld?1:.15,qt[`${c}.sync`]=B.session?.synced&&Math.abs(u.bpm()-le.decks[1-c].bpm())<.02&&u.data?.8:0,qt[`${c}.chcue`]=le.ch[c].cueOn?1:0,qt[`${c}.loop4`]=u.loop.on?1:0,qt[`${c}.range`]=u.range>.1?1:.2;for(let f=0;f<8;f++)qt[`${c}.hot${f}`]=u.hot[f]!=null?.9:.08}qt.split=le.phones.split?1:0,qt.fxon=le.fx.on?1:0;for(const c of["echo","reverb","flanger"])qt["fx."+c]=le.fx.type===c?1:.1;[.5,.75,1,2].forEach((c,u)=>qt["fxb."+u]=le.fx.beats===c?1:.1),["A","M","B"].forEach((c,u)=>qt["fxt."+u]=le.fx.target===c?1:.1),qt.horn=.3,qt.rewind=.3;const o=[0,1].map(c=>Math.min(1,le.level(le.ch[c].an)*1.15)),l=Ye.bgU?Ye.bgU.uLed.value:new Ae(1,0,0);if(lt.sync({values:ft,lit:qt,jog:a,meters:o,spill:l,spillI:s.energy||0,strobe:Ye.bgU?Ye.bgU.uStrobe.value:0},t),fa+=t,fa>1/15){fa=0;const c=le.masterDeck();le.decks.forEach((u,h)=>{K0(lt.players[h].scr,u,h,c===u),Z0(lt.players[h].jog.canvas,lt.players[h].jog.tex,u,a[`${h}.jog`])})}}bt.setScissorTest(!1),bt.setClearColor(0,1),B.mode==="menu"||B.mode==="soundcheck"||B.mode==="boot"?(Ye.layout({w:B.layout.W,h:B.layout.H}),B._lastRoomH=0,Ye.render(bt,0,0,B.layout.W,B.layout.H),In.g.setTransform(1,0,0,1,0,0),In.g.clearRect(0,0,In.c.width,In.c.height)):(Ye.render(bt,r.room.x,r.room.y,r.room.w,r.room.h),r.booth.h>2&&(bt.setScissor(r.booth.x,r.booth.y,r.booth.w,r.booth.h),bt.setScissorTest(!0),bt.setClearColor(131587,1),bt.clear(),lt.render(bt,r.booth.x,r.booth.y,r.booth.w,r.booth.h)),In.draw({decks:le.decks,session:B.session,layout:B.layout,geo:Nc(B.layout)}))}function _g(i){const e=B.session;te("energy").style.width=(e.energy*100).toFixed(1)+"%",te("epct").textContent=Math.round(e.energy*100)+"%",te("pts").textContent=Math.round(e.score).toLocaleString("en-GB"),te("mult").textContent="×"+e.mult.toFixed(1).replace(".0","");const t=Math.round(B.levelDef.venue==="field"?e.present*7.5:e.present);te("epct").textContent=Math.round(e.energy*100)+"% · "+t.toLocaleString("en-GB")+" IN";const n=e.goals(),s=n.map(r=>`<li class="${r.done?"done":""}">${r.done?"✓":"○"} ${r.text}<b>${r.prog}</b></li>`).join("");te("goals").dataset.h!==s&&(te("goals").innerHTML=s,te("goals").dataset.h=s,B._goalT=0),B._goalT=(B._goalT||0)+i,te("goals").classList.toggle("quiet",B._goalT>8),te("goals").hidden=!n.length||!te("coach").hidden;for(const r of e.popups)if(!r.shown&&r.text){r.shown=!0;const a=document.createElement("div");a.className="pop "+r.kind,a.innerHTML=r.text+(r.sub?`<small>${r.sub}</small>`:"");const o=te("pops");o.innerHTML="",o.appendChild(a)}n.length&&n.every(r=>r.done)&&!e.allDone&&(e.allDone=!0,e.toast("SET NAILED","good","finish the record, then end the set from the pause menu"))}window.__ff={renderOnlyRoom(){bt.setScissorTest(!1),Ye.render(bt,0,0,B.layout.W,B.layout.H),In.g.clearRect(0,0,In.c.width,In.c.height)},get renderer(){return bt},app:B,advance(i=1/30,e=1){for(let t=0;t<e;t++)Wc&&(le.manualT=(le.manualT||0)+i),Bo(performance.now(),i)},get engine(){return le},get room(){return Ye},get booth(){return lt},get store(){return wt},act:je,soundcheck:Ji,startSet:Hc,loadTo:ti,toggleCam:Tr,endSet:Vc};J0().catch(i=>{te("err").textContent+=(i.stack||i)+`
`});
