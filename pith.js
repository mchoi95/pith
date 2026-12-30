(()=>{var ih=0,Bl=1,nh=2;var Hl=1,sh=2,qi=3,Di=0,Oe=1,Te=2,cn=0,Jn=1,Vl=2,Gl=3,Wl=4,Vo=5,Tn=100,rh=101,oh=102,ah=103,lh=104,Go=200,Wo=201,ch=202,hh=203,ks=204,Us=205,uh=206,dh=207,fh=208,ph=209,mh=210,gh=211,vh=212,xh=213,yh=214,qo=0,Xo=1,Zo=2,Qn=3,Yo=4,$o=5,Ko=6,Jo=7,ql=0,_h=1,Mh=2,hn=0,bh=1,wh=2,Sh=3,Eh=4,Th=5,Ah=6,Rh=7;var Xl=300,ns=301,ss=302,Qo=303,jo=304,Fr=306,Ns=1e3,Sn=1001,_o=1002,ai=1003,Ch=1004;var Or=1005;var Ue=1006,ta=1007;var Ke=1008;var Xi=1009,Zl=1010,Yl=1011,qs=1012,ea=1013,Ln=1014,vi=1015,Xs=1016,ia=1017,na=1018,Zs=1020,$l=35902,Kl=35899,Jl=1021,Ql=1022,qe=1023,Fs=1026,Ys=1027,sa=1028,ra=1029,jl=1030,oa=1031;var aa=1033,zr=33776,Br=33777,Hr=33778,Vr=33779,la=35840,ca=35841,ha=35842,ua=35843,da=36196,fa=37492,pa=37496,ma=37808,ga=37809,va=37810,xa=37811,ya=37812,_a=37813,Ma=37814,ba=37815,wa=37816,Sa=37817,Ea=37818,Ta=37819,Aa=37820,Ra=37821,Ca=36492,Pa=36494,Ia=36495,La=36283,Da=36284,ka=36285,Ua=36286;var _r=2300,Mo=2301,yo=2302,Ul=2400,Nl=2401,Fl=2402;var Ph=3200,Ih=3201;var Lh=0,Dh=1,un="",fi="srgb",rn="srgb-linear",Mr="linear",ce="srgb";var Kn=7680;var Ol=519,kh=512,Uh=513,Nh=514,tc=515,Fh=516,Oh=517,zh=518,Bh=519,bo=35044,Dn=35048;var ec="300 es",Ii=2e3,br=2001;var on=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,wo=180/Math.PI;function En(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function ju(s,t){return(s%t+t)%t}function dl(s,t,e){return(1-e)*s+e*t}function Bi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ue(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Bt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],v=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==v){let m=1-a,p=l*d+c*f+h*v+u*g,_=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let S=Math.sqrt(w),T=Math.atan2(S,p*_);m=Math.sin(m*T)/S,a=Math.sin(a*T)/S}let x=a*_;if(l=l*m+d*x,c=c*m+f*x,h=h*m+v*x,u=u*m+g*x,m===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],v=r[o+3];return t[e]=a*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-a*f,t[e+2]=c*v+h*f+a*d-l*u,t[e+3]=h*v-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),v=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fl.copy(this).projectOnVector(t),this.sub(fl)}reflect(t){return this.sub(fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new D,Fc=new Fe,Nt=class s{constructor(t,e,i,n,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],v=i[8],g=n[0],m=n[3],p=n[6],_=n[1],w=n[4],x=n[7],S=n[2],T=n[5],R=n[8];return r[0]=o*g+a*_+l*S,r[3]=o*m+a*w+l*T,r[6]=o*p+a*x+l*R,r[1]=c*g+h*_+u*S,r[4]=c*m+h*w+u*T,r[7]=c*p+h*x+u*R,r[2]=d*g+f*_+v*S,r[5]=d*m+f*w+v*T,r[8]=d*p+f*x+v*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,v=e*u+i*d+n*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=u*g,t[1]=(n*c-h*i)*g,t[2]=(a*i-n*o)*g,t[3]=d*g,t[4]=(h*e-n*l)*g,t[5]=(n*r-a*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pl.makeScale(t,e)),this}rotate(t){return this.premultiply(pl.makeRotation(-t)),this}translate(t,e){return this.premultiply(pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pl=new Nt;function ic(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hh(){let s=wr("canvas");return s.style.display="block",s}var Oc={};function Os(s){s in Oc||(Oc[s]=!0,console.warn(s))}function Vh(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var zc=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bc=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function td(){let s={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(n.r=sn(n.r),n.g=sn(n.g),n.b=sn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(n.r=Ds(n.r),n.g=Ds(n.g),n.b=Ds(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===un?Mr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Os("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Os("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[rn]:{primaries:t,whitePoint:i,transfer:Mr,toXYZ:zc,fromXYZ:Bc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:zc,fromXYZ:Bc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),s}var jt=td();function sn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _s,So=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_s===void 0&&(_s=wr("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=_s}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=sn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(sn(e[i]/255)*255):e[i]=sn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ed=0,zs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=En(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(ml(n[o].image)):r.push(ml(n[o]))}else r=ml(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function ml(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?So.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var id=0,gl=new D,ii=class s extends on{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Sn,n=Sn,r=Ue,o=Ke,a=qe,l=Xi,c=s.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=En(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ns:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ns:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Xl;ii.DEFAULT_ANISOTROPY=1;var ne=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,x=(f+1)/2,S=(p+1)/2,T=(h+d)/4,R=(u+g)/4,P=(v+m)/4;return w>x&&w>S?w<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(w),n=T/i,r=R/i):x>S?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=T/n,r=P/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=R/r,n=P/r),this.set(i,n,r,e),this}let _=Math.sqrt((m-v)*(m-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-v)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends on{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new ii(n);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Eo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Sr=class extends ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ai,this.minFilter=ai,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bs=class extends ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ai,this.minFilter=ai,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),to.subVectors(this.max,pr),Ms.subVectors(t.a,pr),bs.subVectors(t.b,pr),ws.subVectors(t.c,pr),vn.subVectors(bs,Ms),xn.subVectors(ws,bs),Xn.subVectors(Ms,ws);let e=[0,-vn.z,vn.y,0,-xn.z,xn.y,0,-Xn.z,Xn.y,vn.z,0,-vn.x,xn.z,0,-xn.x,Xn.z,0,-Xn.x,-vn.y,vn.x,0,-xn.y,xn.x,0,-Xn.y,Xn.x,0];return!vl(e,Ms,bs,ws,to)||(e=[1,0,0,0,1,0,0,0,1],!vl(e,Ms,bs,ws,to))?!1:(eo.crossVectors(vn,xn),e=[eo.x,eo.y,eo.z],vl(e,Ms,bs,ws,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new D,new D,new D,new D,new D,new D,new D,new D],Ri=new D,jr=new Hi,Ms=new D,bs=new D,ws=new D,vn=new D,xn=new D,Xn=new D,pr=new D,to=new D,eo=new D,Zn=new D;function vl(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Zn.fromArray(s,r);let a=n.x*Math.abs(Zn.x)+n.y*Math.abs(Zn.y)+n.z*Math.abs(Zn.z),l=t.dot(Zn),c=e.dot(Zn),h=i.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nd=new Hi,mr=new D,xl=new D,Vi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):nd.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(mr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(xl)),this.expandByPoint(mr.copy(t.center).sub(xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ji=new D,yl=new D,io=new D,yn=new D,_l=new D,no=new D,Ml=new D,To=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){yl.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),yn.copy(this.origin).sub(yl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(io),a=yn.dot(this.direction),l=-yn.dot(io),c=yn.lengthSq(),h=Math.abs(1-o*o),u,d,f,v;if(h>0)if(u=o*l-a,d=o*a-l,v=r*h,u>=0)if(d>=-v)if(d<=v){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(yl).addScaledVector(io,d),f}intersectSphere(t,e){ji.subVectors(t.center,this.origin);let i=ji.dot(this.direction),n=ji.dot(ji)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,n,r){_l.subVectors(e,t),no.subVectors(i,t),Ml.crossVectors(_l,no);let o=this.direction.dot(Ml),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yn.subVectors(this.origin,t);let l=a*this.direction.dot(no.crossVectors(yn,no));if(l<0)return null;let c=a*this.direction.dot(_l.cross(yn));if(c<0||l+c>o)return null;let h=-a*yn.dot(Ml);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class s{constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,v,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,v,g,m)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,v,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),o=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,v=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=v+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d+g*a,e[4]=v*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-v,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=v+f*a,e[1]=f+v*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,v=a*h,g=a*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=v*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*l,f=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sd,t,rd)}lookAt(t,e,i){let n=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),_n.crossVectors(i,ui),_n.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),_n.crossVectors(i,ui)),_n.normalize(),so.crossVectors(ui,_n),n[0]=_n.x,n[4]=so.x,n[8]=ui.x,n[1]=_n.y,n[5]=so.y,n[9]=ui.y,n[2]=_n.z,n[6]=so.z,n[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],v=i[2],g=i[6],m=i[10],p=i[14],_=i[3],w=i[7],x=i[11],S=i[15],T=n[0],R=n[4],P=n[8],y=n[12],M=n[1],C=n[5],k=n[9],U=n[13],H=n[2],W=n[6],z=n[10],Y=n[14],B=n[3],nt=n[7],ht=n[11],mt=n[15];return r[0]=o*T+a*M+l*H+c*B,r[4]=o*R+a*C+l*W+c*nt,r[8]=o*P+a*k+l*z+c*ht,r[12]=o*y+a*U+l*Y+c*mt,r[1]=h*T+u*M+d*H+f*B,r[5]=h*R+u*C+d*W+f*nt,r[9]=h*P+u*k+d*z+f*ht,r[13]=h*y+u*U+d*Y+f*mt,r[2]=v*T+g*M+m*H+p*B,r[6]=v*R+g*C+m*W+p*nt,r[10]=v*P+g*k+m*z+p*ht,r[14]=v*y+g*U+m*Y+p*mt,r[3]=_*T+w*M+x*H+S*B,r[7]=_*R+w*C+x*W+S*nt,r[11]=_*P+w*k+x*z+S*ht,r[15]=_*y+w*U+x*Y+S*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],g=t[7],m=t[11],p=t[15];return v*(+r*l*u-n*c*u-r*a*d+i*c*d+n*a*f-i*l*f)+g*(+e*l*f-e*c*d+r*o*d-n*o*f+n*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-n*a*h-e*l*u+e*a*d+n*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],g=t[13],m=t[14],p=t[15],_=u*m*c-g*d*c+g*l*f-a*m*f-u*l*p+a*d*p,w=v*d*c-h*m*c-v*l*f+o*m*f+h*l*p-o*d*p,x=h*g*c-v*u*c+v*a*f-o*g*f-h*a*p+o*u*p,S=v*u*l-h*g*l-v*a*d+o*g*d+h*a*m-o*u*m,T=e*_+i*w+n*x+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=_*R,t[1]=(g*d*r-u*m*r-g*n*f+i*m*f+u*n*p-i*d*p)*R,t[2]=(a*m*r-g*l*r+g*n*c-i*m*c-a*n*p+i*l*p)*R,t[3]=(u*l*r-a*d*r-u*n*c+i*d*c+a*n*f-i*l*f)*R,t[4]=w*R,t[5]=(h*m*r-v*d*r+v*n*f-e*m*f-h*n*p+e*d*p)*R,t[6]=(v*l*r-o*m*r-v*n*c+e*m*c+o*n*p-e*l*p)*R,t[7]=(o*d*r-h*l*r+h*n*c-e*d*c-o*n*f+e*l*f)*R,t[8]=x*R,t[9]=(v*u*r-h*g*r-v*i*f+e*g*f+h*i*p-e*u*p)*R,t[10]=(o*g*r-v*a*r+v*i*c-e*g*c-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*R,t[12]=S*R,t[13]=(h*g*n-v*u*n+v*i*d-e*g*d-h*i*m+e*u*m)*R,t[14]=(v*a*n-o*g*n-v*i*l+e*g*l+o*i*m-e*a*m)*R,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*d+e*a*d)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,v=r*u,g=o*h,m=o*u,p=a*u,_=l*c,w=l*h,x=l*u,S=i.x,T=i.y,R=i.z;return n[0]=(1-(g+p))*S,n[1]=(f+x)*S,n[2]=(v-w)*S,n[3]=0,n[4]=(f-x)*T,n[5]=(1-(d+p))*T,n[6]=(m+_)*T,n[7]=0,n[8]=(v+w)*R,n[9]=(m-_)*R,n[10]=(1-(d+g))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=Ss.set(n[0],n[1],n[2]).length(),o=Ss.set(n[4],n[5],n[6]).length(),a=Ss.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Ci.copy(this);let c=1/r,h=1/o,u=1/a;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,e.setFromRotationMatrix(Ci),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=Ii,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),v,g;if(l)v=r/(o-r),g=o*r/(o-r);else if(a===Ii)v=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===br)v=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ii,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),v,g;if(l)v=1/(o-r),g=o/(o-r);else if(a===Ii)v=-2/(o-r),g=-(o+r)/(o-r);else if(a===br)v=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ss=new D,Ci=new re,sd=new D(0,0,0),rd=new D(1,1,1),_n=new D,so=new D,ui=new D,Hc=new re,Vc=new Fe,Gi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},od=0,Gc=new D,Es=new Fe,tn=new re,ro=new D,gr=new D,ad=new D,ld=new Fe,Wc=new D(1,0,0),qc=new D(0,1,0),Xc=new D(0,0,1),Zc={type:"added"},cd={type:"removed"},Ts={type:"childadded",child:null},bl={type:"childremoved",child:null},Si=class s extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Gi,i=new Fe,n=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new re},normalMatrix:{value:new Nt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Wc,t)}rotateY(t){return this.rotateOnAxis(qc,t)}rotateZ(t){return this.rotateOnAxis(Xc,t)}translateOnAxis(t,e){return Gc.copy(t).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wc,t)}translateY(t){return this.translateOnAxis(qc,t)}translateZ(t){return this.translateOnAxis(Xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ro.copy(t):ro.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(gr,ro,this.up):tn.lookAt(ro,gr,this.up),this.quaternion.setFromRotationMatrix(tn),n&&(tn.extractRotation(n.matrixWorld),Es.setFromRotationMatrix(tn),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zc),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cd),bl.child=t,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zc),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Si.DEFAULT_UP=new D(0,1,0);Si.DEFAULT_MATRIX_AUTO_UPDATE=!0;Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new D,en=new D,wl=new D,nn=new D,As=new D,Rs=new D,Yc=new D,Sl=new D,El=new D,Tl=new D,Al=new ne,Rl=new ne,Cl=new ne,wn=class s{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Pi.subVectors(t,e),n.cross(Pi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Pi.subVectors(n,e),en.subVectors(i,e),wl.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(en),l=Pi.dot(wl),c=en.dot(en),h=en.dot(wl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,v=(o*h-a*l)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,nn.x),l.addScaledVector(o,nn.y),l.addScaledVector(a,nn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Al.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),Al.fromBufferAttribute(t,e),Rl.fromBufferAttribute(t,i),Cl.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Al,r.x),o.addScaledVector(Rl,r.y),o.addScaledVector(Cl,r.z),o}static isFrontFacing(t,e,i,n){return Pi.subVectors(i,e),en.subVectors(t,e),Pi.cross(en).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),en.subVectors(this.a,this.b),Pi.cross(en).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;As.subVectors(n,i),Rs.subVectors(r,i),Sl.subVectors(t,i);let l=As.dot(Sl),c=Rs.dot(Sl);if(l<=0&&c<=0)return e.copy(i);El.subVectors(t,n);let h=As.dot(El),u=Rs.dot(El);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(As,o);Tl.subVectors(t,r);let f=As.dot(Tl),v=Rs.dot(Tl);if(v>=0&&f<=v)return e.copy(r);let g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(i).addScaledVector(Rs,a);let m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return Yc.subVectors(r,n),a=(u-h)/(u-h+(f-v)),e.copy(n).addScaledVector(Yc,a);let p=1/(m+g+d);return o=g*p,a=d*p,e.copy(i).addScaledVector(As,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mn={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Pl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=jt.workingColorSpace){if(t=ju(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Pl(o,r,t+1/3),this.g=Pl(o,r,t),this.b=Pl(o,r,t-1/3)}return jt.colorSpaceToWorking(this,n),this}setStyle(t,e=fi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fi){let i=Gh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sn(t.r),this.g=sn(t.g),this.b=sn(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fi){return jt.workingToColorSpace($e.copy(this),t),Math.round(Kt($e.r*255,0,255))*65536+Math.round(Kt($e.g*255,0,255))*256+Math.round(Kt($e.b*255,0,255))}getHexString(t=fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace($e.copy(this),e);let i=$e.r,n=$e.g,r=$e.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=fi){jt.workingToColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,n=$e.b;return t!==fi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Mn),this.setHSL(Mn.h+t,Mn.s+e,Mn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mn),t.getHSL(oo);let i=dl(Mn.h,oo.h,e),n=dl(Mn.s,oo.s,e),r=dl(Mn.l,oo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new xt;xt.NAMES=Gh;var hd=0,jn=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=En(),this.name="",this.type="Material",this.blending=Jn,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ks,this.blendDst=Us,this.blendEquation=Tn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Qn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jn&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ks&&(i.blendSrc=this.blendSrc),this.blendDst!==Us&&(i.blendDst=this.blendDst),this.blendEquation!==Tn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ol&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Tr=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new D,ao=new Bt,ud=0,Ee=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ud++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bo,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),n=ue(n,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bo&&(t.usage=this.usage),t}};var Ar=class extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Rr=class extends Ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var pe=class extends Ee{constructor(t,e,i){super(new Float32Array(t),e,i)}},dd=0,bi=new re,Il=new Si,Cs=new D,di=new Hi,vr=new Hi,We=new D,Ne=class s extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ic(t)?Rr:Ar)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Nt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Il.lookAt(t),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(di.min,vr.min),di.expandByPoint(We),We.addVectors(di.max,vr.max),di.expandByPoint(We)):(di.expandByPoint(vr.min),di.expandByPoint(vr.max))}di.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)We.fromBufferAttribute(a,c),l&&(Cs.fromBufferAttribute(t,c),We.add(Cs)),n=Math.max(n,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new D,l[P]=new D;let c=new D,h=new D,u=new D,d=new Bt,f=new Bt,v=new Bt,g=new D,m=new D;function p(P,y,M){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,y),v.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),v.sub(d);let C=1/(f.x*v.y-v.x*f.y);isFinite(C)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(C),a[P].add(g),a[y].add(g),a[M].add(g),l[P].add(m),l[y].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,y=_.length;P<y;++P){let M=_[P],C=M.start,k=M.count;for(let U=C,H=C+k;U<H;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let w=new D,x=new D,S=new D,T=new D;function R(P){S.fromBufferAttribute(n,P),T.copy(S);let y=a[P];w.copy(y),w.sub(S.multiplyScalar(S.dot(y))).normalize(),x.crossVectors(T,y);let C=x.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,C)}for(let P=0,y=_.length;P<y;++P){let M=_[P],C=M.start,k=M.count;for(let U=C,H=C+k;U<H;U+=3)R(t.getX(U+0)),R(t.getX(U+1)),R(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,v=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[v++]=c[f++]}return new Ee(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$c=new re,Yn=new To,lo=new Vi,Kc=new D,co=new D,ho=new D,uo=new D,Ll=new D,fo=new D,Jc=new D,po=new D,Gt=class extends Si{constructor(t=new Ne,e=new Tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ll.fromBufferAttribute(u,t),o?fo.addScaledVector(Ll,h):fo.addScaledVector(Ll.sub(e),h))}e.add(fo)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(lo.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(lo,Kc)===null||Yn.origin.distanceToSquared(Kc)>(t.far-t.near)**2))&&($c.copy(r).invert(),Yn.copy(t.ray).applyMatrix4($c),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){let m=d[v],p=o[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,S=w;x<S;x+=3){let T=a.getX(x),R=a.getX(x+1),P=a.getX(x+2);n=mo(this,p,t,i,c,h,u,T,R,P),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let v=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){let _=a.getX(m),w=a.getX(m+1),x=a.getX(m+2);n=mo(this,o,t,i,c,h,u,_,w,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){let m=d[v],p=o[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,S=w;x<S;x+=3){let T=x,R=x+1,P=x+2;n=mo(this,p,t,i,c,h,u,T,R,P),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){let _=m,w=m+1,x=m+2;n=mo(this,o,t,i,c,h,u,_,w,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function fd(s,t,e,i,n,r,o,a){let l;if(t.side===Oe?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Di,a),l===null)return null;po.copy(a),po.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:s}}function mo(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,co),s.getVertexPosition(l,ho),s.getVertexPosition(c,uo);let h=fd(s,t,e,i,co,ho,uo,Jc);if(h){let u=new D;wn.getBarycoord(Jc,co,ho,uo,u),n&&(h.uv=wn.getInterpolatedAttribute(n,a,l,c,u,new Bt)),r&&(h.uv1=wn.getInterpolatedAttribute(r,a,l,c,u,new Bt)),o&&(h.normal=wn.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};wn.getNormal(co,ho,uo,d.normal),h.face=d,h.barycoord=u}return h}var Hs=class s extends Ne{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,n,o,2),v("x","z","y",1,-1,t,i,-e,n,o,3),v("x","y","z",1,-1,t,e,i,n,r,4),v("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function v(g,m,p,_,w,x,S,T,R,P,y){let M=x/R,C=S/P,k=x/2,U=S/2,H=T/2,W=R+1,z=P+1,Y=0,B=0,nt=new D;for(let ht=0;ht<z;ht++){let mt=ht*C-U;for(let Lt=0;Lt<W;Lt++){let Yt=Lt*M-k;nt[g]=Yt*_,nt[m]=mt*w,nt[p]=H,c.push(nt.x,nt.y,nt.z),nt[g]=0,nt[m]=0,nt[p]=T>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Lt/R),u.push(1-ht/P),Y+=1}}for(let ht=0;ht<P;ht++)for(let mt=0;mt<R;mt++){let Lt=d+mt+W*ht,Yt=d+mt+W*(ht+1),Ft=d+(mt+1)+W*(ht+1),qt=d+(mt+1)+W*ht;l.push(Lt,Yt,qt),l.push(Yt,Ft,qt),B+=6}a.addGroup(f,B,y),f+=B,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Je(s){let t={};for(let e=0;e<s.length;e++){let i=rs(s[e]);for(let n in i)t[n]=i[n]}return t}function pd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function nc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Wh={clone:rs,merge:Je},md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Cr=class extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bn=new D,Qc=new Bt,jc=new Bt,Ce=class extends Cr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bn.x,bn.y).multiplyScalar(-t/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bn.x,bn.y).multiplyScalar(-t/bn.z)}getViewSize(t,e){return this.getViewBounds(t,Qc,jc),e.subVectors(jc,Qc)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ul*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ps=-90,Is=1,An=class extends Si{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ce(Ps,Is,t,e);n.layers=this.layers,this.add(n);let r=new Ce(Ps,Is,t,e);r.layers=this.layers,this.add(r);let o=new Ce(Ps,Is,t,e);o.layers=this.layers,this.add(o);let a=new Ce(Ps,Is,t,e);a.layers=this.layers,this.add(a);let l=new Ce(Ps,Is,t,e);l.layers=this.layers,this.add(l);let c=new Ce(Ps,Is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},ts=class extends ii{constructor(t=[],e=ns,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},an=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ts(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Hs(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Oe,blending:cn});r.uniforms.tEquirect.value=e;let o=new Gt(n,r),a=e.minFilter;return e.minFilter===Ke&&(e.minFilter=Ue),new An(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},Li=class extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}},vd={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vd)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Li;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var pi=class extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bo,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ei=new D,Gs=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.applyMatrix4(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.applyNormalMatrix(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.transformDirection(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),n=ue(n,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Rn=class extends ii{constructor(t=null,e=1,i=1,n,r,o,a,l,c=ai,h=ai,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class extends Ee{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new re,th=new re,go=[],eh=new Hi,xd=new re,xr=new Gt,yr=new Vi,es=class extends Gt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,xd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),eh.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(eh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),yr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(i),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Ls),th.multiplyMatrices(i,Ls),xr.matrixWorld=th,xr.raycast(t,go);for(let o=0,a=go.length;o<a;o++){let l=go[o];l.instanceId=r,l.object=this,e.push(l)}go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rn(new Float32Array(n*this.count),n,this.count,sa,vi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Dl=new D,yd=new D,_d=new Nt,zi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Dl.subVectors(i,e).cross(yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Dl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_d.getNormalMatrix(t),n=this.coplanarPoint(Dl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$n=new Vi,Md=new Bt(.5,.5),vo=new D,Ir=class{constructor(t=new zi,e=new zi,i=new zi,n=new zi,r=new zi,o=new zi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ii,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],v=r[8],g=r[9],m=r[10],p=r[11],_=r[12],w=r[13],x=r[14],S=r[15];if(n[0].setComponents(c-o,f-h,p-v,S-_).normalize(),n[1].setComponents(c+o,f+h,p+v,S+_).normalize(),n[2].setComponents(c+a,f+u,p+g,S+w).normalize(),n[3].setComponents(c-a,f-u,p-g,S-w).normalize(),i)n[4].setComponents(l,d,m,x).normalize(),n[5].setComponents(c-l,f-d,p-m,S-x).normalize();else if(n[4].setComponents(c-l,f-d,p-m,S-x).normalize(),e===Ii)n[5].setComponents(c+l,f+d,p+m,S+x).normalize();else if(e===br)n[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(t){$n.center.set(0,0,0);let e=Md.distanceTo(t.center);return $n.radius=.7071067811865476+e,$n.applyMatrix4(t.matrixWorld),this.intersectsSphere($n)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(vo.x=n.normal.x>0?t.max.x:t.min.x,vo.y=n.normal.y>0?t.max.y:t.min.y,vo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ln=class extends ii{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lr=class extends ii{constructor(t,e,i=Ln,n,r,o,a=ai,l=ai,c,h=Fs,u=1){if(h!==Fs&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Dr=class extends ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var kr=class s extends Ne{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],v=0,g=[],m=i/2,p=0;_(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(f,2));function _(){let x=new D,S=new D,T=0,R=(e-t)/i;for(let P=0;P<=r;P++){let y=[],M=P/r,C=M*(e-t)+t;for(let k=0;k<=n;k++){let U=k/n,H=U*l+a,W=Math.sin(H),z=Math.cos(H);S.x=C*W,S.y=-M*i+m,S.z=C*z,u.push(S.x,S.y,S.z),x.set(W,R,z).normalize(),d.push(x.x,x.y,x.z),f.push(U,1-M),y.push(v++)}g.push(y)}for(let P=0;P<n;P++)for(let y=0;y<r;y++){let M=g[y][P],C=g[y+1][P],k=g[y+1][P+1],U=g[y][P+1];(t>0||y!==0)&&(h.push(M,C,U),T+=3),(e>0||y!==r-1)&&(h.push(C,k,U),T+=3)}c.addGroup(p,T,0),p+=T}function w(x){let S=v,T=new Bt,R=new D,P=0,y=x===!0?t:e,M=x===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),v++;let C=v;for(let k=0;k<=n;k++){let H=k/n*l+a,W=Math.cos(H),z=Math.sin(H);R.x=y*z,R.y=m*M,R.z=y*W,u.push(R.x,R.y,R.z),d.push(0,M,0),T.x=W*.5+.5,T.y=z*.5*M+.5,f.push(T.x,T.y),v++}for(let k=0;k<n;k++){let U=S+k,H=C+k;x===!0?h.push(H,H+1,U):h.push(H+1,H,U),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ao=class s extends Ne{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new D,x=new D,S=new D;for(let T=0;T<e.length;T+=3)f(e[T+0],w),f(e[T+1],x),f(e[T+2],S),l(w,x,S,_)}function l(_,w,x,S){let T=S+1,R=[];for(let P=0;P<=T;P++){R[P]=[];let y=_.clone().lerp(x,P/T),M=w.clone().lerp(x,P/T),C=T-P;for(let k=0;k<=C;k++)k===0&&P===T?R[P][k]=y:R[P][k]=y.clone().lerp(M,k/C)}for(let P=0;P<T;P++)for(let y=0;y<2*(T-P)-1;y++){let M=Math.floor(y/2);y%2===0?(d(R[P][M+1]),d(R[P+1][M]),d(R[P][M])):(d(R[P][M+1]),d(R[P+1][M+1]),d(R[P+1][M]))}}function c(_){let w=new D;for(let x=0;x<r.length;x+=3)w.x=r[x+0],w.y=r[x+1],w.z=r[x+2],w.normalize().multiplyScalar(_),r[x+0]=w.x,r[x+1]=w.y,r[x+2]=w.z}function h(){let _=new D;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let x=m(_)/2/Math.PI+.5,S=p(_)/Math.PI+.5;o.push(x,1-S)}v(),u()}function u(){for(let _=0;_<o.length;_+=6){let w=o[_+0],x=o[_+2],S=o[_+4],T=Math.max(w,x,S),R=Math.min(w,x,S);T>.9&&R<.1&&(w<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,w){let x=_*3;w.x=t[x+0],w.y=t[x+1],w.z=t[x+2]}function v(){let _=new D,w=new D,x=new D,S=new D,T=new Bt,R=new Bt,P=new Bt;for(let y=0,M=0;y<r.length;y+=9,M+=6){_.set(r[y+0],r[y+1],r[y+2]),w.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),T.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),S.copy(_).add(w).add(x).divideScalar(3);let C=m(S);g(T,M+0,_,C),g(R,M+2,w,C),g(P,M+4,x,C)}}function g(_,w,x,S){S<0&&_.x===1&&(o[w]=_.x-1),x.x===0&&x.z===0&&(o[w]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Ro=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new Bt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,n=[],r=[],o=[],a=new D,l=new re;for(let f=0;f<=t;f++){let v=f/t;n[f]=this.getTangentAt(v,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(Kt(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,v))}o[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(Kt(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(n[v],f*v)),o[v].crossVectors(n[v],r[v])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function bd(s,t){let e=1-s;return e*e*t}function wd(s,t){return 2*(1-s)*s*t}function Sd(s,t){return s*s*t}function kl(s,t,e,i){return bd(s,t)+wd(s,e)+Sd(s,i)}var Ur=class extends Ro{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(kl(t,n.x,r.x,o.x),kl(t,n.y,r.y,o.y),kl(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};var Ws=class s extends Ao{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var ni=class s extends Ne{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],v=[],g=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let w=0;w<c;w++){let x=w*u-r;v.push(x,-_,0),g.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let w=_+c*p,x=_+c*(p+1),S=_+1+c*(p+1),T=_+1+c*p;f.push(w,x,T),f.push(x,S,T)}this.setIndex(f),this.setAttribute("position",new pe(v,3)),this.setAttribute("normal",new pe(g,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Wi=class s extends Ne{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,f=[],v=[],g=[],m=[];for(let p=0;p<=i;p++){let _=[],w=p/i,x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let T=S/e;u.x=-t*Math.cos(n+T*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(n+T*r)*Math.sin(o+w*a),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(T+x,1-w),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let w=h[p][_+1],x=h[p][_],S=h[p+1][_],T=h[p+1][_+1];(p!==0||o>0)&&f.push(w,x,T),(p!==i-1||l<Math.PI)&&f.push(x,S,T)}this.setIndex(f),this.setAttribute("position",new pe(v,3)),this.setAttribute("normal",new pe(g,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Co=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Po=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ed(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var is=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Io=class extends is{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nl:r=t,a=2*e-i;break;case Fl:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nl:o=t,l=2*i-e;break;case Fl:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,v=(i-e)/(n-e),g=v*v,m=g*v,p=-d*m+2*d*g-d*v,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*v+1,w=(-1-f)*m+(1.5+f)*g+.5*v,x=f*m-f*g;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+_*o[c+S]+w*o[l+S]+x*o[u+S];return r}},Lo=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Do=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},gi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xo(e,this.TimeBufferType),this.values=xo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xo(t.times,Array),values:xo(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Io(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case Mo:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Ed(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===yo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let v=0;v!==i;++v){let g=e[u+v];if(g!==e[d+v]||g!==e[f+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Mo;var Cn=class extends gi{constructor(t,e,i){super(t,e,i)}};Cn.prototype.ValueTypeName="bool";Cn.prototype.ValueBufferType=Array;Cn.prototype.DefaultInterpolation=_r;Cn.prototype.InterpolantFactoryMethodLinear=void 0;Cn.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends gi{constructor(t,e,i,n){super(t,e,i,n)}};ko.prototype.ValueTypeName="color";var Uo=class extends gi{constructor(t,e,i,n){super(t,e,i,n)}};Uo.prototype.ValueTypeName="number";var No=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Fe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Nr=class extends gi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pn=class extends gi{constructor(t,e,i){super(t,e,i)}};Pn.prototype.ValueTypeName="string";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=_r;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends gi{constructor(t,e,i,n){super(t,e,i,n)}};Fo.prototype.ValueTypeName="vector";var Oo=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],v=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qh=new Oo,zo=class{constructor(t){this.manager=t!==void 0?t:qh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=class extends Cr{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var In=class extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ho=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var sc="\\[\\]\\.:\\/",Td=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",Ad="[^"+sc.replace("\\.","")+"]",Rd=/((?:WC+[\/:])*)/.source.replace("WC",rc),Cd=/(WCOD+)?/.source.replace("WCOD",Ad),Pd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),Id=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),Ld=new RegExp("^"+Rd+Cd+Pd+Id+"$"),Dd=["material","materials","bones","map"],zl=class{constructor(t,e,i){let n=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Td,"")}static parseTrackName(t){let e=Ld.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Dd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=zl;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pg=new Float32Array(1);function oc(s,t,e,i){let n=kd(i);switch(e){case Jl:return s*t;case sa:return s*t/n.components*n.byteLength;case ra:return s*t/n.components*n.byteLength;case jl:return s*t*2/n.components*n.byteLength;case oa:return s*t*2/n.components*n.byteLength;case Ql:return s*t*3/n.components*n.byteLength;case qe:return s*t*4/n.components*n.byteLength;case aa:return s*t*4/n.components*n.byteLength;case zr:case Br:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ca:case ua:return Math.max(s,16)*Math.max(t,8)/4;case la:case ha:return Math.max(s,8)*Math.max(t,8)/2;case da:case fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case va:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case xa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ya:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case _a:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ca:case Pa:case Ia:return Math.ceil(s/4)*Math.ceil(t/4)*16;case La:case Da:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ka:case Ua:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kd(s){switch(s){case Xi:case Zl:return{byteLength:1,components:1};case qs:case Yl:case Xs:return{byteLength:2,components:1};case ia:case na:return{byteLength:2,components:4};case Ln:case ea:case vi:return{byteLength:4,components:1};case $l:case Kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function mu(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Nd(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){let v=u[d],g=u[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){let g=u[f];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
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
#endif`,zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gd=`#ifdef USE_AOMAP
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
#endif`,qd=`#ifdef USE_BATCHING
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
#endif`,Xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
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
#endif`,af=`#define PI 3.141592653589793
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
} // validated`,lf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cf=`vec3 transformedNormal = objectNormal;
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
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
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
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cf=`uniform bool receiveShadow;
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
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,If=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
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
#endif`,Nf=`struct PhysicalMaterial {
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
}`,Ff=`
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zf=`#if defined( USE_POINTS_UV )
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
#endif`,Yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`#ifdef USE_MORPHTARGETS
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
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bp=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,Wp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,Qp=`uniform vec3 diffuse;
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
}`,jp=`#define LAMBERT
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
}`,tm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define PHONG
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
}`,om=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,cm=`#define TOON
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
}`,hm=`#define TOON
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
}`,um=`uniform float size;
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`uniform vec3 color;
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
}`,mm=`uniform float rotation;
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
}`,gm=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Fd,alphahash_pars_fragment:Od,alphamap_fragment:zd,alphamap_pars_fragment:Bd,alphatest_fragment:Hd,alphatest_pars_fragment:Vd,aomap_fragment:Gd,aomap_pars_fragment:Wd,batching_pars_vertex:qd,batching_vertex:Xd,begin_vertex:Zd,beginnormal_vertex:Yd,bsdfs:$d,iridescence_fragment:Kd,bumpmap_pars_fragment:Jd,clipping_planes_fragment:Qd,clipping_planes_pars_fragment:jd,clipping_planes_pars_vertex:tf,clipping_planes_vertex:ef,color_fragment:nf,color_pars_fragment:sf,color_pars_vertex:rf,color_vertex:of,common:af,cube_uv_reflection_fragment:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:uf,emissivemap_fragment:df,emissivemap_pars_fragment:ff,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:vf,envmap_pars_fragment:xf,envmap_pars_vertex:yf,envmap_physical_pars_fragment:Pf,envmap_vertex:_f,fog_vertex:Mf,fog_pars_vertex:bf,fog_fragment:wf,fog_pars_fragment:Sf,gradientmap_pars_fragment:Ef,lightmap_pars_fragment:Tf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:Rf,lights_pars_begin:Cf,lights_toon_fragment:If,lights_toon_pars_fragment:Lf,lights_phong_fragment:Df,lights_phong_pars_fragment:kf,lights_physical_fragment:Uf,lights_physical_pars_fragment:Nf,lights_fragment_begin:Ff,lights_fragment_maps:Of,lights_fragment_end:zf,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:Vf,logdepthbuf_vertex:Gf,map_fragment:Wf,map_pars_fragment:qf,map_particle_fragment:Xf,map_particle_pars_fragment:Zf,metalnessmap_fragment:Yf,metalnessmap_pars_fragment:$f,morphinstance_vertex:Kf,morphcolor_vertex:Jf,morphnormal_vertex:Qf,morphtarget_pars_vertex:jf,morphtarget_vertex:tp,normal_fragment_begin:ep,normal_fragment_maps:ip,normal_pars_fragment:np,normal_pars_vertex:sp,normal_vertex:rp,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:ap,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:hp,opaque_fragment:up,packing:dp,premultiplied_alpha_fragment:fp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:xp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:_p,shadowmap_vertex:Mp,shadowmask_pars_fragment:bp,skinbase_vertex:wp,skinning_pars_vertex:Sp,skinning_vertex:Ep,skinnormal_vertex:Tp,specularmap_fragment:Ap,specularmap_pars_fragment:Rp,tonemapping_fragment:Cp,tonemapping_pars_fragment:Pp,transmission_fragment:Ip,transmission_pars_fragment:Lp,uv_pars_fragment:Dp,uv_pars_vertex:kp,uv_vertex:Up,worldpos_vertex:Np,background_vert:Fp,background_frag:Op,backgroundCube_vert:zp,backgroundCube_frag:Bp,cube_vert:Hp,cube_frag:Vp,depth_vert:Gp,depth_frag:Wp,distanceRGBA_vert:qp,distanceRGBA_frag:Xp,equirect_vert:Zp,equirect_frag:Yp,linedashed_vert:$p,linedashed_frag:Kp,meshbasic_vert:Jp,meshbasic_frag:Qp,meshlambert_vert:jp,meshlambert_frag:tm,meshmatcap_vert:em,meshmatcap_frag:im,meshnormal_vert:nm,meshnormal_frag:sm,meshphong_vert:rm,meshphong_frag:om,meshphysical_vert:am,meshphysical_frag:lm,meshtoon_vert:cm,meshtoon_frag:hm,points_vert:um,points_frag:dm,shadow_vert:fm,shadow_frag:pm,sprite_vert:mm,sprite_frag:gm},at={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Zi={basic:{uniforms:Je([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Je([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new xt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Je([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Je([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Je([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new xt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Je([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Je([at.points,at.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Je([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Je([at.common,at.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Je([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Je([at.sprite,at.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Je([at.common,at.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Je([at.lights,at.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Zi.physical={uniforms:Je([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Na={r:0,b:0,g:0},os=new Gi,vm=new re;function xm(s,t,e,i,n,r,o){let a=new xt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function v(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function g(w){let x=!1,S=v(w);S===null?p(a,l):S&&S.isColor&&(p(S,1),x=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(w,x){let S=v(x);S&&(S.isCubeTexture||S.mapping===Fr)?(h===void 0&&(h=new Gt(new Hs(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:rs(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),os.copy(x.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(os)),h.material.toneMapped=jt.getTransfer(S.colorSpace)!==ce,(u!==S||d!==S.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Gt(new ni(2,2),new Xt({name:"BackgroundMaterial",uniforms:rs(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=jt.getTransfer(S.colorSpace)!==ce,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,x){w.getRGB(Na,nc(s)),i.buffers.color.setClear(Na.r,Na.g,Na.b,x,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:g,addToRenderList:m,dispose:_}}function ym(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(M,C,k,U,H){let W=!1,z=u(U,k,C);r!==z&&(r=z,c(r.object)),W=f(M,U,k,H),W&&v(M,U,k,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(M,C,k,U),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,C,k){let U=k.wireframe===!0,H=i[M.id];H===void 0&&(H={},i[M.id]=H);let W=H[C.id];W===void 0&&(W={},H[C.id]=W);let z=W[U];return z===void 0&&(z=d(l()),W[U]=z),z}function d(M){let C=[],k=[],U=[];for(let H=0;H<e;H++)C[H]=0,k[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:U,object:M,attributes:{},index:null}}function f(M,C,k,U){let H=r.attributes,W=C.attributes,z=0,Y=k.getAttributes();for(let B in Y)if(Y[B].location>=0){let ht=H[B],mt=W[B];if(mt===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),ht===void 0||ht.attribute!==mt||mt&&ht.data!==mt.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function v(M,C,k,U){let H={},W=C.attributes,z=0,Y=k.getAttributes();for(let B in Y)if(Y[B].location>=0){let ht=W[B];ht===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor));let mt={};mt.attribute=ht,ht&&ht.data&&(mt.data=ht.data),H[B]=mt,z++}r.attributes=H,r.attributesNum=z,r.index=U}function g(){let M=r.newAttributes;for(let C=0,k=M.length;C<k;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){let k=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;k[M]=1,U[M]===0&&(s.enableVertexAttribArray(M),U[M]=1),H[M]!==C&&(s.vertexAttribDivisor(M,C),H[M]=C)}function _(){let M=r.newAttributes,C=r.enabledAttributes;for(let k=0,U=C.length;k<U;k++)C[k]!==M[k]&&(s.disableVertexAttribArray(k),C[k]=0)}function w(M,C,k,U,H,W,z){z===!0?s.vertexAttribIPointer(M,C,k,H,W):s.vertexAttribPointer(M,C,k,U,H,W)}function x(M,C,k,U){g();let H=U.attributes,W=k.getAttributes(),z=C.defaultAttributeValues;for(let Y in W){let B=W[Y];if(B.location>=0){let nt=H[Y];if(nt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),nt!==void 0){let ht=nt.normalized,mt=nt.itemSize,Lt=t.get(nt);if(Lt===void 0)continue;let Yt=Lt.buffer,Ft=Lt.type,qt=Lt.bytesPerElement,Z=Ft===s.INT||Ft===s.UNSIGNED_INT||nt.gpuType===ea;if(nt.isInterleavedBufferAttribute){let K=nt.data,ft=K.stride,Pt=nt.offset;if(K.isInstancedInterleavedBuffer){for(let _t=0;_t<B.locationSize;_t++)p(B.location+_t,K.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _t=0;_t<B.locationSize;_t++)m(B.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let _t=0;_t<B.locationSize;_t++)w(B.location+_t,mt/B.locationSize,Ft,ht,ft*qt,(Pt+mt/B.locationSize*_t)*qt,Z)}else{if(nt.isInstancedBufferAttribute){for(let K=0;K<B.locationSize;K++)p(B.location+K,nt.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let K=0;K<B.locationSize;K++)m(B.location+K);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let K=0;K<B.locationSize;K++)w(B.location+K,mt/B.locationSize,Ft,ht,mt*qt,mt/B.locationSize*K*qt,Z)}}else if(z!==void 0){let ht=z[Y];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(B.location,ht);break;case 3:s.vertexAttrib3fv(B.location,ht);break;case 4:s.vertexAttrib4fv(B.location,ht);break;default:s.vertexAttrib1fv(B.location,ht)}}}}_()}function S(){P();for(let M in i){let C=i[M];for(let k in C){let U=C[k];for(let H in U)h(U[H].object),delete U[H];delete C[k]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let k in C){let U=C[k];for(let H in U)h(U[H].object),delete U[H];delete C[k]}delete i[M.id]}function R(M){for(let C in i){let k=i[C];if(k[M.id]===void 0)continue;let U=k[M.id];for(let H in U)h(U[H].object),delete U[H];delete k[M.id]}}function P(){y(),o=!0,r!==n&&(r=n,c(r.object))}function y(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:P,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function _m(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)o(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=h[g]*d[g];e.update(v,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Mm(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(R){return!(R!==qe&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Xi&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==vi&&!P)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=v>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:S,maxSamples:T}}function bm(s){let t=this,e=null,i=0,n=!1,r=!1,o=new zi,a=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||v===null||v.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,w=_*4,x=p.clippingState||null;l.value=x,x=h(v,d,w,f);for(let S=0;S!==w;++S)x[S]=e[S];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,v){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,v!==!0||m===null){let p=f+g*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,x=f;w!==g;++w,x+=4)o.copy(u[w]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function wm(s){let t=new WeakMap;function e(o,a){return a===Qo?o.mapping=ns:a===jo&&(o.mapping=ss),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qo||a===jo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new an(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ks=4,Xh=[.125,.215,.35,.446,.526,.582],cs=20,ac=new Bo,Zh=new xt,lc=null,cc=0,hc=0,uc=!1,ls=(1+Math.sqrt(5))/2,$s=1/ls,Yh=[new D(-ls,$s,0),new D(ls,$s,0),new D(-$s,0,ls),new D($s,0,ls),new D(0,ls,-$s),new D(0,ls,$s),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Sm=new D,za=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=Sm}=r;lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lc,cc,hc),this._renderer.xr.enabled=uc,t.scissorTest=!1,Fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:Xs,format:qe,colorSpace:rn,depthBuffer:!1},n=$h(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$h(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Em(r)),this._blurMaterial=Tm(r,t,e)}return n}_compileMaterial(t){let e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,ac)}_sceneToCubeUV(t,e,i,n,r){let l=new Ce(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Zh),u.toneMapping=hn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let g=new Tr({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),m=new Gt(new Hs,g),p=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,p=!0):(g.color.copy(Zh),p=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):x===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let S=this._cubeSize;Fa(n,x*S,w>2?S:0,S,S),u.setRenderTarget(n),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===ns||t.mapping===ss;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Fa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ac)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yh[(n-r-1)%Yh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Gt(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cs-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):cs;m>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cs}`);let p=[],_=0;for(let R=0;R<cs;++R){let P=R/g,y=Math.exp(-P*P/2);p.push(y),R===0?_+=y:R<m&&(_+=2*y)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=v,d.mipInt.value=w-i;let x=this._sizeLods[n],S=3*x*(n>w-Ks?n-w+Ks:0),T=4*(this._cubeSize-x);Fa(e,S,T,3*x,2*x),l.setRenderTarget(e),l.render(u,ac)}};function Em(s){let t=[],e=[],i=[],n=s,r=s-Ks+1+Xh.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>s-Ks?l=Xh[o-s+Ks-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,g=3,m=2,p=1,_=new Float32Array(g*v*f),w=new Float32Array(m*v*f),x=new Float32Array(p*v*f);for(let T=0;T<f;T++){let R=T%3*2/3-1,P=T>2?0:-1,y=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];_.set(y,g*v*T),w.set(d,m*v*T);let M=[T,T,T,T,T,T];x.set(M,p*v*T)}let S=new Ne;S.setAttribute("position",new Ee(_,g)),S.setAttribute("uv",new Ee(w,m)),S.setAttribute("faceIndex",new Ee(x,p)),t.push(S),n>Ks&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function $h(s,t,e){let i=new wi(s,t,e);return i.texture.mapping=Fr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fa(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Tm(s,t,e){let i=new Float32Array(cs),n=new D(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:cn,depthTest:!1,depthWrite:!1})}function Kh(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:cn,depthTest:!1,depthWrite:!1})}function Jh(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cn,depthTest:!1,depthWrite:!1})}function Mc(){return`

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
	`}function Am(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Qo||l===jo,h=l===ns||l===ss;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new za(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new za(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Rm(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Os("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Cm(s,t,e,i){let n={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete n[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,v=u.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let w=0,x=_.length;w<x;w+=3){let S=_[w+0],T=_[w+1],R=_[w+2];d.push(S,T,T,R,R,S)}}else if(v!==void 0){let _=v.array;g=v.version;for(let w=0,x=_.length/3-1;w<x;w+=3){let S=w+0,T=w+1,R=w+2;d.push(S,T,T,R,R,S)}}else return;let m=new(ic(d)?Rr:Ar)(d,1);m.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Pm(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,v){v!==0&&(s.drawElementsInstanced(i,f,r,d*o,v),e.update(f,i,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,i,1)}function u(d,f,v,g){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,v);let p=0;for(let _=0;_<v;_++)p+=f[_]*g[_];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Im(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Lm(s,t,e){let i=new WeakMap,n=new ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let y=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;f===!0&&(w=1),v===!0&&(w=2),g===!0&&(w=3);let x=a.attributes.position.count*w,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*S*4*u),R=new Sr(T,x,S,u);R.type=vi,R.needsUpdate=!0;let P=w*4;for(let M=0;M<u;M++){let C=m[M],k=p[M],U=_[M],H=x*S*4*M;for(let W=0;W<C.count;W++){let z=W*P;f===!0&&(n.fromBufferAttribute(C,W),T[H+z+0]=n.x,T[H+z+1]=n.y,T[H+z+2]=n.z,T[H+z+3]=0),v===!0&&(n.fromBufferAttribute(k,W),T[H+z+4]=n.x,T[H+z+5]=n.y,T[H+z+6]=n.z,T[H+z+7]=0),g===!0&&(n.fromBufferAttribute(U,W),T[H+z+8]=n.x,T[H+z+9]=n.y,T[H+z+10]=n.z,T[H+z+11]=U.itemSize===4?n.w:1)}}d={count:u,texture:R,size:new Bt(x,S)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let v=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Dm(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var gu=new ii,Qh=new Lr(1,1),vu=new Sr,xu=new Bs,yu=new ts,jh=[],tu=[],eu=new Float32Array(16),iu=new Float32Array(9),nu=new Float32Array(4);function Qs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=jh[n];if(r===void 0&&(r=new Float32Array(n),jh[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ha(s,t){let e=tu[t];e===void 0&&(e=new Int32Array(t),tu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function km(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Um(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function Nm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function Fm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function Om(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,i))return;nu.set(i),s.uniformMatrix2fv(this.addr,!1,nu),Be(e,i)}}function zm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,i))return;iu.set(i),s.uniformMatrix3fv(this.addr,!1,iu),Be(e,i)}}function Bm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,i))return;eu.set(i),s.uniformMatrix4fv(this.addr,!1,eu),Be(e,i)}}function Hm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Vm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function Gm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function Wm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function qm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Xm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function Zm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function Ym(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function $m(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Qh.compareFunction=tc,r=Qh):r=gu,e.setTexture2D(t||r,n)}function Km(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||xu,n)}function Jm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||yu,n)}function Qm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||vu,n)}function jm(s){switch(s){case 5126:return km;case 35664:return Um;case 35665:return Nm;case 35666:return Fm;case 35674:return Om;case 35675:return zm;case 35676:return Bm;case 5124:case 35670:return Hm;case 35667:case 35671:return Vm;case 35668:case 35672:return Gm;case 35669:case 35673:return Wm;case 5125:return qm;case 36294:return Xm;case 36295:return Zm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Qm}}function t0(s,t){s.uniform1fv(this.addr,t)}function e0(s,t){let e=Qs(t,this.size,2);s.uniform2fv(this.addr,e)}function i0(s,t){let e=Qs(t,this.size,3);s.uniform3fv(this.addr,e)}function n0(s,t){let e=Qs(t,this.size,4);s.uniform4fv(this.addr,e)}function s0(s,t){let e=Qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function r0(s,t){let e=Qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function o0(s,t){let e=Qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function a0(s,t){s.uniform1iv(this.addr,t)}function l0(s,t){s.uniform2iv(this.addr,t)}function c0(s,t){s.uniform3iv(this.addr,t)}function h0(s,t){s.uniform4iv(this.addr,t)}function u0(s,t){s.uniform1uiv(this.addr,t)}function d0(s,t){s.uniform2uiv(this.addr,t)}function f0(s,t){s.uniform3uiv(this.addr,t)}function p0(s,t){s.uniform4uiv(this.addr,t)}function m0(s,t,e){let i=this.cache,n=t.length,r=Ha(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||gu,r[o])}function g0(s,t,e){let i=this.cache,n=t.length,r=Ha(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||xu,r[o])}function v0(s,t,e){let i=this.cache,n=t.length,r=Ha(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||yu,r[o])}function x0(s,t,e){let i=this.cache,n=t.length,r=Ha(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||vu,r[o])}function y0(s){switch(s){case 5126:return t0;case 35664:return e0;case 35665:return i0;case 35666:return n0;case 35674:return s0;case 35675:return r0;case 35676:return o0;case 5124:case 35670:return a0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return x0}}var fc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=jm(e.type)}},pc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y0(e.type)}},mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},dc=/(\w+)(\])?(\[|\.)?/g;function su(s,t){s.seq.push(t),s.map[t.id]=t}function _0(s,t,e){let i=s.name,n=i.length;for(dc.lastIndex=0;;){let r=dc.exec(i),o=dc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){su(e,c===void 0?new fc(a,s,t):new pc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new mc(a),su(e,u)),e=u}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);_0(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function ru(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var M0=37297,b0=0;function w0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ou=new Nt;function S0(s){jt._getMatrix(ou,jt.workingColorSpace,s);let t=`mat3( ${ou.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(s)){case Mr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function au(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+w0(s.getShaderSource(t),a)}else return r}function E0(s,t){let e=S0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function T0(s,t){let e;switch(t){case bh:e="Linear";break;case wh:e="Reinhard";break;case Sh:e="Cineon";break;case Eh:e="ACESFilmic";break;case Ah:e="AgX";break;case Rh:e="Neutral";break;case Th:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oa=new D;function A0(){jt.getLuminanceCoefficients(Oa);let s=Oa.x.toFixed(4),t=Oa.y.toFixed(4),e=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function C0(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function P0(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Gr(s){return s!==""}function lu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var I0=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(s){return s.replace(I0,D0)}var L0=new Map;function D0(s,t){let e=Wt[t];if(e===void 0){let i=L0.get(t);if(i!==void 0)e=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return gc(e)}var k0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hu(s){return s.replace(k0,U0)}function U0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function uu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function N0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===sh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function F0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ns:case ss:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ss&&(t="ENVMAP_MODE_REFRACTION"),t}function z0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ql:t="ENVMAP_BLENDING_MULTIPLY";break;case _h:t="ENVMAP_BLENDING_MIX";break;case Mh:t="ENVMAP_BLENDING_ADD";break}return t}function B0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function H0(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=N0(e),c=F0(e),h=O0(e),u=z0(e),d=B0(e),f=R0(e),v=C0(r),g=n.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Gr).join(`
`),p.length>0&&(p+=`
`)):(m=[uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),p=[uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hn?"#define TONE_MAPPING":"",e.toneMapping!==hn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==hn?T0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,E0("linearToOutputTexel",e.outputColorSpace),A0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),o=gc(o),o=lu(o,e),o=cu(o,e),a=gc(a),a=lu(a,e),a=cu(a,e),o=hu(o),a=hu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=_+m+o,x=_+p+a,S=ru(n,n.VERTEX_SHADER,w),T=ru(n,n.FRAGMENT_SHADER,x);n.attachShader(g,S),n.attachShader(g,T),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function R(C){if(s.debug.checkShaderErrors){let k=n.getProgramInfoLog(g)||"",U=n.getShaderInfoLog(S)||"",H=n.getShaderInfoLog(T)||"",W=k.trim(),z=U.trim(),Y=H.trim(),B=!0,nt=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,S,T);else{let ht=au(n,S,"vertex"),mt=au(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+ht+`
`+mt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||Y==="")&&(nt=!1);nt&&(C.diagnostics={runnable:B,programLog:W,vertexShader:{log:z,prefix:m},fragmentShader:{log:Y,prefix:p}})}n.deleteShader(S),n.deleteShader(T),P=new Js(n,g),y=P0(n,g)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(g,M0)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var V0=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xc(t),e.set(t,i)),i}},xc=class{constructor(t){this.id=V0++,this.code=t,this.usedTimes=0}};function G0(s,t,e,i,n,r,o){let a=new Er,l=new vc,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,C,k,U){let H=k.fog,W=U.geometry,z=y.isMeshStandardMaterial?k.environment:null,Y=(y.isMeshStandardMaterial?e:t).get(y.envMap||z),B=Y&&Y.mapping===Fr?Y.image.height:null,nt=v[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let ht=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,mt=ht!==void 0?ht.length:0,Lt=0;W.morphAttributes.position!==void 0&&(Lt=1),W.morphAttributes.normal!==void 0&&(Lt=2),W.morphAttributes.color!==void 0&&(Lt=3);let Yt,Ft,qt,Z;if(nt){let le=Zi[nt];Yt=le.vertexShader,Ft=le.fragmentShader}else Yt=y.vertexShader,Ft=y.fragmentShader,l.update(y),qt=l.getVertexShaderID(y),Z=l.getFragmentShaderID(y);let K=s.getRenderTarget(),ft=s.state.buffers.depth.getReversed(),Pt=U.isInstancedMesh===!0,_t=U.isBatchedMesh===!0,st=!!y.map,De=!!y.matcap,I=!!Y,Qt=!!y.aoMap,At=!!y.lightMap,Tt=!!y.bumpMap,pt=!!y.normalMap,$t=!!y.displacementMap,ot=!!y.emissiveMap,Rt=!!y.metalnessMap,we=!!y.roughnessMap,ye=y.anisotropy>0,A=y.clearcoat>0,b=y.dispersion>0,O=y.iridescence>0,X=y.sheen>0,J=y.transmission>0,q=ye&&!!y.anisotropyMap,bt=A&&!!y.clearcoatMap,it=A&&!!y.clearcoatNormalMap,wt=A&&!!y.clearcoatRoughnessMap,St=O&&!!y.iridescenceMap,tt=O&&!!y.iridescenceThicknessMap,ut=X&&!!y.sheenColorMap,kt=X&&!!y.sheenRoughnessMap,Et=!!y.specularMap,lt=!!y.specularColorMap,Vt=!!y.specularIntensityMap,L=J&&!!y.transmissionMap,et=J&&!!y.thicknessMap,rt=!!y.gradientMap,vt=!!y.alphaMap,Q=y.alphaTest>0,$=!!y.alphaHash,Mt=!!y.extensions,Ht=hn;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ht=s.toneMapping);let fe={shaderID:nt,shaderType:y.type,shaderName:y.name,vertexShader:Yt,fragmentShader:Ft,defines:y.defines,customVertexShaderID:qt,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:_t,batchingColor:_t&&U._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&U.instanceColor!==null,instancingMorph:Pt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:rn,alphaToCoverage:!!y.alphaToCoverage,map:st,matcap:De,envMap:I,envMapMode:I&&Y.mapping,envMapCubeUVHeight:B,aoMap:Qt,lightMap:At,bumpMap:Tt,normalMap:pt,displacementMap:d&&$t,emissiveMap:ot,normalMapObjectSpace:pt&&y.normalMapType===Dh,normalMapTangentSpace:pt&&y.normalMapType===Lh,metalnessMap:Rt,roughnessMap:we,anisotropy:ye,anisotropyMap:q,clearcoat:A,clearcoatMap:bt,clearcoatNormalMap:it,clearcoatRoughnessMap:wt,dispersion:b,iridescence:O,iridescenceMap:St,iridescenceThicknessMap:tt,sheen:X,sheenColorMap:ut,sheenRoughnessMap:kt,specularMap:Et,specularColorMap:lt,specularIntensityMap:Vt,transmission:J,transmissionMap:L,thicknessMap:et,gradientMap:rt,opaque:y.transparent===!1&&y.blending===Jn&&y.alphaToCoverage===!1,alphaMap:vt,alphaTest:Q,alphaHash:$,combine:y.combine,mapUv:st&&g(y.map.channel),aoMapUv:Qt&&g(y.aoMap.channel),lightMapUv:At&&g(y.lightMap.channel),bumpMapUv:Tt&&g(y.bumpMap.channel),normalMapUv:pt&&g(y.normalMap.channel),displacementMapUv:$t&&g(y.displacementMap.channel),emissiveMapUv:ot&&g(y.emissiveMap.channel),metalnessMapUv:Rt&&g(y.metalnessMap.channel),roughnessMapUv:we&&g(y.roughnessMap.channel),anisotropyMapUv:q&&g(y.anisotropyMap.channel),clearcoatMapUv:bt&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:it&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:kt&&g(y.sheenRoughnessMap.channel),specularMapUv:Et&&g(y.specularMap.channel),specularColorMapUv:lt&&g(y.specularColorMap.channel),specularIntensityMapUv:Vt&&g(y.specularIntensityMap.channel),transmissionMapUv:L&&g(y.transmissionMap.channel),thicknessMapUv:et&&g(y.thicknessMap.channel),alphaMapUv:vt&&g(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(pt||ye),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(st||vt),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Lt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ht,decodeVideoTexture:st&&y.map.isVideoTexture===!0&&jt.getTransfer(y.map.colorSpace)===ce,decodeVideoTextureEmissive:ot&&y.emissiveMap.isVideoTexture===!0&&jt.getTransfer(y.emissiveMap.colorSpace)===ce,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Te,flipSided:y.side===Oe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Mt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&y.extensions.multiDraw===!0||_t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)M.push(C),M.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(_(M,y),w(M,y),M.push(s.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function _(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function w(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){let M=v[y.type],C;if(M){let k=Zi[M];C=Wh.clone(k.uniforms)}else C=y.uniforms;return C}function S(y,M){let C;for(let k=0,U=h.length;k<U;k++){let H=h[k];if(H.cacheKey===M){C=H,++C.usedTimes;break}}return C===void 0&&(C=new H0(s,M,y,r),h.push(C)),C}function T(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function R(y){l.remove(y)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:S,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:P}}function W0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function q0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function du(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,v,g,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,d,f,v,g,m){let p=o(u,d,f,v,g,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,v,g,m){let p=o(u,d,f,v,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||q0),i.length>1&&i.sort(d||du),n.length>1&&n.sort(d||du)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function X0(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new fu,s.set(i,[o])):n>=r.length?(o=new fu,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Z0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new xt};break;case"SpotLight":e={position:new D,direction:new D,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Y0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var $0=0;function K0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function J0(s){let t=new Z0,e=Y0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let n=new D,r=new re,o=new re;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,v=0,g=0,m=0,p=0,_=0,w=0,x=0,S=0,T=0,R=0;c.sort(K0);for(let y=0,M=c.length;y<M;y++){let C=c[y],k=C.color,U=C.intensity,H=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=k.r*U,u+=k.g*U,d+=k.b*U;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],U);R++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,B=e.get(C);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=W,i.directionalShadowMatrix[f]=C.shadow.matrix,_++}i.directional[f]=z,f++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(k).multiplyScalar(U),z.distance=H,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[g]=z;let Y=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,Y.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[g]=Y.matrix,C.castShadow){let B=e.get(C);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=W,x++}g++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(k).multiplyScalar(U),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=z,m++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let Y=C.shadow,B=e.get(C);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,B.shadowCameraNear=Y.camera.near,B.shadowCameraFar=Y.camera.far,i.pointShadow[v]=B,i.pointShadowMap[v]=W,i.pointShadowMatrix[v]=C.shadow.matrix,w++}i.point[v]=z,v++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(U),z.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[p]=z,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==v||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==w||P.numSpotShadows!==x||P.numSpotMaps!==S||P.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=x+S-T,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,P.directionalLength=f,P.pointLength=v,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=w,P.numSpotShadows=x,P.numSpotMaps=S,P.numLightProbes=R,i.version=$0++)}function l(c,h){let u=0,d=0,f=0,v=0,g=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let w=c[p];if(w.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),u++}else if(w.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let x=i.rectArea[v];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let x=i.hemi[g];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function pu(s){let t=new J0(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Q0(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new pu(s),t.set(n,[a])):r>=o.length?(a=new pu(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tg=`uniform sampler2D shadow_pass;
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
}`;function eg(s,t,e){let i=new Ir,n=new Bt,r=new Bt,o=new ne,a=new Co({depthPacking:Ih}),l=new Po,c={},h=e.maxTextureSize,u={[Di]:Oe,[Oe]:Di,[Te]:Te},d=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:j0,fragmentShader:tg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let v=new Ne;v.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Gt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hl;let p=this.type;this.render=function(T,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let y=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),k=s.state;k.setBlending(cn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=p!==qi&&this.type===qi,H=p===qi&&this.type!==qi;for(let W=0,z=T.length;W<z;W++){let Y=T[W],B=Y.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let nt=B.getFrameExtents();if(n.multiply(nt),r.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,B.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,B.mapSize.y=r.y)),B.map===null||U===!0||H===!0){let mt=this.type!==qi?{minFilter:ai,magFilter:ai}:{};B.map!==null&&B.map.dispose(),B.map=new wi(n.x,n.y,mt),B.map.texture.name=Y.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();let ht=B.getViewportCount();for(let mt=0;mt<ht;mt++){let Lt=B.getViewport(mt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),k.viewport(o),B.updateMatrices(Y,mt),i=B.getFrustum(),x(R,P,B.camera,Y,this.type)}B.isPointLightShadow!==!0&&this.type===qi&&_(B,P),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(y,M,C)};function _(T,R){let P=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new wi(n.x,n.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(R,null,P,d,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(R,null,P,f,g,null)}function w(T,R,P,y){let M=null,C=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=P.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let k=M.uuid,U=R.uuid,H=c[k];H===void 0&&(H={},c[k]=H);let W=H[U];W===void 0&&(W=M.clone(),H[U]=W,R.addEventListener("dispose",S)),M=W}if(M.visible=R.visible,M.wireframe=R.wireframe,y===qi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=s.properties.get(M);k.light=P}return M}function x(T,R,P,y,M){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===qi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let U=t.update(T),H=T.material;if(Array.isArray(H)){let W=U.groups;for(let z=0,Y=W.length;z<Y;z++){let B=W[z],nt=H[B.materialIndex];if(nt&&nt.visible){let ht=w(T,nt,y,M);T.onBeforeShadow(s,T,R,P,U,ht,B),s.renderBufferDirect(P,null,U,ht,T,B),T.onAfterShadow(s,T,R,P,U,ht,B)}}}else if(H.visible){let W=w(T,H,y,M);T.onBeforeShadow(s,T,R,P,U,W,null),s.renderBufferDirect(P,null,U,W,T,null),T.onAfterShadow(s,T,R,P,U,W,null)}}let k=T.children;for(let U=0,H=k.length;U<H;U++)x(k[U],R,P,y,M)}function S(T){T.target.removeEventListener("dispose",S);for(let P in c){let y=c[P],M=T.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var ig={[qo]:Xo,[Zo]:Ko,[Yo]:Jo,[Qn]:$o,[Xo]:qo,[Ko]:Zo,[Jo]:Yo,[$o]:Qn};function ng(s,t){function e(){let L=!1,et=new ne,rt=null,vt=new ne(0,0,0,0);return{setMask:function(Q){rt!==Q&&!L&&(s.colorMask(Q,Q,Q,Q),rt=Q)},setLocked:function(Q){L=Q},setClear:function(Q,$,Mt,Ht,fe){fe===!0&&(Q*=Ht,$*=Ht,Mt*=Ht),et.set(Q,$,Mt,Ht),vt.equals(et)===!1&&(s.clearColor(Q,$,Mt,Ht),vt.copy(et))},reset:function(){L=!1,rt=null,vt.set(-1,0,0,0)}}}function i(){let L=!1,et=!1,rt=null,vt=null,Q=null;return{setReversed:function($){if(et!==$){let Mt=t.get("EXT_clip_control");$?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),et=$;let Ht=Q;Q=null,this.setClear(Ht)}},getReversed:function(){return et},setTest:function($){$?K(s.DEPTH_TEST):ft(s.DEPTH_TEST)},setMask:function($){rt!==$&&!L&&(s.depthMask($),rt=$)},setFunc:function($){if(et&&($=ig[$]),vt!==$){switch($){case qo:s.depthFunc(s.NEVER);break;case Xo:s.depthFunc(s.ALWAYS);break;case Zo:s.depthFunc(s.LESS);break;case Qn:s.depthFunc(s.LEQUAL);break;case Yo:s.depthFunc(s.EQUAL);break;case $o:s.depthFunc(s.GEQUAL);break;case Ko:s.depthFunc(s.GREATER);break;case Jo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}vt=$}},setLocked:function($){L=$},setClear:function($){Q!==$&&(et&&($=1-$),s.clearDepth($),Q=$)},reset:function(){L=!1,rt=null,vt=null,Q=null,et=!1}}}function n(){let L=!1,et=null,rt=null,vt=null,Q=null,$=null,Mt=null,Ht=null,fe=null;return{setTest:function(le){L||(le?K(s.STENCIL_TEST):ft(s.STENCIL_TEST))},setMask:function(le){et!==le&&!L&&(s.stencilMask(le),et=le)},setFunc:function(le,Ji,Oi){(rt!==le||vt!==Ji||Q!==Oi)&&(s.stencilFunc(le,Ji,Oi),rt=le,vt=Ji,Q=Oi)},setOp:function(le,Ji,Oi){($!==le||Mt!==Ji||Ht!==Oi)&&(s.stencilOp(le,Ji,Oi),$=le,Mt=Ji,Ht=Oi)},setLocked:function(le){L=le},setClear:function(le){fe!==le&&(s.clearStencil(le),fe=le)},reset:function(){L=!1,et=null,rt=null,vt=null,Q=null,$=null,Mt=null,Ht=null,fe=null}}}let r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,_=null,w=null,x=null,S=null,T=null,R=new xt(0,0,0),P=0,y=!1,M=null,C=null,k=null,U=null,H=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=Y>=2);let nt=null,ht={},mt=s.getParameter(s.SCISSOR_BOX),Lt=s.getParameter(s.VIEWPORT),Yt=new ne().fromArray(mt),Ft=new ne().fromArray(Lt);function qt(L,et,rt,vt){let Q=new Uint8Array(4),$=s.createTexture();s.bindTexture(L,$),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Mt=0;Mt<rt;Mt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,vt,0,s.RGBA,s.UNSIGNED_BYTE,Q):s.texImage2D(et+Mt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Q);return $}let Z={};Z[s.TEXTURE_2D]=qt(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=qt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=qt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=qt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(s.DEPTH_TEST),o.setFunc(Qn),Tt(!1),pt(Bl),K(s.CULL_FACE),Qt(cn);function K(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function ft(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Pt(L,et){return u[L]!==et?(s.bindFramebuffer(L,et),u[L]=et,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=et),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=et),!0):!1}function _t(L,et){let rt=f,vt=!1;if(L){rt=d.get(et),rt===void 0&&(rt=[],d.set(et,rt));let Q=L.textures;if(rt.length!==Q.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let $=0,Mt=Q.length;$<Mt;$++)rt[$]=s.COLOR_ATTACHMENT0+$;rt.length=Q.length,vt=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,vt=!0);vt&&s.drawBuffers(rt)}function st(L){return v!==L?(s.useProgram(L),v=L,!0):!1}let De={[Tn]:s.FUNC_ADD,[rh]:s.FUNC_SUBTRACT,[oh]:s.FUNC_REVERSE_SUBTRACT};De[ah]=s.MIN,De[lh]=s.MAX;let I={[Go]:s.ZERO,[Wo]:s.ONE,[ch]:s.SRC_COLOR,[ks]:s.SRC_ALPHA,[mh]:s.SRC_ALPHA_SATURATE,[fh]:s.DST_COLOR,[uh]:s.DST_ALPHA,[hh]:s.ONE_MINUS_SRC_COLOR,[Us]:s.ONE_MINUS_SRC_ALPHA,[ph]:s.ONE_MINUS_DST_COLOR,[dh]:s.ONE_MINUS_DST_ALPHA,[gh]:s.CONSTANT_COLOR,[vh]:s.ONE_MINUS_CONSTANT_COLOR,[xh]:s.CONSTANT_ALPHA,[yh]:s.ONE_MINUS_CONSTANT_ALPHA};function Qt(L,et,rt,vt,Q,$,Mt,Ht,fe,le){if(L===cn){g===!0&&(ft(s.BLEND),g=!1);return}if(g===!1&&(K(s.BLEND),g=!0),L!==Vo){if(L!==m||le!==y){if((p!==Tn||x!==Tn)&&(s.blendEquation(s.FUNC_ADD),p=Tn,x=Tn),le)switch(L){case Jn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vl:s.blendFunc(s.ONE,s.ONE);break;case Gl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Gl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,w=null,S=null,T=null,R.set(0,0,0),P=0,m=L,y=le}return}Q=Q||et,$=$||rt,Mt=Mt||vt,(et!==p||Q!==x)&&(s.blendEquationSeparate(De[et],De[Q]),p=et,x=Q),(rt!==_||vt!==w||$!==S||Mt!==T)&&(s.blendFuncSeparate(I[rt],I[vt],I[$],I[Mt]),_=rt,w=vt,S=$,T=Mt),(Ht.equals(R)===!1||fe!==P)&&(s.blendColor(Ht.r,Ht.g,Ht.b,fe),R.copy(Ht),P=fe),m=L,y=!1}function At(L,et){L.side===Te?ft(s.CULL_FACE):K(s.CULL_FACE);let rt=L.side===Oe;et&&(rt=!rt),Tt(rt),L.blending===Jn&&L.transparent===!1?Qt(cn):Qt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let vt=L.stencilWrite;a.setTest(vt),vt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ot(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(L){M!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),M=L)}function pt(L){L!==ih?(K(s.CULL_FACE),L!==C&&(L===Bl?s.cullFace(s.BACK):L===nh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ft(s.CULL_FACE),C=L}function $t(L){L!==k&&(z&&s.lineWidth(L),k=L)}function ot(L,et,rt){L?(K(s.POLYGON_OFFSET_FILL),(U!==et||H!==rt)&&(s.polygonOffset(et,rt),U=et,H=rt)):ft(s.POLYGON_OFFSET_FILL)}function Rt(L){L?K(s.SCISSOR_TEST):ft(s.SCISSOR_TEST)}function we(L){L===void 0&&(L=s.TEXTURE0+W-1),nt!==L&&(s.activeTexture(L),nt=L)}function ye(L,et,rt){rt===void 0&&(nt===null?rt=s.TEXTURE0+W-1:rt=nt);let vt=ht[rt];vt===void 0&&(vt={type:void 0,texture:void 0},ht[rt]=vt),(vt.type!==L||vt.texture!==et)&&(nt!==rt&&(s.activeTexture(rt),nt=rt),s.bindTexture(L,et||Z[L]),vt.type=L,vt.texture=et)}function A(){let L=ht[nt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{s.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{s.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function it(){try{s.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(){try{s.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{s.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{s.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ut(L){Yt.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Yt.copy(L))}function kt(L){Ft.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Ft.copy(L))}function Et(L,et){let rt=c.get(et);rt===void 0&&(rt=new WeakMap,c.set(et,rt));let vt=rt.get(L);vt===void 0&&(vt=s.getUniformBlockIndex(et,L.name),rt.set(L,vt))}function lt(L,et){let vt=c.get(et).get(L);l.get(et)!==vt&&(s.uniformBlockBinding(et,vt,L.__bindingPointIndex),l.set(et,vt))}function Vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,ht={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,_=null,w=null,x=null,S=null,T=null,R=new xt(0,0,0),P=0,y=!1,M=null,C=null,k=null,U=null,H=null,Yt.set(0,0,s.canvas.width,s.canvas.height),Ft.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ft,bindFramebuffer:Pt,drawBuffers:_t,useProgram:st,setBlending:Qt,setMaterial:At,setFlipSided:Tt,setCullFace:pt,setLineWidth:$t,setPolygonOffset:ot,setScissorTest:Rt,activeTexture:we,bindTexture:ye,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:O,texImage2D:St,texImage3D:tt,updateUBOMapping:Et,uniformBlockBinding:lt,texStorage2D:it,texStorage3D:wt,texSubImage2D:X,texSubImage3D:J,compressedTexSubImage2D:q,compressedTexSubImage3D:bt,scissor:ut,viewport:kt,reset:Vt}}function sg(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,b){return f?new OffscreenCanvas(A,b):wr("canvas")}function g(A,b,O){let X=1,J=ye(A);if((J.width>O||J.height>O)&&(X=O/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(X*J.width),bt=Math.floor(X*J.height);u===void 0&&(u=v(q,bt));let it=b?v(q,bt):u;return it.width=q,it.height=bt,it.getContext("2d").drawImage(A,0,0,q,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+bt+")."),it}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,b,O,X,J=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=b;if(b===s.RED&&(O===s.FLOAT&&(q=s.R32F),O===s.HALF_FLOAT&&(q=s.R16F),O===s.UNSIGNED_BYTE&&(q=s.R8)),b===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.R8UI),O===s.UNSIGNED_SHORT&&(q=s.R16UI),O===s.UNSIGNED_INT&&(q=s.R32UI),O===s.BYTE&&(q=s.R8I),O===s.SHORT&&(q=s.R16I),O===s.INT&&(q=s.R32I)),b===s.RG&&(O===s.FLOAT&&(q=s.RG32F),O===s.HALF_FLOAT&&(q=s.RG16F),O===s.UNSIGNED_BYTE&&(q=s.RG8)),b===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RG8UI),O===s.UNSIGNED_SHORT&&(q=s.RG16UI),O===s.UNSIGNED_INT&&(q=s.RG32UI),O===s.BYTE&&(q=s.RG8I),O===s.SHORT&&(q=s.RG16I),O===s.INT&&(q=s.RG32I)),b===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGB8UI),O===s.UNSIGNED_SHORT&&(q=s.RGB16UI),O===s.UNSIGNED_INT&&(q=s.RGB32UI),O===s.BYTE&&(q=s.RGB8I),O===s.SHORT&&(q=s.RGB16I),O===s.INT&&(q=s.RGB32I)),b===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),O===s.UNSIGNED_INT&&(q=s.RGBA32UI),O===s.BYTE&&(q=s.RGBA8I),O===s.SHORT&&(q=s.RGBA16I),O===s.INT&&(q=s.RGBA32I)),b===s.RGB&&(O===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),b===s.RGBA){let bt=J?Mr:jt.getTransfer(X);O===s.FLOAT&&(q=s.RGBA32F),O===s.HALF_FLOAT&&(q=s.RGBA16F),O===s.UNSIGNED_BYTE&&(q=bt===ce?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(A,b){let O;return A?b===null||b===Ln||b===Zs?O=s.DEPTH24_STENCIL8:b===vi?O=s.DEPTH32F_STENCIL8:b===qs&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ln||b===Zs?O=s.DEPTH_COMPONENT24:b===vi?O=s.DEPTH_COMPONENT32F:b===qs&&(O=s.DEPTH_COMPONENT16),O}function S(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==ai&&A.minFilter!==Ue?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function T(A){let b=A.target;b.removeEventListener("dispose",T),P(b),b.isVideoTexture&&h.delete(b)}function R(A){let b=A.target;b.removeEventListener("dispose",R),M(b)}function P(A){let b=i.get(A);if(b.__webglInit===void 0)return;let O=A.source,X=d.get(O);if(X){let J=X[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(A),Object.keys(X).length===0&&d.delete(O)}i.remove(A)}function y(A){let b=i.get(A);s.deleteTexture(b.__webglTexture);let O=A.source,X=d.get(O);delete X[b.__cacheKey],o.memory.textures--}function M(A){let b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(b.__webglFramebuffer[X]))for(let J=0;J<b.__webglFramebuffer[X].length;J++)s.deleteFramebuffer(b.__webglFramebuffer[X][J]);else s.deleteFramebuffer(b.__webglFramebuffer[X]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[X])}else{if(Array.isArray(b.__webglFramebuffer))for(let X=0;X<b.__webglFramebuffer.length;X++)s.deleteFramebuffer(b.__webglFramebuffer[X]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let X=0;X<b.__webglColorRenderbuffer.length;X++)b.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[X]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let O=A.textures;for(let X=0,J=O.length;X<J;X++){let q=i.get(O[X]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(O[X])}i.remove(A)}let C=0;function k(){C=0}function U(){let A=C;return A>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+n.maxTextures),C+=1,A}function H(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function W(A,b){let O=i.get(A);if(A.isVideoTexture&&Rt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let X=A.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,A,b);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+b)}function z(A,b){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Z(O,A,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+b)}function Y(A,b){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Z(O,A,b);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+b)}function B(A,b){let O=i.get(A);if(A.version>0&&O.__version!==A.version){K(O,A,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+b)}let nt={[Ns]:s.REPEAT,[Sn]:s.CLAMP_TO_EDGE,[_o]:s.MIRRORED_REPEAT},ht={[ai]:s.NEAREST,[Ch]:s.NEAREST_MIPMAP_NEAREST,[Or]:s.NEAREST_MIPMAP_LINEAR,[Ue]:s.LINEAR,[ta]:s.LINEAR_MIPMAP_NEAREST,[Ke]:s.LINEAR_MIPMAP_LINEAR},mt={[kh]:s.NEVER,[Bh]:s.ALWAYS,[Uh]:s.LESS,[tc]:s.LEQUAL,[Nh]:s.EQUAL,[zh]:s.GEQUAL,[Fh]:s.GREATER,[Oh]:s.NOTEQUAL};function Lt(A,b){if(b.type===vi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ue||b.magFilter===ta||b.magFilter===Or||b.magFilter===Ke||b.minFilter===Ue||b.minFilter===ta||b.minFilter===Or||b.minFilter===Ke)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,nt[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,nt[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,nt[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ht[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ht[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,mt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ai||b.minFilter!==Or&&b.minFilter!==Ke||b.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Yt(A,b){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",T));let X=b.source,J=d.get(X);J===void 0&&(J={},d.set(X,J));let q=H(b);if(q!==A.__cacheKey){J[q]===void 0&&(J[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),J[q].usedTimes++;let bt=J[A.__cacheKey];bt!==void 0&&(J[A.__cacheKey].usedTimes--,bt.usedTimes===0&&y(b)),A.__cacheKey=q,A.__webglTexture=J[q].texture}return O}function Ft(A,b,O){return Math.floor(Math.floor(A/O)/b)}function qt(A,b,O,X){let q=A.updateRanges;if(q.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,O,X,b.data);else{q.sort((tt,ut)=>tt.start-ut.start);let bt=0;for(let tt=1;tt<q.length;tt++){let ut=q[bt],kt=q[tt],Et=ut.start+ut.count,lt=Ft(kt.start,b.width,4),Vt=Ft(ut.start,b.width,4);kt.start<=Et+1&&lt===Vt&&Ft(kt.start+kt.count-1,b.width,4)===lt?ut.count=Math.max(ut.count,kt.start+kt.count-ut.start):(++bt,q[bt]=kt)}q.length=bt+1;let it=s.getParameter(s.UNPACK_ROW_LENGTH),wt=s.getParameter(s.UNPACK_SKIP_PIXELS),St=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let tt=0,ut=q.length;tt<ut;tt++){let kt=q[tt],Et=Math.floor(kt.start/4),lt=Math.ceil(kt.count/4),Vt=Et%b.width,L=Math.floor(Et/b.width),et=lt,rt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Vt),s.pixelStorei(s.UNPACK_SKIP_ROWS,L),e.texSubImage2D(s.TEXTURE_2D,0,Vt,L,et,rt,O,X,b.data)}A.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,it),s.pixelStorei(s.UNPACK_SKIP_PIXELS,wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,St)}}function Z(A,b,O){let X=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=s.TEXTURE_3D);let J=Yt(A,b),q=b.source;e.bindTexture(X,A.__webglTexture,s.TEXTURE0+O);let bt=i.get(q);if(q.version!==bt.__version||J===!0){e.activeTexture(s.TEXTURE0+O);let it=jt.getPrimaries(jt.workingColorSpace),wt=b.colorSpace===un?null:jt.getPrimaries(b.colorSpace),St=b.colorSpace===un||it===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let tt=g(b.image,!1,n.maxTextureSize);tt=we(b,tt);let ut=r.convert(b.format,b.colorSpace),kt=r.convert(b.type),Et=w(b.internalFormat,ut,kt,b.colorSpace,b.isVideoTexture);Lt(X,b);let lt,Vt=b.mipmaps,L=b.isVideoTexture!==!0,et=bt.__version===void 0||J===!0,rt=q.dataReady,vt=S(b,tt);if(b.isDepthTexture)Et=x(b.format===Ys,b.type),et&&(L?e.texStorage2D(s.TEXTURE_2D,1,Et,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,Et,tt.width,tt.height,0,ut,kt,null));else if(b.isDataTexture)if(Vt.length>0){L&&et&&e.texStorage2D(s.TEXTURE_2D,vt,Et,Vt[0].width,Vt[0].height);for(let Q=0,$=Vt.length;Q<$;Q++)lt=Vt[Q],L?rt&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,lt.width,lt.height,ut,kt,lt.data):e.texImage2D(s.TEXTURE_2D,Q,Et,lt.width,lt.height,0,ut,kt,lt.data);b.generateMipmaps=!1}else L?(et&&e.texStorage2D(s.TEXTURE_2D,vt,Et,tt.width,tt.height),rt&&qt(b,tt,ut,kt)):e.texImage2D(s.TEXTURE_2D,0,Et,tt.width,tt.height,0,ut,kt,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){L&&et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Et,Vt[0].width,Vt[0].height,tt.depth);for(let Q=0,$=Vt.length;Q<$;Q++)if(lt=Vt[Q],b.format!==qe)if(ut!==null)if(L){if(rt)if(b.layerUpdates.size>0){let Mt=oc(lt.width,lt.height,b.format,b.type);for(let Ht of b.layerUpdates){let fe=lt.data.subarray(Ht*Mt/lt.data.BYTES_PER_ELEMENT,(Ht+1)*Mt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Ht,lt.width,lt.height,1,ut,fe)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,lt.width,lt.height,tt.depth,ut,lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Et,lt.width,lt.height,tt.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?rt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,lt.width,lt.height,tt.depth,ut,kt,lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,Et,lt.width,lt.height,tt.depth,0,ut,kt,lt.data)}else{L&&et&&e.texStorage2D(s.TEXTURE_2D,vt,Et,Vt[0].width,Vt[0].height);for(let Q=0,$=Vt.length;Q<$;Q++)lt=Vt[Q],b.format!==qe?ut!==null?L?rt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,lt.width,lt.height,ut,lt.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,Et,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?rt&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,lt.width,lt.height,ut,kt,lt.data):e.texImage2D(s.TEXTURE_2D,Q,Et,lt.width,lt.height,0,ut,kt,lt.data)}else if(b.isDataArrayTexture)if(L){if(et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Et,tt.width,tt.height,tt.depth),rt)if(b.layerUpdates.size>0){let Q=oc(tt.width,tt.height,b.format,b.type);for(let $ of b.layerUpdates){let Mt=tt.data.subarray($*Q/tt.data.BYTES_PER_ELEMENT,($+1)*Q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,tt.width,tt.height,1,ut,kt,Mt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ut,kt,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Et,tt.width,tt.height,tt.depth,0,ut,kt,tt.data);else if(b.isData3DTexture)L?(et&&e.texStorage3D(s.TEXTURE_3D,vt,Et,tt.width,tt.height,tt.depth),rt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ut,kt,tt.data)):e.texImage3D(s.TEXTURE_3D,0,Et,tt.width,tt.height,tt.depth,0,ut,kt,tt.data);else if(b.isFramebufferTexture){if(et)if(L)e.texStorage2D(s.TEXTURE_2D,vt,Et,tt.width,tt.height);else{let Q=tt.width,$=tt.height;for(let Mt=0;Mt<vt;Mt++)e.texImage2D(s.TEXTURE_2D,Mt,Et,Q,$,0,ut,kt,null),Q>>=1,$>>=1}}else if(Vt.length>0){if(L&&et){let Q=ye(Vt[0]);e.texStorage2D(s.TEXTURE_2D,vt,Et,Q.width,Q.height)}for(let Q=0,$=Vt.length;Q<$;Q++)lt=Vt[Q],L?rt&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,ut,kt,lt):e.texImage2D(s.TEXTURE_2D,Q,Et,ut,kt,lt);b.generateMipmaps=!1}else if(L){if(et){let Q=ye(tt);e.texStorage2D(s.TEXTURE_2D,vt,Et,Q.width,Q.height)}rt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,kt,tt)}else e.texImage2D(s.TEXTURE_2D,0,Et,ut,kt,tt);m(b)&&p(X),bt.__version=q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function K(A,b,O){if(b.image.length!==6)return;let X=Yt(A,b),J=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+O);let q=i.get(J);if(J.version!==q.__version||X===!0){e.activeTexture(s.TEXTURE0+O);let bt=jt.getPrimaries(jt.workingColorSpace),it=b.colorSpace===un?null:jt.getPrimaries(b.colorSpace),wt=b.colorSpace===un||bt===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let St=b.isCompressedTexture||b.image[0].isCompressedTexture,tt=b.image[0]&&b.image[0].isDataTexture,ut=[];for(let $=0;$<6;$++)!St&&!tt?ut[$]=g(b.image[$],!0,n.maxCubemapSize):ut[$]=tt?b.image[$].image:b.image[$],ut[$]=we(b,ut[$]);let kt=ut[0],Et=r.convert(b.format,b.colorSpace),lt=r.convert(b.type),Vt=w(b.internalFormat,Et,lt,b.colorSpace),L=b.isVideoTexture!==!0,et=q.__version===void 0||X===!0,rt=J.dataReady,vt=S(b,kt);Lt(s.TEXTURE_CUBE_MAP,b);let Q;if(St){L&&et&&e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Vt,kt.width,kt.height);for(let $=0;$<6;$++){Q=ut[$].mipmaps;for(let Mt=0;Mt<Q.length;Mt++){let Ht=Q[Mt];b.format!==qe?Et!==null?L?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt,0,0,Ht.width,Ht.height,Et,Ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt,Vt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt,0,0,Ht.width,Ht.height,Et,lt,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt,Vt,Ht.width,Ht.height,0,Et,lt,Ht.data)}}}else{if(Q=b.mipmaps,L&&et){Q.length>0&&vt++;let $=ye(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Vt,$.width,$.height)}for(let $=0;$<6;$++)if(tt){L?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ut[$].width,ut[$].height,Et,lt,ut[$].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Vt,ut[$].width,ut[$].height,0,Et,lt,ut[$].data);for(let Mt=0;Mt<Q.length;Mt++){let fe=Q[Mt].image[$].image;L?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt+1,0,0,fe.width,fe.height,Et,lt,fe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt+1,Vt,fe.width,fe.height,0,Et,lt,fe.data)}}else{L?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Et,lt,ut[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Vt,Et,lt,ut[$]);for(let Mt=0;Mt<Q.length;Mt++){let Ht=Q[Mt];L?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt+1,0,0,Et,lt,Ht.image[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Mt+1,Vt,Et,lt,Ht.image[$])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),q.__version=J.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ft(A,b,O,X,J,q){let bt=r.convert(O.format,O.colorSpace),it=r.convert(O.type),wt=w(O.internalFormat,bt,it,O.colorSpace),St=i.get(b),tt=i.get(O);if(tt.__renderTarget=b,!St.__hasExternalTextures){let ut=Math.max(1,b.width>>q),kt=Math.max(1,b.height>>q);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,q,wt,ut,kt,b.depth,0,bt,it,null):e.texImage2D(J,q,wt,ut,kt,0,bt,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ot(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,J,tt.__webglTexture,0,$t(b)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,J,tt.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(A,b,O){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){let X=b.depthTexture,J=X&&X.isDepthTexture?X.type:null,q=x(b.stencilBuffer,J),bt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=$t(b);ot(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,q,b.width,b.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,q,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,q,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,A)}else{let X=b.textures;for(let J=0;J<X.length;J++){let q=X[J],bt=r.convert(q.format,q.colorSpace),it=r.convert(q.type),wt=w(q.internalFormat,bt,it,q.colorSpace),St=$t(b);O&&ot(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,St,wt,b.width,b.height):ot(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St,wt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,wt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _t(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(b.depthTexture);X.__renderTarget=b,(!X.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);let J=X.__webglTexture,q=$t(b);if(b.depthTexture.format===Fs)ot(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(b.depthTexture.format===Ys)ot(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function st(A){let b=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let X=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=X}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let X=A.texture.mipmaps;X&&X.length>0?_t(b.__webglFramebuffer[0],A):_t(b.__webglFramebuffer,A)}else if(O){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=s.createRenderbuffer(),Pt(b.__webglDepthbuffer[X],A,!1);else{let J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,q)}}else{let X=A.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Pt(b.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,q)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function De(A,b,O){let X=i.get(A);b!==void 0&&ft(X.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&st(A)}function I(A){let b=A.texture,O=i.get(A),X=i.get(b);A.addEventListener("dispose",R);let J=A.textures,q=A.isWebGLCubeRenderTarget===!0,bt=J.length>1;if(bt||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=b.version,o.memory.textures++),q){O.__webglFramebuffer=[];for(let it=0;it<6;it++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[it]=[];for(let wt=0;wt<b.mipmaps.length;wt++)O.__webglFramebuffer[it][wt]=s.createFramebuffer()}else O.__webglFramebuffer[it]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let it=0;it<b.mipmaps.length;it++)O.__webglFramebuffer[it]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(bt)for(let it=0,wt=J.length;it<wt;it++){let St=i.get(J[it]);St.__webglTexture===void 0&&(St.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&ot(A)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let it=0;it<J.length;it++){let wt=J[it];O.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[it]);let St=r.convert(wt.format,wt.colorSpace),tt=r.convert(wt.type),ut=w(wt.internalFormat,St,tt,wt.colorSpace,A.isXRRenderTarget===!0),kt=$t(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,ut,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,O.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),Pt(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),Lt(s.TEXTURE_CUBE_MAP,b);for(let it=0;it<6;it++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)ft(O.__webglFramebuffer[it][wt],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt);else ft(O.__webglFramebuffer[it],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let it=0,wt=J.length;it<wt;it++){let St=J[it],tt=i.get(St),ut=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,tt.__webglTexture),Lt(ut,St),ft(O.__webglFramebuffer,A,St,s.COLOR_ATTACHMENT0+it,ut,0),m(St)&&p(ut)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(it=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,X.__webglTexture),Lt(it,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)ft(O.__webglFramebuffer[wt],A,b,s.COLOR_ATTACHMENT0,it,wt);else ft(O.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,it,0);m(b)&&p(it),e.unbindTexture()}A.depthBuffer&&st(A)}function Qt(A){let b=A.textures;for(let O=0,X=b.length;O<X;O++){let J=b[O];if(m(J)){let q=_(A),bt=i.get(J).__webglTexture;e.bindTexture(q,bt),p(q),e.unbindTexture()}}}let At=[],Tt=[];function pt(A){if(A.samples>0){if(ot(A)===!1){let b=A.textures,O=A.width,X=A.height,J=s.COLOR_BUFFER_BIT,q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=i.get(A),it=b.length>1;if(it)for(let St=0;St<b.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);let wt=A.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let St=0;St<b.length;St++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let tt=i.get(b[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,tt,0)}s.blitFramebuffer(0,0,O,X,0,0,O,X,J,s.NEAREST),l===!0&&(At.length=0,Tt.length=0,At.push(s.COLOR_ATTACHMENT0+St),A.depthBuffer&&A.resolveDepthBuffer===!1&&(At.push(q),Tt.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Tt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let St=0;St<b.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let tt=i.get(b[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,tt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function $t(A){return Math.min(n.maxSamples,A.samples)}function ot(A){let b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function we(A,b){let O=A.colorSpace,X=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==rn&&O!==un&&(jt.getTransfer(O)===ce?(X!==qe||J!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function ye(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=k,this.setTexture2D=W,this.setTexture2DArray=z,this.setTexture3D=Y,this.setTextureCube=B,this.rebindTextures=De,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ot}function rg(s,t){function e(i,n=un){let r,o=jt.getTransfer(n);if(i===Xi)return s.UNSIGNED_BYTE;if(i===ia)return s.UNSIGNED_SHORT_4_4_4_4;if(i===na)return s.UNSIGNED_SHORT_5_5_5_1;if(i===$l)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Kl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zl)return s.BYTE;if(i===Yl)return s.SHORT;if(i===qs)return s.UNSIGNED_SHORT;if(i===ea)return s.INT;if(i===Ln)return s.UNSIGNED_INT;if(i===vi)return s.FLOAT;if(i===Xs)return s.HALF_FLOAT;if(i===Jl)return s.ALPHA;if(i===Ql)return s.RGB;if(i===qe)return s.RGBA;if(i===Fs)return s.DEPTH_COMPONENT;if(i===Ys)return s.DEPTH_STENCIL;if(i===sa)return s.RED;if(i===ra)return s.RED_INTEGER;if(i===jl)return s.RG;if(i===oa)return s.RG_INTEGER;if(i===aa)return s.RGBA_INTEGER;if(i===zr||i===Br||i===Hr||i===Vr)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===la||i===ca||i===ha||i===ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===la)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===da||i===fa||i===pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===da||i===fa)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ma||i===ga||i===va||i===xa||i===ya||i===_a||i===Ma||i===ba||i===wa||i===Sa||i===Ea||i===Ta||i===Aa||i===Ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ma)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ga)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===va)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ya)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_a)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ma)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ba)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ea)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ta)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Aa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ra)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ca||i===Pa||i===Ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ca)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===La||i===Da||i===ka||i===Ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===La)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ag=`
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

}`,yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xt({vertexShader:og,fragmentShader:ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends on{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null,g=typeof XRWebGLBinding<"u",m=new yc,p={},_=e.getContextAttributes(),w=null,x=null,S=[],T=[],R=new Bt,P=null,y=new Ce;y.viewport=new ne;let M=new Ce;M.viewport=new ne;let C=[y,M],k=new Ho,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=S[Z];return K===void 0&&(K=new Vs,S[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=S[Z];return K===void 0&&(K=new Vs,S[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=S[Z];return K===void 0&&(K=new Vs,S[Z]=K),K.getHandSpace()};function W(Z){let K=T.indexOf(Z.inputSource);if(K===-1)return;let ft=S[K];ft!==void 0&&(ft.update(Z.inputSource,Z.frame,c||o),ft.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<S.length;Z++){let K=T[Z];K!==null&&(T[Z]=null,S[Z].disconnect(K))}U=null,H=null,m.reset();for(let Z in p)delete p[Z];t.setRenderTarget(w),f=null,d=null,u=null,n=null,x=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return v},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",z),n.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Pt=null,_t=null;_.depth&&(_t=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=_.stencil?Ys:Fs,Pt=_.stencil?Zs:Ln);let st={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(st),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new wi(d.textureWidth,d.textureHeight,{format:qe,type:Xi,depthTexture:new Lr(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,ft),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new wi(f.framebufferWidth,f.framebufferHeight,{format:qe,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),qt.setContext(n),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(Z){for(let K=0;K<Z.removed.length;K++){let ft=Z.removed[K],Pt=T.indexOf(ft);Pt>=0&&(T[Pt]=null,S[Pt].disconnect(ft))}for(let K=0;K<Z.added.length;K++){let ft=Z.added[K],Pt=T.indexOf(ft);if(Pt===-1){for(let st=0;st<S.length;st++)if(st>=T.length){T.push(ft),Pt=st;break}else if(T[st]===null){T[st]=ft,Pt=st;break}if(Pt===-1)break}let _t=S[Pt];_t&&_t.connect(ft)}}let B=new D,nt=new D;function ht(Z,K,ft){B.setFromMatrixPosition(K.matrixWorld),nt.setFromMatrixPosition(ft.matrixWorld);let Pt=B.distanceTo(nt),_t=K.projectionMatrix.elements,st=ft.projectionMatrix.elements,De=_t[14]/(_t[10]-1),I=_t[14]/(_t[10]+1),Qt=(_t[9]+1)/_t[5],At=(_t[9]-1)/_t[5],Tt=(_t[8]-1)/_t[0],pt=(st[8]+1)/st[0],$t=De*Tt,ot=De*pt,Rt=Pt/(-Tt+pt),we=Rt*-Tt;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(we),Z.translateZ(Rt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),_t[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ye=De+Rt,A=I+Rt,b=$t-we,O=ot+(Pt-we),X=Qt*I/A*ye,J=At*I/A*ye;Z.projectionMatrix.makePerspective(b,O,X,J,ye,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function mt(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let K=Z.near,ft=Z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),k.near=M.near=y.near=K,k.far=M.far=y.far=ft,(U!==k.near||H!==k.far)&&(n.updateRenderState({depthNear:k.near,depthFar:k.far}),U=k.near,H=k.far),k.layers.mask=Z.layers.mask|6,y.layers.mask=k.layers.mask&3,M.layers.mask=k.layers.mask&5;let Pt=Z.parent,_t=k.cameras;mt(k,Pt);for(let st=0;st<_t.length;st++)mt(_t[st],Pt);_t.length===2?ht(k,y,M):k.projectionMatrix.copy(y.projectionMatrix),Lt(Z,k,Pt)};function Lt(Z,K,ft){ft===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(ft.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=wo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Z){return p[Z]};let Yt=null;function Ft(Z,K){if(h=K.getViewerPose(c||o),v=K,h!==null){let ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Pt=!1;ft.length!==k.cameras.length&&(k.cameras.length=0,Pt=!0);for(let I=0;I<ft.length;I++){let Qt=ft[I],At=null;if(f!==null)At=f.getViewport(Qt);else{let pt=u.getViewSubImage(d,Qt);At=pt.viewport,I===0&&(t.setRenderTargetTextures(x,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(x))}let Tt=C[I];Tt===void 0&&(Tt=new Ce,Tt.layers.enable(I),Tt.viewport=new ne,C[I]=Tt),Tt.matrix.fromArray(Qt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(Qt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(At.x,At.y,At.width,At.height),I===0&&(k.matrix.copy(Tt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Pt===!0&&k.cameras.push(Tt)}let _t=n.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let I=u.getDepthInformation(ft[0]);I&&I.isValid&&I.texture&&m.init(I,n.renderState)}if(_t&&_t.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let I=0;I<ft.length;I++){let Qt=ft[I].camera;if(Qt){let At=p[Qt];At||(At=new Dr,p[Qt]=At);let Tt=u.getCameraImage(Qt);At.sourceTexture=Tt}}}}for(let ft=0;ft<S.length;ft++){let Pt=T[ft],_t=S[ft];Pt!==null&&_t!==void 0&&_t.update(Pt,K,c||o)}Yt&&Yt(Z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),v=null}let qt=new mu;qt.setAnimationLoop(Ft),this.setAnimationLoop=function(Z){Yt=Z},this.dispose=function(){}}},as=new Gi,lg=new re;function cg(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,nc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,_,w,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Oe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Oe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),w=_.envMap,x=_.envMapRotation;w&&(m.envMap.value=w,as.copy(x),as.x*=-1,as.y*=-1,as.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),m.envMapRotation.value.setFromMatrix4(lg.makeRotationFromEuler(as)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function hg(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){let x=w.program;i.uniformBlockBinding(_,x)}function c(_,w){let x=n[_.id];x===void 0&&(v(_),x=h(_),n[_.id]=x,_.addEventListener("dispose",m));let S=w.program;i.updateUBOMapping(_,S);let T=t.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){let w=u();_.__bindingPointIndex=w;let x=s.createBuffer(),S=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,S,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let w=n[_.id],x=_.uniforms,S=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let T=0,R=x.length;T<R;T++){let P=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,M=P.length;y<M;y++){let C=P[y];if(f(C,T,y,S)===!0){let k=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],H=0;for(let W=0;W<U.length;W++){let z=U[W],Y=g(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,k+H,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,H),H+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,w,x,S){let T=_.value,R=w+"_"+x;if(S[R]===void 0)return typeof T=="number"||typeof T=="boolean"?S[R]=T:S[R]=T.clone(),!0;{let P=S[R];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return S[R]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function v(_){let w=_.uniforms,x=0,S=16;for(let R=0,P=w.length;R<P;R++){let y=Array.isArray(w[R])?w[R]:[w[R]];for(let M=0,C=y.length;M<C;M++){let k=y[M],U=Array.isArray(k.value)?k.value:[k.value];for(let H=0,W=U.length;H<W;H++){let z=U[H],Y=g(z),B=x%S,nt=B%Y.boundary,ht=B+nt;x+=nt,ht!==0&&S-ht<Y.storage&&(x+=S-ht),k.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=Y.storage}}}let T=x%S;return T>0&&(x+=S-T),_.__size=x,_.__cache={},this}function g(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),w}function m(_){let w=_.target;w.removeEventListener("dispose",m);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function p(){for(let _ in n)s.deleteBuffer(n[_]);o=[],n={},r={}}return{bind:l,update:c,dispose:p}}var Ba=class{constructor(t={}){let{canvas:e=Hh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let v=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,_=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,S=!1;this._outputColorSpace=fi;let T=0,R=0,P=null,y=-1,M=null,C=new ne,k=new ne,U=null,H=new xt(0),W=0,z=e.width,Y=e.height,B=1,nt=null,ht=null,mt=new ne(0,0,z,Y),Lt=new ne(0,0,z,Y),Yt=!1,Ft=new Ir,qt=!1,Z=!1,K=new re,ft=new D,Pt=new ne,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function De(){return P===null?B:1}let I=i;function Qt(E,N){return e.getContext(E,N)}try{let E={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),I===null){let N="webgl2";if(I=Qt(N,E),I===null)throw Qt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let At,Tt,pt,$t,ot,Rt,we,ye,A,b,O,X,J,q,bt,it,wt,St,tt,ut,kt,Et,lt,Vt;function L(){At=new Rm(I),At.init(),Et=new rg(I,At),Tt=new Mm(I,At,t,Et),pt=new ng(I,At),Tt.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),$t=new Im(I),ot=new W0,Rt=new sg(I,At,pt,ot,Tt,Et,$t),we=new wm(x),ye=new Am(x),A=new Nd(I),lt=new ym(I,A),b=new Cm(I,A,$t,lt),O=new Dm(I,b,A,$t),tt=new Lm(I,Tt,Rt),it=new bm(ot),X=new G0(x,we,ye,At,Tt,lt,it),J=new cg(x,ot),q=new X0,bt=new Q0(At),St=new xm(x,we,ye,pt,O,f,l),wt=new eg(x,O,Tt),Vt=new hg(I,$t,Tt,pt),ut=new _m(I,At,$t),kt=new Pm(I,At,$t),$t.programs=X.programs,x.capabilities=Tt,x.extensions=At,x.properties=ot,x.renderLists=q,x.shadowMap=wt,x.state=pt,x.info=$t}L();let et=new _c(x,I);this.xr=et,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=At.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=At.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(z,Y,!1))},this.getSize=function(E){return E.set(z,Y)},this.setSize=function(E,N,V=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,Y=N,e.width=Math.floor(E*B),e.height=Math.floor(N*B),V===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(z*B,Y*B).floor()},this.setDrawingBufferSize=function(E,N,V){z=E,Y=N,B=V,e.width=Math.floor(E*V),e.height=Math.floor(N*V),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(mt)},this.setViewport=function(E,N,V,G){E.isVector4?mt.set(E.x,E.y,E.z,E.w):mt.set(E,N,V,G),pt.viewport(C.copy(mt).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(Lt)},this.setScissor=function(E,N,V,G){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,N,V,G),pt.scissor(k.copy(Lt).multiplyScalar(B).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(E){pt.setScissorTest(Yt=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){ht=E},this.getClearColor=function(E){return E.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,V=!0){let G=0;if(E){let F=!1;if(P!==null){let j=P.texture.format;F=j===aa||j===oa||j===ra}if(F){let j=P.texture.type,ct=j===Xi||j===Ln||j===qs||j===Zs||j===ia||j===na,yt=St.getClearColor(),gt=St.getClearAlpha(),Dt=yt.r,Ut=yt.g,Ct=yt.b;ct?(v[0]=Dt,v[1]=Ut,v[2]=Ct,v[3]=gt,I.clearBufferuiv(I.COLOR,0,v)):(g[0]=Dt,g[1]=Ut,g[2]=Ct,g[3]=gt,I.clearBufferiv(I.COLOR,0,g))}else G|=I.COLOR_BUFFER_BIT}N&&(G|=I.DEPTH_BUFFER_BIT),V&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),St.dispose(),q.dispose(),bt.dispose(),ot.dispose(),we.dispose(),ye.dispose(),O.dispose(),lt.dispose(),Vt.dispose(),X.dispose(),et.dispose(),et.removeEventListener("sessionstart",Oi),et.removeEventListener("sessionend",Ic),Wn.stop()};function rt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=$t.autoReset,N=wt.enabled,V=wt.autoUpdate,G=wt.needsUpdate,F=wt.type;L(),$t.autoReset=E,wt.enabled=N,wt.autoUpdate=V,wt.needsUpdate=G,wt.type=F}function Q(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $(E){let N=E.target;N.removeEventListener("dispose",$),Mt(N)}function Mt(E){Ht(E),ot.remove(E)}function Ht(E){let N=ot.get(E).programs;N!==void 0&&(N.forEach(function(V){X.releaseProgram(V)}),E.isShaderMaterial&&X.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,V,G,F,j){N===null&&(N=_t);let ct=F.isMesh&&F.matrixWorld.determinant()<0,yt=Zu(E,N,V,G,F);pt.setMaterial(G,ct);let gt=V.index,Dt=1;if(G.wireframe===!0){if(gt=b.getWireframeAttribute(V),gt===void 0)return;Dt=2}let Ut=V.drawRange,Ct=V.attributes.position,Jt=Ut.start*Dt,he=(Ut.start+Ut.count)*Dt;j!==null&&(Jt=Math.max(Jt,j.start*Dt),he=Math.min(he,(j.start+j.count)*Dt)),gt!==null?(Jt=Math.max(Jt,0),he=Math.min(he,gt.count)):Ct!=null&&(Jt=Math.max(Jt,0),he=Math.min(he,Ct.count));let Se=he-Jt;if(Se<0||Se===1/0)return;lt.setup(F,G,yt,V,gt);let me,de=ut;if(gt!==null&&(me=A.get(gt),de=kt,de.setIndex(me)),F.isMesh)G.wireframe===!0?(pt.setLineWidth(G.wireframeLinewidth*De()),de.setMode(I.LINES)):de.setMode(I.TRIANGLES);else if(F.isLine){let It=G.linewidth;It===void 0&&(It=1),pt.setLineWidth(It*De()),F.isLineSegments?de.setMode(I.LINES):F.isLineLoop?de.setMode(I.LINE_LOOP):de.setMode(I.LINE_STRIP)}else F.isPoints?de.setMode(I.POINTS):F.isSprite&&de.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Os("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))de.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let It=F._multiDrawStarts,_e=F._multiDrawCounts,ie=F._multiDrawCount,ci=gt?A.get(gt).bytesPerElement:1,ys=ot.get(G).currentProgram.getUniforms();for(let hi=0;hi<ie;hi++)ys.setValue(I,"_gl_DrawID",hi),de.render(It[hi]/ci,_e[hi])}else if(F.isInstancedMesh)de.renderInstances(Jt,Se,F.count);else if(V.isInstancedBufferGeometry){let It=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,_e=Math.min(V.instanceCount,It);de.renderInstances(Jt,Se,_e)}else de.render(Jt,Se)};function fe(E,N,V){E.transparent===!0&&E.side===Te&&E.forceSinglePass===!1?(E.side=Oe,E.needsUpdate=!0,Qr(E,N,V),E.side=Di,E.needsUpdate=!0,Qr(E,N,V),E.side=Te):Qr(E,N,V)}this.compile=function(E,N,V=null){V===null&&(V=E),p=bt.get(V),p.init(N),w.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==V&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let G=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let j=F.material;if(j)if(Array.isArray(j))for(let ct=0;ct<j.length;ct++){let yt=j[ct];fe(yt,V,F),G.add(yt)}else fe(j,V,F),G.add(j)}),p=w.pop(),G},this.compileAsync=function(E,N,V=null){let G=this.compile(E,N,V);return new Promise(F=>{function j(){if(G.forEach(function(ct){ot.get(ct).currentProgram.isReady()&&G.delete(ct)}),G.size===0){F(E);return}setTimeout(j,10)}At.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let le=null;function Ji(E){le&&le(E)}function Oi(){Wn.stop()}function Ic(){Wn.start()}let Wn=new mu;Wn.setAnimationLoop(Ji),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(E){le=E,et.setAnimationLoop(E),E===null?Wn.stop():Wn.start()},et.addEventListener("sessionstart",Oi),et.addEventListener("sessionend",Ic),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(N),N=et.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,N,P),p=bt.get(E,w.length),p.init(N),w.push(p),K.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ft.setFromProjectionMatrix(K,Ii,N.reversedDepth),Z=this.localClippingEnabled,qt=it.init(this.clippingPlanes,Z),m=q.get(E,_.length),m.init(),_.push(m),et.enabled===!0&&et.isPresenting===!0){let j=x.xr.getDepthSensingMesh();j!==null&&cl(j,N,-1/0,x.sortObjects)}cl(E,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(nt,ht),st=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,st&&St.addToRenderList(m,E),this.info.render.frame++,qt===!0&&it.beginShadows();let V=p.state.shadowsArray;wt.render(V,E,N),qt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let j=N.cameras;if(F.length>0)for(let ct=0,yt=j.length;ct<yt;ct++){let gt=j[ct];Dc(G,F,E,gt)}st&&St.render(E);for(let ct=0,yt=j.length;ct<yt;ct++){let gt=j[ct];Lc(m,E,gt,gt.viewport)}}else F.length>0&&Dc(G,F,E,N),st&&St.render(E),Lc(m,E,N);P!==null&&R===0&&(Rt.updateMultisampleRenderTarget(P),Rt.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(x,E,N),lt.resetDefaultState(),y=-1,M=null,w.pop(),w.length>0?(p=w[w.length-1],qt===!0&&it.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function cl(E,N,V,G){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ft.intersectsSprite(E)){G&&Pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(K);let ct=O.update(E),yt=E.material;yt.visible&&m.push(E,ct,yt,V,Pt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ft.intersectsObject(E))){let ct=O.update(E),yt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pt.copy(E.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Pt.copy(ct.boundingSphere.center)),Pt.applyMatrix4(E.matrixWorld).applyMatrix4(K)),Array.isArray(yt)){let gt=ct.groups;for(let Dt=0,Ut=gt.length;Dt<Ut;Dt++){let Ct=gt[Dt],Jt=yt[Ct.materialIndex];Jt&&Jt.visible&&m.push(E,ct,Jt,V,Pt.z,Ct)}}else yt.visible&&m.push(E,ct,yt,V,Pt.z,null)}}let j=E.children;for(let ct=0,yt=j.length;ct<yt;ct++)cl(j[ct],N,V,G)}function Lc(E,N,V,G){let F=E.opaque,j=E.transmissive,ct=E.transparent;p.setupLightsView(V),qt===!0&&it.setGlobalState(x.clippingPlanes,V),G&&pt.viewport(C.copy(G)),F.length>0&&Jr(F,N,V),j.length>0&&Jr(j,N,V),ct.length>0&&Jr(ct,N,V),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Dc(E,N,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new wi(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?Xs:Xi,minFilter:Ke,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let j=p.state.transmissionRenderTarget[G.id],ct=G.viewport||C;j.setSize(ct.z*x.transmissionResolutionScale,ct.w*x.transmissionResolutionScale);let yt=x.getRenderTarget(),gt=x.getActiveCubeFace(),Dt=x.getActiveMipmapLevel();x.setRenderTarget(j),x.getClearColor(H),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),st&&St.render(V);let Ut=x.toneMapping;x.toneMapping=hn;let Ct=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),qt===!0&&it.setGlobalState(x.clippingPlanes,G),Jr(E,V,G),Rt.updateMultisampleRenderTarget(j),Rt.updateRenderTargetMipmap(j),At.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let he=0,Se=N.length;he<Se;he++){let me=N[he],de=me.object,It=me.geometry,_e=me.material,ie=me.group;if(_e.side===Te&&de.layers.test(G.layers)){let ci=_e.side;_e.side=Oe,_e.needsUpdate=!0,kc(de,V,G,It,_e,ie),_e.side=ci,_e.needsUpdate=!0,Jt=!0}}Jt===!0&&(Rt.updateMultisampleRenderTarget(j),Rt.updateRenderTargetMipmap(j))}x.setRenderTarget(yt,gt,Dt),x.setClearColor(H,W),Ct!==void 0&&(G.viewport=Ct),x.toneMapping=Ut}function Jr(E,N,V){let G=N.isScene===!0?N.overrideMaterial:null;for(let F=0,j=E.length;F<j;F++){let ct=E[F],yt=ct.object,gt=ct.geometry,Dt=ct.group,Ut=ct.material;Ut.allowOverride===!0&&G!==null&&(Ut=G),yt.layers.test(V.layers)&&kc(yt,N,V,gt,Ut,Dt)}}function kc(E,N,V,G,F,j){E.onBeforeRender(x,N,V,G,F,j),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(x,N,V,G,E,j),F.transparent===!0&&F.side===Te&&F.forceSinglePass===!1?(F.side=Oe,F.needsUpdate=!0,x.renderBufferDirect(V,N,G,F,E,j),F.side=Di,F.needsUpdate=!0,x.renderBufferDirect(V,N,G,F,E,j),F.side=Te):x.renderBufferDirect(V,N,G,F,E,j),E.onAfterRender(x,N,V,G,F,j)}function Qr(E,N,V){N.isScene!==!0&&(N=_t);let G=ot.get(E),F=p.state.lights,j=p.state.shadowsArray,ct=F.state.version,yt=X.getParameters(E,F.state,j,N,V),gt=X.getProgramCacheKey(yt),Dt=G.programs;G.environment=E.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(E.isMeshStandardMaterial?ye:we).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Dt===void 0&&(E.addEventListener("dispose",$),Dt=new Map,G.programs=Dt);let Ut=Dt.get(gt);if(Ut!==void 0){if(G.currentProgram===Ut&&G.lightsStateVersion===ct)return Nc(E,yt),Ut}else yt.uniforms=X.getUniforms(E),E.onBeforeCompile(yt,x),Ut=X.acquireProgram(yt,gt),Dt.set(gt,Ut),G.uniforms=yt.uniforms;let Ct=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=it.uniform),Nc(E,yt),G.needsLights=$u(E),G.lightsStateVersion=ct,G.needsLights&&(Ct.ambientLightColor.value=F.state.ambient,Ct.lightProbe.value=F.state.probe,Ct.directionalLights.value=F.state.directional,Ct.directionalLightShadows.value=F.state.directionalShadow,Ct.spotLights.value=F.state.spot,Ct.spotLightShadows.value=F.state.spotShadow,Ct.rectAreaLights.value=F.state.rectArea,Ct.ltc_1.value=F.state.rectAreaLTC1,Ct.ltc_2.value=F.state.rectAreaLTC2,Ct.pointLights.value=F.state.point,Ct.pointLightShadows.value=F.state.pointShadow,Ct.hemisphereLights.value=F.state.hemi,Ct.directionalShadowMap.value=F.state.directionalShadowMap,Ct.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ct.spotShadowMap.value=F.state.spotShadowMap,Ct.spotLightMatrix.value=F.state.spotLightMatrix,Ct.spotLightMap.value=F.state.spotLightMap,Ct.pointShadowMap.value=F.state.pointShadowMap,Ct.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Ut,G.uniformsList=null,Ut}function Uc(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=Js.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Nc(E,N){let V=ot.get(E);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Zu(E,N,V,G,F){N.isScene!==!0&&(N=_t),Rt.resetTextureUnits();let j=N.fog,ct=G.isMeshStandardMaterial?N.environment:null,yt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:rn,gt=(G.isMeshStandardMaterial?ye:we).get(G.envMap||ct),Dt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ut=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!V.morphAttributes.position,Jt=!!V.morphAttributes.normal,he=!!V.morphAttributes.color,Se=hn;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Se=x.toneMapping);let me=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,de=me!==void 0?me.length:0,It=ot.get(G),_e=p.state.lights;if(qt===!0&&(Z===!0||E!==M)){let ti=E===M&&G.id===y;it.setState(G,E,ti)}let ie=!1;G.version===It.__version?(It.needsLights&&It.lightsStateVersion!==_e.state.version||It.outputColorSpace!==yt||F.isBatchedMesh&&It.batching===!1||!F.isBatchedMesh&&It.batching===!0||F.isBatchedMesh&&It.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&It.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&It.instancing===!1||!F.isInstancedMesh&&It.instancing===!0||F.isSkinnedMesh&&It.skinning===!1||!F.isSkinnedMesh&&It.skinning===!0||F.isInstancedMesh&&It.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&It.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&It.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&It.instancingMorph===!1&&F.morphTexture!==null||It.envMap!==gt||G.fog===!0&&It.fog!==j||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==it.numPlanes||It.numIntersection!==it.numIntersection)||It.vertexAlphas!==Dt||It.vertexTangents!==Ut||It.morphTargets!==Ct||It.morphNormals!==Jt||It.morphColors!==he||It.toneMapping!==Se||It.morphTargetsCount!==de)&&(ie=!0):(ie=!0,It.__version=G.version);let ci=It.currentProgram;ie===!0&&(ci=Qr(G,N,F));let ys=!1,hi=!1,fr=!1,Me=ci.getUniforms(),_i=It.uniforms;if(pt.useProgram(ci.program)&&(ys=!0,hi=!0,fr=!0),G.id!==y&&(y=G.id,hi=!0),ys||M!==E){pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Me.setValue(I,"projectionMatrix",E.projectionMatrix),Me.setValue(I,"viewMatrix",E.matrixWorldInverse);let oi=Me.map.cameraPosition;oi!==void 0&&oi.setValue(I,ft.setFromMatrixPosition(E.matrixWorld)),Tt.logarithmicDepthBuffer&&Me.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Me.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,hi=!0,fr=!0)}if(F.isSkinnedMesh){Me.setOptional(I,F,"bindMatrix"),Me.setOptional(I,F,"bindMatrixInverse");let ti=F.skeleton;ti&&(ti.boneTexture===null&&ti.computeBoneTexture(),Me.setValue(I,"boneTexture",ti.boneTexture,Rt))}F.isBatchedMesh&&(Me.setOptional(I,F,"batchingTexture"),Me.setValue(I,"batchingTexture",F._matricesTexture,Rt),Me.setOptional(I,F,"batchingIdTexture"),Me.setValue(I,"batchingIdTexture",F._indirectTexture,Rt),Me.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&Me.setValue(I,"batchingColorTexture",F._colorsTexture,Rt));let Mi=V.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&tt.update(F,V,ci),(hi||It.receiveShadow!==F.receiveShadow)&&(It.receiveShadow=F.receiveShadow,Me.setValue(I,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(_i.envMap.value=gt,_i.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(_i.envMapIntensity.value=N.environmentIntensity),hi&&(Me.setValue(I,"toneMappingExposure",x.toneMappingExposure),It.needsLights&&Yu(_i,fr),j&&G.fog===!0&&J.refreshFogUniforms(_i,j),J.refreshMaterialUniforms(_i,G,B,Y,p.state.transmissionRenderTarget[E.id]),Js.upload(I,Uc(It),_i,Rt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Js.upload(I,Uc(It),_i,Rt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Me.setValue(I,"center",F.center),Me.setValue(I,"modelViewMatrix",F.modelViewMatrix),Me.setValue(I,"normalMatrix",F.normalMatrix),Me.setValue(I,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let ti=G.uniformsGroups;for(let oi=0,hl=ti.length;oi<hl;oi++){let qn=ti[oi];Vt.update(qn,ci),Vt.bind(qn,ci)}}return ci}function Yu(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function $u(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,N,V){let G=ot.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ot.get(E.texture).__webglTexture=N,ot.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let V=ot.get(E);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};let Ku=I.createFramebuffer();this.setRenderTarget=function(E,N=0,V=0){P=E,T=N,R=V;let G=!0,F=null,j=!1,ct=!1;if(E){let gt=ot.get(E);if(gt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(gt.__webglFramebuffer===void 0)Rt.setupRenderTarget(E);else if(gt.__hasExternalTextures)Rt.rebindTextures(E,ot.get(E.texture).__webglTexture,ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ct=E.depthTexture;if(gt.__boundDepthTexture!==Ct){if(Ct!==null&&ot.has(Ct)&&(E.width!==Ct.image.width||E.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(E)}}let Dt=E.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ct=!0);let Ut=ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ut[N])?F=Ut[N][V]:F=Ut[N],j=!0):E.samples>0&&Rt.useMultisampledRTT(E)===!1?F=ot.get(E).__webglMultisampledFramebuffer:Array.isArray(Ut)?F=Ut[V]:F=Ut,C.copy(E.viewport),k.copy(E.scissor),U=E.scissorTest}else C.copy(mt).multiplyScalar(B).floor(),k.copy(Lt).multiplyScalar(B).floor(),U=Yt;if(V!==0&&(F=Ku),pt.bindFramebuffer(I.FRAMEBUFFER,F)&&G&&pt.drawBuffers(E,F),pt.viewport(C),pt.scissor(k),pt.setScissorTest(U),j){let gt=ot.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,V)}else if(ct){let gt=N;for(let Dt=0;Dt<E.textures.length;Dt++){let Ut=ot.get(E.textures[Dt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Dt,Ut.__webglTexture,V,gt)}}else if(E!==null&&V!==0){let gt=ot.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,gt.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(E,N,V,G,F,j,ct,yt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){pt.bindFramebuffer(I.FRAMEBUFFER,gt);try{let Dt=E.textures[yt],Ut=Dt.format,Ct=Dt.type;if(!Tt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-G&&V>=0&&V<=E.height-F&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+yt),I.readPixels(N,V,G,F,Et.convert(Ut),Et.convert(Ct),j))}finally{let Dt=P!==null?ot.get(P).__webglFramebuffer:null;pt.bindFramebuffer(I.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,N,V,G,F,j,ct,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt)if(N>=0&&N<=E.width-G&&V>=0&&V<=E.height-F){pt.bindFramebuffer(I.FRAMEBUFFER,gt);let Dt=E.textures[yt],Ut=Dt.format,Ct=Dt.type;if(!Tt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Jt),I.bufferData(I.PIXEL_PACK_BUFFER,j.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+yt),I.readPixels(N,V,G,F,Et.convert(Ut),Et.convert(Ct),0);let he=P!==null?ot.get(P).__webglFramebuffer:null;pt.bindFramebuffer(I.FRAMEBUFFER,he);let Se=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Vh(I,Se,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Jt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,j),I.deleteBuffer(Jt),I.deleteSync(Se),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,V=0){let G=Math.pow(2,-V),F=Math.floor(E.image.width*G),j=Math.floor(E.image.height*G),ct=N!==null?N.x:0,yt=N!==null?N.y:0;Rt.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,ct,yt,F,j),pt.unbindTexture()};let Ju=I.createFramebuffer(),Qu=I.createFramebuffer();this.copyTextureToTexture=function(E,N,V=null,G=null,F=0,j=null){j===null&&(F!==0?(Os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=F,F=0):j=0);let ct,yt,gt,Dt,Ut,Ct,Jt,he,Se,me=E.isCompressedTexture?E.mipmaps[j]:E.image;if(V!==null)ct=V.max.x-V.min.x,yt=V.max.y-V.min.y,gt=V.isBox3?V.max.z-V.min.z:1,Dt=V.min.x,Ut=V.min.y,Ct=V.isBox3?V.min.z:0;else{let Mi=Math.pow(2,-F);ct=Math.floor(me.width*Mi),yt=Math.floor(me.height*Mi),E.isDataArrayTexture?gt=me.depth:E.isData3DTexture?gt=Math.floor(me.depth*Mi):gt=1,Dt=0,Ut=0,Ct=0}G!==null?(Jt=G.x,he=G.y,Se=G.z):(Jt=0,he=0,Se=0);let de=Et.convert(N.format),It=Et.convert(N.type),_e;N.isData3DTexture?(Rt.setTexture3D(N,0),_e=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Rt.setTexture2DArray(N,0),_e=I.TEXTURE_2D_ARRAY):(Rt.setTexture2D(N,0),_e=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let ie=I.getParameter(I.UNPACK_ROW_LENGTH),ci=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ys=I.getParameter(I.UNPACK_SKIP_PIXELS),hi=I.getParameter(I.UNPACK_SKIP_ROWS),fr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,me.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,me.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Dt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ut),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ct);let Me=E.isDataArrayTexture||E.isData3DTexture,_i=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let Mi=ot.get(E),ti=ot.get(N),oi=ot.get(Mi.__renderTarget),hl=ot.get(ti.__renderTarget);pt.bindFramebuffer(I.READ_FRAMEBUFFER,oi.__webglFramebuffer),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,hl.__webglFramebuffer);for(let qn=0;qn<gt;qn++)Me&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.get(E).__webglTexture,F,Ct+qn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.get(N).__webglTexture,j,Se+qn)),I.blitFramebuffer(Dt,Ut,ct,yt,Jt,he,ct,yt,I.DEPTH_BUFFER_BIT,I.NEAREST);pt.bindFramebuffer(I.READ_FRAMEBUFFER,null),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||ot.has(E)){let Mi=ot.get(E),ti=ot.get(N);pt.bindFramebuffer(I.READ_FRAMEBUFFER,Ju),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Qu);for(let oi=0;oi<gt;oi++)Me?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mi.__webglTexture,F,Ct+oi):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mi.__webglTexture,F),_i?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ti.__webglTexture,j,Se+oi):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ti.__webglTexture,j),F!==0?I.blitFramebuffer(Dt,Ut,ct,yt,Jt,he,ct,yt,I.COLOR_BUFFER_BIT,I.NEAREST):_i?I.copyTexSubImage3D(_e,j,Jt,he,Se+oi,Dt,Ut,ct,yt):I.copyTexSubImage2D(_e,j,Jt,he,Dt,Ut,ct,yt);pt.bindFramebuffer(I.READ_FRAMEBUFFER,null),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else _i?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(_e,j,Jt,he,Se,ct,yt,gt,de,It,me.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(_e,j,Jt,he,Se,ct,yt,gt,de,me.data):I.texSubImage3D(_e,j,Jt,he,Se,ct,yt,gt,de,It,me):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,j,Jt,he,ct,yt,de,It,me.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,j,Jt,he,me.width,me.height,de,me.data):I.texSubImage2D(I.TEXTURE_2D,j,Jt,he,ct,yt,de,It,me);I.pixelStorei(I.UNPACK_ROW_LENGTH,ie),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ci),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ys),I.pixelStorei(I.UNPACK_SKIP_ROWS,hi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,fr),j===0&&N.generateMipmaps&&I.generateMipmap(_e),pt.unbindTexture()},this.initRenderTarget=function(E){ot.get(E).__webglFramebuffer===void 0&&Rt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Rt.setTextureCube(E,0):E.isData3DTexture?Rt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Rt.setTexture2DArray(E,0):Rt.setTexture2D(E,0),pt.unbindTexture()},this.resetState=function(){T=0,R=0,P=null,pt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var li=s=>new xt(s),He=[{id:"marmalade",name:"Marmalade",skin:"marmalade",seed:2,pulp:0,w:.185,speed:1.75,curl:.4,sky:"#2146c7",sky2:"#1836a4",motif:0,ink:"#2a0f2e",pith:"#fff0cf",zest:"#ff8a1f",glow:"#fff27a",A:"#ff7a1e",B:"#ffd25c",C:"#fff0b8",D:"#f0532a",p:["#f4470b","#ffb21f","#ffe9b8"],note:"Sweet, sunny, easily led. Comes away in one if you let it.",stamps:[[["house","house","church","mill"],26,.1,"land"],[["tree","tree","pine"],44,.08,"land"],[["boat","boat","fish","whale"],22,.12,"sea"],[["sheep","cow"],12,.07,"land"],[["rose"],2,.24,"sea"]]},{id:"bellweather",name:"Bellweather",skin:"bellweather",seed:5,pulp:1,w:.165,speed:1.75,curl:.36,bells:26,sky:"#e8452f",sky2:"#c93422",motif:1,ink:"#1c2a7a",pith:"#f4f0ff",zest:"#3a55d0",glow:"#ffd23f",A:"#fdfaf0",B:"#2447b8",C:"#a9c4f2",D:"#ffc531",p:["#2a1aa8","#7f8cff","#fff3c4"],note:"Rings if you catch it right. Every bell you cut is a note you keep.",stamps:[[["pagoda"],16,.15,"land"],[["pine","tree","flower"],40,.085,"land"],[["bird"],18,.1,"any"],[["boat"],14,.12,"sea"]]},{id:"cobble",name:"Cobble",skin:"cobble",seed:3,pulp:2,w:.155,speed:1.7,curl:.34,stones:11,sky:"#8fd9b6",sky2:"#74c6a1",motif:2,ink:"#2b1036",pith:"#f7e8c8",zest:"#8a3f9e",glow:"#fff08a",A:"#7d3d9c",B:"#a65cc0",C:"#d99be0",D:"#efd9a8",p:["#e88a12","#ffd34d","#fff0b0"],note:"Stones. You will not cut them. Go all the way round and they pop.",stamps:[[["house","shop","church"],40,.1,"any"],[["tree","man","sheep"],34,.08,"any"]]},{id:"whorl",name:"Whorl",skin:"whorl",seed:7,pulp:3,w:.165,speed:2,curl:.38,grain:!0,sky:"#f2b92b",sky2:"#dea11a",motif:3,ink:"#4a1420",pith:"#f3f7d6",zest:"#c0392f",glow:"#f7ff9a",A:"#ffd9bd",B:"#d64a3c",C:"#ee7a62",D:"#4a1420",p:["#5aa61e","#c5ea5b","#1a1a12"],note:"Has a grain, like wood, or like a thumb. Go with it and fly.",stamps:[]},{id:"frost",name:"Frostapple",skin:"frost",seed:9,pulp:4,w:.165,speed:2.5,curl:.42,glide:!0,gloss:.55,sky:"#0f5a6b",sky2:"#0b4857",motif:4,ink:"#123a5a",pith:"#ffffff",zest:"#9fdcf0",glow:"#ffffff",A:"#d9f3fa",B:"#a4dcec",C:"#ffffff",D:"#3f8fb8",p:["#b40d3a","#ff4f6d","#ffd3da"],note:"Slippery. It keeps going after you have stopped.",stamps:[[["pine"],60,.095,"land"],[["skater"],20,.1,"sea"],[["house","church"],12,.1,"land"],[["fish"],10,.07,"sea"]]},{id:"melon",name:"Honeydew",skin:"melon",seed:4,pulp:5,w:.17,speed:1.75,curl:.38,eye:!0,sky:"#f7b5c6",sky2:"#eb9db1",motif:5,ink:"#23402c",pith:"#fdf3dd",zest:"#7fb04a",glow:"#fff6a8",A:"#5d9a4a",B:"#9ccb62",C:"#efe6c0",D:"#ffffff",p:["#0f8f7a","#7fe0b4","#ffb52e"],note:"Perfectly ordinary melon. Nothing to report.",stamps:[]},{id:"twins",name:"The Twins",skin:"twins",seed:6,pulp:6,w:.175,speed:1.75,curl:.36,twin:!0,stones:6,sky:"#6a43c4",sky2:"#5733ab",motif:6,ink:"#3a0d24",pith:"#eaf5cf",zest:"#e23b4e",glow:"#fff3b0",A:"#d81f3f",B:"#ffe08a",C:"#ff8a6a",D:"#ffffff",p:["#e8203c","#ff6b6b","#1d0c10"],note:"One stalk, two minds. Whatever stops one stops the other.",stamps:[[["bee","flower","bird"],26,.1,"any"]]},{id:"moss",name:"Mossback",skin:"moss",seed:8,pulp:7,w:.19,speed:1.95,curl:.4,heal:26,sky:"#e2703a",sky2:"#cb5c29",motif:7,ink:"#14301c",pith:"#dfe8b8",zest:"#5f9a2e",glow:"#d8ff7a",A:"#3f8a3a",B:"#7dba3c",C:"#b9dd5a",D:"#7fd0d8",p:["#3a2417","#b8f04a","#fff27a"],note:"Grows back. Do not dawdle.",stamps:[[["shroom","fern","flower"],60,.085,"land"],[["snail","bee","sheep"],26,.08,"land"]]},{id:"onion",name:"Grandmother",skin:"city",seed:12,pulp:"skin",w:.2,speed:1.9,curl:.38,sky:"#f3e3b4",sky2:"#e4cf95",motif:8,ink:"#3b2413",pith:"#fffaf0",zest:"#d79a3f",glow:"#fff3a0",A:"#e9b45a",B:"#f6dda0",C:"#d9603a",D:"#fff6df",p:["#e9b45a","#f6dda0","#d9603a"],note:"Older than she looks. Then older again.",stamps:[[["block","block","shop","carp"],90,.1,"land"],[["boat"],10,.1,"sea"]],layers:[{skin:"village",A:"#8db14f",B:"#e8cf6a",C:"#c98a3a",D:"#5aa9b8",ink:"#2f2a14",zest:"#8db14f",stamps:[[["castle"],7,.16,"land"],[["mill","house","church"],40,.1,"land"],[["sheep","cow","tree"],50,.075,"land"],[["whale","boat"],9,.13,"sea"]]},{skin:"jungle",A:"#1f7a4a",B:"#46a653",C:"#a8d65a",D:"#2f8f9c",ink:"#0f2a1e",zest:"#46a653",stamps:[[["dino"],26,.15,"land"],[["fern","volcano"],40,.11,"land"],[["octo","fish"],14,.12,"sea"]]},{skin:"magma",A:"#5a1f1c",B:"#ff5a1f",C:"#ffd34d",D:"#ff8a2a",ink:"#1d0a10",zest:"#ff5a1f",stamps:[]}]},{id:"lantern",name:"Lantern Gooseberry",skin:"lantern",seed:11,pulp:8,w:.165,speed:1.75,curl:.38,dark:!0,stones:9,bells:12,sky:"#0b0d1c",sky2:"#14172b",motif:9,ink:"#06070f",pith:"#ffe9b0",zest:"#c98a2e",glow:"#ffd34d",A:"#2b2a56",B:"#4a3f86",C:"#ffd98a",D:"#e8a94a",p:["#ff8a12","#ffc53d","#fffbe0"],note:"Keep somewhere dark. It is its own lamp.",stamps:[[["jelly","angler","octo"],26,.15,"any"],[["star","fish","moon"],40,.08,"any"]]},{id:"peach",name:"Shy Peach",skin:"peach",seed:10,pulp:9,w:.165,speed:1.75,curl:.38,lump:!0,sky:"#2bb3b0",sky2:"#1f9b99",motif:10,ink:"#5a1a36",pith:"#fff0da",zest:"#ff9a7a",glow:"#ffffff",A:"#ffb37a",B:"#ff7f86",C:"#ffe0b0",D:"#fff2d8",p:["#f7a63a","#ffdf8f","#d8233f"],note:"There is something living under this one. It would rather you did not know.",stamps:[[["bunny"],16,.1,"any"],[["house","tent"],24,.09,"any"],[["flower","tree","carp"],40,.075,"any"]]},{id:"carousel",name:"Carousel",skin:"carousel",seed:1,pulp:10,w:.15,speed:1.75,curl:.34,bands:!0,gloss:.35,sky:"#fbe9d2",sky2:"#f3d8b6",motif:11,ink:"#3a1230",pith:"#fff8ee",zest:"#e8315b",glow:"#fff08a",A:"#fff6e6",B:"#e8315b",C:"#19a7a0",D:"#ffc23d",p:["#e8315b","#ffd0dc","#fff8ee"],note:"Will not keep still. Mind the gap between the bands.",stamps:[]},{id:"night",name:"The Night",skin:"night",seed:3,pulp:8,w:.2,speed:1.5,curl:.5,inside:!0,sky:"#0a1030",sky2:"#0a1030",motif:12,ink:"#050818",pith:"#f2a86e",zest:"#3b4796",glow:"#fff3b0",A:"#0c1440",B:"#24347e",C:"#8fa4e8",D:"#fff3c8",p:["#ffb36b","#ffe3a8","#ffffff"],note:"The last one. You are standing inside it.",stamps:[]}],kn={id:"moon",name:"The Moon",skin:"moon",seed:14,pulp:1,w:.15,speed:1.9,curl:.36,phase:.2,off:!0,sky:"#1b1d5c",sky2:"#15164a",motif:9,ink:"#14122e",pith:"#fff6da",zest:"#e8c96a",glow:"#fff6b8",A:"#f3e6bd",B:"#d8c08a",C:"#fffbe6",D:"#8d7a5e",p:["#070a2c","#3d4bb8","#fff3c4"],note:"So that is what it was. Peels where it is lit, sulks where it is not.",stamps:[[["cow"],1,.15,"any"],[["tent"],2,.1,"any"],[["castle"],1,.12,"any"]]};function js(s,t){let e=t?{...s,...t}:s;return{A:li(e.A),B:li(e.B),C:li(e.C),D:li(e.D),K:li(e.ink),ink:li(e.ink),pith:li(s.pith),zest:li(e.zest),glow:li(s.glow),sky:li(s.sky),sky2:li(s.sky2),p0:li(s.p[0]),p1:li(s.p[1]),p2:li(s.p[2]),pulp:s.pulp,curl:s.curl,heal:s.heal,lump:s.lump,dark:s.dark,bands:s.bands,phase:s.phase,gloss:s.gloss||0}}var Un=Object.fromEntries(He.map((s,t)=>[s.id,(s.i=t,s)]));Un.moon=kn;var Yi=`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
float fb3(vec3 p){return vn(p)*.55+vn(p*2.1+7.)*.28+vn(p*4.3+3.)*.17;}
// distances to nearest and second nearest scattered point, and the id of the nearest
vec3 worley(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);vec3 o=h33(i+g);vec3 r=g+o*.86+.07-f;float d=dot(r,r);if(d<a){b=a;a=d;id=h31(i+g+91.7);}else if(d<b)b=d;}
 return vec3(sqrt(a),sqrt(b),id);}
`,Ve=`
float ln(float v,float w){float a=fwidth(v)+1e-5;return 1.-smoothstep(w-a*.5,w+a*.9,abs(v));}
float edge(float v,float at){float a=fwidth(v)+1e-5;return smoothstep(at-a,at+a,v);}
float tri(float x){return abs(fract(x)-.5)*2.;}
float stripes(float v,float duty){float t=tri(v);float a=fwidth(v)*2.+1e-5;return (1.-smoothstep(duty-a,duty+a,t))*smoothstep(.0,.07,duty);}
`,xi=`
uniform highp sampler3D uN;
vec4 nz(vec3 p){return texture(uN,p);}
`,_u=`
uniform vec3 uP0,uP1,uP2;uniform vec3 uEyeDir;uniform float uBlink;
const float TAU=6.2831853;
vec3 inward(vec3 l,vec3 dl,float k){return normalize(l+dl*k);}        // look a little way below the wet surface
#if PULP==0  // citrus: segments packed with juice sacs
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.10);float a=atan(q.z,q.x)/TAU*10.;float s=fract(a)-.5;float seg=floor(a);float r=length(q.xz);
 float mem=smoothstep(.055,.02,(.5-abs(s))*r*1.2);
 vec3 sc=vec3(s*r*2.2+seg*3.7,q.y*.72,r*.4+seg*.37);
 vec4 w=nz(sc*vec3(1.5,.8,1.)*.62);vec4 w2=nz(sc*vec3(2.6,1.2,2.)*.7+.37);
 float sac=smoothstep(.05,.55,w.b);float glow=.35+.65*w.a;
 vec3 c=mix(uP0,uP1,glow*.75+.35*w2.r);c*=mix(.62,1.06,sac);c+=uP1*pow(1.-w.g,5.)*.55;
 c=mix(c,uP2,mem);c=mix(c,uP2,smoothstep(.985,.999,abs(q.y)));
 bump=(vec3(w.g,w2.g,w.r)-.5)*.9*(1.-mem);gloss=1.-mem*.7;return c;}
#elif PULP==1 // jelly: deep, clear, with a dark kernel and floating seeds
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q1=inward(l,dl,.16),q2=inward(l,dl,.42);vec4 w=nz(q1*1.15);vec4 v=nz(q2*.6+.3);
 float depth=pow(ndv,1.6);vec3 c=mix(uP1,uP0,depth);c=mix(c,uP0*.45,depth*smoothstep(.62,.3,v.r)*.8);
 float seed=smoothstep(.21,.17,w.g);float sh=smoothstep(.34,.17,w.g);c=mix(c,uP0*.35,sh*.5);c=mix(c,uP2,seed*.95);
 c+=uP1*pow(1.-ndv,3.)*.9;vec4 s=nz(l*2.6);bump=(s.rgb-.5)*.18;gloss=1.15;return c;}
#elif PULP==2 // plum: firm, veined, amber
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.2);vec4 w=nz(q*vec3(.5,1.6,.5));vec4 v=nz(q*1.3+.2);
 float vein=smoothstep(.09,.0,abs(v.r-.5+.1*(w.r-.5)));vec3 c=mix(uP0,uP1,w.r*1.1);c=mix(c,uP2,vein*.55);c+=uP1*pow(1.-ndv,2.5)*.45;
 bump=(nz(l*3.4).rgb-.5)*.22;gloss=.9;return c;}
#elif PULP==3 // kiwi: pale rays and a ring of black seeds
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.09);float a=atan(q.z,q.x);float lat=abs(q.y);
 vec4 w=nz(vec3(a/TAU*9.,q.y*.45,.2));vec4 v=nz(vec3(a/TAU*22.,q.y*.3,.6));
 float ray=smoothstep(.35,.75,v.r);vec3 c=mix(uP0,uP1,ray*.55+.3*w.r);float core=smoothstep(.86,.95,lat+.04*w.r);c=mix(c,uP1*1.15,core);
 vec2 g=vec2(a/TAU*34.,q.y*11.);float row=floor(g.y);g.x+=h11(row)*7.;vec2 id=vec2(floor(g.x),row);vec2 f=fract(g)-.5;f+=.22*(vec2(h11(id.x*3.1+row),h11(id.x*7.7+row*2.))-.5);
 float on=step(.42,h11(id.x*1.7+row*9.1))*smoothstep(.84,.78,lat);float sd=length(f*vec2(1.5*sqrt(1.-q.y*q.y)+.1,.85));
 c=mix(c,uP1*1.2,on*smoothstep(.46,.3,sd)*.8);c=mix(c,uP2,on*smoothstep(.27,.21,sd));c+=vec3(1.)*on*smoothstep(.07,.03,length(f-vec2(-.06,.1)))*.6;
 c+=uP1*pow(1.-ndv,2.5)*.5;bump=(nz(l*3.).rgb-.5)*.3;gloss=1.;return c;}
#elif PULP==4 // raspberry sorbet: hundreds of beads
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec4 w=nz(l*1.02);vec4 e1=nz(l*1.02+vec3(.012,0,0)),e2=nz(l*1.02+vec3(0,.012,0)),e3=nz(l*1.02+vec3(0,0,.012));
 float dome=1.-w.g;bump=-vec3(e1.g-w.g,e2.g-w.g,e3.g-w.g)*-34.*.8;float gap=smoothstep(.02,.22,w.b);
 vec3 c=mix(uP0,uP1,dome*.7+.3*w.a);c*=mix(.38,1.,gap);c+=uP2*pow(dome,6.)*.5;c+=uP1*pow(1.-ndv,2.)*.35;gloss=.9*gap+.1;return c;}
#elif PULP==5 // somebody
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec4 v=nz(l*.9);float ang=acos(clamp(dot(l,uEyeDir),-1.,1.));vec3 t1=normalize(cross(uEyeDir,vec3(.31,.9,.17))),t2=cross(uEyeDir,t1);float a=atan(dot(l,t2),dot(l,t1));
 vec3 c=mix(vec3(.99,.96,.91),vec3(.97,.86,.8),v.r*.6);
 float br=nz(vec3(a*.7,ang*.35,.3)).r;float vs=nz(vec3(a*1.9+br*.5,ang*.22,.7)).r;c=mix(c,vec3(.86,.2,.2),smoothstep(.045,.0,abs(vs-.5))*smoothstep(.85,2.4,ang)*.75);
 float iris=.62;float pup=.27+.02*sin(uBlink*3.);float ir=smoothstep(iris+.012,iris-.012,ang);
 float fi=nz(vec3(a*3.2,ang*.6,.1)).r;float fi2=nz(vec3(a*8.,ang*.4,.5)).r;vec3 ic=mix(uP0,uP1,smoothstep(.25,.8,fi)*.8+.35*fi2);ic=mix(ic,uP2,smoothstep(pup+.17,pup+.02,ang+.06*fi));ic*=mix(1.,.35,smoothstep(iris-.1,iris,ang));
 c=mix(c,ic,ir);c=mix(c,vec3(.03,.02,.05),smoothstep(pup+.012,pup-.012,ang));
 bump=vec3(0.);gloss=1.3;return c;}
#elif PULP==6 // watermelon
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.07);vec4 w=nz(q*1.9);vec4 v=nz(q*.8+.4);vec3 c=mix(uP0,uP1,w.r*.6+.4*v.r);c+=uP1*.25*smoothstep(.6,.9,nz(q*5.).r);
 vec3 g=q*3.4;vec4 s=nz(q*.72+.13);float sd=s.g;float on=step(.45,s.a);c=mix(c,uP1*1.1,on*smoothstep(.24,.15,sd)*.7);c=mix(c,uP2,on*smoothstep(.135,.105,sd));
 bump=(nz(l*4.).rgb-.5)*.5;c+=uP1*pow(1.-ndv,2.5)*.3;gloss=.75;return c;}
#elif PULP==7 // the glow-worm: warm soil and living light
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.14);vec4 w=nz(q*1.1);vec4 v=nz(q*.7+.5);float th=smoothstep(.07,.0,abs(v.r-.5))+.6*smoothstep(.05,.0,abs(w.r-.52));
 vec3 c=mix(uP0,uP0*1.8,w.r);c=mix(c,uP1,clamp(th,0.,1.)*.9);c+=uP2*smoothstep(.16,.05,w.g)*(.7+.5*sin(uBlink*2.+w.a*30.));c+=uP1*pow(1.-ndv,2.)*.4;
 bump=(nz(l*3.).rgb-.5)*.4;gloss=.8;return c;}
#elif PULP==8 // a lamp
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec4 w=nz(l*.6+vec3(0,uBlink*.02,0));vec4 v=nz(l*1.4-vec3(0,uBlink*.03,0));float f=w.r*.6+v.r*.4;vec3 c=mix(uP0,uP1,smoothstep(.3,.7,f));c=mix(c,uP2,pow(ndv,1.4)*.85);bump=vec3(0.);gloss=.2;return c*1.12;}
#elif PULP==9 // peach: soft fibres bleeding red towards the stone
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.18);vec4 w=nz(q*vec3(.7,2.4,.7));vec4 v=nz(q*.7+.1);vec3 c=mix(uP0,uP1,w.r);c=mix(c,uP2,smoothstep(.5,.85,ndv*.65+v.r*.5)*.8);c+=uP1*pow(1.-ndv,2.5)*.4;bump=(nz(l*3.).rgb-.5)*.3;gloss=.85;return c;}
#elif PULP==10 // boiled sweet: swirled sugar glass
vec3 pulp(vec3 l,vec3 dl,float ndv,out float gloss,out vec3 bump){
 vec3 q=inward(l,dl,.3);float a=atan(q.z,q.x);float s=sin(a*6.+q.y*7.);float t=sin(a*6.+q.y*7.+1.7);vec3 c=mix(uP0,uP1,smoothstep(-.25,.25,s));c=mix(c,uP2,smoothstep(.82,.95,t));vec4 w=nz(inward(l,dl,.12)*1.6);c+=vec3(1.)*smoothstep(.1,.07,w.g)*.35;c+=uP1*pow(1.-ndv,2.)*.6;bump=vec3(0.);gloss=1.4;return c;}
#endif
`;var ve="#000",oe="#f00",ae="#ff0",Va={house:s=>{s("M18 50L50 22 82 50",0,6),s("M24 48V86H76V48L50 25Z",oe),s("M14 52L50 20 86 52 78 54 50 29 22 54Z",ae,3),s("M43 86V66H57V86Z",ve),s("M30 56H38V65H30ZM62 56H70V65H62Z",ve,1),s("M64 30V18H71V38",oe)},church:s=>{s("M22 86V54H60V86Z",oe),s("M18 55L41 38 64 55Z",ae),s("M60 86V40H80V86Z",oe),s("M58 41L70 8 82 41Z",ae),s("M70 0V10M65 4H75",0,4),s("M66 52H74V64H66Z",ve),s("M34 86V70Q41 60 48 70V86Z",ve)},tree:s=>{s("M47 90V58H53V90Z",ve),s("M50 12C74 10 86 34 74 50 72 66 60 66 50 64 38 68 26 62 25 48 14 34 28 12 50 12Z",ae),s("M36 48Q42 56 52 54M60 26Q68 32 67 42M34 30Q40 22 48 24",0,3)},pine:s=>{s("M47 92V76H53V92Z",ve),s("M50 8L68 36H60L76 58H66L82 80H18L34 58H24L40 36H32Z",ae),s("M50 30L56 40M50 50L58 62M52 66L62 76",0,3)},mount:s=>{s("M6 84L40 20 56 48 66 34 94 84Z",oe),s("M40 20L30 40 38 36 42 44 48 34Z",ae,3),s("M44 32L58 84M50 44L68 84M66 38L80 84M56 50L64 72",0,3)},boat:s=>{s("M14 66H86L74 84H26Z",ae),s("M48 62V10L82 56Z",oe),s("M44 62V20L22 56Z",oe),s("M46 66V8",0,4),s("M6 90Q18 82 28 90T50 90 72 90 94 90",0,3)},whale:s=>{s("M8 56C10 34 44 26 66 42 74 48 80 44 82 32 76 28 74 22 76 18 84 20 88 26 88 30 90 24 96 22 100 24 98 34 92 38 88 40 88 66 66 80 40 78 18 76 8 70 8 56Z",ae),s("M10 62Q30 72 50 64",0,3),s("M24 50a3 3 0 1 0 .1 0Z",ve),s("M36 30V18M36 18Q30 10 24 16M36 18Q42 10 48 16",0,4)},sheep:s=>{s("M30 66V84M42 68V86M60 68V86M70 64V82",0,5),s("M24 40C24 26 40 26 44 30 50 22 62 26 64 32 78 30 82 44 76 52 80 64 66 72 58 66 50 74 38 72 36 66 22 68 16 50 24 40Z",oe),s("M12 40Q20 34 28 42 30 56 20 60 10 56 12 40Z",ve)},mill:s=>{s("M36 90L42 40H58L64 90Z",oe),s("M40 42Q50 26 60 42Z",ae),s("M50 38L84 14 90 22 54 42ZM50 38L26 4 18 10 46 42ZM50 38L16 62 10 54 46 34ZM50 38L74 72 82 66 54 34Z",ae,3),s("M46 90V74H54V90Z",ve)},castle:s=>{s("M22 88V34H30V42H38V34H46V54H56V34H62V42H70V34H78V88Z",oe),s("M22 34V22M22 12L40 18 22 24Z",ae,4),s("M44 88V72Q50 62 56 72V88Z",ve),s("M30 54V64M70 54V64",0,5)},flower:s=>{s("M50 92Q46 70 50 54M50 80Q34 78 28 66 44 66 50 80",ae,4),s("M50 38C34 30 34 10 50 16 66 10 66 30 50 38 66 30 84 40 74 52 72 66 52 60 50 42 48 60 28 66 26 52 16 40 34 30 50 38Z",oe),s("M50 32a8 8 0 1 0 .1 0Z",ve)},shroom:s=>{s("M42 90Q46 70 42 54H58Q54 70 58 90Z",oe),s("M14 56C14 20 86 20 86 56 70 62 30 62 14 56Z",ae),s("M34 40a5 5 0 1 0 .1 0ZM56 32a6 6 0 1 0 .1 0ZM70 46a4 4 0 1 0 .1 0Z",oe,2)},snail:s=>{s("M8 82Q30 86 80 82 92 80 90 60 88 52 84 54 82 72 66 74Z",oe),s("M46 26a26 26 0 1 0 .1 0Z",ae),s("M46 38a14 14 0 1 0 14 16M46 48a5 5 0 1 0 5 6",0,4),s("M86 56L80 40M88 56L94 42",0,3)},star:s=>s("M50 6L60 40 94 50 60 60 50 94 40 60 6 50 40 40Z",ae),cloud:s=>{s("M20 70C4 66 8 46 24 48 24 28 50 26 56 40 72 32 84 48 78 58 90 62 84 74 74 72Z",oe),s("M26 60Q34 52 42 60M50 58Q58 48 68 56",0,3)},pagoda:s=>{s("M30 90V70H70V90ZM36 66V50H64V66ZM41 46V32H59V46Z",oe),s("M16 74Q50 60 84 74L74 64H26ZM22 52Q50 40 78 52L68 43H32ZM30 32Q50 22 70 32L50 14Z",ae),s("M50 14V2",0,4),s("M46 90V78H54V90Z",ve)},bird:s=>{s("M6 40Q30 20 48 48 60 18 96 24 74 34 64 58 52 76 34 66 40 54 6 40Z",oe),s("M50 50Q62 40 76 32M46 54Q34 46 24 42",0,3)},fish:s=>{s("M10 50Q36 16 70 48L92 30V70L70 52Q36 84 10 50Z",ae),s("M24 44a4 4 0 1 0 .1 0Z",ve,1),s("M38 34Q46 50 38 66M52 38Q58 50 52 62",0,3)},skater:s=>{s("M46 12a8 8 0 1 0 .1 0Z",oe),s("M46 30L52 54 36 70 30 90M52 54L68 66 84 58M46 34L70 30M46 34L26 46",0,7),s("M20 92H40M76 64L92 56",0,3),s("M40 28H54L54 34H38Z",ae,2)},fern:s=>{s("M50 94Q44 50 60 8",0,4),s("M48 78Q30 76 20 62 38 62 48 72ZM47 62Q30 58 24 42 40 44 48 56ZM49 46Q36 40 32 26 46 30 51 42ZM50 76Q66 74 76 62 60 60 49 70ZM50 60Q66 58 74 44 60 44 50 54ZM53 44Q66 40 72 26 60 28 54 38Z",ae,2)},dino:s=>{s("M6 70Q22 66 30 50 40 34 60 42 70 44 72 26 74 12 88 12 98 16 94 24 84 24 84 36 84 56 70 64L70 88H60L58 70H42L40 88H30L32 68Q18 78 6 70Z",ae),s("M86 17a2 2 0 1 0 .1 0Z",ve),s("M40 44L44 52M50 40L52 50M60 42L60 52",0,3)},volcano:s=>{s("M10 88L38 36H62L90 88Z",oe),s("M38 36Q44 44 50 38 56 46 62 36L56 28 50 34 44 28Z",ve),s("M50 30Q38 20 46 6 52 14 58 2 66 18 56 30Z",ae),s("M46 44L36 84M54 48L60 84",0,3)},tent:s=>{s("M10 86L50 18 90 86Z",ae),s("M50 18L36 86H64Z",ve),s("M50 18V6L66 11 50 16",oe,3)},bunny:s=>{s("M34 40Q26 6 38 10 46 14 46 38 54 8 64 12 70 20 58 42 76 50 72 68 84 72 80 84H30Q22 74 32 62 26 48 34 40Z",oe),s("M42 50a3 3 0 1 0 .1 0Z",ve),s("M76 70a7 7 0 1 0 .1 0Z",oe)},block:s=>{s("M20 90V30H44V90Z",oe),s("M48 90V12H78V90Z",ae),s("M26 40H38M26 52H38M26 64H38M26 76H38M54 24H72M54 36H72M54 48H72M54 60H72M54 72H72",0,4)},moon:s=>s("M60 8C20 10 14 80 62 92 30 74 34 26 60 8Z",ae),rose:s=>{s("M50 2L58 42 98 50 58 58 50 98 42 58 2 50 42 42Z",oe),s("M50 2V50L42 42ZM98 50H50L58 42ZM50 98V50L58 58ZM2 50H50L42 58Z",ve,1),s("M50 26a24 24 0 1 0 .1 0Z",0,3)},octo:s=>{s("M26 50C20 10 80 10 74 50 78 64 92 62 92 74 82 72 72 74 68 62 70 80 78 84 70 92 62 84 58 78 56 64 54 78 54 88 48 94 42 86 44 74 44 64 40 78 34 86 26 90 24 82 32 76 32 62 26 74 16 72 8 74 10 62 24 62 26 50Z",ae),s("M40 40a5 5 0 1 0 .1 0ZM60 40a5 5 0 1 0 .1 0Z",ve)},man:s=>{s("M50 8a11 11 0 1 0 .1 0Z",oe),s("M36 34H64L68 66H58L56 94H44L42 66H32Z",ae),s("M64 38L86 14M36 38L22 62",0,7)},cow:s=>{s("M22 34H78Q90 36 88 58L84 88H76V66H36V88H28V62Q18 56 22 34Z",oe),s("M8 28L26 26 30 44 16 52Z",oe),s("M50 36Q66 34 64 50 52 56 50 36ZM34 44Q42 42 40 54Z",ve),s("M12 26L6 18M24 24L30 16",0,4)},bee:s=>{s("M34 40Q20 10 42 12 54 18 48 40 60 12 78 20 84 34 62 46Z",oe),s("M22 56C24 38 76 38 82 56 76 76 24 76 22 56Z",ae),s("M40 44V70M54 42V72M68 46V68",0,6)},jelly:s=>{s("M18 48C18 8 82 8 82 48 70 42 66 54 58 48 52 54 46 54 42 48 32 54 28 42 18 48Z",oe),s("M30 52Q22 70 32 92M44 54Q52 74 42 94M58 54Q50 72 60 92M70 50Q80 70 70 90",0,3)},angler:s=>{s("M12 58Q20 28 56 34 74 38 80 52L96 40V74L80 62Q66 82 36 80 24 78 12 58Z",oe),s("M12 58L36 52 28 62 40 66 26 70Z",ve),s("M40 42a4 4 0 1 0 .1 0Z",ve),s("M48 34Q46 10 22 14",0,3),s("M18 8a7 7 0 1 0 .1 0Z",ae)},shop:s=>{s("M20 88V44H80V88Z",oe),s("M14 44L22 24H78L86 44Q80 54 74 44 68 54 62 44 56 54 50 44 44 54 38 44 32 54 26 44 20 54 14 44Z",ae),s("M28 58H50V74H28ZM58 58H72V88H58Z",ve,1)},carp:s=>{s("M50 90C20 80 20 40 34 20 40 8 60 8 66 20 80 40 80 80 50 90Z",ae),s("M36 40H64M32 54H68M34 68H66",0,3),s("M50 8V0",0,4)},bell:s=>{s("M50 14C30 14 32 44 26 60 22 70 14 72 14 76H86C86 72 78 70 74 60 68 44 70 14 50 14Z",ae),s("M42 78a8 8 0 1 0 16 0Z",ve),s("M50 14V4",0,5)}},Mu=Object.keys(Va),Nn=8;function bu(){let t=1024/Nn,e=document.createElement("canvas");e.width=e.height=1024;let i=e.getContext("2d");Mu.forEach((r,o)=>{i.save(),i.translate(o%Nn*t+t*.07,(o/Nn|0)*t+t*.07),i.scale(t*.86/100,t*.86/100),i.lineJoin=i.lineCap="round",Va[r]((a,l,c=5)=>{let h=new Path2D(a);l&&(i.fillStyle=l,i.fill(h)),i.strokeStyle=ve,i.lineWidth=c,c>1&&i.stroke(h)}),i.restore()});let n=new ln(e);return n.flipY=!1,n.generateMipmaps=!0,n.minFilter=Ke,n.anisotropy=4,n}var wu=s=>{let t=Mu.indexOf(s);return[t%Nn/Nn,(t/Nn|0)/Nn,1/Nn]};function Su(s,t,e,i,n,r=.07){let o=document.createElement("canvas");o.width=o.height=t;let a=o.getContext("2d"),l=t*(1-r*2)/100;a.translate(t*r,t*r),a.scale(l,l),a.lineJoin=a.lineCap="round";let c={"#000":e,"#f00":i,"#ff0":n};return Va[s]&&Va[s]((h,u,d=5)=>{let f=new Path2D(h);u&&(a.fillStyle=c[u]||u,a.fill(f)),a.strokeStyle=e,a.lineWidth=d,d>1&&a.stroke(f)}),o}var xe=96,je=6*xe*xe,be=new Float32Array(je*3),Fn=new Float32Array(je),tr=new Int32Array(je*4);function Eu(s,t,e){switch(s){case 0:return[1,-e,-t];case 1:return[-1,-e,t];case 2:return[t,1,e];case 3:return[t,-1,-e];case 4:return[t,-e,1];default:return[-t,-e,-1]}}function er(s,t,e){let i=Math.abs(s),n=Math.abs(t),r=Math.abs(e),o,a,l,c;i>=n&&i>=r?(c=i,s>0?(o=0,a=-e,l=-t):(o=1,a=e,l=-t)):n>=r?(c=n,t>0?(o=2,a=s,l=e):(o=3,a=s,l=-e)):(c=r,e>0?(o=4,a=s,l=-t):(o=5,a=-s,l=-t));let h=Math.min(xe-1,(a/c+1)*.5*xe|0),u=Math.min(xe-1,(l/c+1)*.5*xe|0);return o*xe*xe+u*xe+h}var Tu=0;for(let s=0,t=0;s<6;s++)for(let e=0;e<xe;e++)for(let i=0;i<xe;i++,t++){let n=(i+.5)/xe*2-1,r=(e+.5)/xe*2-1,o=Eu(s,n,r),a=Math.hypot(o[0],o[1],o[2]);be[t*3]=o[0]/a,be[t*3+1]=o[1]/a,be[t*3+2]=o[2]/a,Fn[t]=1/(a*a*a),Tu+=Fn[t]}for(let s=0,t=0;s<6;s++)for(let e=0;e<xe;e++)for(let i=0;i<xe;i++,t++){let n=0;for(let[r,o]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=Eu(s,(i+r+.5)/xe*2-1,(e+o+.5)/xe*2-1);tr[t*4+n++]=er(a[0],a[1],a[2])}}for(let s=0;s<je;s++)Fn[s]*=4*Math.PI/Tu;var Xe=-1,ir=-2,Ga=class{constructor(t,e){this.r=t,this.id=new Int32Array(je).fill(Xe),this.t=new Float32Array(je),this.lost=new Uint8Array(je),this.cut=0,this.stamp=new Int32Array(je),this.gen=0,this.stack=new Int32Array(je),this.rt=new an(e,{generateMipmaps:!1,minFilter:Ue,magFilter:Ue,depthBuffer:!1}),this.cam=new An(.01,10,this.rt),this.scene=new pi,this.MS=96;let i=this.geo=new Ne;this.sp=new Float32Array(this.MS*6*3),this.sc=new Float32Array(this.MS*6*3),i.setAttribute("position",new Ee(this.sp,3).setUsage(Dn)),i.setAttribute("val",new Ee(this.sc,3).setUsage(Dn));let n=new Gt(i,new Xt({side:Te,depthTest:!1,depthWrite:!1,uniforms:{uBand:{value:new ne(0,0,-2,2)}},vertexShader:"attribute vec3 val;varying vec3 v,q;uniform vec4 uBand;void main(){v=val;q=position;vec3 p=position;float c=uBand.x,s=uBand.y;if(uBand.z>-1.5||uBand.w<1.5)p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec3 v,q;uniform vec4 uBand;void main(){float y=normalize(q).y;if(y<uBand.z||y>uBand.w)discard;gl_FragColor=vec4(v,1.);}"}));n.frustumCulled=!1,this.mesh=n,this.scene.add(n),this.nq=0,this.lowData=Array.from({length:6},()=>new Uint8Array(xe*xe*4)),this.low=new ts(this.lowData.map(r=>{let o=new Rn(r,xe,xe);return o.needsUpdate=!0,o})),this.low.minFilter=this.low.magFilter=Ue,this.low.generateMipmaps=!1,this.low.format=qe,this.low.needsUpdate=!0,this.lowDirty=!1,this.clear()}clear(){this.id.fill(Xe),this.lost.fill(0),this.cut=0,this.t.fill(0),this.nq=0;for(let t of this.lowData)t.fill(0);this.lowDirty=!0,this._render(!0)}_render(t){let e=this.r,i=this.cam;i.coordinateSystem!==e.coordinateSystem&&(i.coordinateSystem=e.coordinateSystem,i.updateCoordinateSystem(),i.updateMatrixWorld());let n=e.getRenderTarget(),r=e.autoClear;e.autoClear=!1,this.geo.setDrawRange(0,this.nq*6),this.nq&&(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.val.needsUpdate=!0);let o=e.getClearColor(new xt),a=e.getClearAlpha();e.setClearColor(0,1);for(let l=0;l<6;l++)e.setRenderTarget(this.rt,l),t&&e.clear(!0,!1,!1),this.nq&&e.render(this.scene,i.children[l]);e.setClearColor(o,a),e.setRenderTarget(n),e.autoClear=r}strip(t,e,i,n=1,r=0){this.nq>=this.MS&&this.flush();let o=this.nq*18,a=this.sp,l=(c,h,u)=>{let d=c.p.x+c.b.x*h,f=c.p.y+c.b.y*h,v=c.p.z+c.b.z*h,g=1/Math.hypot(d,f,v);a[u]=d*g,a[u+1]=f*g,a[u+2]=v*g};l(t,-t.L,o),l(t,t.R,o+3),l(e,-e.L,o+6),l(e,-e.L,o+9),l(t,t.R,o+12),l(e,e.R,o+15);for(let c=0;c<6;c++)this.sc[o+c*3]=n,this.sc[o+c*3+1]=i,this.sc[o+c*3+2]=r;this.nq++}flush(){this.nq&&(this._render(!1),this.nq=0),this.lowDirty&&(this.low.images.forEach(t=>t.needsUpdate=!0),this.low.needsUpdate=!0,this.lowDirty=!1)}mark(t,e,i,n,r){let o=0,a=Math.max(2,Math.ceil(t.p.distanceTo(e.p)/.007)),l=Math.max(e.L+e.R,t.L+t.R),c=Math.ceil(l/.0075);for(let h=0;h<=a;h++){let u=h/a,d=t.L+(e.L-t.L)*u,f=t.R+(e.R-t.R)*u,v=t.p.x+(e.p.x-t.p.x)*u,g=t.p.y+(e.p.y-t.p.y)*u,m=t.p.z+(e.p.z-t.p.z)*u,p=t.b.x+(e.b.x-t.b.x)*u,_=t.b.y+(e.b.y-t.b.y)*u,w=t.b.z+(e.b.z-t.b.z)*u;for(let x=0;x<=c;x++){let S=-d+(d+f)*x/c,T=v+p*S,R=g+_*S,P=m+w*S;if(r){let M=r(T,R,P,u);T=M[0],P=M[1]}let y=er(T,R,P);this.id[y]===Xe&&(this.id[y]=i,this.t[y]=n,o+=Fn[y],this.cut+=Fn[y])}}return o}at(t,e,i){return this.id[er(t,e,i)]}get frac(){return this.cut/(4*Math.PI)}setLow(t,e,i){this.lowData[t/(xe*xe)|0][t%(xe*xe)*4+e]=i,this.lowDirty=!0}islands(){let t=++this.gen,e=this.stamp,i=this.id,n=this.stack,r=[];for(let o=0;o<je;o++)if(i[o]===Xe&&e[o]!==t){let a=0,l=0,c=0,h=0,u=0,d=[];for(n[a++]=o,e[o]=t;a;){let f=n[--a];d.push(f);let v=Fn[f];l+=v,c+=be[f*3]*v,h+=be[f*3+1]*v,u+=be[f*3+2]*v;for(let g=0;g<4;g++){let m=tr[f*4+g];e[m]!==t&&i[m]===Xe&&(e[m]=t,n[a++]=m)}}r.push({area:l,list:d,c:new D(c,h,u).normalize()})}return r}pop(t,e){for(let i of t.list){this.id[i]=e,this.cut+=Fn[i],this.setLow(i,0,255),this.setLow(i,1,0);for(let n=0;n<4;n++){let r=tr[i*4+n];if(this.id[r]>=0){this.setLow(r,0,255);for(let o=0;o<4;o++){let a=tr[r*4+o];this.id[a]>=0&&this.setLow(a,0,255)}}}}}regrow(t){let e=0;for(let i=0;i<je;i++)this.id[i]>=0&&this.t[i]<t&&(this.id[i]=Xe,this.cut-=Fn[i],e++);return e}};var Wa=D,ug=`${Yi}${Ve}
uniform vec3 A,B,C,D,K;uniform float uSeed;varying vec3 vP;
vec3 dirOf(float a){a*=6.2831;return normalize(vec3(cos(a),sin(a*1.7)*.9,sin(a)));}
float height(vec3 p,float f){vec3 s=vec3(uSeed*3.1,uSeed*7.7,uSeed*1.3);float h=fbm(p*f+s)*.86+.14*fbm(p*f*4.+s.zxy);return h;}
float waterlines(float d){float k=pow(max(d,0.)/.009,.72);return stripes(k,.42*smoothstep(7.,0.,k))*step(k,7.);}
vec3 fields(vec3 p,float f,vec3 a,vec3 b,float ink){vec3 q=p+.05*vec3(fb3(p*4.),fb3(p*4.+9.),fb3(p*4.+5.));vec3 w=worley(q*f);vec3 c=mix(a,b,fract(w.z*7.3));float s=dot(p,dirOf(w.z))*f*(16.+10.*fract(w.z*3.7));c=mix(c,K,stripes(s,.2+.12*fract(w.z*11.))*ink*step(.25,fract(w.z*5.1)));c=mix(c,K,(1.-smoothstep(.02,.05,w.y-w.x))*.85*ink*1.4);return c;}
`,dg={moon:`vec4 skin(vec3 p){vec3 q=p+.02*vec3(fb3(p*7.),fb3(p*7.+3.),fb3(p*7.+8.));float m=height(p,1.15);vec3 c=mix(A,B,edge(m,.53)*.85);c=mix(c,D,stripes(fbm(p*2.+4.)*46.,.22)*edge(m,.53)*.30);float ink=0.,hi=0.;
 for(int k=0;k<4;k++){float f=2.1+float(k)*float(k)*1.25+float(k)*1.4;vec3 w=worley(q*f+float(k)*5.);float r=.13+.24*fract(w.z*7.7);if(fract(w.z*3.3)<.30)continue;float d=w.x-r;float e=1./f;float inn=smoothstep(.012*f*.3,-.012*f*.3,d);c=mix(c,mix(D,B,.45),inn*.55);hi=max(hi,(smoothstep(.0,.02,d)*(1.-smoothstep(.03,.075,d)))*.8);ink=max(ink,1.-smoothstep(.010,.020,abs(d)));ink=max(ink,inn*stripes((d)*24.,.30)*.55);if(k==0){float ry=stripes(atan(q.y-p.z*.3,q.x)*7.,.10)*smoothstep(.55,.05,d)*step(0.,d)*step(.72,fract(w.z*11.));hi=max(hi,ry);}}
 c=mix(c,C,hi*.75);c=mix(c,K,ink*.72);c=mix(c,K,(1.-smoothstep(.05,.09,worley(p*30.).x))*.35);return vec4(c,1.);}`,marmalade:`vec4 skin(vec3 p){float h=height(p,1.25);float d=.5-h;float land=edge(h,.5);vec3 c=A;
 float rh=0.;for(int i=0;i<6;i++)rh=max(rh,ln(dot(p,dirOf(float(i)*.137+.03)),.0018));c=mix(c,D,rh*.75);
 c=mix(c,K,waterlines(d)*.85);float sw=stripes(p.y*30.+1.1*sin(p.x*7.)+1.1*sin(p.z*6.),.10)*smoothstep(.40,.36,h);c=mix(c,D,sw*.9);
 vec3 l=B;float e=(h-.5);l=mix(l,C,edge(e,.085));float fz=edge(fb3(p*2.1+4.),.56)*(1.-edge(e,.08))*edge(e,.022);l=mix(l,fields(p,5.5,B,D,.6),fz*.9);l=mix(l,K,ln(fract(e*24.)-.5,.055)*.5*edge(e,.085));
 float rv=abs(fbm(p*2.2+11.)-.5);l=mix(l,A,1.-smoothstep(.006,.009,rv));l=mix(l,K,ln(rv-.0095,.002)*.8);
 c=mix(c,l,land);c=mix(c,K,ln(d,.0042));return vec4(c,land);}`,bellweather:`vec4 skin(vec3 p){float h=height(p,1.9);float land=edge(h,.52);float d=.52-h;
 // scalloped waves, like a willow-pattern plate
 float la=asin(p.y),lo=atan(p.z,p.x);float row=la*19.;float ri=floor(row);float n=floor(6.2831*max(cos((ri+.5)/19.),.08)*9.);vec2 g=vec2(lo/6.2831*n+mod(ri,2.)*.5,row);float best=9.;vec3 c=A;float ink=0.;
 for(int k=2;k>=0;k--){float r=ri-float(k)+1.;float nn=n;vec2 q=vec2(fract(lo/6.2831*nn+mod(r,2.)*.5)-.5,row-r)*vec2(1.,.55);float rr=length(q);if(rr<.56){ink=max(stripes(rr*7.,.3),ln(rr-.545,.012));}}
 c=mix(c,B,ink*.8*smoothstep(-.02,.05,d));c=mix(c,B,waterlines(d)*(1.-land));
 vec3 l=A;float e=h-.52;l=mix(l,C,smoothstep(.0,.16,e)*.5);l=mix(l,B,ln(fract(e*26.)-.5,.06)*.55);l=mix(l,B,(1.-smoothstep(.12,.2,worley(p*34.).x))*.55*smoothstep(.02,.05,e));float v=abs(fbm(p*4.+2.)-.5);l=mix(l,B,ln(v,.004)*.9);
 c=mix(c,l,land);c=mix(c,B,ln(d,.0045));
 float bd=abs(p.y);float band=smoothstep(.90,.905,bd)*(1.-smoothstep(.955,.96,bd));float z=tri(lo/6.2831*36.);c=mix(c,mix(B,A,step(z,(bd-.905)/.05)),band);c=mix(c,B,ln(bd-.9,.004)+ln(bd-.962,.004));return vec4(c,land);}`,cobble:`vec4 skin(vec3 p){vec3 q=p+.03*vec3(fb3(p*5.),fb3(p*5.+3.),fb3(p*5.+8.));vec3 w=worley(q*15.);float gap=w.y-w.x;vec3 c=mix(A,B,fract(w.z*5.7));c=mix(c,C,step(.86,fract(w.z*17.))*.8);float a=dot(p,dirOf(w.z))*150.;c=mix(c,K,stripes(a,.28)*smoothstep(.45,.75,w.x+.2*vn(p*30.))*.5);
 c=mix(c,D,smoothstep(.13,.24,w.x)*0.+ln(w.x-.26,.03)*.25);c=mix(c,K,1.-smoothstep(.05,.12,gap));float road=abs(fbm(p*1.6+5.)-.5);float rd=1.-smoothstep(.028,.032,road);vec3 rc=mix(D,K,stripes(fbm(p*1.6+5.)*160.,.12)*.4);rc=mix(rc,K,ln(road-.03,.0035));c=mix(c,rc,rd);c=mix(c,vec3(1.),pow(fbm(p*2.2+9.),4.)*.5);return vec4(c,1.-rd);}`,whorl:`float phi(vec3 p){vec3 q=p+.16*vec3(sin(p.y*3.1+1.),sin(p.z*2.7+2.),sin(p.x*3.3));vec3 a=normalize(vec3(.25,.18,.95)),b=normalize(vec3(-.55,-.35,-.75));return acos(clamp(dot(normalize(q),a),-1.,1.))*1.35-.55*acos(clamp(dot(normalize(q),b),-1.,1.))*.6+.12*sin(q.x*5.+q.y*4.);}
 vec4 skin(vec3 p){float f=phi(p)*15.;float w=.5+.17*(fb3(p*7.)-.5)*2.;float t=tri(f);float aa=fwidth(f)*2.;float r=smoothstep(w-aa-.03,w+aa+.03,t);vec3 c=mix(A,B,r);c=mix(c,K,ln(t-w,.05)*.75);c=mix(c,C,smoothstep(w+.18,w+.3,t)*.5);float pore=1.-smoothstep(.10,.17,worley(p*24.).x);c=mix(c,A,pore*r*.9);
 float cr=abs(fbm(p*1.3+20.)-.5);c=mix(c,A*.86,(1.-smoothstep(.006,.012,cr)));return vec4(c,r);}`,frost:`vec4 skin(vec3 p){float h=height(p,1.5);vec3 c=mix(A,B,smoothstep(.36,.62,h));float g=0.;for(int i=0;i<16;i++){float f=float(i);vec3 a=normalize(h33(vec3(f*3.1+1.,f*1.7,f*.9))*2.-1.);float r=.12+.62*h11(f*5.3);float an=acos(clamp(dot(p,a),-1.,1.));float seg=smoothstep(.35,.5,vn(p*2.2+f));g=max(g,(ln(an-r,.0018)+ln(an-r-.012,.0012))*seg);}c=mix(c,D,g*.85);
 vec3 w=worley(p*3.1+.13*vec3(fb3(p*7.),fb3(p*7.+2.),fb3(p*7.+4.)));c=mix(c,vec3(1.),(1.-smoothstep(.0,.02,w.y-w.x))*.9);c=mix(c,D,ln(w.y-w.x-.024,.004)*.8);float sn=edge(h,.56);vec3 s=mix(vec3(1.),A,.12);s=mix(s,D,ln(fract((h-.56)*24.)-.5,.05)*.35);s=mix(s,D,stripes(dot(p,vec3(.5,.7,.3))*90.,.2)*smoothstep(.6,.57,h)*.6);c=mix(c,s,sn);c=mix(c,K,ln(h-.56,.003));
 vec3 b=worley(p*16.);c=mix(c,vec3(1.),(ln(b.x-.12*b.z-.05,.025))*(1.-sn)*step(.6,b.z));return vec4(c,sn);}`,melon:"vec4 skin(vec3 p){vec3 q=p+.07*vec3(fb3(p*3.),fb3(p*3.+3.),fb3(p*3.+8.));vec3 w=worley(q*4.6);vec3 w2=worley(q*10.);float a=atan(p.z,p.x);float rib=pow(abs(sin(a*5.)),.35);vec3 c=mix(A,B,rib*.75+.25*fb3(p*3.));float net=min(w.y-w.x,(w2.y-w2.x)*1.4+.035);float nn=1.-smoothstep(.05,.085,net);c=mix(c,K,ln(net-.09,.018)*.75);c=mix(c,C,nn);c=mix(c,K,stripes(dot(p,vec3(.4,.8,-.3))*140.,.25)*nn*.3);c=mix(c,D,smoothstep(.12,.0,1.-rib)*0.);return vec4(c,1.);}",twins:`vec4 skin(vec3 p){float m=.5+.5*p.y+.28*(fbm(p*1.6+3.)-.5)*2.;vec3 c=B;float la=asin(p.y),lo=atan(p.z,p.x);float R=44.;float r=la*R;float ri=floor(r);float n=floor(6.2831*max(cos((ri+.5)/R),.05)*R*.5)*2.;vec2 g=vec2(fract(lo/6.2831*n+mod(ri,2.)*.5)-.5,fract(r)-.5);float dt=length(g);float rad=.74*clamp(1.-m*1.05,0.,1.);float aa=fwidth(r)*.8;c=mix(c,A,1.-smoothstep(rad-aa,rad+aa,dt));
 float v=abs(fbm(p*2.6+vec3(0.,p.y*1.5,0.)+8.)-.5);c=mix(c,K,ln(v,.0035)*.8);float lf=worley(p*3.2+2.).x;c=mix(c,C,(1.-edge(lf,.3))*.0);return vec4(c,m);}`,moss:`vec4 skin(vec3 p){float h=height(p,2.1);vec3 c=mix(A,B,smoothstep(.35,.65,h));for(int k=0;k<3;k++){float s=22.+float(k)*13.;vec3 w=worley(p*s+float(k)*5.);vec3 q=fract(p*s+float(k)*5.);float tuft=smoothstep(.42,.2,w.x);vec3 t=mix(A,C,fract(w.z*9.+.3*h));c=mix(c,t,tuft*.85);c=mix(c,K,ln(w.x-.40,.05)*step(.4,fract(w.z*31.))*.5);}
 float rv=abs(fbm(p*1.8+3.)-.5);c=mix(c,D,1.-smoothstep(.011,.015,rv));c=mix(c,K,ln(rv-.016,.003)*.8);return vec4(c,smoothstep(.012,.03,rv));}`,city:"vec4 skin(vec3 p){vec3 w=worley(p*3.2);vec3 e1=normalize(cross(p,dirOf(w.z))),e2=cross(p,e1);vec3 cc=p;float a=dot(p,dirOf(w.z)*1.)*22.,b=dot(p,normalize(cross(dirOf(w.z),vec3(.3,.5,.8))))*22.;float st=max(stripes(a,.12),stripes(b,.12));vec2 id=floor(vec2(a,b)+.5);float r=h11(id.x*3.7+id.y*9.1+w.z*40.);vec3 c=mix(B,A,step(.45,r));c=mix(c,C,step(.86,r));c=mix(c,K,stripes(a*4.+b*4.,.2)*step(.3,r)*step(r,.62)*.6);c=mix(c,K,max(ln(tri(a)-.16,.03),ln(tri(b)-.16,.03))*.8);c=mix(c,D,st);float av=w.y-w.x;c=mix(c,D,1.-smoothstep(.03,.04,av));c=mix(c,K,ln(av-.045,.008));float h=height(p,1.7);float sea=1.-edge(h,.44);vec3 s=mix(vec3(.45,.68,.72),K,waterlines(.44-h)*.7);c=mix(c,s,sea);c=mix(c,K,ln(h-.44,.004));return vec4(c,1.-sea);}",village:"vec4 skin(vec3 p){float h=height(p,1.7);float land=edge(h,.47);vec3 s=mix(D,K,waterlines(.47-h)*.75);vec3 l=fields(p,6.,A,B,.6);l=mix(l,C,smoothstep(.57,.6,h));l=mix(l,K,ln(fract((h-.47)*22.)-.5,.05)*.4*smoothstep(.57,.6,h));float rd=abs(fbm(p*2.3+7.)-.5);l=mix(l,B*1.1,1.-smoothstep(.006,.009,rd));l=mix(l,K,ln(rd-.0095,.0015)*.8);vec3 c=mix(s,l,land);c=mix(c,K,ln(h-.47,.0035));return vec4(c,land);}",jungle:"vec4 skin(vec3 p){float h=height(p,1.7);float land=edge(h,.49);vec3 s=mix(D,K,waterlines(.49-h)*.7);vec3 w=worley(p*15.);vec3 l=mix(A,B,w.z);l=mix(l,C,smoothstep(.25,.05,w.x)*.8);l=mix(l,K,ln(w.x-.36,.03)*.7);l=mix(l,K,stripes(w.x*9.,.25)*.35);vec3 c=mix(s,l,land);c=mix(c,K,ln(h-.49,.004));return vec4(c,land);}",magma:"vec4 skin(vec3 p){float h=height(p,1.7);vec3 w=worley(p*4.+.3*vec3(fb3(p*6.),fb3(p*6.+2.),fb3(p*6.+5.)));float e=w.y-w.x;vec3 c=mix(A,K,.35+.5*fb3(p*9.));c=mix(c,A,stripes(fbm(p*4.)*50.,.3)*.6);float cr=1.-smoothstep(.03,.12,e*(1.2-h));c=mix(c,B,cr);c=mix(c,C,1.-smoothstep(.01,.05,e*(1.2-h)));return vec4(c,1.);}",lantern:"vec4 skin(vec3 p){float a=atan(p.z,p.x);float la=asin(p.y);vec3 c=mix(A,B,fb3(p*2.3)*.8);float rb=tri(a/6.2831*10.);c=mix(c,D,ln(rb-.97,.012)*.9);float br=abs(sin(a*5.))*3.;float v=stripes(la*7.+(1.-abs(fract(a/6.2831*10.)-.5)*2.)*2.6,.05);c=mix(c,D,v*.75);vec3 w=worley(p*9.);c=mix(c,D,ln(w.y-w.x,.022)*.5);vec3 s=worley(p*7.+4.);c=mix(c,C,(1.-smoothstep(.05,.075,s.x))*step(.5,s.z));return vec4(c,1.);}",peach:"vec4 skin(vec3 p){float m=fbm(p*1.2+6.);vec3 c=mix(A,B,smoothstep(.35,.65,m+.12*p.y));vec3 w=worley(p*60.);c=mix(c,C,(1.-smoothstep(.18,.3,w.x))*.4);float a=dot(p,vec3(.2,.9,.3));float h=height(p,2.2);float hl=smoothstep(.54,.545,h);c=mix(c,mix(C,A,.25),hl*.7);c=mix(c,K,ln(h-.543,.003)*.9);c=mix(c,K,stripes(h*90.,.18)*hl*.35);float rd=abs(fbm(p*2.+3.)-.5);c=mix(c,D,1.-smoothstep(.005,.008,rd));c=mix(c,K,ln(rd-.0085,.0015)*.7);float cl=length(p.xz-.1*vec2(p.y))*step(0.,p.z);c=mix(c,K,ln(p.x+.05*sin(p.y*4.),.004)*step(0.,p.z)*.8);return vec4(c,1.);}",carousel:`vec4 skin(vec3 p){float b=(p.y+1.)*3.5;float i=floor(clamp(b,0.,6.99));float f=b-i;float lo=atan(p.z,p.x)/6.2831;vec3 c;float r=sqrt(max(1.-p.y*p.y,.05));
 if(i<1.||i>5.){c=mix(A,B,stripes(lo*12.,.5));}else if(i<2.||i>4.){float n=20.;vec2 g=vec2(fract(lo*n)-.5,(f-.5)*1.15);c=mix(C,A,step(abs(g.x)+abs(g.y),.42));c=mix(c,K,ln(abs(g.x)+abs(g.y)-.42,.02));c=mix(c,B,step(length(g),.15));}
 else if(i<3.||i>3.&&i<5.){float z=f+.32*(tri(lo*18.)-.5);c=mix(B,A,step(.35,fract(z*2.)));c=mix(c,K,ln(fract(z*2.)-.35,.03)+ln(fract(z*2.)-.97,.03));}
 else {c=mix(D,A,stripes(lo*28.+f*1.2,.42));}
 c=mix(c,K,ln(f,.03)+ln(f-1.,.03));float e=min(f,1.-f);c=mix(c,mix(A,K,step(.5,fract(lo*70.))*.8),step(e,.10));c=mix(c,K,ln(e-.10,.012));return vec4(c,1.);}`,night:`vec4 skin(vec3 p){vec3 g=normalize(vec3(.3,.8,.5));float mw=dot(p,g);float band=exp(-mw*mw*9.);float f=fbm(p*3.+4.);vec3 c=mix(A,B,band*f*1.5);float hs=stripes(dot(p,normalize(vec3(.8,.1,.6)))*70.+6.*fbm(p*2.),.16+.35*band*f);c=mix(c,C,hs*.30*band);c=mix(c,C,stripes(acos(p.y)*48.,.06)*.16);
 for(int k=0;k<4;k++){float s=6.+float(k)*8.;vec3 w=worley(p*s+float(k)*3.);float big=.055-.008*float(k);float on=step(.45-.3*band,w.z);c=mix(c,D,(1.-smoothstep(big*.6,big,w.x))*on);}
 vec3 mo=normalize(vec3(-.6,.45,-.65));float md=acos(clamp(dot(p,mo),-1.,1.));vec3 mc=mix(D,C,.25+.4*step(.5,fbm(p*9.)));mc=mix(mc,A,ln(worley(p*14.).x-.3,.04)*.5);c=mix(c,mc,1.-edge(md,.17));c=mix(c,D,ln(md-.2,.004)+ln(md-.23,.002)*.7);return vec4(c,0.);}`},qa=class{constructor(t){this.r=t,this.atlas=bu(),this.scene=new pi,this.ball=new Gt(new Wi(5,48,32)),this.scene.add(this.ball),this.cam=new An(.1,20,new an(8))}bake(t,e,i,n,r,o=!0){let a=this.r,l=new an(n,{generateMipmaps:o,minFilter:o?Ke:Ue,magFilter:Ue,depthBuffer:!1});o&&(l.texture.anisotropy=Math.min(8,a.capabilities.getMaxAnisotropy()));let c={uSeed:{value:i}};for(let g of"ABCDK")c[g]={value:e[g]};let h=new Xt({uniforms:c,side:Oe,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;${ug}${dg[t]}
void main(){gl_FragColor=skin(normalize(vP));}`});this.ball.material=h;let u=[];if(r&&r.length){let g=new Map;for(let m of r){let p=m.tex||this.atlas;(g.get(p)||g.set(p,[]).get(p)).push(m)}for(let[m,p]of g){let _=this.quads(p,m,e);u.push(_),this.scene.add(_)}}let d=this.cam;d.coordinateSystem!==a.coordinateSystem&&(d.coordinateSystem=a.coordinateSystem,d.updateCoordinateSystem()),d.updateMatrixWorld();let f=a.getRenderTarget(),v=a.autoClear;a.autoClear=!0;for(let g=0;g<6;g++)l.texture.generateMipmaps=o&&g===5,a.setRenderTarget(l,g),a.render(this.scene,d.children[g]);l.texture.generateMipmaps=o,a.setRenderTarget(f),a.autoClear=v;for(let g of u)this.scene.remove(g),g.geometry.dispose(),g.material.dispose();return h.dispose(),l}quads(t,e,i){let n=new Ne,r=[],o=[],a=[],l=[],c=new Wa,h=new Wa,u=new Wa,d=6;t.forEach(g=>{let m=g.p;c.set(0,1,0),Math.abs(m.y)>.97&&c.set(1,0,0),c.addScaledVector(m,-c.dot(m)).normalize(),h.crossVectors(c,m).normalize(),g.a&&(c.applyAxisAngle(m,g.a),h.applyAxisAngle(m,g.a));let p=g.tex?[0,0,1]:wu(g.n),_=r.length/3,w=g.s*(g.asp||1);for(let x=0;x<=d;x++)for(let S=0;S<=d;S++){let T=S/d,R=x/d;u.copy(m).addScaledVector(h,(T-.5)*w).addScaledVector(c,(.5-R)*g.s).normalize().multiplyScalar(4),r.push(u.x,u.y,u.z),o.push(p[0]+T*p[2],p[1]+R*p[2]);let P=g.tint||i.B,y=g.acc||i.C;a.push(P.r,P.g,P.b,y.r,y.g,y.b)}for(let x=0;x<d;x++)for(let S=0;S<d;S++){let T=_+x*(d+1)+S;l.push(T,T+1,T+d+1,T+1,T+d+2,T+d+1)}}),n.setAttribute("position",new pe(r,3)),n.setAttribute("uv",new pe(o,2));let f=new Pr(new Float32Array(a),6);n.setAttribute("t1",new Gs(f,3,0)),n.setAttribute("t2",new Gs(f,3,3)),n.setIndex(l);let v=new Gt(n,new Xt({uniforms:{t:{value:e},K:{value:i.K}},transparent:!0,depthTest:!1,depthWrite:!1,side:Te,vertexShader:"attribute vec3 t1,t2;varying vec2 u;varying vec3 a,b;void main(){u=uv;a=t1;b=t2;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D t;uniform vec3 K;varying vec2 u;varying vec3 a,b;void main(){vec4 s=texture2D(t,u);if(s.a<.02)discard;vec3 c=s.rgb/s.a;gl_FragColor=vec4(mix(K,mix(a,b,clamp(c.g/max(c.r,.01),0.,1.)),c.r),s.a);}",blending:Vo,blendSrc:ks,blendDst:Us,blendSrcAlpha:Go,blendDstAlpha:Wo}));return v.frustumCulled=!1,v.renderOrder=2,v}survey(t,e,i){let n=this.bake(t,e,i,48,null,!1),r=48,o=[];for(let a=0;a<6;a++){let l=new Uint8Array(r*r*4);this.r.readRenderTargetPixels(n,0,0,r,r,l,a),o.push(l)}return n.dispose(),a=>{let l=-a.x,c=a.y,h=a.z,u=Math.abs(l),d=Math.abs(c),f=Math.abs(h),v,g,m,p;u>=d&&u>=f?(p=u,l>0?(v=0,g=-h,m=-c):(v=1,g=h,m=-c)):d>=f?(p=d,c>0?(v=2,g=l,m=h):(v=3,g=l,m=-h)):(p=f,h>0?(v=4,g=l,m=-c):(v=5,g=-l,m=-c));let _=Math.min(r-1,(g/p+1)*.5*r|0),w=Math.min(r-1,(m/p+1)*.5*r|0);return o[v][(w*r+_)*4+3]/255}}};function nr(s,t,e,i=[]){let n=[],r=i.slice();for(let[o,a,l,c,h]of s){let u=a,d=a*30;for(;u>0&&d-- >0;){let f=e()*2-1,v=e()*6.2832,g=Math.sqrt(1-f*f),m=new Wa(g*Math.cos(v),f*.94,g*Math.sin(v)).normalize(),p=t(m);if(c==="land"&&p<.6||c==="sea"&&p>.3)continue;let _=l*1.55*(.85+e()*.4),w=h||_*1.05,x=!0;for(let T of r)if(T.p.distanceTo(m)<(w+(T.g||T.s))*.5){x=!1;break}if(!x)continue;let S={n:o[e()*o.length|0],p:m,s:_,g:w,a:(e()-.5)*.25};n.push(S),r.push(S),u--}}return n}function Au(s=64){let t=new Uint8Array(s*s*s*4),e=1234567,i=()=>(e=e*16807%2147483647)/2147483647,n=d=>{let f=new Float32Array(d*d*d);for(let v=0;v<f.length;v++)f[v]=i();return f},r=[[4,.5,n(4)],[8,.28,n(8)],[16,.15,n(16)],[32,.07,n(32)]],o=6,a=[],l=[];for(let d=0;d<o*o*o;d++)a.push([.1+.8*i(),.1+.8*i(),.1+.8*i()]),l.push(i());let c=d=>d*d*(3-2*d),h=0;for(let d=0;d<s;d++)for(let f=0;f<s;f++)for(let v=0;v<s;v++){let g=0;for(let[y,M,C]of r){let k=v/s*y,U=f/s*y,H=d/s*y,W=k|0,z=U|0,Y=H|0,B=c(k-W),nt=c(U-z),ht=c(H-Y),mt=(W+1)%y,Lt=(z+1)%y,Yt=(Y+1)%y,Ft=(K,ft,Pt)=>C[(Pt*y+ft)*y+K],qt=(Ft(W,z,Y)*(1-B)+Ft(mt,z,Y)*B)*(1-nt)+(Ft(W,Lt,Y)*(1-B)+Ft(mt,Lt,Y)*B)*nt,Z=(Ft(W,z,Yt)*(1-B)+Ft(mt,z,Yt)*B)*(1-nt)+(Ft(W,Lt,Yt)*(1-B)+Ft(mt,Lt,Yt)*B)*nt;g+=M*(qt*(1-ht)+Z*ht)}let m=v/s*o,p=f/s*o,_=d/s*o,w=m|0,x=p|0,S=_|0,T=9,R=9,P=0;for(let y=-1;y<=1;y++)for(let M=-1;M<=1;M++)for(let C=-1;C<=1;C++){let k=((S+C+o)%o*o+(x+M+o)%o)*o+(w+y+o)%o,U=a[k],H=w+y+U[0]-m,W=x+M+U[1]-p,z=S+C+U[2]-_,Y=H*H+W*W+z*z;Y<T?(R=T,T=Y,P=k):Y<R&&(R=Y)}T=Math.sqrt(T),R=Math.sqrt(R),t[h++]=Math.max(0,Math.min(255,(g-.5)*1.7*255+127)),t[h++]=Math.min(255,T*235),t[h++]=Math.min(255,(R-T)*300),t[h++]=l[P]*255}let u=new Bs(t,s,s,s);return u.format=qe,u.minFilter=u.magFilter=Ue,u.wrapS=u.wrapT=u.wrapR=Ns,u.needsUpdate=!0,u}var Wr=D;function qr(s,t,e,i={}){let n={uMask:{value:t?t.rt.texture:null},uLow:{value:t?t.low:null},uSkin:{value:s.skin},uSkin2:{value:s.skin2||s.skin},Qi:{value:new Nt},uC:{value:new Wr},uS:{value:1},uTh:{value:s.th||.06},uInk:{value:s.ink},uPith:{value:s.pith},uZest:{value:s.zest},uP0:{value:s.p0},uP1:{value:s.p1},uP2:{value:s.p2},uSky:{value:s.sky},uEyeDir:{value:new Wr(0,0,1)},uBlink:{value:0},uLid:{value:0},uTime:{value:0},uN:{value:e},uKnife:{value:new Wr(0,0,1)},uKnifeR:{value:0},uPoke:{value:new ne(0,0,1,0)},uBare:{value:i.bare?1:0},uLump:{value:new ne(0,0,1,0)},uNow:{value:0},uHeal:{value:0},uDark:{value:0},uGlow:{value:0},uMir:{value:new Wr(1,1,1)},uBand:{value:[0,0,0,0,0,0,0]},uGrain:{value:0},uFade:{value:1},uSun:{value:new Wr(0,0,1)},uGloss:{value:s.gloss||0}},r={PULP:s.pulp};s.pulp==="skin"&&(r.PULP=99,r.ONION=1),s.heal&&(r.HEAL=1),s.lump&&(r.LUMP=1),s.dark&&(r.DARK=1),s.bands&&(r.BANDS=1),s.phase&&(r.PHASE=1),i.inside&&(r.INSIDE=1),i.mini&&(r.MINI=1);let o=new Gt(i.inside?new Wi(8,32,24):new Wi(1.03,40,28),new Xt({uniforms:n,defines:r,side:i.inside?Oe:Di,vertexShader:"varying vec3 w;uniform vec3 uC;uniform float uS;void main(){w=position*uS+uC;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`
precision highp float;precision highp samplerCube;
uniform samplerCube uMask,uLow,uSkin,uSkin2;uniform mat3 Qi;uniform vec3 uC;uniform float uS,uTh,uTime,uKnifeR,uBare,uNow,uHeal,uDark,uGlow,uLid,uFade,uGloss;uniform vec3 uInk,uPith,uZest,uSky,uKnife;uniform vec3 uMir,uSun;uniform vec4 uPoke,uLump;varying vec3 w;
#ifdef BANDS
uniform float uBand[7];
vec3 bnd(vec3 p){int i=int(clamp(floor((p.y+1.)*3.5),0.,6.));float a=uBand[i],c=cos(a),s=sin(a);return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);}
#else
vec3 bnd(vec3 p){return p;}
#endif
${Yi}${Ve}${xi}
#if PULP!=99
${_u}
#else
uniform vec3 uP0,uP1,uP2;
#endif
float hole(vec3 q){ // 1 where the skin has gone. q in fruit space
 #ifdef MINI
 return uBare;
 #else
 q=bnd(q);vec4 m=texture(uMask,q);float lo=texture(uLow,q).r;float h=m.r;
 #ifdef HEAL
 float age=mod(uNow-m.g+1.,1.);float e=(nz(q*2.4).r-.5)*.045;h*=smoothstep(uHeal+.012,uHeal-.012,age+e);
 #endif
 return max(max(h,smoothstep(.45,.55,lo)*step(.02,lo)),uBare);
 #endif
}
vec3 skinAt(vec3 q){return texture(uSkin,q).rgb;}
void main(){
 vec3 ro=(cameraPosition-uC)/uS,rd=normalize(w-cameraPosition);ro*=uMir;rd*=uMir;
 vec3 L=normalize(vec3(-.52,.72,.62)*uMir);vec3 col;float alpha=1.;
 #ifdef INSIDE
 float t0=1.;vec3 p=rd;vec3 q=Qi*p;
 #else
 float b=dot(ro,rd),cc=dot(ro,ro)-1.;float disc=b*b-cc;if(disc<0.)discard;float t0=-b-sqrt(disc);vec3 p=ro+rd*t0;vec3 q=Qi*p;float rin=1.-uTh;
 float fw=length(fwidth(p));
 #ifdef LUMP
 {vec3 c=uLump.xyz;float d=length(q-c);float hh=uLump.w*exp(-d*d*42.);q=normalize(q-(c-q*dot(c,q))*hh*.5);}
 #endif
 #endif
 #ifndef INSIDE
 float h0=hole(q);
 if(h0<.5){ // printed skin
  vec3 n=p;
  #ifdef LUMP
  {vec3 c=uLump.xyz;vec3 qq=Qi*p;vec3 r=qq-c;float d2=dot(r,r);vec3 g=r*exp(-d2*42.)*uLump.w*14.;n=normalize(n+g*Qi);}
  #endif
  {vec3 r=q-uPoke.xyz;n=normalize(n-(r*exp(-dot(r,r)*60.)*uPoke.w*9.)*Qi);}
  float df=dot(n,L);vec3 bq=bnd(q);vec3 sk=skinAt(bq);
  #ifdef HEAL
  {vec4 wm=texture(uMask,q);float was=max(wm.r,wm.b);sk=mix(sk,mix(vec3(.72,.86,.32),vec3(.5,.72,.2),nz(q*3.).r),smoothstep(.4,.6,was)*.8);}
  #endif
  float lost=0.;
  #ifndef MINI
  lost=texture(uLow,bq).g;
  #endif
  // engraver's shading: lines that thicken into the dark, fixed to the light, not to the fruit
  vec3 hv=normalize(vec3(.42,.86,-.2));float hc=acos(clamp(dot(p,hv),-1.,1.));float dark=smoothstep(.42,-.55,df);
  float hn=nz(p*.9).r*.12;float ha=stripes(hc*(23.)+hn,dark*.74);float hb=stripes(dot(p,normalize(vec3(-.8,.3,.5)))*25.+hn,clamp(dark*1.5-.85,0.,1.)*.6);
  float g=dot(sk,vec3(.33));col=mix(sk,uInk,ha*.72);col=mix(col,uInk,hb*.6);col*=mix(1.06,.8,dark);
  float fr=1.-max(dot(n,-rd),0.);col=mix(col,uInk,smoothstep(.86,.97,fr)*.85);
  float hl=max(dot(reflect(rd,n),L),0.);col+=vec3(1.,.97,.9)*(smoothstep(.955,.975,hl)*.18*(1.-dark)+uGloss*(smoothstep(.985,.992,hl)*.7+pow(hl,8.)*.22));
  if(lost>.02){float gr=dot(col,vec3(.3,.5,.2));col=mix(col,mix(uSky,vec3(gr),.55)*.9,lost*.62);}
  // the zest bruises dark right along the cut
  #ifndef MINI
  {vec3 e1=normalize(cross(q,vec3(.3,.8,.5))),e2=cross(q,e1);float k=.012;float s=hole(normalize(q+e1*k))+hole(normalize(q-e1*k))+hole(normalize(q+e2*k))+hole(normalize(q-e2*k));col=mix(col,uInk,smoothstep(0.,2.,s)*.55);}
  #endif
  #ifdef PHASE
  {float li=smoothstep(-.07,.05,dot(q,uSun)+(nz(q*2.3).r-.5)*.10);vec3 dk=mix(uSky*.75,sk*vec3(.20,.22,.42),.55);dk=mix(dk,uInk,stripes(dot(p,normalize(vec3(.42,.86,-.2)))*30.,.3)*.5);col=mix(dk,col,li);}
  #endif
  #ifdef DARK
  {float gl=0.;vec3 e1=normalize(cross(q,vec3(.3,.8,.5))),e2=cross(q,e1);float ro0=nz(vec3(gl_FragCoord.xy*.13,.3)).a*6.2831;for(int i=0;i<14;i++){float k=.03+.5*sqrt(float(i)/14.)*float(i)/14.;float a=ro0+float(i)*2.39996;gl+=hole(normalize(q+(e1*cos(a)+e2*sin(a))*k))*(1.-float(i)/15.);}gl*=.2;
   float kn=length(q-uKnife);gl+=exp(-kn*kn*9.)*uKnifeR;col=mix(uSky*.55,sk*1.25,clamp(gl*.95,0.,1.))+uP1*gl*gl*.22;col=mix(col,uInk,smoothstep(.9,.98,fr)*.6);}
  #endif
 }else{
  float db=b*b-(dot(ro,ro)-rin*rin);bool core=db>0.;float te=core?-b-sqrt(db):-b;vec3 pp=p;bool wall=false;
  #ifndef MINI
  for(int i=1;i<=9;i++){float tt=mix(t0,te,float(i)/9.);vec3 s=ro+rd*tt;if(hole(normalize(Qi*s))<.5){float lo=mix(t0,te,float(i-1)/9.),hi=tt;for(int j=0;j<3;j++){float md=(lo+hi)*.5;if(hole(normalize(Qi*(ro+rd*md)))<.5)hi=md;else lo=md;}pp=ro+rd*hi;wall=true;break;}}
  if(!wall&&!core){float t2=-b+sqrt(disc);for(int i=1;i<=6;i++){vec3 s=ro+rd*mix(-b,t2,float(i)/6.);float hh=hole(normalize(Qi*s));if(hh<.5){pp=s;wall=true;break;}}}
  #endif
  if(wall){float dep=clamp((length(pp)-rin)/uTh,0.,1.);vec3 ql=Qi*pp;float f=nz(ql*2.6).r;col=mix(uPith*(.9+.14*f),uZest,smoothstep(.80,.9,dep));vec3 gn=normalize(pp);col*=mix(.62,1.06,clamp(dep*1.3,0.,1.))*(.88+.18*dot(gn,L));col=mix(col,mix(uPith,uP0,.6),(1.-dep)*(1.-dep)*.5);}
  else if(core){vec3 pc=(ro+rd*te)/rin;vec3 l=Qi*pc;vec3 dl=Qi*rd;float ndv=max(dot(pc,-rd),0.);
   #ifdef ONION
   vec3 sk=texture(uSkin2,l).rgb;float df=dot(pc,L);float dk=smoothstep(.42,-.55,df);float hc=acos(clamp(dot(pc,normalize(vec3(.42,.86,-.2))),-1.,1.));col=mix(sk,uInk,stripes(hc*23.,dk*.7)*.7);col*=mix(1.02,.8,dk);col=mix(col,uInk,smoothstep(.88,.98,1.-ndv)*.8);
   #else
   {vec3 r=l-uPoke.xyz;float dd=dot(r,r);dl-=r*exp(-dd*40.)*uPoke.w*2.;}
   float gl;vec3 bp;col=pulp(l,normalize(dl),ndv,gl,bp);vec3 n=normalize(pc+(bp-(r3(uPoke,l))*uPoke.w*7.)*Qi);
   float df=dot(n,L)*.5+.5;col*=mix(.66,1.12,df);vec3 rf=reflect(rd,normalize(pc+(bp*.22-(r3(uPoke,l))*uPoke.w*7.)*Qi));float s1=max(dot(rf,L),0.);float s2=max(dot(rf,normalize(vec3(.7,-.25,.65))),0.);
   // window-shaped highlight: reads as wet
   vec3 lt=normalize(cross(L,vec3(0,1,0))),lb=cross(L,lt);vec2 wn=vec2(dot(rf,lt),dot(rf,lb));float win=smoothstep(.17,.145,abs(wn.x))*smoothstep(.2,.175,abs(wn.y))*step(0.,dot(rf,L))*(1.-smoothstep(.016,.008,abs(wn.x))*.8);
   col+=vec3(1.,.98,.94)*(win*.75+pow(s1,60.)*.5)*gl+uP1*pow(s2,7.)*.35*gl;
   #if PULP==5
   {float yy=abs(dot(pc,normalize(vec3(.1,.97,.2)))+.12*(1.-uLid));float lid=1.12*(1.-uLid);if(yy>lid){col=mix(uPith,vec3(.95,.6,.55),.5)*mix(.7,1.05,df);col=mix(col,uInk,(1.-smoothstep(.02,.035,yy-lid))*.9);col=mix(col,uInk,stripes(yy*16.,.12)*.35);}}
   #endif
   #endif
   #ifndef MINI
   vec3 ls=normalize(pc*rin+L*uTh*1.15),l2=normalize(pc*rin+L*uTh*.6);float sh=.5*(1.-hole(Qi*ls))+.5*(1.-hole(Qi*l2));col*=mix(vec3(1.),mix(vec3(.38),uP0,.25),sh*.72);
   {vec3 e1=normalize(cross(pc,vec3(.3,.8,.5))),e2=cross(pc,e1);float k=.05;float s=hole(Qi*normalize(pc+e1*k))+hole(Qi*normalize(pc-e1*k))+hole(Qi*normalize(pc+e2*k))+hole(Qi*normalize(pc-e2*k));col*=mix(.8,1.,s*.25);}
   #endif
   col+=uP1*uGlow*(.25+.5*pow(1.-ndv,2.));
   float er=smoothstep(0.,.05*1.,db);alpha=er;col=mix(uP0*.7,col,.4+.6*er);}
  else discard;}
 #endif
 float g=nz(vec3(gl_FragCoord.xy*.011,.5)).r;col*=.965+.07*g;if(uFade<1.){float nn=nz(vec3(gl_FragCoord.xy*.043,.1)).r;if(nn>uFade)discard;}
 gl_FragColor=vec4(col,1.);
}`.replace(`void main(){
 vec3 ro`,`vec3 r3(vec4 k,vec3 l){vec3 r=l-k.xyz;return r*exp(-dot(r,r)*40.);}
void main(){
 vec3 ro`)}));return o.frustumCulled=!1,o.u=n,o}var dn=D;var Xr=new dn,$i=new dn,sr=new dn,fg=new dn,rr=.036,or=(s,t,e)=>{fg.crossVectors(s,t).normalize();let i=Math.cos(e),n=Math.sin(e),r=s.x,o=s.y,a=s.z;s.set(r*i+t.x*n,o*i+t.y*n,a*i+t.z*n).normalize(),t.set(t.x*i-r*n,t.y*i-o*n,t.z*i-a*n),t.addScaledVector(s,-t.dot(s)).normalize()},Ru=(s,t,e)=>{sr.crossVectors(t,s);let i=Math.cos(e),n=Math.sin(e);s.set(s.x*i+sr.x*n,s.y*i+sr.y*n,s.z*i+sr.z*n)},Xa=class{constructor(t,e){this.m=t,this.rules=e,this.serial=0,this.p=new dn(0,0,1),this.h=new dn(1,0,0),this.v=0,this.active=!1,this.nodes=[],this.rail=0,this.clean=0,this.time=0,this.ev=[],this.width=1}get w(){return this.rules.w}look(t,e){let i=this.band?this.band(t):t,n=this.m.at(i.x,i.y,i.z);return n===Xe?0:n===ir?2:n>e-this.guard?0:1}side(t,e,i,n){Xr.crossVectors(t,e).multiplyScalar(i);for(let r=.012;r<n;r+=.012){$i.copy(t).addScaledVector(Xr,r).normalize();let o=this.look($i,this.serial);if(o)return{d:r,k:o}}return{d:n,k:0}}clearAhead(t,e,i){for(let n=.03;n<=i;n+=.02)if($i.copy(t).multiplyScalar(Math.cos(n)).addScaledVector(e,Math.sin(n)),this.look($i,this.serial))return n;return i+.001}start(t,e){this.guard=Math.ceil(2.3*this.w/rr),this.p.copy(t),this.h.copy(e).addScaledVector(t,-e.dot(t)).normalize(),this.active=!0,this.nodes=[],this.v=0,this.serial+=400,this.rail=0,this.clean=0,this.len=0,this.minSide=0,this.firstSerial=this.serial,this.add(!0)}step(t,e,i){let n=this.rules,r=this.w;if(this.time+=t,!this.active)return;let o=n.speed*i;n.speedAt&&(o*=n.speedAt(this.p,this.h));let a=n.glide?i>.02?1.6:.55:11;this.v+=(o-this.v)*(1-Math.exp(-t*a)),i<.02&&this.v<.03&&(this.v=0);let l=this.v*t,c=r*(n.turn||1.05);for(;l>1e-5&&this.active;){let h=Math.min(l,.012);l-=h;let u=0;if(e&&i>.02){let P=Xr.copy(e).addScaledVector(this.p,-e.dot(this.p));P.lengthSq()>1e-6&&(P.normalize(),u=Math.atan2($i.crossVectors(this.h,P).dot(this.p),this.h.dot(P)))}n.grain&&(u+=n.grain(this.p,this.h)*.6*(i>.02?1:0)),sr.copy(this.p);let d=this._fp||(this._fp=new dn),f=this._fh||(this._fh=new dn);d.copy(this.p),f.copy(this.h),or(d,f,.05);let v=r*2.1,g=this.side(d,f,1,v),m=this.side(d,f,-1,v),p=g.d<m.d?g:m,_=g.d<m.d?1:-1;this.rail+=((p.k===1&&p.d<r*1.35&&p.d>r*.55?1:0)-this.rail)*Math.min(1,h*14);let w=h/c;if(p.d<v){let P=r*.98,y=p.d-P;if(y<0)u=_>0?Math.min(u,y/r*1.5):Math.max(u,-y/r*1.5),w*=1+1.6*Math.min(1,-y/r*2);else if(p.k===1&&Math.abs(u)<.75&&y<r*.8){let M=Math.min(.5,y/r*.9)*_;u=u*.45+M*.8}}let x=Math.max(-w,Math.min(w,u)),S=r*.95;if(this.clearAhead(this.p,this.h,S)<S){let P=0,y=-1;for(let k=1;k<=9;k++)for(let U of[1,-1]){let H=U*k*.19;f.copy(this.h),Ru(f,this.p,H);let W=this.clearAhead(this.p,f,r*1.7),z=W-Math.abs(H)*.045-Math.abs(H-Math.max(-1.5,Math.min(1.5,u)))*.02;z>y&&(y=z,P=H)}let M=this.clearAhead(this.p,this.h,.05);if(M<.05&&y<r*.75){this.end();return}let C=h/(r*.5);if(x=Math.max(-C,Math.min(C,P)),M<.045){if(this.stuck=(this.stuck||0)+1,this.stuck>26){this.end();return}}else this.stuck=0}else this.stuck=0;Ru(this.h,this.p,x),or(this.p,this.h,h),this.len+=h,this.nodes[this.nodes.length-1].p.angleTo(this.p)>=rr&&this.add(!1)}}add(t){let e=this.w,i={p:this.p.clone(),t:this.h.clone(),b:new dn().crossVectors(this.p,this.h).normalize(),L:e,R:e,kg:0,mark:0,s:this.serial},n=this.side(this.p,this.h,-1,e*1.85),r=this.side(this.p,this.h,1,e*1.85);i.L=n.k===1?n.d+.008:n.k===2?Math.min(e,n.d):e,i.R=r.k===1?r.d+.008:r.k===2?Math.min(e,r.d):e;let o=this.nodes[this.nodes.length-1];if(o){i.L=Math.max(o.L-.022*2,Math.min(o.L+.022,i.L)),i.R=Math.max(o.R-.022*2,Math.min(o.R+.022,i.R)),Xr.crossVectors(o.p,i.p).normalize();let l=o.p.angleTo(i.p);$i.copy(o.t).applyAxisAngle(Xr,l),i.kg=Math.atan2(sr.crossVectors($i,i.t).dot(i.p),$i.dot(i.t)),i.ds=l}else i.L=i.R=e*.35,i.ds=rr,this.onNode&&this.onNode(i);if(this.serial++,i.s=this.serial,this.nodes.push(i),i.at=this.time,o){let a=c=>{let h=(c>0?i.R:i.L)+.034;return $i.copy(i.p).addScaledVector(i.b,c*h).normalize(),this.look($i,this.serial)===1?.034:0};i.gL=a(-1),i.gR=a(1),this.m.strip({p:o.p,b:o.b,L:o.L+(o.gL||0),R:o.R+(o.gR||0)},{p:i.p,b:i.b,L:i.L+i.gL,R:i.R+i.gR},this.rules.tv?this.rules.tv(this.time):0);let l=this.m.mark(o,i,this.serial,this.time,this.bandXZ);this.onNode&&this.onNode(i),this.ev.push({k:"cut",n:i,got:l}),l<.15*rr*e?(this.dry=(this.dry||0)+1,this.dry>14&&!this.rules.endless&&this.end()):this.dry=0}this.nodes.length>=(this.rules.maxNodes||1500)&&this.end()}end(){this.active&&(this.active=!1,this.v=0,this.ev.push({k:"end"}))}};var fn=D,bc=[0,0,0],zn=[];{for(let e=0;e<=6;e++)zn.push([-1+2*e/6,0,0]);for(let e=0;e<=2;e++)zn.push([1,e/2,1]);for(let e=0;e<=6;e++)zn.push([1-2*e/6,1,2]);for(let e=0;e<=2;e++)zn.push([-1,1-e/2,1])}var On=zn.length,wc={};function pg(s){if(wc[s])return wc[s];let t=new Ne,e=new Float32Array(s*On*4),i=new Uint32Array((s-1)*(On-1)*6);for(let r=0,o=0;r<s;r++)for(let a=0;a<On;a++)e[o++]=r,e[o++]=zn[a][0],e[o++]=zn[a][1],e[o++]=zn[a][2];let n=0;for(let r=0;r<s-1;r++)for(let o=0;o<On-1;o++){let a=r*On+o,l=a+1,c=a+On,h=c+1;i[n++]=a,i[n++]=l,i[n++]=c,i[n++]=l,i[n++]=h,i[n++]=c}return t.setAttribute("position",new Ee(e.subarray(0,s*On*3),3)),t.setAttribute("k",new Ee(e,4)),t.setIndex(new Ee(i,1)),t.boundingSphere=new Vi(new fn,1e6),wc[s]=t}var Za=`
attribute vec4 k;uniform highp sampler2D uD;uniform float uN1,uTh,uScale,uFlat;uniform vec2 uSlim;uniform vec3 uOff,uMir;uniform vec4 uTaper;
varying vec3 vSkin,vN,vW;varying float vSide,vGlow,vV,vS,vDep;
vec4 T(int i,int r){return texelFetch(uD,ivec2(i,r),0);}
void main(){int i=int(k.x);int m=int(uN1);i=min(i,m);vec4 a=T(i,0),b=T(i,1),c=T(i,2),d=T(i,3);
 vec3 p0=T(max(i-1,0),0).xyz,p1=T(min(i+1,m),0).xyz;vec3 t=normalize(p1-p0+vec3(1e-6));vec3 n=normalize(b.xyz);n=normalize(n-t*dot(n,t));vec3 bi=cross(n,t);
 float fi=float(i),e0=fi/uTaper.x,e1=(float(m)-fi)/uTaper.y;float tp=sqrt(clamp(e0*(2.-min(e0,1.)),.0004,1.));if(e0>=1.)tp=1.;float te=e1>=1.?1.:sqrt(clamp(e1*(2.-e1),.0004,1.));te=mix(1.,te,uTaper.z);tp=mix(1.,tp,uTaper.w);
 float sl=mix(1.,uSlim.x,smoothstep(0.,uSlim.y,float(m)-fi));tp*=sl;float w=(k.y<0.?a.w:b.w)*k.y*tp*te;float w0=(k.y<0.?a.w:b.w)*k.y;
 float th=uTh*(k.z)*min(1.,tp*te*1.4);float cup=w*w*(1.-uFlat)*.42;
 vec3 P=a.xyz+bi*w-n*(th+cup);P*=uMir;P=P*uScale+uOff;
 vec3 N=k.w<.5?normalize(n+bi*w*.8*(1.-uFlat)):(k.w>1.5?-n:bi*sign(k.y));N*=uMir;
 vSkin=c.xyz+d.xyz*w0;vN=N;vW=P;vSide=k.w;vGlow=c.w;vV=k.y;vS=d.w;vDep=k.z;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,Cu=`
precision highp float;uniform samplerCube uSkin;uniform vec3 uInk,uPith,uGlowC,uZest;uniform float uTime,uMirror,uShade,uFade;varying vec3 vSkin,vN,vW;varying float vSide,vGlow,vV,vS,vDep;
${Ve}${xi}
void main(){vec3 d=normalize(vW-cameraPosition);vec3 N=normalize(vN);if(vSide<.5||vSide>1.5)if(dot(N,d)>0.)N=-N;vec3 L=normalize(vec3(-.5,.75,.65));float df=dot(N,L)*.5+.5;vec3 c;
 vec3 q=normalize(vSkin);float hv=dot(vW,vec3(.36,.8,.2));
 if(vSide<.5){vec4 s=texture(uSkin,q);c=s.rgb;float dark=clamp(1.-df*1.25,0.,1.);c=mix(c,uInk,stripes(hv*26.,dark*.62)*.55);c*=mix(.86,1.05,df);
  c=mix(c,uInk,smoothstep(.93,.985,abs(vV))*.55);float sp=pow(max(dot(reflect(d,N),L),0.),26.);c+=sp*.16;}
 else if(vSide>1.5){float f=nz(q*2.3).r;c=uPith*(.93+.1*f);c=mix(c,mix(uPith,uZest,.45),smoothstep(.55,.8,nz(q*5.1).r)*.35);c*=mix(.72,1.04,df);c=mix(c,mix(uPith,uInk,.5),stripes(hv*22.+f*.6,clamp(.75-df,0.,1.)*.7)*.4);c=mix(c,uZest,smoothstep(.9,1.,abs(vV))*.5);}
 else{c=mix(uZest,uPith,smoothstep(.12,.34,vDep));c*=mix(.8,1.05,df);}
 c=mix(c,uGlowC,clamp(vGlow,0.,1.)*(vSide<.5?.75:.5));c+=uGlowC*max(0.,vGlow-.6)*.5;c=mix(c,uGlowC*0.+c*uShade,1.);
 float g=nz(vec3(gl_FragCoord.xy*.011,.5)).r;c*=.965+.07*g;if(uFade<1.){float n=nz(vec3(gl_FragCoord.xy*.043,.1)).r;if(n>uFade)discard;}
 gl_FragColor=vec4(c,1.);}`,Pu="uniform vec3 uCol;varying float vSide;void main(){gl_FragColor=vec4(uCol,1.);}",ki=class{constructor(t,e){this.max=t,this.n=0,this.d=new Float32Array(t*4*4),this.tex=new Rn(this.d,t,4,qe,vi),this.tex.needsUpdate=!0,this.x=new Float32Array(t*3),this.v=new Float32Array(t*3),this.nm=new Float32Array(t*3),this.kg=new Float32Array(t),this.ds=new Float32Array(t),this.glow=new Float32Array(t),this.age=new Float32Array(t),this.tx=new Float32Array(t*3);let i=this.u={uD:{value:this.tex},uN1:{value:0},uTh:{value:e.th||.055},uScale:{value:1},uFlat:{value:0},uSlim:{value:new Bt(1,10)},uOff:{value:new fn},uMir:{value:new fn(1,1,1)},uTaper:{value:new ne(12,6,0,1)},uSkin:{value:e.skin},uInk:{value:e.ink},uPith:{value:e.pith},uZest:{value:e.zest},uGlowC:{value:e.glow},uTime:{value:0},uMirror:{value:0},uShade:{value:1},uFade:{value:1},uN:{value:e.noise}};this.mat=new Xt({uniforms:i,vertexShader:Za,fragmentShader:Cu,side:Te}),this.mesh=new Gt(pg(t),this.mat),this.mesh.frustumCulled=!1,this.look=e,this.mode="peel",this.T=new fn,this.N=new fn,this.t=0,this.seed=Math.random()*100,this.curl=e.curl||.4,this.sgn=1,this.R=1,this.inside=!1,this.group=new Li,this.group.add(this.mesh),this.notes=[]}addMirror(){let t={...this.u,uMir:{value:new fn(-1,1,1)}},e=new Gt(this.mesh.geometry,new Xt({uniforms:t,vertexShader:Za,fragmentShader:Cu,side:Te}));e.frustumCulled=!1,this.mirU=t,this.mesh2=e,this.group.add(e)}addShadow(t){let e={...this.u,uCol:{value:t}};this.shU={...e,uOff:{value:new fn}};let i=this.shadow=new Gt(this.mesh.geometry,new Xt({uniforms:this.shU,vertexShader:Za,fragmentShader:Pu,side:Te,depthWrite:!1}));if(i.frustumCulled=!1,i.renderOrder=-5,i.visible=!1,this.group.add(i),this.mirU){this.shU2={...this.mirU,uCol:{value:t},uOff:this.shU.uOff};let n=this.shadow2=new Gt(this.mesh.geometry,new Xt({uniforms:this.shU2,vertexShader:Za,fragmentShader:Pu,side:Te,depthWrite:!1}));n.frustumCulled=!1,n.renderOrder=-5,n.visible=!1,this.group.add(n)}}push(t,e,i,n){if(this.n>=this.max)return;let r=this.n++,o=this.d,a=this.max;this.setRest(r,t),this.x.set([e.x,e.y,e.z],r*3),this.nm.set([i.x,i.y,i.z],r*3),this.v.fill(0,r*3,r*3+3),this.age[r]=0,this.glow[r]=1}setRest(t,e){let i=this.d,n=this.max;this.kg[t]=e.kg,this.ds[t]=e.ds;let r=t*4;i[r+3]=e.L*this.R,r+=n*4,i[r+3]=e.R*this.R,r+=n*4,i[r]=e.p.x,i[r+1]=e.p.y,i[r+2]=e.p.z,r+=n*4,i[r]=e.b.x/this.R,i[r+1]=e.b.y/this.R,i[r+2]=e.b.z/this.R,i[r+3]=t}peel(t,e,i,n,r,o,a){let l=this.n;if(!l)return;let c=this.x,h=this.v,u=this.nm,d=this.R;this.t+=t;let f=n.x,v=n.y,g=n.z,m=i.x,p=i.y,_=i.z,w=e.x,x=e.y,S=e.z,T=r,R=t*60,P=Math.exp(-t*4.2),y=this.inside?-1:1;for(let M=l-1;M>=0;M--){let C=(M===l-1?r:this.ds[M+1])*d;T+=C/d,this.age[M]+=t;let k=Math.min(1,Math.max(0,(T-.03)/.3)),U=k*k*(3-2*k),H=Math.sin(M*.11+this.seed)*.5+Math.sin(M*.043+this.seed*2)*.5,W=Math.min(1,Math.max(0,(T-.22)/.35)),z=(-y*(1-U)+U*(1/this.curl)*.9*(1-W))/d,Y=(M===l-1?0:this.kg[M+1]/(this.ds[M+1]||1))/d*y*(1-.8*W),B=p*g-_*v,nt=_*f-m*g,ht=m*v-p*f,mt=f-C*(z*m+Y*B),Lt=v-C*(z*p+Y*nt),Yt=g-C*(z*_+Y*ht),Ft=1/Math.hypot(mt,Lt,Yt);if(mt*=Ft,Lt*=Ft,Yt*=Ft,this.stream&&T>.16){let Qt=this.stream(T+.3,bc),At=Math.hypot(w,x,S)||1,Tt=Qt[0]-w,pt=Qt[1]-x,$t=Qt[2]-S,ot=1/(Math.hypot(Tt,pt,$t)||1),Rt=this.inside?0:Math.max(0,1.62*d-At)*4.2/d*Math.max(0,1.3-T);Tt=Tt*ot+w/At*Rt,pt=pt*ot+x/At*Rt,$t=$t*ot+S/At*Rt,ot=C/d*5.2*Math.min(1,(T-.16)/.3),mt-=Tt*ot,Lt-=pt*ot,Yt-=$t*ot,Ft=1/Math.hypot(mt,Lt,Yt),mt*=Ft,Lt*=Ft,Yt*=Ft}let qt=m+C*z*f,Z=p+C*z*v,K=_+C*z*g,ft=w-C*mt,Pt=x-C*Lt,_t=S-C*Yt,st=M*3;if(this.stream&&T>.5){let Qt=this.stream(T,bc),At=.55*Math.min(1,(T-.5)/.8);ft+=(Qt[0]-ft)*At,Pt+=(Qt[1]-Pt)*At,_t+=(Qt[2]-_t)*At}if(T<.05)c[st]=ft,c[st+1]=Pt,c[st+2]=_t,h[st]=h[st+1]=h[st+2]=0;else{let Qt=c[st],At=c[st+1],Tt=c[st+2],pt=Math.min(1,T*.6);h[st]=h[st]*P+o.x*pt*t,h[st+1]=h[st+1]*P+o.y*pt*t,h[st+2]=h[st+2]*P+o.z*pt*t;let $t=Qt+h[st]*t,ot=At+h[st+1]*t,Rt=Tt+h[st+2]*t,we=1-Math.pow(1-(T<.4?.7:T<1.6?.42:.3),R);if($t+=(ft-$t)*we,ot+=(Pt-ot)*we,Rt+=(_t-Rt)*we,!this.inside){let q=Math.hypot($t,ot,Rt),bt=d*1.03;if(q<bt&&T>.12){let it=bt/q;$t*=it,ot*=it,Rt*=it}}let ye=w-$t,A=x-ot,b=S-Rt,O=C/(Math.hypot(ye,A,b)||1);$t=w-ye*O,ot=x-A*O,Rt=S-b*O;let X=1/Math.max(t,.004);h[st]+=(($t-Qt)*X-h[st])*.55,h[st+1]+=((ot-At)*X-h[st+1])*.55,h[st+2]+=((Rt-Tt)*X-h[st+2])*.55;let J=Math.hypot(h[st],h[st+1],h[st+2]);if(J>9){let q=9/J;h[st]*=q,h[st+1]*=q,h[st+2]*=q}c[st]=$t,c[st+1]=ot,c[st+2]=Rt}f=(w-c[st])/C,v=(x-c[st+1])/C,g=(S-c[st+2])/C;let De=1-Math.pow(.35,R);qt=u[st]+(qt-u[st])*De,Z=u[st+1]+(Z-u[st+1])*De,K=u[st+2]+(K-u[st+2])*De;let I=qt*f+Z*v+K*g;qt-=I*f,Z-=I*v,K-=I*g,Ft=1/(Math.hypot(qt,Z,K)||1),u[st]=m=qt*Ft,u[st+1]=p=Z*Ft,u[st+2]=_=K*Ft,w=c[st],x=c[st+1],S=c[st+2],this.glow[M]*=Math.exp(-t*7)}this.upload(e,i,null)}carry(t,e,i,n){let r=this.n,o=this.x,a=this.nm,l=this.R,c=new fn,h=new fn,u=n;this.u.uSlim.value.set(.2,30);for(let d=r-1;d>=0;d--){u+=d===r-1?0:this.ds[d+1];let f=d*3,v=Math.min(1,Math.max(0,(u-.04)/1.05)),g=v*v*(3-2*v),m=0,p=0,_=0,w=0,x=0,S=1;if(g<1){let P=this.d,y=this.max*8+d*4;c.set(P[y],P[y+1],P[y+2]).applyQuaternion(i),w=-c.x,x=-c.y,S=-c.z,m=c.x*l,p=c.y*l,_=c.z*l}let T=this.stream(u,bc),R=Math.hypot(T[0],T[1])||1;o[f]=m+(T[0]-m)*g,o[f+1]=p+(T[1]-p)*g,o[f+2]=_+(T[2]-_)*g-Math.sin(g*Math.PI)*.5,h.set(w+(-T[0]/R-w)*g,x+(-T[1]/R-x)*g,S+(-.55-S)*g).normalize(),a[f]=h.x,a[f+1]=h.y,a[f+2]=h.z,this.glow[d]*=.9}this.upload(t,e,null)}flatten(){let t=this.n,e=new Float32Array(t*2),i=0,n=0,r=0;for(let o=0;o<t;o++)if(e[o*2]=n,e[o*2+1]=r,o<t-1){i+=this.kg[o+1]*(this.inside?-1:1);let a=this.ds[o+1]*this.R;n+=Math.cos(i)*a,r+=Math.sin(i)*a}return e}layout(t,e,i,n,r,o){let a=this.flatten(),l=this.n,c=0,h=0;for(let _=0;_<l;_++)c+=a[_*2],h+=a[_*2+1];c/=l,h/=l;let u=null,d=.2*this.R;for(let _=0;_<36;_++){let w=_/36*Math.PI*(o?2:1),x=Math.cos(w),S=Math.sin(w),T=9e9,R=-9e9,P=9e9,y=-9e9;for(let U=0;U<l;U+=3){let H=a[U*2]*x-a[U*2+1]*S,W=a[U*2]*S+a[U*2+1]*x;H<T&&(T=H),H>R&&(R=H),W<P&&(P=W),W>y&&(y=W)}T-=d,R+=d,P-=d,y+=d;let M=Math.min(o?t/2/(R-T):t/(R-T),e/(y-P)),C=(a[(l-1)*2]*S+a[(l-1)*2+1]*x-(P+y)/2)/(y-P),k=M*(1+.1*C);(!u||k>u.q)&&(u={q:k,sc:M,a:w,x0:T,x1:R,y0:P,y1:y})}let f=Math.cos(u.a),v=Math.sin(u.a),g=this.pressScale=Math.min(u.sc,1.15),m=o?u.x0:(u.x0+u.x1)/2,p=(u.y0+u.y1)/2;this.pressA=u.a;for(let _=0;_<l;_++){let w=a[_*2]*f-a[_*2+1]*v,x=a[_*2]*v+a[_*2+1]*f;this.tx[_*3]=(w-m)*g+i,this.tx[_*3+1]=(x-p)*g+n,this.tx[_*3+2]=r+_*35e-5}return g}press(t,e){let i=this.n,n=this.x,r=this.v,o=this.tx,a=this.nm;this.t+=t;let l=this.scale=(this.scale||1)+(this.pressScale-(this.scale||1))*(1-Math.exp(-t*5)),c=26*e*e,h=Math.exp(-t*(2.2+7*e));for(let u=0;u<i;u++){let d=u*3,f=Math.max(0,Math.min(1,e*1.9-.9*(i-1-u)/i)),v=c*f;for(let m=0;m<3;m++){let p=(o[d+m]-n[d+m])*v+(m===1?-.7*(1-f):0);r[d+m]=(r[d+m]+p*t)*h,n[d+m]+=r[d+m]*t}let g=1-Math.exp(-t*6*f);a[d]+=(0-a[d])*g,a[d+1]+=(0-a[d+1])*g,a[d+2]+=(1-a[d+2])*g,this.glow[u]*=Math.exp(-t*3.2)}this.u.uFlat.value+=(1-this.u.uFlat.value)*(1-Math.exp(-t*4)),this.upload()}swim(t,e,i,n=1){let r=this.n,o=this.x,a=this.nm,l=this.scale||1;this.t+=t,this.u.uFlat.value+=(.35-this.u.uFlat.value)*(1-Math.exp(-t*1.5));let c=(r-1)*3,h=o[c],u=o[c+1],d=o[c+2];o[c]=e.x,o[c+1]=e.y,o[c+2]=e.z,this.glow[r-1]*=Math.exp(-t*3.2);let f=1-Math.exp(-t*5);for(let p=r-2;p>=0;p--){c=p*3;let _=c+3,w=this.ds[p+1]*l*this.R,x=o[_]-o[c],S=o[_+1]-o[c+1],T=o[_+2]-o[c+2],R=Math.hypot(x,S,T)||1e-5;x/=R,S/=R,T/=R;let P=(r-1-p)*this.ds[p+1]*this.R,y=Math.sin(P*2.3/l*.55-this.t*4.6+this.seed)*.055*n*Math.min(1,P*.8)*l,M=a[_],C=a[_+1],k=a[_+2];if(x+=M*y*.5,S+=C*y*.5,T+=k*y*.5,p<r-2){let H=_+3,W=o[H]-o[_],z=o[H+1]-o[_+1],Y=o[H+2]-o[_+2],B=1/(Math.hypot(W,z,Y)||1),nt=.02;x+=W*B*nt*3,S+=z*B*nt*3,T+=Y*B*nt*3}let U=w/(Math.hypot(x,S,T)||1);o[c]=o[_]-x*U,o[c+1]=o[_+1]-S*U,o[c+2]=o[_+2]-T*U,this.glow[p]*=Math.exp(-t*3.2)}let v=i.x,g=i.y,m=i.z;for(let p=r-1;p>=0;p--){c=p*3;let _=Math.max(0,p-1)*3,w=Math.min(r-1,p+1)*3,x=o[w]-o[_],S=o[w+1]-o[_+1],T=o[w+2]-o[_+2],R=1/(Math.hypot(x,S,T)||1);x*=R,S*=R,T*=R;let P=Math.sin(p*.045+this.t*.9)*.5,y=i.x+P*.4,M=i.y+P*.6,C=i.z,k=v*x+g*S+m*T;v-=k*x,g-=k*S,m-=k*T,k=y*x+M*S+C*T,y-=k*x,M-=k*S,C-=k*T,v+=y*.08,g+=M*.08,m+=C*.08,R=1/(Math.hypot(v,g,m)||1),v*=R,g*=R,m*=R;let U=1-Math.exp(-t*7);a[c]+=(v-a[c])*U,a[c+1]+=(g-a[c+1])*U,a[c+2]+=(m-a[c+2])*U}this.upload()}upload(t,e){let i=this.n,n=this.d,r=this.max*4,o=this.x,a=this.nm,l=this.mode==="peel"?1:this.scale||1,c=i;for(let h=0;h<i;h++){let u=h*4,d=h*3;n[u]=o[d],n[u+1]=o[d+1],n[u+2]=o[d+2],n[r+u]=a[d],n[r+u+1]=a[d+1],n[r+u+2]=a[d+2],n[r*2+u+3]=this.glow[h],this._S}if(t&&i<this.max){let h=i*4;for(let u=0;u<4;u++)for(let d=0;d<4;d++)n[r*u+h+d]=n[r*u+h-4+d];n[h]=t.x,n[h+1]=t.y,n[h+2]=t.z,n[r+h]=e.x,n[r+h+1]=e.y,n[r+h+2]=e.z,c=i+1,this.tip&&(n[h+3]=this.tip.L*this.R,n[r+h+3]=this.tip.R*this.R,n[r*2+h]=this.tip.p.x,n[r*2+h+1]=this.tip.p.y,n[r*2+h+2]=this.tip.p.z,n[r*3+h]=this.tip.b.x/this.R,n[r*3+h+1]=this.tip.b.y/this.R,n[r*3+h+2]=this.tip.b.z/this.R)}this.u.uN1.value=c-1,this.mesh.geometry.drawRange.start=0,this.mesh.visible=c>2,this.count=(c-1)*(On-1)*6,this.tex.needsUpdate=!0}widths(t){if(this._S===t)return;let e=t/(this._S||1),i=this.d,n=this.max*4;for(let r=0;r<this.n;r++)i[r*4+3]*=e,i[n+r*4+3]*=e;for(let r=0;r<this.n;r++)for(let o=0;o<3;o++)i[n*3+r*4+o]/=e;this._S=t,this.u.uTh.value*=e}headFrame(t,e,i,n=2){let r=(this.n-1)*3,o=Math.max(0,this.n-1-n*2)*3,a=this.x,l=Math.max(0,this.n-1-n)*3;t.set(a[l],a[l+1],a[l+2]),e.set(a[r]-a[o],a[r+1]-a[o+1],a[r+2]-a[o+2]).normalize(),i.set(this.nm[l],this.nm[l+1],this.nm[l+2]).normalize()}dispose(){this.tex.dispose(),this.mat.dispose(),this.mesh2&&this.mesh2.material.dispose(),this.shadow&&this.shadow.material.dispose(),this.shadow2&&this.shadow2.material.dispose(),this.group.removeFromParent()}};var Bn=D;function Iu(s){let t={uA:{value:new xt},uB:{value:new xt},uM:{value:0},uAsp:{value:1},uC:{value:new Bt},uT:{value:0},uRoll:{value:new Bt},uPulse:{value:0},uN:{value:s},uDawn:{value:0},uR:{value:.3}},e=new Gt(new ni(2,2),new Xt({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`precision highp float;${Yi}${Ve}${xi}
uniform vec3 uA,uB;uniform float uM,uAsp,uT,uPulse,uR;uniform vec2 uC,uRoll;varying vec2 v;
float heart(vec2 q){q=vec2(abs(q.x),q.y);return length(q-vec2(.18,.1))-.2;}
void main(){vec2 p=(v-uC)*vec2(uAsp,1.);float r=length(p),a=atan(p.y,p.x)/6.2831;float k=0.;float vg=smoothstep(.2,1.5,r);
 if(uM<.5){float n=26.;k=stripes(a*n+uRoll.x*.35+uT*.012,mix(.62,.40,vg))*smoothstep(uR*1.02,uR*1.25,r);}
 else if(uM<1.5){vec2 g=p*5.+vec2(uRoll.x*.4,uRoll.y*.3);for(int i=1;i>=0;i--){float row=floor(g.y*1.6)-float(i)+1.;vec2 q=vec2(fract(g.x+mod(row,2.)*.5)-.5,(g.y*1.6-row)*.62);float d=length(q);if(d<.62&&q.y<.62)k=stripes(d*4.2-uT*.03,.34);}}
 else if(uM<2.5){vec2 g=p*7.+uRoll*.5;vec2 f=fract(g)-.5;float d=length(f);k=smoothstep(.02,-.02,d-mix(.10,.30,vg));}
 else if(uM<3.5){float f=nz(vec3(p*.33+uRoll*.05,.2+uT*.004)).r;k=stripes(f*15.+r*4.,.44);}
 else if(uM<4.5){vec2 g=vec2(p.x*9.+p.y*2.2+uRoll.x,p.y*5.+uT*.28+uRoll.y);vec2 id=floor(g);g.x+=h11(id.y)*3.;id=floor(g);vec2 f=fract(g)-.5;float l=.10+.24*h11(id.x*7.+id.y*3.);k=smoothstep(.07,.03,length(vec2(f.x,max(abs(f.y)-l,0.))))*step(.3,h11(id.x*3.7+id.y*9.));}
 else if(uM<5.5){vec2 g=p*6.+uRoll*.3;float row=floor(g.y);g.x+=mod(row,2.)*.5;vec2 f=fract(g)-.5;k=smoothstep(.02,-.02,length(f)-.17);k=max(k,smoothstep(.02,-.02,abs(length(f)-.3)-.025));}
 else if(uM<6.5){vec2 q=vec2(abs(p.x),p.y);float aa=atan(q.y+.6,q.x)/6.2831;k=stripes(aa*30.+uRoll.y*.3,.4);k=mix(k,1.-k,step(fract(length(q-vec2(.9,.0))*2.6-uT*.02),.5));}
 else if(uM<7.5){vec2 g=p*vec2(6.,7.)+uRoll*.4;float z=abs(fract(g.x)-.5);k=stripes(g.y+z*1.2-uT*.02,.42);}
 else if(uM<8.5){vec2 g=p*3.4+uRoll*.2;float row=floor(g.y);g.x+=mod(row,2.)*.5;vec2 f=fract(g)-.5;float d=length(f),an=atan(f.y,f.x);float pet=.23+.10*cos(an*6.);k=smoothstep(.015,-.015,d-pet);k*=1.-smoothstep(.015,-.015,abs(d-pet*.62)-.018);k=max(k,smoothstep(.012,-.012,d-.05));k=max(k,smoothstep(.01,-.01,abs(length(vec2(f.x,abs(f.y)-.5))-.13)-.014));}
 else if(uM<9.5){vec2 g=p*9.+uRoll*.6;vec2 id=floor(g),f=fract(g)-.5+.3*(vec2(h11(id.x*3.+id.y*17.),h11(id.x*11.+id.y*5.))-.5);float on=step(.62,h11(id.x*7.+id.y*13.));float tw=.6+.4*sin(uT*1.4+id.x*9.+id.y*4.);k=on*smoothstep(.05,.0,min(abs(f.x),abs(f.y))*(1.+6.*length(f))-.012*tw)*step(length(f),.32)*1.6;}
 else if(uM<10.5){float w=sin(p.x*5.+uRoll.x+floor(p.y*7.+uRoll.y*.5)*1.3)*.10;k=stripes(p.y*7.+uRoll.y*.5+w*1.8,.4);}
 else {k=stripes(a*18.+uT*.02+uRoll.x*.3,.98*.5)*smoothstep(uR*.9,uR*1.05,r);}
 vec3 c=mix(uA,uB,clamp(k,0.,1.6));c=mix(c,uB,smoothstep(.7,2.1,r)*.55);c+=(vec3(1.)-c)*uPulse*.12*smoothstep(1.3,.2,r);
 float g=nz(vec3(gl_FragCoord.xy*.0065,.5)).r;float g2=nz(vec3(gl_FragCoord.xy*.05,.1)).a;c*=.955+.07*g+.03*g2;gl_FragColor=vec4(c,1.);}`}));return e.frustumCulled=!1,e.renderOrder=-10,e.u=t,e}function hs(s){let t={uInk:{value:s},uOpen:{value:0},uLook:{value:new Bt},uJoy:{value:0}},e=new In,i=new ni(2,2);e.index=i.index,e.attributes.position=i.attributes.position,e.attributes.uv=i.attributes.uv;let n=new mi(new Float32Array(8),4).setUsage(Dn);e.setAttribute("o",n),e.instanceCount=2;let r=new Gt(e,new Xt({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 o;varying vec2 v;void main(){v=position.xy;vec4 p=viewMatrix*vec4(o.xyz,1.);p.xy+=position.xy*o.w;p.z+=.12;gl_Position=projectionMatrix*p;gl_Position.z-=.0006*gl_Position.w;}",fragmentShader:`uniform vec3 uInk;uniform float uOpen,uJoy;uniform vec2 uLook;varying vec2 v;void main(){float r=length(v);float a=fwidth(r)*1.2;vec2 q=v;float op=clamp(uOpen,0.,1.);float lid=mix(-.05,1.,op);float ball=1.-smoothstep(.86-a,.86,length(vec2(q.x,q.y/max(lid,.12))));float inn=1.-smoothstep(.68-a,.68,length(vec2(q.x,q.y/max(lid,.12))));
   vec2 pq=q-uLook*.24;float pu=1.-smoothstep(.40-a,.40,length(pq));float gl=1.-smoothstep(.13-a,.13,length(pq-vec2(-.13,.16)));vec3 c=mix(uInk,vec3(1.,.99,.95),inn);c=mix(c,uInk,pu*inn);c=mix(c,vec3(1.),gl*inn);float al=ball;
   if(uJoy>.5){float arc=abs(length(q-vec2(0.,-.35))-.72)-.14;float s=(1.-smoothstep(0.,a,arc))*step(-.12,q.y);c=uInk;al=s;}
   if(al<.02)discard;gl_FragColor=vec4(c,al);}`}));return r.frustumCulled=!1,r.renderOrder=6,r.u=t,r.o=n,r.t=0,r.next=2,r}function us(s,t,e,i,n,r){let o=us.b.crossVectors(i,e).normalize(),a=s.o.array;s.t+=r;for(let l=0;l<2;l++){let c=l?1:-1;a[l*4]=t.x+o.x*c*n*.95+i.x*n*.3,a[l*4+1]=t.y+o.y*c*n*.95+i.y*n*.3,a[l*4+2]=t.z+o.z*c*n*.95+i.z*n*.3,a[l*4+3]=n}s.o.needsUpdate=!0}us.b=new Bn;var ar=class{constructor(t=420){this.n=t,this.i=0,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t),this.kind=new Float32Array(t),this.size=new Float32Array(t),this.g=new Float32Array(t);let e=new In,i=new ni(2,2);e.index=i.index,e.attributes.position=i.attributes.position,this.o=new mi(new Float32Array(t*4),4).setUsage(Dn),this.c=new mi(new Float32Array(t*4),4).setUsage(Dn),e.setAttribute("o",this.o),e.setAttribute("c",this.c),e.instanceCount=t,this.u={uInk:{value:new xt}},this.mesh=new Gt(e,new Xt({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 o,c;varying vec2 v;varying vec4 k;void main(){v=position.xy;k=c;vec4 p=viewMatrix*vec4(o.xyz,1.);p.xy+=position.xy*o.w;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 uInk;varying vec2 v;varying vec4 k;void main(){float r=length(v);float a=fwidth(r);if(k.a<1.5){float al=1.-smoothstep(1.-a*1.5,1.,r);if(al<.01)discard;vec3 c=mix(k.rgb,uInk,smoothstep(.76-a,.76,r));c=mix(c,vec3(1.),(1.-smoothstep(.2,.2+a,length(v-vec2(-.28,.3)))));gl_FragColor=vec4(c,al);}else if(k.a<2.5){float ring=1.-smoothstep(.10,.10+a*1.5,abs(r-.84));if(ring<.01)discard;gl_FragColor=vec4(k.rgb,ring);}else{float s=min(abs(v.x),abs(v.y))*(1.+3.*r);float al=(1.-smoothstep(.10,.10+a*2.,s))*step(r,1.);if(al<.01)discard;gl_FragColor=vec4(k.rgb,al);}}"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(t,e,i,n,r,o=1,a=3){let l=this.i=(this.i+1)%this.n;this.p.set([t.x,t.y,t.z],l*3),this.v.set([e.x,e.y,e.z],l*3),this.life[l]=this.max[l]=r,this.size[l]=n,this.g[l]=a,this.c.array.set([i.r,i.g,i.b,o],l*4),this.c.needsUpdate=!0}step(t){let e=this.o.array;for(let i=0;i<this.n;i++){if(this.life[i]<=0){e[i*4+3]=0;continue}this.life[i]-=t;let n=i*3;this.v[n+1]-=this.g[i]*t;let r=Math.exp(-t*1.4);for(let l=0;l<3;l++)this.v[n+l]*=r,this.p[n+l]+=this.v[n+l]*t,e[i*4+l]=this.p[n+l];let o=Math.max(0,this.life[i]/this.max[i]),a=this.c.array[i*4+3];e[i*4+3]=this.size[i]*(a>1.5&&a<2.5?(1-o)*(1-o)*-1+1-o*0:Math.min(1,o*3))*(a>1.5&&a<2.5?o>.02?1:0:1)}this.o.needsUpdate=!0}},Ya=class{constructor(t,e,i=40){this.n=i,this.i=0,this.s=Array.from({length:i},()=>({on:0,p:new Bn,v:new Bn,q:new Fe,w:new Bn,r:0,c:new Bn,t:0}));let n=new kr(1,1,.34,22,1),r=new es(n,new Xt({uniforms:{uSkin:{value:t.skin},uPith:{value:t.pith},uInk:{value:t.ink},uN:{value:e}},vertexShader:"attribute vec4 cc;varying vec3 n,q,w;varying float y;void main(){y=normal.y;vec3 c=normalize(cc.xyz+vec3(1e-4));vec3 e=normalize(cross(c,vec3(.31,.88,.2))),f=cross(c,e);q=c+(e*position.x+f*position.z)*cc.w;vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;n=mat3(instanceMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"uniform samplerCube uSkin;uniform vec3 uPith,uInk;varying vec3 n,q,w;varying float y;void main(){vec3 N=normalize(n);float d=dot(N,normalize(vec3(-.5,.75,.65)))*.5+.5;vec3 k=normalize(q);vec3 c=y>.5?textureCube(uSkin,k).rgb:uPith;c*=mix(.6,1.05,d);gl_FragColor=vec4(c,1.);}"}),i);this.cc=new mi(new Float32Array(i*4),4),n.setAttribute("cc",this.cc),r.frustumCulled=!1,this.mesh=r,this.M=new re,this.S=new Bn,this.uSkin=r.material.uniforms.uSkin,r.count=i;let o=new re().makeScale(0,0,0);for(let a=0;a<i;a++)r.setMatrixAt(a,o)}add(t,e,i,n){let r=this.i=(this.i+1)%this.n,o=this.s[r];o.on=1,o.t=0,o.p.copy(t),o.v.copy(e).multiplyScalar(1.5+Math.random()).add(new Bn((Math.random()-.5)*.8,.8+Math.random()*.7,.4)),o.q.setFromUnitVectors(new Bn(0,1,0),e),o.w.set(Math.random()*9-4.5,Math.random()*5-2.5,Math.random()*9-4.5),o.r=i,this.cc.array.set([n.x,n.y,n.z,i],r*4),this.cc.needsUpdate=!0}clear(){this.s.forEach(t=>{t.on&&(t.t=9)})}step(t){let e=new Fe,i=0;this.s.forEach((n,r)=>{if(!n.on)return;i=1,n.t+=t,n.v.y-=3.4*t,n.p.addScaledVector(n.v,t),e.set(n.w.x*t*.5,n.w.y*t*.5,n.w.z*t*.5,1).normalize(),n.q.premultiply(e);let o=n.t>1.6?0:n.r;n.t>1.6&&(n.on=0),this.M.compose(n.p,n.q,this.S.set(o,o,o)),this.mesh.setMatrixAt(r,this.M)}),i&&(this.mesh.instanceMatrix.needsUpdate=!0)}};var Lu=D,Sc=`
float cloudBank(vec2 u,float s){float d=9.;for(int i=0;i<3;i++){float k=float(i);float N=7.+k*3.+s;vec2 g=vec2(u.x*N+k*.4,u.y-.02-.10*k);float x=fract(g.x)-.5;float id=mod(floor(g.x),N);float h=.07+.13*h11(id*3.1+k*7.+s*5.);d=min(d,length(vec2(x*.62,g.y))-h);d=min(d,length(vec2((x-.26)*.62,g.y+.03))-h*.7);d=min(d,length(vec2((x+.24)*.62,g.y+.02))-h*.62);}return d;}
vec3 morning(vec3 q,float t){float y=q.y;vec3 c=mix(vec3(1.,.80,.42),vec3(1.,.56,.48),smoothstep(-.25,.22,y));c=mix(c,vec3(.96,.66,.78),smoothstep(.12,.5,y));c=mix(c,vec3(.56,.80,.93),smoothstep(.34,.85,y));
 vec3 sd=normalize(vec3(.25,.10,.96));float sa=acos(clamp(dot(q,sd),-1.,1.));vec3 su=normalize(cross(vec3(0.,1.,0.),sd)),sv=cross(sd,su);float an=atan(dot(q,sv),dot(q,su))/6.2831;
 float ray=stripes(an*22.+t*.01,.46);c=mix(c,c*1.02+vec3(.16,.12,.04),ray*smoothstep(1.5,.2,sa)*.75);c=mix(c,vec3(1.,.95,.62),smoothstep(.235,.23,sa));c=mix(c,vec3(1.,.80,.30),smoothstep(.20,.195,sa));c=mix(c,vec3(1.,.93,.55),smoothstep(.015,.0,abs(fract(sa*24.)-.5)-.12)*step(sa,.19)*.6);
 float az=atan(q.x,q.z)/6.2831,A=az*6.28318;for(int i=0;i<3;i++){float k=float(i);float s=t*.003*(1.+k)+k*.37;vec2 u=vec2(az+t*.0006*(1.+k),y*1.7-.28*k-.02+.05*sin(A*2.+k));float d=cloudBank(u,k*2.);float e=fwidth(d)+.002;vec3 cc=mix(vec3(1.,.97,.90),vec3(1.,.80,.72),smoothstep(.0,-.16,d)*.9);cc=mix(cc,vec3(.86,.45,.50),stripes(y*46.+k,smoothstep(.02,-.12,d)*.34)*.55);c=mix(c,mix(vec3(.45,.16,.30),cc,smoothstep(0.,-.012,d)),smoothstep(e,-e,d)*.96);}
 // the orchard, far below
 for(int i=0;i<3;i++){float k=float(i);float hx=az*(40.-k*9.);float id=mod(floor(hx),40.-k*9.);float f=fract(hx)-.5;float hill=-.34-.13*k+.05*sin(A*(2.+k)+k*2.)+.02*sin(A*(5.+k)+k);float tr=hill+.030*(1.+k*.5)*sqrt(max(0.,1.-f*f*4.))*(.6+.7*h11(id*1.7+k*5.));float e=fwidth(y)+.001;vec3 g=mix(vec3(.55,.66,.42),vec3(.16,.42,.34),k*.5);g=mix(g,g*.55,stripes(y*70.+f*2.,.36)*.6);g=mix(g,vec3(1.,.62,.2),smoothstep(.09,.06,length(vec2(f*.6,(y-tr+.018)*9.))-.02*0.)*step(.5,h11(id*9.+k)));c=mix(c,g,smoothstep(e,-e,y-tr));}
 return c;}`;function Du(s,t,e){let i={uMask:{value:t.rt.texture},uLow:{value:t.low},uSkin:{value:s.skin},uN:{value:e},Qi:{value:new Nt},uInk:{value:s.ink},uTan:{value:new Bt(1,1)},uTime:{value:0},uBare:{value:0},uKnife:{value:new Lu(0,0,1)},uKnifeR:{value:0},uPoke:{value:new ne},uC:{value:new Lu},uS:{value:1},uBlink:{value:0},uGlow:{value:0},uLit:{value:new ne(0,0,1,0)},uDawn:{value:0}},n=new Gt(new ni(2,2),new Xt({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`precision highp float;precision highp samplerCube;uniform samplerCube uMask,uLow,uSkin;uniform mat3 Qi;uniform vec3 uInk,uKnife;uniform vec2 uTan;uniform float uTime,uBare,uKnifeR,uDawn;uniform vec4 uPoke,uLit;varying vec2 v;${Yi}${Ve}${xi}${Sc}
float hole(vec3 q){vec3 m=q;float lo=texture(uLow,m).r;return max(max(texture(uMask,m).r,smoothstep(.45,.55,lo)*step(.02,lo)),uBare);}
void main(){vec3 rd=normalize(vec3(-v.x*uTan.x,v.y*uTan.y,1.)),ro=vec3(0.,0.,-.3);float b=dot(ro,rd),c0=dot(ro,ro)-1.;float t=-b+sqrt(b*b-c0);vec3 p=ro+rd*t;vec3 q=normalize(Qi*p);vec3 col;float h=hole(q);
 vec3 out_=morning(normalize(Qi*rd),uTime);
 vec3 e1=normalize(cross(q,vec3(.3,.8,.5))),e2=cross(q,e1);
 if(h<.5){vec3 sk=texture(uSkin,q).rgb;float tw=nz(q*6.+uTime*.05).r;col=sk*(.92+.25*tw);
  float gl=0.;float r0=nz(vec3(gl_FragCoord.xy*.13,.3)).a*6.2831;for(int i=0;i<16;i++){float f=float(i)/16.;float k=.02+.42*f*f;float a=r0+float(i)*2.39996;gl+=hole(normalize(q+(e1*cos(a)+e2*sin(a))*k))*(1.-f);}gl*=.16;
  float kn=length(q-uKnife);gl+=exp(-kn*kn*40.)*uKnifeR*.5;col+=vec3(1.,.72,.38)*gl*.85+vec3(1.,.9,.6)*gl*gl*.5;
  float lt=texture(uLow,q).g;col=mix(col,vec3(dot(col,vec3(.3)))*.7,lt*.6);
  vec3 r=q-uLit.xyz;col+=vec3(1.,.9,.6)*exp(-dot(r,r)*16.)*uLit.w*.55;vec3 rp=q-uPoke.xyz;col+=vec3(.3,.36,.7)*exp(-dot(rp,rp)*50.)*abs(uPoke.w)*3.;
 }else{ // a little thickness to the night where you look at it side on
  bool wall=false;for(int i=1;i<=5;i++){vec3 s=normalize(Qi*(p+rd*.05*float(i)/5.*1.6));if(hole(s)<.5){wall=true;break;}}
  col=out_;if(wall)col=mix(vec3(.24,.20,.48),vec3(1.,.70,.45),.35+.3*nz(q*4.).r);}
 float g=nz(vec3(gl_FragCoord.xy*.011,.5)).r;col*=.965+.07*g;gl_FragColor=vec4(col,1.);}`}));return n.frustumCulled=!1,n.renderOrder=-10,n.u=i,n}function ku(s,t=512){let e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),n=9,r=9,o=-9,a=-9;for(let[p,_]of s)n=Math.min(n,p),r=Math.min(r,_),o=Math.max(o,p),a=Math.max(a,_);let l=t*.84/Math.max(o-n,a-r,.001),c=t/2-(n+o)/2*l,h=t/2-(r+a)/2*l,u=p=>[s[p][0]*l+c,s[p][1]*l+h];i.strokeStyle="rgba(255,0,0,.75)",i.lineWidth=t*.006,i.setLineDash([t*.014,t*.014]),i.beginPath(),s.forEach((p,_)=>_?i.lineTo(...u(_)):i.moveTo(...u(_))),i.stroke(),i.setLineDash([]);let d=0,f=null,v=Math.max(5,Math.min(13,s.length/26|0)),g=Math.max(1,Math.floor((s.length-1)/v));for(let p=0;p<s.length;p+=g){let[_,w]=u(p),x=t*(p===0||p+g>=s.length?.034:.016+.01*(p*7%3));i.fillStyle="#ff0",i.beginPath();for(let S=0;S<8;S++){let T=S*Math.PI/4,R=S%2?x*.32:x;i.lineTo(_+Math.cos(T)*R,w+Math.sin(T)*R)}i.fill()}let m=new ln(e);return m.flipY=!1,m.generateMipmaps=!0,m.minFilter=Ke,m.anisotropy=4,m}var ee=D,$a=Fe,dt=new ee,te=new ee,Pe=new ee,Ot=new ee,Ae=new ee,ds=new ee,pn=new $a,Hn=new $a,Ec=new ee(0,0,1),yi=s=>(s=(s*7919+13)%2147483647,()=>(s=s*16807%2147483647)/2147483647),Ge=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),lr=s=>(s=Ge(s),s*s*(3-2*s)),Uu=24,Ki=3,Ka=class{constructor(t,e,i={}){this.g=t,this.w=e,this.opt=i,this.pre=i.prints,this.scene=new pi,this.cam=new Ce(Uu,1,.1,60),this.Q=new $a,this.t=0,this.A=t.audio,this.sky=Iu(t.noise),this.scene.add(this.sky),this.bits=new ar,this.scene.add(this.bits.mesh),this.mask=new Ga(t.renderer,t.quality.mask),this.ribbons=[],this.ribbon=null,this.pieces=0,this.layer=0,this.done=!1,this.state="cut",this.rel=null,this.C=new ee,this.S=1,this.tC=new ee,this.tS=1,this.ptr={on:!1,x:0,y:0,world:!1,mode:""},this.handlers={},this.shake=0,this.pulse=0,this.poke=0,this.pokeV=0,this.pokeP=new ee(0,0,1),this.idle=0,this.rnd=yi(e.seed*31+7),this.islandT=0,this.busy=0,this.lastPhi=null,this.warm=0,this.songNotes=[],this.stats={whole:!1,bells:0,stones:0,len:0,longest:0,lifts:0,time:0,buttons:0,scraps:0},this.stones=[],this.bells=(i.bells||[]).slice(),e.stones&&this.placeStones(),e.bells&&this.placeBells(),this.print(),this.setupRules();let n=this.sky.u;n.uA.value=this.lk.sky,n.uB.value=this.lk.sky2,n.uM.value=e.motif,this.buttons=new Ya(this.lk,t.noise),this.scene.add(this.buttons.mesh),this.bits.u.uInk.value=this.lk.ink,e.stones&&this.buildStones(),e.lump&&this.buildLump(),this.resize()}on(t,e){return this.handlers[t]=e,this}emit(t,...e){let i=this.handlers[t];i&&i(...e)}layerDef(t){return t?this.w.layers[t-1]:this.w}bakeLayer(t){let e=this.w,i=this.layerDef(t),n=js(e,t?i:null),r=this.g.printer,o=r.survey(i.skin,n,e.seed),a=t?[]:[...this.opt.decals||[],...this.bells.filter(u=>u.deg!==void 0).map(u=>({n:"bell",p:u.p,s:u.s,g:u.s*1.1,a:0,tint:n.glow,acc:n.glow}))],l=a.concat(this.stones.map(u=>({p:u.p,s:u.r*2.4}))),c=nr(i.stamps||[],o,yi(e.seed*991+t),l);if(e.phase){let u=c.find(d=>d.n==="cow");u&&(this.cow=u.p)}let h=[];return{lk:n,rt:r.bake(i.skin,n,e.seed,this.g.quality.skin,[...c,...h,...a]),land:o}}print(){let t=this.w;this.prints=this.prints||(this.pre||[]).slice();let e=this.baked||this.prints[this.layer]||this.bakeLayer(this.layer);this.baked=null,this.prints[this.layer]=e,this.lk=e.lk,this.lk.skin=e.rt.texture,this.rts=this.rts||[],this.rts.push(e.rt),this.land=e.land,t.layers&&this.layer<t.layers.length?(this.next=this.prints[this.layer+1]||this.bakeLayer(this.layer+1),this.prints[this.layer+1]=this.next,this.lk.skin2=this.next.rt.texture,this.lk.pulp="skin"):t.layers&&(this.lk.pulp=8,this.lk.p0=new xt("#ff7a12"),this.lk.p1=new xt("#ffd34d"),this.lk.p2=new xt("#fffbe0")),this.planet&&(this.scene.remove(this.planet),this.planet.material.dispose()),this.planet=t.inside?Du(this.lk,this.mask,this.g.noise):qr(this.lk,this.mask,this.g.noise),this.scene.add(this.planet),t.inside&&(this.sky.visible=!1),t.twin&&(this.planet2=qr(this.lk,this.mask,this.g.noise),this.scene.add(this.planet2)),this.rlook={skin:this.lk.skin,ink:this.lk.ink,pith:this.lk.pith,zest:this.lk.zest,glow:this.lk.glow,noise:this.g.noise,curl:t.curl,th:.05}}setupRules(){let t=this.w,e=this.rules={w:t.w,speed:t.speed,glide:t.glide,turn:t.glide?1.5:1.05};if(t.heal&&(this.HK=1/64,e.tv=i=>i*this.HK%1,e.endless=!0,this.strips=[]),t.phase&&(this.sun=new ee(.3,.2,1).normalize(),e.speedAt=i=>{let n=i.dot(this.sun);return .24+.76*lr((n+.12)/.18)}),t.grain&&(e.speedAt=(i,n)=>{let r=this.grainAt(i,n);return 1.4-.95*r*r},e.grain=(i,n)=>{let r=this.ridge(i,Pe),o=r.dot(n);o<0&&(r.negate(),o=-o);let a=Math.atan2(dt.crossVectors(n,r).dot(i),o);return Math.abs(a)<.8?a*.8:0}),this.cut=new Xa(this.mask,e),t.bands){this.th=[0,0,0,0,0,0,0],this.om=[.1,-.16,.2,-.13,.22,-.17,.11];let i=(r,o,a,l)=>{let c=Ge(Math.floor((o+1)*3.5),0,6),h=l===void 0||!this.thP?this.th[c]:this.thP[c]+(this.th[c]-this.thP[c])*l,u=Math.cos(h),d=Math.sin(h);return[r*u+a*d,-r*d+a*u]},n=new ee;this.cut.band=r=>{let o=i(r.x,r.y,r.z);return n.set(o[0],r.y,o[1])},this.cut.bandXZ=i,this.cut.onNode=r=>{r.th=this.th.slice(),this.thP=r.th}}}phi(t){let e=t.x,i=t.y,n=t.z,r=e+.16*Math.sin(i*3.1+1),o=i+.16*Math.sin(n*2.7+2),a=n+.16*Math.sin(e*3.3),l=1/Math.hypot(r,o,a),c=Math.hypot(.25,.18,.95),h=Math.hypot(.55,.35,.75),u=Ge((r*.25+o*.18+a*.95)*l/c,-1,1),d=Ge((-r*.55-o*.35-a*.75)*l/h,-1,1);return Math.acos(u)*1.35-.33*Math.acos(d)+.12*Math.sin(r*5+o*4)}grad(t,e){let n=this.phi(t);return e.set(this.phi(dt.copy(t).setX(t.x+.01))-n,this.phi(dt.copy(t).setY(t.y+.01))-n,this.phi(dt.copy(t).setZ(t.z+.01))-n),e.addScaledVector(t,-e.dot(t)).normalize()}ridge(t,e){return this.grad(t,te),e.crossVectors(t,te).normalize()}grainAt(t,e){return Math.abs(this.grad(t,te).dot(e))}placeStones(){let t=yi(this.w.seed*77+5),e=0,i=0;for(;e<this.w.stones&&i++<4e3;){let n=t()*1.7-.85,r=t()*6.283,o=Math.sqrt(1-n*n),a=new ee(o*Math.cos(r),n,o*Math.sin(r)),l=.085+t()*.05;this.stones.every(c=>c.p.angleTo(a)>(this.w.dark?.7:.74))&&a.angleTo(Ec)>.5&&(this.stones.push({p:a,r:l,on:!0,side:e%2,v:new ee,pos:new ee,spin:new $a,t:0}),e++)}}placeBells(){let t=yi(this.w.seed*53+3),e=[0,1,2,3,4,5,6,7,8,9],i=0;for(;this.bells.length<this.w.bells&&i++<6e3;){let n=t()*1.9-.95,r=t()*6.283,o=Math.sqrt(1-n*n),a=new ee(o*Math.cos(r),n,o*Math.sin(r));if(this.bells.every(l=>l.p.angleTo(a)>(this.w.dark?.5:.52))&&this.stones.every(l=>l.p.angleTo(a)>.34)){let l=t()*10|0;this.bells.push({p:a,deg:l,s:.27-l*.013,hit:!1})}}}buildStones(){this.stones.forEach(e=>{for(let i=0;i<je;i++)be[i*3]*e.p.x+be[i*3+1]*e.p.y+be[i*3+2]*e.p.z>Math.cos(e.r*.96)&&(this.mask.id[i]=ir)}),this.stoneArea=this.stones.reduce((e,i)=>e+2*Math.PI*(1-Math.cos(i.r)),0);let t=e=>{let i=new es(new Ws(1,4),new Xt({uniforms:{uInk:{value:this.lk.ink},uA:{value:this.w.dark?new xt("#3b3a6e"):new xt("#5b4636")},uB:{value:this.w.dark?new xt("#8f8fd8"):new xt("#c9a77c")},uN:{value:this.g.noise},uDark:{value:this.w.dark?1:0},uL:{value:this.lk.p1}},vertexShader:"varying vec3 n,o,w;varying float g;uniform sampler3D uN;void main(){o=position;float b=texture(uN,position*.45+instanceMatrix[3].xyz*0.).r;vec3 p=position*(1.+.16*(b-.5))*vec3(1.,.86,1.);vec4 q=instanceMatrix*vec4(p,1.);n=normalize(mat3(instanceMatrix)*position);w=q.xyz;g=instanceColor.r;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`precision highp float;uniform vec3 uInk,uA,uB,uL;uniform float uDark;varying vec3 n,o,w;varying float g;${Ve}${xi}void main(){vec3 N=normalize(n+(nz(o*.9).rgb-.5)*.5);vec3 L=normalize(vec3(-.5,.75,.6)),d=normalize(w-cameraPosition);float df=dot(N,L);float gr=nz(o*vec3(.5,2.2,.5)).r;vec3 c=mix(uA,uB,smoothstep(.3,.8,gr*.6+.5*df+.2));c=mix(c,uInk,ln(fract(gr*7.)-.5,.06)*.6);c=mix(c,uInk,stripes(dot(w,vec3(.4,.8,.3))*30.,clamp(.35-df,0.,1.)*.8)*.8);float f=1.-max(dot(N,-d),0.);c=mix(c,uInk,smoothstep(.72,.86,f)*.95);float h=max(dot(reflect(d,N),L),0.);c+=smoothstep(.9,.93,h)*.7;if(uDark>.5)c*=.06+g*1.1;gl_FragColor=vec4(c,1.);}`}),this.stones.length);i.frustumCulled=!1,i.setColorAt(0,new xt(1,1,1));for(let n=0;n<this.stones.length;n++)i.setColorAt(n,new xt(this.w.dark?0:1,0,0));return this.scene.add(i),i};this.stoneM=[t(0)],this.w.twin&&this.stoneM.push(t(1))}buildLump(){this.lump={p:new ee(.5,-.3,.8).normalize(),v:new ee,on:!0,h:.1,hop:0,squeak:0}}resize(){let t=this.g.W,e=this.g.H,i=t/e,n=this.camOut||this.cam;this.port=i<.85;let r=this.w.twin,o;if(r?(this.tw=this.port?new ee(0,1.12,0):new ee(1.16,0,0),o=this.port?Math.max(1.42/i,2.75):Math.max(1.9,2.75/i)):o=this.port?Math.max(1.27/i,1.9):Math.max(1.62,1.35/i),this.half=o,n.aspect=i,this.camD=o/Math.tan(Uu*Math.PI/360),n.position.set(0,0,this.camD),n.updateProjectionMatrix(),n.updateMatrixWorld(),this.home=new ee(0,this.port?-o*.06:0,0),this.rel||(this.tC.copy(this.home),this.t===0&&this.C.copy(this.home)),this.sky.u.uAsp.value=i,this.w.inside){this.camOut=n;let a=this.port?82:60,l=this.camIn=this.camIn||new Ce(a,1,.05,60);l.fov=a,l.aspect=i,l.position.set(0,0,-.3*Ki),l.lookAt(0,0,10),l.updateProjectionMatrix(),l.updateMatrixWorld();let c=Math.tan(a*Math.PI/360);this.planet.u.uTan.value.set(c*i,c),!this.rel&&!this.fin&&this.goIn()}}goIn(){this.cam=this.camIn,this.C.set(0,0,0),this.tC.set(0,0,0),this.S=this.tS=Ki}goOut(){this.cam=this.camOut,this.C.set(0,0,0),this.tC.set(0,0,0),this.S=this.tS=1}ray(t,e,i,n){i.copy(this.cam.position),n.set(t,e,.5).unproject(this.cam).sub(i).normalize()}hitDir(t,e,i){let n=dt,r=te;this.ray(t,e,n,r);let o=this.C,a=null;if(this.w.twin){let d=t*this.half*this.cam.aspect,f=e*this.half,v=this.port?f<this.C.y:d>this.C.x;o=Pe.copy(this.C).addScaledVector(this.tw,v?this.port?-1:1:this.port?1:-1),v&&(a=this.port?"y":"x")}n.sub(o).divideScalar(this.S),a&&(n[a]*=-1,r[a]*=-1);let l=n.dot(r),c=n.dot(n)-1,h=l*l-c,u=h>0;return this.w.inside&&this.cam===this.camIn?(i.copy(n).addScaledVector(r,-l+Math.sqrt(h)).normalize(),this.rim=.9,!0):(i.copy(n).addScaledVector(r,u?-l-Math.sqrt(h):-l),this.rim=i.length(),i.normalize(),u)}down(t,e){if(this.ptr.x=t,this.ptr.y=e,this.ptr.on=!0,this.ptr.moved=0,this.idle=0,this.rel){this.rel.skip=!0;return}let i=this.hitDir(t,e,Ot);if(this.ptr.x0=t,this.ptr.y0=e,!i&&this.rim>1.18){this.ptr.mode="turn";return}if(this.done){this.ptr.mode="poke",this.pokeAt(Ot);return}if(this.cut.active){this.ptr.mode="cut";return}let n=Pe.copy(Ot).applyQuaternion(pn.copy(this.Q).invert()),r=this.cut.band?this.cut.band(n):n,o=this.mask.at(r.x,r.y,r.z);if(o===Xe)this.ptr.mode="bite",this.bite=n.clone(),this.biteT=0;else if(o===ir){this.ptr.mode="poke",this.A.hit("wood",.5);let a=this.stones.find(l=>l.on&&l.p.angleTo(n)<l.r*1.3);a&&(a.knock=1,this.emit("tapstone",a))}else this.ptr.mode="poke",this.pokeAt(Ot)}move(t,e){let i=t-this.ptr.x,n=e-this.ptr.y;if(this.ptr.x=t,this.ptr.y=e,!!this.ptr.on&&(this.ptr.moved+=Math.hypot(i*this.cam.aspect,n),this.ptr.mode==="turn")){let r=this.half*1;this.spinV=this.spinV||new ee,pn.setFromAxisAngle(dt.set(0,1,0),i*this.cam.aspect*r),Hn.setFromAxisAngle(dt.set(1,0,0),-n*r),this.Q.premultiply(pn).premultiply(Hn).normalize(),this.sky.u.uRoll.value.x+=i*1.5,this.sky.u.uRoll.value.y+=n*1.5}}up(){this.ptr.on=!1,this.ptr.mode==="bite"&&this.bite&&this.tap(this.bite),this.ptr.mode==="cut"&&this.cut.active&&this.stats.lifts++,this.ptr.mode=""}tap(t){this.pokeP.copy(t).applyQuaternion(this.Q),this.pokeV=5,this.A.hit("wood2",.3);for(let e of this.opt.sheep||[])!e.hit&&e.p.angleTo(t)<.17&&this.baa(e);this.emit("tap",t)}baa(t){t.hit=!0,this.sheep=(this.sheep||0)+1,this.A.baa(this.sheep),dt.copy(t.p).applyQuaternion(this.Q).multiplyScalar(this.S*.95).add(this.C);for(let e=0;e<9;e++)this.bits.add(dt,te.set(Math.random()-.5,Math.random(),(Math.random()-.7)*.5).multiplyScalar(2.6),this.lk.glow,.04+Math.random()*.04,.9,3,1)}pokeAt(t){this.eyeHit=!!this.eye&&this.eye.seen&&t.angleTo(this.eye.d)<.42,this.pokeP.copy(t),this.pokeV=9,this.A.squish(this.w,this.done),this.g.buzz(8);let e=this.lk.p1;for(let i=0;i<7;i++)dt.copy(t).multiplyScalar(this.S).add(this.C),te.copy(t).multiplyScalar(1.4).add(Pe.set(Math.random()-.5,Math.random()-.1,Math.random()*.5).multiplyScalar(1.6)),this.bits.add(dt,te,e,.018+Math.random()*.03,.7);this.emit("poke")}startCut(t,e){let i=pn.copy(this.Q).invert();dt.copy(e).applyQuaternion(i),dt.lengthSq()<1e-6&&dt.set(1,0,0),this.cut.start(t,dt),this.clearLost();let n=this.ribbon=new ki(1500,this.rlook);this.w.inside&&(n.inside=!0,n.R=Ki,n.u.uTh.value=.09),n.group.renderOrder=1,this.w.twin&&n.addMirror(),n.addShadow(this.lk.sky2.clone().multiplyScalar(.62)),this.scene.add(n.group),n.stream=this.streamer(),this.songNotes=[],this.A.bite(this.w),this.g.buzz(18),this.pokeV=5,this.pokeP.copy(t).applyQuaternion(this.Q),this.spray(this.pokeP,14,1.4),this.emit("start"),this.warm=0}streamer(){let t=this.t;return this.w.inside?(e,i)=>{let n=this.t,r=Math.max(0,e-.4),o=lr((e-.1)/1.8),a=2.35-r*.3,l=Math.max(.35,a+.9)*Math.tan((this.port?82:60)*Math.PI/360),c=2.3+r*.55+n*.1;return i[0]=Math.cos(c)*l*1*o*Math.max(.6,this.cam.aspect*.95),i[1]=Math.sin(c)*l*.9*o,i[2]=a,i}:(e,i)=>{let n=this.t,r=Math.max(0,e-.9),o=Ge((e-.7)/1.5),a=o*.43,l=r*2.25+n*.35+1.2,c=r*.36;return this.port?(i[0]=Math.cos(l)*a*1.06+Math.sin(r*.16+n*.4)*.32*o,i[1]=1.38+r*.085+Math.sin(l)*a*.94,i[2]=.05-c):(i[0]=1.42+r*.1+Math.cos(l)*a,i[1]=.42+r*.06+Math.sin(l)*a+Math.sin(r*.2+n*.4)*.2*o,i[2]=.05-c),i}}spray(t,e,i=1){let n=this.lk.p1,r=this.lk.glow;for(let o=0;o<e;o++){let a=o%3;dt.copy(t).multiplyScalar(this.S*1.02).add(this.C),te.copy(t).multiplyScalar(.9+Math.random()).add(Pe.set(Math.random()-.5,Math.random()*.9,Math.random()*.6).multiplyScalar(1.7)).multiplyScalar(i),this.bits.add(dt,te,a?n:r,a?.01+Math.random()*.022:.006+Math.random()*.008,.5+Math.random()*.4,1,3.6),this.w.twin&&Math.random()<.5}}clearLost(){for(let t=0;t<je;t++)this.mask.lost[t]&&(this.mask.lost[t]=0,this.mask.setLow(t,1,0))}update(t){this.t+=t;let e=this.cut,i=this.mask,n=this.A,r=this.w,o=this.ptr;if(this.stats.time+=t,o.on||(this.idle+=t),this.busy>0&&(this.busy-=t),r.bands&&!this.freeze){for(let g=0;g<7;g++)this.th[g]+=this.om[g]*t*(this.done?.3:1);if(e.active){let g=Ge(Math.floor((e.p.y+1)*3.5),0,6);dt.set(0,1,0),e.p.applyAxisAngle(dt,this.om[g]*t),e.h.applyAxisAngle(dt,this.om[g]*t)}}let a=0,l=null,c=Hn.copy(this.Q).invert();if(o.on&&o.mode==="bite"){this.biteT+=t;let g=this.hitDir(o.x,o.y,Ot);Pe.copy(this.bite).applyQuaternion(this.Q);let m=Ot.clone().sub(Pe);(m.length()>.05||this.biteT>.22)&&(m.lengthSq()<1e-4&&m.set(1,.2,0),this.startCut(this.bite,m),o.mode="cut")}if(o.on&&o.mode==="poke"&&!this.done&&!this.rel&&!e.active){this.hitDir(o.x,o.y,Ot),Pe.copy(Ot).applyQuaternion(c);let g=e.band?e.band(Pe):Pe;if(i.at(g.x,g.y,g.z)===Xe&&o.moved>.08){let m=Ot.clone().sub(this.pokeP);this.startCut(Pe.clone(),m),o.mode="cut"}}if(this.steer)l=this.steer.want.clone().applyQuaternion(c),a=this.steer.amt;else if(o.on&&o.mode==="cut"&&e.active){this.hitDir(o.x,o.y,Ot),Pe.copy(Ot).applyQuaternion(c);let g=Pe.angleTo(e.p);l=Pe.clone().addScaledVector(e.p,-Pe.dot(e.p)),a=Ge((g-.07)/.3),this.rim>1.02&&(a=Math.max(a,.6))}let h=e.active;e.active&&e.step(t,l,a);for(let g of e.ev)g.k==="cut"?this.onCut(g.n):g.k==="end"&&this.finishRibbon();if(e.ev.length=0,r.phase&&!this.done&&((e.active||this.pieces)&&this.sun.applyAxisAngle(dt.set(.28,1,.12).normalize(),t*r.phase),e.active&&e.p.dot(this.sun)<-.04&&(this.stats.dark=(this.stats.dark||0)+t)),r.heal&&this.heal(),!e.active&&!this.rel&&!this.done&&this.pieces&&(this.sweep=(this.sweep||0)+t)>.4&&(this.sweep=0,this.remaining()<(this.w.bands?.1:.06)&&(this.tail=(this.tail||0)+1,this.checkIslands())),i.flush(),e.active){dt.copy(e.p).applyQuaternion(this.Q);let g=dt.angleTo(Ec);if(g>.001&&!this.still){te.crossVectors(dt,Ec).normalize();let m=g*(1-Math.exp(-t*2.7*Math.min(1,.55+e.v)));this.Q.premultiply(pn.setFromAxisAngle(te,m)).normalize(),this.sky.u.uRoll.value.x+=te.y*m*.8,this.sky.u.uRoll.value.y-=te.x*m*.8}}else r.inside&&(this.rel||this.done)?(Hn.setFromAxisAngle(dt.set(0,1,0),this.fin?Math.sin((this.t-(this.finT=this.finT||this.t))*.08)*.5:0),this.Q.slerp(Hn,1-Math.exp(-t*1.4))):(this.done||this.idle>1&&!this.ribbon)&&this.Q.premultiply(pn.setFromAxisAngle(dt.set(.12,1,0).normalize(),t*(this.done?.35:.12)));this.tension(t);let u=this.ribbon;if(u&&u.mode==="peel"&&e.active){Ot.copy(e.p).applyQuaternion(this.Q),ds.copy(e.h).applyQuaternion(this.Q),Ae.copy(Ot);let g=e.nodes[e.nodes.length-1],m=Math.max(.002,g.p.angleTo(e.p));u.tip={L:g.L,R:g.R,p:e.band?e.band(e.p).clone():e.p,b:this.nodeB(g)};let p=this.still?Math.sin(this.t*2.6)*11:Math.sin(this.t*.7)*.5;if(r.inside){Ae.negate(),Ot.multiplyScalar(Ki),u.tip.b=u.tip.b.clone().negate();let _=u.tip.L;u.tip.L=u.tip.R,u.tip.R=_,u.carry(Ot,Ae,this.Q,m)}else u.peel(t,Ot,Ae,ds,m,{x:p,y:this.still?6:.3,z:-.3},this.t);u.u.uOff.value.copy(this.C),r.twin&&this.twinOffs(u,1)}this.rel&&this.release(t),this.swimmers(t),this.lump&&this.runLump(t),this.stones.length&&this.runStones(t),this.pokeV+=(-this.poke*190-this.pokeV*9)*t,this.poke+=this.pokeV*t;let d=1-Math.exp(-t*4.2);this.C.lerp(this.tC,d),this.S+=(this.tS-this.S)*d,this.pulse*=Math.exp(-t*3),this.shake*=Math.exp(-t*9),this.jig&&(this.jig.v+=(-this.jig.x*260-this.jig.v*10)*t,this.jig.x+=this.jig.v*t);let f=this.S*(1+this.poke*.02+(this.jig?this.jig.x:0));for(let g of r.twin?[this.planet,this.planet2]:[this.planet]){let m=g.u;if(m.Qi.value.setFromMatrix4(this._m4=(this._m4||new re).makeRotationFromQuaternion(pn.copy(this.Q).invert())),m.uC.value.copy(this.C),m.uS.value=f,m.uTime.value=this.t,m.uKnife.value.copy(e.p),m.uKnifeR.value=e.active?.5:0,dt.copy(this.pokeP).applyQuaternion(c.copy(this.Q).invert()),m.uPoke.value.set(dt.x,dt.y,dt.z,this.poke*.5),r.heal&&(m.uNow.value=e.time*this.HK%1,m.uHeal.value=r.heal*this.HK),r.bands)for(let p=0;p<7;p++)m.uBand.value[p]=this.th[p];this.lump&&m.uLump.value.set(this.lump.p.x,this.lump.p.y,this.lump.p.z,this.lump.on?this.lump.h:0),m.uBlink.value=this.t,r.phase&&m.uSun.value.copy(this.sun),r.inside&&this.lit&&(this.litV*=Math.exp(-t*1.3),m.uLit.value.set(this.lit.x,this.lit.y,this.lit.z,this.litV)),m.uGlow.value=this.glow||0,r.eye&&this.runEye(t,m)}r.twin&&(this.planet.u.uC.value.addScaledVector(this.tw,(this.port?1:-1)*this.S*this.twk()),this.planet2.u.uC.value.addScaledVector(this.tw,(this.port?-1:1)*this.S*this.twk()),this.planet2.u.uMir.value.set(this.port?1:-1,this.port?-1:1,1)),this.bits.step(t),this.buttons.step(t);let v=this.sky.u;v.uT.value=this.t,v.uC.value.set(this.C.x/(this.half*this.cam.aspect),this.C.y/this.half),v.uPulse.value=this.pulse,v.uR.value=this.S/this.half,this.cam.position.x=(Math.random()-.5)*this.shake*.05,this.cam.position.y=(Math.random()-.5)*this.shake*.05}twk(){return 1}nodeB(t){if(!this.cut.band)return t.b;let e=this.th[Ge(Math.floor((t.p.y+1)*3.5),0,6)],i=Math.cos(e),n=Math.sin(e);return new ee(t.b.x*i+t.b.z*n,t.b.y,-t.b.x*n+t.b.z*i)}twinOffs(t,e){let i=this.port;t.u.uOff.value.copy(this.C).addScaledVector(this.tw,(i?1:-1)*e),t.mirU.uOff=t.mirU.uOff===t.u.uOff?{value:new ee}:t.mirU.uOff,t.mesh2.material.uniforms.uOff!==t.mirU.uOff&&(t.mesh2.material.uniforms.uOff=t.mirU.uOff),t.mirU.uOff.value.copy(this.C).addScaledVector(this.tw,(i?-1:1)*e),t.mirU.uMir.value.set(i?1:-1,i?-1:1,1)}onCut(t){let e=this.w,i=this.cut,n=this.ribbon,r=i.nodes.length-1,o=Ot.copy(t.p).applyQuaternion(this.Q);if(e.bands){t={...t,b:this.nodeB(t),p:this.cut.band(t.p).clone()};let a=i.nodes[r-1],l=i.nodes[r],c=Ge(Math.floor((Math.min(a.p.y,l.p.y)-.2+1)*3.5),0,6),h=Ge(Math.floor((Math.max(a.p.y,l.p.y)+.2+1)*3.5),0,6),u=this.mask;u.nq=0;let d=a.th,f=l.th,v=(g,m)=>{let p=Math.cos(m),_=Math.sin(m),w=x=>new ee(x.x*p+x.z*_,x.y,-x.x*_+x.z*p);return{p:w(g.p),b:w(g.b),L:g.L+(g.gL||0)+.008,R:g.R+(g.gR||0)+.008}};for(let g=c;g<=h;g++)u.strip(v(a,d[g]),v(l,f[g]),0),u.mesh.material.uniforms.uBand.value.set(1,0,g/3.5-1-(g?.002:.1),(g+1)/3.5-1+(g<6?.002:.1)),u.flush()}n&&e.inside?n.push({...t,b:t.b.clone().negate(),L:t.R,R:t.L},dt.copy(o).multiplyScalar(Ki),te.copy(o).negate(),Pe.copy(t.t).applyQuaternion(this.Q)):n&&n.push(t,dt.copy(o),te.copy(o),Pe.copy(t.t).applyQuaternion(this.Q)),e.heal&&r>0&&this.strips.push([i.nodes[r-1],i.nodes[r],i.time]),Math.random()<.5&&this.spray(o,1+(Math.random()*2|0),.6+i.v*.35);for(let a of this.bells)if(!a.hit){let l=a.p.clone().sub(i.nodes[r].p),c=l.dot(i.nodes[r].b),h=l.dot(i.nodes[r].t);if(a.deg===void 0?l.length()<.27:Math.abs(h)<rr*.8&&c>-t.L-.02&&c<t.R+.02&&l.length()<.4){a.hit=!0,this.stats.bells++,this.pulse=1,dt.copy(a.p).applyQuaternion(this.Q).multiplyScalar(this.S*1.02).add(this.C),this.bits.add(dt,te.set(0,0,0),this.lk.glow,.5,.7,2,0);for(let u=0;u<8;u++)this.bits.add(dt,te.set(Math.random()-.5,Math.random(),Math.random()*.5).multiplyScalar(2.4),this.lk.glow,.03+Math.random()*.03,.8,3,1);if(a.deg!==void 0?this.A.bell(e,a.deg):(this.lit=a.p.clone(),this.litV=1.6),this.g.buzz(12),n)for(let u=Math.max(0,n.n-14);u<n.n;u++)n.glow[u]=1.4;a.deg!==void 0&&this.songNotes.push({s:r,deg:a.deg,bell:!0}),this.emit("bell",a)}}for(let a of this.opt.sheep||[])!a.hit&&a.p.angleTo(i.p)<e.w&&this.baa(a);if(e.grain){let a=Math.floor(this.phi(i.p)*15);this.lastPhi!==null&&a!==this.lastPhi&&this.A.ratchet(a,i.v),this.lastPhi=a}++this.islandT>=7&&(this.islandT=0,i.active&&this.pieces&&this.remaining()<(this.w.bands?.1:.06)&&(this.tail=(this.tail||0)+.2),this.checkIslands()),this.emit("cut",i.nodes[r],r)}remaining(){return Ge(1-(this.mask.cut+this.stones.reduce((t,e)=>t+(e.on?2*Math.PI*(1-Math.cos(e.r)):0),0))/(4*Math.PI))}checkIslands(t){let e=this.mask,i=this.cut,n=e.islands();if(!n.length){this.w.heal,this.complete();return}let r=Math.PI/2/96,o=null;if(i.active){let c=9;for(let h=-4;h<=4;h++)for(let u of[.09,.16,.24]){dt.copy(i.h).applyAxisAngle(i.p,h*.35),te.copy(i.p).multiplyScalar(Math.cos(u)).addScaledVector(dt,Math.sin(u));let d=i.band?i.band(te):te,f=er(d.x,d.y,d.z);if(e.id[f]===Xe){let v=u+Math.abs(h)*.05;v<c&&(c=v,o=e.stamp[f]===e.gen?f:o)}}}let a=0,l=this.rules.w;for(let c of n){let h=0;for(let f of c.list)for(let v=0;v<4;v++)e.id[tr[f*4+v]]!==Xe&&h++;let u=c.area/(h*r+1e-6);if(c.mine=o!==null&&c.list.includes(o),c.area<.055||u<l*.3||c.area<.12&&!c.mine||this.remaining()<.028||this.tail>12&&!i.active)this.popIsland(c);else if(a+=c.area,i.active&&!c.mine&&o!==null&&!this.w.heal){let f=0;for(let v of c.list)e.lost[v]||(e.lost[v]=1,e.setLow(v,1,255),f++);f>40&&(this.A.lost(),this.emit("lost",c))}}a<=0&&this.complete()}popIsland(t){this.mask.pop(t,this.cut.serial||1),this.stats.buttons++;let i=Math.max(1,Math.min(7,Math.round(t.area/.02))),n=Math.min(.12,Math.sqrt(t.area/i/Math.PI)*.95);for(let r=0;r<i;r++){let o=t.list[Math.random()*t.list.length|0],a=r?new ee(be[o*3],be[o*3+1],be[o*3+2]):t.c,l=a.clone();Ae.copy(l).applyQuaternion(this.Q),dt.copy(Ae).multiplyScalar(this.S*1.03).add(this.C),this.buttons.add(dt,Ae,Math.max(.03,n)*this.S,a)}this.A.button(t.area),this.g.buzz(6),this.lump&&this.lump.on&&t.list.includes(er(this.lump.p.x,this.lump.p.y,this.lump.p.z))&&this.catchLump()}heal(){let t=this.cut,e=this.w.heal,i=this.mask,n=0;for(;this.strips.length&&t.time-this.strips[0][2]>e+1.2;){let r=this.strips.shift();i.strip(r[0],r[1],0,0,1),n=1}(n||(this._hl=(this._hl||0)+1)%10===0)&&i.regrow(t.time-e-1.1),!t.active&&!this.rel&&(t.time+=1/60)}finishRibbon(){let t=this.ribbon,e=this.cut;if(!t)return;this.landing=!0,this.checkIslands(),this.landing=!1,this.clearLost(),this.pieces++;let i=e.len;if(this.stats.len+=i,this.stats.longest=Math.max(this.stats.longest,i),t.len=i,t.nodes=e.nodes,t.notes=this.songNotes.slice(),t.first=e.nodes[0],this.ribbon=null,t.cutLen=i,t.n<5){t.dispose(),this.pieces--,this.done&&this.finale();return}let n=this.w.twin?null:this.C;if(t.x0=1,n)for(let a=0;a<t.n;a++)t.x[a*3]+=n.x,t.x[a*3+1]+=n.y,t.x[a*3+2]+=n.z,t.u.uOff.value.set(0,0,0);t.mode="free",t.eyes=hs(this.lk.ink),this.scene.add(t.eyes),this.g.buzz([22,30,14]),this.shake=.7,this.jig={x:.02,v:-1.1},this.ribbons.push(t),t.orbit={ph:Math.random()*6.28,r:1.55+.28*(this.ribbons.length%4),sp:.55+Math.random()*.2,tilt:Math.random()*1.2-.6,up:Math.random()*6},this.w.inside&&this.stepOut(t);let r=this.big||0,o=this.done||i>2.4&&(!r||i>3.2&&i>r*.7);if(o&&(this.big=Math.max(r,i)),t.noteCap=this.done||!r||i>r?32:16,this.A.snap(this.w,i,o),this.rel={r:t,t:0,big:o,sung:!1,skip:!1,whole:this.done&&this.pieces-(this.pl||0)===1},o||this.stats.scraps++,this.emit("free",t,this.rel),t.scale=t.scale0||1,t._S=void 0,t.widths(t.scale),o){let a=this.half,l=this.cam.aspect,c,h,u,d;this.port?(c=a*l*1.72,h=a*1.12,u=0,d=a*.3,this.tC.set(0,-a*.66,-1.5),this.tS=.52):(c=a*l*1.12,h=a*1.5,u=a*l*.33,d=a*.06,this.tC.set(-a*l*.62,-a*.22,-1.5),this.tS=.62);let f=this.w.twin;f&&(u=0,d=this.port?a*.28:a*.1,c=a*l*1.7,h=this.port?a*1.1:a*1.35,this.port?(this.tS=.3,this.tC.set(0,-a*.7,-2)):(this.tC.set(0,-a*.72,-2),this.tS=.3)),t.layout(c,h,f?0:u,d,.35,!!f),this.rel.cy=d,this.sayAt={cx:u,cy:d,hh:h}}else t.pressScale=.8}stepOut(t){let e=this.camIn,i=this.camOut,n=Math.tan(e.fov*Math.PI/360),r=Math.tan(i.fov*Math.PI/360),o=this.camD;for(let c=0;c<t.n;c++){let h=c*3,u=Math.max(.35,t.x[h+2]+.3*Ki),d=o+(u-3.9)*.5,f=d*r/(u*n);t.x[h]=-t.x[h]*f,t.x[h+1]*=f,t.x[h+2]=o-d,t.nm[h]*=-1,t.nm[h+2]*=-1,t.v[h]=t.v[h+1]=t.v[h+2]=0}t.R=1;let a=o*r/(3.9*n)*Ki,l=t.max*4;for(let c=0;c<t.n;c++){t.d[c*4+3]/=Ki,t.d[l+c*4+3]/=Ki;for(let h=0;h<3;h++)t.d[l*3+c*4+h]*=Ki}t.u.uTh.value=.05,t.scale0=a,this.buttons.clear(),t.u.uOff.value.set(0,0,0),this.goOut()}release(t){let e=this.rel,i=e.r;e.skip&&e.t>.35&&(t*=3.2),e.t+=t;let n=e.t,r=this.w;if(e.big){let o=lr((n-.12)/1.15);if((i.mode==="free"&&n<e.end||e.end===void 0)&&(i.press(t,o),i.widths(i.scale)),r.twin){let a=1-lr(n/1.1);this.twinOffs(i,a),i.u.uOff.value.lerp(dt.set(0,0,0),1-a),i.mirU.uOff.value.lerp(dt.set(0,0,0),1-a),this.port&&a<.5&&i.mirU.uMir.value.set(-1,1,1)}if(r.inside&&(i.u.uSlim.value.x+=(1-i.u.uSlim.value.x)*(1-Math.exp(-t*3))),i.shadow){let a=lr((n-.5)/.7);i.shadow.visible=a>.02,i.shU.uOff.value.set(.05*a,-.075*a,-.3),i.shadow2&&(i.shadow2.visible=i.shadow.visible)}!e.flop&&n>.95&&(e.flop=!0,this.A.flop(),this.shake=.25),!e.open&&n>1.35&&(e.open=!0,this.A.wake(r)),!e.sung&&n>1.55&&(e.sung=!0,e.dur=this.A.sing(i,r,(a,l)=>this.lightAt(i,a,l)),this.emit("sing",i)),e.sung&&e.end===void 0&&n>1.55+e.dur+.25&&(e.end=n),e.end!==void 0&&(i.mode!=="swim"&&(i.mode="swim",this.startSwim(i)),n>e.end+.55&&this.endRelease())}else i.press(t,0),n>.3&&(i.mode="swim",this.startSwim(i),this.A.chirp(r,i.len),this.endRelease())}lightAt(t,e,i=1){let n=t.n,r=5;for(let o=Math.max(0,e-r);o<Math.min(n,e+r);o++)t.glow[o]=Math.max(t.glow[o],i*(1-Math.abs(o-e)/r)*1.5);if(t.joy=.5,this.rel&&this.rel.r===t){let o=e*3;dt.set(t.x[o],t.x[o+1],t.x[o+2]+.05),this.bits.add(dt,te.set((Math.random()-.5)*.5,.7+Math.random()*.4,.2),this.lk.glow,.035+.02*i,.9,3,-.2),this.w.twin&&(dt.x*=-1,this.bits.add(dt,te,this.lk.glow,.035,.9,3,-.2))}}startSwim(t){t.headFrame(Ot,ds,Ae,1);let e=(t.n-1)*3;t.H=new ee(t.x[e],t.x[e+1],t.x[e+2]),t.Hv=ds.clone().multiplyScalar(1.2),t.swimT=0,t.shadow&&(t.shadow.visible=!1),t.shadow2&&(t.shadow2.visible=!1)}endRelease(){this.rel=null,this.tC.copy(this.home),this.tS=1,this.w.inside&&!this.done&&(this.ribbons.forEach(t=>{t.group.visible=!1,t.hidden=!0,t.eyes.visible=!1,t.mode="gone"}),this.goIn()),this.done?this.finale():this.emit("again")}swimmers(t){for(let e of this.ribbons){if(e.eyes){e.headFrame(Ot,ds,Ae,2);let d=Ge(.075*(e.scale||1)*(.75+.25*Math.min(1,e.len/8))*(this.w.w/.17),.028,.1);us(e.eyes,Ot,ds,Ae,d,t);let f=e.eyes,v=this.rel&&this.rel.r===e&&this.rel.big?this.rel.open?1:0:1;f.t2=(f.t2||0)+t,f.t2>f.next&&(f.t2=0,f.next=1.6+Math.random()*3);let g=f.t2<.13?0:1;f.u.uOpen.value+=(v*g-f.u.uOpen.value)*(1-Math.exp(-t*(v?26:40))),e.joy=Math.max(0,(e.joy||0)-t),f.u.uJoy.value=e.joy>0&&this.rel&&this.rel.r===e?1:0;let m=Ge((this.ptr.x*this.half*this.cam.aspect-Ot.x)*.6,-1,1),p=Ge((this.ptr.y*this.half-Ot.y)*.6,-1,1);f.u.uLook.value.x+=(m-f.u.uLook.value.x)*.08,f.u.uLook.value.y+=(p-f.u.uLook.value.y)*.08,f.visible=!e.hidden&&f.u.uOpen.value>.02}if(e.mode!=="swim")continue;e.swimT+=t;let i=e.orbit;i.ph+=t*i.sp*(this.party?1.5:1);let n=i.r+(this.party?.15:.3),r=this.party?0:-1.9,o=Math.cos(i.ph)*n*(this.port?.95:1.35),a=Math.sin(i.ph*(this.port,1)+i.tilt)*n*(this.port?1.25:.75)+Math.sin(i.ph*.5+i.up)*.25,l=r+Math.sin(i.ph+1.3)*(this.party?1.5:.5);dt.set(o+this.C.x,a+this.C.y,l),e.away&&dt.set(e.away.x,e.away.y,e.away.z),te.copy(dt).sub(e.H);let c=te.length(),h=e.away?5:1.5+Math.min(1.6,e.len*.05);te.multiplyScalar(Math.min(h,c*1.7)/(c||1)),e.Hv.lerp(te,1-Math.exp(-t*2.4)),e.H.addScaledVector(e.Hv,t),!this.party&&e.H.z>-.2&&e.swimT>.8&&!e.away&&(e.H.z-=t*1.2);let u=Math.min(.62,e.pressScale||.8);e.scale+=(u-e.scale)*(1-Math.exp(-t*.8)),e.widths(e.scale),e.swim(t,e.H,Ae.set(.1,.25,1).normalize(),1),this.w.twin&&e.mirU&&(e.u.uOff.value.set(0,0,0),e.mirU.uOff.value.set(0,0,0),e.mirU.uMir.value.set(-1,1,1))}}complete(){if(this.done)return;let t=this.mask;this.done=!0;for(let e of t.islands())this.popIsland(e);for(let e of[this.planet,this.planet2])e&&(e.u.uBare.value=1);this.pulse=1,this.stats.whole=this.pieces===0&&this.cut.active,this.stones.forEach(e=>{e.on&&this.popStone(e)}),this.lump&&this.lump.on&&this.catchLump(),this.A.bare(this.w),this.cut.active?this.cut.end():!this.rel&&!this.landing&&this.finale()}finale(){if(!this.fin){if(this.w.layers&&this.layer<this.w.layers.length){this.nextLayer();return}this.fin=!0,this.party=!0,this.spray(new ee(0,.3,.9).normalize(),30,1.6),this.emit("complete",this.stats)}}nextLayer(){this.layer++,this.tail=0,this.pl=this.pieces,this.baked=this.next,this.done=!1,this.mask.clear(),this.cut.active=!1,this.cut.nodes=[],this.print(),this.buttons.uSkin.value=this.lk.skin,this.jig={x:0,v:2.2},this.pulse=1,this.A.layer(this.layer),this.emit("layer",this.layer),this.tS=1}runStones(t){let e=new re,i=new ee;this.stoneT=(this.stoneT||0)+1;let n=this.stoneT%9===0;this.stones.forEach((r,o)=>{if(r.on&&n&&!this.done){let a=0,l=0;dt.set(0,1,0).cross(r.p).normalize(),te.crossVectors(r.p,dt);for(let c=0;c<28;c++){let h=c/28*6.283,u=r.r*1.22;Ot.copy(r.p).multiplyScalar(Math.cos(u)).addScaledVector(dt,Math.sin(u)*Math.cos(h)).addScaledVector(te,Math.sin(u)*Math.sin(h)),l++,this.mask.at(Ot.x,Ot.y,Ot.z)>=0&&a++}r.k=a/l,r.k>.9&&this.popStone(r)}r.on?(r.pos.copy(r.p).multiplyScalar(.975+.02*(r.k||0)),r.knock>0&&(r.knock-=t*2.4,r.pos.multiplyScalar(1+.05*Math.sin(r.knock*20)*r.knock)),r.k>.5&&r.pos.multiplyScalar(1+Math.sin(this.t*40)*.003*r.k)):(r.t+=t,r.v.y-=3.2*t,r.w.addScaledVector(r.v,t),r.spin.premultiply(pn.set(r.v.y*t,t*2,r.v.x*t,1).normalize()));for(let a=0;a<this.stoneM.length;a++){let l=!this.w.twin||r.side===a,c=r.r*(l?1:0)*this.S;if(r.on?(Ot.copy(r.pos).applyQuaternion(this.Q).multiplyScalar(this.S),a===1&&(Ot[this.port?"y":"x"]*=-1),Ot.add(this.C),this.w.twin&&Ot.addScaledVector(this.tw,(this.port?a?-1:1:a?1:-1)*this.S),Hn.copy(this.Q)):(Ot.copy(r.w),a===1&&(Ot[this.port?"y":"x"]=2*this.C[this.port?"y":"x"]-Ot[this.port?"y":"x"]),this.w.twin&&Ot.addScaledVector(this.tw,this.port?a?-1:1:a?1:-1),Hn.copy(this.Q).premultiply(r.spin),r.t>2&&(c=0)),e.compose(Ot,Hn,i.set(c,c,c)),this.stoneM[a].setMatrixAt(o,e),this.w.dark){let h=0;if(r.on){let u=this.cut.p.angleTo(r.p);h=Math.exp(-u*u*5)*(this.cut.active?.5:0)+(r.k||0);let d=0;for(let f=0;f<6;f++)dt.set(Math.sin(f*2.1),Math.cos(f*1.7),Math.sin(f*3.3)).multiplyScalar(.3).add(r.p).normalize(),this.mask.at(dt.x,dt.y,dt.z)>=0&&d++;h+=d*.14}else h=1;r.g=(r.g||0)+(Math.min(1,h)-(r.g||0))*.1,this.stoneM[a].instanceColor.setXYZ(o,r.g,0,0),this.stoneM[a].instanceColor.needsUpdate=!0}this.stoneM[a].instanceMatrix.needsUpdate=!0}})}popStone(t){t.on=!1,t.t=0,t.w=t.pos.clone().applyQuaternion(this.Q).multiplyScalar(this.S).add(this.C),Ae.copy(t.p).applyQuaternion(this.Q),t.v.copy(Ae).multiplyScalar(2.1).add(dt.set(0,1.6,.5));let e=[];for(let i=0;i<je;i++)this.mask.id[i]===ir&&be[i*3]*t.p.x+be[i*3+1]*t.p.y+be[i*3+2]*t.p.z>Math.cos(t.r*1.3)&&e.push(i);for(let i=0;i<je;i++)this.mask.id[i]===Xe&&be[i*3]*t.p.x+be[i*3+1]*t.p.y+be[i*3+2]*t.p.z>Math.cos(t.r*1.4)&&e.push(i);this.mask.pop({list:e},this.cut.serial||1),this.stats.stones++,this.A.cork(this.stats.stones,this.w),this.g.buzz(25),this.pokeP.copy(Ae),this.pokeV=12,this.pulse=1,this.spray(Ae,12,1.3),this.emit("stone",t)}runLump(t){let e=this.lump,i=this.cut;if(!e.on)return;e.squeak-=t;let n=i.active?i.p:null,r=new ee,o=0;if(n){let c=e.p.angleTo(n);if(c<1.15&&(o=lr((1.15-c)/.7),r.copy(e.p).sub(n),r.addScaledVector(e.p,-r.dot(e.p)).normalize(),e.squeak<0&&o>.35&&(e.squeak=.5+Math.random()*.7,this.A.squeak(o))),c<this.rules.w*1.02){this.catchLump();return}}let a=this.t*.6;dt.set(Math.sin(a*1.3),Math.cos(a),Math.sin(a*.7+2)),dt.addScaledVector(e.p,-dt.dot(e.p)).normalize(),te.copy(dt).multiplyScalar(.25*(1-o)).addScaledVector(r,1.5*o),e.v.lerp(te,1-Math.exp(-t*6));let l=e.v.length();if(l>.01){Pe.copy(e.v).divideScalar(l);let c=null;for(let h of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4,3.1]){let u=Pe.clone().applyAxisAngle(e.p,h),d=!0;for(let f of[.1,.18])if(Ot.copy(e.p).multiplyScalar(Math.cos(f)).addScaledVector(u,Math.sin(f)),this.mask.at(Ot.x,Ot.y,Ot.z)>=0){d=!1;break}if(d){c=u;break}}if(c){e.v.copy(c).multiplyScalar(l*.98);let h=e.p.clone();or(e.p,c,l*t),e.p.normalize()}else e.v.multiplyScalar(.5)}e.h=.16*(1+.25*Math.sin(this.t*(6+16*o))*(.3+o))}catchLump(){let t=this.lump;if(!t.on)return;t.on=!1,this.stats.lump=!0,Ae.copy(t.p).applyQuaternion(this.Q),dt.copy(Ae).multiplyScalar(this.S*1.05).add(this.C),this.spray(Ae,22,1.6),this.A.caught(),this.pulse=1;let e=new Li,i=new Gt(new Ws(.1,3),new Xt({uniforms:{uInk:{value:this.lk.ink},uN:{value:this.g.noise}},vertexShader:"varying vec3 n,o;varying float h;uniform sampler3D uN;void main(){o=normalize(position);h=texture(uN,o*1.7).b;n=normalize(mat3(modelMatrix)*o);gl_Position=projectionMatrix*modelViewMatrix*vec4(position*(1.+.22*h),1.);}",fragmentShader:`precision highp float;uniform vec3 uInk;varying vec3 n,o;varying float h;${Ve}void main(){float d=dot(normalize(n),normalize(vec3(-.5,.75,.6)));vec3 c=mix(vec3(.78,.62,.86),vec3(1.,.94,.98),h+.2*d);c=mix(c,uInk,stripes(h*5.+o.y*9.,.22-.18*d)*.7);c*=.82+.2*d;gl_FragColor=vec4(c,1.);}`}));e.add(i),this.scene.add(e),this.pet={g:e,b:i,e:hs(this.lk.ink),p:dt.clone(),v:Ae.clone().multiplyScalar(1.4).add(new ee(0,1.7,.8)),t:0},this.scene.add(this.pet.e),this.emit("lump")}runEye(t,e){let i=this.eye||(this.eye={d:new ee(0,0,1),lid:0,t:0,next:3,stare:0,seen:0}),n=this.ptr.x*this.half*this.cam.aspect-this.C.x,r=this.ptr.y*this.half-this.C.y,o=this.cut;o.active&&(dt.copy(o.p).applyQuaternion(this.Q),n=dt.x*1.5,r=dt.y*1.5),dt.set(Ge(n*.5,-.75,.75),Ge(r*.5,-.75,.75),1).normalize(),i.d.lerp(dt,1-Math.exp(-t*7)).normalize(),te.copy(i.d).applyQuaternion(pn.copy(this.Q).invert()),e.uEyeDir.value.copy(te),i.t+=t,i.t>i.next&&(i.t=0,i.next=2+Math.random()*3.5);let a=i.t<.16?Math.sin(i.t/.16*Math.PI):0;if((this.poke>.02||this.pokeV>2)&&(a=1),this.wink>0&&(this.wink-=t,a=1),this.stare>1.2&&!this.stareWon&&(a=i.t<.16&&this.stare<3?0:Ge((this.stare-4)/5)*(.34+.1*Math.sin(this.t*31)),i.next=9),this.stareWon&&!this.cracked&&(this.cracked=1.4,this.A.squeak(1)),this.cracked>0&&(this.cracked-=t,a=Math.abs(Math.sin(this.cracked*14))),i.lid+=(a-i.lid)*(1-Math.exp(-t*34)),e.uLid.value=Ge(i.lid),!i.seen&&this.mask.frac>.06){let l=0;for(let c=0;c<9;c++)Ot.copy(te).add(Pe.set(Math.sin(c),Math.cos(c*1.9),Math.sin(c*3.1)).multiplyScalar(.35)).normalize(),this.mask.at(Ot.x,Ot.y,Ot.z)>=0&&l++;l>2&&(i.seen=1,this.A.boo(),this.shake=.6,this.emit("eye"))}}tension(t){let e=this.cut;{let i=0;e.active&&(dt.copy(e.h).applyQuaternion(this.Q),i=dt.y),this.A.peel(e.active?e.v:0,e.rail,this.w,Ge(this.ptr.x,-1,1),t,i)}if(this.pet){let i=this.pet,n=this.ribbons[this.ribbons.length-1];i.t+=t;let r=null;if(n&&n.mode==="swim")n.headFrame(Ot,ds,Ae,9),r=Ot.clone().addScaledVector(Ae,.11);else if(n&&n.mode==="free"){let o=(n.n-12)*3;r=o>0?new ee(n.x[o],n.x[o+1]+.1,n.x[o+2]+.15):null}r||(r=new ee(this.C.x+Math.sin(i.t*.8)*.5,this.C.y+1.16+Math.abs(Math.sin(i.t*5))*.1,.3)),i.t<.5?(i.v.y-=4*t,i.p.addScaledVector(i.v,t)):i.p.lerp(r,1-Math.exp(-t*7)),i.g.position.copy(i.p),i.b.rotation.z=Math.sin(i.t*6)*.3,i.b.scale.setScalar(1+.06*Math.sin(i.t*11)),us(i.e,dt.copy(i.p).add(te.set(0,.02,.1)),Pe.set(0,1,0),Ae.set(0,0,1),.034,t),i.e.u.uOpen.value=i.t%2.7<.12?0:1}}render(t){t.setRenderTarget(null),t.setClearColor(0,1),t.render(this.scene,this.cam)}dispose(t){this.ribbons.forEach(e=>e.dispose()),this.ribbon&&this.ribbon.dispose(),t||(this.prints||[]).forEach(e=>e&&e.rt.dispose()),this.mask.rt.dispose(),this.mask.low.dispose(),this.scene.traverse(e=>{e.material&&e.material.dispose()})}};var fs=D,Ja=new fs,mg=s=>{let t="";for(let e=0;e<s.length;e+=8192)t+=String.fromCharCode.apply(null,s.subarray(e,e+8192));return btoa(t)},gg=s=>{let t=atob(s),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e};function Nu(s){let t=s.length,e=new Uint8Array(12+t*4),i=new DataView(e.buffer),n=s[0];[n.p.x,n.p.y,n.p.z,n.t.x,n.t.y,n.t.z].forEach((o,a)=>i.setInt16(a*2,Math.round(o*32e3)));let r=0;for(let o=0;o<t;o++){let a=s[o],l=12+o*4,c=a.kg+r,h=Math.max(-127,Math.min(127,Math.round(c/.003)));r=c-h*.003,i.setInt8(l,h),e[l+1]=Math.min(255,Math.round(a.ds/3e-4)),e[l+2]=Math.min(255,Math.round(a.L*600)),e[l+3]=Math.min(255,Math.round(a.R*600))}return mg(e)}function ps(s,t=1){let e=gg(s),i=new DataView(e.buffer),n=u=>i.getInt16(u*2)/32e3,r=new fs(n(0),n(1),n(2)).normalize(),o=new fs(n(3),n(4),n(5));o.addScaledVector(r,-o.dot(r)).normalize();let a=e.length-12>>2,l=[],c=0,h=0;for(let u=0;u<a;u++){let d=12+u*4,f=i.getInt8(d)*.003,v=e[d+1]*3e-4;if(u){or(r,o,v),Ja.crossVectors(r,o);let g=Math.cos(f),m=Math.sin(f);o.set(o.x*g+Ja.x*m,o.y*g+Ja.y*m,o.z*g+Ja.z*m).normalize()}c+=u?f:0,h+=v,(u%t===0||u===a-1)&&(l.push({p:r.clone(),t:o.clone(),b:new fs().crossVectors(r,o).normalize(),kg:c,ds:h,L:e[d+2]/600,R:e[d+3]/600}),c=0,h=0)}return l}function ms(s,t){let e=new fs(0,0,1),i=new fs,n=new fs(1,0,0);s.n=0;for(let r of t)i.set(0,0,0),s.push(r,i,e,n);return s.widths(1),s}var Ze=D,gs=s=>new xt(s),hr=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),vg=s=>(s=hr(s),s*s*(3-2*s)),Fu=24,Qa=new Ze,cr=new Ze,Vn=new Ze,Ei=new Ze,ja=new Ze,Tc=new Fe,Ti=1.22,tl=class{constructor(t,e){this.g=t,this.save=e,this.scene=new pi,this.cam=new Ce(Fu,1,.1,80),this.t=0,this.pos=0,this.vel=0,this.items=[],this.skins={},this.kids=[],this.zoom=0,this.ink=gs("#0a0b22"),this.bits=new ar(160),this.scene.add(this.bits.mesh),this.dawn=e.d.end?1:0,this.ptr={on:!1},this.sky(),this.build(),this.resize()}sky(){let t=this.su={uA:{value:1},uS:{value:0},uT:{value:0},uP:{value:0},uDawn:{value:this.dawn},uFull:{value:0},uMoon:{value:new Bt},uN:{value:this.g.noise},uInk:{value:this.ink}},e=new Gt(new ni(2,2),new Xt({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`precision highp float;${Yi}${Ve}${xi}${Sc}uniform float uA,uS,uT,uP,uDawn,uFull;uniform vec2 uMoon;uniform vec3 uInk;varying vec2 v;
float pic(vec2 f,float s){float a=atan(f.y,f.x),r=length(f);float k=.5+.5*cos(a*4.);return smoothstep(.02,-.01,r-s*mix(.22,1.,pow(k,3.)));}
void main(){vec2 p=v*vec2(max(uA,.62),1.);float h=uP;vec2 par=mix(vec2(0.,uS*.10),vec2(uS*.10,0.),step(.85,uA));float y=p.y*.5+.5;
 vec3 lo=mix(vec3(.50,.20,.42),vec3(.13,.13,.40),smoothstep(0.,.8,h)),mi=mix(vec3(.17,.15,.45),vec3(.055,.075,.27),h),hi=mix(vec3(.055,.08,.29),vec3(.022,.03,.13),h);vec3 c=mix(lo,mi,smoothstep(-.1,.52,y+.12*h));c=mix(c,hi,smoothstep(.45,1.1,y+.2*h));
 {float w=nz(vec3(p*.22+par*.4,.3)).r;c=mix(c,c*1.28+.012,stripes(w*20.+p.y*4.,.32)*.5);}
 for(int i=0;i<3;i++){float k=float(i);vec2 g=(p+par*(.5+.35*k))*(5.+k*4.);vec2 id=floor(g),f=fract(g)-.5;vec2 o=(vec2(h11(id.x*3.7+id.y*17.+k),h11(id.x*11.3+id.y*5.1+k*3.))-.5)*.6;float on=step(.66,h11(id.x*7.1+id.y*13.7+k*9.));float tw=.65+.35*sin(uT*(1.+k*.6)+id.x*9.+id.y*4.);c=mix(c,vec3(1.,.95,.76),pic(f-o,(.12+.09*h11(id.x+id.y*3.))*tw)*on*.85);}
  for(int i=0;i<2;i++){float k=float(i);vec2 u=vec2(p.x*.16+par.x*(.22+.14*k)+uT*.0012*(1.+k)+.1*k,p.y*1.15+par.y*(1.1+.5*k)*.0+.44-.26*k);float d=cloudBank(u,1.+k*2.);float e=fwidth(d)+.001;vec3 cc=mix(vec3(.36,.30,.62),vec3(.20,.20,.50),h);cc=mix(cc,cc*.6,stripes(p.y*24.+k,smoothstep(.02,-.14,d)*.45)*.8);cc=mix(uInk,cc,smoothstep(0.,-.011,d));c=mix(c,cc,smoothstep(e,-e,d)*.9);}
 if(uDawn>0.){vec3 q=normalize(vec3(p.x*.55+par.x*.35+.12,p.y*.42+.10+par.y*.12,1.));vec3 m=morning(q,uT);float w=nz(vec3(p*.5,.7)).r*.5;c=mix(c,m,smoothstep(w,w+.5,uDawn*1.02+.0));}
 {vec2 m=p-vec2(.40,.50)-par*vec2(.02,.05);float d=length(m);float ph=length(m-vec2(-.055,.03))-.115;float moon=max(d-.13,-ph);float e=fwidth(d);c=mix(c,vec3(.98,.90,.62),smoothstep(e,-e,moon)*(1.-uDawn));c+=vec3(.9,.8,.5)*stripes(d*26.-uT*.05,.13)*smoothstep(.62,.13,d)*step(.14,d)*.20*(1.-uDawn);}
 if(uFull>0.){vec2 m=(p-uMoon)/uFull;float ca=cos(.12*sin(uT*.7)),sa=sin(.12*sin(uT*.7));m=mat2(ca,sa,-sa,ca)*m;float dd=length(m)-.165;float e2=fwidth(dd);vec3 mc=mix(vec3(1.,.97,.84),vec3(.90,.80,.56),smoothstep(.46,.52,nz(vec3(m*1.4,.4)).r));vec2 cr[6];cr[0]=vec2(-.06,.055);cr[1]=vec2(.055,.075);cr[2]=vec2(.03,-.03);cr[3]=vec2(-.075,-.05);cr[4]=vec2(.10,-.06);cr[5]=vec2(-.01,-.115);for(int i=0;i<6;i++){float r=.034-.004*float(i);float q=length(m-cr[i])-r;mc=mix(mc,vec3(.80,.68,.46),smoothstep(e2,-e2,q));mc=mix(mc,uInk,(1.-smoothstep(.003,.003+e2,abs(q)))*.85);mc=mix(mc,vec3(1.,.99,.92),(1.-smoothstep(.004,.004+e2,abs(q-.008)))*step(0.,m.y-cr[i].y)*.9);}mc=mix(mc,uInk,stripes((m.x-m.y)*46.,.22)*smoothstep(.02,.16,length(m-vec2(-.05,.05))-.09)*.35);mc=mix(mc,uInk,smoothstep(-.013,-.013+e2,dd));c+=vec3(.5,.42,.2)*smoothstep(.22,0.,dd)*.5;c=mix(c,mc,smoothstep(e2,-e2,dd));}
 float g=nz(vec3(gl_FragCoord.xy*.0065,.5)).r;float g2=nz(vec3(gl_FragCoord.xy*.05,.1)).a;c*=.955+.07*g+.03*g2;gl_FragColor=vec4(c,1.);}`}));e.frustumCulled=!1,e.renderOrder=-20,this.scene.add(e)}at(t){let e=yi(t*71+5),i=(e()+e()-1)*.12;return this.port?new Ze((t%2?.6:-.6)+i*.7,t*Ti*.92,0):new Ze(t*Ti,(t%2?-.72:.18)+i,0)}spine(t){let e=t/Ti;return this.port?new Ze(Math.sin(e*Math.PI)*.2+Math.sin(e*1.7)*.06,t*.92+.62,-.35+Math.sin(e*2.1)*.12):new Ze(t,1.18+Math.sin(e*1.9)*.1+Math.sin(e*.8+1)*.07,-.35+Math.sin(e*2.1)*.12)}build(){let t=[];this.port=this.g.W/this.g.H<.85;let e=He.length,i=[];for(let g=-2.6;g<=(e-.2)*Ti;g+=.12)i.push(this.spine(g));t.push([i,.085,.03]);let n=[],r=yi(77);this.hang=He.map((g,m)=>{let p=this.at(m),_=this.spine((m-(this.port?.35:.28))*Ti),w=p.clone().add(Ei.set(0,.6,0)),x=_.clone().lerp(w,.55).add(new Ze(0,this.port?.16:.05,.05)),S=new Ur(_,x,w.clone().add(new Ze(0,.02,0))).getPoints(14);S.push(p.clone().add(new Ze(0,.47,0)),p.clone().add(new Ze(0,.4,0))),t.push([S,.034,.017]);for(let T=0;T<4;T++){let R=5+(r()*9|0);n.push([S[R].clone(),(r()-.5)*2.6+(T%2?.3:2.8),.2+r()*.16,r()])}return{p,top:w}});for(let g=0;g<i.length;g+=1)r()<.72&&n.push([i[g].clone().add(new Ze((r()-.5)*.06,(r()-.5)*.06,.06+r()*.1)),r()*6.283,.22+r()*.22,r()]);this.vine&&(this.scene.remove(this.vine),this.vine.geometry.dispose(),this.scene.remove(this.leaf),this.leaf.geometry.dispose());let o=[],a=[],l=[],c=[];for(let[g,m,p]of t){let _=o.length/3,w=9,x=new Ze(0,0,1);for(let S=0;S<g.length;S++){let T=S/(g.length-1),R=m+(p-m)*T+(t[0][0]===g?.012*Math.sin(S*.9)+.02*Math.max(0,Math.sin(S*.37)):0);cr.copy(g[Math.min(S+1,g.length-1)]).sub(g[Math.max(S-1,0)]).normalize(),Vn.copy(x).addScaledVector(cr,-x.dot(cr)).normalize(),ja.crossVectors(cr,Vn);for(let P=0;P<=w;P++){let y=P/w*6.2832,M=Math.cos(y),C=Math.sin(y);a.push(Vn.x*M+ja.x*C,Vn.y*M+ja.y*C,Vn.z*M+ja.z*C),o.push(g[S].x+R*a.at(-3),g[S].y+R*a.at(-2),g[S].z+R*a.at(-1)),l.push(P/w,S*.12)}if(S)for(let P=0;P<w;P++){let y=_+(S-1)*(w+1)+P,M=y+w+1;c.push(y,M,y+1,y+1,M,M+1)}}}let h=new Ne;h.setAttribute("position",new pe(o,3)),h.setAttribute("normal",new pe(a,3)),h.setAttribute("uv",new pe(l,2)),h.setIndex(c),this.vine=new Gt(h,new Xt({side:Te,uniforms:{uInk:{value:this.ink},uD:this.su.uDawn,uN:{value:this.g.noise}},vertexShader:"varying vec3 n,w;varying vec2 u;void main(){n=normal;u=uv;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;uniform vec3 uInk;uniform float uD;varying vec3 n,w;varying vec2 u;${Ve}${xi}void main(){vec3 N=normalize(n);float d=dot(N,normalize(vec3(-.5,.7,.6)));vec3 c=mix(vec3(.36,.24,.40),vec3(.62,.40,.40),smoothstep(-.2,.8,d));c=mix(c,vec3(.72,.46,.30)*(.7+.4*d),uD*.8);float g=nz(vec3(u.x*.9,u.y*.35,.2)).r;c=mix(c,uInk,stripes(u.x*9.+g*3.,.20+.3*clamp(.4-d,0.,1.))*.75);c=mix(c,uInk,smoothstep(.55,.25,abs(N.z))*.9);gl_FragColor=vec4(c,1.);}`})),this.vine.frustumCulled=!1,this.scene.add(this.vine);let u=new In,d=new ni(1,1,5,3);u.index=d.index,u.attributes.position=d.attributes.position;let f=new Float32Array(n.length*4),v=new Float32Array(n.length*4);n.forEach(([g,m,p,_],w)=>{f.set([g.x,g.y,g.z+.02,m],w*4),v.set([p,_,0,0],w*4)}),u.setAttribute("o",new mi(f,4)),u.setAttribute("k",new mi(v,4)),u.instanceCount=n.length,this.leaf=new Gt(u,new Xt({side:Te,uniforms:{uInk:{value:this.ink},uT:this.su.uT,uD:this.su.uDawn},vertexShader:"attribute vec4 o,k;uniform float uT;varying vec2 v;varying float q;void main(){v=position.xy;q=k.y;vec2 p=vec2(position.x+.5,position.y*.52);float a=o.w+.10*sin(uT*1.1+o.x*2.+o.y*3.+k.y*6.);p.y+=.12*p.x*p.x*sin(uT*1.3+k.y*9.)-.10*p.x*p.x;p*=k.x;vec3 w=o.xyz+vec3(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a),.05*k.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;uniform vec3 uInk;uniform float uD;varying vec2 v;varying float q;${Ve}void main(){float x=v.x+.5;float w=.46*pow(sin(3.1416*pow(x,.75)),.8);float d=abs(v.y)-w;float e=fwidth(d);if(d>e)discard;vec3 a=mix(vec3(.13,.38,.42),vec3(.24,.50,.38),q),b=mix(vec3(.08,.26,.36),vec3(.13,.34,.34),q);a=mix(a,mix(vec3(.45,.68,.22),vec3(.66,.78,.28),q),uD);b=mix(b,mix(vec3(.20,.50,.26),vec3(.34,.58,.22),q),uD);vec3 c=v.y>0.?a:b;c=mix(c,uInk,stripes((abs(v.y)*1.4-x)*8.,.16)*.55*step(v.y,.0));c=mix(c,uInk,smoothstep(.030,.018,abs(v.y))*.9);c=mix(c,uInk,smoothstep(-.055,-.035,d));gl_FragColor=vec4(c,1.);}`})),this.leaf.frustumCulled=!1,this.scene.add(this.leaf),this.items.forEach((g,m)=>{g.p=this.hang[m].p})}skin(t){if(this.skins[t.id])return this.skins[t.id];let e=js(t),i=this.g.printer,n=[];if(t.stamps&&t.stamps.length){let o=i.survey(t.skin,e,t.seed);n=nr(t.stamps,o,yi(t.seed*991),[])}let r=i.bake(t.skin,e,t.seed,192,n);return e.skin=r.texture,this.skins[t.id]={lk:e,rt:r}}refresh(t){let e=this.save,i=0;for(;i<He.length&&e.done(He[i].id);)i++;this.open=Math.min(i,He.length-1),this.dawnTo=e.d.end?1:0,He.forEach((r,o)=>{let a=this.items[o];a||(a=this.items[o]={i:o,w:r,p:this.hang[o].p,s:0,v:0,ph:o*1.7});let l=e.done(r.id)?"done":o<=i?"ripe":"bud";if(a.state!==l){if(a.mesh&&(this.scene.remove(a.mesh),a.mesh.material.dispose()),a.halo&&(this.scene.remove(a.halo),a.halo=null),l==="bud")a.mesh=this.bud();else{let{lk:c}=this.skin(r),h={...c,heal:0,lump:0,dark:0,bands:0,pulp:l==="done"?r.id==="onion"?8:r.eye?5:r.pulp:8,skin:c.skin};r.id==="onion"&&l==="done"&&(h.p0=gs("#ff7a12"),h.p1=gs("#ffd34d"),h.p2=gs("#fffbe0")),r.inside&&l==="done"&&(h.p0=gs("#ff9a4a"),h.p1=gs("#ffd98a"),h.p2=gs("#ffffff")),a.mesh=qr(h,null,this.g.noise,{mini:!0,bare:l==="done"}),a.mesh.u.uGlow.value=l==="done"?.55:0,l==="done"&&(a.halo=this.halo(c.p1))}a.pop=a.state!==void 0&&t,a.state=l,a.pop?(a.s=l==="ripe"?.1:a.s,a.v=3,a.wait=l==="ripe"?.9:0):a.s=1,this.scene.add(a.mesh)}});let n=He.map(r=>r.id);for(let r of n){let o=e.best(r),a=this.kids.find(l=>l.id===r);!o||a&&a.at===o.at||(a&&(a.r.dispose(),this.scene.remove(a.e),this.kids.splice(this.kids.indexOf(a),1)),this.addKid(r,o))}this.g.audio.hubV=this.kids.map(r=>({id:r.id,m:r.m})),this.g.audio.level=hr(this.kids.length/11)}addKid(t,e){let i=He.find(u=>u.id===t),{lk:n}=this.skin(i),r=ps(e.r,3);r.length>330&&(r=r.filter((u,d)=>d%2===0));let o={skin:n.skin,ink:n.ink,pith:n.pith,zest:n.zest,glow:n.glow,noise:this.g.noise,curl:.4,th:.05},a=ms(new ki(360,o),r);a.scale=.19,a._S=1,a.widths(.19),a.u.uTaper.value.set(5,3,0,1),a.mode="swim";let l=this.kids.length;for(let u=0;u<a.n;u++)a.x.set([(u-a.n)*.01,i.i*1.1,-1],u*3);let c=hs(n.ink);this.scene.add(a.group),this.scene.add(c);let h=this.at(i.i);this.kids.push({id:t,at:e.at,r:a,e:c,m:(e.m||[]).map(u=>u[1]),H:h.clone().add(new Ze(0,0,.6)),v:new Ze(.4,.3,0),ph:l*2.4+1,i:i.i,len:e.len})}halo(t){let e=new Gt(new ni(1,1),new Xt({transparent:!0,depthWrite:!1,uniforms:{uC:{value:t},uT:this.su.uT,uK:{value:1},uD:this.su.uDawn},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;uniform vec3 uC;uniform float uT,uK,uD;varying vec2 v;${Ve}void main(){float r=length(v),a=atan(v.y,v.x)/6.2832;float ray=stripes(a*20.+uT*.02,.5);float k=smoothstep(1.,.36,r);gl_FragColor=vec4(uC,(k*k*.55+ray*k*.30)*uK*(1.-.45*uD));}`}));return e.renderOrder=-3,this.scene.add(e),e}bud(){let t=new Gt(new Wi(1,20,16),new Xt({uniforms:{uInk:{value:this.ink},uD:this.su.uDawn},vertexShader:"varying vec3 n,o;void main(){o=position;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position*vec3(.8,1.15,.8)*(1.-.25*step(0.,-position.y)*position.y*position.y),1.);}",fragmentShader:`precision highp float;uniform vec3 uInk;uniform float uD;varying vec3 n,o;${Ve}void main(){float a=atan(o.z,o.x);float d=dot(normalize(n),normalize(vec3(-.5,.7,.6)));vec3 c=mix(vec3(.10,.30,.36),vec3(.26,.52,.42),smoothstep(-.3,.9,d));float s=abs(fract(a*.7958+.08*sin(o.y*4.))-.5);c=mix(c,uInk,smoothstep(.06,.03,s));c=mix(c,vec3(.95,.55,.40),smoothstep(-.72,-.95,o.y));c=mix(c,uInk,stripes(o.y*9.,clamp(.4-d,0.,1.)*.5)*.6);c=mix(c,uInk,smoothstep(.42,.25,n.z));gl_FragColor=vec4(c,1.);}`}));return t.isBud=!0,t}resize(){let t=this.g.W,e=this.g.H,i=t/e,n=i<.85;n!==this.port&&(this.port=n,this.build(),this.pos=this.aim!==void 0?this.aim:this.pos),this.half=n?Math.max(1.22/i,2):Math.max(1.72,1.3/i);let r=this.cam;r.aspect=i,this.camD=this.half/Math.tan(Fu*Math.PI/360),r.updateProjectionMatrix(),this.su.uA.value=i,this.lim=n?[0,12*Ti*.92]:[Math.min(6*Ti,this.half*i-.8),Math.max(6*Ti,12*Ti-this.half*i+.8)],n&&(this.lim=[Math.min(6*Ti,this.half*.34),12*Ti*.92-this.half*.36])}focus(t,e){let i=this.at(t);this.aim=hr(this.port?i.y+(this.port?.1:0):i.x,this.lim[0],this.lim[1]),e&&(this.pos=this.aim)}down(t,e){this.ptr={on:!0,x:t,y:e,x0:t,y0:e,m:0},this.vel=0,this.aim=void 0}move(t,e){let i=this.ptr;if(this.mx=t,this.my=e,!i.on)return;let n=(t-i.x)*this.half*this.cam.aspect,r=(e-i.y)*this.half;i.m+=Math.hypot(n,r);let o=this.port?-r:-n;this.pos+=o,this.vel=o*60*.6+this.vel*.4,i.x=t,i.y=e}wheel(t){this.aim=void 0,this.vel+=hr(t,-120,120)*.035}up(){let t=this.ptr;if(t.on=!1,t.m>.1)return null;this.vel=0;let e=this.pick(t.x,t.y);return e&&e.fruit?e:this.onMoon(t.x,t.y)?{moon:1}:e}pick(t,e){let i=t*this.half*this.cam.aspect+this.cam.position.x,n=e*this.half+this.cam.position.y;for(let a of this.items)if(a.state!=="bud"&&Math.hypot(a.p.x-i,a.p.y-n+.05)<.56)return{fruit:a};let r=null,o=.16;for(let a of this.kids)for(let l=0;l<a.r.n;l+=4){let c=Math.hypot(a.r.x[l*3]-i,a.r.x[l*3+1]-n);c<o&&(o=c,r=a)}if(r)return{kid:r};for(let a of this.items)if(a.state==="bud"&&Math.hypot(a.p.x-i,a.p.y-n)<.3)return{bud:a};return null}moonAt(){let t=this.su.uA.value,e=Math.max(t,.62),i=t>=.85,n=this.pos*.1,r=i?[e*.6+n*.02,-.5]:[.4,.5+n*.05];return r[1]+=Math.sin(this.su.uT.value*.9)*.012,{x:r[0]/e,y:r[1],r:.19,p:r}}onMoon(t,e){let i=this.moonAt();return Math.hypot((t-i.x)*Math.max(this.su.uA.value,.62),e-i.y)<i.r}sing(t){let e=this.kids.find(i=>i.id===t);e&&(e.pulse=1)}tickle(t){t.spin=1.2,this.g.audio.solo(t.m,t.id,e=>{t.pulse=1.2,Qa.copy(t.H),this.bits.add(Qa,Ei.set((Math.random()-.5)*.8,.8,.3),t.r.u.uGlowC.value,.035,.9,3,-.2)})}screen(t,e){return Ei.copy(t).project(this.cam),e.x=Ei.x,e.y=Ei.y,e}update(t){this.t+=t;let e=this.su;if(e.uT.value=this.t,!this.ptr.on){this.aim!==void 0&&(this.pos+=(this.aim-this.pos)*(1-Math.exp(-t*3.2))),this.pos+=this.vel*t,this.vel*=Math.exp(-t*3.6);for(let[l,c]of[[this.lim[0],1],[this.lim[1],-1]])(this.pos-l)*c<0&&(this.pos+=(l-this.pos)*(1-Math.exp(-t*9)),this.vel*=.8)}this.dawnTo!==void 0&&this.dawn!==this.dawnTo&&(this.dawn+=hr(this.dawnTo-this.dawn,-t*.22,t*.22)),e.uDawn.value=this.dawn;{let l=this.save.d.end?1+(this.moonHop>0?.12*Math.sin(this.moonHop*18)*this.moonHop:0):0;e.uMoon.value.set(...this.moonAt().p),e.uFull.value+=(l-e.uFull.value)*(1-Math.exp(-t*4)),this.moonHop>0&&(this.moonHop-=t)}e.uS.value=this.pos,e.uP.value=hr(this.pos/(12*Ti));let i=this.cam,n=vg(this.zoom),r=this.port?0:this.pos,o=this.port?this.pos:0;this.zoomTo&&(r+=(this.zoomTo.x-r)*n,o+=(this.zoomTo.y-o)*n),i.position.set(r,o,this.camD*(1-.55*n)),i.updateMatrixWorld();for(let l of this.items){l.wait>0?l.wait-=t:(l.v+=((1-l.s)*90-l.v*9)*t,l.s+=l.v*t);let c=Math.abs(this.port?l.p.y-this.pos:l.p.x-this.pos)<this.half*Math.max(1,i.aspect)+1;if(l.mesh.visible=c,l.halo&&(l.halo.visible=c),!c)continue;let h=Math.sin(this.t*.9+l.ph)*.035,d=l.i===this.open&&l.state==="ripe"?Math.max(0,Math.sin(this.t*2.6))*.035:0,f=l.p.x+h*.5,v=l.p.y+Math.abs(h)*.2,g=.4*Math.max(.01,l.s)*(1+d);if(l.mesh.isBud)l.mesh.position.set(f,v+.26,0),l.mesh.scale.setScalar(.12*Math.max(.01,l.s)),l.mesh.rotation.z=h*2,l.mesh.rotation.y=l.ph;else{let m=l.mesh.u;m.uC.value.set(f,v,0),m.uS.value=g,Tc.setFromAxisAngle(Ei.set(.15,1,0).normalize(),-(this.t*.22+l.ph)),m.Qi.value.setFromMatrix4((this._m=this._m||new re).makeRotationFromQuaternion(Tc)),m.uTime.value=this.t,l.w.eye&&l.state==="done"&&(Ei.set((this.mx||0)*this.half*i.aspect+r-f,(this.my||0)*this.half+o-v,1.2).normalize().applyQuaternion(Tc),m.uEyeDir.value.copy(Ei),m.uLid.value=(this.t+1)%4.1<.13?1:0),l.halo&&(l.halo.position.set(f,v,-.5),l.halo.scale.setScalar(2.5*l.s*(1+.03*Math.sin(this.t*1.7+l.ph))))}}let a=this.half*i.aspect;this.kids.forEach((l,c)=>{let h=l.r;l.ph+=t*(.3+.05*(c%4))*(l.spin>0?3:1),l.spin>0&&(l.spin-=t);let u=this.port?this.pos+Math.sin(l.ph*.37+c*2.1)*this.half*.85:Math.sin(l.ph*.31+c*1.3)*this.half*.62,d=this.port?Math.sin(l.ph+c)*a*.85:this.pos+Math.sin(l.ph*.5+c*1.9)*a*.95,f=this.port?u+Math.cos(l.ph*1.3)*.5:u+Math.cos(l.ph*1.2+c)*.4,v=-.75+Math.sin(l.ph*.8+c)*.95;Ei.set(d,f,v).sub(l.H);let g=Ei.length();if(Ei.multiplyScalar(Math.min(g>3?4:1.05,g*1.4)/(g||1)),l.v.lerp(Ei,1-Math.exp(-t*1.7)),l.H.addScaledVector(l.v,t),l.pulse>.02){l.pulse*=Math.exp(-t*5);for(let p=Math.max(0,h.n-14);p<h.n;p++)h.glow[p]=Math.max(h.glow[p],l.pulse*.8)}for(let p=0;p<h.n-3;p++)h.glow[p+3]>h.glow[p]&&(h.glow[p]+=(h.glow[p+3]-h.glow[p])*.5);h.swim(t,l.H,Vn.set(.1,.25,1).normalize(),1),h.headFrame(Qa,cr,Vn,1),us(l.e,Qa,cr,Vn,.034,t);let m=l.e;m.t2=(m.t2||0)+t,m.t2>m.next&&(m.t2=0,m.next=1.6+Math.random()*3),m.u.uOpen.value=m.t2<.12?0:1,m.u.uJoy.value=l.pulse>.5?1:0}),this.bits.step(t)}render(t){t.setRenderTarget(null),t.setClearColor(0,1),t.render(this.scene,this.cam)}};var ur=[0,2,4,5,7,9,11],xg=[0,2,4,5,7,9,10],Ou=[0,2,3,5,7,9,10],Ac=[0,2,4,6,7,9,11],Zr=[0,2,3,5,7,8,10],yg=[0,2,3,5,7,8,11],zt=[0,2,4],Ui=[1,3,5],Gn=[2,4,6],Re=[3,5,7],si=[4,6,8],vs=[4,7,8],Ie=[5,7,9],ri=[6,8,10],Zt=(s,t,e,i=0,n="012")=>({pad:s,at:t,v:e,o:i,n}),xs={marmalade:{bpm:108,n:16,q:4,root:50,sc:ur,pool:[0,1,2,4,5],ch:[zt,Ie,Re,vs,zt,Gn,Re,si],lead:"marimba",lo:1,lv:.62,L:[{i:"strum",p:"0.2.3.2.4.2.3.2.",at:0,v:.3,o:0,pan:-.35},{i:"bass",p:"0.....0...2.....0.....0.2...1...",at:.05,v:.62,o:-1},{d:["shkD","shkU"],p:"x.o.x.oxx.o.x.o.",at:.13,v:.16,pan:.4},Zt("viola",.22,.17),{d:["cajL"],p:"x.....x...x.....",at:.3,v:.5},{d:["cajH"],p:"....x.......x..x",at:.3,v:.28},{i:"vpizz",p:"..3...4...3...5.",at:.42,v:.26,o:1,pan:.3},{i:"clarinet",p:"5.......4...3...2.......3.......",at:.56,v:.22,o:1,pan:-.2},{i:"glock",p:"........4...5.6.",at:.74,v:.1,o:1,pan:.5},Zt("cello",.5,.2,-1,"02")]},bellweather:{bpm:138,n:12,q:4,root:53,sc:Ac,pool:[0,1,2,4,5],ch:[zt,zt,Ui,Ui,Ie,Gn,Ui,zt],lead:"chimes",lo:1,lv:.5,L:[{i:"harp",p:"0...2.3.4.3.0...2.3.5.4.",at:0,v:.42,o:0,pan:-.3},{i:"cpizz",p:"0...........",at:.05,v:.55,o:-1},{i:"vpizz",p:"....c...c...",at:.12,v:.24,o:0,pan:.35},{d:["triM"],p:"....x...x...",at:.22,v:.13,pan:.5},Zt("violin",.3,.16,0),{i:"flute",p:"6.......5...4...........3.......4...5...........",at:.45,v:.22,o:0,pan:-.15},{i:"bass",p:"0.......2...",at:.5,v:.45,o:-1},{i:"glock",p:"....6...5.4.",at:.68,v:.1,o:1,pan:.4},Zt("cello",.6,.18,-1,"02")]},cobble:{bpm:102,n:16,q:4,root:55,sc:xg,pool:[0,1,2,4,5],ch:[zt,zt,ri,Re,zt,zt,ri,vs],lead:"kalimba",lo:1,lv:.7,L:[{i:"bassoon",p:"0..0..2.0...2.1.0..0..2.3.2.0...",at:0,v:.38,o:-1,pan:-.2},{d:["bonL"],p:"x..x....x..x....",at:.05,v:.34,pan:-.3},{d:["bonH"],p:"..x...x.x.x...xx",at:.05,v:.22,pan:.3},{i:"cpizz",p:"....c.......c.c.",at:.2,v:.28,o:0,pan:.3},{d:["wood","wood2"],p:"x...o..x..o.x...",at:.3,v:.13,pan:.5},{i:"clarinet",p:"..c...c.........",at:.4,v:.2,o:0,pan:-.35},{i:"strum",p:"0.3.2.3.4.3.2.3.",at:.5,v:.26,o:0,pan:.2},{i:"bass",p:"0.....0...2.....",at:.35,v:.55,o:-2},{d:["gui"],p:"x.......x.xx....",at:.6,v:.12,pan:-.5},{i:"vibes",p:"6...5...4...2...",at:.75,v:.16,o:0,pan:.4}]},whorl:{bpm:126,n:14,q:4,root:50,sc:Ou,pool:[0,1,3,4,6],ch:[zt,zt,ri,zt,Re,Re,ri,zt],lead:"zither",lo:1,lv:.62,L:[{i:"cpizz",p:"0...2...0...2.",at:0,v:.52,o:-1},{d:["frmL"],p:"x.......x.....",at:.05,v:.5},{d:["frmS"],p:"....x.......x.",at:.12,v:.36},Zt("cello",.15,.22,-1,"02"),{i:"vpizz",p:"..3.4...3.4.5.",at:.26,v:.26,o:1,pan:.3},{d:["shkD","shkU"],p:"x.o.x.o.x.o.oo",at:.34,v:.14,pan:-.4},{i:"psaltery",p:"0.2.3.2.3.5.3.",at:.45,v:.22,o:0,pan:-.3},{d:["clap2"],p:"....x.......x.",at:.55,v:.13,pan:.2},Zt("viola",.6,.18,0),{i:"recsop",p:"6.......4.....5.......3.....",at:.74,v:.16,o:0,pan:.35}]},frost:{bpm:82,n:16,q:4,root:51,sc:Ac,pool:[0,1,2,4,6],ch:[zt,zt,Ui,Ui,Ie,Gn,Ui,Ui],lead:"glock",lo:1,lv:.34,L:[{i:"vibes",p:"0...2...3...4...",at:0,v:.34,o:0,pan:-.25},Zt("bvibes",.04,.22,0,"02"),{d:["sleigh"],p:"x...x...x...x...",at:.15,v:.08,pan:.4},{i:"bass",p:"0.......0.......",at:.1,v:.5,o:-1},Zt("glass",.28,.15,1,"0"),{i:"harp",p:"0.2.3.4.5.4.3.2.",at:.4,v:.26,o:1,pan:.3},Zt("violin",.55,.17,0),{d:["frmL"],p:"x.........x.....",at:.5,v:.28},{i:"chimes",p:"....5.......4...",at:.7,v:.18,o:0,pan:-.4},Zt("cello",.6,.18,-1,"02")]},melon:{bpm:118,n:16,q:4,root:57,sc:yg,pool:[0,1,2,4,6],ch:[zt,Re,si,zt,Ie,Re,si,si],lead:"ocarina",lo:1,lv:.42,L:[{i:"cpizz",p:"0.....0.2...0...",at:0,v:.55,o:-2},{i:"piano",p:"....c..c....c...",at:.05,v:.22,o:-1,pan:-.3},{d:["wood2"],p:"x..x..x...x.x...",at:.14,v:.12,pan:.45},{i:"bassoon",p:"0.......1.......2.......1.......",at:.25,v:.24,o:-1,pan:.2},{d:["cajL"],p:"x.....x.....x...",at:.3,v:.34},{i:"vpizz",p:"..3.4.3.....5.4.",at:.4,v:.24,o:0,pan:.3},Zt("viola",.5,.17,-1),{d:["ratch"],p:"x...............................................................",at:.5,v:.1,pan:-.5},{i:"harp",p:"5.4.3.2.3.2.1.0.",at:.66,v:.2,o:0,pan:-.2}]},twins:{bpm:66,n:12,q:6,root:56,sc:ur,pool:[0,1,2,4,5],ch:[zt,Re,Ie,vs,zt,Gn,Re,si],lead:"psaltery",lo:1,lv:.5,mirror:"vibes",L:[{i:"harp",p:"0.2.3.4.3.2.",at:0,v:.42,o:-1,pan:-.3},Zt("viola",.06,.18,-1),{i:"bass",p:"0.....2.....",at:.1,v:.5,o:-2},{i:"flute",p:"....5.4...3.",at:.26,v:.2,o:0,pan:.3},{d:["frmL"],p:"x.....x...x.",at:.34,v:.3},{d:["triM"],p:"..x...x.x...",at:.4,v:.1,pan:.5},Zt("violin",.5,.16,0),{i:"harp",p:"5.4.3.5.4.3.",at:.62,v:.24,o:0,pan:.35},Zt("cello",.6,.2,-2,"02"),{i:"clarinet",p:"3.....2.....",at:.72,v:.18,o:0,pan:-.35}]},moss:{bpm:104,n:12,q:3,root:48,sc:ur,pool:[0,1,2,4,5],ch:[zt,zt,Re,Re,zt,zt,vs,Re],lead:"recorder",lo:1,lv:.46,L:[{i:"kalimba",p:"0.23.1.24.2.",at:0,v:.44,o:0,pan:-.25},{d:["logL"],p:"x..x.x..x.x.",at:.04,v:.3,pan:.2},{d:["logH"],p:"..x...x..x..",at:.1,v:.24,pan:-.3},{i:"bass",p:"0..0....2...",at:.15,v:.6,o:-1},{d:["shkD","shkU"],p:"x.ox.ox.ox.o",at:.2,v:.15,pan:.45},{i:"marimba",p:"3.4.5.3.4.2.",at:.35,v:.3,o:0,pan:.35},{d:["clap"],p:"...x.....x..",at:.45,v:.2},{d:["kick"],p:"x.....x..x..",at:.5,v:.42},{i:"flute",p:"..5..4..3...",at:.62,v:.2,o:0,pan:-.4},Zt("viola",.6,.14,0)]},onion:{bpm:116,n:16,q:4,root:50,sc:Zr,pool:[0,1,2,4,6],ch:[zt,ri,Ie,ri,zt,Re,Ie,si],lead:"piano",lo:1,lv:.5,L:[{i:"piano",p:"0...c...2...c...",at:0,v:.3,o:-1,pan:-.15},{i:"bass",p:"0.......2.....1.",at:.1,v:.5,o:-1},{d:["shkD","shkU"],p:"x..ox..ox..ox..o",at:.2,v:.14,pan:.4},{d:["cajL"],p:"x.......x..x....",at:.3,v:.36},{d:["cajM"],p:"....x.......x...",at:.3,v:.2},{i:"clarinet",p:"..3...4.5...4...",at:.45,v:.2,o:0,pan:.3},Zt("viola",.4,.15,0),{i:"vpizz",p:"c.....c...c.....",at:.6,v:.2,o:0,pan:-.35}]},onion1:{bpm:92,n:12,q:6,root:50,sc:Zr,pool:[0,1,3,4,6],ch:[zt,ri,Ie,ri,zt,Re,Ie,ri],lead:"recsop",lo:1,lv:.4,L:[{i:"psaltery",p:"0.2.3.2.3.2.",at:0,v:.36,o:0,pan:-.3},{d:["frmL"],p:"x.....x.....",at:0,v:.42},{d:["tamb"],p:"..x.x...x.x.",at:.12,v:.12,pan:.4},{i:"cpizz",p:"0.....2.....",at:.1,v:.5,o:-1},Zt("organ",.3,.1,0),{i:"psaltery",p:"4.....5.4.3.",at:.45,v:.24,o:0,pan:.35},{d:["frmS"],p:"...x.x...xxx",at:.55,v:.24},Zt("viola",.6,.15,0)]},onion2:{bpm:84,n:16,q:4,root:50,sc:Zr,pool:[0,2,3,4,6],ch:[zt,zt,Ie,ri,zt,zt,Ie,ri],lead:"ocasus",lo:0,lv:.4,L:[{d:["logL"],p:"x..x..x.x..x..x.",at:0,v:.42,pan:-.2},{d:["logH"],p:"..x..x...xx..x..",at:.05,v:.3,pan:.25},{d:["kick"],p:"x.......x.....x.",at:.1,v:.5},{i:"kalimba",p:"0.....2.3.....2.",at:.15,v:.4,o:-1,pan:.3},Zt("cello",.3,.2,-1,"02"),{d:["bonL","bonH"],p:"....x.o.....x.oo",at:.4,v:.22},{i:"marimba",p:"0.0.3.0.0.2.0.3.",at:.5,v:.32,o:-1,pan:-.35},{d:["cab"],p:"..x...x...x...x.",at:.6,v:.12,pan:.5}]},onion3:{bpm:60,n:16,q:4,root:50,sc:Zr,pool:[0,2,4,6],ch:[zt,Ie,Re,si,zt,Ie,ri,ri],lead:"horn",lo:0,lv:.34,slow:!0,L:[Zt("cello",0,.32,-2,"02"),{d:["kick"],p:"x..x............",at:0,v:.6},Zt("viola",.15,.22,-1),{i:"bass",p:"0...............",at:.2,v:.6,o:-2},{i:"vibes",p:"....3...5...4...",at:.35,v:.2,o:0,pan:.3},Zt("violin",.5,.22,0),{i:"harp",p:"0.1.2.3.4.5.6.7.",at:.65,v:.3,o:0,pan:-.3}]},lantern:{bpm:70,n:16,q:4,root:52,sc:Zr,pool:[0,1,2,4,6],ch:[zt,Ie,zt,Ie,Re,Ie,ri,ri],lead:"chimes",lo:1,lv:.42,L:[Zt("glass",0,.17,1,"0"),{d:["kick"],p:"x..x............",at:0,v:.42},Zt("bvibes",.12,.2,0,"02"),Zt("cello",.25,.2,-2,"02"),{i:"harp",p:"0...2...3...4...",at:.36,v:.3,o:0,pan:-.3},{i:"bass",p:"0.......0.....2.",at:.4,v:.5,o:-2},Zt("violin",.55,.18,0),{i:"kalimba",p:"..4...5.....3...",at:.5,v:.3,o:0,pan:.35},{d:["tri"],p:"x...............................",at:.6,v:.1,pan:.5},{i:"vibes",p:"3.4.5.4.3.4.5.6.",at:.75,v:.2,o:0,pan:.2}]},peach:{bpm:128,n:16,q:4,root:48,sc:Ou,pool:[0,1,2,4,5],ch:[zt,zt,Re,Re,Ie,Ui,si,si],lead:"clarinet",lo:1,lv:.5,L:[{i:"cpizz",p:"0...2...1...2...",at:0,v:.5,o:-1,pan:-.15},{i:"vpizz",p:"..3...4...3...4.",at:.05,v:.3,o:0,pan:.3},{d:["wood","wood2"],p:"....x.......x.o.",at:.15,v:.11,pan:-.45},{i:"bassoon",p:"0.....2.0...1.2.",at:.25,v:.28,o:-1,pan:.2},{d:["triM"],p:"..x...x...x...x.",at:.3,v:.08,pan:.5},{i:"marimba",p:"5.4.3...5.4.3...",at:.4,v:.26,o:0,pan:-.35},{d:["cajL","cajH"],p:"x...o..xx...o...",at:.46,v:.32},{i:"flute",p:"6.......5.4.3...",at:.6,v:.2,o:0,pan:.35},Zt("viola",.55,.14,0),{i:"glock",p:"....6.......5...",at:.75,v:.09,o:1,pan:.5}]},carousel:{bpm:172,n:12,q:4,root:55,sc:ur,pool:[0,1,2,4,5],ch:[zt,zt,si,si,Ui,si,zt,vs],lead:"recsop",lo:1,lv:.38,L:[{i:"organ",p:"0...........",at:0,v:.3,o:-1,pan:-.1,du:.5},{i:"organ",p:"....c...c...",at:0,v:.15,o:0,pan:.15,du:.25},{d:["kick"],p:"x...........",at:.1,v:.42},{d:["tamb"],p:"....x...x...",at:.16,v:.13,pan:.35},{i:"organ",p:"5...4...3...4...........",at:.28,v:.14,o:0,pan:-.35,du:.4},{i:"glock",p:"5.4.3.4.5...",at:.42,v:.11,o:1,pan:.4},{i:"bassoon",p:"0.......2...",at:.5,v:.3,o:-1},{d:["cym"],p:"x.......................",at:.55,v:.1,pan:.5},{i:"flute",p:"6.5.4.5.6...4...........",at:.68,v:.22,o:0,pan:-.3}]},night:{bpm:84,n:16,q:4,root:50,sc:ur,pool:[0,1,2,4,5],ch:[zt,Ie,Re,vs,zt,Gn,Re,si],lead:"psalbow",lo:1,lv:.34,slow:!0,L:[Zt("cello",0,.26,-1,"02"),{i:"harp",p:"0...2...3...4...",at:.06,v:.34,o:-1,pan:-.3},Zt("viola",.14,.2,0),{i:"bass",p:"0.........2.....",at:.22,v:.55,o:-1},{i:"vibes",p:"..3...4...5...4.",at:.28,v:.22,o:0,pan:.3},Zt("violin",.36,.22,0),{i:"marimba",p:"0.2.3.2.4.2.3.2.",at:.44,v:.3,o:0,pan:-.35},{d:["kick"],p:"x.........x.....",at:.5,v:.5},{d:["shkD","shkU"],p:"x.o.x.o.x.o.x.o.",at:.54,v:.14,pan:.4},{i:"strum",p:"0.2.3.2.4.2.3.2.",at:.6,v:.28,o:0,pan:.3},Zt("horn",.66,.2,-1,"02"),{d:["cajH"],p:"....x.......x..x",at:.7,v:.26},{i:"chimes",p:"5.......4...3...",at:.74,v:.22,o:0,pan:-.2},{i:"glock",p:"..6...5...4...6.",at:.82,v:.1,o:1,pan:.5},{i:"kalimba",p:"3.4.5.4.3.4.5.4.",at:.86,v:.3,o:0,pan:.1}]},moon:{bpm:58,n:12,q:6,root:49,sc:Ac,pool:[0,1,2,4,6],ch:[zt,si,Ie,Gn,Ui,Ie,Ui,si],lead:"vibes",lo:1,lv:.5,mirror:"glock",L:[{i:"piano",p:"0.2.3.4.3.2.",at:0,v:.24,o:-1,pan:-.25},Zt("bvibes",.04,.2,0,"02"),{i:"bass",p:"0.....2.....",at:.1,v:.5,o:-1},Zt("viola",.22,.17,0),{i:"harp",p:"5...4...3...",at:.34,v:.26,o:0,pan:.3},Zt("glass",.42,.13,1,"0"),{d:["frmL"],p:"x.....x.....",at:.5,v:.22},Zt("violin",.58,.17,0),{i:"flute",p:"6.....5.4...3.....4.....",at:.66,v:.2,o:0,pan:-.3},{d:["triM"],p:"x...........",at:.74,v:.09,pan:.5},Zt("cello",.5,.2,-1,"02")]},hub:{bpm:92,n:16,q:4,root:50,sc:ur,pool:[0,1,2,4,5],ch:[zt,Gn,Re,zt,Ie,Gn,Re,vs],lead:"harp",lo:1,lv:.5,L:[{i:"harp",p:"0.......3.......",at:0,v:.26,o:-1,pan:-.2},Zt("viola",0,.13,0),Zt("cello",.15,.15,-1,"02"),{i:"bass",p:"0.........2.....",at:.2,v:.45,o:-1},{d:["shkD","shkU"],p:"x...o...x...o.o.",at:.4,v:.09,pan:.4},{d:["frmL"],p:"x.........x.....",at:.5,v:.22},Zt("violin",.7,.13,0)]}},dr={marmalade:["marimba",0,.5],bellweather:["chimes",0,.36],cobble:["kalimba",0,.55],whorl:["zither",0,.46],frost:["glock",1,.2],melon:["ocarina",1,.26],twins:["psaltery",1,.36],moss:["recorder",1,.3],onion:["piano",0,.36],lantern:["vibes",1,.34],peach:["clarinet",0,.3],carousel:["recsop",1,.22],night:["psalbow",1,.22],moon:["vibes",1,.34]};var Ni=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),_g=s=>440*2**((s-69)/12),el=class{constructor(){this.buf={},this.ready=!1,this.vol={music:1,fx:1},this.cues=[],this.song=null,this.level=0,this.gate=1,this.deg=7,this.g={v:0,dy:0,rail:0,pan:0},this.vt=null,this.mode="off",this.hubV=[],this.log=null}async load(t,e,i){let[n,r]=await Promise.all([fetch(t+"sound.json").then(d=>d.json()),(async()=>{let d=await fetch(t+"sound.bin"),f=+d.headers.get("content-length")||5e6;if(!d.body||!d.body.getReader)return d.arrayBuffer();let v=d.body.getReader(),g=[],m=0;for(;;){let{done:w,value:x}=await v.read();if(w)break;g.push(x),m+=x.length,e&&e(Math.min(1,m/f))}let p=new Uint8Array(m),_=0;for(let w of g)p.set(w,_),_+=w.length;return p.buffer})()]);this.ix=n;let o=this.dc=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,44100,44100),a=(d,f)=>new Promise(v=>{let g=!1,m=p=>{g||(g=!0,v(p))};try{let p=o.decodeAudioData(r.slice(d,d+f),m,()=>m(null));p&&p.then&&p.then(m,()=>m(null))}catch{m(null)}}),l=d=>{if(!d)return{b:d,o:0};let f=d.getChannelData(0),v=0;for(let m=0;m<f.length;m+=7)v=Math.max(v,Math.abs(f[m]));let g=0;for(;g<f.length&&Math.abs(f[g])<v*.02;)g++;return{b:d,o:Math.max(0,g-40)/d.sampleRate}},c=[];for(let d in n.hit)c.push([0,async()=>{this.buf[d]=l(await a(...n.hit[d])),/^peel|skate|felt|air/.test(d)&&(this.buf[d].o=0)}]);for(let d in n.mel)c.push([i&&i.includes(d)?1:2,async()=>{let f=[];for(let[v,g,m]of n.mel[d])f.push({m:v,...l(await a(g,m))});this.buf[d]=f.filter(v=>v.b)}]);c.sort((d,f)=>d[0]-f[0]);let h=c.filter(d=>d[0]<2),u=c.filter(d=>d[0]===2);await Promise.all(h.map(d=>d[1]())),this.ready=!0,this.rest=(async()=>{for(let d of u)await d[1]();this.all=!0})(),this.ctx&&this.startLoops()}unlock(t){if(this.ctx){(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume();return}try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let e=window.AudioContext||window.webkitAudioContext,i=this.ctx=t||new e({latencyHint:"interactive"});i.resume&&!t&&i.resume(),this.build(),this.ready&&this.startLoops(),t||(this.timer=setInterval(()=>this.tick(),28))}get live(){return!!this.ctx&&(this.vt!==null||this.ctx.state==="running")}get now(){return this.vt!==null?this.vt:this.live?this.ctx.currentTime:performance.now()/1e3}build(){let t=this.ctx,e=f=>{let v=t.createGain();return v.gain.value=f,v},i=t.createDynamicsCompressor();i.threshold.value=-9,i.ratio.value=8,i.attack.value=.004,i.release.value=.16,i.knee.value=6;let n=this.out=e(.92);i.connect(n).connect(t.destination),this.master=e(1),this.master.connect(i),this.bus={};for(let[f,v]of[["mus",.82],["lead",.95],["fx",.9],["foley",.8]])this.bus[f]=e(v);this.duck=e(1),this.bus.mus.connect(this.duck).connect(this.master),this.bus.lead.connect(this.master),this.bus.fx.connect(this.master),this.bus.foley.connect(this.master);let r=2.6,o=t.sampleRate,a=t.createBuffer(2,r*o,o),l=99,c=()=>(l=l*16807%2147483647)/10737418235e-1-1;for(let f=0;f<2;f++){let v=a.getChannelData(f),g=0;for(let m=0;m<v.length;m++){let p=m/o,_=.55*Math.exp(-p*1.1)+.05;g+=(c()-g)*_,v[m]=g*Math.exp(-p*2.5)*(p<.012?p/.012*.3:1)}for(let[m,p]of[[.011,.5],[.019,-.4],[.029,.34],[.041,-.27]])v[(m+f*.0035)*o|0]+=p}let h=t.createConvolver();h.buffer=a,this.rev=e(1);let u=t.createBiquadFilter();u.type="highpass",u.frequency.value=190,this.rev.connect(u).connect(h);let d=this.revG=e(.62);h.connect(d).connect(this.master),this.sends={};for(let[f,v]of[["mus",.2],["lead",.34],["fx",.16],["foley",.05]]){let g=this.sends[f]=e(v);this.bus[f].connect(g).connect(this.rev)}this.setVol()}setVol(){this.ctx&&(this.bus.mus.gain.value=.82*this.vol.music,this.bus.lead.gain.value=.95*this.vol.music,this.bus.fx.gain.value=.9*this.vol.fx,this.bus.foley.gain.value=.8*this.vol.fx)}startLoops(){if(this.loops)return;let t=this.ctx;this.loops={};for(let o of["peelA","peelB","peelC","skate","felt","air"]){let a=this.buf[o];if(!a||!a.b)continue;let l=t.createBufferSource();l.buffer=a.b,l.loop=!0,a.b.duration>.2&&(l.loopStart=.06,l.loopEnd=a.b.duration-.06);let c=t.createGain();c.gain.value=0;let h=t.createBiquadFilter();h.type="peaking",h.frequency.value=1400,h.Q.value=1.1,h.gain.value=5;let u=t.createStereoPanner?t.createStereoPanner():null;l.connect(h).connect(c),(u?c.connect(u):c).connect(o==="air"?this.bus.fx:this.bus.foley),l.start(0,Math.random()*a.b.duration*.8),this.loops[o]={s:l,g:c,f:h,p:u}}let e=t.createOscillator(),i=t.createOscillator(),n=t.createGain();e.type="sine",i.type="sine",n.gain.value=0;let r=t.createGain();r.gain.value=.3,e.connect(n),i.connect(r).connect(n),n.connect(this.bus.lead),e.start(),i.start(),this.ring={o:e,o2:i,g:n}}voice(t,e,i,n,{pan:r=0,bus:o="fx",dur:a=0,att:l=0,rel:c=.08,lp:h=0}={}){let u=this.ctx;if(!u||!t||!t.b)return;e=Math.max(e,u.currentTime);let d=u.createBufferSource();d.buffer=t.b,d.playbackRate.value=i;let f=u.createGain();f.gain.setValueAtTime(l?0:n,e),l&&f.gain.linearRampToValueAtTime(n,e+l);let v=d;if(h){let m=u.createBiquadFilter();m.type="lowpass",m.frequency.value=h,v.connect(m),v=m}v.connect(f);let g=f;if(r&&u.createStereoPanner){let m=u.createStereoPanner();m.pan.value=Ni(r,-1,1),f.connect(m),g=m}return g.connect(this.bus[o]),d.start(e,t.o),a&&(f.gain.setValueAtTime(n,Math.max(e+l,e+a-c)),f.gain.linearRampToValueAtTime(0,e+a+c),d.stop(e+a+c+.02)),f}hit(t,e=1,i={}){!this.live||!this.ready||this.voice(this.buf[t],i.t||this.now,i.rate||1,e,i)}note(t,e,i,n,r={}){let o=this.buf[t];if(!o||!o.length||!this.live||!(e>0)||!(i>=0))return;let a=o[0];for(let l of o)Math.abs(l.m-e)<Math.abs(a.m-e)&&(a=l);this.voice(a,i,2**((e-a.m)/12),n,{bus:"mus",...r})}midi(t,e,i=0){let n=t.sc.length,r=Math.round(e),o=(r%n+n)%n;return t.root+t.sc[o]+12*(Math.floor(r/n)+i)}play(t,e="peel"){this.cues.length=0,this.songId=t,this.song=xs[t],this.mode=e,this.level=0,this.gate=1,this.deg=7,this.stepN=0,this.nextT=this.now+.12,this.sd=60/this.song.bpm/this.song.q,this.barsDone=0,this.lastDeg=null,this.padUntil={},this.duck&&(this.duck.gain.cancelScheduledValues(this.now),this.duck.gain.setTargetAtTime(1,this.now,.05))}stop(t=.5){this.song=null,this.mode="off",this.duck&&this.duck.gain.setTargetAtTime(0,this.now,t/3)}hush(){if(this.duck){let t=this.duck.gain;t.cancelScheduledValues(this.now),t.setTargetAtTime(0,this.now,.025)}this.gate=0}back(t=0){if(this.duck){let e=this.duck.gain;e.cancelScheduledValues(this.now),e.setTargetAtTime(1,this.now+t,.12)}this.gate=1}mute(){this.live||this.runCues(performance.now()/1e3)}runCues(t){for(let e=0;e<this.cues.length;e++)this.cues[e].t<=t&&this.cues.splice(e--,1)[0].f()}tick(){let t=this.ctx;if(!this.live)return;let e=this.now;for(let i=0;i<this.cues.length;i++)this.cues[i].t<=e&&this.cues.splice(i--,1)[0].f();if(!(!this.song||!this.ready))for(this.nextT<e-.3&&(this.nextT=e+.05);this.nextT<e+.13;)this.step(this.nextT,this.stepN),this.nextT+=this.sd,this.stepN++}chord(t){return this.song.ch[t%this.song.ch.length]}step(t,e){let i=this.song,n=i.n,r=Math.floor(e/n),o=e%n,a=this.chord(r),l=0,c=this.level,h=u=>a[u%a.length]+7*Math.floor(u/a.length);if(this.gate)for(let u of i.L){if(c<u.at)continue;let d=Ni((c-u.at)/.05+.45),f=.86+.14*Math.sin(e*12.9898+u.v*100)+(o===0?.1:0);if(u.pad){if(o===0){let m=this.chord(r+1),p=!1,_=n*this.sd*1.06;for(let w of u.n)this.note(u.pad,this.midi(i,h(+w),u.o),t,u.v*d*.8,{dur:_,att:Math.min(.5,_*.22),rel:.45,pan:(+w-1)*.3})}continue}let v=u.p[e%u.p.length];if(v===".")continue;if(u.d){let m=v==="o"&&u.d[1]||u.d[0];this.voice(this.buf[m],t,1+.02*Math.sin(e*3.3),u.v*d*f,{pan:u.pan||0,bus:"mus"});continue}let g={pan:u.pan||0};u.du&&(g.dur=u.du),v==="c"?a.forEach((m,p)=>this.note(u.i,this.midi(i,m,u.o),t+p*.012,u.v*d*f*.8,g)):this.note(u.i,this.midi(i,h(+v),u.o),t,u.v*d*f,g)}this.mode==="party"&&this.partyM&&this.partyStep(i,t,e,o,a),this.mode==="peel"&&this.leadStep(i,t,e,o,a),this.mode==="hub"&&this.hubStep(i,t,e,o,r,a)}leadStep(t,e,i,n,r){let o=this.g,a=o.v;if(a<.12||!this.gate)return;let l=t.q,c=t.slow?a>1.1?2:4:a>1.45?t.q===4?2:1:a>.6?2:l,h=a>1.55&&t.q===4&&!t.slow&&(i*7%16===5||i*5%16===15);if(i%c&&!h)return;this.deg+=Ni(o.dy,-1,1)*a*c*.72+(Math.abs(o.dy)<.28?[1,-1,2,-2,1,-1,0,0][(i/c|0)%8]*.9:0),this.deg>15.4&&(this.deg=15.4-(this.deg-15.4)),this.deg<.6&&(this.deg=.6+(.6-this.deg)),this.deg=Ni(this.deg,0,16);let u=Math.round(this.deg),d=i%(l*2)===0||n===0;u=(p=>{let _=u,w=9;for(let x=u-3;x<=u+3;x++)if(p.includes((x%7+7)%7)){let S=Math.abs(x-this.deg)+(x===this.lastDeg&&!d?.55:0);S<w&&(w=S,_=x)}return _})(d||i%l===0?r.map(p=>p%7):[...new Set([...t.pool,...r.map(p=>p%7)])]),this.lastDeg=u;let v=t.lv*(.62+.3*Ni(a/1.8))*(d?1.12:.9+.06*Math.sin(i)),g=Ni(o.pan*.5,-.5,.5),m={bus:"lead",pan:g};if(["horn","psalbow","ocasus"].includes(t.lead)&&(m.dur=c*this.sd*1.4,m.att=.04,m.rel=.25),this.note(t.lead,this.midi(t,u,t.lo),e,v,m),o.rail>.6&&(d||i%l===0)){let p=u-2;r.map(_=>_%7).includes((p%7+7)%7)||(p=u-3),this.note(t.lead,this.midi(t,p,t.lo),e+.008,v*.5,{...m,pan:-g})}t.mirror&&this.note(t.mirror,this.midi(t,14-u,t.lo-1),e+this.sd*2,v*.6,{bus:"lead",pan:-g-.3}),this.onNote&&this.onNote(u,e)}party(t){this.song&&(this.partyM=t&&t.length>3?t:null,this.mode="party",this.level=1,this.back(.05),this.partyK=Math.ceil((this.stepN+1)/this.song.n)*this.song.n)}partyStep(t,e,i,n,r){let o=this.partyM,a=t.slow?2:t.q===3?1:2,l=i-this.partyK;if(l<0||l%a)return;let c=Math.max(16,Math.ceil(o.length/16)*16),h=l/a%(c*2);if(h>=c+8&&h<c+16)return;let d=o[Math.floor(h%c/c*o.length)];if(h%4===0){let g=r.map(m=>m%7);for(let m of[0,1,-1,2])if(g.includes(((d+m)%7+7)%7)){d+=m;break}}if(this.pLast===d&&h%4)return;this.pLast=d;let f=["horn","psalbow","ocasus"].includes(t.lead),v={bus:"lead",pan:.3*Math.sin(h*.2),...f?{dur:a*this.sd*1.5,att:.04,rel:.25}:{}};this.note(t.lead,this.midi(t,d,t.lo),e,t.lv*.8*(h%4?.82:1.05),v),h>=c&&h%2===0&&this.note(t.mirror||"vibes",this.midi(t,d-2,t.lo),e,t.lv*.4,{bus:"lead",pan:-.35})}hubStep(t,e,i,n,r,o){let a=this.hubV;if(!a.length)return;let l=t.n,c=Math.floor(r/2),h=Math.min(a.length,3+(this.level>.6?1:0));for(let u=0;u<h;u++){let d=a[(c*(u?u+1:1)+u*3)%a.length];if(u&&a.indexOf(d)!==a.lastIndexOf(d))continue;let f=d.m;if(!f.length)continue;let v=i%(l*2),g=u===0?2:4;if((v+(u===2?2:0))%g)continue;let p=Math.floor(v/g)+(u===0?0:8);if(p>=16&&u===0)continue;let _=f[p%f.length];if(_===null)continue;let w=o.map(y=>y%7),x=_;if(v%4===0)for(let y of[0,1,-1,2])if(w.includes(((_+y)%7+7)%7)){x=_+y;break}else y===2&&(x=_);let[S,T,R]=dr[d.id],P=u===0?1:.55;this.note(S,this.midi(t,x%14,T),e,R*P*(.8+.2*Math.sin(i*7)),{bus:"lead",pan:[-.1,.45,-.5,.6][u]}),this.onHub&&this.cues.push({t:e,f:()=>this.onHub(d.id)})}}peel(t,e,i,n,r,o=0){this.g.v+=(t-this.g.v)*.35,this.g.rail=e,this.g.pan=n,this.g.dy=o;let a=this.loops;if(!a)return;let l=this.ctx,c=this.now,h=Ni(t/1.75),u=t>.03?1:0,d=(S,T,R,P)=>{let y=a[S];y&&(y.g.gain.setTargetAtTime(T,c,T>.01?.018:.05),y.s.playbackRate.setTargetAtTime(R,c,.04),y.f.frequency.setTargetAtTime(P,c,.05),y.p&&y.p.pan.setTargetAtTime(Ni(n*.5,-.6,.6),c,.08))},f=i.glide,v=i.heal||i.lump,g=f?.3:v?.55:1,m=Math.max(0,1-h*2.1),p=Math.max(0,1-Math.abs(h-.5)*2.1),_=Math.max(0,h*2-1),w=u*(.16+.34*Math.sqrt(h))*(1-.25*e);d("peelA",w*m*1.1*g,.85+h*.5,900+h*900),d("peelB",w*p*g,.86+h*.3,1200+h*900),d("peelC",w*_*.8*g,.82+h*.26,1500+h*1300),d("skate",f?w*.8:0,.7+h*.6,3e3),d("felt",v?w*.9:0,.8+h*.5,700);let x=this.ring;if(x&&this.song){let S=this.chord(Math.floor(this.stepN/this.song.n)),T=_g(this.midi(this.song,S[2]+7,1));x.o.frequency.setTargetAtTime(T,c,.03),x.o2.frequency.setTargetAtTime(T*1.5,c,.03),x.g.gain.setTargetAtTime(u*Math.max(0,e-.5)*.036*this.vol.fx,c,.12)}}bite(){this.hit("bite",.8)}snap(t,e,i){this.hit("snap",.95),i&&(this.hush(),this.hit("flutter",.42,{t:this.now+.06}))}flop(){this.hit("flop",.75)}squish(t,e){this.hit(Math.random()<.5?"squish1":"squish2",.55,{rate:.85+Math.random()*.35})}button(t){let e=Math.max(1,Math.min(4,t/.02|0));for(let i=0;i<e;i++)this.hit("button",.34,{t:this.now+i*.045,rate:.8+Math.random()*.6})}cork(t,e){this.hit("cork"+(1+t%3),.9);let i=this.song;if(i){let n=this.chord(Math.floor(this.stepN/i.n));[0,1,2,3].forEach((r,o)=>this.note("marimba",this.midi(i,n[r%3]+7*(r/3|0),1),this.now+.05+o*.06,.3,{bus:"fx"}))}}bell(t,e){let i=this.song||xs.bellweather,n=i.pool,r=n[e%5]+7*Math.floor(e/5),o=this.midi(i,r,1);this.note("chimes",o,this.now,.4,{bus:"fx"}),this.note("glock",o+12,this.now+.004,.09,{bus:"fx"})}ratchet(t,e){this.hit("gui",.1+.12*Ni(e),{rate:1.2+(t%5+5)%5*.11})}lost(){this.hit("frmL",.4,{rate:.8,lp:700})}squeak(t){this.hit(Math.random()<.5?"squeak1":"squeak2",.16+.1*t,{rate:.9+Math.random()*.4})}caught(){this.hit("cork3",.8),this.hit("squeak2",.4,{rate:1.3,t:this.now+.1}),this.hit("belltree",.3,{t:this.now+.05})}boo(){this.hit("flex",.5),this.hit("kick",.8),this.duckFor(1.1)}duckFor(t){if(!this.duck)return;let e=this.duck.gain,i=this.now;e.cancelScheduledValues(i),e.setTargetAtTime(0,i,.02),e.setTargetAtTime(1,i+t,.2)}wake(){let t=this.song;if(!t)return;let e=this.now,i=t.lead;this.note(i,this.midi(t,4,t.lo),e,t.lv*.55,{bus:"lead",dur:.3}),this.note(i,this.midi(t,8,t.lo),e+.13,t.lv*.7,{bus:"lead",dur:.3})}bare(t){this.hit("mark",.24)}layer(t){this.hit("gongless",0),this.hit("markD",.22),this.hit("cork1",.7)}chirp(t,e){let i=this.song;if(!i)return;let n=this.now,r=2+Math.min(4,e*2|0);for(let o=0;o<r;o++)this.note(i.lead,this.midi(i,i.pool[(o*2+(e*10|0))%5]+7,i.lo+(e<1?1:0)),n+o*.09,i.lv*.5,{bus:"lead",dur:.3})}motif(t,e=32){let i=t.notes||[];if(i.length<5){let o=t.flatten?t.flatten():null;i=[];let a=8;for(let l=0;l<a;l++){let c=Math.round((l+.5)/a*(t.n-1));i.push({s:c,deg:4+Math.round(3*Math.sin(l*1.3)+(o?Ni((o[c*2+1]-o[1])*1.2,-4,4):0))})}}let n=[],r=Math.min(e,i.length<=8?8:i.length<=16?16:e);for(let o=0;o<r;o++){let a=i[Math.min(i.length-1,Math.floor(o/r*i.length))];n.push({s:a.s,deg:Ni(a.deg,0,16),bell:a.bell})}return n}sing(t,e,i){this.song||this.play("marmalade");let n=this.song,r=this.motif(t,t.noteCap||32);t.motif=r;let o=n.q===3?this.sd:n.slow?this.sd*2:n.q===6?this.sd*1.5:Math.max(.11,this.sd*(n.bpm>150?2:1)),a=this.now+.06,l=r.length,c=null,h=n.lv*.95;this.back(.02),this.mode="sing";let u=this.level;this.level=Math.max(.12,Math.min(u,.3)),this.stepN=Math.ceil(this.stepN/n.n)*n.n,this.nextT=a,r.forEach((v,g)=>{let m=a+g*o,p=this.chord(Math.floor(this.stepN/n.n)+Math.floor(g*o/(n.n*this.sd))),_=v.deg;if(g%4===0){let x=p.map(S=>S%7);for(let S of[0,1,-1,2])if(x.includes(((_+S)%7+7)%7)){_+=S;break}}let w=c===_&&g%4;if(c=_,!w){let x=["horn","psalbow","ocasus"].includes(n.lead);this.note(v.bell?"chimes":n.lead,this.midi(n,_,n.lo),m,h*(g%4?.82:1.05),{bus:"lead",pan:-.3+.6*g/l,...x?{dur:o*1.6,att:.04,rel:.2}:{}}),g%8===0&&this.note("vibes",this.midi(n,p[0],0),m,.2,{bus:"lead"}),n.mirror&&this.note(n.mirror,this.midi(n,14-_,n.lo-1),m,h*.55,{bus:"lead",pan:.3})}this.cues.push({t:m,f:()=>i&&i(v.s,w?.6:1)})});let d=this.chord(0),f=a+l*o;return d.forEach((v,g)=>this.note(n.lead,this.midi(n,v+(g===2?7:0),n.lo),f+g*.03,h*.6,{bus:"lead"})),this.cues.push({t:f,f:()=>{i&&i(t.n-3,1.2)}}),this.cues.push({t:f+.3,f:()=>{this.level=u,this.song===n&&this.mode==="sing"&&(this.mode="peel")}}),f-this.now+.35}solo(t,e,i){let[n,r,o]=dr[e]||dr.marmalade,a=xs.hub,l=this.now+.05,c=.15,h=null;return t.forEach((u,d)=>{let f=typeof u=="number"?u:Array.isArray(u)?u[1]:u.deg;h===f&&d%4||this.note(n,this.midi(a,f%15,r),l+d*c,o*1.3*(d%4?.85:1.05),{bus:"lead"}),h=f,i&&this.cues.push({t:l+d*c,f:()=>i(d)})}),t.length*c}baa(t){let e=this.now;for(let i=0;i<5;i++)this.note("bassoon",57+t*2-i*.25,e+i*.055,.32-i*.04,{bus:"fx",dur:.05});this.hit("button",.3)}join(t,e){if(!this.song||!t||!t.length)return;let[i,n,r]=dr[e]||dr.marmalade,o=this.song,a=this.sd*2,l=this.nextT+this.stepN%2*this.sd;t.slice(0,16).forEach((c,h)=>{let u=typeof c=="number"?c:Array.isArray(c)?c[1]:c.deg,d=this.chord(Math.floor((this.stepN+h*2)/o.n)).map(f=>f%7);if(h%4===0){for(let f of[0,1,-1,2])if(d.includes(((u+f)%7+7)%7)){u+=f;break}}this.note(i,this.midi(o,u%15,n),l+h*a,r*1.15*(h%4?.8:1),{bus:"lead",pan:.5*Math.sin(h*.4+r*9)})})}ui(t=0){this.hit("wood",.22,{rate:1.1+t*.15})}sticker(){this.hit("snap",.3,{rate:1.5}),this.hit("belltree",.22,{t:this.now+.04})}fanfare(t){let e=this.song||xs.hub,i=this.now+.02;(t?[0,2,4,7,9,11,14]:[0,2,4,7]).forEach((r,o)=>{this.note("harp",this.midi(e,r,0),i+o*.055,.4,{bus:"fx"}),t&&this.note("glock",this.midi(e,r,1),i+o*.055,.12,{bus:"fx"})}),t&&(this.hit("cym",.3,{t:i+.4}),["violin","viola","cello"].forEach((r,o)=>[0,2,4].forEach(a=>this.note(r,this.midi(e,a,o?-o+1:1),i+.35,.16,{dur:2.2,att:.15,rel:.9}))))}air(t){let e=this.loops&&this.loops.air;e&&e.g.gain.setTargetAtTime(t,this.now,.8)}};var Rc="pith.v1",il=()=>({v:1,w:{},book:[],set:{music:1,fx:1,calm:0},seen:{},wind:{n:0},end:0,t:0}),nl=class{constructor(){this.d=il();try{let t=localStorage.getItem(Rc);if(t){let e=JSON.parse(t);this.d={...il(),...e,set:{...il().set,...e.set||{}},wind:{n:0,...e.wind||{}}}}}catch{this.off=!0}}keep(){let t=()=>localStorage.setItem(Rc,JSON.stringify(this.d));try{return t(),!0}catch{for(let i=0;i<12&&this.d.book.length>6;i++){let n=this.d.book.findIndex(r=>!r.whole&&!r.pin);this.d.book.splice(n<0?0:n,1);try{return t(),!0}catch{}}return this.off=!0,!1}}w(t){return this.d.w[t]||(this.d.w[t]={n:0,best:0,st:[]})}done(t){return!!(this.d.w[t]&&this.d.w[t].n)}has(t,e){return!!(this.d.w[t]&&this.d.w[t].st.includes(e))}give(t,e){let i=this.w(t);return i.st.includes(e)?!1:(i.st.push(e),!0)}page(t){let e=this.d.book;for(e.push(t);e.length>72;){let i=e.findIndex(n=>!n.whole&&!n.pin);e.splice(i<0?0:i,1)}}best(t){let e=null;for(let i of this.d.book)i.id===t&&(!e||i.whole&&!e.whole||i.whole===e.whole&&i.len>e.len)&&(e=i);return e}wipe(){this.d=il();try{localStorage.removeItem(Rc)}catch{}}};var mn={marmalade:[["one","rose","In One","Peel the whole fruit in a single ribbon."],["feat","whale","One Breath","Do it without ever lifting your finger."],["secret","house","Back Where We Started","A peel can meet its own beginning."]],bellweather:[["one","bell","In One","Peel the whole fruit in a single ribbon."],["feat","pagoda","Full Peal","Ring twenty bells with one ribbon."],["secret","house","Somebody at the Door","High bell, low bell. Then stop."]],cobble:[["one","church","In One","Peel the whole fruit in a single ribbon."],["feat","man","Corker","Pop five stones with one ribbon."],["secret","sheep","Knock Knock","A stone does not mind being tapped. Three times is polite."]],whorl:[["one","flower","In One","Peel the whole fruit in a single ribbon."],["feat","boat","Light Fingers","Bare in under half a minute."],["secret","octo","Against the Grain","Some people insist on going the hard way, and will not be told."]],frost:[["one","pine","In One","Peel the whole fruit in a single ribbon."],["feat","skater","Figure of Eight","Curl right round one way, then right round the other, in one ribbon."],["secret","fish","Look, No Hands","Let go. It will not mind."]],melon:[["one","moon","In One","Peel the whole fruit in a single ribbon."],["feat","jelly","Awfully Rude","Poke it in the eye three times."],["secret","angler","Who Blinks First","Look at it. Do not move. It cannot keep it up for ever."]],twins:[["one","bee","In One","Peel both in a single pair of ribbons."],["feat","flower","Of One Mind","Pop three stones with one ribbon."],["secret","bird","Butterfly","A small fat wing makes the best butterfly."]],moss:[["one","shroom","In One","Peel the whole fruit in a single ribbon."],["feat","snail","Before Breakfast","Bare in under half a minute."],["secret","fern","Live and Let Live","Start something. Then leave it alone until nobody would ever know."]],onion:[["one","castle","Four in Four","Four skins, four ribbons."],["feat","dino","All the Way Down","Reach the middle."],["secret","volcano","Ticklish","She is not as serious at heart as she looks."]],lantern:[["one","star","In One","Peel the whole fruit in a single ribbon."],["feat","jelly","Lamplighter","Light all twelve lamps with one ribbon."],["secret","angler","Eyes Adjusted","Before you begin, just sit in the dark a while."]],peach:[["one","carp","In One","Peel the whole fruit in a single ribbon."],["feat","tent","Gotcha","Catch it in the first ten seconds."],["secret","bunny","Good With Animals","It is only running because you are."]],carousel:[["one","flower","In One","Peel the whole fruit in a single ribbon."],["feat","bunny","Good Seats","Bare in six ribbons or fewer."],["secret","cow","Along for the Ride","Put your blade in, and let the fruit do the walking."]],moon:[["one","moon","In One","Peel the whole fruit in a single ribbon."],["feat","star","By Moonlight","Spend less than four seconds in the dark."],["secret","cow","Over the Moon","Somebody jumped and did not come down."]],night:[["one","moon","In One","Take the whole night down in a single ribbon."],["feat","star","Roll Call","Wake every one of your peels."],["secret","sheep","Can\u2019t Sleep","Count them."]]},zu=Object.values(mn).reduce((s,t)=>s+t.length,0);function Bu(s,t){let e=s.w.id,i={t:0,bells:0,stones:0,turnL:0,turnR:0,eightL:0,eightR:0,against:0,coast:0,pokes:0,still:0,rides:0,near:0,taps:0},n={},r=o=>{!n[o]&&mn[e]&&(n[o]=1,t(o))};return s.on("start",()=>{i.bells=0,i.stones=0,i.run=0,i.eightL=i.eightR=0,i.seq=[],i.begun=1}),s.on("bell",o=>{i.bells++,(i.seq=i.seq||[]).push(o.deg),e==="bellweather"&&i.bells>=20&&r("feat"),e==="lantern"&&i.bells>=12&&r("feat"),e==="night"&&(i.woke=(i.woke||0)+1,i.woke>=s.bells.length&&r("feat"))}),s.on("stone",()=>{s.done||(i.stones++,e==="cobble"&&i.stones>=5&&r("feat"),e==="twins"&&i.stones>=3&&r("feat"))}),s.on("tapstone",()=>{i.taps++,i.tapT=0,e==="cobble"&&i.taps>=3&&r("secret")}),s.on("poke",()=>{i.pokes++,e==="melon"&&s.eyeHit&&(i.eye=(i.eye||0)+1,i.eye>=3&&r("feat")),e==="onion"&&s.done&&s.layer>=3&&++i.tick>=3&&r("secret")}),i.tick=0,s.on("cut",o=>{if(e==="moon"&&s.cow&&o.p.angleTo(s.cow)<.16&&r("secret"),o.kg>0?i.turnL+=o.kg:i.turnR-=o.kg,e==="frost"&&(o.kg>.004?(i.eightL+=o.kg,i.dirn!==1&&(i.dirn=1,i.eightL=o.kg)):o.kg<-.004&&(i.dirn!==-1&&(i.dirn=-1,i.eightR=0),i.eightR-=o.kg),i.eightL>5&&(i.fullL=s.t),i.eightR>5&&(i.fullR=s.t),i.fullL&&i.fullR&&Math.abs(i.fullL-i.fullR)<9&&r("feat")),e==="marmalade"){let a=s.cut.nodes[0];s.cut.nodes.length>60&&a&&a.p.angleTo(o.p)<.3&&(i.met=1)}}),s.on("free",o=>{if(i.fullL=i.fullR=0,e==="marmalade"&&i.met&&s.cut.nodes.length){let a=s.cut.nodes[0].p,l=s.cut.nodes[s.cut.nodes.length-1].p;a.angleTo(l)<.62&&r("secret")}i.met=0,e==="bellweather"&&i.seq&&i.seq.length===2&&i.seq[0]>i.seq[1]&&r("secret"),e==="twins"&&o.len>1.1&&o.len<3.4&&r("secret")}),s.on("lump",()=>{s.t-(i.t0||0)<10&&!s.done&&r("feat")}),s.on("layer",o=>{}),s.on("complete",o=>{e==="onion"?(r("feat"),s.pieces<=4&&r("one")):o.whole&&r("one"),e==="marmalade"&&o.whole&&o.lifts===0&&r("feat"),(e==="whorl"||e==="moss")&&i.clock<30&&r("feat"),e==="carousel"&&s.pieces<=6&&r("feat"),e==="moon"&&(s.stats.dark||0)<4&&r("feat")}),s.on("tap",o=>{e==="moon"&&s.cow&&o.angleTo(s.cow)<.15&&r("secret")}),i.clock=0,o=>{let a=s.cut,l=s.ptr;if((s.pieces||a.active)&&!s.done&&!s.rel&&(i.clock+=o),!i.t0&&a.active&&(i.t0=s.t),i.tapT!==void 0&&(i.tapT+=o)>1.4&&(i.taps=0),e==="whorl"&&a.active&&a.v>.1&&(s.grainAt(a.p,a.h)>.8?i.against+=o:i.against=Math.max(0,i.against-o*2),i.against>2.6&&r("secret")),e==="frost"&&(a.active&&!l.on&&a.v>.25?(i.coast+=o,i.coast>1.5&&r("secret")):i.coast=0),e==="melon"&&s.eye&&s.eye.seen){let c=Math.hypot(l.x-(i.px||0),l.y-(i.py||0))+(a.active?a.v:0);i.px=l.x,i.py=l.y,c<.004&&!s.done?(i.still+=o,s.stare=i.still,i.still>9&&(r("secret"),s.stareWon=1)):(i.still=0,s.stare=0)}if(e==="moss"&&!a.active&&!s.rel&&s.pieces&&!s.done&&s.mask.cut<.002&&r("secret"),e==="lantern"&&!s.pieces&&!a.active&&!s.done&&(i.dark=(i.dark||0)+o,i.dark>14&&r("secret")),e==="peach"&&s.lump&&s.lump.on&&a.active&&a.v<.05&&s.lump.p.angleTo(a.p)<.5&&(i.near+=o,i.near>1.2&&r("secret")),e==="carousel")if(a.active&&a.v<.04){let c=Math.max(0,Math.min(6,Math.floor((a.p.y+1)*3.5)));i.rides+=Math.abs(s.om[c])*o,i.rides>1.5&&r("secret")}else i.rides=0;e==="night"&&s.sheep>=5&&r("secret")}}var Mg=["Crooked","Second-Best","Tuesday","Unasked-for","Duke\u2019s","Left-Handed","Midnight","Borrowed","Honest","Upside-Down","Travelling","Overheard","Great-Aunt","Suspicious","Half-Remembered","Loud","Bashful","Rainy-Day","Emperor","Pocket","Sunday","Absent-Minded","Reluctant","Whistling","Ordinary","Salty","Velvet","Underrated","Runaway","Polite"],bg=["Quince","Medlar","Greengage","Pomelo","Damson","Persimmon","Pippin","Bergamot","Mirabelle","Kumquat","Yuzu","Sloe","Rambutan","Tangelo","Papaw","Bullace","Citron","Feijoa","Russet","Loquat","Satsuma","Ugli","Physalis","Codling","Mangosteen"],wg=[["#f7e9c9","#e4572e","#17a2a2","#ffc857","#2b1a3f","#234e70","#1b3f5c","#ff5a36","#ffc06b","#fff1cf","#fff27a","#e4572e"],["#1f3b73","#f2c14e","#f78154","#f7f3e3","#120f26","#f2c14e","#deac3a","#5b2a86","#b57edc","#f6e7ff","#ffffff","#3f62a8"],["#ef6f6c","#ffe8c2","#56c1a7","#465775","#2a1a2e","#465775","#384863","#56e39f","#c4f7d4","#ffffff","#fff3a0","#ff9a8a"],["#d6e681","#5a9367","#44634a","#f9f7dc","#1d2b1e","#ff8a5b","#ef7445","#f03a6e","#ff9ab5","#fff0f4","#fffbb0","#a8c94a"],["#f5cac3","#84a59d","#f28482","#f7ede2","#3d2436","#3a6ea5","#2f5c8c","#ffb703","#ffe08a","#fff7dd","#ffffff","#f28482"],["#3c1642","#b2ff9e","#1dd3b0","#affc41","#12061a","#f3e9dc","#e6d6c0","#ff3864","#ff9eb5","#fff","#fff27a","#7b3f86"],["#ffd6e0","#c1121f","#669bbc","#fdf0d5","#2a0a12","#003049","#00263a","#7bdff2","#d9f7fb","#ffffff","#fff3a0","#ff8fa3"],["#ffb4a2","#6d6875","#e5989b","#ffe5d9","#2c2333","#8fd694","#77c27d","#5a3fc0","#a99cf0","#f4f0ff","#fff6a0","#e5989b"]],Sg=["marmalade","bellweather","cobble","frost","twins","moss","city","village","jungle","peach","melon","whorl","carousel"],Cc=[["house","church","mill"],["boat","fish","whale"],["sheep","cow","bunny"],["tree","pine","fern"],["pagoda","castle","tent"],["bird","bee","flower"],["dino","volcano"],["snail","shroom"],["jelly","octo","angler"],["star","moon","cloud"],["carp","shop","man"]];function Yr(s,t){let e=yi(s*48271%2147483+17),i=d=>d[e()*d.length|0];for(let d=0;d<5;d++)e();let n=i(wg),r=i(Sg),o={id:"windfall",wind:s,tag:t,seed:20+s*37%900,name:i(Mg)+" "+i(bg),skin:r,pulp:[0,1,2,3,4,6,7,8,9,10][e()*10|0],w:.15+e()*.045,speed:1.75,curl:.34+e()*.1,sky:n[5],sky2:n[6],motif:e()*12|0,ink:n[4],pith:"#fff3dc",zest:n[11],glow:n[10],A:n[0],B:n[1],C:n[2],D:n[3],p:[n[7],n[8],n[9]],gloss:e()<.3?.5:0,stamps:[]},a=[];r==="carousel"&&(o.bands=!0,a.push("will not keep still")),r==="whorl"&&(o.grain=!0,o.speed=2,a.push("has a grain"));let l=!o.bands,c=1+(e()*2.2|0),h=l?["stones","bells","glide","heal","dark","lump","twin","eye"]:["dark","bells"];for(let d=0;d<c&&h.length;d++){let f=h.splice(e()*h.length|0,1)[0],v=(...g)=>g.forEach(m=>{let p=h.indexOf(m);p>=0&&h.splice(p,1)});f==="stones"&&(o.stones=o.twin?6:6+(e()*5|0),v("lump"),a.push("stony")),f==="bells"&&(o.bells=14+(e()*10|0),v("twin"),a.push("rings")),f==="glide"&&(o.glide=!0,o.speed=2.4,a.push("slippery"),v("heal")),f==="heal"&&(o.heal=32,o.speed=1.95,a.push("grows back"),v("dark","glide","eye")),f==="dark"&&(o.dark=!0,a.push("keeps itself in the dark"),o.sky="#0c0e20",o.sky2="#161a33",o.motif=9,v("heal","twin","lump")),f==="lump"&&(o.lump=!0,a.push("something is living in it"),v("stones","twin","dark")),f==="twin"&&(o.twin=!0,a.push("there are two of it"),v("lump","bells","dark","eye")),f==="eye"&&(o.eye=!0,o.pulp=5,a.push("perfectly ordinary"),v("twin","heal"))}if(!["whorl","carousel","melon"].includes(r)){let d=i(Cc),f=i(Cc),v=i(Cc);o.stamps=[[d,26,.1,"any"],[f,20,.09,"any"],[v,14,.12,"any"]]}let u=a.slice(0,3).join(", ");return o.note=u?u[0].toUpperCase()+u.slice(1)+".":"Nobody knows where this one came from.",o.song=i(["marmalade","bellweather","cobble","whorl","frost","melon","twins","moss","onion1","onion2","peach","carousel"]),o}var se=s=>{let t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstChild},Hu=(s,t=document)=>t.querySelector(s),Eg={tree:'<path d="M14 26V15M14 19L8 14M14 16l5-4"/><path d="M14 3c6 0 10 4 9 8 2 4-2 8-6 7-2 2-5 2-6 0-4 1-8-3-6-7C4 7 8 3 14 3z"/>',again:'<path d="M23 14a9 9 0 1 1-3-6.700"/><path d="M21 2v6h-6"/>',book:'<path d="M14 7C11 4 7 4 3 5v17c4-1 8-1 11 2 3-3 7-3 11-2V5c-4-1-8-1-11 2zM14 7v17"/>',gear:'<path d="M4 8h20M4 20h20"/><circle cx="10" cy="8" r="3.400" fill="#fff3d6"/><circle cx="18" cy="20" r="3.400" fill="#fff3d6"/>',x:'<path d="M6 6l16 16M22 6L6 22"/>',bask:'<path d="M4 13h20l-3 11H7z"/><path d="M8 13C8 1 20 1 20 13M10 17v4M14 17v4M18 17v4"/>'},sl=s=>`<svg viewBox="0 0 28 28" aria-hidden="true">${Eg[s]}</svg>`,Tg=(s,t)=>`<svg viewBox="0 0 60 60"><path d="M10 48C40 52 54 34 46 20 38 8 20 12 20 26c0 10 14 12 16 3" stroke="${t}" stroke-width="15"/><path d="M10 48C40 52 54 34 46 20 38 8 20 12 20 26c0 10 14 12 16 3" stroke="${s}"/></svg>`,$r=s=>{let t=Math.round(s*4);return t>=100?(t/100).toFixed(2)+" m":t+" cm"},Ag=[[1.9,"a front door"],[5.5,"a giraffe"],[11,"a London bus"],[25,"a blue whale"],[52,"Nelson\u2019s Column"],[93,"the Statue of Liberty"],[330,"the Eiffel Tower"],[828,"the Burj Khalifa"],[8849,"Everest"]],Rg=s=>{let t=null;for(let i of Ag)s>=i[0]&&(t=i);return`You have peeled <b>${s<10?s.toFixed(1):Math.round(s)} metres</b>`+(t?`, which is longer than ${t[1]}.`:".")},Vu=s=>{let t=parseInt(s.slice(1),16);return((t>>16)*.3+(t>>8&255)*.59+(t&255)*.11)/255},rl=class{constructor(t){this.a=t;let e=this.u=Hu("#ui"),i=(r,o,a)=>{let l=se(`<button class="rnd ${r} hide" aria-label="${a}" title="${a}">${sl(o)}</button>`);return e.append(l),l};this.labs=se("<div></div>"),e.append(this.labs),this.home=i("tl","tree","Back to the tree"),this.again=i("br","again","Start this fruit again"),this.gear=i("tr","gear","Sound and settings"),this.book=i("bl","book","Your pressed peels"),this.bask=i("br","bask","Windfalls"),this.count=se('<div id="count" class="hide" aria-hidden="true"></div>'),this.toastE=se('<div id="toast" class="hide" role="status"></div>'),this.card=se('<div id="card" class="hide" role="dialog"></div>'),this.hint=se('<div id="hint" class="hide" aria-hidden="true"><svg viewBox="0 0 74 74"><path d="M20 14c0-8 12-8 12 0v18c10-2 26 2 26 14 0 8-2 14-6 22H28C22 56 12 50 9 43c-3-7 5-11 11-4z" fill="#fff3d6" stroke="#2a0f2e" stroke-width="4" stroke-linejoin="round"/><path d="M41 33v9M50 36v8" stroke="#2a0f2e" stroke-width="3.500" stroke-linecap="round"/></svg></div>'),this.words=se('<div id="words" class="hide"></div>'),this.wipeE=se('<div id="wipe"></div>'),this.sheet=se('<div class="sheet hide" id="bookS"></div>'),this.set=se('<div class="sheet hide" id="set"></div>'),this.view=se('<div class="sheet hide" id="view"></div>'),e.append(this.count,this.hint,this.words,this.card,this.toastE,this.sheet,this.set,this.view,this.wipeE);let n=(r,o)=>r.addEventListener("click",a=>{t.audio.unlock(),t.audio.ui(),o(a)});this.tap=n,n(this.home,()=>t.toHub()),n(this.again,()=>t.restart()),n(this.gear,()=>this.openSet()),n(this.book,()=>this.openBook("peels")),n(this.bask,()=>t.windfall()),addEventListener("keydown",r=>{r.key==="Escape"&&this.back()})}back(){for(let t of[this.view,this.set,this.sheet])if(!t.classList.contains("hide"))return this.shut(t),!0;return this.a.mode==="play"?(this.a.toHub(),!0):!1}shut(t){t.classList.add("hide"),t===this.view&&(this.a.audio.cues.length=0,clearInterval(this.vt)),this.a.paused=[this.view,this.set,this.sheet].some(e=>!e.classList.contains("hide")),!this.a.paused&&this.a.mode==="hub"&&this.a.audio.back()}show(t,e=!0){t.classList.toggle("hide",!e)}mode(t){let e=t==="hub",i=t==="play",n=this.a.save;this.show(this.home,i&&!this.a.first),this.show(this.again,!1),this.show(this.gear,e||i),this.show(this.book,e&&n.d.book.length>0),this.show(this.bask,e&&this.a.windOpen()),this.show(this.count,i),this.labs.style.display=e?"":"none",i||(this.count.innerHTML="",this.show(this.card,!1),this.show(this.hint,!1)),this.show(this.words,!1)}theme(t){let e=document.documentElement.style;e.setProperty("--sky",t.dark?"#4a3f86":t.inside?"#24347e":t.sky),e.setProperty("--ink",t.dark||t.inside?"#171433":t.ink),e.setProperty("--zest",t.dark?"#ffc53d":t.inside?"#ffb36b":Vu(t.zest)>.82?t.B:t.zest),this.dk=!t.dark&&!t.inside&&Vu(t.sky)>.62,Hu("meta[name=theme-color]").content=t.sky}pieces(t,e){for(;this.count.children.length<Math.min(t,9);)this.count.append(se(`<i>${Tg(e.zest,e.ink)}</i>`));t||(this.count.innerHTML="")}sticker(t,e,i){let[n,r,o]=mn[t][e],a=Un[t],l=this.a.save.has(t,n),c=se(`<div class="stk${l?"":" no"}${!l&&e===2?" sec":""}${i?" new":""}" style="--r:${[-7,5,-3][e]}deg" title="${l||e<2?o:"A secret"}"></div>`),h=document.createElement("canvas"),u=104;h.width=h.height=u;let d=h.getContext("2d");d.fillStyle=[a.sky,a.zest,a.p[0]][e],d.fillRect(0,0,u,u),d.strokeStyle="rgba(255,255,255,.28)",d.lineWidth=5;for(let f=0;f<12;f++)d.beginPath(),d.moveTo(u/2,u/2),d.lineTo(u/2+Math.cos(f*.5236)*u,u/2+Math.sin(f*.5236)*u),d.stroke();return d.drawImage(Su(r,78,a.dark||a.inside?"#171433":a.ink,"#fff6e2",a.glow),13,13),c.append(h),c}toast(t,e){let i=mn[t][e][2],n=this.toastE;n.innerHTML="",n.append(this.sticker(t,e,!0),se(`<span>${i}</span>`)),this.show(n),clearTimeout(this.tt),this.tt=setTimeout(()=>this.show(n,!1),2900)}complete(t,e){let i=t.w,n=this.card,r=this.a.save,o=t.pieces,a=e.whole||i.layers&&o<=4;n.innerHTML="";let l=i.inside,c=i.layers?o<=4?"Four skins, four ribbons":`Four skins, ${o} ribbons`:o===1?`One ribbon, ${$r(t.stats.longest)} long`:`${o} ribbons, longest ${$r(t.stats.longest)}`;if(a&&n.append(se(`<svg id="one" class="in" viewBox="0 0 112 112"><path d="${Array.from({length:32},(u,d)=>{let f=d/32*6.2832,v=d%2?43:54;return(d?"L":"M")+(56+v*Math.cos(f)).toFixed(1)+" "+(56+v*Math.sin(f)).toFixed(1)}).join("")}Z" fill="${i.glow}" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/><text x="56" y="${i.layers?65:53}" text-anchor="middle" fill="var(--ink)">${i.layers?"Four!":"In"}</text>${i.layers?"":'<text x="56" y="80" text-anchor="middle" fill="var(--ink)">One!</text>'}</svg>`)),n.append(se(`<h2>${i.name}</h2>`),se(`<p>${i.note}</p>`),se(`<div class="res">${c}</div>`)),mn[i.id]){let u=se('<div class="st"></div>');mn[i.id].forEach((d,f)=>u.append(this.sticker(i.id,f,e.fresh.includes(d[0])))),n.append(u)}let h=se(`<div class="btns"><button class="big q">${i.wind!==void 0?"Same again":l?"Peel it again":"Peel another"}</button><button class="big${this.dk?" dk":""}">${i.wind!==void 0?"Next windfall":l?"Good morning":"Back to the tree"}</button></div>`);this.tap(h.children[0],()=>this.a.restart()),this.tap(h.children[1],()=>i.wind!==void 0?this.a.windfall():this.a.toHub(!0)),n.append(h),this.show(n),this.show(this.again,!1)}say(t,e){this.words.innerHTML=t+(e?`<small>${e}</small>`:""),this.show(this.words,!!t)}labels(t){let e=this.labE=this.labE||He.map(o=>{let a=se('<div class="lab"><span></span><em><b></b><b></b><b></b></em></div>');return this.labs.append(a),a}),i={},n=this.a.g.cssW,r=this.a.g.cssH;t.items.forEach((o,a)=>{let l=e[a];if(o.state==="bud"||t.zoom>.05||!o.mesh.visible||o.s<.6){l.style.opacity!=="0"&&(l.style.opacity="0");return}let c=o.state+Cg(this.a.save,o.w.id)+(t.dawn>.5);l.k!==c&&(l.k=c,l.firstChild.textContent=o.w.name,mn[o.w.id].forEach((h,u)=>l.lastChild.children[u].classList.toggle("on",this.a.save.has(o.w.id,h[0]))),l.lastChild.style.display=o.state==="done"?"":"none",l.classList.toggle("day",t.dawn>.5)),t.screen({x:o.p.x,y:o.p.y-.47,z:0},i),l.style.opacity="1",l.style.transform=`translate(${((i.x+1)/2*n).toFixed(1)}px,${((1-i.y)/2*r).toFixed(1)}px) translateX(-50%)`})}openBook(t){let e=this.sheet,i=this.a.save;this.a.paused=!0,e.innerHTML='<div class="in"></div>';let n=e.firstChild,r=[...He,kn].reduce((l,c)=>l+(i.d.w[c.id]?i.d.w[c.id].st.length:0),0),o=se(`<div class="tabs"><button data-t="peels" class="${t==="peels"?"on":""}">Peels</button><button data-t="stk" class="${t==="stk"?"on":""}">Stickers ${r}/${zu}</button></div>`);for(let l of o.children)this.tap(l,()=>this.openBook(l.dataset.t));let a=se(`<button class="rnd tr x" aria-label="Close">${sl("x")}</button>`);if(this.tap(a,()=>this.shut(e)),n.append(a,o),t==="peels"){let l=se('<div class="grid"></div>'),c=i.d.book.slice().reverse();c.length||n.append(se('<p class="empty">Every long ribbon you cut is pressed and kept in here.</p>')),i.d.total>20&&n.append(se(`<p class="tot">${Rg(i.d.total*.04)}</p>`)),c.forEach((u,d)=>{let f=u.id==="windfall"?Yr(u.wind):Un[u.id],v=se(`<button class="pg" style="background:${f.dark?"#15172e":f.inside?"#f7b98a":f.sky}" aria-label="${f.name}">${u.whole?'<div class="o">In One</div>':""}<span>${f.name}</span></button>`);this.tap(v,()=>this.openPage(u,f)),l.append(v),v.job=()=>{v.prepend(this.a.pageArt(u,f,240,320).canvas)}}),n.append(l);let h=new IntersectionObserver(u=>u.forEach(d=>{if(d.isIntersecting&&d.target.job){let f=d.target.job;d.target.job=null,this.jobs=(this.jobs||Promise.resolve()).then(()=>new Promise(v=>requestAnimationFrame(()=>{try{f()}catch(g){console.warn(g)}v()}))),h.unobserve(d.target)}}),{root:e,rootMargin:"200px"});for(let u of l.children)h.observe(u)}else{let l=se('<div class="row"></div>'),c=this.a.hub?this.a.hub.open:0;[...He,kn].forEach((h,u)=>{if((h.off||u>c)&&!i.done(h.id))return;let d=se(`<div class="fr"><h3>${h.name}</h3><ul></ul></div>`);mn[h.id].forEach((f,v)=>{let g=i.has(h.id,f[0]),m=se(`<li class="${g?"":"off"}"><div><b>${g||v<2?f[2]:"A secret"}</b>${f[3]}</div></li>`);m.prepend(this.sticker(h.id,v)),d.lastChild.append(m)}),l.append(d)}),n.append(l)}e.scrollTop=0,this.show(e)}openPage(t,e){let i=this.view;i.style.setProperty("--sky",e.dark?"#15172e":e.inside?"#f7b98a":e.sky),i.innerHTML='<div class="v"></div>';let n=innerWidth,r=innerHeight,o=Math.min(2,devicePixelRatio||1),a=n>=900,l=this.a.pageArt(t,e,Math.round(n*o),Math.round(r*o),a?.16:.12,a?0:Math.min(.42,215/r)),c=document.createElement("canvas");c.width=l.canvas.width,c.height=l.canvas.height,i.firstChild.append(l.canvas,c);let h=se(`<div class="cap"><div class="t"><strong>${e.name}</strong>${t.whole?"In one ribbon, ":""}${$r(t.len)}${t.whole?"":" long"}</div><div class="btns"><button class="big q">Sing</button><button class="big q">Save picture</button></div></div>`),u=se(`<button class="rnd tr x" aria-label="Close">${sl("x")}</button>`);this.tap(u,()=>this.shut(i)),i.append(h,u);let d=this.a.audio,f=c.getContext("2d"),v=[],g=l.path.length,m=()=>{d.cues.length=0,d.hush();let _=t.m||[];d.solo(_,t.id==="windfall"?e.song in Un?e.song:"marmalade":t.id,w=>{let x=l.path[Math.min(g-1,Math.round(_[w][0]/255*(g-1)))];v.push({x:x[0]*c.width,y:x[1]*c.height,t:1}),t.twin&&v.push({x:(1-x[0])*c.width,y:x[1]*c.height,t:1})})},p=e.glow;clearInterval(this.vt),this.vt=setInterval(()=>{f.clearRect(0,0,c.width,c.height),v=v.filter(_=>_.t>.02);for(let _ of v){_.t*=.93;let w=(1.4-_.t)*46*o,x=f.createRadialGradient(_.x,_.y,0,_.x,_.y,w);x.addColorStop(0,p),x.addColorStop(1,p+"00"),f.globalAlpha=_.t,f.fillStyle=x,f.beginPath(),f.arc(_.x,_.y,w,0,7),f.fill()}f.globalAlpha=1},33),this.tap(h.lastChild.children[0],m),this.tap(h.lastChild.children[1],()=>this.a.savePicture(t,e)),this.show(i),setTimeout(m,350)}openSet(){let t=this.set,e=this.a.save.d.set,i=this.a.audio;this.a.paused=!0,t.innerHTML=`<div class="in"><button class="rnd tr x" aria-label="Close">${sl("x")}</button><h2>Sound</h2><label>Music<input type="range" min="0" max="1.2" step=".05" value="${e.music}"></label><label>Peeling<input type="range" min="0" max="1.4" step=".05" value="${e.fx}"></label><label class="ck"><span>Calmer screen<small>No shake, no buzz.</small></span><input type="checkbox" ${e.calm?"checked":""}></label><div class="cr">Pith was made with three.js. The instruments are real ones, from the free VCSL and VSCO&nbsp;2 Community Edition collections. The peeling sounds were made for this game. Lettering is Shrikhand and Sofia Sans.<br><br>Your orchard is kept in this browser only.</div><button class="wipe">Cut the tree down and start again</button></div>`;let[n,r]=t.querySelectorAll("input[type=range]"),o=t.querySelector("input[type=checkbox]"),a=()=>{this.a.save.keep(),this.a.applySet()};n.oninput=()=>{e.music=+n.value,a()},r.oninput=()=>{e.fx=+r.value,a()},r.onchange=()=>i.hit("snap",.8),o.onchange=()=>{e.calm=o.checked?1:0,a()},this.tap(t.querySelector(".x"),()=>this.shut(t));let l=t.querySelector(".wipe"),c=0;this.tap(l,()=>{c?(this.a.save.wipe(),location.reload()):(c=1,l.textContent="This erases every peel and sticker. Tap again to do it.",setTimeout(()=>{c=0,l.textContent="Cut the tree down and start again"},5e3))}),this.show(t)}wipe(t,e,i,n){let r=this.wipeE,o=this.a.g.cssW,a=this.a.g.cssH,l=Math.hypot(Math.max(e,o-e),Math.max(i,a-i))+20;r.style.display="block",r.style.background=t,r.style.opacity=1;let c=r.animate([{clipPath:`circle(0px at ${e}px ${i}px)`},{clipPath:`circle(${l}px at ${e}px ${i}px)`}],{duration:430,easing:"cubic-bezier(.5,0,.4,1)",fill:"forwards"});c.onfinish=()=>{setTimeout(()=>{n(),requestAnimationFrame(()=>requestAnimationFrame(()=>{let h=r.animate([{opacity:1},{opacity:0}],{duration:380,fill:"forwards"});h.onfinish=()=>{r.style.display="none",c.cancel(),h.cancel()}}))},16)}}},Cg=(s,t)=>s.d.w[t]?s.d.w[t].st.join():"";var ol=class{constructor(t){this.g=t,this.scene=new pi,this.cam=new Ce(10,1,.1,40),this.cache=new Map}print(t,e,i,n,r=.1,o="#000"){let a=ps(t.r),l=ms(new ki(Math.max(64,a.length+2),e),a),c=i/n,h=1,u=c,d=t.twin;l.layout(u*2*(1-r),h*2*(1-r),0,0,0,!!d),l.x.set(l.tx);for(let U=0;U<l.n;U++)l.nm[U*3]=0,l.nm[U*3+1]=0,l.nm[U*3+2]=1,l.glow[U]=0;l.scale=l.pressScale,l.widths(l.scale),l.mode="page",l.u.uFlat.value=1,d&&l.addMirror(),l.addShadow(new xt(o)),l.upload(),l.shadow.visible=!0,l.shU.uOff.value.set(.018,-.03,-.05),l.shadow2&&(l.shadow2.visible=!0);let f=1/Math.tan(5*Math.PI/180);this.cam.aspect=c,this.cam.position.set(0,0,f),this.cam.updateProjectionMatrix(),this.scene.add(l.group);let v=this.g.renderer,g=new wi(i,n,{samples:4}),m=v.getRenderTarget(),p=v.getClearColor(new xt),_=v.getClearAlpha();v.setClearColor(0,0),v.setRenderTarget(g),v.clear(),v.render(this.scene,this.cam);let w=new Uint8Array(i*n*4);v.readRenderTargetPixels(g,0,0,i,n,w),v.setRenderTarget(m),v.setClearColor(p,_),this.scene.remove(l.group);let x=document.createElement("canvas");x.width=i,x.height=n;let S=x.getContext("2d"),T=S.createImageData(i,n);for(let U=0;U<n;U++)T.data.set(w.subarray((n-1-U)*i*4,(n-U)*i*4),U*i*4);S.putImageData(T,0,0);let R=[];for(let U=0;U<l.n;U++)R.push([(l.tx[U*3]/u+1)/2,(1-l.tx[U*3+1]/h)/2]);let P=[l.tx[(l.n-1)*3],l.tx[(l.n-1)*3+1]],y=Math.max(0,l.n-6),M={x:R[l.n-3<0?0:l.n-3][0],y:R[Math.max(0,l.n-3)][1],a:Math.atan2(l.tx[(l.n-1)*3+1]-l.tx[y*3+1],l.tx[(l.n-1)*3]-l.tx[y*3]),s:l.pressScale};l.dispose(),g.dispose();let C=Math.max(i*.012,Math.min(i*.035,M.s*.075*n/2)),k=(U,H,W)=>{for(let z of[-1,1]){let Y=U*i-Math.sin(W)*z*C*.95,B=H*n-Math.cos(W)*z*C*.95;S.fillStyle="#"+e.ink.getHexString(),S.beginPath(),S.arc(Y,B,C*.9,0,7),S.fill(),S.fillStyle="#fffdf2",S.beginPath(),S.arc(Y,B,C*.7,0,7),S.fill(),S.fillStyle="#"+e.ink.getHexString(),S.beginPath(),S.arc(Y+C*.1,B+C*.06,C*.42,0,7),S.fill(),S.fillStyle="#fff",S.beginPath(),S.arc(Y-C*.05,B-C*.1,C*.14,0,7),S.fill()}};return k(M.x,M.y,M.a),d&&k(1-M.x,M.y,Math.PI-M.a),{canvas:x,path:R}}};var ll=D,Le=new ll,Gu=new ll,Wu=new ll,Ai=new ll,qu=new Fe,al=class{constructor(t,e={}){this.s=t,this.o=e,this.t=0,this.mode="idle",this.wait=0,this.kind=e.kind||"whole",this.x=0,this.y=0,this.seed=e.seed||1,this.lead=e.lead||.42}toScreen(t,e){let i=this.s;return Ai.copy(t).multiplyScalar(i.S).add(i.C),i.w.twin&&Ai.addScaledVector(i.tw,i.port?1:-1),Ai.project(i.cam),e.x=Ai.x,e.y=Ai.y,e}go(t,e,i){this.x+=(t-this.x)*i,this.y+=(e-this.y)*i}tick(t){let e=this.s,i=e.cut;if(this.t+=t,this.wait>0){this.wait-=t;return}if(e.done||e.rel){e.ptr.on&&e.up(),this.mode="idle";return}let n={};if(i.active){e.ptr.on||(this.toScreen(Le.copy(i.p).applyQuaternion(e.Q),n),this.x=n.x,this.y=n.y,e.down(n.x,n.y)),Le.copy(i.p).applyQuaternion(e.Q),Gu.copy(i.h).applyQuaternion(e.Q);let c=0,h=this.t,u=this.seed;this.kind==="whole"?c=(this.o.dir||1)*(this.o.hug||1):this.kind==="wander"?c=1.1*Math.sin(h*1.3+u)+.7*Math.sin(h*.53+u*2):this.kind==="novice"&&(c=.9*Math.sin(h*.9+u)+.8*Math.sin(h*.37+u*3)),Wu.copy(Gu).applyAxisAngle(Le,c),Ai.copy(Le).multiplyScalar(Math.cos(this.lead)).addScaledVector(Wu,Math.sin(this.lead)),this.toScreen(Le.copy(Ai),n),this.go(n.x,n.y,1-Math.exp(-t*14)),e.move(this.x,this.y);return}if(this.mode==="turn"){let c=this.goal;if(Le.copy(c).applyQuaternion(e.Q),Le.z>.8||this.turnT>3){e.up(),this.mode="idle",this.wait=.1;return}this.turnT+=t;let h=t*1.7;e.move(e.ptr.x-Le.x/Math.hypot(Le.x,Le.y)*h/e.cam.aspect,e.ptr.y-Le.y/Math.hypot(Le.x,Le.y)*h);return}if(this.mode==="bite"){this.bt+=t,this.x+=.25*t*(this.bd||1),e.move(this.x,this.y),this.bt>.6&&(e.up(),this.mode="idle");return}e.ptr.on&&e.up();let r=e.mask.islands();if(!r.length)return;r.sort((c,h)=>h.area-c.area);let o=r[0],a=null,l=-9;for(let c=0;c<60;c++){let h=o.list[Math.random()*o.list.length|0];if(e.mask.id[h]!==Xe)continue;Le.set(be[h*3],be[h*3+1],be[h*3+2]);let u=e.rules.w,d=0;for(let g=0;g<8;g++)Ai.set(Math.sin(g*2.4),Math.cos(g*1.7),Math.sin(g*4.1)).cross(Le).normalize().multiplyScalar(u*1.1).add(Le).normalize(),e.mask.at(Ai.x,Ai.y,Ai.z)!==Xe&&d++;let v=Ai.copy(Le).applyQuaternion(e.Q).z*1.5-d*.3;v>l&&(l=v,a=Le.clone())}if(a){if(this.first===void 0&&this.kind==="whole"&&(this.first=1,a.set(0,0,1).applyQuaternion(qu.copy(e.Q).invert()),e.mask.at(a.x,a.y,a.z)!==Xe&&a.set(.35,.2,1).normalize().applyQuaternion(qu.copy(e.Q).invert())),Le.copy(a).applyQuaternion(e.Q),Le.z<.72){this.goal=a,this.mode="turn",this.turnT=0,e.down(0,e.port?-.93:-.97),e.ptr.mode!=="turn"&&(e.up(),e.down(.97,.9));return}this.toScreen(Le,n),this.x=n.x,this.y=n.y,e.down(n.x,n.y),this.mode="bite",this.bt=0}}};jt.enabled=!1;var gn=D,Kr=/[#&]m\b/.test(location.hash),Xu=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),Fi=new gn,Pc=class{constructor(){let t=document.getElementById("c"),e;try{e=new Ba({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Kr})}catch{document.getElementById("boot").innerHTML='<p style="color:#fff;font:22px sans-serif;max-width:18em;text-align:center;padding:20px">Pith needs WebGL 2, and this browser has it switched off. Any recent Chrome, Safari, Edge or Firefox will do.</p>';return}e.outputColorSpace=rn,this.r=e,this.cv=t;let i=matchMedia("(pointer:coarse)").matches;this.dpr=Math.min(devicePixelRatio||1,2),this.touch=i,this.save=new nl,this.audio=new el,this.mode="boot",this.paused=!1,this.t=0,this.ft=[],this.calm=0,this.g={renderer:e,noise:Au(),quality:{mask:i?512:768,skin:i?768:1024},audio:this.audio,buzz:n=>{if(!this.calm&&navigator.vibrate&&this.touched)try{navigator.vibrate(n)}catch{}}},this.g.printer=new qa(e),this.size(),this.press=new ol(this.g),this.ui=new rl(this),this.applySet(),this.input(),addEventListener("resize",()=>this.size()),document.addEventListener("visibilitychange",()=>{let n=this.audio.ctx;!n||this.audio.vt!==null||(document.hidden?n.suspend():(n.resume(),this.last=0))}),e.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.save.keep(),setTimeout(()=>location.reload(),400)}),this.boot()}applySet(){let t=this.save.d.set;this.audio.vol={music:t.music,fx:t.fx},this.audio.setVol(),this.calm=t.calm||(matchMedia("(prefers-reduced-motion:reduce)").matches?1:0)}size(){let t=innerWidth,e=innerHeight;this.g.cssW=t,this.g.cssH=e,this.g.W=t,this.g.H=e,this.r.setPixelRatio(this.dpr),this.r.setSize(t,e,!1),this.st&&this.st.resize(),this.hub&&this.hub.resize()}async boot(){let t=document.getElementById("bootp"),e=a=>t.setAttribute("stroke-dasharray",`${(100*(1-a)).toFixed(1)} 100`);e(0);let i=this.save,n=!He.some(a=>i.done(a.id)),r=n?["marimba","strum","bass","glock","viola"]:["harp","viola","cello","marimba","bass"],o=this.audio.load("./",e,r).catch(a=>{console.warn("sound",a),this.audio.failed=!0});try{await Promise.race([document.fonts.load("60px Shrikhand","PITH"),new Promise(a=>setTimeout(a,4e3))])}catch{}if(await o,document.getElementById("boot").style.opacity=0,setTimeout(()=>document.getElementById("boot").remove(),700),n?(this.first=!0,this.play(Un.marmalade),this.lure()):this.openHub(),this.last=0,!Kr){let a=l=>{requestAnimationFrame(a);let c=this.last?Math.min(.05,(l-this.last)/1e3):.016;this.pace(l-(this.last||l)),this.last=l,this.tick(c)};requestAnimationFrame(a)}this.ready=!0}pace(t){if(t>0&&t<200&&this.ft.push(t),this.ft.length<45)return;let e=this.ft.sort((n,r)=>n-r)[28];this.ft=[];let i=window.devicePixelRatio||1;e>21&&this.dpr>.8?(this.slow=(this.slow||0)+1,this.slow>1&&(this.dpr=Math.max(.75,this.dpr*.82),this.slow=0,this.size())):this.slow=0}input(){let t=this.cv,e=o=>[o.clientX/this.g.cssW*2-1,1-o.clientY/this.g.cssH*2];this.id=null;let i=()=>this.mode==="play"?this.st:this.mode==="hub"?this.hub:null;t.addEventListener("pointerdown",o=>{if(o.button||(this.touched=!0,this.audio.unlock(),this.wake(),this.id!==null||this.paused||this.busy))return;this.id=o.pointerId;try{t.setPointerCapture(o.pointerId)}catch{}let a=i();a&&a.down(...e(o))}),t.addEventListener("pointermove",o=>{if(this.id!==null&&o.pointerId!==this.id)return;let a=i();a&&!this.busy&&a.move(...e(o))});let n=o=>{if(o.pointerId!==this.id)return;this.id=null,this.audio.unlock();let a=i();if(!a)return;let l=a.up();l&&!this.busy&&this.picked(l)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",o=>{if(o.pointerId===this.id){this.id=null;let a=i();a&&a.up()}});for(let o of["touchstart","touchmove","contextmenu","gesturestart"])t.addEventListener(o,a=>a.preventDefault(),{passive:!1});t.addEventListener("wheel",o=>{this.mode==="hub"&&!this.paused&&this.hub.wheel((Math.abs(o.deltaX)>Math.abs(o.deltaY)?o.deltaX:o.deltaY)*(this.hub.port?-1:1)),o.preventDefault()},{passive:!1}),this.keys={};let r={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"};addEventListener("keydown",o=>{let a=r[o.code];if(!(!a||this.paused||o.target.tagName==="INPUT")){if(o.preventDefault(),this.audio.unlock(),this.wake(),!this.keys[a]&&this.mode==="hub"&&!this.busy){let l=this.hub,c=a==="r"||a==="u"?1:-1;l.sel=Xu((l.sel===void 0?l.open-c:l.sel)+c,0,l.open),l.focus(l.sel)}this.keys[a]=1}}),addEventListener("keyup",o=>{let a=r[o.code];if(a&&(this.keys[a]=0),(o.code==="Enter"||o.code==="Space")&&this.mode==="hub"&&!this.paused&&!this.busy&&document.activeElement===document.body){let l=this.hub,c=l.items[l.sel===void 0?l.open:l.sel];c&&this.picked({fruit:c})}})}steer(t){let e=this.keys,i=this.st,n=(e.r||0)-(e.l||0),r=(e.u||0)-(e.d||0);if(!n&&!r){this.kb&&(this.kb=0,i.up());return}if(i.rel||i.done)return;let o=Math.hypot(n,r),a=i.cut;if(!a.active&&!this.kb){Fi.set(0,0,1);let h={x:0,y:0};this.scr(Fi,h),i.down(h.x,h.y),this.kb=1,this.kx=h.x,this.ky=h.y}if(!a.active){this.kx+=n/o*t*.4,this.ky+=r/o*t*.4,i.move(this.kx,this.ky);return}let l=a.p.clone().applyQuaternion(i.Q);Fi.set(i.w.inside?-n:n,r,0).multiplyScalar(.42/o).add(l).normalize();let c={};this.scr(Fi,c),i.ptr.on||i.down(c.x,c.y),this.kb=1,i.move(c.x,c.y)}scr(t,e){let i=this.st,n=t.clone().multiplyScalar(i.S).add(i.C);i.w.twin&&n.addScaledVector(i.tw,i.port?1:-1),n.project(i.cam),e.x=n.x,e.y=n.y}wake(){!this.started&&this.audio.ctx&&(this.started=!0,this.mode==="play"?this.audio.play(this.song(this.st.w)):this.mode==="hub"&&this.hubSong())}song(t){return t.song||t.id}hubSong(){this.audio.play("hub","hub"),this.audio.level=Xu(this.hub.kids.length/11),this.audio.onHub=t=>this.hub.sing(t),this.audio.air(.05)}picked(t){if(t.moon){this.hub.moonHop=1,this.save.d.end?(this.audio.ui(2),this.enterMoon()):this.audio.note("glock",78,this.audio.now,.2,{bus:"fx"});return}t.fruit?(this.audio.ui(2),this.enter(t.fruit)):t.kid?this.hub.tickle(t.kid):t.bud&&(t.bud.v=5,this.audio.hit("wood2",.4))}openHub(t,e){this.st&&(this.st.dispose(),this.st=null),this.hub||(this.hub=new tl(this.g,this.save)),this.first=!1,this.mode="hub";let i=this.hub;i.zoom=0,i.zoomTo=null,i.sel=void 0,i.resize(),i.refresh(!!e),this.ui.mode("hub"),t!==void 0?(i.focus(t,!0),e&&i.open!==t&&(i.later=1.5,i.laterTo=i.open)):i.focus(i.open,!0),document.documentElement.style.setProperty("--sky","#2b2a72"),document.documentElement.style.setProperty("--ink","#1a1236"),document.documentElement.style.setProperty("--zest","#ff8a4a"),this.cv.classList.remove("cut"),i.update(0),this.hubSong()}toHub(t){if(this.busy)return;let e=this.st&&this.st.w.i,i=this.st&&this.st.fin;this.busy=!0,this.audio.stop(.5),this.ui.wipe(this.save.d.end?"#f7b98a":"#1b1c56",this.g.cssW/2,this.g.cssH/2,()=>{this.busy=!1,this.openHub(e,i)})}enter(t){if(this.busy)return;this.busy=!0;let e=this.hub,i=t.w;e.zoomTo=t.p,e.zooming=!0,this.audio.stop(.7),setTimeout(()=>{let n={};e.screen(t.p,n),this.ui.theme(i),this.ui.wipe(i.inside?"#0c1440":i.sky,(n.x+1)/2*this.g.cssW,(1-n.y)/2*this.g.cssH,()=>{e.zooming=!1,this.busy=!1,this.play(i)})},Kr?0:420)}enterMoon(){if(this.busy)return;this.busy=!0,this.audio.stop(.7);let t=this.hub.moonAt();setTimeout(()=>{this.ui.theme(kn),this.ui.wipe(kn.sky,(t.x+1)/2*this.g.cssW,(1-t.y)/2*this.g.cssH,()=>{this.busy=!1,this.play(kn)})},Kr?0:380)}windOpen(){return He.filter(t=>this.save.done(t.id)).length>=6}windfall(){if(this.busy)return;let t=this.save.d,e=new Date,i=e.getFullYear()*372+e.getMonth()*31+e.getDate(),n;t.wind.day!==i?(t.wind.day=i,n=i):(t.wind.n++,n=1e3+t.wind.n*7+(t.wind.salt=t.wind.salt||1+(Math.random()*9e4|0))*13),this.save.keep();let r=Yr(n);this.busy=!0,this.audio.stop(.4),this.ui.theme(r),this.ui.wipe(r.sky,this.g.cssW/2,this.g.cssH,()=>{this.busy=!1,this.play(r)})}restart(){let t=this.st;if(!t||this.busy)return;let e=t.prints,i=t.w,n=t.opt;t.dispose(!0),this.st=null,this.first=!1,this.play(i,{...n,decals:n.decals,prints:e,bells:n.bells&&n.bells.map(r=>({...r,hit:!1})),sheep:n.sheep&&n.sheep.map(r=>({...r,hit:!1}))})}play(t,e){this.st&&this.st.dispose();let i=this.save;e=e||this.extras(t),this.fresh=[];let n=this.st=new Ka(this.g,t,e);this.mode="play",this.ui.theme(t),this.ui.mode("play"),this.ui.pieces(0,t),this.audio.lit=null;let r=l=>{if(i.give(t.id,l)){let c={one:0,feat:1,secret:2}[l];this.fresh.push(l),i.keep(),n.fin||(this.ui.toast(t.id,c),this.audio.sticker())}};this.watch=Bu(n,r);let o=n.handlers,a=(l,c)=>{let h=o[l];o[l]=(...u)=>{h&&h(...u),c(...u)}};a("start",()=>{this.ui.show(this.ui.hint,!1)}),a("free",(l,c)=>{this.ui.pieces(n.pieces,t),n.pieces>0&&!n.done&&!this.first&&this.ui.show(this.ui.again)}),a("sing",l=>this.keepPage(l,n)),a("complete",l=>this.completed(n,l)),a("layer",l=>{this.audio.play("onion"+l),this.ui.theme({...t,...t.layers[l-1]})}),a("bell",l=>{l.motif&&this.audio.join(l.motif,l.id)}),n.home0=n.home.clone(),!t.inside&&!this.first&&(n.C.y=n.half*1.9,n.jig={x:0,v:1.6}),this.audio.play(this.song(t)),this.audio.onNote=l=>{n.cut.active&&n.songNotes.push({s:n.cut.nodes.length-1,deg:l})},this.audio.air(t.inside?.06:0),this.partyT=0,this.calm&&(n.calm=1)}extras(t){if(t.id==="marmalade"&&this.first)return{decals:[this.wordmark()]};if(t.inside){let e=[],i=[],n=yi(5),r=0;for(let a of He){if(a.inside)continue;let l=this.save.best(a.id),c=r+.5,h=1-2*c/12,u=2.39996*r+.9;if(r++,!l)continue;let d=Math.sqrt(1-h*h*.92),f=new gn(d*Math.cos(u),h*.92,d*Math.sin(u)).normalize(),v=ps(l.r,2),g=ms(new ki(v.length+4,{...this.dummy()}),v).flatten(),m=[];for(let p=0;p<v.length;p++)m.push([g[p*2],-g[p*2+1]]);e.push({p:f,id:a.id,motif:(l.m||[]).map(p=>p[1]),hit:!1}),i.push({tex:ku(m),p:f,s:.74,g:.8,a:n()*6,tint:new xt("#aebcf2"),acc:new xt("#fff3c8")})}let o=[];for(let a=0;a<5;a++){let l;for(let c=0;c<60;c++){let h=n()*1.5-.75,u=n()*6.283,d=Math.sqrt(1-h*h);if(l=new gn(d*Math.cos(u),h,d*Math.sin(u)),e.every(f=>f.p.angleTo(l)>.42)&&o.every(f=>f.p.angleTo(l)>.7))break}o.push({p:l,hit:!1}),i.push({n:"sheep",p:l,s:.19,g:.2,a:0,tint:new xt("#dfe6ff"),acc:new xt("#fff3c8")})}return{bells:e,decals:i,sheep:o}}return{}}dummy(){let t=new xt;return{skin:null,ink:t,pith:t,zest:t,glow:t,noise:this.g.noise}}wordmark(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");e.font="330px Shrikhand, serif",e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.strokeStyle="#000",e.lineWidth=46,e.strokeText("Pith",500,262),e.lineWidth=30,e.strokeText("Pith",508,278),e.fillStyle="#ff0",e.fillText("Pith",500,250);let i=new ln(t);return i.flipY=!1,i.generateMipmaps=!0,i.minFilter=Ke,i.anisotropy=8,{tex:i,p:new gn(0,-.1,1).normalize(),s:1,asp:2,g:1.6,a:0,tint:new xt("#fff"),acc:new xt("#fff6dc")}}lure(){let t=this.st,e=new gn(-.6,.44,.67).normalize();t.still=!0,t.startCut(e.clone().applyQuaternion(t.Q.clone().invert()),new gn(1,.12,0)),t.lured=1,t.steer={want:new gn(1,.22,-.1),amt:.5},this.lureT=0,this.ui.pieces(0,t.w)}hint(t){let e=this.st;if(!this.first)return;if(this.lureT+=t,e.steer&&e.cut.len>.86&&(e.steer=null,this.lure0=e.cut.len),e.cut.active&&!e.steer&&(e.idleWave=1,e.ptr.on&&(e.still=!1),e.cut.len>this.lure0+.7)){this.first2=1,this.ui.show(this.ui.hint,!1);return}if(this.first2||!e.cut.active)return;if(e.ptr.on||e.cut.v>.05){this.ui.show(this.ui.hint,!1),this.hT=-.8;return}if(this.hT=(this.hT===void 0?-.6:this.hT)+t,this.hT<0)return;let n=this.hT%2.6/2.6,r={},o=e.cut.p.clone().applyQuaternion(e.Q),a=n<.15?0:Math.min(1,(n-.15)/.6),l=a*a*(3-2*a);Fi.set(o.x+l*.62,o.y-.02-l*l*.42,0),Fi.z=Math.sqrt(Math.max(.05,1-Fi.x*Fi.x-Fi.y*Fi.y)),this.scr(Fi.normalize(),r);let c=this.ui.hint;c.style.transform=`translate(${((r.x+1)/2*this.g.cssW).toFixed(1)}px,${((1-r.y)/2*this.g.cssH).toFixed(1)}px) scale(${n<.12?1.18-n*1.5:1})`,c.style.opacity=n>.82?0:1,this.ui.show(c)}keepPage(t,e){let i=e.w,n=e.rel;if(t.len<3&&!(n&&n.whole))return;let r=t.nodes;i.inside&&(r=r.map(c=>({...c,kg:-c.kg,L:c.R,R:c.L})));let o=t.n,a={id:i.id,r:Nu(r),len:+t.len.toFixed(2),whole:n&&n.whole?1:0,m:(t.motif||[]).map(c=>[Math.round(c.s/Math.max(1,o-1)*255),c.deg]),at:Date.now()+(this.uid=(this.uid||0)+1)};i.wind!==void 0&&(a.wind=i.wind),i.twin&&(a.twin=1),e.layer&&(a.ly=e.layer);let l=this.save.best(i.id);this.last1=a,(!l||a.whole||a.len>l.len*.6||i.wind!==void 0)&&this.save.page(a),this.save.keep()}completed(t,e){let i=this.save,n=t.w;if(n.wind===void 0){let a=i.w(n.id);a.n++,a.best=a.best?Math.min(a.best,t.pieces):t.pieces}i.d.total=(i.d.total||0)+t.stats.len,this.ui.show(this.ui.again,!1),this.ui.show(this.ui.home,!0),this.first=!1;let r=e.whole;this.audio.fanfare(r);let o=this.last1&&this.last1.id===n.id?this.last1.m.map(a=>a[1]):null;if(this.audio.party(o),n.inside){i.d.end=1,i.keep(),this.goodMorning(t,e);return}i.keep(),this.after(r?1.5:1.1,()=>{this.st===t&&(this.ui.complete(t,{whole:r,fresh:this.fresh}),this.aside(t))})}aside(t){let e=t.half,i=this.g.cssW,n=this.g.cssH,r=this.ui.card.offsetHeight+28;if(!t.w.inside)if(i<900){let o=1-r/n,a=Math.min(1,o*e*.92/(t.w.twin?2.1:1));t.tS=a,t.tC.set(0,e*(1-o),0)}else t.w.twin||t.tC.set(-Math.min(e*t.cam.aspect*.22,.9),0,0)}after(t,e){(this.q=this.q||[]).push({t,f:e})}goodMorning(t,e){this.guests(t),this.ui.show(this.ui.home,!1),this.after(1.2,()=>this.ui.say("Good morning.")),this.after(5,()=>this.ui.say("Good morning.","One of them was never on the tree.")),this.after(10,()=>this.ui.say("","")),this.after(10.6,()=>{this.st===t&&this.ui.complete(t,{whole:e.whole,fresh:this.fresh})})}guests(t){let e=0;for(let i of He){if(i.inside)continue;let n=this.save.best(i.id);if(!n)continue;let r=this.skinFor(n,i),o=ps(n.r,2),a=ms(new ki(Math.max(64,o.length+2),r),o);a.len=n.len,a.scale=.34,a._S=1,a.widths(.34),a.pressScale=.34,a.mode="swim",a.hidden=!1,a.orbit={ph:e*.52,r:1.1+.3*(e%4),sp:.5+.05*(e%5),tilt:e*.7,up:e};let l=e*.52,c=new gn(Math.cos(l)*5,Math.sin(l)*4-1,-2);a.H=c,a.Hv=new gn,a.swimT=9;for(let h=0;h<a.n;h++)a.x.set([c.x*(1+(a.n-h)*.01),c.y*(1+(a.n-h)*.01),c.z],h*3);a.eyes=hs(r.ink),a.nodes=[],t.scene.add(a.group),t.scene.add(a.eyes),t.ribbons.push(a),e++}}skinFor(t,e){this.sk=this.sk||new Map;let i=t.id+(t.ly||"")+(t.wind||""),n=this.sk.get(i);if(!n){let o=t.ly?e.layers[t.ly-1]:e,a=js(e,t.ly?o:null),l=this.g.printer,c=[];if(o.stamps&&o.stamps.length&&(c=nr(o.stamps,l.survey(o.skin,a,e.seed),yi(e.seed*991+(t.ly||0)),[])),n={skin:l.bake(o.skin,a,e.seed,256,c),lk:a},this.sk.set(i,n),this.sk.size>26){let[h,u]=this.sk.entries().next().value;u.skin.dispose(),this.sk.delete(h)}}let r=n.lk;return{skin:n.skin.texture,ink:r.ink,pith:r.pith,zest:r.zest,glow:r.glow,noise:this.g.noise,curl:.4,th:.05}}pageArt(t,e,i,n,r=.1,o=.07){let a=Math.round(n*(1-o)),l=this.press.print(t,this.skinFor(t,e),i,a,r,e.dark?"#05060f":e.inside?"#c9794f":e.sky2);if(!o)return l;let c=document.createElement("canvas");return c.width=i,c.height=n,c.getContext("2d").drawImage(l.canvas,0,0),{canvas:c,path:l.path.map(([h,u])=>[h,u*a/n])}}async savePicture(t,e){let r=document.createElement("canvas");r.width=1080,r.height=1350;let o=r.getContext("2d"),a=e.dark?"#15172e":e.inside?"#f7b98a":e.sky,l=e.dark?"#1f2244":e.inside?"#f2a474":e.sky2;o.fillStyle=a,o.fillRect(0,0,1080,1350),o.fillStyle=l;for(let d=0;d<26;d++){o.beginPath(),o.moveTo(1080/2,1350*.44);let f=d/26*6.2832;o.lineTo(1080/2+Math.cos(f)*1600,1350*.44+Math.sin(f)*1600),o.lineTo(1080/2+Math.cos(f+.12)*1600,1350*.44+Math.sin(f+.12)*1600),o.fill()}o.drawImage(this.pageArt(t,e,1080,1130,.1,0).canvas,0,0),o.fillStyle="#fff3d6",o.strokeStyle=e.dark?"#171433":e.ink,o.lineWidth=9,o.beginPath(),o.roundRect(60,1090,960,200,34),o.fill(),o.stroke(),o.textAlign="center",o.fillStyle=o.strokeStyle,o.font="78px Shrikhand, serif",o.fillText(e.name,1080/2,1186,880),o.font="600 42px Sofia, sans-serif",o.fillText((t.whole?"In one ribbon, ":"")+$r(t.len)+(t.whole?"":" long")+"  \xB7  Pith",1080/2,1250);let c=await new Promise(d=>r.toBlob(d,"image/png")),h=new File([c],"pith-"+e.name.toLowerCase().replace(/[^a-z]+/g,"-")+".png",{type:"image/png"});this.lastPic=h;try{if(this.touch&&navigator.canShare&&navigator.canShare({files:[h]})){await navigator.share({files:[h]});return}}catch(d){if(d.name==="AbortError")return}let u=document.createElement("a");u.href=URL.createObjectURL(c),u.download=h.name,u.click(),setTimeout(()=>URL.revokeObjectURL(u.href),4e3)}tick(t){if(this.t+=t,this.q){for(let e=0;e<this.q.length;e++)if((this.q[e].t-=t)<=0){let i=this.q.splice(e--,1)[0].f;i()}}if(this.audio.vt!==null?this.audio.tick():this.audio.mute(),!this.paused){if(this.mode==="play"&&this.st){let e=this.st;if(this.steer(t),this.first&&this.hint(t),e.update(t),this.watch(t),this.st!==e)return;this.calm&&(e.shake=0);let i=this.audio;if(i.mode==="peel"){let r=e.fin?1:1-e.remaining();i.level+=(r-i.level)*(1-Math.exp(-t*2)),!e.cut.active&&!e.rel&&(i.gate=1)}let n=e.cut.active&&e.ptr.on;n!==this.cc&&(this.cc=n,this.cv.classList.toggle("cut",n)),this.blind||e.render(this.r)}else if(this.mode==="hub"&&this.hub){let e=this.hub;e.zooming&&(e.zoom=Math.min(1,e.zoom+t*1.5)),e.later>0&&(e.later-=t)<=0&&(e.focus(e.laterTo),this.audio.fanfare(!1)),e.update(t),this.blind||e.render(this.r),this.ui.labels(e)}}}},R_=window.pith=new Pc;Kr&&(window.PithRobot=al,window.PithWind=Yr,window.PithBy=Un,window.PithSongs=xs);})();
