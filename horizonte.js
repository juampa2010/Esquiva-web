(()=>{var uu="160";var Mm=0,xf=1,Em=2;var ep=1,Sm=2,ns=3,As=0,on=1,bn=2;var zi=0,Zr=1,Bn=2,yf=3,_f=4,bm=5,Qs=100,Tm=101,wm=102,vf=103,Mf=104,Am=200,Rm=201,Cm=202,Pm=203,_h=204,vh=205,Im=206,Lm=207,Dm=208,Nm=209,Um=210,Om=211,Fm=212,Bm=213,zm=214,Hm=0,km=1,Gm=2,fl=3,Vm=4,Wm=5,Xm=6,qm=7,tp=0,Ym=1,Zm=2,Ts=0,fu=1,du=2,pu=3,io=4,Jm=5,mu=6;var np=300,Kr=301,Qr=302,Mh=303,Eh=304,Yl=306,sr=1e3,yi=1001,Sh=1002,Ln=1003,Ef=1004;var Fc=1005;var ii=1006,$m=1007;var Ha=1008;var ws=1009,Km=1010,Qm=1011,gu=1012,ip=1013,Ss=1014,bs=1015,vi=1016,sp=1017,rp=1018,tr=1020,jm=1021,_i=1023,e0=1024,t0=1025,nr=1026,jr=1027,n0=1028,ap=1029,i0=1030,op=1031,lp=1033,Bc=33776,zc=33777,Hc=33778,kc=33779,Sf=35840,bf=35841,Tf=35842,wf=35843,cp=36196,Af=37492,Rf=37496,Cf=37808,Pf=37809,If=37810,Lf=37811,Df=37812,Nf=37813,Uf=37814,Of=37815,Ff=37816,Bf=37817,zf=37818,Hf=37819,kf=37820,Gf=37821,Gc=36492,Vf=36494,Wf=36495,s0=36283,Xf=36284,qf=36285,Yf=36286;var dl=2300,pl=2301,Vc=2302,Zf=2400,Jf=2401,$f=2402;var hp=3e3,ir=3001,r0=3200,a0=3201,up=0,o0=1,si="",$t="srgb",rs="srgb-linear",xu="display-p3",Zl="display-p3-linear",ml="linear",Ct="srgb",gl="rec709",xl="p3";var Tr=7680;var Kf=519,l0=512,c0=513,h0=514,fp=515,u0=516,f0=517,d0=518,p0=519,bh=35044,Jl=35048;var Qf="300 es",Th=1035,ss=2e3,yl=2001,Rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=1234567,Da=Math.PI/180,ka=180/Math.PI;function Hi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function jt(n,e,t){return Math.max(e,Math.min(t,n))}function yu(n,e){return(n%e+e)%e}function m0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function g0(n,e,t){return n!==e?(t-n)/(e-n):0}function Na(n,e,t){return(1-t)*n+t*e}function x0(n,e,t,i){return Na(n,e,1-Math.exp(-t*i))}function y0(n,e=1){return e-Math.abs(yu(n,e*2)-e)}function _0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function v0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function M0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function E0(n,e){return n+Math.random()*(e-n)}function S0(n){return n*(.5-Math.random())}function b0(n){n!==void 0&&(jf=n);let e=jf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T0(n){return n*Da}function w0(n){return n*ka}function wh(n){return(n&n-1)===0&&n!==0}function A0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _l(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function R0(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),h=s((e+i)/2),f=a((e+i)/2),c=s((e-i)/2),u=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*f,l*c,l*u,o*h);break;case"YZY":n.set(l*u,o*f,l*c,o*h);break;case"ZXZ":n.set(l*c,l*u,o*f,o*h);break;case"XZX":n.set(o*f,l*g,l*p,o*h);break;case"YXY":n.set(l*p,o*f,l*g,o*h);break;case"ZYZ":n.set(l*g,l*p,o*f,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Bi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var so={DEG2RAD:Da,RAD2DEG:ka,generateUUID:Hi,clamp:jt,euclideanModulo:yu,mapLinear:m0,inverseLerp:g0,lerp:Na,damp:x0,pingpong:y0,smoothstep:_0,smootherstep:v0,randInt:M0,randFloat:E0,randFloatSpread:S0,seededRandom:b0,degToRad:T0,radToDeg:w0,isPowerOfTwo:wh,ceilPowerOfTwo:A0,floorPowerOfTwo:_l,setQuaternionFromProperEuler:R0,normalize:Rt,denormalize:Bi},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class n{constructor(e,t,i,r,s,a,o,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h)}set(e,t,i,r,s,a,o,l,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],f=i[4],c=i[7],u=i[2],p=i[5],g=i[8],x=r[0],m=r[3],d=r[6],v=r[1],y=r[4],b=r[7],I=r[2],A=r[5],C=r[8];return s[0]=a*x+o*v+l*I,s[3]=a*m+o*y+l*A,s[6]=a*d+o*b+l*C,s[1]=h*x+f*v+c*I,s[4]=h*m+f*y+c*A,s[7]=h*d+f*b+c*C,s[2]=u*x+p*v+g*I,s[5]=u*m+p*y+g*A,s[8]=u*d+p*b+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-i*s*f+i*o*l+r*s*h-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],c=f*a-o*h,u=o*l-f*s,p=h*s-a*l,g=t*c+i*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=c*x,e[1]=(r*h-f*i)*x,e[2]=(o*i-r*a)*x,e[3]=u*x,e[4]=(f*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-h*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-r*h,r*l,-r*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new ht;function dp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function C0(){let n=vl("canvas");return n.style.display="block",n}var ed={};function Ua(n){n in ed||(ed[n]=!0,console.warn(n))}var td=new ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nd=new ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),No={[rs]:{transfer:ml,primaries:gl,toReference:n=>n,fromReference:n=>n},[$t]:{transfer:Ct,primaries:gl,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Zl]:{transfer:ml,primaries:xl,toReference:n=>n.applyMatrix3(nd),fromReference:n=>n.applyMatrix3(td)},[xu]:{transfer:Ct,primaries:xl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(nd),fromReference:n=>n.applyMatrix3(td).convertLinearToSRGB()}},P0=new Set([rs,Zl]),Tt={enabled:!0,_workingColorSpace:rs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!P0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=No[e].toReference,r=No[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return No[n].primaries},getTransfer:function(n){return n===si?ml:No[n].transfer}};function Jr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wr,Ml=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wr===void 0&&(wr=vl("canvas")),wr.width=e.width,wr.height=e.height;let i=wr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=wr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=vl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Jr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Jr(t[i]/255)*255):t[i]=Jr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},I0=0,El=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Hi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(qc(r[a].image)):s.push(qc(r[a]))}else s=qc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function qc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ml.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var L0=0,ri=class n extends Rs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=yi,r=yi,s=ii,a=Ha,o=_i,l=ws,h=n.DEFAULT_ANISOTROPY,f=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Hi(),this.name="",this.source=new El(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(Ua("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===ir?$t:si),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==np)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case Sh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case Sh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ua("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===$t?ir:hp}set encoding(e){Ua("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ir?$t:si}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=np;ri.DEFAULT_ANISOTROPY=1;var zt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,h=l[0],f=l[4],c=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(c-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(c+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(h+1)/2,b=(p+1)/2,I=(d+1)/2,A=(f+u)/4,C=(c+x)/4,H=(g+m)/4;return y>b&&y>I?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=A/i,s=C/i):b>I?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=A/r,s=H/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=C/s,r=H/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(c-x)*(c-x)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(c-x)/v,this.z=(u-f)/v,this.w=Math.acos((h+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ah=class extends Rs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(Ua("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ir?$t:si),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new ri(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new El(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Ah{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sl=class extends ri{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rh=class extends ri{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],h=i[r+1],f=i[r+2],c=i[r+3],u=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=f,e[t+3]=c;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(c!==x||l!==u||h!==p||f!==g){let m=1-o,d=l*u+h*p+f*g+c*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let I=Math.sqrt(y),A=Math.atan2(I,d*v);m=Math.sin(m*A)/I,o=Math.sin(o*A)/I}let b=o*v;if(l=l*m+u*b,h=h*m+p*b,f=f*m+g*b,c=c*m+x*b,m===1-o){let I=1/Math.sqrt(l*l+h*h+f*f+c*c);l*=I,h*=I,f*=I,c*=I}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],h=i[r+2],f=i[r+3],c=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+f*c+l*p-h*u,e[t+1]=l*g+f*u+h*c-o*p,e[t+2]=h*g+f*p+o*u-l*c,e[t+3]=f*g-o*c-l*u-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),f=o(r/2),c=o(s/2),u=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*f*c+h*p*g,this._y=h*p*c-u*f*g,this._z=h*f*g+u*p*c,this._w=h*f*c-u*p*g;break;case"YXZ":this._x=u*f*c+h*p*g,this._y=h*p*c-u*f*g,this._z=h*f*g-u*p*c,this._w=h*f*c+u*p*g;break;case"ZXY":this._x=u*f*c-h*p*g,this._y=h*p*c+u*f*g,this._z=h*f*g+u*p*c,this._w=h*f*c-u*p*g;break;case"ZYX":this._x=u*f*c-h*p*g,this._y=h*p*c+u*f*g,this._z=h*f*g-u*p*c,this._w=h*f*c+u*p*g;break;case"YZX":this._x=u*f*c+h*p*g,this._y=h*p*c+u*f*g,this._z=h*f*g-u*p*c,this._w=h*f*c-u*p*g;break;case"XZY":this._x=u*f*c-h*p*g,this._y=h*p*c-u*f*g,this._z=h*f*g+u*p*c,this._w=h*f*c+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],f=t[6],c=t[10],u=i+o+c;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-h)*p,this._z=(a-r)*p}else if(i>o&&i>c){let p=2*Math.sqrt(1+i-o-c);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+h)/p}else if(o>c){let p=2*Math.sqrt(1+o-i-c);this._w=(s-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+c-i-o);this._w=(a-r)/p,this._x=(s+h)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,f=t._w;return this._x=i*f+a*o+r*h-s*l,this._y=r*f+a*l+s*o-i*h,this._z=s*f+a*h+i*l-r*o,this._w=a*f-i*o-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let h=Math.sqrt(l),f=Math.atan2(h,o),c=Math.sin((1-t)*f)/h,u=Math.sin(t*f)/h;return this._w=a*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=s*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*r-o*i),f=2*(o*t-s*r),c=2*(s*i-a*t);return this.x=t+l*h+a*c-o*f,this.y=i+l*f+o*h-s*c,this.z=r+l*c+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new L,id=new Cs,rr=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(s,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uo.copy(i.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ta),Oo.subVectors(this.max,Ta),Ar.subVectors(e.a,Ta),Rr.subVectors(e.b,Ta),Cr.subVectors(e.c,Ta),ys.subVectors(Rr,Ar),_s.subVectors(Cr,Rr),Ys.subVectors(Ar,Cr);let t=[0,-ys.z,ys.y,0,-_s.z,_s.y,0,-Ys.z,Ys.y,ys.z,0,-ys.x,_s.z,0,-_s.x,Ys.z,0,-Ys.x,-ys.y,ys.x,0,-_s.y,_s.x,0,-Ys.y,Ys.x,0];return!Zc(t,Ar,Rr,Cr,Oo)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,Ar,Rr,Cr,Oo))?!1:(Fo.crossVectors(ys,_s),t=[Fo.x,Fo.y,Fo.z],Zc(t,Ar,Rr,Cr,Oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ki=[new L,new L,new L,new L,new L,new L,new L,new L],mi=new L,Uo=new rr,Ar=new L,Rr=new L,Cr=new L,ys=new L,_s=new L,Ys=new L,Ta=new L,Oo=new L,Fo=new L,Zs=new L;function Zc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Zs.fromArray(n,s);let o=r.x*Math.abs(Zs.x)+r.y*Math.abs(Zs.y)+r.z*Math.abs(Zs.z),l=e.dot(Zs),h=t.dot(Zs),f=i.dot(Zs);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var D0=new rr,wa=new L,Jc=new L,ar=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):D0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(wa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Jc)),this.expandByPoint(wa.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qi=new L,$c=new L,Bo=new L,vs=new L,Kc=new L,zo=new L,Qc=new L,Ga=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$c.copy(e).add(t).multiplyScalar(.5),Bo.copy(t).sub(e).normalize(),vs.copy(this.origin).sub($c);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Bo),o=vs.dot(this.direction),l=-vs.dot(Bo),h=vs.lengthSq(),f=Math.abs(1-a*a),c,u,p,g;if(f>0)if(c=a*l-o,u=a*o-l,g=s*f,c>=0)if(u>=-g)if(u<=g){let x=1/f;c*=x,u*=x,p=c*(c+a*u+2*o)+u*(a*c+u+2*l)+h}else u=s,c=Math.max(0,-(a*u+o)),p=-c*c+u*(u+2*l)+h;else u=-s,c=Math.max(0,-(a*u+o)),p=-c*c+u*(u+2*l)+h;else u<=-g?(c=Math.max(0,-(-a*s+o)),u=c>0?-s:Math.min(Math.max(-s,-l),s),p=-c*c+u*(u+2*l)+h):u<=g?(c=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+h):(c=Math.max(0,-(a*s+o)),u=c>0?s:Math.min(Math.max(-s,-l),s),p=-c*c+u*(u+2*l)+h);else u=a>0?-s:s,c=Math.max(0,-(a*u+o)),p=-c*c+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy($c).addScaledVector(Bo,u),p}intersectSphere(e,t){Qi.subVectors(e.center,this.origin);let i=Qi.dot(this.direction),r=Qi.dot(Qi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,h=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),c>=0?(o=(e.min.z-u.z)*c,l=(e.max.z-u.z)*c):(o=(e.max.z-u.z)*c,l=(e.min.z-u.z)*c),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,i,r,s){Kc.subVectors(t,e),zo.subVectors(i,e),Qc.crossVectors(Kc,zo);let a=this.direction.dot(Qc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vs.subVectors(this.origin,e);let l=o*this.direction.dot(zo.crossVectors(vs,zo));if(l<0)return null;let h=o*this.direction.dot(Kc.cross(vs));if(h<0||l+h>a)return null;let f=-o*vs.dot(Qc);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class n{constructor(e,t,i,r,s,a,o,l,h,f,c,u,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h,f,c,u,p,g,x,m)}set(e,t,i,r,s,a,o,l,h,f,c,u,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=h,d[6]=f,d[10]=c,d[14]=u,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Pr.setFromMatrixColumn(e,0).length(),s=1/Pr.setFromMatrixColumn(e,1).length(),a=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),h=Math.sin(r),f=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){let u=a*f,p=a*c,g=o*f,x=o*c;t[0]=l*f,t[4]=-l*c,t[8]=h,t[1]=p+g*h,t[5]=u-x*h,t[9]=-o*l,t[2]=x-u*h,t[6]=g+p*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*c,g=h*f,x=h*c;t[0]=u+x*o,t[4]=g*o-p,t[8]=a*h,t[1]=a*c,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*c,g=h*f,x=h*c;t[0]=u-x*o,t[4]=-a*c,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=x-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*c,g=o*f,x=o*c;t[0]=l*f,t[4]=g*h-p,t[8]=u*h+x,t[1]=l*c,t[5]=x*h+u,t[9]=p*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*h,g=o*l,x=o*h;t[0]=l*f,t[4]=x-u*c,t[8]=g*c+p,t[1]=c,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=p*c+g,t[10]=u-x*c}else if(e.order==="XZY"){let u=a*l,p=a*h,g=o*l,x=o*h;t[0]=l*f,t[4]=-c,t[8]=h*f,t[1]=u*c+x,t[5]=a*f,t[9]=p*c-g,t[2]=g*c-p,t[6]=o*f,t[10]=x*c+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(N0,e,U0)}lookAt(e,t,i){let r=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Ms.crossVectors(i,Xn),Ms.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Ms.crossVectors(i,Xn)),Ms.normalize(),Ho.crossVectors(Xn,Ms),r[0]=Ms.x,r[4]=Ho.x,r[8]=Xn.x,r[1]=Ms.y,r[5]=Ho.y,r[9]=Xn.y,r[2]=Ms.z,r[6]=Ho.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],f=i[1],c=i[5],u=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],v=i[3],y=i[7],b=i[11],I=i[15],A=r[0],C=r[4],H=r[8],M=r[12],S=r[1],U=r[5],k=r[9],Z=r[13],D=r[2],z=r[6],V=r[10],te=r[14],se=r[3],ne=r[7],ce=r[11],le=r[15];return s[0]=a*A+o*S+l*D+h*se,s[4]=a*C+o*U+l*z+h*ne,s[8]=a*H+o*k+l*V+h*ce,s[12]=a*M+o*Z+l*te+h*le,s[1]=f*A+c*S+u*D+p*se,s[5]=f*C+c*U+u*z+p*ne,s[9]=f*H+c*k+u*V+p*ce,s[13]=f*M+c*Z+u*te+p*le,s[2]=g*A+x*S+m*D+d*se,s[6]=g*C+x*U+m*z+d*ne,s[10]=g*H+x*k+m*V+d*ce,s[14]=g*M+x*Z+m*te+d*le,s[3]=v*A+y*S+b*D+I*se,s[7]=v*C+y*U+b*z+I*ne,s[11]=v*H+y*k+b*V+I*ce,s[15]=v*M+y*Z+b*te+I*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],f=e[2],c=e[6],u=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*l*c-r*h*c-s*o*u+i*h*u+r*o*p-i*l*p)+x*(+t*l*p-t*h*u+s*a*u-r*a*p+r*h*f-s*l*f)+m*(+t*h*c-t*o*p-s*a*c+i*a*p+s*o*f-i*h*f)+d*(-r*o*f-t*l*c+t*o*u+r*a*c-i*a*u+i*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],c=e[9],u=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=c*m*h-x*u*h+x*l*p-o*m*p-c*l*d+o*u*d,y=g*u*h-f*m*h-g*l*p+a*m*p+f*l*d-a*u*d,b=f*x*h-g*c*h+g*o*p-a*x*p-f*o*d+a*c*d,I=g*c*l-f*x*l-g*o*u+a*x*u+f*o*m-a*c*m,A=t*v+i*y+r*b+s*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=v*C,e[1]=(x*u*s-c*m*s-x*r*p+i*m*p+c*r*d-i*u*d)*C,e[2]=(o*m*s-x*l*s+x*r*h-i*m*h-o*r*d+i*l*d)*C,e[3]=(c*l*s-o*u*s-c*r*h+i*u*h+o*r*p-i*l*p)*C,e[4]=y*C,e[5]=(f*m*s-g*u*s+g*r*p-t*m*p-f*r*d+t*u*d)*C,e[6]=(g*l*s-a*m*s-g*r*h+t*m*h+a*r*d-t*l*d)*C,e[7]=(a*u*s-f*l*s+f*r*h-t*u*h-a*r*p+t*l*p)*C,e[8]=b*C,e[9]=(g*c*s-f*x*s-g*i*p+t*x*p+f*i*d-t*c*d)*C,e[10]=(a*x*s-g*o*s+g*i*h-t*x*h-a*i*d+t*o*d)*C,e[11]=(f*o*s-a*c*s-f*i*h+t*c*h+a*i*p-t*o*p)*C,e[12]=I*C,e[13]=(f*x*r-g*c*r+g*i*u-t*x*u-f*i*m+t*c*m)*C,e[14]=(g*o*r-a*x*r-g*i*l+t*x*l+a*i*m-t*o*m)*C,e[15]=(a*c*r-f*o*r+f*i*l-t*c*l-a*i*u+t*o*u)*C,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,h=s*a,f=s*o;return this.set(h*a+i,h*o-r*l,h*l+r*o,0,h*o+r*l,f*o+i,f*l-r*a,0,h*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,f=a+a,c=o+o,u=s*h,p=s*f,g=s*c,x=a*f,m=a*c,d=o*c,v=l*h,y=l*f,b=l*c,I=i.x,A=i.y,C=i.z;return r[0]=(1-(x+d))*I,r[1]=(p+b)*I,r[2]=(g-y)*I,r[3]=0,r[4]=(p-b)*A,r[5]=(1-(u+d))*A,r[6]=(m+v)*A,r[7]=0,r[8]=(g+y)*C,r[9]=(m-v)*C,r[10]=(1-(u+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Pr.set(r[0],r[1],r[2]).length(),a=Pr.set(r[4],r[5],r[6]).length(),o=Pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],gi.copy(this);let h=1/s,f=1/a,c=1/o;return gi.elements[0]*=h,gi.elements[1]*=h,gi.elements[2]*=h,gi.elements[4]*=f,gi.elements[5]*=f,gi.elements[6]*=f,gi.elements[8]*=c,gi.elements[9]*=c,gi.elements[10]*=c,t.setFromRotationMatrix(gi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=ss){let l=this.elements,h=2*s/(t-e),f=2*s/(i-r),c=(t+e)/(t-e),u=(i+r)/(i-r),p,g;if(o===ss)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===yl)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=ss){let l=this.elements,h=1/(t-e),f=1/(i-r),c=1/(a-s),u=(t+e)*h,p=(i+r)*f,g,x;if(o===ss)g=(a+s)*c,x=-2*c;else if(o===yl)g=s*c,x=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Pr=new L,gi=new Wt,N0=new L(0,0,0),U0=new L(1,1,1),Ms=new L,Ho=new L,Xn=new L,sd=new Wt,rd=new Cs,bl=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],h=r[5],f=r[9],c=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rd.setFromEuler(this),this.setFromQuaternion(rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bl.DEFAULT_ORDER="XYZ";var Tl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},O0=0,ad=new L,Ir=new Cs,ji=new Wt,ko=new L,Aa=new L,F0=new L,B0=new Cs,od=new L(1,0,0),ld=new L(0,1,0),cd=new L(0,0,1),z0={type:"added"},H0={type:"removed"},ln=class n extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new bl,i=new Cs,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Wt},normalMatrix:{value:new ht}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(od,e)}rotateY(e){return this.rotateOnAxis(ld,e)}rotateZ(e){return this.rotateOnAxis(cd,e)}translateOnAxis(e,t){return ad.copy(e).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(od,e)}translateY(e){return this.translateOnAxis(ld,e)}translateZ(e){return this.translateOnAxis(cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ko.copy(e):ko.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Aa,ko,this.up):ji.lookAt(ko,Aa,this.up),this.quaternion.setFromRotationMatrix(ji),r&&(ji.extractRotation(r.matrixWorld),Ir.setFromRotationMatrix(ji),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(z0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,F0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,B0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let c=l[h];s(e.shapes,c)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),f=a(e.images),c=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),c.length>0&&(i.shapes=c),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ln.DEFAULT_UP=new L(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new L,es=new L,jc=new L,ts=new L,Lr=new L,Dr=new L,hd=new L,eh=new L,th=new L,nh=new L,Go=!1,er=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),xi.subVectors(e,t),r.cross(xi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){xi.subVectors(r,t),es.subVectors(i,t),jc.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(es),l=xi.dot(jc),h=es.dot(es),f=es.dot(jc),c=a*h-o*o;if(c===0)return s.set(0,0,0),null;let u=1/c,p=(h*l-o*f)*u,g=(a*f-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getUV(e,t,i,r,s,a,o,l){return Go===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Go=!0),this.getInterpolation(e,t,i,r,s,a,o,l)}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static isFrontFacing(e,t,i,r){return xi.subVectors(i,t),es.subVectors(e,t),xi.cross(es).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),xi.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return Go===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Go=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Lr.subVectors(r,i),Dr.subVectors(s,i),eh.subVectors(e,i);let l=Lr.dot(eh),h=Dr.dot(eh);if(l<=0&&h<=0)return t.copy(i);th.subVectors(e,r);let f=Lr.dot(th),c=Dr.dot(th);if(f>=0&&c<=f)return t.copy(r);let u=l*c-f*h;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(Lr,a);nh.subVectors(e,s);let p=Lr.dot(nh),g=Dr.dot(nh);if(g>=0&&p<=g)return t.copy(s);let x=p*h-l*g;if(x<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(Dr,o);let m=f*g-p*c;if(m<=0&&c-f>=0&&p-g>=0)return hd.subVectors(s,r),o=(c-f)/(c-f+(p-g)),t.copy(r).addScaledVector(hd,o);let d=1/(m+x+u);return a=x*d,o=u*d,t.copy(i).addScaledVector(Lr,a).addScaledVector(Dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function ih(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Tt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Tt.workingColorSpace){if(e=yu(e,1),t=jt(t,0,1),i=jt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ih(a,s,e+1/3),this.g=ih(a,s,e),this.b=ih(a,s,e-1/3)}return Tt.toWorkingColorSpace(this,r),this}setStyle(e,t=$t){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let i=pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}copyLinearToSRGB(e){return this.r=Xc(e.r),this.g=Xc(e.g),this.b=Xc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Tt.fromWorkingColorSpace(En.copy(this),e),Math.round(jt(En.r*255,0,255))*65536+Math.round(jt(En.g*255,0,255))*256+Math.round(jt(En.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.fromWorkingColorSpace(En.copy(this),t);let i=En.r,r=En.g,s=En.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,h,f=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=f<=.5?c/(a+o):c/(2-a-o),a){case i:l=(r-s)/c+(r<s?6:0);break;case r:l=(s-i)/c+2;break;case s:l=(i-r)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=$t){Tt.fromWorkingColorSpace(En.copy(this),e);let t=En.r,i=En.g,r=En.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Es),this.setHSL(Es.h+e,Es.s+t,Es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Es),e.getHSL(Vo);let i=Na(Es.h,Vo.h,t),r=Na(Es.s,Vo.s,t),s=Na(Es.l,Vo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ue;Ue.NAMES=pp;var k0=0,ki=class extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Zr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=vh,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=fl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zr&&(i.blending=this.blending),this.side!==As&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_h&&(i.blendSrc=this.blendSrc),this.blendDst!==vh&&(i.blendDst=this.blendDst),this.blendEquation!==Qs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ot=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=tp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new L,Wo=new oe,Nt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=bs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wo.fromBufferAttribute(this,t),Wo.applyMatrix3(e),this.setXY(t,Wo.x,Wo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),r=Rt(r,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bh&&(e.usage=this.usage),e}};var wl=class extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Al=class extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var G0=0,ni=new Wt,sh=new ln,Nr=new L,qn=new rr,Ra=new rr,an=new L,Ot=class n extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dp(e)?Al:wl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ht().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ut(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(qn.min,Ra.min),qn.expandByPoint(an),an.addVectors(qn.max,Ra.max),qn.expandByPoint(an)):(qn.expandByPoint(Ra.min),qn.expandByPoint(Ra.max))}qn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)an.fromBufferAttribute(o,h),l&&(Nr.fromBufferAttribute(e,h),an.add(Nr)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,r=t.position.array,s=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,h=[],f=[];for(let S=0;S<o;S++)h[S]=new L,f[S]=new L;let c=new L,u=new L,p=new L,g=new oe,x=new oe,m=new oe,d=new L,v=new L;function y(S,U,k){c.fromArray(r,S*3),u.fromArray(r,U*3),p.fromArray(r,k*3),g.fromArray(a,S*2),x.fromArray(a,U*2),m.fromArray(a,k*2),u.sub(c),p.sub(c),x.sub(g),m.sub(g);let Z=1/(x.x*m.y-m.x*x.y);isFinite(Z)&&(d.copy(u).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(Z),v.copy(p).multiplyScalar(x.x).addScaledVector(u,-m.x).multiplyScalar(Z),h[S].add(d),h[U].add(d),h[k].add(d),f[S].add(v),f[U].add(v),f[k].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let S=0,U=b.length;S<U;++S){let k=b[S],Z=k.start,D=k.count;for(let z=Z,V=Z+D;z<V;z+=3)y(i[z+0],i[z+1],i[z+2])}let I=new L,A=new L,C=new L,H=new L;function M(S){C.fromArray(s,S*3),H.copy(C);let U=h[S];I.copy(U),I.sub(C.multiplyScalar(C.dot(U))).normalize(),A.crossVectors(H,U);let Z=A.dot(f[S])<0?-1:1;l[S*4]=I.x,l[S*4+1]=I.y,l[S*4+2]=I.z,l[S*4+3]=Z}for(let S=0,U=b.length;S<U;++S){let k=b[S],Z=k.start,D=k.count;for(let z=Z,V=Z+D;z<V;z+=3)M(i[z+0]),M(i[z+1]),M(i[z+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new L,s=new L,a=new L,o=new L,l=new L,h=new L,f=new L,c=new L;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),f.subVectors(a,s),c.subVectors(r,s),f.cross(c),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),o.add(f),l.add(f),h.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),c.subVectors(r,s),f.cross(c),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let h=o.array,f=o.itemSize,c=o.normalized,u=new h.constructor(l.length*f),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*f;for(let d=0;d<f;d++)u[g++]=h[p++]}return new Nt(u,f,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],h=e(l,i);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let f=0,c=h.length;f<c;f++){let u=h[f],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let c=0,u=h.length;c<u;c++){let p=h[c];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],c=s[h];for(let u=0,p=c.length;u<p;u++)f.push(c[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ud=new Wt,Js=new Ga,Xo=new ar,fd=new L,Ur=new L,Or=new L,Fr=new L,rh=new L,qo=new L,Yo=new oe,Zo=new oe,Jo=new oe,dd=new L,pd=new L,md=new L,$o=new L,Ko=new L,j=class extends ln{constructor(e=new Ot,t=new ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){qo.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let f=o[l],c=s[l];f!==0&&(rh.fromBufferAttribute(c,e),a?qo.addScaledVector(rh,f):qo.addScaledVector(rh.sub(t),f))}t.add(qo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(s),Js.copy(e.ray).recast(e.near),!(Xo.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Xo,fd)===null||Js.origin.distanceToSquared(fd)>(e.far-e.near)**2))&&(ud.copy(s).invert(),Js.copy(e.ray).applyMatrix4(ud),!(i.boundingBox!==null&&Js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Js)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,c=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,I=y;b<I;b+=3){let A=o.getX(b),C=o.getX(b+1),H=o.getX(b+2);r=Qo(this,d,e,i,h,f,c,A,C,H),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);r=Qo(this,a,e,i,h,f,c,v,y,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,I=y;b<I;b+=3){let A=b,C=b+1,H=b+2;r=Qo(this,d,e,i,h,f,c,A,C,H),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=m,y=m+1,b=m+2;r=Qo(this,a,e,i,h,f,c,v,y,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function V0(n,e,t,i,r,s,a,o){let l;if(e.side===on?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===As,o),l===null)return null;Ko.copy(o),Ko.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Ko);return h<t.near||h>t.far?null:{distance:h,point:Ko.clone(),object:n}}function Qo(n,e,t,i,r,s,a,o,l,h){n.getVertexPosition(o,Ur),n.getVertexPosition(l,Or),n.getVertexPosition(h,Fr);let f=V0(n,e,t,i,Ur,Or,Fr,$o);if(f){r&&(Yo.fromBufferAttribute(r,o),Zo.fromBufferAttribute(r,l),Jo.fromBufferAttribute(r,h),f.uv=er.getInterpolation($o,Ur,Or,Fr,Yo,Zo,Jo,new oe)),s&&(Yo.fromBufferAttribute(s,o),Zo.fromBufferAttribute(s,l),Jo.fromBufferAttribute(s,h),f.uv1=er.getInterpolation($o,Ur,Or,Fr,Yo,Zo,Jo,new oe),f.uv2=f.uv1),a&&(dd.fromBufferAttribute(a,o),pd.fromBufferAttribute(a,l),md.fromBufferAttribute(a,h),f.normal=er.getInterpolation($o,Ur,Or,Fr,dd,pd,md,new L),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new L,materialIndex:0};er.getNormal(Ur,Or,Fr,c.normal),f.face=c}return f}var Tn=class n extends Ot{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],f=[],c=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(c,2));function g(x,m,d,v,y,b,I,A,C,H,M){let S=b/C,U=I/H,k=b/2,Z=I/2,D=A/2,z=C+1,V=H+1,te=0,se=0,ne=new L;for(let ce=0;ce<V;ce++){let le=ce*U-Z;for(let Se=0;Se<z;Se++){let K=Se*S-k;ne[x]=K*v,ne[m]=le*y,ne[d]=D,h.push(ne.x,ne.y,ne.z),ne[x]=0,ne[m]=0,ne[d]=A>0?1:-1,f.push(ne.x,ne.y,ne.z),c.push(Se/C),c.push(1-ce/H),te+=1}}for(let ce=0;ce<H;ce++)for(let le=0;le<C;le++){let Se=u+le+z*ce,K=u+le+z*(ce+1),he=u+(le+1)+z*(ce+1),Re=u+(le+1)+z*ce;l.push(Se,K,Re),l.push(K,he,Re),se+=6}o.addGroup(p,se,M),p+=se,u+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ea(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function In(n){let e={};for(let t=0;t<n.length;t++){let i=ea(n[t]);for(let r in i)e[r]=i[r]}return e}function W0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function mp(n){return n.getRenderTarget()===null?n.outputColorSpace:Tt.workingColorSpace}var Ds={clone:ea,merge:In},X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ea(e.uniforms),this.uniformsGroups=W0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Rl=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=ss}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Sn=class extends Rl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Da*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/h,r*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Br=-90,zr=1,Ch=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sn(Br,zr,e,t);r.layers=this.layers,this.add(r);let s=new Sn(Br,zr,e,t);s.layers=this.layers,this.add(s);let a=new Sn(Br,zr,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Br,zr,e,t);o.layers=this.layers,this.add(o);let l=new Sn(Br,zr,e,t);l.layers=this.layers,this.add(l);let h=new Sn(Br,zr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let h of t)this.remove(h);if(e===ss)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,f]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(c,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Cl=class extends ri{constructor(e,t,i,r,s,a,o,l,h,f){e=e!==void 0?e:[],t=t!==void 0?t:Kr,super(e,t,i,r,s,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ph=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(Ua("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ir?$t:si),this.texture=new Cl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ii}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tn(5,5,5),s=new Kt({name:"CubemapFromEquirect",uniforms:ea(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:zi});s.uniforms.tEquirect.value=t;let a=new j(r,s),o=t.minFilter;return t.minFilter===Ha&&(t.minFilter=ii),new Ch(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},ah=new L,Y0=new L,Z0=new ht,is=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ah.subVectors(i,t).cross(Y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ah),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Z0.getNormalMatrix(e),r=this.coplanarPoint(ah).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new ar,jo=new L,Va=class{constructor(e=new is,t=new is,i=new is,r=new is,s=new is,a=new is){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ss){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],h=r[4],f=r[5],c=r[6],u=r[7],p=r[8],g=r[9],x=r[10],m=r[11],d=r[12],v=r[13],y=r[14],b=r[15];if(i[0].setComponents(l-s,u-h,m-p,b-d).normalize(),i[1].setComponents(l+s,u+h,m+p,b+d).normalize(),i[2].setComponents(l+a,u+f,m+g,b+v).normalize(),i[3].setComponents(l-a,u-f,m-g,b-v).normalize(),i[4].setComponents(l-o,u-c,m-x,b-y).normalize(),t===ss)i[5].setComponents(l+o,u+c,m+x,b+y).normalize();else if(t===yl)i[5].setComponents(o,c,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){return $s.center.set(0,0,0),$s.radius=.7071067811865476,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(jo.x=r.normal.x>0?e.max.x:e.min.x,jo.y=r.normal.y>0?e.max.y:e.min.y,jo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function J0(n,e){let t=e.isWebGL2,i=new WeakMap;function r(h,f){let c=h.array,u=h.usage,p=c.byteLength,g=n.createBuffer();n.bindBuffer(f,g),n.bufferData(f,c,u),h.onUploadCallback();let x;if(c instanceof Float32Array)x=n.FLOAT;else if(c instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=n.SHORT;else if(c instanceof Uint32Array)x=n.UNSIGNED_INT;else if(c instanceof Int32Array)x=n.INT;else if(c instanceof Int8Array)x=n.BYTE;else if(c instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,f,c){let u=f.array,p=f._updateRange,g=f.updateRanges;if(n.bindBuffer(c,h),p.count===-1&&g.length===0&&n.bufferSubData(c,0,u),g.length!==0){for(let x=0,m=g.length;x<m;x++){let d=g[x];t?n.bufferSubData(c,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count):n.bufferSubData(c,d.start*u.BYTES_PER_ELEMENT,u.subarray(d.start,d.start+d.count))}f.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(c,p.offset*u.BYTES_PER_ELEMENT,u,p.offset,p.count):n.bufferSubData(c,p.offset*u.BYTES_PER_ELEMENT,u.subarray(p.offset,p.offset+p.count)),p.count=-1),f.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=i.get(h);f&&(n.deleteBuffer(f.buffer),i.delete(h))}function l(h,f){if(h.isGLBufferAttribute){let u=i.get(h);(!u||u.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);if(c===void 0)i.set(h,r(h,f));else if(c.version<h.version){if(c.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,h,f),c.version=h.version}}return{get:a,remove:o,update:l}}var Ps=class n extends Ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),h=o+1,f=l+1,c=e/o,u=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<f;d++){let v=d*u-a;for(let y=0;y<h;y++){let b=y*c-s;g.push(b,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let y=v+h*d,b=v+h*(d+1),I=v+1+h*(d+1),A=v+1+h*d;p.push(y,b,A),p.push(b,I,A)}this.setIndex(p),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},$0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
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
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,_g=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,vg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Rg=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fg=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Vg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Jg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,$g=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,nx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ax=`#if defined( USE_POINTS_UV )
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
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,ux=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vx=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$x=`uniform sampler2D t2D;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`#include <common>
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
}`,ny=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,iy=`#define DISTANCE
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
}`,sy=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cy=`#include <common>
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
}`,hy=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,uy=`#define LAMBERT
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
}`,fy=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,dy=`#define MATCAP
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
}`,py=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,my=`#define NORMAL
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
}`,gy=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xy=`#define PHONG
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
}`,yy=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_y=`#define STANDARD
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
}`,vy=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,My=`#define TOON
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
}`,Ey=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Sy=`uniform float size;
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
}`,by=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ty=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,wy=`uniform vec3 color;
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
}`,Ay=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Ry=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,rt={alphahash_fragment:$0,alphahash_pars_fragment:K0,alphamap_fragment:Q0,alphamap_pars_fragment:j0,alphatest_fragment:eg,alphatest_pars_fragment:tg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:ag,beginnormal_vertex:og,bsdfs:lg,iridescence_fragment:cg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:xg,color_vertex:yg,common:_g,cube_uv_reflection_fragment:vg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:Eg,displacementmap_vertex:Sg,emissivemap_fragment:bg,emissivemap_pars_fragment:Tg,colorspace_fragment:wg,colorspace_pars_fragment:Ag,envmap_fragment:Rg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Pg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Vg,envmap_vertex:Lg,fog_vertex:Dg,fog_pars_vertex:Ng,fog_fragment:Ug,fog_pars_fragment:Og,gradientmap_pars_fragment:Fg,lightmap_fragment:Bg,lightmap_pars_fragment:zg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:kg,lights_pars_begin:Gg,lights_toon_fragment:Wg,lights_toon_pars_fragment:Xg,lights_phong_fragment:qg,lights_phong_pars_fragment:Yg,lights_physical_fragment:Zg,lights_physical_pars_fragment:Jg,lights_fragment_begin:$g,lights_fragment_maps:Kg,lights_fragment_end:Qg,logdepthbuf_fragment:jg,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ax,metalnessmap_fragment:ox,metalnessmap_pars_fragment:lx,morphcolor_vertex:cx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:fx,normal_fragment_begin:dx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:xx,normalmap_pars_fragment:yx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:Ex,opaque_fragment:Sx,packing:bx,premultiplied_alpha_fragment:Tx,project_vertex:wx,dithering_fragment:Ax,dithering_pars_fragment:Rx,roughnessmap_fragment:Cx,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Nx,skinbase_vertex:Ux,skinning_pars_vertex:Ox,skinning_vertex:Fx,skinnormal_vertex:Bx,specularmap_fragment:zx,specularmap_pars_fragment:Hx,tonemapping_fragment:kx,tonemapping_pars_fragment:Gx,transmission_fragment:Vx,transmission_pars_fragment:Wx,uv_pars_fragment:Xx,uv_pars_vertex:qx,uv_vertex:Yx,worldpos_vertex:Zx,background_vert:Jx,background_frag:$x,backgroundCube_vert:Kx,backgroundCube_frag:Qx,cube_vert:jx,cube_frag:ey,depth_vert:ty,depth_frag:ny,distanceRGBA_vert:iy,distanceRGBA_frag:sy,equirect_vert:ry,equirect_frag:ay,linedashed_vert:oy,linedashed_frag:ly,meshbasic_vert:cy,meshbasic_frag:hy,meshlambert_vert:uy,meshlambert_frag:fy,meshmatcap_vert:dy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:xy,meshphong_frag:yy,meshphysical_vert:_y,meshphysical_frag:vy,meshtoon_vert:My,meshtoon_frag:Ey,points_vert:Sy,points_frag:by,shadow_vert:Ty,shadow_frag:wy,sprite_vert:Ay,sprite_frag:Ry},Ee={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Fi={basic:{uniforms:In([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:In([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:In([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:In([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:In([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:In([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:In([Ee.points,Ee.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:In([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:In([Ee.common,Ee.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:In([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:In([Ee.sprite,Ee.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:In([Ee.common,Ee.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:In([Ee.lights,Ee.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Fi.physical={uniforms:In([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var el={r:0,b:0,g:0};function Cy(n,e,t,i,r,s,a){let o=new Ue(0),l=s===!0?0:1,h,f,c=null,u=0,p=null;function g(m,d){let v=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?t:e).get(y)),y===null?x(o,l):y&&y.isColor&&(x(y,1),v=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Yl)?(f===void 0&&(f=new j(new Tn(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:ea(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(I,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,f.material.toneMapped=Tt.getTransfer(y.colorSpace)!==Ct,(c!==y||u!==y.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,c=y,u=y.version,p=n.toneMapping),f.layers.enableAll(),m.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new j(new Ps(2,2),new Kt({name:"BackgroundMaterial",uniforms:ea(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=Tt.getTransfer(y.colorSpace)!==Ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||u!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,c=y,u=y.version,p=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function x(m,d){m.getRGB(el,mp(n)),i.buffers.color.setClear(el.r,el.g,el.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(m,d=1){o.set(m),l=d,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:g}}function Py(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=m(null),h=l,f=!1;function c(D,z,V,te,se){let ne=!1;if(a){let ce=x(te,V,z);h!==ce&&(h=ce,p(h.object)),ne=d(D,te,V,se),ne&&v(D,te,V,se)}else{let ce=z.wireframe===!0;(h.geometry!==te.id||h.program!==V.id||h.wireframe!==ce)&&(h.geometry=te.id,h.program=V.id,h.wireframe=ce,ne=!0)}se!==null&&t.update(se,n.ELEMENT_ARRAY_BUFFER),(ne||f)&&(f=!1,H(D,z,V,te),se!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(se).buffer))}function u(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function p(D){return i.isWebGL2?n.bindVertexArray(D):s.bindVertexArrayOES(D)}function g(D){return i.isWebGL2?n.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function x(D,z,V){let te=V.wireframe===!0,se=o[D.id];se===void 0&&(se={},o[D.id]=se);let ne=se[z.id];ne===void 0&&(ne={},se[z.id]=ne);let ce=ne[te];return ce===void 0&&(ce=m(u()),ne[te]=ce),ce}function m(D){let z=[],V=[],te=[];for(let se=0;se<r;se++)z[se]=0,V[se]=0,te[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:V,attributeDivisors:te,object:D,attributes:{},index:null}}function d(D,z,V,te){let se=h.attributes,ne=z.attributes,ce=0,le=V.getAttributes();for(let Se in le)if(le[Se].location>=0){let he=se[Se],Re=ne[Se];if(Re===void 0&&(Se==="instanceMatrix"&&D.instanceMatrix&&(Re=D.instanceMatrix),Se==="instanceColor"&&D.instanceColor&&(Re=D.instanceColor)),he===void 0||he.attribute!==Re||Re&&he.data!==Re.data)return!0;ce++}return h.attributesNum!==ce||h.index!==te}function v(D,z,V,te){let se={},ne=z.attributes,ce=0,le=V.getAttributes();for(let Se in le)if(le[Se].location>=0){let he=ne[Se];he===void 0&&(Se==="instanceMatrix"&&D.instanceMatrix&&(he=D.instanceMatrix),Se==="instanceColor"&&D.instanceColor&&(he=D.instanceColor));let Re={};Re.attribute=he,he&&he.data&&(Re.data=he.data),se[Se]=Re,ce++}h.attributes=se,h.attributesNum=ce,h.index=te}function y(){let D=h.newAttributes;for(let z=0,V=D.length;z<V;z++)D[z]=0}function b(D){I(D,0)}function I(D,z){let V=h.newAttributes,te=h.enabledAttributes,se=h.attributeDivisors;V[D]=1,te[D]===0&&(n.enableVertexAttribArray(D),te[D]=1),se[D]!==z&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,z),se[D]=z)}function A(){let D=h.newAttributes,z=h.enabledAttributes;for(let V=0,te=z.length;V<te;V++)z[V]!==D[V]&&(n.disableVertexAttribArray(V),z[V]=0)}function C(D,z,V,te,se,ne,ce){ce===!0?n.vertexAttribIPointer(D,z,V,se,ne):n.vertexAttribPointer(D,z,V,te,se,ne)}function H(D,z,V,te){if(i.isWebGL2===!1&&(D.isInstancedMesh||te.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let se=te.attributes,ne=V.getAttributes(),ce=z.defaultAttributeValues;for(let le in ne){let Se=ne[le];if(Se.location>=0){let K=se[le];if(K===void 0&&(le==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),le==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let he=K.normalized,Re=K.itemSize,ze=t.get(K);if(ze===void 0)continue;let De=ze.buffer,Ye=ze.type,je=ze.bytesPerElement,He=i.isWebGL2===!0&&(Ye===n.INT||Ye===n.UNSIGNED_INT||K.gpuType===ip);if(K.isInterleavedBufferAttribute){let Ke=K.data,N=Ke.stride,_e=K.offset;if(Ke.isInstancedInterleavedBuffer){for(let ae=0;ae<Se.locationSize;ae++)I(Se.location+ae,Ke.meshPerAttribute);D.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=Ke.meshPerAttribute*Ke.count)}else for(let ae=0;ae<Se.locationSize;ae++)b(Se.location+ae);n.bindBuffer(n.ARRAY_BUFFER,De);for(let ae=0;ae<Se.locationSize;ae++)C(Se.location+ae,Re/Se.locationSize,Ye,he,N*je,(_e+Re/Se.locationSize*ae)*je,He)}else{if(K.isInstancedBufferAttribute){for(let Ke=0;Ke<Se.locationSize;Ke++)I(Se.location+Ke,K.meshPerAttribute);D.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ke=0;Ke<Se.locationSize;Ke++)b(Se.location+Ke);n.bindBuffer(n.ARRAY_BUFFER,De);for(let Ke=0;Ke<Se.locationSize;Ke++)C(Se.location+Ke,Re/Se.locationSize,Ye,he,Re*je,Re/Se.locationSize*Ke*je,He)}}else if(ce!==void 0){let he=ce[le];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(Se.location,he);break;case 3:n.vertexAttrib3fv(Se.location,he);break;case 4:n.vertexAttrib4fv(Se.location,he);break;default:n.vertexAttrib1fv(Se.location,he)}}}}A()}function M(){k();for(let D in o){let z=o[D];for(let V in z){let te=z[V];for(let se in te)g(te[se].object),delete te[se];delete z[V]}delete o[D]}}function S(D){if(o[D.id]===void 0)return;let z=o[D.id];for(let V in z){let te=z[V];for(let se in te)g(te[se].object),delete te[se];delete z[V]}delete o[D.id]}function U(D){for(let z in o){let V=o[z];if(V[D.id]===void 0)continue;let te=V[D.id];for(let se in te)g(te[se].object),delete te[se];delete V[D.id]}}function k(){Z(),f=!0,h!==l&&(h=l,p(h.object))}function Z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:c,reset:k,resetDefaultState:Z,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:b,disableUnusedAttributes:A}}function Iy(n,e,t,i){let r=i.isWebGL2,s;function a(f){s=f}function o(f,c){n.drawArrays(s,f,c),t.update(c,s,1)}function l(f,c,u){if(u===0)return;let p,g;if(r)p=n,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](s,f,c,u),t.update(c,s,u)}function h(f,c,u){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<u;g++)this.render(f[g],c[g]);else{p.multiDrawArraysWEBGL(s,f,0,c,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x];t.update(g,s,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function Ly(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=a||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,c=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,b=a||e.has("OES_texture_float"),I=y&&b,A=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:r,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:f,maxTextures:c,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:I,maxSamples:A}}function Dy(n){let e=this,t=null,i=0,r=!1,s=!1,a=new is,o=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let p=c.length!==0||u||i!==0||r;return r=u,i=c.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,u){t=f(c,u,0)},this.setState=function(c,u,p){let g=c.clippingPlanes,x=c.clipIntersection,m=c.clipShadows,d=n.get(c);if(!r||g===null||g.length===0||s&&!m)s?f(null):h();else{let v=s?0:i,y=v*4,b=d.clippingState||null;l.value=b,b=f(g,u,y,p);for(let I=0;I!==y;++I)b[I]=t[I];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(c,u,p,g){let x=c!==null?c.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(c[y]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Ny(n){let e=new WeakMap;function t(a,o){return o===Mh?a.mapping=Kr:o===Eh&&(a.mapping=Qr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Mh||o===Eh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Ph(l.height/2);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",r),t(h.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ta=class extends Rl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xr=4,gd=[.125,.215,.35,.446,.526,.582],js=20,oh=new ta,xd=new Ue,lh=null,ch=0,hh=0,Ks=(1+Math.sqrt(5))/2,Hr=1/Ks,yd=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Ks,Hr),new L(0,Ks,-Hr),new L(Hr,0,Ks),new L(-Hr,0,Ks),new L(Ks,Hr,0),new L(-Ks,Hr,0)],na=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lh,ch,hh),e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kr||e.mapping===Qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:vi,format:_i,colorSpace:rs,depthBuffer:!1},r=_d(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uy(s)),this._blurMaterial=Oy(s,e,t)}return r}_compileMaterial(e){let t=new j(this._lodPlanes[0],e);this._renderer.compile(t,oh)}_sceneToCubeUV(e,t,i,r){let o=new Sn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,c=f.autoClear,u=f.toneMapping;f.getClearColor(xd),f.toneMapping=Ts,f.autoClear=!1;let p=new ot({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new j(new Tn,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(xd),x=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(o.up.set(0,l[d],0),o.lookAt(h[d],0,0)):v===1?(o.up.set(0,0,l[d]),o.lookAt(0,h[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,h[d]));let y=this._cubeSize;tl(r,v*y,d>2?y:0,y,y),f.setRenderTarget(r),x&&f.render(g,o),f.render(e,o)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Kr||e.mapping===Qr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new j(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;tl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,oh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yd[(r-1)%yd.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,c=new j(this._lodPlanes[r],h),u=h.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*js-1),x=s/g,m=isFinite(s)?1+Math.floor(f*x):js;m>js&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${js}`);let d=[],v=0;for(let C=0;C<js;++C){let H=C/x,M=Math.exp(-H*H/2);d.push(M),C===0?v+=M:C<m&&(v+=2*M)}for(let C=0;C<d.length;C++)d[C]=d[C]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-i;let b=this._sizeLods[r],I=3*b*(r>y-Xr?r-y+Xr:0),A=4*(this._cubeSize-b);tl(t,I,A,3*b,2*b),l.setRenderTarget(t),l.render(c,oh)}};function Uy(n){let e=[],t=[],i=[],r=n,s=n-Xr+1+gd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Xr?l=gd[a-n+Xr-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),f=-h,c=1+h,u=[f,f,c,f,c,c,f,f,c,c,f,c],p=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*p),y=new Float32Array(m*g*p),b=new Float32Array(d*g*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,H=A>2?0:-1,M=[C,H,0,C+2/3,H,0,C+2/3,H+1,0,C,H,0,C+2/3,H+1,0,C,H+1,0];v.set(M,x*g*A),y.set(u,m*g*A);let S=[A,A,A,A,A,A];b.set(S,d*g*A)}let I=new Ot;I.setAttribute("position",new Nt(v,x)),I.setAttribute("uv",new Nt(y,m)),I.setAttribute("faceIndex",new Nt(b,d)),e.push(I),r>Xr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function _d(n,e,t){let i=new Dn(n,e,t);return i.texture.mapping=Yl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Oy(n,e,t){let i=new Float32Array(js),r=new L(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:_u(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function vd(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_u(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Md(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function _u(){return`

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
	`}function Fy(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Mh||l===Eh,f=l===Kr||l===Qr;if(h||f)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let c=e.get(o);return t===null&&(t=new na(n)),c=h?t.fromEquirectangular(o,c):t.fromCubemap(o,c),e.set(o,c),c.texture}else{if(e.has(o))return e.get(o).texture;{let c=o.image;if(h&&c&&c.height>0||f&&c&&r(c)){t===null&&(t=new na(n));let u=h?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",s),u.texture}else return null}}}return o}function r(o){let l=0,h=6;for(let f=0;f<h;f++)o[f]!==void 0&&l++;return l===h}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function By(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function zy(n,e,t,i){let r={},s=new WeakMap;function a(c){let u=c.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}u.removeEventListener("dispose",a),delete r[u.id];let p=s.get(u);p&&(e.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(c,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(c){let u=c.attributes;for(let g in u)e.update(u[g],n.ARRAY_BUFFER);let p=c.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],n.ARRAY_BUFFER)}}function h(c){let u=[],p=c.index,g=c.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let y=0,b=v.length;y<b;y+=3){let I=v[y+0],A=v[y+1],C=v[y+2];u.push(I,A,A,C,C,I)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,b=v.length/3-1;y<b;y+=3){let I=y+0,A=y+1,C=y+2;u.push(I,A,A,C,C,I)}}else return;let m=new(dp(u)?Al:wl)(u,1);m.version=x;let d=s.get(c);d&&e.remove(d),s.set(c,m)}function f(c){let u=s.get(c);if(u){let p=c.index;p!==null&&u.version<p.version&&h(c)}else h(c);return s.get(c)}return{get:o,update:l,getWireframeAttribute:f}}function Hy(n,e,t,i){let r=i.isWebGL2,s;function a(p){s=p}let o,l;function h(p){o=p.type,l=p.bytesPerElement}function f(p,g){n.drawElements(s,g,o,p*l),t.update(g,s,1)}function c(p,g,x){if(x===0)return;let m,d;if(r)m=n,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](s,g,o,p*l,x),t.update(g,s,x)}function u(p,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<x;d++)this.render(p[d]/l,g[d]);else{m.multiDrawElementsWEBGL(s,g,0,o,p,0,x);let d=0;for(let v=0;v<x;v++)d+=g[v];t.update(d,s,1)}}this.setMode=a,this.setIndex=h,this.render=f,this.renderInstances=c,this.renderMultiDraw=u}function ky(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Gy(n,e){return n[0]-e[0]}function Vy(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Wy(n,e,t){let i={},r=new Float32Array(8),s=new WeakMap,a=new zt,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,f,c){let u=h.morphTargetInfluences;if(e.isWebGL2===!0){let p=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=p!==void 0?p.length:0,x=s.get(f);if(x===void 0||x.count!==g){let D=function(){k.dispose(),s.delete(f),f.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();let v=f.morphAttributes.position!==void 0,y=f.morphAttributes.normal!==void 0,b=f.morphAttributes.color!==void 0,I=f.morphAttributes.position||[],A=f.morphAttributes.normal||[],C=f.morphAttributes.color||[],H=0;v===!0&&(H=1),y===!0&&(H=2),b===!0&&(H=3);let M=f.attributes.position.count*H,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let U=new Float32Array(M*S*4*g),k=new Sl(U,M,S,g);k.type=bs,k.needsUpdate=!0;let Z=H*4;for(let z=0;z<g;z++){let V=I[z],te=A[z],se=C[z],ne=M*S*4*z;for(let ce=0;ce<V.count;ce++){let le=ce*Z;v===!0&&(a.fromBufferAttribute(V,ce),U[ne+le+0]=a.x,U[ne+le+1]=a.y,U[ne+le+2]=a.z,U[ne+le+3]=0),y===!0&&(a.fromBufferAttribute(te,ce),U[ne+le+4]=a.x,U[ne+le+5]=a.y,U[ne+le+6]=a.z,U[ne+le+7]=0),b===!0&&(a.fromBufferAttribute(se,ce),U[ne+le+8]=a.x,U[ne+le+9]=a.y,U[ne+le+10]=a.z,U[ne+le+11]=se.itemSize===4?a.w:1)}}x={count:g,texture:k,size:new oe(M,S)},s.set(f,x),f.addEventListener("dispose",D)}let m=0;for(let v=0;v<u.length;v++)m+=u[v];let d=f.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",d),c.getUniforms().setValue(n,"morphTargetInfluences",u),c.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let p=u===void 0?0:u.length,g=i[f.id];if(g===void 0||g.length!==p){g=[];for(let y=0;y<p;y++)g[y]=[y,0];i[f.id]=g}for(let y=0;y<p;y++){let b=g[y];b[0]=y,b[1]=u[y]}g.sort(Vy);for(let y=0;y<8;y++)y<p&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Gy);let x=f.morphAttributes.position,m=f.morphAttributes.normal,d=0;for(let y=0;y<8;y++){let b=o[y],I=b[0],A=b[1];I!==Number.MAX_SAFE_INTEGER&&A?(x&&f.getAttribute("morphTarget"+y)!==x[I]&&f.setAttribute("morphTarget"+y,x[I]),m&&f.getAttribute("morphNormal"+y)!==m[I]&&f.setAttribute("morphNormal"+y,m[I]),r[y]=A,d+=A):(x&&f.hasAttribute("morphTarget"+y)===!0&&f.deleteAttribute("morphTarget"+y),m&&f.hasAttribute("morphNormal"+y)===!0&&f.deleteAttribute("morphNormal"+y),r[y]=0)}let v=f.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function Xy(n,e,t,i){let r=new WeakMap;function s(l){let h=i.render.frame,f=l.geometry,c=e.get(l,f);if(r.get(c)!==h&&(e.update(c),r.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return c}function a(){r=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}var Pl=class extends ri{constructor(e,t,i,r,s,a,o,l,h,f){if(f=f!==void 0?f:nr,f!==nr&&f!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===nr&&(i=Ss),i===void 0&&f===jr&&(i=tr),super(null,r,s,a,o,l,f,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ln,this.minFilter=l!==void 0?l:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xp=new ri,yp=new Pl(1,1);yp.compareFunction=fp;var _p=new Sl,vp=new Rh,Mp=new Cl,Ed=[],Sd=[],bd=new Float32Array(16),Td=new Float32Array(9),wd=new Float32Array(4);function oa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Ed[r];if(s===void 0&&(s=new Float32Array(r),Ed[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $l(n,e){let t=Sd[e];t===void 0&&(t=new Int32Array(e),Sd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function $y(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;wd.set(i),n.uniformMatrix2fv(this.addr,!1,wd),tn(t,i)}}function Ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Td.set(i),n.uniformMatrix3fv(this.addr,!1,Td),tn(t,i)}}function Qy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;bd.set(i),n.uniformMatrix4fv(this.addr,!1,bd),tn(t,i)}}function jy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function i_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function a_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function o_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s=this.type===n.SAMPLER_2D_SHADOW?yp:xp;t.setTexture2D(e||s,r)}function l_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||vp,r)}function c_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Mp,r)}function h_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_p,r)}function u_(n){switch(n){case 5126:return qy;case 35664:return Yy;case 35665:return Zy;case 35666:return Jy;case 35674:return $y;case 35675:return Ky;case 35676:return Qy;case 5124:case 35670:return jy;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}function f_(n,e){n.uniform1fv(this.addr,e)}function d_(n,e){let t=oa(e,this.size,2);n.uniform2fv(this.addr,t)}function p_(n,e){let t=oa(e,this.size,3);n.uniform3fv(this.addr,t)}function m_(n,e){let t=oa(e,this.size,4);n.uniform4fv(this.addr,t)}function g_(n,e){let t=oa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function x_(n,e){let t=oa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function y_(n,e){let t=oa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function __(n,e){n.uniform1iv(this.addr,e)}function v_(n,e){n.uniform2iv(this.addr,e)}function M_(n,e){n.uniform3iv(this.addr,e)}function E_(n,e){n.uniform4iv(this.addr,e)}function S_(n,e){n.uniform1uiv(this.addr,e)}function b_(n,e){n.uniform2uiv(this.addr,e)}function T_(n,e){n.uniform3uiv(this.addr,e)}function w_(n,e){n.uniform4uiv(this.addr,e)}function A_(n,e,t){let i=this.cache,r=e.length,s=$l(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||xp,s[a])}function R_(n,e,t){let i=this.cache,r=e.length,s=$l(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||vp,s[a])}function C_(n,e,t){let i=this.cache,r=e.length,s=$l(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Mp,s[a])}function P_(n,e,t){let i=this.cache,r=e.length,s=$l(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||_p,s[a])}function I_(n){switch(n){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return y_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return M_;case 35669:case 35673:return E_;case 5125:return S_;case 36294:return b_;case 36295:return T_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}var Ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},Lh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I_(t.type)}},Dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Ad(n,e){n.seq.push(e),n.map[e.id]=e}function L_(n,e,t){let i=n.name,r=i.length;for(uh.lastIndex=0;;){let s=uh.exec(i),a=uh.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===r){Ad(t,h===void 0?new Ih(o,n,e):new Lh(o,n,e));break}else{let c=t.map[o];c===void 0&&(c=new Dh(o),Ad(t,c)),t=c}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);L_(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Rd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var D_=37297,N_=0;function U_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function O_(n){let e=Tt.getPrimaries(Tt.workingColorSpace),t=Tt.getPrimaries(n),i;switch(e===t?i="":e===xl&&t===gl?i="LinearDisplayP3ToLinearSRGB":e===gl&&t===xl&&(i="LinearSRGBToLinearDisplayP3"),n){case rs:case Zl:return[i,"LinearTransferOETF"];case $t:case xu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Cd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+U_(n.getShaderSource(e),a)}else return r}function F_(n,e){let t=O_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function B_(n,e){let t;switch(e){case fu:t="Linear";break;case du:t="Reinhard";break;case pu:t="OptimizedCineon";break;case io:t="ACESFilmic";break;case mu:t="AgX";break;case Jm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function z_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(qr).join(`
`)}function H_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(qr).join(`
`)}function k_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function G_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function qr(n){return n!==""}function Pd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Id(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(n){return n.replace(V_,X_)}var W_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function X_(n,e){let t=rt[e];if(t===void 0){let i=W_.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Nh(t)}var q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(n){return n.replace(q_,Y_)}function Y_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Dd(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Z_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ep?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ns&&(e="SHADOWMAP_TYPE_VSM"),e}function J_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Kr:case Qr:e="ENVMAP_TYPE_CUBE";break;case Yl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qr:e="ENVMAP_MODE_REFRACTION";break}return e}function K_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case tp:e="ENVMAP_BLENDING_MULTIPLY";break;case Ym:e="ENVMAP_BLENDING_MIX";break;case Zm:e="ENVMAP_BLENDING_ADD";break}return e}function Q_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function j_(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Z_(t),h=J_(t),f=$_(t),c=K_(t),u=Q_(t),p=t.isWebGL2?"":z_(t),g=H_(t),x=k_(s),m=r.createProgram(),d,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qr).join(`
`),d.length>0&&(d+=`
`),v=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qr).join(`
`),v.length>0&&(v+=`
`)):(d=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),v=[p,Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+c:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ts?"#define TONE_MAPPING":"",t.toneMapping!==Ts?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ts?B_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,F_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),a=Nh(a),a=Pd(a,t),a=Id(a,t),o=Nh(o),o=Pd(o,t),o=Id(o,t),a=Ld(a),o=Ld(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=y+d+a,I=y+v+o,A=Rd(r,r.VERTEX_SHADER,b),C=Rd(r,r.FRAGMENT_SHADER,I);r.attachShader(m,A),r.attachShader(m,C),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function H(k){if(n.debug.checkShaderErrors){let Z=r.getProgramInfoLog(m).trim(),D=r.getShaderInfoLog(A).trim(),z=r.getShaderInfoLog(C).trim(),V=!0,te=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,A,C);else{let se=Cd(r,A,"vertex"),ne=Cd(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+Z+`
`+se+`
`+ne)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(D===""||z==="")&&(te=!1);te&&(k.diagnostics={runnable:V,programLog:Z,vertexShader:{log:D,prefix:d},fragmentShader:{log:z,prefix:v}})}r.deleteShader(A),r.deleteShader(C),M=new $r(r,m),S=G_(r,m)}let M;this.getUniforms=function(){return M===void 0&&H(this),M};let S;this.getAttributes=function(){return S===void 0&&H(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(m,D_)),U},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=C,this}var ev=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Oh(e),t.set(e,i)),i}},Oh=class{constructor(e){this.id=ev++,this.code=e,this.usedTimes=0}};function tv(n,e,t,i,r,s,a){let o=new Tl,l=new Uh,h=[],f=r.isWebGL2,c=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function m(M,S,U,k,Z){let D=k.fog,z=Z.geometry,V=M.isMeshStandardMaterial?k.environment:null,te=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),se=te&&te.mapping===Yl?te.image.height:null,ne=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ce=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,le=ce!==void 0?ce.length:0,Se=0;z.morphAttributes.position!==void 0&&(Se=1),z.morphAttributes.normal!==void 0&&(Se=2),z.morphAttributes.color!==void 0&&(Se=3);let K,he,Re,ze;if(ne){let Rn=Fi[ne];K=Rn.vertexShader,he=Rn.fragmentShader}else K=M.vertexShader,he=M.fragmentShader,l.update(M),Re=l.getVertexShaderID(M),ze=l.getFragmentShaderID(M);let De=n.getRenderTarget(),Ye=Z.isInstancedMesh===!0,je=Z.isBatchedMesh===!0,He=!!M.map,Ke=!!M.matcap,N=!!te,_e=!!M.aoMap,ae=!!M.lightMap,ye=!!M.bumpMap,re=!!M.normalMap,Ge=!!M.displacementMap,Pe=!!M.emissiveMap,T=!!M.metalnessMap,E=!!M.roughnessMap,W=M.anisotropy>0,me=M.clearcoat>0,fe=M.iridescence>0,ue=M.sheen>0,Be=M.transmission>0,Te=W&&!!M.anisotropyMap,Ne=me&&!!M.clearcoatMap,We=me&&!!M.clearcoatNormalMap,nt=me&&!!M.clearcoatRoughnessMap,de=fe&&!!M.iridescenceMap,St=fe&&!!M.iridescenceThicknessMap,pt=ue&&!!M.sheenColorMap,Qe=ue&&!!M.sheenRoughnessMap,Ve=!!M.specularMap,Oe=!!M.specularColorMap,st=!!M.specularIntensityMap,At=Be&&!!M.transmissionMap,qt=Be&&!!M.thicknessMap,lt=!!M.gradientMap,Me=!!M.alphaMap,F=M.alphaTest>0,we=!!M.alphaHash,Ae=!!M.extensions,Ze=!!z.attributes.uv1,Xe=!!z.attributes.uv2,It=!!z.attributes.uv3,Lt=Ts;return M.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(Lt=n.toneMapping),{isWebGL2:f,shaderID:ne,shaderType:M.type,shaderName:M.name,vertexShader:K,fragmentShader:he,defines:M.defines,customVertexShaderID:Re,customFragmentShaderID:ze,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:je,instancing:Ye,instancingColor:Ye&&Z.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:De===null?n.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:rs,map:He,matcap:Ke,envMap:N,envMapMode:N&&te.mapping,envMapCubeUVHeight:se,aoMap:_e,lightMap:ae,bumpMap:ye,normalMap:re,displacementMap:u&&Ge,emissiveMap:Pe,normalMapObjectSpace:re&&M.normalMapType===o0,normalMapTangentSpace:re&&M.normalMapType===up,metalnessMap:T,roughnessMap:E,anisotropy:W,anisotropyMap:Te,clearcoat:me,clearcoatMap:Ne,clearcoatNormalMap:We,clearcoatRoughnessMap:nt,iridescence:fe,iridescenceMap:de,iridescenceThicknessMap:St,sheen:ue,sheenColorMap:pt,sheenRoughnessMap:Qe,specularMap:Ve,specularColorMap:Oe,specularIntensityMap:st,transmission:Be,transmissionMap:At,thicknessMap:qt,gradientMap:lt,opaque:M.transparent===!1&&M.blending===Zr,alphaMap:Me,alphaTest:F,alphaHash:we,combine:M.combine,mapUv:He&&x(M.map.channel),aoMapUv:_e&&x(M.aoMap.channel),lightMapUv:ae&&x(M.lightMap.channel),bumpMapUv:ye&&x(M.bumpMap.channel),normalMapUv:re&&x(M.normalMap.channel),displacementMapUv:Ge&&x(M.displacementMap.channel),emissiveMapUv:Pe&&x(M.emissiveMap.channel),metalnessMapUv:T&&x(M.metalnessMap.channel),roughnessMapUv:E&&x(M.roughnessMap.channel),anisotropyMapUv:Te&&x(M.anisotropyMap.channel),clearcoatMapUv:Ne&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:We&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:St&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&x(M.sheenRoughnessMap.channel),specularMapUv:Ve&&x(M.specularMap.channel),specularColorMapUv:Oe&&x(M.specularColorMap.channel),specularIntensityMapUv:st&&x(M.specularIntensityMap.channel),transmissionMapUv:At&&x(M.transmissionMap.channel),thicknessMapUv:qt&&x(M.thicknessMap.channel),alphaMapUv:Me&&x(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(re||W),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:Ze,vertexUv2s:Xe,vertexUv3s:It,pointsUvs:Z.isPoints===!0&&!!z.attributes.uv&&(He||Me),fog:!!D,useFog:M.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:c,skinning:Z.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Se,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Lt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:He&&M.map.isVideoTexture===!0&&Tt.getTransfer(M.map.colorSpace)===Ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===bn,flipSided:M.side===on,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Ae&&M.extensions.derivatives===!0,extensionFragDepth:Ae&&M.extensions.fragDepth===!0,extensionDrawBuffers:Ae&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ae&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ae&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function d(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)S.push(U),S.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(v(S,M),y(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function b(M){let S=g[M.type],U;if(S){let k=Fi[S];U=Ds.clone(k.uniforms)}else U=M.uniforms;return U}function I(M,S){let U;for(let k=0,Z=h.length;k<Z;k++){let D=h[k];if(D.cacheKey===S){U=D,++U.usedTimes;break}}return U===void 0&&(U=new j_(n,S,M,s),h.push(U)),U}function A(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function C(M){l.remove(M)}function H(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:I,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:H}}function nv(){let n=new WeakMap;function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function t(s){n.delete(s)}function i(s,a,o){n.get(s)[a]=o}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function iv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Nd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ud(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(c,u,p,g,x,m){let d=n[e];return d===void 0?(d={id:c.id,object:c,geometry:u,material:p,groupOrder:g,renderOrder:c.renderOrder,z:x,group:m},n[e]=d):(d.id=c.id,d.object=c,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=c.renderOrder,d.z=x,d.group=m),e++,d}function o(c,u,p,g,x,m){let d=a(c,u,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(c,u,p,g,x,m){let d=a(c,u,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function h(c,u){t.length>1&&t.sort(c||iv),i.length>1&&i.sort(u||Nd),r.length>1&&r.sort(u||Nd)}function f(){for(let c=e,u=n.length;c<u;c++){let p=n[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:f,sort:h}}function sv(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Ud,n.set(i,[a])):r>=s.length?(a=new Ud,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function rv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ue};break;case"SpotLight":t={position:new L,direction:new L,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function av(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ov=0;function lv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function cv(n,e){let t=new rv,i=av(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new L);let s=new L,a=new Wt,o=new Wt;function l(f,c){let u=0,p=0,g=0;for(let k=0;k<9;k++)r.probe[k].set(0,0,0);let x=0,m=0,d=0,v=0,y=0,b=0,I=0,A=0,C=0,H=0,M=0;f.sort(lv);let S=c===!0?Math.PI:1;for(let k=0,Z=f.length;k<Z;k++){let D=f[k],z=D.color,V=D.intensity,te=D.distance,se=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=z.r*V*S,p+=z.g*V*S,g+=z.b*V*S;else if(D.isLightProbe){for(let ne=0;ne<9;ne++)r.probe[ne].addScaledVector(D.sh.coefficients[ne],V);M++}else if(D.isDirectionalLight){let ne=t.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity*S),D.castShadow){let ce=D.shadow,le=i.get(D);le.shadowBias=ce.bias,le.shadowNormalBias=ce.normalBias,le.shadowRadius=ce.radius,le.shadowMapSize=ce.mapSize,r.directionalShadow[x]=le,r.directionalShadowMap[x]=se,r.directionalShadowMatrix[x]=D.shadow.matrix,b++}r.directional[x]=ne,x++}else if(D.isSpotLight){let ne=t.get(D);ne.position.setFromMatrixPosition(D.matrixWorld),ne.color.copy(z).multiplyScalar(V*S),ne.distance=te,ne.coneCos=Math.cos(D.angle),ne.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ne.decay=D.decay,r.spot[d]=ne;let ce=D.shadow;if(D.map&&(r.spotLightMap[C]=D.map,C++,ce.updateMatrices(D),D.castShadow&&H++),r.spotLightMatrix[d]=ce.matrix,D.castShadow){let le=i.get(D);le.shadowBias=ce.bias,le.shadowNormalBias=ce.normalBias,le.shadowRadius=ce.radius,le.shadowMapSize=ce.mapSize,r.spotShadow[d]=le,r.spotShadowMap[d]=se,A++}d++}else if(D.isRectAreaLight){let ne=t.get(D);ne.color.copy(z).multiplyScalar(V),ne.halfWidth.set(D.width*.5,0,0),ne.halfHeight.set(0,D.height*.5,0),r.rectArea[v]=ne,v++}else if(D.isPointLight){let ne=t.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity*S),ne.distance=D.distance,ne.decay=D.decay,D.castShadow){let ce=D.shadow,le=i.get(D);le.shadowBias=ce.bias,le.shadowNormalBias=ce.normalBias,le.shadowRadius=ce.radius,le.shadowMapSize=ce.mapSize,le.shadowCameraNear=ce.camera.near,le.shadowCameraFar=ce.camera.far,r.pointShadow[m]=le,r.pointShadowMap[m]=se,r.pointShadowMatrix[m]=D.shadow.matrix,I++}r.point[m]=ne,m++}else if(D.isHemisphereLight){let ne=t.get(D);ne.skyColor.copy(D.color).multiplyScalar(V*S),ne.groundColor.copy(D.groundColor).multiplyScalar(V*S),r.hemi[y]=ne,y++}}v>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ee.LTC_FLOAT_1,r.rectAreaLTC2=Ee.LTC_FLOAT_2):(r.rectAreaLTC1=Ee.LTC_HALF_1,r.rectAreaLTC2=Ee.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ee.LTC_FLOAT_1,r.rectAreaLTC2=Ee.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Ee.LTC_HALF_1,r.rectAreaLTC2=Ee.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=u,r.ambient[1]=p,r.ambient[2]=g;let U=r.hash;(U.directionalLength!==x||U.pointLength!==m||U.spotLength!==d||U.rectAreaLength!==v||U.hemiLength!==y||U.numDirectionalShadows!==b||U.numPointShadows!==I||U.numSpotShadows!==A||U.numSpotMaps!==C||U.numLightProbes!==M)&&(r.directional.length=x,r.spot.length=d,r.rectArea.length=v,r.point.length=m,r.hemi.length=y,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=I,r.pointShadowMap.length=I,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=I,r.spotLightMatrix.length=A+C-H,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=H,r.numLightProbes=M,U.directionalLength=x,U.pointLength=m,U.spotLength=d,U.rectAreaLength=v,U.hemiLength=y,U.numDirectionalShadows=b,U.numPointShadows=I,U.numSpotShadows=A,U.numSpotMaps=C,U.numLightProbes=M,r.version=ov++)}function h(f,c){let u=0,p=0,g=0,x=0,m=0,d=c.matrixWorldInverse;for(let v=0,y=f.length;v<y;v++){let b=f[v];if(b.isDirectionalLight){let I=r.directional[u];I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(d),u++}else if(b.isSpotLight){let I=r.spot[g];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(d),I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let I=r.rectArea[x];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(d),o.identity(),a.copy(b.matrixWorld),a.premultiply(d),o.extractRotation(a),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let I=r.point[p];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let I=r.hemi[m];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(d),m++}}}return{setup:l,setupView:h,state:r}}function Od(n,e){let t=new cv(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function a(c){i.push(c)}function o(c){r.push(c)}function l(c){t.setup(i,c)}function h(c){t.setupView(i,c)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function hv(n,e){let t=new WeakMap;function i(s,a=0){let o=t.get(s),l;return o===void 0?(l=new Od(n,e),t.set(s,[l])):a>=o.length?(l=new Od(n,e),o.push(l)):l=o[a],l}function r(){t=new WeakMap}return{get:i,dispose:r}}var Fh=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bh=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`;function dv(n,e,t){let i=new Va,r=new oe,s=new oe,a=new zt,o=new Fh({depthPacking:a0}),l=new Bh,h={},f=t.maxTextureSize,c={[As]:on,[on]:As,[bn]:bn},u=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:uv,fragmentShader:fv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new j(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ep;let d=this.type;this.render=function(A,C,H){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),k=n.state;k.setBlending(zi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Z=d!==ns&&this.type===ns,D=d===ns&&this.type!==ns;for(let z=0,V=A.length;z<V;z++){let te=A[z],se=te.shadow;if(se===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(se.autoUpdate===!1&&se.needsUpdate===!1)continue;r.copy(se.mapSize);let ne=se.getFrameExtents();if(r.multiply(ne),s.copy(se.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ne.x),r.x=s.x*ne.x,se.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ne.y),r.y=s.y*ne.y,se.mapSize.y=s.y)),se.map===null||Z===!0||D===!0){let le=this.type!==ns?{minFilter:Ln,magFilter:Ln}:{};se.map!==null&&se.map.dispose(),se.map=new Dn(r.x,r.y,le),se.map.texture.name=te.name+".shadowMap",se.camera.updateProjectionMatrix()}n.setRenderTarget(se.map),n.clear();let ce=se.getViewportCount();for(let le=0;le<ce;le++){let Se=se.getViewport(le);a.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),k.viewport(a),se.updateMatrices(te,le),i=se.getFrustum(),b(C,H,se.camera,te,this.type)}se.isPointLightShadow!==!0&&this.type===ns&&v(se,H),se.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,U)};function v(A,C){let H=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Dn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,H,u,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,H,p,x,null)}function y(A,C,H,M){let S=null,U=H.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)S=U;else if(S=H.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let k=S.uuid,Z=C.uuid,D=h[k];D===void 0&&(D={},h[k]=D);let z=D[Z];z===void 0&&(z=S.clone(),D[Z]=z,C.addEventListener("dispose",I)),S=z}if(S.visible=C.visible,S.wireframe=C.wireframe,M===ns?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:c[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,H.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=n.properties.get(S);k.light=H}return S}function b(A,C,H,M,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===ns)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld);let Z=e.update(A),D=A.material;if(Array.isArray(D)){let z=Z.groups;for(let V=0,te=z.length;V<te;V++){let se=z[V],ne=D[se.materialIndex];if(ne&&ne.visible){let ce=y(A,ne,M,S);A.onBeforeShadow(n,A,C,H,Z,ce,se),n.renderBufferDirect(H,null,Z,ce,A,se),A.onAfterShadow(n,A,C,H,Z,ce,se)}}}else if(D.visible){let z=y(A,D,M,S);A.onBeforeShadow(n,A,C,H,Z,z,null),n.renderBufferDirect(H,null,Z,z,A,null),A.onAfterShadow(n,A,C,H,Z,z,null)}}let k=A.children;for(let Z=0,D=k.length;Z<D;Z++)b(k[Z],C,H,M,S)}function I(A){A.target.removeEventListener("dispose",I);for(let H in h){let M=h[H],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function pv(n,e,t){let i=t.isWebGL2;function r(){let F=!1,we=new zt,Ae=null,Ze=new zt(0,0,0,0);return{setMask:function(Xe){Ae!==Xe&&!F&&(n.colorMask(Xe,Xe,Xe,Xe),Ae=Xe)},setLocked:function(Xe){F=Xe},setClear:function(Xe,It,Lt,sn,Rn){Rn===!0&&(Xe*=sn,It*=sn,Lt*=sn),we.set(Xe,It,Lt,sn),Ze.equals(we)===!1&&(n.clearColor(Xe,It,Lt,sn),Ze.copy(we))},reset:function(){F=!1,Ae=null,Ze.set(-1,0,0,0)}}}function s(){let F=!1,we=null,Ae=null,Ze=null;return{setTest:function(Xe){Xe?je(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(Xe){we!==Xe&&!F&&(n.depthMask(Xe),we=Xe)},setFunc:function(Xe){if(Ae!==Xe){switch(Xe){case Hm:n.depthFunc(n.NEVER);break;case km:n.depthFunc(n.ALWAYS);break;case Gm:n.depthFunc(n.LESS);break;case fl:n.depthFunc(n.LEQUAL);break;case Vm:n.depthFunc(n.EQUAL);break;case Wm:n.depthFunc(n.GEQUAL);break;case Xm:n.depthFunc(n.GREATER);break;case qm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=Xe}},setLocked:function(Xe){F=Xe},setClear:function(Xe){Ze!==Xe&&(n.clearDepth(Xe),Ze=Xe)},reset:function(){F=!1,we=null,Ae=null,Ze=null}}}function a(){let F=!1,we=null,Ae=null,Ze=null,Xe=null,It=null,Lt=null,sn=null,Rn=null;return{setTest:function(Dt){F||(Dt?je(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Dt){we!==Dt&&!F&&(n.stencilMask(Dt),we=Dt)},setFunc:function(Dt,Cn,Oi){(Ae!==Dt||Ze!==Cn||Xe!==Oi)&&(n.stencilFunc(Dt,Cn,Oi),Ae=Dt,Ze=Cn,Xe=Oi)},setOp:function(Dt,Cn,Oi){(It!==Dt||Lt!==Cn||sn!==Oi)&&(n.stencilOp(Dt,Cn,Oi),It=Dt,Lt=Cn,sn=Oi)},setLocked:function(Dt){F=Dt},setClear:function(Dt){Rn!==Dt&&(n.clearStencil(Dt),Rn=Dt)},reset:function(){F=!1,we=null,Ae=null,Ze=null,Xe=null,It=null,Lt=null,sn=null,Rn=null}}}let o=new r,l=new s,h=new a,f=new WeakMap,c=new WeakMap,u={},p={},g=new WeakMap,x=[],m=null,d=!1,v=null,y=null,b=null,I=null,A=null,C=null,H=null,M=new Ue(0,0,0),S=0,U=!1,k=null,Z=null,D=null,z=null,V=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),se=!1,ne=0,ce=n.getParameter(n.VERSION);ce.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(ce)[1]),se=ne>=1):ce.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),se=ne>=2);let le=null,Se={},K=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),Re=new zt().fromArray(K),ze=new zt().fromArray(he);function De(F,we,Ae,Ze){let Xe=new Uint8Array(4),It=n.createTexture();n.bindTexture(F,It),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<Ae;Lt++)i&&(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)?n.texImage3D(we,0,n.RGBA,1,1,Ze,0,n.RGBA,n.UNSIGNED_BYTE,Xe):n.texImage2D(we+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Xe);return It}let Ye={};Ye[n.TEXTURE_2D]=De(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=De(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ye[n.TEXTURE_2D_ARRAY]=De(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=De(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),je(n.DEPTH_TEST),l.setFunc(fl),Pe(!1),T(xf),je(n.CULL_FACE),re(zi);function je(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function He(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ke(F,we){return p[F]!==we?(n.bindFramebuffer(F,we),p[F]=we,i&&(F===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=we),F===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=we)),!0):!1}function N(F,we){let Ae=x,Ze=!1;if(F)if(Ae=g.get(we),Ae===void 0&&(Ae=[],g.set(we,Ae)),F.isWebGLMultipleRenderTargets){let Xe=F.texture;if(Ae.length!==Xe.length||Ae[0]!==n.COLOR_ATTACHMENT0){for(let It=0,Lt=Xe.length;It<Lt;It++)Ae[It]=n.COLOR_ATTACHMENT0+It;Ae.length=Xe.length,Ze=!0}}else Ae[0]!==n.COLOR_ATTACHMENT0&&(Ae[0]=n.COLOR_ATTACHMENT0,Ze=!0);else Ae[0]!==n.BACK&&(Ae[0]=n.BACK,Ze=!0);Ze&&(t.isWebGL2?n.drawBuffers(Ae):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ae))}function _e(F){return m!==F?(n.useProgram(F),m=F,!0):!1}let ae={[Qs]:n.FUNC_ADD,[Tm]:n.FUNC_SUBTRACT,[wm]:n.FUNC_REVERSE_SUBTRACT};if(i)ae[vf]=n.MIN,ae[Mf]=n.MAX;else{let F=e.get("EXT_blend_minmax");F!==null&&(ae[vf]=F.MIN_EXT,ae[Mf]=F.MAX_EXT)}let ye={[Am]:n.ZERO,[Rm]:n.ONE,[Cm]:n.SRC_COLOR,[_h]:n.SRC_ALPHA,[Um]:n.SRC_ALPHA_SATURATE,[Dm]:n.DST_COLOR,[Im]:n.DST_ALPHA,[Pm]:n.ONE_MINUS_SRC_COLOR,[vh]:n.ONE_MINUS_SRC_ALPHA,[Nm]:n.ONE_MINUS_DST_COLOR,[Lm]:n.ONE_MINUS_DST_ALPHA,[Om]:n.CONSTANT_COLOR,[Fm]:n.ONE_MINUS_CONSTANT_COLOR,[Bm]:n.CONSTANT_ALPHA,[zm]:n.ONE_MINUS_CONSTANT_ALPHA};function re(F,we,Ae,Ze,Xe,It,Lt,sn,Rn,Dt){if(F===zi){d===!0&&(He(n.BLEND),d=!1);return}if(d===!1&&(je(n.BLEND),d=!0),F!==bm){if(F!==v||Dt!==U){if((y!==Qs||A!==Qs)&&(n.blendEquation(n.FUNC_ADD),y=Qs,A=Qs),Dt)switch(F){case Zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFunc(n.ONE,n.ONE);break;case yf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case yf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _f:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,I=null,C=null,H=null,M.set(0,0,0),S=0,v=F,U=Dt}return}Xe=Xe||we,It=It||Ae,Lt=Lt||Ze,(we!==y||Xe!==A)&&(n.blendEquationSeparate(ae[we],ae[Xe]),y=we,A=Xe),(Ae!==b||Ze!==I||It!==C||Lt!==H)&&(n.blendFuncSeparate(ye[Ae],ye[Ze],ye[It],ye[Lt]),b=Ae,I=Ze,C=It,H=Lt),(sn.equals(M)===!1||Rn!==S)&&(n.blendColor(sn.r,sn.g,sn.b,Rn),M.copy(sn),S=Rn),v=F,U=!1}function Ge(F,we){F.side===bn?He(n.CULL_FACE):je(n.CULL_FACE);let Ae=F.side===on;we&&(Ae=!Ae),Pe(Ae),F.blending===Zr&&F.transparent===!1?re(zi):re(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),l.setFunc(F.depthFunc),l.setTest(F.depthTest),l.setMask(F.depthWrite),o.setMask(F.colorWrite);let Ze=F.stencilWrite;h.setTest(Ze),Ze&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),W(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?je(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(F){k!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),k=F)}function T(F){F!==Mm?(je(n.CULL_FACE),F!==Z&&(F===xf?n.cullFace(n.BACK):F===Em?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),Z=F}function E(F){F!==D&&(se&&n.lineWidth(F),D=F)}function W(F,we,Ae){F?(je(n.POLYGON_OFFSET_FILL),(z!==we||V!==Ae)&&(n.polygonOffset(we,Ae),z=we,V=Ae)):He(n.POLYGON_OFFSET_FILL)}function me(F){F?je(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function fe(F){F===void 0&&(F=n.TEXTURE0+te-1),le!==F&&(n.activeTexture(F),le=F)}function ue(F,we,Ae){Ae===void 0&&(le===null?Ae=n.TEXTURE0+te-1:Ae=le);let Ze=Se[Ae];Ze===void 0&&(Ze={type:void 0,texture:void 0},Se[Ae]=Ze),(Ze.type!==F||Ze.texture!==we)&&(le!==Ae&&(n.activeTexture(Ae),le=Ae),n.bindTexture(F,we||Ye[F]),Ze.type=F,Ze.texture=we)}function Be(){let F=Se[le];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Te(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function We(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qe(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ve(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(F){Re.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Re.copy(F))}function At(F){ze.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ze.copy(F))}function qt(F,we){let Ae=c.get(we);Ae===void 0&&(Ae=new WeakMap,c.set(we,Ae));let Ze=Ae.get(F);Ze===void 0&&(Ze=n.getUniformBlockIndex(we,F.name),Ae.set(F,Ze))}function lt(F,we){let Ze=c.get(we).get(F);f.get(we)!==Ze&&(n.uniformBlockBinding(we,Ze,F.__bindingPointIndex),f.set(we,Ze))}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},le=null,Se={},p={},g=new WeakMap,x=[],m=null,d=!1,v=null,y=null,b=null,I=null,A=null,C=null,H=null,M=new Ue(0,0,0),S=0,U=!1,k=null,Z=null,D=null,z=null,V=null,Re.set(0,0,n.canvas.width,n.canvas.height),ze.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:je,disable:He,bindFramebuffer:Ke,drawBuffers:N,useProgram:_e,setBlending:re,setMaterial:Ge,setFlipSided:Pe,setCullFace:T,setLineWidth:E,setPolygonOffset:W,setScissorTest:me,activeTexture:fe,bindTexture:ue,unbindTexture:Be,compressedTexImage2D:Te,compressedTexImage3D:Ne,texImage2D:Ve,texImage3D:Oe,updateUBOMapping:qt,uniformBlockBinding:lt,texStorage2D:pt,texStorage3D:Qe,texSubImage2D:We,texSubImage3D:nt,compressedTexSubImage2D:de,compressedTexSubImage3D:St,scissor:st,viewport:At,reset:Me}}function mv(n,e,t,i,r,s,a){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,c,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,E){return p?new OffscreenCanvas(T,E):vl("canvas")}function x(T,E,W,me){let fe=1;if((T.width>me||T.height>me)&&(fe=me/Math.max(T.width,T.height)),fe<1||E===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let ue=E?_l:Math.floor,Be=ue(fe*T.width),Te=ue(fe*T.height);c===void 0&&(c=g(Be,Te));let Ne=W?g(Be,Te):c;return Ne.width=Be,Ne.height=Te,Ne.getContext("2d").drawImage(T,0,0,Be,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Be+"x"+Te+")."),Ne}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return wh(T.width)&&wh(T.height)}function d(T){return o?!1:T.wrapS!==yi||T.wrapT!==yi||T.minFilter!==Ln&&T.minFilter!==ii}function v(T,E){return T.generateMipmaps&&E&&T.minFilter!==Ln&&T.minFilter!==ii}function y(T){n.generateMipmap(T)}function b(T,E,W,me,fe=!1){if(o===!1)return E;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ue=E;if(E===n.RED&&(W===n.FLOAT&&(ue=n.R32F),W===n.HALF_FLOAT&&(ue=n.R16F),W===n.UNSIGNED_BYTE&&(ue=n.R8)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ue=n.R8UI),W===n.UNSIGNED_SHORT&&(ue=n.R16UI),W===n.UNSIGNED_INT&&(ue=n.R32UI),W===n.BYTE&&(ue=n.R8I),W===n.SHORT&&(ue=n.R16I),W===n.INT&&(ue=n.R32I)),E===n.RG&&(W===n.FLOAT&&(ue=n.RG32F),W===n.HALF_FLOAT&&(ue=n.RG16F),W===n.UNSIGNED_BYTE&&(ue=n.RG8)),E===n.RGBA){let Be=fe?ml:Tt.getTransfer(me);W===n.FLOAT&&(ue=n.RGBA32F),W===n.HALF_FLOAT&&(ue=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ue=Be===Ct?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function I(T,E,W){return v(T,W)===!0||T.isFramebufferTexture&&T.minFilter!==Ln&&T.minFilter!==ii?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function A(T){return T===Ln||T===Ef||T===Fc?n.NEAREST:n.LINEAR}function C(T){let E=T.target;E.removeEventListener("dispose",C),M(E),E.isVideoTexture&&f.delete(E)}function H(T){let E=T.target;E.removeEventListener("dispose",H),U(E)}function M(T){let E=i.get(T);if(E.__webglInit===void 0)return;let W=T.source,me=u.get(W);if(me){let fe=me[E.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&S(T),Object.keys(me).length===0&&u.delete(W)}i.remove(T)}function S(T){let E=i.get(T);n.deleteTexture(E.__webglTexture);let W=T.source,me=u.get(W);delete me[E.__cacheKey],a.memory.textures--}function U(T){let E=T.texture,W=i.get(T),me=i.get(E);if(me.__webglTexture!==void 0&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(W.__webglFramebuffer[fe]))for(let ue=0;ue<W.__webglFramebuffer[fe].length;ue++)n.deleteFramebuffer(W.__webglFramebuffer[fe][ue]);else n.deleteFramebuffer(W.__webglFramebuffer[fe]);W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer[fe])}else{if(Array.isArray(W.__webglFramebuffer))for(let fe=0;fe<W.__webglFramebuffer.length;fe++)n.deleteFramebuffer(W.__webglFramebuffer[fe]);else n.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&n.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let fe=0;fe<W.__webglColorRenderbuffer.length;fe++)W.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(W.__webglColorRenderbuffer[fe]);W.__webglDepthRenderbuffer&&n.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let fe=0,ue=E.length;fe<ue;fe++){let Be=i.get(E[fe]);Be.__webglTexture&&(n.deleteTexture(Be.__webglTexture),a.memory.textures--),i.remove(E[fe])}i.remove(E),i.remove(T)}let k=0;function Z(){k=0}function D(){let T=k;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),k+=1,T}function z(T){let E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function V(T,E){let W=i.get(T);if(T.isVideoTexture&&Ge(T),T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){let me=T.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Re(W,T,E);return}}t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function te(T,E){let W=i.get(T);if(T.version>0&&W.__version!==T.version){Re(W,T,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function se(T,E){let W=i.get(T);if(T.version>0&&W.__version!==T.version){Re(W,T,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function ne(T,E){let W=i.get(T);if(T.version>0&&W.__version!==T.version){ze(W,T,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let ce={[sr]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[Sh]:n.MIRRORED_REPEAT},le={[Ln]:n.NEAREST,[Ef]:n.NEAREST_MIPMAP_NEAREST,[Fc]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[$m]:n.LINEAR_MIPMAP_NEAREST,[Ha]:n.LINEAR_MIPMAP_LINEAR},Se={[l0]:n.NEVER,[p0]:n.ALWAYS,[c0]:n.LESS,[fp]:n.LEQUAL,[h0]:n.EQUAL,[d0]:n.GEQUAL,[u0]:n.GREATER,[f0]:n.NOTEQUAL};function K(T,E,W){if(W?(n.texParameteri(T,n.TEXTURE_WRAP_S,ce[E.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ce[E.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ce[E.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,le[E.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,le[E.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==yi||E.wrapT!==yi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,A(E.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,A(E.minFilter)),E.minFilter!==Ln&&E.minFilter!==ii&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let me=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===Ln||E.minFilter!==Fc&&E.minFilter!==Ha||E.type===bs&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===vi&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(T,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function he(T,E){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",C));let me=E.source,fe=u.get(me);fe===void 0&&(fe={},u.set(me,fe));let ue=z(E);if(ue!==T.__cacheKey){fe[ue]===void 0&&(fe[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),fe[ue].usedTimes++;let Be=fe[T.__cacheKey];Be!==void 0&&(fe[T.__cacheKey].usedTimes--,Be.usedTimes===0&&S(E)),T.__cacheKey=ue,T.__webglTexture=fe[ue].texture}return W}function Re(T,E,W){let me=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(me=n.TEXTURE_3D);let fe=he(T,E),ue=E.source;t.bindTexture(me,T.__webglTexture,n.TEXTURE0+W);let Be=i.get(ue);if(ue.version!==Be.__version||fe===!0){t.activeTexture(n.TEXTURE0+W);let Te=Tt.getPrimaries(Tt.workingColorSpace),Ne=E.colorSpace===si?null:Tt.getPrimaries(E.colorSpace),We=E.colorSpace===si||Te===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let nt=d(E)&&m(E.image)===!1,de=x(E.image,nt,!1,r.maxTextureSize);de=Pe(E,de);let St=m(de)||o,pt=s.convert(E.format,E.colorSpace),Qe=s.convert(E.type),Ve=b(E.internalFormat,pt,Qe,E.colorSpace,E.isVideoTexture);K(me,E,St);let Oe,st=E.mipmaps,At=o&&E.isVideoTexture!==!0&&Ve!==cp,qt=Be.__version===void 0||fe===!0,lt=I(E,de,St);if(E.isDepthTexture)Ve=n.DEPTH_COMPONENT,o?E.type===bs?Ve=n.DEPTH_COMPONENT32F:E.type===Ss?Ve=n.DEPTH_COMPONENT24:E.type===tr?Ve=n.DEPTH24_STENCIL8:Ve=n.DEPTH_COMPONENT16:E.type===bs&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===nr&&Ve===n.DEPTH_COMPONENT&&E.type!==gu&&E.type!==Ss&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Ss,Qe=s.convert(E.type)),E.format===jr&&Ve===n.DEPTH_COMPONENT&&(Ve=n.DEPTH_STENCIL,E.type!==tr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=tr,Qe=s.convert(E.type))),qt&&(At?t.texStorage2D(n.TEXTURE_2D,1,Ve,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ve,de.width,de.height,0,pt,Qe,null));else if(E.isDataTexture)if(st.length>0&&St){At&&qt&&t.texStorage2D(n.TEXTURE_2D,lt,Ve,st[0].width,st[0].height);for(let Me=0,F=st.length;Me<F;Me++)Oe=st[Me],At?t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Oe.width,Oe.height,pt,Qe,Oe.data):t.texImage2D(n.TEXTURE_2D,Me,Ve,Oe.width,Oe.height,0,pt,Qe,Oe.data);E.generateMipmaps=!1}else At?(qt&&t.texStorage2D(n.TEXTURE_2D,lt,Ve,de.width,de.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,pt,Qe,de.data)):t.texImage2D(n.TEXTURE_2D,0,Ve,de.width,de.height,0,pt,Qe,de.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){At&&qt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ve,st[0].width,st[0].height,de.depth);for(let Me=0,F=st.length;Me<F;Me++)Oe=st[Me],E.format!==_i?pt!==null?At?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Oe.width,Oe.height,de.depth,pt,Oe.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,Ve,Oe.width,Oe.height,de.depth,0,Oe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Oe.width,Oe.height,de.depth,pt,Qe,Oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,Ve,Oe.width,Oe.height,de.depth,0,pt,Qe,Oe.data)}else{At&&qt&&t.texStorage2D(n.TEXTURE_2D,lt,Ve,st[0].width,st[0].height);for(let Me=0,F=st.length;Me<F;Me++)Oe=st[Me],E.format!==_i?pt!==null?At?t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,Oe.width,Oe.height,pt,Oe.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,Ve,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Oe.width,Oe.height,pt,Qe,Oe.data):t.texImage2D(n.TEXTURE_2D,Me,Ve,Oe.width,Oe.height,0,pt,Qe,Oe.data)}else if(E.isDataArrayTexture)At?(qt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ve,de.width,de.height,de.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,pt,Qe,de.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ve,de.width,de.height,de.depth,0,pt,Qe,de.data);else if(E.isData3DTexture)At?(qt&&t.texStorage3D(n.TEXTURE_3D,lt,Ve,de.width,de.height,de.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,pt,Qe,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ve,de.width,de.height,de.depth,0,pt,Qe,de.data);else if(E.isFramebufferTexture){if(qt)if(At)t.texStorage2D(n.TEXTURE_2D,lt,Ve,de.width,de.height);else{let Me=de.width,F=de.height;for(let we=0;we<lt;we++)t.texImage2D(n.TEXTURE_2D,we,Ve,Me,F,0,pt,Qe,null),Me>>=1,F>>=1}}else if(st.length>0&&St){At&&qt&&t.texStorage2D(n.TEXTURE_2D,lt,Ve,st[0].width,st[0].height);for(let Me=0,F=st.length;Me<F;Me++)Oe=st[Me],At?t.texSubImage2D(n.TEXTURE_2D,Me,0,0,pt,Qe,Oe):t.texImage2D(n.TEXTURE_2D,Me,Ve,pt,Qe,Oe);E.generateMipmaps=!1}else At?(qt&&t.texStorage2D(n.TEXTURE_2D,lt,Ve,de.width,de.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Qe,de)):t.texImage2D(n.TEXTURE_2D,0,Ve,pt,Qe,de);v(E,St)&&y(me),Be.__version=ue.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function ze(T,E,W){if(E.image.length!==6)return;let me=he(T,E),fe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+W);let ue=i.get(fe);if(fe.version!==ue.__version||me===!0){t.activeTexture(n.TEXTURE0+W);let Be=Tt.getPrimaries(Tt.workingColorSpace),Te=E.colorSpace===si?null:Tt.getPrimaries(E.colorSpace),Ne=E.colorSpace===si||Be===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let We=E.isCompressedTexture||E.image[0].isCompressedTexture,nt=E.image[0]&&E.image[0].isDataTexture,de=[];for(let Me=0;Me<6;Me++)!We&&!nt?de[Me]=x(E.image[Me],!1,!0,r.maxCubemapSize):de[Me]=nt?E.image[Me].image:E.image[Me],de[Me]=Pe(E,de[Me]);let St=de[0],pt=m(St)||o,Qe=s.convert(E.format,E.colorSpace),Ve=s.convert(E.type),Oe=b(E.internalFormat,Qe,Ve,E.colorSpace),st=o&&E.isVideoTexture!==!0,At=ue.__version===void 0||me===!0,qt=I(E,St,pt);K(n.TEXTURE_CUBE_MAP,E,pt);let lt;if(We){st&&At&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Oe,St.width,St.height);for(let Me=0;Me<6;Me++){lt=de[Me].mipmaps;for(let F=0;F<lt.length;F++){let we=lt[F];E.format!==_i?Qe!==null?st?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F,0,0,we.width,we.height,Qe,we.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F,Oe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F,0,0,we.width,we.height,Qe,Ve,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F,Oe,we.width,we.height,0,Qe,Ve,we.data)}}}else{lt=E.mipmaps,st&&At&&(lt.length>0&&qt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Oe,de[0].width,de[0].height));for(let Me=0;Me<6;Me++)if(nt){st?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,de[Me].width,de[Me].height,Qe,Ve,de[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Oe,de[Me].width,de[Me].height,0,Qe,Ve,de[Me].data);for(let F=0;F<lt.length;F++){let Ae=lt[F].image[Me].image;st?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F+1,0,0,Ae.width,Ae.height,Qe,Ve,Ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F+1,Oe,Ae.width,Ae.height,0,Qe,Ve,Ae.data)}}else{st?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Qe,Ve,de[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Oe,Qe,Ve,de[Me]);for(let F=0;F<lt.length;F++){let we=lt[F];st?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F+1,0,0,Qe,Ve,we.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,F+1,Oe,Qe,Ve,we.image[Me])}}}v(E,pt)&&y(n.TEXTURE_CUBE_MAP),ue.__version=fe.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function De(T,E,W,me,fe,ue){let Be=s.convert(W.format,W.colorSpace),Te=s.convert(W.type),Ne=b(W.internalFormat,Be,Te,W.colorSpace);if(!i.get(E).__hasExternalTextures){let nt=Math.max(1,E.width>>ue),de=Math.max(1,E.height>>ue);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,ue,Ne,nt,de,E.depth,0,Be,Te,null):t.texImage2D(fe,ue,Ne,nt,de,0,Be,Te,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),re(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,fe,i.get(W).__webglTexture,0,ye(E)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,fe,i.get(W).__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(T,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,T),E.depthBuffer&&!E.stencilBuffer){let me=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(W||re(E)){let fe=E.depthTexture;fe&&fe.isDepthTexture&&(fe.type===bs?me=n.DEPTH_COMPONENT32F:fe.type===Ss&&(me=n.DEPTH_COMPONENT24));let ue=ye(E);re(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,me,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,me,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,me,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(E.depthBuffer&&E.stencilBuffer){let me=ye(E);W&&re(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,n.DEPTH24_STENCIL8,E.width,E.height):re(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let me=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let fe=0;fe<me.length;fe++){let ue=me[fe],Be=s.convert(ue.format,ue.colorSpace),Te=s.convert(ue.type),Ne=b(ue.internalFormat,Be,Te,ue.colorSpace),We=ye(E);W&&re(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Ne,E.width,E.height):re(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,Ne,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(T,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);let me=i.get(E.depthTexture).__webglTexture,fe=ye(E);if(E.depthTexture.format===nr)re(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else if(E.depthTexture.format===jr)re(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function He(T){let E=i.get(T),W=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");je(E.__webglFramebuffer,T)}else if(W){E.__webglDepthbuffer=[];for(let me=0;me<6;me++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[me]),E.__webglDepthbuffer[me]=n.createRenderbuffer(),Ye(E.__webglDepthbuffer[me],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),Ye(E.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(T,E,W){let me=i.get(T);E!==void 0&&De(me.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&He(T)}function N(T){let E=T.texture,W=i.get(T),me=i.get(E);T.addEventListener("dispose",H),T.isWebGLMultipleRenderTargets!==!0&&(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=E.version,a.memory.textures++);let fe=T.isWebGLCubeRenderTarget===!0,ue=T.isWebGLMultipleRenderTargets===!0,Be=m(T)||o;if(fe){W.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(o&&E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[Te]=[];for(let Ne=0;Ne<E.mipmaps.length;Ne++)W.__webglFramebuffer[Te][Ne]=n.createFramebuffer()}else W.__webglFramebuffer[Te]=n.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Te=0;Te<E.mipmaps.length;Te++)W.__webglFramebuffer[Te]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ue)if(r.drawBuffers){let Te=T.texture;for(let Ne=0,We=Te.length;Ne<We;Ne++){let nt=i.get(Te[Ne]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&re(T)===!1){let Te=ue?E:[E];W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Ne=0;Ne<Te.length;Ne++){let We=Te[Ne];W.__webglColorRenderbuffer[Ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Ne]);let nt=s.convert(We.format,We.colorSpace),de=s.convert(We.type),St=b(We.internalFormat,nt,de,We.colorSpace,T.isXRRenderTarget===!0),pt=ye(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,St,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,W.__webglColorRenderbuffer[Ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(W.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),K(n.TEXTURE_CUBE_MAP,E,Be);for(let Te=0;Te<6;Te++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let Ne=0;Ne<E.mipmaps.length;Ne++)De(W.__webglFramebuffer[Te][Ne],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ne);else De(W.__webglFramebuffer[Te],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);v(E,Be)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){let Te=T.texture;for(let Ne=0,We=Te.length;Ne<We;Ne++){let nt=Te[Ne],de=i.get(nt);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),K(n.TEXTURE_2D,nt,Be),De(W.__webglFramebuffer,T,nt,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,0),v(nt,Be)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let Te=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?Te=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Te,me.__webglTexture),K(Te,E,Be),o&&E.mipmaps&&E.mipmaps.length>0)for(let Ne=0;Ne<E.mipmaps.length;Ne++)De(W.__webglFramebuffer[Ne],T,E,n.COLOR_ATTACHMENT0,Te,Ne);else De(W.__webglFramebuffer,T,E,n.COLOR_ATTACHMENT0,Te,0);v(E,Be)&&y(Te),t.unbindTexture()}T.depthBuffer&&He(T)}function _e(T){let E=m(T)||o,W=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let me=0,fe=W.length;me<fe;me++){let ue=W[me];if(v(ue,E)){let Be=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Te=i.get(ue).__webglTexture;t.bindTexture(Be,Te),y(Be),t.unbindTexture()}}}function ae(T){if(o&&T.samples>0&&re(T)===!1){let E=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],W=T.width,me=T.height,fe=n.COLOR_BUFFER_BIT,ue=[],Be=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(T),Ne=T.isWebGLMultipleRenderTargets===!0;if(Ne)for(let We=0;We<E.length;We++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let We=0;We<E.length;We++){ue.push(n.COLOR_ATTACHMENT0+We),T.depthBuffer&&ue.push(Be);let nt=Te.__ignoreDepthValues!==void 0?Te.__ignoreDepthValues:!1;if(nt===!1&&(T.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),Ne&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[We]),nt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Be]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Be])),Ne){let de=i.get(E[We]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,W,me,0,0,W,me,fe,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ne)for(let We=0;We<E.length;We++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,Te.__webglColorRenderbuffer[We]);let nt=i.get(E[We]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,nt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}}function ye(T){return Math.min(r.maxSamples,T.samples)}function re(T){let E=i.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ge(T){let E=a.render.frame;f.get(T)!==E&&(f.set(T,E),T.update())}function Pe(T,E){let W=T.colorSpace,me=T.format,fe=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Th||W!==rs&&W!==si&&(Tt.getTransfer(W)===Ct?o===!1?e.has("EXT_sRGB")===!0&&me===_i?(T.format=Th,T.minFilter=ii,T.generateMipmaps=!1):E=Ml.sRGBToLinear(E):(me!==_i||fe!==ws)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}this.allocateTextureUnit=D,this.resetTextureUnits=Z,this.setTexture2D=V,this.setTexture2DArray=te,this.setTexture3D=se,this.setTextureCube=ne,this.rebindTextures=Ke,this.setupRenderTarget=N,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=De,this.useMultisampledRTT=re}function gv(n,e,t){let i=t.isWebGL2;function r(s,a=si){let o,l=Tt.getTransfer(a);if(s===ws)return n.UNSIGNED_BYTE;if(s===sp)return n.UNSIGNED_SHORT_4_4_4_4;if(s===rp)return n.UNSIGNED_SHORT_5_5_5_1;if(s===Km)return n.BYTE;if(s===Qm)return n.SHORT;if(s===gu)return n.UNSIGNED_SHORT;if(s===ip)return n.INT;if(s===Ss)return n.UNSIGNED_INT;if(s===bs)return n.FLOAT;if(s===vi)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===jm)return n.ALPHA;if(s===_i)return n.RGBA;if(s===e0)return n.LUMINANCE;if(s===t0)return n.LUMINANCE_ALPHA;if(s===nr)return n.DEPTH_COMPONENT;if(s===jr)return n.DEPTH_STENCIL;if(s===Th)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===n0)return n.RED;if(s===ap)return n.RED_INTEGER;if(s===i0)return n.RG;if(s===op)return n.RG_INTEGER;if(s===lp)return n.RGBA_INTEGER;if(s===Bc||s===zc||s===Hc||s===kc)if(l===Ct)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===Bc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===zc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Hc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===kc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===Bc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===zc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Hc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===kc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Sf||s===bf||s===Tf||s===wf)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===Sf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===bf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Tf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===wf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===cp)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Af||s===Rf)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(s===Af)return l===Ct?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===Rf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Cf||s===Pf||s===If||s===Lf||s===Df||s===Nf||s===Uf||s===Of||s===Ff||s===Bf||s===zf||s===Hf||s===kf||s===Gf)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(s===Cf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Pf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===If)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Lf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Df)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Nf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Uf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Of)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ff)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Bf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===zf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Hf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===kf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Gf)return l===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Gc||s===Vf||s===Wf)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(s===Gc)return l===Ct?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Vf)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Wf)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===s0||s===Xf||s===qf||s===Yf)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(s===Gc)return o.COMPRESSED_RED_RGTC1_EXT;if(s===Xf)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===qf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Yf)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===tr?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}var zh=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},wt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},xv={type:"move"},Oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(h,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let f=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],u=f.position.distanceTo(c.position),p=.02,g=.005;h.inputState.pinching&&u>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xv)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Hh=class extends Rs{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,h=null,f=null,c=null,u=null,p=null,g=null,x=t.getContextAttributes(),m=null,d=null,v=[],y=[],b=new oe,I=null,A=new Sn;A.layers.enable(1),A.viewport=new zt;let C=new Sn;C.layers.enable(2),C.viewport=new zt;let H=[A,C],M=new zh;M.layers.enable(1),M.layers.enable(2);let S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let he=v[K];return he===void 0&&(he=new Oa,v[K]=he),he.getTargetRaySpace()},this.getControllerGrip=function(K){let he=v[K];return he===void 0&&(he=new Oa,v[K]=he),he.getGripSpace()},this.getHand=function(K){let he=v[K];return he===void 0&&(he=new Oa,v[K]=he),he.getHandSpace()};function k(K){let he=y.indexOf(K.inputSource);if(he===-1)return;let Re=v[he];Re!==void 0&&(Re.update(K.inputSource,K.frame,h||a),Re.dispatchEvent({type:K.type,data:K.inputSource}))}function Z(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",D);for(let K=0;K<v.length;K++){let he=y[K];he!==null&&(y[K]=null,v[K].disconnect(he))}S=null,U=null,e.setRenderTarget(m),p=null,u=null,c=null,r=null,d=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return c},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let he={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Dn(p.framebufferWidth,p.framebufferHeight,{format:_i,type:ws,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let he=null,Re=null,ze=null;x.depth&&(ze=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?jr:nr,Re=x.stencil?tr:Ss);let De={colorFormat:t.RGBA8,depthFormat:ze,scaleFactor:s};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(De),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),d=new Dn(u.textureWidth,u.textureHeight,{format:_i,type:ws,depthTexture:new Pl(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ye=e.properties.get(d);Ye.__ignoreDepthValues=u.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(o),Se.setContext(r),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function D(K){for(let he=0;he<K.removed.length;he++){let Re=K.removed[he],ze=y.indexOf(Re);ze>=0&&(y[ze]=null,v[ze].disconnect(Re))}for(let he=0;he<K.added.length;he++){let Re=K.added[he],ze=y.indexOf(Re);if(ze===-1){for(let Ye=0;Ye<v.length;Ye++)if(Ye>=y.length){y.push(Re),ze=Ye;break}else if(y[Ye]===null){y[Ye]=Re,ze=Ye;break}if(ze===-1)break}let De=v[ze];De&&De.connect(Re)}}let z=new L,V=new L;function te(K,he,Re){z.setFromMatrixPosition(he.matrixWorld),V.setFromMatrixPosition(Re.matrixWorld);let ze=z.distanceTo(V),De=he.projectionMatrix.elements,Ye=Re.projectionMatrix.elements,je=De[14]/(De[10]-1),He=De[14]/(De[10]+1),Ke=(De[9]+1)/De[5],N=(De[9]-1)/De[5],_e=(De[8]-1)/De[0],ae=(Ye[8]+1)/Ye[0],ye=je*_e,re=je*ae,Ge=ze/(-_e+ae),Pe=Ge*-_e;he.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Pe),K.translateZ(Ge),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let T=je+Ge,E=He+Ge,W=ye-Pe,me=re+(ze-Pe),fe=Ke*He/E*T,ue=N*He/E*T;K.projectionMatrix.makePerspective(W,me,fe,ue,T,E),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function se(K,he){he===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(he.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;M.near=C.near=A.near=K.near,M.far=C.far=A.far=K.far,(S!==M.near||U!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,U=M.far);let he=K.parent,Re=M.cameras;se(M,he);for(let ze=0;ze<Re.length;ze++)se(Re[ze],he);Re.length===2?te(M,A,C):M.projectionMatrix.copy(A.projectionMatrix),ne(K,M,he)};function ne(K,he,Re){Re===null?K.matrix.copy(he.matrixWorld):(K.matrix.copy(Re.matrixWorld),K.matrix.invert(),K.matrix.multiply(he.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(he.projectionMatrix),K.projectionMatrixInverse.copy(he.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ka*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)};let ce=null;function le(K,he){if(f=he.getViewerPose(h||a),g=he,f!==null){let Re=f.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let ze=!1;Re.length!==M.cameras.length&&(M.cameras.length=0,ze=!0);for(let De=0;De<Re.length;De++){let Ye=Re[De],je=null;if(p!==null)je=p.getViewport(Ye);else{let Ke=c.getViewSubImage(u,Ye);je=Ke.viewport,De===0&&(e.setRenderTargetTextures(d,Ke.colorTexture,u.ignoreDepthValues?void 0:Ke.depthStencilTexture),e.setRenderTarget(d))}let He=H[De];He===void 0&&(He=new Sn,He.layers.enable(De),He.viewport=new zt,H[De]=He),He.matrix.fromArray(Ye.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Ye.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(je.x,je.y,je.width,je.height),De===0&&(M.matrix.copy(He.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ze===!0&&M.cameras.push(He)}}for(let Re=0;Re<v.length;Re++){let ze=y[Re],De=v[Re];ze!==null&&De!==void 0&&De.update(ze,he,h||a)}ce&&ce(K,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),g=null}let Se=new gp;Se.setAnimationLoop(le),this.setAnimationLoop=function(K){ce=K},this.dispose=function(){}}};function yv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,mp(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,v,y,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),c(m,d)):d.isMeshPhongMaterial?(s(m,d),f(m,d)):d.isMeshStandardMaterial?(s(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,v,y):d.isSpriteMaterial?h(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===on&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===on&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*y,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function c(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===on&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function _v(n,e,t,i){let r={},s={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,y){let b=y.program;i.uniformBlockBinding(v,b)}function h(v,y){let b=r[v.id];b===void 0&&(g(v),b=f(v),r[v.id]=b,v.addEventListener("dispose",m));let I=y.program;i.updateUBOMapping(v,I);let A=e.render.frame;s[v.id]!==A&&(u(v),s[v.id]=A)}function f(v){let y=c();v.__bindingPointIndex=y;let b=n.createBuffer(),I=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,b),b}function c(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=r[v.id],b=v.uniforms,I=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,C=b.length;A<C;A++){let H=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,S=H.length;M<S;M++){let U=H[M];if(p(U,A,M,I)===!0){let k=U.__offset,Z=Array.isArray(U.value)?U.value:[U.value],D=0;for(let z=0;z<Z.length;z++){let V=Z[z],te=x(V);typeof V=="number"||typeof V=="boolean"?(U.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,k+D,U.__data)):V.isMatrix3?(U.__data[0]=V.elements[0],U.__data[1]=V.elements[1],U.__data[2]=V.elements[2],U.__data[3]=0,U.__data[4]=V.elements[3],U.__data[5]=V.elements[4],U.__data[6]=V.elements[5],U.__data[7]=0,U.__data[8]=V.elements[6],U.__data[9]=V.elements[7],U.__data[10]=V.elements[8],U.__data[11]=0):(V.toArray(U.__data,D),D+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,y,b,I){let A=v.value,C=y+"_"+b;if(I[C]===void 0)return typeof A=="number"||typeof A=="boolean"?I[C]=A:I[C]=A.clone(),!0;{let H=I[C];if(typeof A=="number"||typeof A=="boolean"){if(H!==A)return I[C]=A,!0}else if(H.equals(A)===!1)return H.copy(A),!0}return!1}function g(v){let y=v.uniforms,b=0,I=16;for(let C=0,H=y.length;C<H;C++){let M=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,U=M.length;S<U;S++){let k=M[S],Z=Array.isArray(k.value)?k.value:[k.value];for(let D=0,z=Z.length;D<z;D++){let V=Z[D],te=x(V),se=b%I;se!==0&&I-se<te.boundary&&(b+=I-se),k.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=te.storage}}}let A=b%I;return A>0&&(b+=I-A),v.__size=b,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(let v in r)n.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:h,dispose:d}}var Wa=class{constructor(e={}){let{canvas:t=C0(),context:i=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,d=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$t,this._useLegacyLights=!1,this.toneMapping=Ts,this.toneMappingExposure=1;let y=this,b=!1,I=0,A=0,C=null,H=-1,M=null,S=new zt,U=new zt,k=null,Z=new Ue(0),D=0,z=t.width,V=t.height,te=1,se=null,ne=null,ce=new zt(0,0,z,V),le=new zt(0,0,z,V),Se=!1,K=new Va,he=!1,Re=!1,ze=null,De=new Wt,Ye=new oe,je=new L,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ke(){return C===null?te:1}let N=i;function _e(w,G){for(let Y=0;Y<w.length;Y++){let J=w[Y],q=t.getContext(J,G);if(q!==null)return q}return null}try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uu}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",we,!1),N===null){let G=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&G.shift(),N=_e(G,w),N===null)throw _e(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ae,ye,re,Ge,Pe,T,E,W,me,fe,ue,Be,Te,Ne,We,nt,de,St,pt,Qe,Ve,Oe,st,At;function qt(){ae=new By(N),ye=new Ly(N,ae,e),ae.init(ye),Oe=new gv(N,ae,ye),re=new pv(N,ae,ye),Ge=new ky(N),Pe=new nv,T=new mv(N,ae,re,Pe,ye,Oe,Ge),E=new Ny(y),W=new Fy(y),me=new J0(N,ye),st=new Py(N,ae,me,ye),fe=new zy(N,me,Ge,st),ue=new Xy(N,fe,me,Ge),pt=new Wy(N,ye,T),nt=new Dy(Pe),Be=new tv(y,E,W,ae,ye,st,nt),Te=new yv(y,Pe),Ne=new sv,We=new hv(ae,ye),St=new Cy(y,E,W,re,ue,u,l),de=new dv(y,ue,ye),At=new _v(N,Ge,ye,re),Qe=new Iy(N,ae,Ge,ye),Ve=new Hy(N,ae,Ge,ye),Ge.programs=Be.programs,y.capabilities=ye,y.extensions=ae,y.properties=Pe,y.renderLists=Ne,y.shadowMap=de,y.state=re,y.info=Ge}qt();let lt=new Hh(y,N);this.xr=lt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(w){w!==void 0&&(te=w,this.setSize(z,V,!1))},this.getSize=function(w){return w.set(z,V)},this.setSize=function(w,G,Y=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,V=G,t.width=Math.floor(w*te),t.height=Math.floor(G*te),Y===!0&&(t.style.width=w+"px",t.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(z*te,V*te).floor()},this.setDrawingBufferSize=function(w,G,Y){z=w,V=G,te=Y,t.width=Math.floor(w*Y),t.height=Math.floor(G*Y),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(S)},this.getViewport=function(w){return w.copy(ce)},this.setViewport=function(w,G,Y,J){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,G,Y,J),re.viewport(S.copy(ce).multiplyScalar(te).floor())},this.getScissor=function(w){return w.copy(le)},this.setScissor=function(w,G,Y,J){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,G,Y,J),re.scissor(U.copy(le).multiplyScalar(te).floor())},this.getScissorTest=function(){return Se},this.setScissorTest=function(w){re.setScissorTest(Se=w)},this.setOpaqueSort=function(w){se=w},this.setTransparentSort=function(w){ne=w},this.getClearColor=function(w){return w.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(w=!0,G=!0,Y=!0){let J=0;if(w){let q=!1;if(C!==null){let Le=C.texture.format;q=Le===lp||Le===op||Le===ap}if(q){let Le=C.texture.type,ke=Le===ws||Le===Ss||Le===gu||Le===tr||Le===sp||Le===rp,qe=St.getClearColor(),Je=St.getClearAlpha(),at=qe.r,et=qe.g,it=qe.b;ke?(p[0]=at,p[1]=et,p[2]=it,p[3]=Je,N.clearBufferuiv(N.COLOR,0,p)):(g[0]=at,g[1]=et,g[2]=it,g[3]=Je,N.clearBufferiv(N.COLOR,0,g))}else J|=N.COLOR_BUFFER_BIT}G&&(J|=N.DEPTH_BUFFER_BIT),Y&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ne.dispose(),We.dispose(),Pe.dispose(),E.dispose(),W.dispose(),ue.dispose(),st.dispose(),At.dispose(),Be.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Rn),lt.removeEventListener("sessionend",Dt),ze&&(ze.dispose(),ze=null),Cn.stop()};function Me(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=Ge.autoReset,G=de.enabled,Y=de.autoUpdate,J=de.needsUpdate,q=de.type;qt(),Ge.autoReset=w,de.enabled=G,de.autoUpdate=Y,de.needsUpdate=J,de.type=q}function we(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ae(w){let G=w.target;G.removeEventListener("dispose",Ae),Ze(G)}function Ze(w){Xe(w),Pe.remove(w)}function Xe(w){let G=Pe.get(w).programs;G!==void 0&&(G.forEach(function(Y){Be.releaseProgram(Y)}),w.isShaderMaterial&&Be.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,Y,J,q,Le){G===null&&(G=He);let ke=q.isMesh&&q.matrixWorld.determinant()<0,qe=xm(w,G,Y,J,q);re.setMaterial(J,ke);let Je=Y.index,at=1;if(J.wireframe===!0){if(Je=fe.getWireframeAttribute(Y),Je===void 0)return;at=2}let et=Y.drawRange,it=Y.attributes.position,Zt=et.start*at,Wn=(et.start+et.count)*at;Le!==null&&(Zt=Math.max(Zt,Le.start*at),Wn=Math.min(Wn,(Le.start+Le.count)*at)),Je!==null?(Zt=Math.max(Zt,0),Wn=Math.min(Wn,Je.count)):it!=null&&(Zt=Math.max(Zt,0),Wn=Math.min(Wn,it.count));let rn=Wn-Zt;if(rn<0||rn===1/0)return;st.setup(q,J,qe,Y,Je);let $i,Gt=Qe;if(Je!==null&&($i=me.get(Je),Gt=Ve,Gt.setIndex($i)),q.isMesh)J.wireframe===!0?(re.setLineWidth(J.wireframeLinewidth*Ke()),Gt.setMode(N.LINES)):Gt.setMode(N.TRIANGLES);else if(q.isLine){let ct=J.linewidth;ct===void 0&&(ct=1),re.setLineWidth(ct*Ke()),q.isLineSegments?Gt.setMode(N.LINES):q.isLineLoop?Gt.setMode(N.LINE_LOOP):Gt.setMode(N.LINE_STRIP)}else q.isPoints?Gt.setMode(N.POINTS):q.isSprite&&Gt.setMode(N.TRIANGLES);if(q.isBatchedMesh)Gt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Gt.renderInstances(Zt,rn,q.count);else if(Y.isInstancedBufferGeometry){let ct=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dc=Math.min(Y.instanceCount,ct);Gt.renderInstances(Zt,rn,Dc)}else Gt.render(Zt,rn)};function It(w,G,Y){w.transparent===!0&&w.side===bn&&w.forceSinglePass===!1?(w.side=on,w.needsUpdate=!0,Do(w,G,Y),w.side=As,w.needsUpdate=!0,Do(w,G,Y),w.side=bn):Do(w,G,Y)}this.compile=function(w,G,Y=null){Y===null&&(Y=w),m=We.get(Y),m.init(),v.push(m),Y.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),w!==Y&&w.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(y._useLegacyLights);let J=new Set;return w.traverse(function(q){let Le=q.material;if(Le)if(Array.isArray(Le))for(let ke=0;ke<Le.length;ke++){let qe=Le[ke];It(qe,Y,q),J.add(qe)}else It(Le,Y,q),J.add(Le)}),v.pop(),m=null,J},this.compileAsync=function(w,G,Y=null){let J=this.compile(w,G,Y);return new Promise(q=>{function Le(){if(J.forEach(function(ke){Pe.get(ke).currentProgram.isReady()&&J.delete(ke)}),J.size===0){q(w);return}setTimeout(Le,10)}ae.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Lt=null;function sn(w){Lt&&Lt(w)}function Rn(){Cn.stop()}function Dt(){Cn.start()}let Cn=new gp;Cn.setAnimationLoop(sn),typeof self!="undefined"&&Cn.setContext(self),this.setAnimationLoop=function(w){Lt=w,lt.setAnimationLoop(w),w===null?Cn.stop():Cn.start()},lt.addEventListener("sessionstart",Rn),lt.addEventListener("sessionend",Dt),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(G),G=lt.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,G,C),m=We.get(w,v.length),m.init(),v.push(m),De.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),K.setFromProjectionMatrix(De),Re=this.localClippingEnabled,he=nt.init(this.clippingPlanes,Re),x=Ne.get(w,d.length),x.init(),d.push(x),Oi(w,G,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(se,ne),this.info.render.frame++,he===!0&&nt.beginShadows();let Y=m.state.shadowsArray;if(de.render(Y,w,G),he===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),St.render(x,w),m.setupLights(y._useLegacyLights),G.isArrayCamera){let J=G.cameras;for(let q=0,Le=J.length;q<Le;q++){let ke=J[q];uf(x,w,ke,ke.viewport)}}else uf(x,w,G);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(y,w,G),st.resetDefaultState(),H=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function Oi(w,G,Y,J){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){J&&je.setFromMatrixPosition(w.matrixWorld).applyMatrix4(De);let ke=ue.update(w),qe=w.material;qe.visible&&x.push(w,ke,qe,Y,je.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){let ke=ue.update(w),qe=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),je.copy(w.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),je.copy(ke.boundingSphere.center)),je.applyMatrix4(w.matrixWorld).applyMatrix4(De)),Array.isArray(qe)){let Je=ke.groups;for(let at=0,et=Je.length;at<et;at++){let it=Je[at],Zt=qe[it.materialIndex];Zt&&Zt.visible&&x.push(w,ke,Zt,Y,je.z,it)}}else qe.visible&&x.push(w,ke,qe,Y,je.z,null)}}let Le=w.children;for(let ke=0,qe=Le.length;ke<qe;ke++)Oi(Le[ke],G,Y,J)}function uf(w,G,Y,J){let q=w.opaque,Le=w.transmissive,ke=w.transparent;m.setupLightsView(Y),he===!0&&nt.setGlobalState(y.clippingPlanes,Y),Le.length>0&&gm(q,Le,G,Y),J&&re.viewport(S.copy(J)),q.length>0&&Lo(q,G,Y),Le.length>0&&Lo(Le,G,Y),ke.length>0&&Lo(ke,G,Y),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function gm(w,G,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;let Le=ye.isWebGL2;ze===null&&(ze=new Dn(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")?vi:ws,minFilter:Ha,samples:Le?4:0})),y.getDrawingBufferSize(Ye),Le?ze.setSize(Ye.x,Ye.y):ze.setSize(_l(Ye.x),_l(Ye.y));let ke=y.getRenderTarget();y.setRenderTarget(ze),y.getClearColor(Z),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear();let qe=y.toneMapping;y.toneMapping=Ts,Lo(w,Y,J),T.updateMultisampleRenderTarget(ze),T.updateRenderTargetMipmap(ze);let Je=!1;for(let at=0,et=G.length;at<et;at++){let it=G[at],Zt=it.object,Wn=it.geometry,rn=it.material,$i=it.group;if(rn.side===bn&&Zt.layers.test(J.layers)){let Gt=rn.side;rn.side=on,rn.needsUpdate=!0,ff(Zt,Y,J,Wn,rn,$i),rn.side=Gt,rn.needsUpdate=!0,Je=!0}}Je===!0&&(T.updateMultisampleRenderTarget(ze),T.updateRenderTargetMipmap(ze)),y.setRenderTarget(ke),y.setClearColor(Z,D),y.toneMapping=qe}function Lo(w,G,Y){let J=G.isScene===!0?G.overrideMaterial:null;for(let q=0,Le=w.length;q<Le;q++){let ke=w[q],qe=ke.object,Je=ke.geometry,at=J===null?ke.material:J,et=ke.group;qe.layers.test(Y.layers)&&ff(qe,G,Y,Je,at,et)}}function ff(w,G,Y,J,q,Le){w.onBeforeRender(y,G,Y,J,q,Le),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(y,G,Y,J,w,Le),q.transparent===!0&&q.side===bn&&q.forceSinglePass===!1?(q.side=on,q.needsUpdate=!0,y.renderBufferDirect(Y,G,J,q,w,Le),q.side=As,q.needsUpdate=!0,y.renderBufferDirect(Y,G,J,q,w,Le),q.side=bn):y.renderBufferDirect(Y,G,J,q,w,Le),w.onAfterRender(y,G,Y,J,q,Le)}function Do(w,G,Y){G.isScene!==!0&&(G=He);let J=Pe.get(w),q=m.state.lights,Le=m.state.shadowsArray,ke=q.state.version,qe=Be.getParameters(w,q.state,Le,G,Y),Je=Be.getProgramCacheKey(qe),at=J.programs;J.environment=w.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(w.isMeshStandardMaterial?W:E).get(w.envMap||J.environment),at===void 0&&(w.addEventListener("dispose",Ae),at=new Map,J.programs=at);let et=at.get(Je);if(et!==void 0){if(J.currentProgram===et&&J.lightsStateVersion===ke)return pf(w,qe),et}else qe.uniforms=Be.getUniforms(w),w.onBuild(Y,qe,y),w.onBeforeCompile(qe,y),et=Be.acquireProgram(qe,Je),at.set(Je,et),J.uniforms=qe.uniforms;let it=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(it.clippingPlanes=nt.uniform),pf(w,qe),J.needsLights=_m(w),J.lightsStateVersion=ke,J.needsLights&&(it.ambientLightColor.value=q.state.ambient,it.lightProbe.value=q.state.probe,it.directionalLights.value=q.state.directional,it.directionalLightShadows.value=q.state.directionalShadow,it.spotLights.value=q.state.spot,it.spotLightShadows.value=q.state.spotShadow,it.rectAreaLights.value=q.state.rectArea,it.ltc_1.value=q.state.rectAreaLTC1,it.ltc_2.value=q.state.rectAreaLTC2,it.pointLights.value=q.state.point,it.pointLightShadows.value=q.state.pointShadow,it.hemisphereLights.value=q.state.hemi,it.directionalShadowMap.value=q.state.directionalShadowMap,it.directionalShadowMatrix.value=q.state.directionalShadowMatrix,it.spotShadowMap.value=q.state.spotShadowMap,it.spotLightMatrix.value=q.state.spotLightMatrix,it.spotLightMap.value=q.state.spotLightMap,it.pointShadowMap.value=q.state.pointShadowMap,it.pointShadowMatrix.value=q.state.pointShadowMatrix),J.currentProgram=et,J.uniformsList=null,et}function df(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=$r.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function pf(w,G){let Y=Pe.get(w);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function xm(w,G,Y,J,q){G.isScene!==!0&&(G=He),T.resetTextureUnits();let Le=G.fog,ke=J.isMeshStandardMaterial?G.environment:null,qe=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:rs,Je=(J.isMeshStandardMaterial?W:E).get(J.envMap||ke),at=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,et=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),it=!!Y.morphAttributes.position,Zt=!!Y.morphAttributes.normal,Wn=!!Y.morphAttributes.color,rn=Ts;J.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(rn=y.toneMapping);let $i=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Gt=$i!==void 0?$i.length:0,ct=Pe.get(J),Dc=m.state.lights;if(he===!0&&(Re===!0||w!==M)){let ti=w===M&&J.id===H;nt.setState(J,w,ti)}let Yt=!1;J.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==Dc.state.version||ct.outputColorSpace!==qe||q.isBatchedMesh&&ct.batching===!1||!q.isBatchedMesh&&ct.batching===!0||q.isInstancedMesh&&ct.instancing===!1||!q.isInstancedMesh&&ct.instancing===!0||q.isSkinnedMesh&&ct.skinning===!1||!q.isSkinnedMesh&&ct.skinning===!0||q.isInstancedMesh&&ct.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ct.instancingColor===!1&&q.instanceColor!==null||ct.envMap!==Je||J.fog===!0&&ct.fog!==Le||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==nt.numPlanes||ct.numIntersection!==nt.numIntersection)||ct.vertexAlphas!==at||ct.vertexTangents!==et||ct.morphTargets!==it||ct.morphNormals!==Zt||ct.morphColors!==Wn||ct.toneMapping!==rn||ye.isWebGL2===!0&&ct.morphTargetsCount!==Gt)&&(Yt=!0):(Yt=!0,ct.__version=J.version);let Xs=ct.currentProgram;Yt===!0&&(Xs=Do(J,G,q));let mf=!1,ba=!1,Nc=!1,vn=Xs.getUniforms(),qs=ct.uniforms;if(re.useProgram(Xs.program)&&(mf=!0,ba=!0,Nc=!0),J.id!==H&&(H=J.id,ba=!0),mf||M!==w){vn.setValue(N,"projectionMatrix",w.projectionMatrix),vn.setValue(N,"viewMatrix",w.matrixWorldInverse);let ti=vn.map.cameraPosition;ti!==void 0&&ti.setValue(N,je.setFromMatrixPosition(w.matrixWorld)),ye.logarithmicDepthBuffer&&vn.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&vn.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,ba=!0,Nc=!0)}if(q.isSkinnedMesh){vn.setOptional(N,q,"bindMatrix"),vn.setOptional(N,q,"bindMatrixInverse");let ti=q.skeleton;ti&&(ye.floatVertexTextures?(ti.boneTexture===null&&ti.computeBoneTexture(),vn.setValue(N,"boneTexture",ti.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(vn.setOptional(N,q,"batchingTexture"),vn.setValue(N,"batchingTexture",q._matricesTexture,T));let Uc=Y.morphAttributes;if((Uc.position!==void 0||Uc.normal!==void 0||Uc.color!==void 0&&ye.isWebGL2===!0)&&pt.update(q,Y,Xs),(ba||ct.receiveShadow!==q.receiveShadow)&&(ct.receiveShadow=q.receiveShadow,vn.setValue(N,"receiveShadow",q.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(qs.envMap.value=Je,qs.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),ba&&(vn.setValue(N,"toneMappingExposure",y.toneMappingExposure),ct.needsLights&&ym(qs,Nc),Le&&J.fog===!0&&Te.refreshFogUniforms(qs,Le),Te.refreshMaterialUniforms(qs,J,te,V,ze),$r.upload(N,df(ct),qs,T)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&($r.upload(N,df(ct),qs,T),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&vn.setValue(N,"center",q.center),vn.setValue(N,"modelViewMatrix",q.modelViewMatrix),vn.setValue(N,"normalMatrix",q.normalMatrix),vn.setValue(N,"modelMatrix",q.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let ti=J.uniformsGroups;for(let Oc=0,vm=ti.length;Oc<vm;Oc++)if(ye.isWebGL2){let gf=ti[Oc];At.update(gf,Xs),At.bind(gf,Xs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Xs}function ym(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function _m(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,G,Y){Pe.get(w.texture).__webglTexture=G,Pe.get(w.depthTexture).__webglTexture=Y;let J=Pe.get(w);J.__hasExternalTextures=!0,J.__hasExternalTextures&&(J.__autoAllocateDepthBuffer=Y===void 0,J.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,G){let Y=Pe.get(w);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,Y=0){C=w,I=G,A=Y;let J=!0,q=null,Le=!1,ke=!1;if(w){let Je=Pe.get(w);Je.__useDefaultFramebuffer!==void 0?(re.bindFramebuffer(N.FRAMEBUFFER,null),J=!1):Je.__webglFramebuffer===void 0?T.setupRenderTarget(w):Je.__hasExternalTextures&&T.rebindTextures(w,Pe.get(w.texture).__webglTexture,Pe.get(w.depthTexture).__webglTexture);let at=w.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(ke=!0);let et=Pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(et[G])?q=et[G][Y]:q=et[G],Le=!0):ye.isWebGL2&&w.samples>0&&T.useMultisampledRTT(w)===!1?q=Pe.get(w).__webglMultisampledFramebuffer:Array.isArray(et)?q=et[Y]:q=et,S.copy(w.viewport),U.copy(w.scissor),k=w.scissorTest}else S.copy(ce).multiplyScalar(te).floor(),U.copy(le).multiplyScalar(te).floor(),k=Se;if(re.bindFramebuffer(N.FRAMEBUFFER,q)&&ye.drawBuffers&&J&&re.drawBuffers(w,q),re.viewport(S),re.scissor(U),re.setScissorTest(k),Le){let Je=Pe.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Je.__webglTexture,Y)}else if(ke){let Je=Pe.get(w.texture),at=G||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Je.__webglTexture,Y||0,at)}H=-1},this.readRenderTargetPixels=function(w,G,Y,J,q,Le,ke){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(qe=qe[ke]),qe){re.bindFramebuffer(N.FRAMEBUFFER,qe);try{let Je=w.texture,at=Je.format,et=Je.type;if(at!==_i&&Oe.convert(at)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let it=et===vi&&(ae.has("EXT_color_buffer_half_float")||ye.isWebGL2&&ae.has("EXT_color_buffer_float"));if(et!==ws&&Oe.convert(et)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(et===bs&&(ye.isWebGL2||ae.has("OES_texture_float")||ae.has("WEBGL_color_buffer_float")))&&!it){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-J&&Y>=0&&Y<=w.height-q&&N.readPixels(G,Y,J,q,Oe.convert(at),Oe.convert(et),Le)}finally{let Je=C!==null?Pe.get(C).__webglFramebuffer:null;re.bindFramebuffer(N.FRAMEBUFFER,Je)}}},this.copyFramebufferToTexture=function(w,G,Y=0){let J=Math.pow(2,-Y),q=Math.floor(G.image.width*J),Le=Math.floor(G.image.height*J);T.setTexture2D(G,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,w.x,w.y,q,Le),re.unbindTexture()},this.copyTextureToTexture=function(w,G,Y,J=0){let q=G.image.width,Le=G.image.height,ke=Oe.convert(Y.format),qe=Oe.convert(Y.type);T.setTexture2D(Y,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment),G.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,J,w.x,w.y,q,Le,ke,qe,G.image.data):G.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,J,w.x,w.y,G.mipmaps[0].width,G.mipmaps[0].height,ke,G.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,J,w.x,w.y,ke,qe,G.image),J===0&&Y.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),re.unbindTexture()},this.copyTextureToTexture3D=function(w,G,Y,J,q=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Le=w.max.x-w.min.x+1,ke=w.max.y-w.min.y+1,qe=w.max.z-w.min.z+1,Je=Oe.convert(J.format),at=Oe.convert(J.type),et;if(J.isData3DTexture)T.setTexture3D(J,0),et=N.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)T.setTexture2DArray(J,0),et=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,J.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,J.unpackAlignment);let it=N.getParameter(N.UNPACK_ROW_LENGTH),Zt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Wn=N.getParameter(N.UNPACK_SKIP_PIXELS),rn=N.getParameter(N.UNPACK_SKIP_ROWS),$i=N.getParameter(N.UNPACK_SKIP_IMAGES),Gt=Y.isCompressedTexture?Y.mipmaps[q]:Y.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,Gt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Gt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,w.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,w.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,w.min.z),Y.isDataTexture||Y.isData3DTexture?N.texSubImage3D(et,q,G.x,G.y,G.z,Le,ke,qe,Je,at,Gt.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(et,q,G.x,G.y,G.z,Le,ke,qe,Je,Gt.data)):N.texSubImage3D(et,q,G.x,G.y,G.z,Le,ke,qe,Je,at,Gt),N.pixelStorei(N.UNPACK_ROW_LENGTH,it),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Zt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wn),N.pixelStorei(N.UNPACK_SKIP_ROWS,rn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,$i),q===0&&J.generateMipmaps&&N.generateMipmap(et),re.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),re.unbindTexture()},this.resetState=function(){I=0,A=0,C=null,re.reset(),st.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===xu?"display-p3":"srgb",t.unpackColorSpace=Tt.workingColorSpace===Zl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===$t?ir:hp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ir?$t:rs}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},kh=class extends Wa{};kh.prototype.isWebGL1Renderer=!0;var Il=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ia=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ll=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new L,Xa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),r=Rt(r,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qa=class extends ki{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kr,Ca=new L,Gr=new L,Vr=new L,Wr=new oe,Pa=new oe,Ep=new Wt,nl=new L,Ia=new L,il=new L,Fd=new oe,fh=new oe,Bd=new oe,Dl=class extends ln{constructor(e=new qa){if(super(),this.isSprite=!0,this.type="Sprite",kr===void 0){kr=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ll(t,5);kr.setIndex([0,1,2,0,2,3]),kr.setAttribute("position",new Xa(i,3,0,!1)),kr.setAttribute("uv",new Xa(i,2,3,!1))}this.geometry=kr,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),Ep.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Vr.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;sl(nl.set(-.5,-.5,0),Vr,a,Gr,r,s),sl(Ia.set(.5,-.5,0),Vr,a,Gr,r,s),sl(il.set(.5,.5,0),Vr,a,Gr,r,s),Fd.set(0,0),fh.set(1,0),Bd.set(1,1);let o=e.ray.intersectTriangle(nl,Ia,il,!1,Ca);if(o===null&&(sl(Ia.set(-.5,.5,0),Vr,a,Gr,r,s),fh.set(0,1),o=e.ray.intersectTriangle(nl,il,Ia,!1,Ca),o===null))return;let l=e.ray.origin.distanceTo(Ca);l<e.near||l>e.far||t.push({distance:l,point:Ca.clone(),uv:er.getInterpolation(Ca,nl,Ia,il,Fd,fh,Bd,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function sl(n,e,t,i,r,s){Wr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Pa.x=s*Wr.x-r*Wr.y,Pa.y=r*Wr.x+s*Wr.y):Pa.copy(Wr),n.copy(e),n.x+=Pa.x,n.y+=Pa.y,n.applyMatrix4(Ep)}var Ya=class extends ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zd=new L,Hd=new L,kd=new Wt,dh=new Ga,rl=new ar,Gh=class extends ln{constructor(e=new Ot,t=new Ya){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)zd.fromBufferAttribute(t,r-1),Hd.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=zd.distanceTo(Hd);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(r),rl.radius+=s,e.ray.intersectsSphere(rl)===!1)return;kd.copy(r).invert(),dh.copy(e.ray).applyMatrix4(kd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=new L,f=new L,c=new L,u=new L,p=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){let d=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let y=d,b=v-1;y<b;y+=p){let I=g.getX(y),A=g.getX(y+1);if(h.fromBufferAttribute(m,I),f.fromBufferAttribute(m,A),dh.distanceSqToSegment(h,f,u,c)>l)continue;u.applyMatrix4(this.matrixWorld);let H=e.ray.origin.distanceTo(u);H<e.near||H>e.far||t.push({distance:H,point:c.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let y=d,b=v-1;y<b;y+=p){if(h.fromBufferAttribute(m,y),f.fromBufferAttribute(m,y+1),dh.distanceSqToSegment(h,f,u,c)>l)continue;u.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(u);A<e.near||A>e.far||t.push({distance:A,point:c.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}},Gd=new L,Vd=new L,Nl=class extends Gh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Gd.fromBufferAttribute(t,r),Vd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Gd.distanceTo(Vd);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sa=class extends ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wd=new Wt,Vh=new Ga,al=new ar,ol=new L,Za=class extends ln{constructor(e=new Ot,t=new sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(r),al.radius+=s,e.ray.intersectsSphere(al)===!1)return;Wd.copy(r).invert(),Vh.copy(e.ray).applyMatrix4(Wd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,c=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=u,x=p;g<x;g++){let m=h.getX(g);ol.fromBufferAttribute(c,m),Xd(ol,m,l,r,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,x=p;g<x;g++)ol.fromBufferAttribute(c,g),Xd(ol,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Xd(n,e,t,i,r,s,a){let o=Vh.distanceSqToPoint(n);if(o<t){let l=new L;Vh.closestPointToPoint(n,l),l.applyMatrix4(i);let h=r.ray.origin.distanceTo(l);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Ul=class extends ri{constructor(e,t,i,r,s,a,o,l,h){super(e,t,i,r,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,h;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),h=i[r]-a,h<0)o=r+1;else if(h>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let f=i[r],u=i[r+1]-f,p=(a-f)/u;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new oe:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,r=[],s=[],a=[],o=new L,l=new Wt;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new L)}s[0]=new L,a[0]=new L;let h=Number.MAX_VALUE,f=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=h&&(h=f,i.set(1,0,0)),c<=h&&(h=c,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(jt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(jt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ja=class extends ai{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new oe,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=l-this.aX,p=h-this.aY;l=u*f-p*c+this.aX,h=u*c+p*f+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wh=class extends Ja{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vu(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){r(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,f,c){let u=(a-s)/h-(o-s)/(h+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+c)+(l-o)/c;u*=f,p*=f,r(a,o,u,p)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var ll=new L,ph=new vu,mh=new vu,gh=new vu,Xh=class extends ai{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,f;this.closed||o>0?h=r[(o-1)%s]:(ll.subVectors(r[0],r[1]).add(r[0]),h=ll);let c=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(ll.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=ll),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(c),p),x=Math.pow(c.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(f),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ph.initNonuniformCatmullRom(h.x,c.x,u.x,f.x,g,x,m),mh.initNonuniformCatmullRom(h.y,c.y,u.y,f.y,g,x,m),gh.initNonuniformCatmullRom(h.z,c.z,u.z,f.z,g,x,m)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(h.x,c.x,u.x,f.x,this.tension),mh.initCatmullRom(h.y,c.y,u.y,f.y,this.tension),gh.initCatmullRom(h.z,c.z,u.z,f.z,this.tension));return i.set(ph.calc(l),mh.calc(l),gh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qd(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function vv(n,e){let t=1-n;return t*t*e}function Mv(n,e){return 2*(1-n)*n*e}function Ev(n,e){return n*n*e}function Fa(n,e,t,i){return vv(n,e)+Mv(n,t)+Ev(n,i)}function Sv(n,e){let t=1-n;return t*t*t*e}function bv(n,e){let t=1-n;return 3*t*t*n*e}function Tv(n,e){return 3*(1-n)*n*n*e}function wv(n,e){return n*n*n*e}function Ba(n,e,t,i,r){return Sv(n,e)+bv(n,t)+Tv(n,i)+wv(n,r)}var Ol=class extends ai{constructor(e=new oe,t=new oe,i=new oe,r=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new oe){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ba(e,r.x,s.x,a.x,o.x),Ba(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qh=class extends ai{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ba(e,r.x,s.x,a.x,o.x),Ba(e,r.y,s.y,a.y,o.y),Ba(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fl=class extends ai{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yh=class extends ai{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends ai{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Fa(e,r.x,s.x,a.x),Fa(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zh=class extends ai{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Fa(e,r.x,s.x,a.x),Fa(e,r.y,s.y,a.y),Fa(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],h=r[a],f=r[a>r.length-2?r.length-1:a+1],c=r[a>r.length-3?r.length-1:a+2];return i.set(qd(o,l.x,h.x,f.x,c.x),qd(o,l.y,h.y,f.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new oe().fromArray(r))}return this}},Jh=Object.freeze({__proto__:null,ArcCurve:Wh,CatmullRomCurve3:Xh,CubicBezierCurve:Ol,CubicBezierCurve3:qh,EllipseCurve:Ja,LineCurve:Fl,LineCurve3:Yh,QuadraticBezierCurve:Bl,QuadraticBezierCurve3:Zh,SplineCurve:zl}),$h=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let f=l[h];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Jh[r.type]().fromJSON(r))}return this}},$a=class extends $h{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Fl(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Bl(this.currentPoint.clone(),new oe(e,t),new oe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new Ol(this.currentPoint.clone(),new oe(e,t),new oe(i,r),new oe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new zl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let h=new Ja(e,t,i,r,s,a,o,l);if(this.curves.length>0){let c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hl=class n extends Ot{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=jt(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],h=[],f=1/t,c=new L,u=new oe,p=new L,g=new L,x=new L,m=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=t;v++){let y=i+v*f*r,b=Math.sin(y),I=Math.cos(y);for(let A=0;A<=e.length-1;A++){c.x=e[A].x*b,c.y=e[A].y,c.z=e[A].x*I,a.push(c.x,c.y,c.z),u.x=v/t,u.y=A/(e.length-1),o.push(u.x,u.y);let C=l[3*A+0]*b,H=l[3*A+1],M=l[3*A+0]*I;h.push(C,H,M)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let b=y+v*e.length,I=b,A=b+e.length,C=b+e.length+1,H=b+1;s.push(I,A,H),s.push(C,H,A)}this.setIndex(s),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},as=class n extends Hl{constructor(e=1,t=1,i=4,r=8){let s=new $a;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},kl=class n extends Ot{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],h=new L,f=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,u=3;c<=t;c++,u+=3){let p=i+c/t*r;h.x=e*Math.cos(p),h.y=e*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let c=1;c<=t;c++)s.push(c,c+1,0);this.setIndex(s),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yn=class n extends Ot{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let h=this;r=Math.floor(r),s=Math.floor(s);let f=[],c=[],u=[],p=[],g=0,x=[],m=i/2,d=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(p,2));function v(){let b=new L,I=new L,A=0,C=(t-e)/i;for(let H=0;H<=s;H++){let M=[],S=H/s,U=S*(t-e)+e;for(let k=0;k<=r;k++){let Z=k/r,D=Z*l+o,z=Math.sin(D),V=Math.cos(D);I.x=U*z,I.y=-S*i+m,I.z=U*V,c.push(I.x,I.y,I.z),b.set(z,C,V).normalize(),u.push(b.x,b.y,b.z),p.push(Z,1-S),M.push(g++)}x.push(M)}for(let H=0;H<r;H++)for(let M=0;M<s;M++){let S=x[M][H],U=x[M+1][H],k=x[M+1][H+1],Z=x[M][H+1];f.push(S,U,Z),f.push(U,k,Z),A+=6}h.addGroup(d,A,0),d+=A}function y(b){let I=g,A=new oe,C=new L,H=0,M=b===!0?e:t,S=b===!0?1:-1;for(let k=1;k<=r;k++)c.push(0,m*S,0),u.push(0,S,0),p.push(.5,.5),g++;let U=g;for(let k=0;k<=r;k++){let D=k/r*l+o,z=Math.cos(D),V=Math.sin(D);C.x=M*V,C.y=m*S,C.z=M*z,c.push(C.x,C.y,C.z),u.push(0,S,0),A.x=z*.5+.5,A.y=V*.5*S+.5,p.push(A.x,A.y),g++}for(let k=0;k<r;k++){let Z=I+k,D=U+k;b===!0?f.push(D,D+1,Z):f.push(D+1,D,Z),H+=3}h.addGroup(d,H,b===!0?1:2),d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},os=class n extends Yn{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ka=class n extends Ot{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),h(i),f(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new L,b=new L,I=new L;for(let A=0;A<t.length;A+=3)p(t[A+0],y),p(t[A+1],b),p(t[A+2],I),l(y,b,I,v)}function l(v,y,b,I){let A=I+1,C=[];for(let H=0;H<=A;H++){C[H]=[];let M=v.clone().lerp(b,H/A),S=y.clone().lerp(b,H/A),U=A-H;for(let k=0;k<=U;k++)k===0&&H===A?C[H][k]=M:C[H][k]=M.clone().lerp(S,k/U)}for(let H=0;H<A;H++)for(let M=0;M<2*(A-H)-1;M++){let S=Math.floor(M/2);M%2===0?(u(C[H][S+1]),u(C[H+1][S]),u(C[H][S])):(u(C[H][S+1]),u(C[H+1][S+1]),u(C[H+1][S]))}}function h(v){let y=new L;for(let b=0;b<s.length;b+=3)y.x=s[b+0],y.y=s[b+1],y.z=s[b+2],y.normalize().multiplyScalar(v),s[b+0]=y.x,s[b+1]=y.y,s[b+2]=y.z}function f(){let v=new L;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];let b=m(v)/2/Math.PI+.5,I=d(v)/Math.PI+.5;a.push(b,1-I)}g(),c()}function c(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],I=a[v+4],A=Math.max(y,b,I),C=Math.min(y,b,I);A>.9&&C<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),I<.2&&(a[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function p(v,y){let b=v*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let v=new L,y=new L,b=new L,I=new L,A=new oe,C=new oe,H=new oe;for(let M=0,S=0;M<s.length;M+=9,S+=6){v.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),b.set(s[M+6],s[M+7],s[M+8]),A.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),H.set(a[S+4],a[S+5]),I.copy(v).add(y).add(b).divideScalar(3);let U=m(I);x(A,S+0,v,U),x(C,S+2,y,U),x(H,S+4,b,U)}}function x(v,y,b,I){I<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=I/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Is=class extends $a{constructor(e){super(e),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new $a().fromJSON(r))}return this}},Av={triangulate:function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Sp(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,h,f,c,u,p;if(i&&(s=Lv(n,e,s,t)),n.length>80*t){o=h=n[0],l=f=n[1];for(let g=t;g<r;g+=t)c=n[g],u=n[g+1],c<o&&(o=c),u<l&&(l=u),c>h&&(h=c),u>f&&(f=u);p=Math.max(h-o,f-l),p=p!==0?32767/p:0}return Qa(s,a,t,o,l,p,0),a}};function Sp(n,e,t,i,r){let s,a;if(r===Vv(n,e,t,i)>0)for(s=e;s<t;s+=i)a=Yd(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=Yd(s,n[s],n[s+1],a);return a&&Kl(a,a.next)&&(eo(a),a=a.next),a}function or(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Kl(t,t.next)||Vt(t.prev,t,t.next)===0)){if(eo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Qa(n,e,t,i,r,s,a){if(!n)return;!a&&s&&Fv(n,i,r,s);let o=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,s?Cv(n,i,r,s):Rv(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(h.i/t|0),eo(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=Pv(or(n),e,t),Qa(n,e,t,i,r,s,2)):a===2&&Iv(n,e,t,i,r,s):Qa(or(n),e,t,i,r,s,1);break}}}function Rv(n){let e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,h=i.y,f=r<s?r<a?r:a:s<a?s:a,c=o<l?o<h?o:h:l<h?l:h,u=r>s?r>a?r:a:s>a?s:a,p=o>l?o>h?o:h:l>h?l:h,g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=u&&g.y>=c&&g.y<=p&&Yr(r,o,s,l,a,h,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cv(n,e,t,i){let r=n.prev,s=n,a=n.next;if(Vt(r,s,a)>=0)return!1;let o=r.x,l=s.x,h=a.x,f=r.y,c=s.y,u=a.y,p=o<l?o<h?o:h:l<h?l:h,g=f<c?f<u?f:u:c<u?c:u,x=o>l?o>h?o:h:l>h?l:h,m=f>c?f>u?f:u:c>u?c:u,d=Kh(p,g,e,t,i),v=Kh(x,m,e,t,i),y=n.prevZ,b=n.nextZ;for(;y&&y.z>=d&&b&&b.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Yr(o,f,l,c,h,u,y.x,y.y)&&Vt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&Yr(o,f,l,c,h,u,b.x,b.y)&&Vt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Yr(o,f,l,c,h,u,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&Yr(o,f,l,c,h,u,b.x,b.y)&&Vt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Pv(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!Kl(r,s)&&bp(r,i,i.next,s)&&ja(r,s)&&ja(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),eo(i),eo(i.next),i=n=s),i=i.next}while(i!==n);return or(i)}function Iv(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hv(a,o)){let l=Tp(a,o);a=or(a,a.next),l=or(l,l.next),Qa(a,e,t,i,r,s,0),Qa(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Lv(n,e,t,i){let r=[],s,a,o,l,h;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,h=Sp(n,o,l,i,!1),h===h.next&&(h.steiner=!0),r.push(zv(h));for(r.sort(Dv),s=0;s<r.length;s++)t=Nv(r[s],t);return t}function Dv(n,e){return n.x-e.x}function Nv(n,e){let t=Uv(n,e);if(!t)return e;let i=Tp(t,n);return or(i,i.next),or(t,t.next)}function Uv(n,e){let t=e,i=-1/0,r,s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=s&&u>i&&(i=u,r=t.x<t.next.x?t:t.next,u===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,h=r.y,f=1/0,c;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Yr(a<h?s:i,a,l,h,a<h?i:s,a,t.x,t.y)&&(c=Math.abs(a-t.y)/(s-t.x),ja(t,n)&&(c<f||c===f&&(t.x>r.x||t.x===r.x&&Ov(r,t)))&&(r=t,f=c)),t=t.next;while(t!==o);return r}function Ov(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function Fv(n,e,t,i){let r=n;do r.z===0&&(r.z=Kh(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Bv(r)}function Bv(n){let e,t,i,r,s,a,o,l,h=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<h&&(o++,i=i.nextZ,!!i);e++);for(l=h;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,h*=2}while(a>1);return n}function Kh(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function zv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Yr(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Hv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!kv(n,e)&&(ja(n,e)&&ja(e,n)&&Gv(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||Kl(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Kl(n,e){return n.x===e.x&&n.y===e.y}function bp(n,e,t,i){let r=hl(Vt(n,e,t)),s=hl(Vt(n,e,i)),a=hl(Vt(t,i,n)),o=hl(Vt(t,i,e));return!!(r!==s&&a!==o||r===0&&cl(n,t,e)||s===0&&cl(n,i,e)||a===0&&cl(t,n,i)||o===0&&cl(t,e,i))}function cl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function hl(n){return n>0?1:n<0?-1:0}function kv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&bp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ja(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function Gv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Tp(n,e){let t=new Qh(n.i,n.x,n.y),i=new Qh(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Yd(n,e,t,i){let r=new Qh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function eo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Vv(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var za=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Zd(e),Jd(i,e);let a=e.length;t.forEach(Zd);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Jd(i,t[l]);let o=Av.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Zd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Jd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var lr=class n extends Ot{constructor(e=new Is([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new ut(r,3)),this.setAttribute("uv",new ut(s,2)),this.computeVertexNormals();function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Wv,y,b=!1,I,A,C,H;d&&(y=d.getSpacedPoints(f),b=!0,u=!1,I=d.computeFrenetFrames(f,!1),A=new L,C=new L,H=new L),u||(m=0,p=0,g=0,x=0);let M=o.extractPoints(h),S=M.shape,U=M.holes;if(!za.isClockWise(S)){S=S.reverse();for(let N=0,_e=U.length;N<_e;N++){let ae=U[N];za.isClockWise(ae)&&(U[N]=ae.reverse())}}let Z=za.triangulateShape(S,U),D=S;for(let N=0,_e=U.length;N<_e;N++){let ae=U[N];S=S.concat(ae)}function z(N,_e,ae){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(_e,ae)}let V=S.length,te=Z.length;function se(N,_e,ae){let ye,re,Ge,Pe=N.x-_e.x,T=N.y-_e.y,E=ae.x-N.x,W=ae.y-N.y,me=Pe*Pe+T*T,fe=Pe*W-T*E;if(Math.abs(fe)>Number.EPSILON){let ue=Math.sqrt(me),Be=Math.sqrt(E*E+W*W),Te=_e.x-T/ue,Ne=_e.y+Pe/ue,We=ae.x-W/Be,nt=ae.y+E/Be,de=((We-Te)*W-(nt-Ne)*E)/(Pe*W-T*E);ye=Te+Pe*de-N.x,re=Ne+T*de-N.y;let St=ye*ye+re*re;if(St<=2)return new oe(ye,re);Ge=Math.sqrt(St/2)}else{let ue=!1;Pe>Number.EPSILON?E>Number.EPSILON&&(ue=!0):Pe<-Number.EPSILON?E<-Number.EPSILON&&(ue=!0):Math.sign(T)===Math.sign(W)&&(ue=!0),ue?(ye=-T,re=Pe,Ge=Math.sqrt(me)):(ye=Pe,re=T,Ge=Math.sqrt(me/2))}return new oe(ye/Ge,re/Ge)}let ne=[];for(let N=0,_e=D.length,ae=_e-1,ye=N+1;N<_e;N++,ae++,ye++)ae===_e&&(ae=0),ye===_e&&(ye=0),ne[N]=se(D[N],D[ae],D[ye]);let ce=[],le,Se=ne.concat();for(let N=0,_e=U.length;N<_e;N++){let ae=U[N];le=[];for(let ye=0,re=ae.length,Ge=re-1,Pe=ye+1;ye<re;ye++,Ge++,Pe++)Ge===re&&(Ge=0),Pe===re&&(Pe=0),le[ye]=se(ae[ye],ae[Ge],ae[Pe]);ce.push(le),Se=Se.concat(le)}for(let N=0;N<m;N++){let _e=N/m,ae=p*Math.cos(_e*Math.PI/2),ye=g*Math.sin(_e*Math.PI/2)+x;for(let re=0,Ge=D.length;re<Ge;re++){let Pe=z(D[re],ne[re],ye);De(Pe.x,Pe.y,-ae)}for(let re=0,Ge=U.length;re<Ge;re++){let Pe=U[re];le=ce[re];for(let T=0,E=Pe.length;T<E;T++){let W=z(Pe[T],le[T],ye);De(W.x,W.y,-ae)}}}let K=g+x;for(let N=0;N<V;N++){let _e=u?z(S[N],Se[N],K):S[N];b?(C.copy(I.normals[0]).multiplyScalar(_e.x),A.copy(I.binormals[0]).multiplyScalar(_e.y),H.copy(y[0]).add(C).add(A),De(H.x,H.y,H.z)):De(_e.x,_e.y,0)}for(let N=1;N<=f;N++)for(let _e=0;_e<V;_e++){let ae=u?z(S[_e],Se[_e],K):S[_e];b?(C.copy(I.normals[N]).multiplyScalar(ae.x),A.copy(I.binormals[N]).multiplyScalar(ae.y),H.copy(y[N]).add(C).add(A),De(H.x,H.y,H.z)):De(ae.x,ae.y,c/f*N)}for(let N=m-1;N>=0;N--){let _e=N/m,ae=p*Math.cos(_e*Math.PI/2),ye=g*Math.sin(_e*Math.PI/2)+x;for(let re=0,Ge=D.length;re<Ge;re++){let Pe=z(D[re],ne[re],ye);De(Pe.x,Pe.y,c+ae)}for(let re=0,Ge=U.length;re<Ge;re++){let Pe=U[re];le=ce[re];for(let T=0,E=Pe.length;T<E;T++){let W=z(Pe[T],le[T],ye);b?De(W.x,W.y+y[f-1].y,y[f-1].x+ae):De(W.x,W.y,c+ae)}}}he(),Re();function he(){let N=r.length/3;if(u){let _e=0,ae=V*_e;for(let ye=0;ye<te;ye++){let re=Z[ye];Ye(re[2]+ae,re[1]+ae,re[0]+ae)}_e=f+m*2,ae=V*_e;for(let ye=0;ye<te;ye++){let re=Z[ye];Ye(re[0]+ae,re[1]+ae,re[2]+ae)}}else{for(let _e=0;_e<te;_e++){let ae=Z[_e];Ye(ae[2],ae[1],ae[0])}for(let _e=0;_e<te;_e++){let ae=Z[_e];Ye(ae[0]+V*f,ae[1]+V*f,ae[2]+V*f)}}i.addGroup(N,r.length/3-N,0)}function Re(){let N=r.length/3,_e=0;ze(D,_e),_e+=D.length;for(let ae=0,ye=U.length;ae<ye;ae++){let re=U[ae];ze(re,_e),_e+=re.length}i.addGroup(N,r.length/3-N,1)}function ze(N,_e){let ae=N.length;for(;--ae>=0;){let ye=ae,re=ae-1;re<0&&(re=N.length-1);for(let Ge=0,Pe=f+m*2;Ge<Pe;Ge++){let T=V*Ge,E=V*(Ge+1),W=_e+ye+T,me=_e+re+T,fe=_e+re+E,ue=_e+ye+E;je(W,me,fe,ue)}}}function De(N,_e,ae){l.push(N),l.push(_e),l.push(ae)}function Ye(N,_e,ae){He(N),He(_e),He(ae);let ye=r.length/3,re=v.generateTopUV(i,r,ye-3,ye-2,ye-1);Ke(re[0]),Ke(re[1]),Ke(re[2])}function je(N,_e,ae,ye){He(N),He(_e),He(ye),He(_e),He(ae),He(ye);let re=r.length/3,Ge=v.generateSideWallUV(i,r,re-6,re-3,re-2,re-1);Ke(Ge[0]),Ke(Ge[1]),Ke(Ge[3]),Ke(Ge[1]),Ke(Ge[2]),Ke(Ge[3])}function He(N){r.push(l[N*3+0]),r.push(l[N*3+1]),r.push(l[N*3+2])}function Ke(N){s.push(N.x),s.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Xv(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Jh[r.type]().fromJSON(r)),new n(i,e.options)}},Wv={generateTopUV:function(n,e,t,i,r){let s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],h=e[r*3],f=e[r*3+1];return[new oe(s,a),new oe(o,l),new oe(h,f)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[i*3],f=e[i*3+1],c=e[i*3+2],u=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(o-f)<Math.abs(a-h)?[new oe(a,1-l),new oe(h,1-c),new oe(u,1-g),new oe(x,1-d)]:[new oe(o,1-l),new oe(f,1-c),new oe(p,1-g),new oe(m,1-d)]}};function Xv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ls=class n extends Ka{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},oi=class n extends Ka{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ls=class n extends Ot{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],h=[],f=[],c=e,u=(t-e)/r,p=new L,g=new oe;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let d=s+m/i*a;p.x=c*Math.cos(d),p.y=c*Math.sin(d),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,f.push(g.x,g.y)}c+=u}for(let x=0;x<r;x++){let m=x*(i+1);for(let d=0;d<i;d++){let v=d+m,y=v,b=v+i+1,I=v+i+2,A=v+1;o.push(y,b,A),o.push(b,I,A)}}this.setIndex(o),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Xt=class n extends Ot{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,f=[],c=new L,u=new L,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],y=d/i,b=0;d===0&&a===0?b=.5/t:d===i&&l===Math.PI&&(b=-.5/t);for(let I=0;I<=t;I++){let A=I/t;c.x=-e*Math.cos(r+A*s)*Math.sin(a+y*o),c.y=e*Math.cos(a+y*o),c.z=e*Math.sin(r+A*s)*Math.sin(a+y*o),g.push(c.x,c.y,c.z),u.copy(c).normalize(),x.push(u.x,u.y,u.z),m.push(A+b,1-y),v.push(h++)}f.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){let y=f[d][v+1],b=f[d][v],I=f[d+1][v],A=f[d+1][v+1];(d!==0||a>0)&&p.push(y,b,A),(d!==i-1||l<Math.PI)&&p.push(b,I,A)}this.setIndex(p),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Gl=class n extends Ka{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},cn=class n extends Ot{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],h=[],f=new L,c=new L,u=new L;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){let x=g/r*s,m=p/i*Math.PI*2;c.x=(e+t*Math.cos(m))*Math.cos(x),c.y=(e+t*Math.cos(m))*Math.sin(x),c.z=t*Math.sin(m),o.push(c.x,c.y,c.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),u.subVectors(c,f).normalize(),l.push(u.x,u.y,u.z),h.push(g/r),h.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,v=(r+1)*p+g;a.push(x,m,v),a.push(m,d,v)}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vl=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ft=class extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=up,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mi=class extends ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ul(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function qv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ra=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jh=class extends ra{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zf,endingEnd:Zf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jf:s=e,o=2*t-i;break;case $f:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jf:a=e,l=2*i-t;break;case $f:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,d=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let I=0;I!==o;++I)s[I]=d*a[f+I]+v*a[h+I]+y*a[l+I]+b*a[c+I];return s}},eu=class extends ra{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=(i-t)/(r-t),c=1-f;for(let u=0;u!==o;++u)s[u]=a[h+u]*c+a[l+u]*f;return s}},tu=class extends ra{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ei=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ul(t,this.TimeBufferType),this.values=ul(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ul(e.times,Array),values:ul(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case dl:t=this.InterpolantFactoryMethodDiscrete;break;case pl:t=this.InterpolantFactoryMethodLinear;break;case Vc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dl;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&qv(r))for(let o=0,l=r.length;o!==l;++o){let h=r[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Vc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(r)l=!0;else{let c=o*i,u=c-i,p=c+i;for(let g=0;g!==i;++g){let x=t[c+g];if(x!==t[u+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[c+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=pl;var cr=class extends Ei{};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=dl;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends Ei{};nu.prototype.ValueTypeName="color";var iu=class extends Ei{};iu.prototype.ValueTypeName="number";var su=class extends ra{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),h=e*o;for(let f=h+o;h!==f;h+=4)Cs.slerpFlat(s,0,a,h-o,a,h,l);return s}},to=class extends Ei{InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}};to.prototype.ValueTypeName="quaternion";to.prototype.DefaultInterpolation=pl;to.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends Ei{};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=dl;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends Ei{};ru.prototype.ValueTypeName="vector";var au=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,c){return h.push(f,c),this},this.removeHandler=function(f){let c=h.indexOf(f);return c!==-1&&h.splice(c,2),this},this.getHandler=function(f){for(let c=0,u=h.length;c<u;c+=2){let p=h[c],g=h[c+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null}}},Yv=new au,ou=class{constructor(e){this.manager=e!==void 0?e:Yv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ou.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=class extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Wl=class extends no{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xh=new Wt,$d=new L,Kd=new L,Xl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),Kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kd),t.updateMatrixWorld(),xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Qd=new Wt,La=new L,yh=new L,lu=class extends Xl{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new zt(2,1,1,1),new zt(0,1,1,1),new zt(3,1,1,1),new zt(1,1,1,1),new zt(3,0,1,1),new zt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),La.setFromMatrixPosition(e.matrixWorld),i.position.copy(La),yh.copy(i.position),yh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(yh),i.updateMatrixWorld(),r.makeTranslation(-La.x,-La.y,-La.z),Qd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qd)}},ur=class extends no{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},cu=class extends Xl{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},aa=class extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new cu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ql=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=jd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function jd(){return(typeof performance=="undefined"?Date:performance).now()}var Mu="\\[\\]\\.:\\/",Zv=new RegExp("["+Mu+"]","g"),Eu="[^"+Mu+"]",Jv="[^"+Mu.replace("\\.","")+"]",$v=/((?:WC+[\/:])*)/.source.replace("WC",Eu),Kv=/(WCOD+)?/.source.replace("WCOD",Jv),Qv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),jv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),eM=new RegExp("^"+$v+Kv+Qv+jv+"$"),tM=["material","materials","bones","map"],hu=class{constructor(e,t,i){let r=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zv,"")}static parseTrackName(e){let t=eM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);tM.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=hu;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U1=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uu}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uu);var Ql={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Zn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iM=new ta(-1,1,1,-1,0,1),Su=class extends Ot{constructor(){super(),this.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ut([0,2,0,0,2,0],2))}},sM=new Su,Ns=class{constructor(e){this._mesh=new j(sM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var jl=class extends Zn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ds.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ns(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ro=class extends Zn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},ec=class extends Zn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var tc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new oe);this._width=i.width,this._height=i.height,t=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jl(Ql),this.copyPass.material.blending=zi,this.clock=new ql}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ro!==void 0&&(a instanceof ro?i=!0:a instanceof ec&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var nc=class extends Zn{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ue}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var wp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var la=class n extends Zn{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new Ue(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(s,a,{type:vi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new Dn(s,a,{type:vi});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new Dn(s,a,{type:vi});p.texture.name="UnrealBloomPass.v"+c,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),a=Math.round(a/2)}let o=wp;this.highPassUniforms=Ds.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new oe(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=Ql;this.copyUniforms=Ds.clone(f.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:Bn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ue,this.oldClearAlpha=1,this.basic=new ot,this.fsQuad=new Ns(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new oe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};la.BlurDirectionX=new oe(1,0);la.BlurDirectionY=new oe(0,1);var Ap={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ic=class extends Zn{constructor(){super();let e=Ap;this.uniforms=Ds.clone(e.uniforms),this.material=new Vl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Tt.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===du?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===io?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mu&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var sc=class extends ia{constructor(e=null){super();let t=new Tn;t.deleteAttribute("uv");let i=new ft({side:on}),r=new ft,s=5;e!==null&&e._useLegacyLights===!1&&(s=900);let a=new ur(16777215,s,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new j(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new j(t,r);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let h=new j(t,r);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let f=new j(t,r);f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),this.add(f);let c=new j(t,r);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new j(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let p=new j(t,r);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let g=new j(t,ca(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new j(t,ca(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new j(t,ca(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let d=new j(t,ca(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let v=new j(t,ca(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let y=new j(t,ca(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ca(n){let e=new ot;return e.color.setScalar(n),e}function bu(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,a=0,o=Object.keys(n.attributes),l={},h={},f=[],c=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let v=0,y=o.length;v<y;v++){let b=o[v],I=n.attributes[b];l[b]=new Nt(new I.array.constructor(I.count*I.itemSize),I.itemSize,I.normalized);let A=n.morphAttributes[b];A&&(h[b]=new Nt(new A.array.constructor(A.count*A.itemSize),A.itemSize,A.normalized))}let p=e*.5,g=Math.log10(1/e),x=Math.pow(10,g),m=p*x;for(let v=0;v<s;v++){let y=i?i.getX(v):v,b="";for(let I=0,A=o.length;I<A;I++){let C=o[I],H=n.getAttribute(C),M=H.itemSize;for(let S=0;S<M;S++)b+=`${~~(H[c[S]](y)*x+m)},`}if(b in t)f.push(t[b]);else{for(let I=0,A=o.length;I<A;I++){let C=o[I],H=n.getAttribute(C),M=n.morphAttributes[C],S=H.itemSize,U=l[C],k=h[C];for(let Z=0;Z<S;Z++){let D=c[Z],z=u[Z];if(U[z](a,H[D](y)),M)for(let V=0,te=M.length;V<te;V++)k[V][z](a,M[V][D](y))}}t[b]=a,f.push(a),a++}}let d=n.clone();for(let v in n.attributes){let y=l[v];if(d.setAttribute(v,new Nt(y.array.slice(0,a*y.itemSize),y.itemSize,y.normalized)),v in h)for(let b=0;b<h[v].length;b++){let I=h[v][b];d.morphAttributes[v][b]=new Nt(I.array.slice(0,a*I.itemSize),I.itemSize,I.normalized)}}return d.setIndex(f),d}var Ji={get(n,e){try{let t=localStorage.getItem("esq_"+n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem("esq_"+n,JSON.stringify(e))}catch{}}},fs=Ji.get("lang",0);fs>=0&&fs<=2||(fs=0);document.documentElement.lang=["es","en","zh"][fs];var Rp={AVENTURA:["ADVENTURE","\u5192\u9669"],LIBRE:["ENDLESS","\u65E0\u5C3D"],"MODO LIBRE 3D":["3D ENDLESS MODE","3D \u65E0\u5C3D\u6A21\u5F0F"],"MODO LIBRE":["ENDLESS MODE","\u65E0\u5C3D\u6A21\u5F0F"],"Partida sin fin y gratis":["Endless and free","\u65E0\u5C3D\u4E14\u514D\u8D39"],"Cada 25 s cambia el reto: asteroides, anillos, minas, cazas, cometas, nebulosa\u2026":["Every 25 s the challenge changes: asteroids, rings, mines, fighters, comets, nebula\u2026","\u6BCF 25 \u79D2\u66F4\u6362\u6311\u6218\uFF1A\u5C0F\u884C\u661F\u3001\u5706\u73AF\u3001\u5730\u96F7\u3001\u6218\u673A\u3001\u5F57\u661F\u3001\u661F\u4E91\u2026\u2026"],"La dificultad sube en cada fase":["Difficulty rises each phase","\u6BCF\u4E2A\u9636\u6BB5\u96BE\u5EA6\u63D0\u5347"],"Cr\xE9ditos y experiencia seg\xFAn tus puntos":["Credits and experience based on your score","\u6309\u5F97\u5206\u83B7\u5F97\u4FE1\u7528\u70B9\u548C\u7ECF\u9A8C"],"R\xE9cord: {0}":["Best: {0}","\u7EAA\u5F55\uFF1A{0}"],JUGAR:["PLAY","\u5F00\u59CB"],"NIVELES {0}-{1} \xB7 {2}":["LEVELS {0}-{1} \xB7 {2}","\u7B2C {0}-{1} \u5173 \xB7 {2}"],"\u{1F512} SECTOR {0} \xB7 NIVELES {1}-{2}":["\u{1F512} SECTOR {0} \xB7 LEVELS {1}-{2}","\u{1F512} \u7B2C {0} \u533A \xB7 \u7B2C {1}-{2} \u5173"],"DESBLOQUEAR \xB7 {0} \u25C7":["UNLOCK \xB7 {0} \u25C7","\u89E3\u9501 \xB7 {0} \u25C7"],"Tienes {0} cristales":["You have {0} crystals","\u4F60\u6709 {0} \u9897\u6C34\u6676"],"PASE GAL\xC1CTICO \xB7 {0}":["GALACTIC PASS \xB7 {0}","\u94F6\u6CB3\u901A\u884C\u8BC1 \xB7 {0}"],"Disponible pr\xF3ximamente en Google Play":["Coming soon on Google Play","\u5373\u5C06\u767B\u9646 Google Play"],"Abre los 90 niveles de una vez":["Unlocks all 90 levels at once","\u4E00\u6B21\u89E3\u9501\u5168\u90E8 90 \u5173"],"Desbloquea el sector {0}":["Unlock sector {0}","\u89E3\u9501\u7B2C {0} \u533A"],"{0} cristales o Pase Gal\xE1ctico ({1})":["{0} crystals or Galactic Pass ({1})","{0} \u9897\u6C34\u6676\u6216\u94F6\u6CB3\u901A\u884C\u8BC1\uFF08{1}\uFF09"],"VER SECTOR":["SEE SECTOR","\u67E5\u770B\u661F\u533A"],"PARTIDA TERMINADA":["GAME OVER","\u6E38\u620F\u7ED3\u675F"],"Fase {0} \xB7 {1} s":["Phase {0} \xB7 {1} s","\u7B2C {0} \u9636\u6BB5 \xB7 {1} \u79D2"],"\xA1NUEVO R\xC9CORD!":["NEW RECORD!","\u65B0\u7EAA\u5F55\uFF01"],"OTRA VEZ":["AGAIN","\u518D\u6765"],"FASE {0}":["PHASE {0}","\u7B2C {0} \u9636\u6BB5"],"LIBRE \xB7 FASE {0} \xB7 {1}":["ENDLESS \xB7 PHASE {0} \xB7 {1}","\u65E0\u5C3D \xB7 \u7B2C {0} \u9636\u6BB5 \xB7 {1}"],"Aguanta todo lo que puedas":["Last as long as you can","\u5C3D\u91CF\u575A\u6301"],"PASE GAL\xC1CTICO: activo":["GALACTIC PASS: active","\u94F6\u6CB3\u901A\u884C\u8BC1\uFF1A\u5DF2\u6FC0\u6D3B"],"Pase Gal\xE1ctico: niveles 3D 11-100":["Galactic Pass: 3D levels 11-100","\u94F6\u6CB3\u901A\u884C\u8BC1\uFF1A3D \u7B2C 11-100 \u5173"],"\xD7{0} \xB7 se abren todos a la vez":["\xD7{0} \xB7 all open at once","\xD7{0} \xB7 \u4E00\u6B21\u5168\u90E8\u6253\u5F00"],"Listo para abrir":["Ready to open","\u53EF\u4EE5\u6253\u5F00"],"Toca el artefacto para abrirlos":["Tap the artifact to open them","\u70B9\u51FB\u795E\u5668\u5168\u90E8\u6253\u5F00"],"{0} artefactos abiertos \xB7 mejor rareza":["{0} artifacts opened \xB7 best rarity","\u5DF2\u6253\u5F00 {0} \u4E2A\u795E\u5668 \xB7 \u6700\u9AD8\u54C1\u8D28"],"+{0} carga de energ\xEDa":["+{0} energy charge","+{0} \u80FD\u91CF"],"Te faltaron {0} anillos: pasa por el centro":["You missed {0} rings: fly through the centre","\u8FD8\u5DEE {0} \u4E2A\u5706\u73AF\uFF1A\u4ECE\u4E2D\u5FC3\u7A7F\u8FC7"],"Escaparon demasiados: te faltaron {0}":["Too many escaped: {0} short","\u9003\u8D70\u592A\u591A\uFF1A\u8FD8\u5DEE {0} \u67B6"],"Te faltaron {0} celdas de energ\xEDa":["You missed {0} energy cells","\u8FD8\u5DEE {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Se acab\xF3 el tiempo":["Time ran out","\u65F6\u95F4\u5230"],"\xA1BOMBA LISTA!":["BOMB READY!","\u70B8\u5F39\u5C31\u7EEA\uFF01"],"+1 BOMBA":["+1 BOMB","+1 \u70B8\u5F39"],"C\xC1MARA LENTA":["SLOW MOTION","\u6162\u52A8\u4F5C"],"TRIPLE DISPARO":["TRIPLE SHOT","\u4E09\u8FDE\u53D1"],"\xA1BOMBA!":["BOMB!","\u70B8\u5F39\uFF01"],"C\xC1MARA LENTA {0} s":["SLOW MOTION {0} s","\u6162\u52A8\u4F5C {0} \u79D2"],"TRIPLE DISPARO {0} s":["TRIPLE SHOT {0} s","\u4E09\u8FDE\u53D1 {0} \u79D2"],"te alcanz\xF3: {0}":["hit by: {0}","\u88AB\u51FB\u4E2D\uFF1A{0}"],"\xA1EXPLOSI\xD3N EN CADENA!":["CHAIN EXPLOSION!","\u8FDE\u9501\u7206\u70B8\uFF01"],"una compuerta":["a gate","\u95F8\u95E8"],"una mina":["a mine","\u5730\u96F7"],"un caza enemigo":["an enemy fighter","\u654C\u65B9\u6218\u673A"],"un cometa":["a comet","\u5F57\u661F"],"un asteroide":["an asteroid","\u5C0F\u884C\u661F"],"un misil":["a missile","\u5BFC\u5F39"],"un l\xE1ser":["a laser","\u6FC0\u5149"],"un rayo":["a beam","\u5149\u675F"],"un disco de plasma":["a plasma disc","\u7B49\u79BB\u5B50\u76D8"],"una espora del Tit\xE1n":["a Titan's spore","\u6CF0\u5766\u5B62\u5B50"],"un cristal del Tit\xE1n":["a Titan's crystal","\u6CF0\u5766\u6C34\u6676"],"un disparo del Tit\xE1n":["a Titan's shot","\u6CF0\u5766\u5C04\u51FB"],"un tent\xE1culo":["a tentacle","\u89E6\u624B"],"OLEADA {0}/3":["WAVE {0}/3","\u7B2C {0}/3 \u6CE2"],"\xA1Respira! Premios a la vista":["Breathe! Rewards incoming","\u5598\u53E3\u6C14\uFF01\u5956\u52B1\u6765\u4E86"],MEJORAR:["UPGRADE","\u5347\u7EA7"],EVOLUCIONAR:["EVOLVE","\u8FDB\u5316"],USAR:["USE","\u4F7F\u7528"],"EN USO":["IN USE","\u4F7F\u7528\u4E2D"]," \xB7 +{0} fragmentos":[" \xB7 +{0} fragments"," \xB7 +{0} \u788E\u7247"]," \xB7 +{0} n\xFAcleos":[" \xB7 +{0} cores"," \xB7 +{0} \u6838\u5FC3"],"+1 carga de energ\xEDa":["+1 energy charge","+1 \u80FD\u91CF"],"+1 de da\xF1o en cada disparo":["+1 damage per shot","\u6BCF\u6B21\u5C04\u51FB\u4F24\u5BB3 +1"],"+1 escudo por nivel en cada partida":["+1 shield per level each game","\u6BCF\u7EA7\u6BCF\u5C40 +1 \u62A4\u76FE"],"+{0} cr\xE9ditos":["+{0} credits","+{0} \u4FE1\u7528\u70B9"],"ABISMO DE CASIOPEA":["CASSIOPEIA ABYSS","\u4ED9\u540E\u5EA7\u6DF1\u6E0A"],"ABRIR C\xC1PSULA":["OPEN CAPSULE","\u6253\u5F00\u80F6\u56CA"],"ABRIR OTRO":["OPEN ANOTHER","\u518D\u5F00\u4E00\u4E2A"],ACORAZADO:["DREADNOUGHT","\u65E0\u754F\u8230"],AGUIJ\u00D3N:["STINGER","\u6BD2\u523A"],ALAS:["WINGS","\u673A\u7FFC"],"ARTEFACTO ALIEN\xCDGENA":["ALIEN ARTIFACT","\u5916\u661F\u795E\u5668"],Almirante:["Admiral","\u4E0A\u5C06"],"Aparecen m\xE1s power-ups":["More power-ups appear","\u51FA\u73B0\u66F4\u591A\u9053\u5177"],Ataque:["Attack","\u653B\u51FB"],"Ataque devastador \xB7 doble ca\xF1\xF3n":["Devastating attack \xB7 twin cannon","\u6BC1\u706D\u653B\u51FB \xB7 \u53CC\u70AE"],"Atrae power-ups y cr\xE9ditos":["Attracts power-ups and credits","\u5438\u5F15\u9053\u5177\u548C\u4FE1\u7528\u70B9"],BLINDAJE:["ARMOR","\u88C5\u7532"],"BOMBA RECARGABLE":["RECHARGEABLE BOMB","\u53EF\u5145\u80FD\u70B8\u5F39"],Blanco:["White","\u767D\u8272"],"Bloquea 1 golpe; recarga 40 / 30 / 20 s":["Blocks 1 hit; recharges in 40 / 30 / 20 s","\u62B5\u6321 1 \u6B21\u653B\u51FB\uFF1B40 / 30 / 20 \u79D2\u5145\u80FD"],"Bolsa de cristales":["Bag of crystals","\u4E00\u888B\u6C34\u6676"],"Bot\xF3n de bomba: recarga 90 / 70 / 50 s":["Bomb button: recharges in 90 / 70 / 50 s","\u70B8\u5F39\u6309\u94AE\uFF1A90 / 70 / 50 \u79D2\u5145\u80FD"],CADENCIA:["FIRE RATE","\u5C04\u901F"],CA\u00D1ONES:["CANNONS","\u70AE\u7BA1"],CELESTIAL:["CELESTIAL","\u5929\u7A79"],CENTELLA:["SPARK","\u95EA\u5149"],"CINTUR\xD3N DE ORI\xD3N":["ORION BELT","\u730E\u6237\u5E26"],COM\u00DAN:["COMMON","\u666E\u901A"],"CORAZ\xD3N DE LA V\xCDA L\xC1CTEA":["HEART OF THE MILKY WAY","\u94F6\u6CB3\u4E4B\u5FC3"],CORSARIO:["CORSAIR","\u6D77\u76D7"],CU\u00C1DRUPLE:["QUAD","\u56DB\u8054"],Cadete:["Cadet","\u5B66\u5458"],Capit\u00E1n:["Captain","\u8230\u957F"],Casco:["Hull","\u8239\u4F53"],"Ca\xF1ones extra (nivel 2: en cada r\xE1faga)":["Extra cannons (level 2: every burst)","\u989D\u5916\u70AE\u7BA1\uFF082 \u7EA7\uFF1A\u6BCF\u8F6E\u9F50\u5C04\uFF09"],Cian:["Cyan","\u9752\u8272"],"Cofre de cristales":["Chest of crystals","\u4E00\u7BB1\u6C34\u6676"],Comandante:["Commander","\u6307\u6325\u5B98"],"Conquistador estelar":["Stellar Conqueror","\u661F\u9645\u5F81\u670D\u8005"],"Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas":["Get more parts by ranking up or from capsules","\u63D0\u5347\u519B\u8854\u6216\u5F00\u80F6\u56CA\u83B7\u5F97\u66F4\u591A\u90E8\u4EF6"],"Coste de mejora":["Upgrade cost","\u5347\u7EA7\u8D39\u7528"],"Cristales c\xF3smicos":["Cosmic crystals","\u5B87\u5B99\u6C34\u6676"],"Cr\xE9ditos gal\xE1cticos":["Galactic credits","\u94F6\u6CB3\u4FE1\u7528\u70B9"],C\u00C1PSULAS:["CAPSULES","\u80F6\u56CA"],"C\xC1PSULAS ESPACIALES":["SPACE CAPSULES","\u592A\u7A7A\u80F6\u56CA"],"C\xE1psulas espaciales":["Space capsules","\u592A\u7A7A\u80F6\u56CA"],DELTA:["DELTA","\u4E09\u89D2\u7FFC"],DESBLOQUEAR:["UNLOCK","\u89E3\u9501"],DIAMANTE:["DIAMOND","\u94BB\u77F3"],"DISPARO DOBLE":["DOUBLE SHOT","\u53CC\u53D1"],DOBLES:["DOUBLE","\u53CC\u8054"],DRON:["DRONE","\u65E0\u4EBA\u673A"],DURACI\u00D3N:["DURATION","\u6301\u7EED\u65F6\u95F4"],"Dispara un 10 % m\xE1s r\xE1pido por nivel":["Fires 10% faster per level","\u6BCF\u7EA7\u5C04\u901F\u63D0\u5347 10%"],"ESCUDO ABSORBENTE":["ABSORB SHIELD","\u5438\u6536\u62A4\u76FE"],"ESCUDOS EXTRA":["EXTRA SHIELDS","\u989D\u5916\u62A4\u76FE"],"ESQUIVA R\xC1PIDA":["QUICK DODGE","\u5FEB\u901F\u95EA\u907F"],"ESTELA DE LOS MOTORES":["ENGINE TRAIL","\u5F15\u64CE\u5C3E\u7130"],EST\u00C1NDAR:["STANDARD","\u6807\u51C6"],"Empiezas con escudo (4/7/10 s)":["Start with a shield (4/7/10 s)","\u5F00\u5C40\u5E26\u62A4\u76FE\uFF084/7/10 \u79D2\uFF09"],"Equilibrada y fiable":["Balanced and reliable","\u5747\u8861\u53EF\u9760"],Escudo:["Shield","\u62A4\u76FE"],"Escudo y casco enormes \xB7 abanico":["Huge shield and hull \xB7 spread shot","\u8D85\u5F3A\u62A4\u76FE\u548C\u8239\u4F53 \xB7 \u6247\u5F62\u5C04\u51FB"],"Evoluciona a {0}":["Evolves into {0}","\u8FDB\u5316\u4E3A {0}"],FLECHA:["ARROW","\u7BAD"],"FORJA DE VEGA":["FORGE OF VEGA","\u7EC7\u5973\u661F\u7194\u7089"],"FRONTERA DE ANDR\xD3MEDA":["ANDROMEDA FRONTIER","\u4ED9\u5973\u5EA7\u8FB9\u5883"],Fantasma:["Ghost","\u5E7D\u7075"],Forma:["Form","\u5F62\u6001"],"Fragmentos tecnol\xF3gicos":["Tech fragments","\u79D1\u6280\u788E\u7247"],Fuego:["Fire","\u706B\u7130"],GEMELOS:["TWIN","\u53CC\u5B50"],GUADA\u00D1A:["SCYTHE","\u9570\u5200"],"Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves.":["You earn experience by completing levels, defeating enemies, opening artifacts and upgrading ships.","\u5B8C\u6210\u5173\u5361\u3001\u51FB\u8D25\u654C\u4EBA\u3001\u6253\u5F00\u795E\u5668\u548C\u5347\u7EA7\u98DE\u8239\u90FD\u80FD\u83B7\u5F97\u7ECF\u9A8C\u3002"],"Gratis: personaliza tu nave como quieras":["Free: customize your ship as you like","\u514D\u8D39\uFF1A\u968F\u610F\u5B9A\u5236\u4F60\u7684\u98DE\u8239"],"Guardi\xE1n gal\xE1ctico":["Galactic Guardian","\u94F6\u6CB3\u5B88\u62A4\u8005"],IM\u00C1N:["MAGNET","\u78C1\u94C1"],I\u00D3NICO:["ION","\u79BB\u5B50"],LANZA:["LANCE","\u957F\u77DB"],LEGENDARIA:["LEGENDARY","\u4F20\u8BF4"],LEVIAT\u00C1N:["LEVIATHAN","\u5229\u7EF4\u5766"],"La m\xE1s r\xE1pida \xB7 r\xE1fagas":["The fastest \xB7 bursts","\u6700\u5FEB \xB7 \u8FDE\u5C04"],"Las piezas se desbloquean con tu rango o en c\xE1psulas.":["Parts unlock with your rank or from capsules.","\u90E8\u4EF6\u968F\u519B\u8854\u6216\u80F6\u56CA\u89E3\u9501\u3002"],"Leyenda gal\xE1ctica":["Galactic Legend","\u94F6\u6CB3\u4F20\u5947"],"Los disparos atraviesan 1/2 objetivos":["Shots pierce 1/2 targets","\u5B50\u5F39\u7A7F\u900F 1/2 \u4E2A\u76EE\u6807"],"Los power-ups duran +25 % por nivel":["Power-ups last +25% per level","\u9053\u5177\u6BCF\u7EA7\u6301\u7EED\u65F6\u95F4 +25%"],L\u00C1SER:["LASER","\u6FC0\u5149"],"L\xC1SER PERFORANTE":["PIERCING LASER","\u7A7F\u900F\u6FC0\u5149"],"MAR DE SIRIO":["SEA OF SIRIUS","\u5929\u72FC\u661F\u4E4B\u6D77"],MARTILLO:["HAMMER","\u6218\u9524"],MEJORAS:["UPGRADES","\u5347\u7EA7"],MISILES:["MISSILES","\u5BFC\u5F39"],"MODO 3D":["3D MODE","3D \u6A21\u5F0F"],MORRO:["NOSE","\u673A\u5934"],MOTOR:["ENGINE","\u5F15\u64CE"],MOTORES:["ENGINES","\u5F15\u64CE"],Magenta:["Magenta","\u54C1\u7EA2"],"Mariscal espacial":["Space Marshal","\u592A\u7A7A\u5143\u5E05"],"Mejoras generales para todas las naves":["General upgrades for all ships","\u6240\u6709\u98DE\u8239\u901A\u7528\u5347\u7EA7"],"Misil teledirigido cada 6 / 4,5 / 3 s":["Homing missile every 6 / 4.5 / 3 s","\u6BCF 6 / 4.5 / 3 \u79D2\u53D1\u5C04\u8FFD\u8E2A\u5BFC\u5F39"],M\u00C1X:["MAX","\u6EE1\u7EA7"],M\u00CDTICA:["MYTHIC","\u795E\u8BDD"],NAVES:["SHIPS","\u98DE\u8239"],"NEBULOSA CARMES\xCD":["CRIMSON NEBULA","\u6DF1\u7EA2\u661F\u4E91"],Naranja:["Orange","\u6A59\u8272"],"Nave insignia \xB7 evoluciona en combate":["Flagship \xB7 evolves in combat","\u65D7\u8230 \xB7 \u6218\u6597\u4E2D\u8FDB\u5316"],"Nave m\xE1s \xE1gil: +12 % por nivel":["More agile ship: +12% per level","\u98DE\u8239\u66F4\u7075\u6D3B\uFF1A\u6BCF\u7EA7 +12%"],"Nave {0}":["Ship {0}","\u98DE\u8239 {0}"],Negro:["Black","\u9ED1\u8272"],"Nivel {0}":["Level {0}","\u7B2C {0} \u7EA7"],"Nivel {0} / 50":["Level {0} / 50","\u7B49\u7EA7 {0} / 50"],"N\xFAcleos de energ\xEDa":["Energy cores","\u80FD\u91CF\u6838\u5FC3"],Original:["Original","\u539F\u8272"],Oro:["Gold","\u91D1\u8272"],"PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY":["CRYSTAL PACKS \xB7 COMING SOON TO GOOGLE PLAY","\u6C34\u6676\u793C\u5305 \xB7 \u5373\u5C06\u767B\u9646 GOOGLE PLAY"],PESADOS:["HEAVY","\u91CD\u578B"],PIEZAS:["PARTS","\u90E8\u4EF6"],PINTURA:["PAINT","\u6D82\u88C5"],"PINTURA Y ESTELA":["PAINT AND TRAIL","\u6D82\u88C5\u4E0E\u5C3E\u7130"],PLASMA:["PLASMA","\u7B49\u79BB\u5B50"],"POCO COM\xDAN":["UNCOMMON","\u4F18\u79C0"],POTENCIA:["POWER","\u5A01\u529B"],"PROBABILIDADES SEG\xDAN TU RANGO":["ODDS BY YOUR RANK","\u6309\u519B\u8854\u7684\u6982\u7387"],"PR\xD3XIMOS DESBLOQUEOS":["NEXT UNLOCKS","\u5373\u5C06\u89E3\u9501"],"Piezas de la nave que est\xE1s usando":["Parts of the ship you're flying","\u5F53\u524D\u98DE\u8239\u7684\u90E8\u4EF6"],"Pilotas la {0}":["You fly the {0}","\u4F60\u9A7E\u9A76 {0}"],"Pilotas: {0} \xB7 nivel {1}":["Flying: {0} \xB7 level {1}","\u9A7E\u9A76\uFF1A{0} \xB7 \u7B49\u7EA7 {1}"],Piloto:["Pilot","\u98DE\u884C\u5458"],Plasma:["Plasma","\u7B49\u79BB\u5B50"],"Pu\xF1ado de cristales":["Handful of crystals","\u4E00\u628A\u6C34\u6676"],"RANGO GAL\xC1CTICO":["GALACTIC RANK","\u94F6\u6CB3\u519B\u8854"],RARA:["RARE","\u7A00\u6709"],REGENERACI\u00D3N:["REGENERATION","\u518D\u751F"],"RUINAS DE ALTAIR":["RUINS OF ALTAIR","\u725B\u90CE\u661F\u9057\u8FF9"],Rango:["Rank","\u519B\u8854"],"Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas.":["Random reward: credits, cores, fragments, crystals or a new part for your ship. Found in alien artifacts.","\u968F\u673A\u5956\u52B1\uFF1A\u4FE1\u7528\u70B9\u3001\u6838\u5FC3\u3001\u788E\u7247\u3001\u6C34\u6676\u6216\u98DE\u8239\u65B0\u90E8\u4EF6\u3002\u53EF\u4ECE\u5916\u661F\u795E\u5668\u4E2D\u83B7\u5F97\u3002"],"Recupera 1 escudo cada 60 / 45 / 30 s":["Restores 1 shield every 60 / 45 / 30 s","\u6BCF 60 / 45 / 30 \u79D2\u6062\u590D 1 \u4E2A\u62A4\u76FE"],Rojo:["Red","\u7EA2\u8272"],"SECTOR {0} \xB7 {1}":["SECTOR {0} \xB7 {1}","\u7B2C {0} \u533A \xB7 {1}"],SUERTE:["LUCK","\u5E78\u8FD0"],"Siguiente: {0} (rango {1})":["Next: {0} (rank {1})","\u4E0B\u4E00\u4E2A\uFF1A{0}\uFF08\u519B\u8854 {1}\uFF09"],"Sin bonificaci\xF3n":["No bonus","\u65E0\u52A0\u6210"],"Soberano del cosmos":["Sovereign of the Cosmos","\u5B87\u5B99\u4E3B\u5BB0"],Solar:["Solar","\u592A\u9633"],TECNOLOG\u00CDAS:["TECHNOLOGIES","\u79D1\u6280"],TIENDA:["SHOP","\u5546\u5E97"],"TIENDA DE CRISTALES":["CRYSTAL SHOP","\u6C34\u6676\u5546\u5E97"],TRIPLE:["TRIPLE","\u4E09\u8054"],"Tienes {0}":["You have {0}","\u4F60\u6709 {0} \u4E2A"],"Tienes {0} para abrir":["You have {0} to open","\u6709 {0} \u4E2A\u5F85\u6253\u5F00"],"Toca 2 veces: impulso invulnerable (8/6/4 s)":["Double tap: invulnerable dash (8/6/4 s)","\u53CC\u51FB\uFF1A\u65E0\u654C\u51B2\u523A\uFF088/6/4 \u79D2\uFF09"],"Toca el artefacto para abrirlo":["Tap the artifact to open it","\u70B9\u51FB\u795E\u5668\u6253\u5F00"],"Todo se puede ganar jugando: los cristales solo aceleran":["Everything can be earned by playing: crystals only speed things up","\u4E00\u5207\u90FD\u80FD\u9760\u6E38\u620F\u83B7\u5F97\uFF1A\u6C34\u6676\u53EA\u662F\u52A0\u901F"],T\u00F3xica:["Toxic","\u5267\u6BD2"],"Un dron dispara contigo":["A drone fires alongside you","\u65E0\u4EBA\u673A\u4E0E\u4F60\u4E00\u8D77\u5C04\u51FB"],VANGUARDIA:["VANGUARD","\u5148\u950B"],Velocidad:["Speed","\u901F\u5EA6"],"Verde ne\xF3n":["Neon green","\u9713\u8679\u7EFF"],"Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s":["Come back tomorrow or rank up to get more","\u660E\u5929\u518D\u6765\u6216\u63D0\u5347\u519B\u8854\u83B7\u5F97\u66F4\u591A"],"{0} / {1} EXP":["{0} / {1} XP","{0} / {1} \u7ECF\u9A8C"],"{0} colosal":["Colossal {0}","\u5DE8\u578B {0}"],"{0} nivel {1}":["{0} level {1}","{0} \u7B49\u7EA7 {1}"],"{0} sube al nivel {1}":["{0} reaches level {1}","{0} \u5347\u81F3 {1} \u7EA7"],"\xA1Nivel m\xE1ximo!":["Max level!","\u5DF2\u6EE1\u7EA7\uFF01"],"\xA1Pieza nueva: {0} ({1})!":["New part: {0} ({1})!","\u65B0\u90E8\u4EF6\uFF1A{0}\uFF08{1}\uFF09\uFF01"],"\xA1RANGO {0}! \xB7 {1}":["RANK {0}! \xB7 {1}","\u519B\u8854 {0}\uFF01\xB7 {1}"],"\xA1Rango m\xE1ximo!":["Max rank!","\u5DF2\u8FBE\u6700\u9AD8\u519B\u8854\uFF01"],"\xA1{0} desbloqueada!":["{0} unlocked!","{0} \u5DF2\u89E3\u9501\uFF01"],"\xA1{0} evoluciona a {1}!":["{0} evolves into {1}!","{0} \u8FDB\u5316\u4E3A {1}\uFF01"],\u00C9GIDA:["AEGIS","\u795E\u76FE"],\u00C9PICA:["EPIC","\u53F2\u8BD7"],"\xC9lite c\xF3smica":["Cosmic Elite","\u5B87\u5B99\u7CBE\u82F1"],cr\u00E9ditos:["credits","\u4FE1\u7528\u70B9"],n\u00FAcleos:["cores","\u6838\u5FC3"],fragmentos:["fragments","\u788E\u7247"],cristales:["crystals","\u6C34\u6676"],c\u00E1psulas:["capsules","\u80F6\u56CA"],"Llegar\xE1n en futuras versiones, con un coste asociado":["Coming in future versions, at a cost","\u5C06\u5728\u672A\u6765\u7248\u672C\u4E2D\u63A8\u51FA\uFF08\u9700\u4ED8\u8D39\uFF09"],"Habr\xE1 m\xE1s niveles en futuras versiones, con un coste asociado":["More levels will come in future versions, at a cost","\u672A\u6765\u7248\u672C\u5C06\u63A8\u51FA\u66F4\u591A\u5173\u5361\uFF08\u9700\u4ED8\u8D39\uFF09"],"Campo de minas":["Minefield","\u96F7\u533A"],"Cruza el campo minado: {0} s":["Cross the minefield: {0} s","\u7A7F\u8D8A\u96F7\u533A\uFF1A{0} \u79D2"],"Lluvia de cometas":["Comet shower","\u5F57\u661F\u96E8"],"Recoge {0} celdas de energ\xEDa":["Collect {0} energy cells","\u6536\u96C6 {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Caza del interceptor":["Interceptor hunt","\u8FFD\u730E\u62E6\u622A\u673A"],"Derriba {0} interceptores en {1} s":["Shoot down {0} interceptors in {1} s","\u5728 {1} \u79D2\u5185\u51FB\u843D {0} \u67B6\u62E6\u622A\u673A"],"Nebulosa oscura":["Dark nebula","\u6697\u661F\u4E91"],"Sobrevive a ciegas: {0} s":["Survive blind: {0} s","\u76F2\u98DE\u6C42\u751F\uFF1A{0} \u79D2"],"Derrota al Tit\xE1n de cristal":["Defeat the crystal Titan","\u51FB\u8D25\u6C34\u6676\u6CF0\u5766"],"\xA1CADENA!":["CHAIN!","\u8FDE\u9501\uFF01"],"+1 ENERG\xCDA":["+1 ENERGY","+1 \u80FD\u91CF"],"CELDAS {0}/{1}":["CELLS {0}/{1}","\u6676\u4F53 {0}/{1}"],"INTERCEPTORES {0}/{1}":["INTERCEPTORS {0}/{1}","\u62E6\u622A\u673A {0}/{1}"],"INTERCEPTORES {0}/{1} \xB7 {2} s":["INTERCEPTORS {0}/{1} \xB7 {2} s","\u62E6\u622A\u673A {0}/{1} \xB7 {2} \u79D2"],"Licencias de vuelo":["Flight licenses","\u98DE\u884C\u6267\u7167"],licencias:["licenses","\u6267\u7167"],"Requiere rango {0} ({1}) y {2} licencias de vuelo":["Requires rank {0} ({1}) and {2} flight licenses","\u9700\u8981\u519B\u8854 {0}\uFF08{1}\uFF09\u548C {2} \u5F20\u98DE\u884C\u6267\u7167"]," \xB7 +{0} licencia de vuelo":[" \xB7 +{0} flight license"," \xB7 +{0} \u5F20\u98DE\u884C\u6267\u7167"],"PACK COMPLETO \xB7 NIVELES 11-100":["FULL PACK \xB7 LEVELS 11-100","\u5B8C\u6574\u5305 \xB7 \u7B2C 11-100 \u5173"],PR\u00D3XIMAMENTE:["COMING SOON","\u5373\u5C06\u63A8\u51FA"],"90 niveles nuevos, m\xE1s complejos":["90 new, more complex levels","90 \u4E2A\u66F4\u590D\u6742\u7684\u65B0\u5173\u5361"],"Escenarios, enemigos y Titanes distintos":["New scenery, enemies and Titans","\u5168\u65B0\u573A\u666F\u3001\u654C\u4EBA\u548C\u6CF0\u5766"],"Nuevas armas y mec\xE1nicas 3D":["New weapons and 3D mechanics","\u65B0\u6B66\u5668\u548C 3D \u73A9\u6CD5"],"\xA1Has superado los 10 niveles gratuitos!":["You beat the 10 free levels!","\u4F60\u5DF2\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361\uFF01"],"Supera los 10 niveles gratuitos":["Beat the 10 free levels","\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361"],HORIZONTE:["HORIZON","\u5730\u5E73\u7EBF"],"MODO AVANZADO 3D \xB7 DEMO":["ADVANCED 3D MODE \xB7 DEMO","\u8FDB\u9636 3D \u6A21\u5F0F \xB7 \u8BD5\u73A9"],"SECTOR 1 \xB7 CINTUR\xD3N DE ORI\xD3N":["SECTOR 1 \xB7 ORION BELT","\u7B2C 1 \u533A \xB7 \u730E\u6237\u5E26"],"Campo de asteroides":["Asteroid field","\u5C0F\u884C\u661F\u5E26"],"Anillos de salto":["Jump rings","\u8DC3\u8FC1\u5149\u73AF"],"Escuadr\xF3n en picado":["Diving squadron","\u4FEF\u51B2\u4E2D\u961F"],"La trinchera":["The trench","\u6218\u58D5"],"GLORBAX colosal":["Colossal GLORBAX","\u5DE8\u578B GLORBAX"],"Llega a la baliza: {0} s":["Reach the beacon: {0} s","\u5230\u8FBE\u4FE1\u6807\uFF1A{0} \u79D2"],"Cruza {0} anillos por el centro":["Fly through {0} rings","\u7A7F\u8FC7 {0} \u4E2A\u5149\u73AF"],"Derriba {0} cazas":["Shoot down {0} fighters","\u51FB\u843D {0} \u67B6\u6218\u673A"],"Cruza la trinchera sin chocar":["Cross the trench without crashing","\u7A7F\u8D8A\u6218\u58D5\u4E0D\u8981\u649E\u5899"],"Derrota al Tit\xE1n":["Defeat the Titan","\u51FB\u8D25\u6CF0\u5766"],JUGAR:["PLAY","\u5F00\u59CB"],VOLVER:["BACK","\u8FD4\u56DE"],"VOLVER AL JUEGO":["BACK TO THE GAME","\u8FD4\u56DE\u6E38\u620F"],"NIVEL {0}":["LEVEL {0}","\u7B2C {0} \u5173"],"NIVEL SUPERADO":["LEVEL CLEARED","\u5173\u5361\u901A\u8FC7"],"NIVEL FALLIDO":["LEVEL FAILED","\u5173\u5361\u5931\u8D25"],SIGUIENTE:["NEXT","\u4E0B\u4E00\u5173"],REINTENTAR:["RETRY","\u91CD\u8BD5"],MEN\u00DA:["MENU","\u83DC\u5355"],PAUSA:["PAUSED","\u6682\u505C"],CONTINUAR:["CONTINUE","\u7EE7\u7EED"],"Toca para empezar":["Tap to start","\u70B9\u51FB\u5F00\u59CB"],"Arrastra: lados y altura \xB7 Barra derecha: adelante/atr\xE1s \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel":["Drag: sides and height \xB7 Right bar: forward/back \xB7 Hold still: lock on \xB7 Double tap: roll","\u62D6\u52A8\uFF1A\u5DE6\u53F3\u548C\u9AD8\u5EA6 \xB7 \u53F3\u4FA7\u6ED1\u6761\uFF1A\u524D\u8FDB/\u540E\u9000 \xB7 \u6309\u4F4F\u4E0D\u52A8\uFF1A\u9501\u5B9A \xB7 \u53CC\u51FB\uFF1A\u7FFB\u6EDA"],"Ordenador: flechas (lados y altura) \xB7 W/S: adelante/atr\xE1s \xB7 Espacio: fijar \xB7 May\xFAs: tonel":["Computer: arrows (sides and height) \xB7 W/S: forward/back \xB7 Space: lock on \xB7 Shift: roll","\u7535\u8111\uFF1A\u65B9\u5411\u952E\uFF08\u5DE6\u53F3\u548C\u9AD8\u5EA6\uFF09\xB7 W/S\uFF1A\u524D\u8FDB/\u540E\u9000 \xB7 \u7A7A\u683C\uFF1A\u9501\u5B9A \xB7 Shift\uFF1A\u7FFB\u6EDA"],"\xA1FIJADOS x{0}!":["LOCKED x{0}!","\u9501\u5B9A x{0}\uFF01"],"\xA1TONEL!":["BARREL ROLL!","\u7FFB\u6EDA\uFF01"],"\xA1DESVIADO!":["DEFLECTED!","\u53CD\u5F39\uFF01"],"\xA1ANILLO!":["RING!","\u5149\u73AF\uFF01"],"\xA1IMPACTO!":["HIT!","\u88AB\u51FB\u4E2D\uFF01"],"FASE 2: \xA1destruye sus n\xFAcleos!":["PHASE 2: destroy its cores!","\u7B2C 2 \u9636\u6BB5\uFF1A\u6467\u6BC1\u6838\u5FC3\uFF01"],"FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!":["PHASE 3: the heart is exposed!","\u7B2C 3 \u9636\u6BB5\uFF1A\u6838\u5FC3\u66B4\u9732\uFF01"],"R\xC9CORD {0}":["BEST {0}","\u7EAA\u5F55 {0}"],"Fin de la demo \xB7 Modo Avanzado 3D completo: 2,99 \u20AC (pr\xF3ximamente en Google Play)":["End of demo \xB7 Full Advanced 3D mode: \u20AC2.99 (coming soon on Google Play)","\u8BD5\u73A9\u7ED3\u675F \xB7 \u5B8C\u6574\u8FDB\u9636 3D \u6A21\u5F0F\uFF1A2.99 \u20AC\uFF08\u5373\u5C06\u767B\u9646 Google Play\uFF09"],"Prototipo: la versi\xF3n final tendr\xE1 m\xE1s sectores, Titanes colosales, rutas ramificadas, escuadrilla y reto diario.":["Prototype: the final version will have more sectors, colossal Titans, branching routes, wingmen and a daily challenge.","\u539F\u578B\uFF1A\u6B63\u5F0F\u7248\u5C06\u6709\u66F4\u591A\u661F\u533A\u3001\u5DE8\u578B\u5B88\u62A4\u8005\u3001\u5206\u652F\u8DEF\u7EBF\u3001\u50DA\u673A\u548C\u6BCF\u65E5\u6311\u6218\u3002"],"ANILLOS {0}/{1}":["RINGS {0}/{1}","\u5149\u73AF {0}/{1}"],"CAZAS {0}/{1}":["FIGHTERS {0}/{1}","\u6218\u673A {0}/{1}"],"TRINCHERA {0} %":["TRENCH {0} %","\u6218\u58D5 {0} %"],"BALIZA {0} s":["BEACON {0} s","\u4FE1\u6807 {0} \u79D2"],"\xA1Se acab\xF3 el tiempo!":["Time's up!","\u65F6\u95F4\u5230\uFF01"],"\xA1Sin escudos!":["No shields left!","\u62A4\u76FE\u8017\u5C3D\uFF01"],"Comodidad (c\xE1mara fija): {0}":["Comfort (steady camera): {0}","\u8212\u9002\u6A21\u5F0F\uFF08\u56FA\u5B9A\u955C\u5934\uFF09\uFF1A{0}"],S\u00CD:["ON","\u5F00"],NO:["OFF","\u5173"],puntos:["points","\u5206"],"Cargando\u2026":["Loading\u2026","\u52A0\u8F7D\u4E2D\u2026"],"Tu dispositivo no admite gr\xE1ficos 3D (WebGL).":["Your device does not support 3D graphics (WebGL).","\u4F60\u7684\u8BBE\u5907\u4E0D\u652F\u6301 3D \u56FE\u5F62 (WebGL)\u3002"],TALLER:["WORKSHOP","\u5DE5\u574A"],"+{0} chatarra":["+{0} scrap","+{0} \u5E9F\u6599"],"\xA1ABSORBIDO!":["ABSORBED!","\u5DF2\u5438\u6536\uFF01"],"Las mejoras del TALLER tambi\xE9n funcionan en 3D.":["WORKSHOP upgrades also work in 3D.","\u5DE5\u574A\u5347\u7EA7\u5728 3D \u4E2D\u540C\u6837\u6709\u6548\u3002"],"\xA1MISIL!":["MISSILE!","\u5BFC\u5F39\uFF01"],"+1 ESCUDO":["+1 SHIELD","+1 \u62A4\u76FE"]},ie=n=>fs&&Rp[n]?Rp[n][fs-1]:n,Ce=(n,...e)=>ie(n).replace(/\{(\d)\}/g,(t,i)=>e[+i]),Du="ui-monospace,Menlo,Consolas,monospace",un=null;function Gp(){if(!un)try{un=new(window.AudioContext||window.webkitAudioContext)}catch{}un&&un.state==="suspended"&&un.resume()}function bt(n,e,t,i,r){if(!un)return;let s=un.currentTime,a=un.createOscillator(),o=un.createGain();a.type=t||"square",a.frequency.setValueAtTime(n,s),r&&a.frequency.exponentialRampToValueAtTime(r,s+e),o.gain.setValueAtTime(i||.05,s),o.gain.exponentialRampToValueAtTime(1e-4,s+e),a.connect(o),o.connect(un.destination),a.start(s),a.stop(s+e)}function Wi(n){if(!un)return;let e=un.currentTime,t=un.sampleRate*.35|0,i=un.createBuffer(1,t,un.sampleRate),r=i.getChannelData(0);for(let o=0;o<t;o++)r[o]=(Math.random()*2-1)*Math.pow(1-o/t,2);let s=un.createBufferSource(),a=un.createGain();s.buffer=i,a.gain.value=n||.18,s.connect(a),a.connect(un.destination),s.start(e)}var oc=1,xt=()=>(oc=oc*16807%2147483647,(oc-1)/2147483646),X=(n,e)=>n+(e-n)*xt(),$e=(n,e,t)=>n<e?e:n>t?t:n,B={cyan:"#22F0FF",mag:"#FF2BD6",yel:"#FFE14A",grn:"#39FF88",red:"#FF4D5E",org:"#FF9A2E",pur:"#A66BFF",wht:"#EAF2FF",gry:"#C3CBDD"},be=11,An=12,dr=22,gt=150,Mr=-3,xo=40,ho=-2.6,yt=-19,_t=2.1,Os=0,Cp=0,Nu=0,yr=Ji.get("h3d_comfort",!1),lo=1,yc=document.getElementById("g"),cs,mt,On,pr,_c,Li,Vp,Tu,dt=new L;function Us(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function uo(n,e,t){let i=Math.floor(n),r=Math.floor(e),s=Math.floor(t),a=n-i,o=e-r,l=t-s,h=a*a*(3-2*a),f=o*o*(3-2*o),c=l*l*(3-2*l),u=(p,g,x)=>p+(g-p)*x;return u(u(u(Us(i,r,s),Us(i+1,r,s),h),u(Us(i,r+1,s),Us(i+1,r+1,s),h),f),u(u(Us(i,r,s+1),Us(i+1,r,s+1),h),u(Us(i,r+1,s+1),Us(i+1,r+1,s+1),h),f),c)}function Er(n,e,t,i){let r=0,s=.5,a=1;for(let o=0;o<(i||4);o++)r+=s*uo(n*a,e*a,t*a),a*=2.03,s*=.5;return r}function ms(n,e,t,i){let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let s=new Ul(r);return i!==!1&&(s.colorSpace=$t),s.anisotropy=4,s}function rM(){return ms(128,128,(n,e)=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(.6,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function aM(){return ms(64,64,(n,e)=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function Wp(n){let e=n||yo[0],t=e.seed||0;return ms(1024,512,(i,r,s)=>{let a=i.createImageData(r,s),o=a.data;for(let l=0;l<s;l++){let h=l/s*Math.PI,f=Math.cos(h),c=Math.sin(h);for(let u=0;u<r;u++){let p=u/r*Math.PI*2,g=c*Math.cos(p)*2.2,x=c*Math.sin(p)*2.2,m=f*2.2,d=Er(g+3+t,m,x,4),v=Er(g*1.7-5,m*1.7+2+t,x*1.7,3),y=Math.exp(-Math.pow(f*2.4+(d-.5)*1.6,2)),b=Math.max(0,d-.42)*2.4*(.35+y),I=Math.max(0,v-.5)*2*y,A=(l*r+u)*4;for(let C=0;C<3;C++)o[A+C]=Math.min(255,e.bg[C]+e.ca[C]*b+e.cb[C]*I+e.bg[C]*y*1.5);o[A+3]=255}}i.putImageData(a,0,0);for(let l=0;l<1600;l++){let h=Math.random()*r,f=Math.random()*s,c=Math.random()<.03?1.4:.6;i.globalAlpha=.4+Math.random()*.6,i.fillStyle=Math.random()<.2?"#ffd9b0":Math.random()<.3?"#b9d4ff":"#fff",i.beginPath(),i.arc(h,f,c,0,7),i.fill()}})}function wu(n,e){return ms(512,512,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i);for(let r=0;r<900;r++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.05})`,t.fillRect(Math.random()*i,Math.random()*i,30+Math.random()*90,8+Math.random()*40);t.strokeStyle=e,t.lineWidth=2;for(let r=0;r<26;r++){let s=Math.floor(Math.random()*8)*64,a=Math.floor(Math.random()*8)*64,o=64*(1+Math.floor(Math.random()*3)),l=64*(1+Math.floor(Math.random()*2));t.strokeRect(s+1,a+1,o-2,l-2)}t.fillStyle=e;for(let r=0;r<160;r++)t.beginPath(),t.arc(Math.random()*i,Math.random()*i,1.4,0,7),t.fill()})}function Xp(n){let e=n||yo[0],t=e.p0,i=e.p1;return ms(512,256,(r,s,a)=>{let o=r.createImageData(s,a),l=o.data;for(let h=0;h<a;h++)for(let f=0;f<s;f++){let c=f/s*8,u=h/a*4,p=Er(c,u*3.2+Er(c*.5,u,1,3)*2.5,1.7,5),g=(h*s+f)*4;for(let x=0;x<3;x++)l[g+x]=t[x]+(i[x]-t[x])*Math.min(1,p*1.25);l[g+3]=255}r.putImageData(o,0,0)})}function oM(){return ms(512,256,(n,e,t)=>{let i=n.createImageData(e,t),r=i.data;for(let s=0;s<t;s++)for(let a=0;a<e;a++){let o=Er(a/40,s/40,3,4),l=Math.max(0,1-Math.abs(o-.5)*14),h=(s*e+a)*4;r[h]=30+200*l,r[h+1]=120+135*l,r[h+2]=40+80*l,r[h+3]=255}n.putImageData(i,0,0)})}var yo=[{name:"violeta",seed:0,bg:[6,8,24],ca:[150,40,210],cb:[115,18,120],fog:658210,p0:[110,70,140],p1:[255,190,150],atm:4892927,sun:16769712,sunSize:420,hemi:9087231,planetPos:[-420,-320,-1050],planetR:1,extra:""},{name:"\xE1mbar",seed:11,bg:[16,9,6],ca:[235,140,40],cb:[210,70,30],fog:1707784,p0:[150,85,40],p1:[255,228,175],atm:16756832,sun:16760944,sunSize:520,hemi:16763024,planetPos:[520,160,-1150],planetR:1.3,extra:"rings"},{name:"carmes\xED",seed:23,bg:[18,4,10],ca:[225,35,70],cb:[130,20,170],fog:1705488,p0:[38,28,34],p1:[150,115,112],atm:16728160,sun:16732224,sunSize:760,hemi:16747162,planetPos:[-360,260,-900],planetR:.7,extra:""},{name:"turquesa",seed:37,bg:[4,14,18],ca:[30,190,170],cb:[40,90,215],fog:398360,p0:[60,110,140],p1:[225,245,255],atm:10479871,sun:12576511,sunSize:380,hemi:10479871,planetPos:[-480,-260,-1100],planetR:1.1,extra:"station"},{name:"abismo",seed:51,bg:[3,3,10],ca:[60,40,150],cb:[190,90,35],fog:328975,p0:[20,40,25],p1:[120,200,120],atm:3800968,sun:16763024,sunSize:0,hemi:12628223,planetPos:[0,0,0],planetR:0,extra:"blackhole"}],vc={},_o=-1,Uu,lc,Ou,qp,fn={};function lM(){let n=ms(512,8,(g,x,m)=>{for(let d=0;d<x;d++){let v=uo(d/9,1,1)*.7+uo(d/40,2,2)*.5,y=d<30||d>x-20?0:v*.85;g.fillStyle=`rgba(255,${200+v*40|0},${150+v*60|0},${y})`,g.fillRect(d,0,1,m)}}),e=new Ls(330,620,128,1),t=e.attributes.uv,i=e.attributes.position;for(let g=0;g<t.count;g++){let x=Math.hypot(i.getX(g),i.getY(g));t.setXY(g,(x-330)/290,.5)}let r=new j(e,new ot({map:n,transparent:!0,side:bn,depthWrite:!1,fog:!1,opacity:.9}));r.rotation.set(-1.15,.25,.3),fn.rings=r;let s=new wt,a=new ft({color:10135229,metalness:.85,roughness:.35,fog:!1});s.add(new j(new cn(120,14,16,64),a));for(let g=0;g<4;g++){let x=new j(new Yn(5,5,240,10),a);x.rotation.z=g*Math.PI/4,s.add(x)}s.add(new j(new Xt(34,32,16),a));for(let g=0;g<24;g++){let x=g/24*Math.PI*2,m=new j(new Xt(3.5,8,6),new ot({color:vt(g%3?10479871:16765562,3),toneMapped:!1,fog:!1}));m.position.set(Math.cos(x)*134,Math.sin(x)*134,0),s.add(m)}s.position.set(420,300,-1100),s.rotation.set(.9,.4,0),fn.station=s;let o=new wt;o.add(new j(new Xt(110,48,24),new ot({color:0,fog:!1})));let l=ms(512,8,(g,x,m)=>{for(let d=0;d<x;d++){let v=d/x,y=.6+.4*uo(d/7,3,3),b=Math.pow(1-v,1.6)*y*(v<.03?v/.03:1);g.fillStyle=`rgba(255,${170+85*(1-v)|0},${90+140*(1-v)|0},${b})`,g.fillRect(d,0,1,m)}}),h=new Ls(125,420,160,1),f=h.attributes.uv,c=h.attributes.position;for(let g=0;g<f.count;g++){let x=Math.hypot(c.getX(g),c.getY(g));f.setXY(g,(x-125)/295,.5)}let u=new j(h,new ot({map:l,color:vt(16777215,1.6),transparent:!0,side:bn,blending:Bn,depthWrite:!1,fog:!1,toneMapped:!1}));u.rotation.set(-1.3,0,.2),o.add(u),o.userData.disk=u;let p=pn(16756848,700,.35);p.material.fog=!1,o.add(p),o.position.set(-260,210,-1150),fn.blackhole=o;for(let g in fn)fn[g].visible=!1,mt.add(fn[g])}function Pp(n){if(!Ju||n===_o)return;_o=n;let e=yo[n],t=vc[n]||(vc[n]={sky:Wp(e),planet:e.planetR?Xp(e):null});ks.material.map=t.sky,ks.material.needsUpdate=!0,mt.fog.color.set(e.fog),Uu.color.set(e.hemi),lc.color.set(e.sun),Gs.visible=e.sunSize>0,Gs.material.color=vt(e.sun,2),Gs.scale.set(e.sunSize,e.sunSize,1),ui.visible=e.planetR>0,e.planetR&&(Ou.material.map=t.planet,Ou.material.needsUpdate=!0,ui.scale.setScalar(e.planetR),ui.position.set(...e.planetPos),qp.material.color=vt(e.atm,2));for(let i in fn)fn[i].visible=e.extra===i;e.extra==="rings"&&(fn.rings.position.copy(ui.position),fn.rings.scale.setScalar(e.planetR))}var Q={},vt=(n,e)=>new Ue(n).multiplyScalar(e);function cM(){let n=wu("#c9d2de","rgba(40,50,70,.55)"),e=wu("#3a4152","rgba(0,0,0,.6)"),t=wu("#5b2735","rgba(0,0,0,.6)");n.wrapS=n.wrapT=e.wrapS=e.wrapT=t.wrapS=t.wrapT=sr,Q.hull=new ft({color:16777215,map:n,metalness:.78,roughness:.3}),Q.hullDark=new ft({color:16777215,map:e,metalness:.85,roughness:.38}),Q.wing=new ft({color:15265526,map:n,metalness:.75,roughness:.32,side:bn}),Q.glass=new Mi({color:862805,metalness:.2,roughness:.05,clearcoat:1,clearcoatRoughness:.05,emissive:670310,emissiveIntensity:.6}),Q.enemy=new ft({color:16777215,map:t,metalness:.8,roughness:.35}),Q.elite=new ft({color:14076159,map:t,metalness:.9,roughness:.25,emissive:3807872,emissiveIntensity:.8}),Q.raptor=new ft({color:13818084,map:n,metalness:.75,roughness:.3}),Q.raptorDark=new ft({color:5923444,map:e,metalness:.85,roughness:.35}),Q.raptorRed=new ft({color:16777215,map:t,metalness:.7,roughness:.3,emissive:3801096,emissiveIntensity:.6}),Q.redGlass=new Mi({color:4194312,metalness:.1,roughness:.05,clearcoat:1,emissive:16719920,emissiveIntensity:.9}),Q.eliteGlass=new Mi({color:1706048,metalness:.1,roughness:.05,clearcoat:1,emissive:10510591,emissiveIntensity:1}),Q.purpleGlow=new ot({color:vt(11824127,3),toneMapped:!1}),Q.engineGlow=new ot({color:vt(16747066,2),toneMapped:!1}),Q.enemyWing=new ft({color:9081510,map:e,metalness:.85,roughness:.4,side:bn}),Q.cyan=new ot({color:vt(2289919,3),toneMapped:!1}),Q.mag=new ot({color:vt(16722902,3),toneMapped:!1}),Q.nozzle=new ot({color:vt(16734936,1.1),toneMapped:!1}),Q.red=new ot({color:vt(16724804,4),toneMapped:!1}),Q.orange=new ot({color:vt(16747050,3.5),toneMapped:!1}),Q.green=new ot({color:vt(3800968,3),toneMapped:!1}),Q.yellow=new ot({color:vt(16769354,3),toneMapped:!1}),Q.white=new ot({color:vt(16777215,3),toneMapped:!1}),Q.gold=new ft({color:16763210,metalness:1,roughness:.22,emissive:3810304,emissiveIntensity:.6}),Q.rock=new ft({vertexColors:!0,roughness:.95,metalness:.02,envMapIntensity:.35}),Q.lava=new ft({vertexColors:!0,roughness:.9,metalness:.02,envMapIntensity:.35,emissive:4198400,emissiveIntensity:1}),Q.gate=new ft({color:9411509,map:e,metalness:.85,roughness:.4,transparent:!0,opacity:.78,depthWrite:!1}),Q.wall=new ft({color:5857914,map:e.clone(),metalness:.7,roughness:.5,side:bn}),Q.wall.map.wrapS=Q.wall.map.wrapT=sr,Q.wall.map.repeat.set(1,18),Q.wall.map.needsUpdate=!0,Q.blob=new Mi({envMapIntensity:.35,color:3123290,roughness:.42,metalness:.05,clearcoat:.8,clearcoatRoughness:.2,emissive:16777215,emissiveMap:oM(),emissiveIntensity:.55,sheen:.5,sheenColor:new Ue(10158020)}),Q.tentacle=new Mi({envMapIntensity:.35,color:2787916,roughness:.35,clearcoat:.9,clearcoatRoughness:.15,emissive:667672,emissiveIntensity:.6}),Q.tentacleHot=new Mi({color:12595242,roughness:.3,clearcoat:.9,emissive:16724e3,emissiveIntensity:1.4}),Q.eye=new ft({color:16774064,emissive:16765498,emissiveIntensity:.45,roughness:.3}),Q.pupil=new ft({color:328965,roughness:.1,metalness:.3}),Q.core=new ft({color:16769674,emissive:16758810,emissiveIntensity:2.5,metalness:.3,roughness:.25}),Q.ringFx=new ot({color:vt(16777215,1.5),transparent:!0,opacity:.5,blending:Bn,depthWrite:!1,toneMapped:!1,side:bn})}function pn(n,e,t){let i=new Dl(new qa({map:Vp,color:vt(n,2),transparent:!0,opacity:t==null?1:t,blending:Bn,depthWrite:!1,toneMapped:!1}));return i.scale.set(e,e,1),i}var $n={};function hM(){if($n.hull)return $n;let n=new Is;n.moveTo(0,2.9),n.lineTo(.32,1.9),n.lineTo(.5,.7),n.lineTo(2.75,-.65),n.lineTo(2.85,-1.15),n.lineTo(1.05,-.95),n.lineTo(.8,-1.75),n.lineTo(.3,-1.5),n.lineTo(-.3,-1.5),n.lineTo(-.8,-1.75),n.lineTo(-1.05,-.95),n.lineTo(-2.85,-1.15),n.lineTo(-2.75,-.65),n.lineTo(-.5,.7),n.lineTo(-.32,1.9),n.closePath(),$n.hull=new lr(n,{depth:.18,bevelEnabled:!0,bevelThickness:.14,bevelSize:.12,bevelSegments:3,curveSegments:4});let e=new Is;e.moveTo(0,2.3),e.quadraticCurveTo(.42,1.2,.38,-.9),e.lineTo(-.38,-.9),e.quadraticCurveTo(-.42,1.2,0,2.3),$n.spine=new lr(e,{depth:.3,bevelEnabled:!0,bevelThickness:.16,bevelSize:.1,bevelSegments:3});let t=new Is;return t.moveTo(0,0),t.lineTo(.95,0),t.lineTo(.55,.85),t.lineTo(.3,.85),t.closePath(),$n.fin=new lr(t,{depth:.05,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1}),$n.canopy=new Xt(.3,20,12),$n.engine=new Yn(.22,.27,1.1,16),$n.nozzle=new Yn(.19,.19,.05,16),$n.gun=new Yn(.05,.06,1,8),$n.edge=new Tn(1,.035,.06),$n.halo=new cn(2.1,.06,8,64),$n}var Fu=[{hull:null,acc:16724804},{hull:2046506,acc:3800968,wing:[1.25,.7]},{hull:2303546,acc:3907839,x:1},{hull:2894900,acc:2289919,ring:1},{hull:3810322,acc:16751150,fwd:1},{hull:3420186,acc:16769354,twin:1},{hull:1847096,acc:8388576,saucer:1},{hull:2758208,acc:11824127,arrow:1},{hull:3806256,acc:16722902,wing:[1.1,1.3],droop:1},{hull:3816772,acc:16053503,heavy:1}];function uM(n){let e="fm"+n;if(Q[e])return Q[e];let t=Fu[n];return Q[e]={hull:t.hull?new ft({color:t.hull,roughness:.45,metalness:.7}):Q.raptor,acc:t.hull?new ot({color:vt(t.acc,2),toneMapped:!1}):Q.red}}function fM(n,e){e=n?0:(e|0)%Fu.length;let t=Fu[e],i=uM(e),r=hM(),s=new wt,a=n?Q.purpleGlow:i.acc,o=n?Q.elite:i.hull,l=new j(r.hull,o);l.rotation.x=Math.PI/2,l.position.y=.12,s.add(l);let h=new j(r.spine,n?Q.raptorDark:Q.raptorRed);h.rotation.x=Math.PI/2,h.position.y=.38,s.add(h);let f=new j(r.canopy,n?Q.eliteGlass:Q.redGlass);f.scale.set(.9,.6,2.2),f.position.set(0,.52,1.05),s.add(f);for(let u of[1,-1]){let p=[.5*u,.7],g=[2.75*u,-.65],x=g[0]-p[0],m=g[1]-p[1],d=Math.hypot(x,m),v=new j(r.edge,a);v.scale.x=d,v.position.set((p[0]+g[0])/2,.14,(p[1]+g[1])/2),v.rotation.y=-Math.atan2(m,x),s.add(v);let y=new j(r.fin,Q.raptorDark);y.rotation.set(0,Math.PI/2,u*.38),y.position.set(.62*u,.3,-.6),s.add(y);let b=new j(r.engine,Q.raptorDark);b.rotation.x=Math.PI/2,b.position.set(.55*u,.05,-1.45),s.add(b);let I=new j(r.nozzle,Q.engineGlow);I.rotation.x=Math.PI/2,I.position.set(.55*u,.05,-2.01),s.add(I);let A=pn(n?11824127:16742954,1.1,.55);A.position.set(.55*u,.05,-2.3),s.add(A);let C=new j(r.gun,Q.raptorDark);C.rotation.x=Math.PI/2,C.position.set(2.78*u,.1,-.55),s.add(C);let H=new j($n.canopy,a);H.scale.setScalar(.22),H.position.set(2.78*u,.1,-.03),s.add(H)}if(n){let u=new j(r.halo,Q.purpleGlow);u.rotation.x=Math.PI/2,s.add(u),s.userData.halo=u}if(!n){if(t.wing&&s.scale.set(t.wing[0],1,t.wing[1]),t.x){let u=s.clone();u.rotation.z=Math.PI,u.scale.set(.85,.85,.85),s.add(u)}if(t.ring){let u=new j(Mt("fring",()=>new cn(2.4,.14,8,40)),a);u.position.z=-.3,s.add(u)}if(t.fwd&&s.children.forEach(u=>{Math.abs(u.position.x)>1&&(u.position.z=-u.position.z*.6+.6)}),t.twin){let u=s.clone();u.scale.set(.7,.7,.7),u.position.x=2.2;let p=u.clone();p.position.x=-2.2,s.add(u,p)}if(t.saucer){let u=new j(Mt("fsauc",()=>new Xt(2.2,20,10)),o);u.scale.set(1,.28,1),s.add(u);let p=new j(Mt("fdome",()=>new Xt(.8,14,8)),a);p.position.y=.55,p.scale.set(1,.5,1),s.add(p)}if(t.arrow){let u=new j(Mt("farrow",()=>new os(1.6,4.4,4)),o);u.rotation.x=Math.PI/2,u.position.z=.6,s.add(u)}if(t.droop&&s.children.forEach(u=>{Math.abs(u.position.x)>1.2&&(u.position.y-=.45)}),t.heavy)for(let u of[1,-1]){let p=new j(Mt("fpod",()=>new Tn(.8,.8,2.6)),o);p.position.set(u*1.6,-.2,-.5),s.add(p);let g=new j(Mt("fpodl",()=>new Tn(.1,.1,2)),a);g.position.set(u*1.6,.25,-.5),s.add(g)}}let c=new wt;return c.add(s),c.userData.inner=s,c}var Bu=[];function dM(){for(let n=0;n<6;n++){let e=new ls(1,4);e.deleteAttribute("normal"),e.deleteAttribute("uv"),e=bu(e);let t=e.attributes.position,i=new Float32Array(t.count*3),r=n*17.3;for(let s=0;s<t.count;s++){dt.fromBufferAttribute(t,s).normalize();let a=Er(dt.x*1.6+r,dt.y*1.6,dt.z*1.6,4),o=uo(dt.x*5+r,dt.y*5,dt.z*5),l=Math.max(0,.62-Er(dt.x*2.4-r,dt.y*2.4,dt.z*2.4,2))*.5,h=.78+.55*a-l*.5+o*.05;t.setXYZ(s,dt.x*h*(n%2?1.15:1),dt.y*h*.9,dt.z*h);let f=Math.max(.05,.16+.2*a+.08*o-l*.25);i[s*3]=f*1.08,i[s*3+1]=f*.92,i[s*3+2]=f*.8}e.setAttribute("color",new Nt(i,3)),e.computeVertexNormals(),Bu.push(e)}}function pM(n){let e=new wt;e.add(new j(new cn(n,.2,16,72),Q.gold));let t=new j(new cn(n-.28,.045,8,72),Q.yellow);e.add(t);for(let r=0;r<8;r++){let s=r/8*Math.PI*2,a=new j(new Tn(.5,.5,.5),Q.hullDark);a.position.set(Math.cos(s)*n,Math.sin(s)*n,0),a.rotation.z=s,e.add(a);let o=new j(new Xt(.12,8,6),Q.cyan);o.position.set(Math.cos(s)*(n+.28),Math.sin(s)*(n+.28),0),e.add(o)}let i=pn(16767050,n*3.2,.25);return e.add(i),e}function mM(n){let e=IM[n||"shield"],t="pk_"+(n||"shield");Q[t]=Q[t]||new ft({color:e,emissive:e,emissiveIntensity:1.1,metalness:.2,roughness:.2}),Q[t+"r"]=Q[t+"r"]||new ot({color:vt(e,1.6),toneMapped:!1});let i=new wt,r;if(n==="cred"){r=new j(Mt("pkcoin",()=>new Yn(.8,.8,.2,24)),Q[t]),r.rotation.x=Math.PI/2;let a=new j(Mt("pkcoin2",()=>new Yn(.5,.5,.24,24)),Q[t+"r"]);a.rotation.x=Math.PI/2,r.add(a)}else if(n==="bomb"){r=new j(Mt("pkbomb",()=>new Xt(.7,16,12)),Q[t]);let a=new j(Mt("pkfuse",()=>new Yn(.08,.08,.5,6)),Q[t+"r"]);a.position.y=.8,r.add(a)}else if(n==="slow"){r=new j(Mt("pkclock",()=>new cn(.6,.12,8,24)),Q[t]);let a=new j(Mt("pkhand",()=>new Tn(.08,.5,.08)),Q[t+"r"]);a.position.y=.2,r.add(a);let o=a.clone();o.rotation.z=Math.PI/2,o.position.set(.18,0,0),r.add(o)}else if(n==="triple"){r=new wt;for(let a of[-.45,0,.45]){let o=new j(Mt("pkbolt",()=>new as(.12,.8,4,8)),Q[t]);o.position.x=a,o.rotation.z=-a*.5,r.add(o)}}else r=new j(new oi(.75,0),Q[t]);i.add(r);let s=new j(Mt("pkring",()=>new cn(1.25,.05,8,48)),Q[t+"r"]);return i.add(s),i.add(pn(e,3,.45)),i.userData.spin=[r,s],i}function gM(n){let e=new wt,t=n.gap,i=-be-4,r=be+4,s=-An-4,a=An+4,o=1.2,l=[[i,s,r,t[1]],[i,t[3],r,a],[i,t[1],t[0],t[3]],[t[2],t[1],r,t[3]]];for(let g of l){let x=g[2]-g[0],m=g[3]-g[1];if(x<.1||m<.1)continue;let d=new j(new Tn(x,m,o),Q.gate);d.position.set((g[0]+g[2])/2,-(g[1]+g[3])/2,0),e.add(d)}let h=t[2]-t[0],f=t[3]-t[1],c=(t[0]+t[2])/2,u=-(t[1]+t[3])/2;for(let[g,x,m,d]of[[h,.12,c,u+f/2],[h,.12,c,u-f/2],[.12,f,c-h/2,u],[.12,f,c+h/2,u]]){let v=new j(new Tn(Math.min(g,60),Math.min(x,60),o+.1),Q.orange);v.position.set(m,d,0),e.add(v)}let p=new j(new Ps(Math.min(h,40),Math.min(f,40)),new ot({color:vt(3800968,.6),transparent:!0,opacity:.06,blending:Bn,depthWrite:!1,toneMapped:!1}));return p.position.set(c,u,0),e.add(p),e}var zn=null,Ti=null,cc=null,Si=null;function xM(){let n=new wt,e=new Mi({color:4928696,emissive:1839200,emissiveIntensity:.35,roughness:.32,metalness:.25,flatShading:!0,envMapIntensity:.25,clearcoat:.4}),t=new ft({color:9075967,emissive:2759312,emissiveIntensity:.3,roughness:.3,metalness:.3,flatShading:!0}),i=new j(new oi(5.5,0),e);i.scale.set(1,1.35,1),n.add(i);let r=new j(new ls(1.6,1),new ot({color:vt(16727968,1.2),toneMapped:!1}));r.position.z=4.6,n.add(r);let s=new wt;for(let f=0;f<6;f++){let c=f/6*Math.PI*2,u=new j(new os(.9,4.2,5),t);u.position.set(Math.cos(c)*3.2,6.8,Math.sin(c)*3.2),u.rotation.z=-Math.cos(c)*.35,u.rotation.x=Math.sin(c)*.35,s.add(u)}n.add(s);let a=new wt;for(let f=0;f<8;f++){let c=f/8*Math.PI*2,u=new j(new oi(1,0),t);u.scale.set(.7,2.4,.7),u.position.set(Math.cos(c)*10,Math.sin(c*2)*1.5,Math.sin(c)*10),u.rotation.z=c,a.add(u)}n.add(a);let o=new ot({color:vt(10128639,1.1),toneMapped:!1,transparent:!0,opacity:.55}),l=new j(new cn(8.2,.08,6,80),o),h=l.clone();return l.rotation.x=Math.PI/2.4,h.rotation.y=Math.PI/2.6,n.add(l,h),n.userData={core:i,heart:r,crown:s,orbit:a,r1:l,r2:h},n}function yM(){let n=new wt;Ti=new ls(8.5,4),Ti.deleteAttribute("uv"),Ti.deleteAttribute("normal"),Ti=bu(Ti);let e=Ti.attributes.position,t=new Float32Array(e.count*2);for(let o=0;o<e.count;o++)dt.fromBufferAttribute(e,o).normalize(),t[o*2]=.5+Math.atan2(dt.z,dt.x)/(Math.PI*2),t[o*2+1]=.5+Math.asin(dt.y)/Math.PI;Ti.setAttribute("uv",new Nt(t,2)),cc=Float32Array.from(e.array),Ti.computeVertexNormals();let i=new j(Ti,Q.blob);n.add(i),n.userData.body=i;for(let o of[-1,1]){let l=new j(new Xt(1.5,24,16),Q.eye);l.position.set(o*3,2,7.2),n.add(l);let h=new j(new Xt(.7,16,12),Q.pupil);h.position.set(o*3,2,8.4),h.scale.set(1,1.5,.5),n.add(h)}n.userData.pupils=n.children.filter(o=>o.material===Q.pupil);let r=new j(new cn(2.2,.35,10,40,Math.PI),Q.red);r.position.set(0,-1.5,7.6),r.rotation.z=Math.PI,n.add(r);let s=new wt;mt.add(s),n.userData.tentG=s;let a=[];for(let o=0;o<6;o++){let l=[];for(let h=0;h<18;h++){let f=new j(new Xt(1.1-h*.048,16,12),Q.tentacle);s.add(f),l.push(f)}a.push(l)}return n.userData.tent=a,n}function Mc(){if(!mt)return;hn&&mt.remove(hn);let n=xe.p.shipSel,e=xe.p.ships[n],t=Po(n);hn=cm(n,t.tier,e.parts,Ro[xe.p.paint][1],Lc[xe.p.trail][1]),mt.add(hn)}var mr,co,Hs,Fs,ks,ui,Gs,hn,Au,hs,Bs,Yp=[],pa,Ec,Ju=!1,zu=2500;function _M(){cs=new Wa({canvas:yc,antialias:!0,powerPreference:"high-performance"}),cs.toneMapping=io,cs.toneMappingExposure=1.05,cs.outputColorSpace=$t,mt=new ia,mt.fog=new Il(658210,70,gt+40),On=new Sn(80,1,.1,3e3);let n=new na(cs);mt.environment=n.fromScene(new sc,.04).texture,Vp=rM(),Tu=aM(),cM(),dM(),ks=new j(new Xt(1500,48,24),new ot({map:(vc[0]={sky:Wp(yo[0]),planet:Xp(yo[0])}).sky,side:on,fog:!1,toneMapped:!1})),mt.add(ks);let e=new Float32Array(3e3*3),t=new Float32Array(3e3*3);for(let c=0;c<3e3;c++){dt.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(1200),e.set([dt.x,dt.y,dt.z],c*3);let u=.6+Math.random()*.4;t.set([u,u*(.85+Math.random()*.15),u],c*3)}let i=new Ot;i.setAttribute("position",new Nt(e,3)),i.setAttribute("color",new Nt(t,3)),mt.add(new Za(i,new sa({size:2.2,sizeAttenuation:!1,vertexColors:!0,map:Tu,transparent:!0,depthWrite:!1,fog:!1,blending:Bn}))),ui=new wt;let r=Ou=new j(new Xt(260,64,32),new ft({map:vc[0].planet,roughness:.9,metalness:0,fog:!1}));ui.add(r);let s=qp=pn(4892927,640,.55);s.material.fog=!1,ui.add(s),ui.position.set(-420,-320,-1050),mt.add(ui),Gs=pn(16769712,420,.9),Gs.material.fog=!1,Gs.position.set(700,520,-1300),mt.add(Gs),Uu=new Wl(9087231,1706786,.55),mt.add(Uu);let a=new aa(16773340,1.9);a.position.set(30,40,20),mt.add(a);let o=new aa(6258175,1.6);o.position.set(-30,10,-60),mt.add(o),lc=new aa(16763024,1.1),lc.position.set(700,520,-1300),mt.add(lc),pa=new ur(16752704,0,60,1.6),mt.add(pa),Ec=new ur(16728016,3,10,2),mt.add(Ec),Li=new wt,mt.add(Li),Mc(),mr=new j(new kl(1.2,32),new ot({color:0,transparent:!0,opacity:.45,depthWrite:!1})),mr.rotation.x=-Math.PI/2,mt.add(mr),Fs=new wt;{let c=new j(new oi(.55,1),Q.hullDark);c.scale.set(1,.6,1.4),Fs.add(c);let u=new j(new Xt(.18,10,8),Q.cyan);u.position.z=-.6,Fs.add(u),Fs.add(pn(2289919,1.6,.7))}mt.add(Fs),hs=new Ot,hs.setAttribute("position",new Nt(new Float32Array(zu*3),3).setUsage(Jl)),hs.setAttribute("color",new Nt(new Float32Array(zu*3),3).setUsage(Jl)),Au=new Za(hs,new sa({size:.9,map:Tu,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Bn,toneMapped:!1})),Au.frustumCulled=!1,mt.add(Au);let l=new Float32Array(260*6),h=new Ot;h.setAttribute("position",new Nt(l,3).setUsage(Jl)),Bs=new Nl(h,new Ya({color:vt(10475775,1.2),transparent:!0,opacity:.35,blending:Bn,depthWrite:!1,toneMapped:!1})),Bs.frustumCulled=!1,Bs.userData.p=[];for(let c=0;c<260;c++)Bs.userData.p.push([X(-40,40),X(-40,40),X(0,gt)]);mt.add(Bs);let f=ms(256,256,(c,u)=>{c.fillStyle="#000",c.fillRect(0,0,u,u),c.strokeStyle="rgba(80,200,255,.9)",c.lineWidth=3,c.strokeRect(1,1,u-2,u-2),c.strokeStyle="rgba(80,200,255,.25)",c.lineWidth=1,c.beginPath(),c.moveTo(u/2,0),c.lineTo(u/2,u),c.moveTo(0,u/2),c.lineTo(u,u/2),c.stroke()});f.wrapS=f.wrapT=sr,f.repeat.set(15,40),co=new j(new Ps(90,240),new ft({color:725028,metalness:.9,roughness:.35,transparent:!0,opacity:.55})),co.rotation.x=-Math.PI/2,co.position.set(0,ho-.02,-90),mt.add(co),Hs=new j(new Ps(90,240),new ot({map:f,color:vt(4245759,.55),transparent:!0,opacity:.55,blending:Bn,depthWrite:!1,toneMapped:!1})),Hs.rotation.x=-Math.PI/2,Hs.position.set(0,ho,-90),mt.add(Hs);for(let c of[-1,1]){let u=new j(new Ps(gt+60,30),Q.wall);u.rotation.y=Math.PI/2,u.position.set(c*(be+5),10,-gt/2+20),u.visible=!1,mt.add(u),Yp.push(u)}pr=new tc(cs),pr.addPass(new nc(mt,On)),_c=new la(new oe(256,256),.8,.45,.9),pr.addPass(_c),pr.addPass(new ic),lM(),Ju=!0,_o=0,$u()}function $u(){if(!cs)return;let n=parseFloat(yc.style.width),e=parseFloat(yc.style.height),t=Math.min(window.devicePixelRatio||1,1.6)*lo;cs.setPixelRatio(t),cs.setSize(n,e,!1),pr.setPixelRatio(t),pr.setSize(n,e),_c.resolution.set(n*t/2,e*t/2);let i=n/e,r=$e(9.5/21/i,Math.tan(so.degToRad(28)),Math.tan(so.degToRad(40)));On.aspect=i,On.fov=so.radToDeg(2*Math.atan(r)),On.updateProjectionMatrix()}function ao(n,e,t){if(!On||(dt.set(n,-e,-t).project(On),dt.z>1||dt.z<-1))return null;let i=Math.max(1,t+dr),r=pe/(2*Math.tan(so.degToRad(On.fov/2))*i);return[(dt.x*.5+.5)*P,(-dt.y*.5+.5)*pe,r]}var hc=0,Ip={};function Mt(n,e){return Ip[n]||(Ip[n]=e())}function vM(){let n=new wt;Q.mineBody=Q.mineBody||new ft({color:3158845,metalness:.85,roughness:.3}),Q.mineLight=Q.mineLight||new ot({color:vt(16722490,2.4),toneMapped:!1}),n.add(new j(Mt("mineS",()=>new ls(.85,1)),Q.mineBody));let e=Mt("mineP",()=>new os(.16,.7,6));for(let r of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,-.7,0]]){let s=new j(e,Q.mineBody);dt.set(...r).normalize(),s.position.copy(dt).multiplyScalar(1.05),s.quaternion.setFromUnitVectors(new L(0,1,0),dt),n.add(s)}let t=new j(Mt("mineL",()=>new Xt(.28,10,8)),Q.mineLight);t.position.set(0,.7,.45),n.add(t);let i=pn(16722490,2.6,.7);return i.position.copy(t.position),n.add(i),n.userData.blink=i,n}function MM(){let n=new wt;Q.cellMat=Q.cellMat||new ot({color:vt(3800968,2.2),toneMapped:!1});let e=new j(Mt("cellO",()=>new oi(.8,0)),Q.cellMat);return e.scale.set(1,1.5,1),n.add(e),n.add(pn(3800968,3.4,.6)),n.userData.spin=e,n}function EM(n){if(n.mesh)return n.mesh;let e;if(n.type==="rock"||n.type==="core"){let t=Bu[Math.abs(Math.round(n.r*977+(n.x||0)*13))%Bu.length];if(e=new j(t,n.type==="core"?Q.core:n.comet?Q.ice=Q.ice||new ft({color:10475775,emissive:2780415,emissiveIntensity:.35,roughness:.25,metalness:.1,flatShading:!0}):n.big?Q.lava:Q.rock),e.scale.setScalar(n.r*(n.type==="core"?.9:1)),n.type==="core"){let i=pn(16761402,n.r*5,.8);e.add(i)}}else n.type==="fighter"?(e=fM(n.elite,n.v|0),e.scale.setScalar(n.elite?1.75:1.5)):n.type==="ring"?e=pM(n.r):n.type==="pow"?(n.pk||(n.pk=Qp()),e=mM(n.pk)):n.type==="mine"?e=vM():n.type==="cell"?e=MM():n.type==="gate"&&(e=gM(n));if(e.userData.o=n,Li.add(e),n.mesh=e,n.type!=="core"&&n.type!=="gate"){let t=new j(Mt("ring",()=>new Ls(.92,1,64)),Q.ringFx.clone());t.material.color=vt(n.type==="ring"?16769354:n.type==="pow"||n.type==="cell"?3800968:n.type==="mine"?16722490:n.type==="fighter"?16731498:16751150,1.4),Li.add(t),n.ringM=t}return e}function Lp(n,e){if(n.mesh)return n.mesh;let t;if(e&&n.kind==="laser")t=new j(Mt("elaser",()=>new as(.12,2.6,4,6)),Q.orange),t.add(pn(16747050,2.2,.7)),t.userData.orient=1;else if(e&&n.kind==="beam")t=new j(Mt("ebeam",()=>new as(.1,3.6,4,6)),Q.purpleGlow),t.add(pn(11824127,2.2,.6)),t.userData.orient=1;else if(e&&n.kind==="missile"){t=new wt;let i=new j(Mt("emis",()=>new Yn(.16,.2,1.4,10)),Q.raptorDark);t.add(i);let r=new j(Mt("emistip",()=>new os(.17,.5,10)),Q.red);r.position.y=.95,t.add(r);let s=pn(16752704,1.6,.9);s.position.y=-1,t.add(s),t.userData.orient=1}else if(e&&n.kind==="plasma")t=new j(Mt("eplasma",()=>new cn(.55,.16,8,24)),Q.green),t.add(pn(3800968,3,.8)),t.userData.spin=1;else if(e&&n.kind==="spore"){Q.spore=Q.spore||new ft({color:10288954,emissive:3836432,emissiveIntensity:.6,roughness:.6}),t=new wt;let i=new j(Mt("spore",()=>new ls(.55,1)),Q.spore);t.add(i);for(let r=0;r<6;r++){let s=new j(Mt("sporek",()=>new os(.14,.5,5)),Q.spore);dt.set(Math.cos(r),Math.sin(r*2.1),Math.sin(r)).normalize(),s.position.copy(dt).multiplyScalar(.6),s.quaternion.setFromUnitVectors(new L(0,1,0),dt),t.add(s)}t.userData.tumble=1}else e&&n.kind==="shard"&&(Q.shard=Q.shard||new ft({color:13155583,emissive:6966527,emissiveIntensity:.7,roughness:.2,metalness:.3,flatShading:!0}),t=new j(Mt("shard",()=>new oi(.45,0)),Q.shard),t.scale.set(1,3,1),t.userData.orient=1);if(t){let i=new j(Mt("ring",()=>new Ls(.92,1,64)),Q.ringFx.clone());return i.material.color=vt(16747050,1.4),Li.add(i),n.ringM=i,Li.add(t),n.mesh=t,t}if(e){Q.orb=Q.orb||new ot({color:vt(16724821,1.15),toneMapped:!1}),t=new j(Mt("eshot",()=>new Xt(.55,14,10)),Q.orb),t.add(pn(16724821,1.9,.35));let i=new j(Mt("ring",()=>new Ls(.92,1,64)),Q.ringFx.clone());i.material.color=vt(16724821,1.4),Li.add(i),n.ringM=i}else n.target?(t=new j(Mt("missile",()=>new as(.14,.9,4,8)),Q.cyan),t.add(pn(2289919,2.2,.9))):t=new j(Mt("bolt",()=>new as(.07,1.6,4,6)),n.mult?Q.yellow:Q.cyan);return t.rotation.x=Math.PI/2,Li.add(t),n.mesh=t,t}function oo(n){n&&(n.userData.f=hc)}function SM(n){if(!Ju)return;hc++;let e=ge===Ws||ge===Sa||ge===Io,t=ge!==Fn&&!e;if(ge===Fn||e)Os+=(0-Os)*.05,Nu=0,On.position.set(Os,10.5,20),On.lookAt(0,-2,-38);else{let c=-(O.y*.5+-1),u=-O.zs;On.position.set(Os,c+10,u+16),On.lookAt(Os*.9,c+8,u-30),yr||On.rotateZ(Nu)}ya>0&&!yr&&(On.position.x+=X(-.35,.35),On.position.y+=X(-.35,.35)),Pp(ge===Fn||e?0:nn%5),fn.blackhole&&fn.blackhole.visible&&(fn.blackhole.userData.disk.rotation.z+=n*.15),fn.station&&fn.station.visible&&(fn.station.rotation.z+=n*.03),ks.rotation.y+=n*.004,ks.rotation.x=.25,ui.rotation.y+=n*.01,ui.children[0].rotation.y+=n*.02;let i=ge===Fn&&Ma==="3d"||ge===Ao||ge===Et||ge===jn||ge===Ea&&ci;if(hn.visible=i&&!(ds>0&&Math.floor(ds*12)%2),ge===Fn)hn.position.set(0,12.6,5),hn.rotation.set(.35,Ie*.6,Math.sin(Ie*.8)*.15),hn.scale.setScalar(.9);else{let c=O.roll>0?(1-O.roll/.6)*Math.PI*2:0;hn.scale.setScalar(.82),hn.position.set(O.x,-O.y,-O.zs),hn.rotation.set(-.05-(O.tz-O.zs)*.03,-O.bank*.25,-O.bank*2.2+c)}for(let c of hn.userData.flames){let u=(c.material.color.r>1.5?1.05:.55)*(1+Math.sin(Ie*50+c.id)*.1+(ge===Et?.12:0));c.scale.set(u,u,1)}{let c=hn.userData.shield.material.uniforms;c.time.value=Ie,c.opacity.value=O.roll>0?.8:Eo>0?.45+Math.sin(Ie*6)*.1:ds>0?.35*(1+Math.sin(Ie*30)):0}w1(n),Fs.visible=ge!==Fn&&i&&tt(14)>0,Fs.position.set(O.x+3.4,-O.y+1.4+Math.sin(Ie*3)*.3,-O.zs+.5),Fs.rotation.z=Ie*2,mr.visible=hn.visible&&ge!==Fn,mr.position.set(O.x,ho+.03,-O.zs);{let c=(_t-O.y)/(_t-yt);mr.scale.set(1.3-c*.5,1-c*.35,1),mr.material.opacity=.5-c*.3}Ec.position.set(hn.position.x,hn.position.y,hn.position.z+2.4),Ec.intensity=i?1.2:0,Hs.material.map.offset.y=(Hs.material.map.offset.y+n*(t?Vn:6)/6)%1,Hs.material.color=vt($&&t?new Ue($.col).getHex():4245759,.55),Hs.position.x=co.position.x=Os*.5;{let c=t&&$&&$.kind==="nebula";if(mt.fog.near=c?4:70,mt.fog.far=c?46:gt+40,c){mt.fog.color.set(460303),ks.material.color.setScalar(.18),ui.visible=!1,Gs.visible=!1;for(let u in fn)fn[u].visible=!1;window.__nebOn=1}else if(window.__nebOn){window.__nebOn=0,ks.material.color.setScalar(1);let u=_o;_o=-1,Pp(u)}}for(let c of Yp)c.visible=t&&$&&$.kind==="trench",c.material.map.offset.y=Ie*Vn/18%1;for(let c of Fe){let u=EM(c);if(oo(u),u.position.set(c.x,-c.y,-c.z),u.visible=c.type==="gate"?c.z>O.zs-1.5:c.z>O.zs-.8,c.type==="rock"||c.type==="core")u.rotation.set(c.ax||0,c.ay||0,0);else if(c.type==="fighter")u.userData.inner.userData.halo&&(u.userData.inner.userData.halo.rotation.z=Ie*3),dt.set(O.x+(c.arrived?0:(c.x-O.x)*.5),-O.y,-O.zs),u.lookAt(dt),u.rotateZ(-(c.bank||0)*1.2+(c.pat===1||c.dive||c.evT>0?c.spin:0));else if(c.type==="ring")u.rotation.z=c.az||0;else if(c.type==="pow")u.userData.spin[0].rotation.y=Ie*2,u.userData.spin[1].rotation.x=Ie*1.5;else if(c.type==="mine")u.rotation.set(Ie*.7+c.ph,Ie*.5,0),u.userData.blink.material.opacity=Math.sin(Ie*(c.armed?18:6)+c.ph)>0?.9:.15;else if(c.type==="cell")u.userData.spin.rotation.y=Ie*2.5;else if(c.type==="gate"&&c.slide){let p=(c.gap[0]+c.gap[2])/2;u.position.x=p-(c.gx0==null?c.gx0=p:c.gx0)}if(c.ringM){oo(c.ringM);let p=$e(1-c.z/70,0,1),g=c.type==="pow"||c.type==="cell",x=Math.hypot(c.x-O.x,c.y-O.y)<(c.r||1)+2.2,m=c.z-O.zs;c.ringM.visible=c.type!=="ring"&&m>-1&&m<30&&(g||x),c.ringM.position.set(c.x,ho+.05,-c.z),c.ringM.rotation.x=-Math.PI/2;let d=(c.r||1)*1.1;c.ringM.scale.set(d,d,1),c.ringM.material.opacity=g?.55:.5+.4*Math.sin(Ie*14)}if(c.type==="ring"&&c.mesh){let p=Math.abs(c.x-O.x),g=p<c.r-.2&&c.z<40;c.mesh.children[1].material=g?Q.green:Q.yellow}}for(let c of gn){let u=Lp(c,!1);oo(u),u.position.set(c.x,-c.y,-c.z),c.target&&(dt.set(c.vx||0,-(c.vy||0),-c.vz).normalize(),u.quaternion.setFromUnitVectors(new L(0,1,0),dt))}for(let c of Xi){let u=Lp(c,!0);if(oo(u),u.position.set(c.x,-c.y,-c.z),u.visible=c.z>O.zs-.8,u.userData.orient&&(dt.set(c.vx,-c.vy,-c.vz).normalize(),u.quaternion.setFromUnitVectors(new L(0,1,0),dt)),u.userData.spin&&(u.rotation.x=Math.PI/2,u.rotation.z=Ie*9),u.userData.tumble&&u.rotation.set(Ie*3,Ie*2,0),c.ringM){oo(c.ringM);let p=$e(1-c.z/60,0,1);c.ringM.visible=c.z>O.zs-1&&c.z<O.zs+30&&Math.hypot(c.x-O.x,c.y-O.y)<2.5,c.ringM.position.set(c.x,ho+.05,-c.z),c.ringM.rotation.x=-Math.PI/2,c.ringM.scale.set(.8,.8,1),c.ringM.material.opacity=.6*p+.2}}if(ve){zn||(zn=yM(),mt.add(zn)),zn.visible=!0,zn.scale.setScalar(1.05),zn.position.set(ve.x,-ve.y,-ve.z),zn.rotation.set(Math.sin(ve.t*.7)*.12,Math.sin(ve.t*.5)*.25,Math.sin(ve.t*.4)*.08);let c=Ti.attributes.position,u=ve.t,p=ve.phase===3?.16:.1,g=ve.variant===1;for(let x=0;x<c.count;x++){let m=cc[x*3],d=cc[x*3+1],v=cc[x*3+2],y=g?1+.32*Math.pow(Math.abs(Math.sin(m*1.1)*Math.sin(d*1.3)*Math.sin(v*.9+u*.6)),.6):1+p*Math.sin(m*.55+u*2.2)*Math.sin(d*.6+u*1.7)+.05*Math.sin(v*1.3+u*4);c.setXYZ(x,m*y,d*y*.9,v*y)}c.needsUpdate=!0,hc%3===0&&Ti.computeVertexNormals(),Q.blob.color.set(ve.variant===1?ve.phase===2?4080214:ve.phase===3?10103910:4927390:ve.phase===2?7307142:ve.phase===3?14239546:3134315),Q.blob.roughness=ve.variant===1?.38:.5,Q.blob.metalness=ve.variant===1?.35:.05,Q.blob.emissiveIntensity=(ve.phase===3?.22+Math.sin(u*8)*.08:ve.phase===2?.03:.07+Math.sin(u*2.5)*.03)*(ve.variant?.5:1),Q.blob.envMapIntensity=ve.variant?.12:.25,Q.blob.clearcoat=ve.variant?.3:.6,zn.userData.tentG.visible=!ve.variant,ve.tent&&zn.userData.tent.forEach((x,m)=>{let d=ve.tent[m];x.forEach((v,y)=>{let b=d.pts[y];b&&v.position.set(b[0],-b[1],-b[2]),v.material=d.state===1||d.state===2?Q.tentacleHot:Q.tentacle})});for(let x of zn.userData.pupils){let m=x.position.x>0?1:-1;x.position.set(m*3+$e((O.x-ve.x)*.05,-.6,.6),2+$e((ve.y-O.y)*.05,-.6,.6),8.4)}if(ve.variant){zn.visible=!1,Si||(Si=xM(),mt.add(Si));let x=Si.userData,m=ve.t;Si.visible=!0,Si.position.set(ve.x,-ve.y,-ve.z),Si.rotation.set(Math.sin(m*.5)*.15,m*.25,0),x.orbit.rotation.y=m*(ve.phase===3?1.6:.8),x.r1.rotation.z=m*.9,x.r2.rotation.x=m*.7,x.crown.rotation.y=-m*.6,x.heart.scale.setScalar(1+Math.sin(m*(ve.phase===3?9:4))*.15),x.heart.visible=ve.phase!==2,x.core.material.emissiveIntensity=ve.phase===3?.55:.3}else Si&&(Si.visible=!1)}else zn&&(zn.visible=!1,zn.userData.tentG.visible=!1),Si&&(Si.visible=!1);let r=hs.attributes.position.array,s=hs.attributes.color.array,a=0,o=new Ue;for(let c of Ri){if(a>=zu)break;let u=1-c.t/c.life;r[a*3]=c.x,r[a*3+1]=-c.y,r[a*3+2]=-c.z,o.set(c.col).multiplyScalar(2.2*u),s[a*3]=o.r,s[a*3+1]=o.g,s[a*3+2]=o.b,a++}hs.setDrawRange(0,a),hs.attributes.position.needsUpdate=!0,hs.attributes.color.needsUpdate=!0;let l=Bs.geometry.attributes.position.array,h=t&&ge!==jn?Vn*1.4:8,f=t?2+Vn*.12:.6;Bs.userData.p.forEach((c,u)=>{ge!==jn&&(c[2]-=h*n),c[2]<-dr+1&&(c[2]+=gt+dr,c[0]=X(-40,40),c[1]=X(-40,40),Math.abs(c[0])<9&&Math.abs(c[1])<12&&(c[0]+=18*Math.sign(c[0]||1))),l.set([c[0],-c[1],-c[2],c[0],-c[1],-(c[2]+f)],u*6)}),Bs.geometry.attributes.position.needsUpdate=!0,pa.intensity=Math.max(0,pa.intensity-n*160);for(let c=Li.children.length-1;c>=0;c--){let u=Li.children[c];u.userData.f!==hc&&Li.remove(u)}pr.render(n)}function bM(n,e,t,i){pa.position.set(n,-e,-t),pa.intensity=i?260:120}function ee(n,e,t,i,r,s,a,o,l){if(R.globalAlpha=o==null?1:o,R.font=`${a||"bold"} ${i}px ${Du}`,R.textAlign=s||"center",R.textBaseline="middle",l){let h=R.measureText(n).width;h>l&&(i=Math.max(i*.62,i*l/h),R.font=`${a||"bold"} ${i}px ${Du}`)}R.lineJoin="round",R.strokeStyle="rgba(0,0,0,.75)",R.lineWidth=Math.max(1.5,i*.2),R.strokeText(n,e,t,l||void 0),R.fillStyle=r,R.fillText(n,e,t,l||void 0),R.globalAlpha=1}function Vs(n,e,t,i,r){R.save(),R.shadowColor=r,R.shadowBlur=i*.6,ee(n,e,t,i,r),R.restore(),ee(n,e,t,i,"#fff","center","bold",.85)}function ma(n,e,t){R.font=`${t}px ${Du}`;let i=/[　-鿿＀-￯]/.test(n),r=i?[...n]:n.split(" "),s=[],a="";for(let o of r){let l=a?i?a+o:a+" "+o:o;R.measureText(l).width>e&&a?(s.push(a),a=o):a=l}return a&&s.push(a),s}var mn=[];function kn(n,e,t,i,r,s){let a=s||_*62,o=_*11.5;R.save(),R.strokeStyle=i,R.lineWidth=2.5*Ut,R.shadowColor=i,R.shadowBlur=_*3,R.fillStyle="rgba(10,14,30,.75)",R.beginPath(),R.roundRect(e-a/2,t-o/2,a,o,o/2),R.fill(),R.stroke(),R.restore(),ee(ie(n),e,t+1,_*4.6,"#fff"),mn.push({id:r,x:e-a/2,y:t-o/2,w:a,h:o})}var rc=["GLORBAX","VORMULH","KRAAZ-TUL","MOGGRATH","XILTHOR","ZUBBAROTH","NYARGH","QUOLLOTH","BRAKKUS","OOZMAR","THRAXIL","GURGANTH","VELLMOOR","SKRIVAX","MALGOTH","YTHRUZ","KORVALAX","DRAUGMOR","ZEPHRAAL","AZATHUL"],Ru=["CINTUR\xD3N DE ORI\xD3N","NEBULOSA CARMES\xCD","ABISMO DE CASIOPEA","FRONTERA DE ANDR\xD3MEDA","CORAZ\xD3N DE LA V\xCDA L\xC1CTEA","MAR DE SIRIO","FORJA DE VEGA","RUINAS DE ALTAIR"],TM=[""," II"," III"," IV"," V"," VI"," VII"," VIII"," IX"," X"],Zp=n=>{var e;return ie(Ru[n%Ru.length])+((e=TM[Math.floor(n/Ru.length)])!=null?e:" +")};function Pc(n){let e=Math.floor(n/5),t=n%5;if(e%2===1){let r=e-1>>1,s=90+6*r,a=28+2*r,o=7+r,l=150+6*r,h=e===1?"VORMULH":rc[(e+3)%rc.length];return t===0?{name:"Campo de minas",goal:()=>Ce("Cruza el campo minado: {0} s",s),kind:"mines",time:s,col:B.red,sec:e}:t===1?{name:"Lluvia de cometas",goal:()=>Ce("Recoge {0} celdas de energ\xEDa",a),kind:"cells",need:a,total:a+14,col:B.grn,sec:e}:t===2?{name:"Caza del interceptor",goal:()=>Ce("Derriba {0} interceptores en {1} s",o,l),kind:"hunt",need:o,time:l,col:B.pur,sec:e}:t===3?{name:"Nebulosa oscura",goal:()=>Ce("Sobrevive a ciegas: {0} s",s),kind:"nebula",time:s,col:B.cyan,sec:e}:{name:Ce("{0} colosal",h),boss:h,goal:()=>ie("Derrota al Tit\xE1n de cristal"),kind:"boss",variant:1,col:B.pur,sec:e}}if(t===0){let r=80+e*10;return{name:"Campo de asteroides",goal:()=>Ce("Llega a la baliza: {0} s",r),kind:"rocks",time:r,col:B.cyan,sec:e}}if(t===1){let r=30+2*e,s=42+2*e;return{name:"Anillos de salto",goal:()=>Ce("Cruza {0} anillos por el centro",r),kind:"rings",need:r,total:s,col:B.yel,sec:e}}if(t===2){let r=40+4*e;return{name:"Escuadr\xF3n en picado",goal:()=>Ce("Derriba {0} cazas",r),kind:"squad",need:r,col:B.mag,sec:e}}if(t===3){let r=75+6*e;return{name:"La trinchera",goal:()=>ie("Cruza la trinchera sin chocar"),kind:"trench",len:r,col:B.grn,sec:e}}let i=rc[e%rc.length];return{name:Ce("{0} colosal",i),boss:i,goal:()=>ie("Derrota al Tit\xE1n"),kind:"boss",col:B.grn,sec:e}}var Gn=Ji.get("h3d",{stars:[],best:[]});Array.isArray(Gn.stars)||(Gn.stars=[]);Array.isArray(Gn.best)||(Gn.best=[]);var wM=10,vo=100,Sc=150,Ku="2,50 \u20AC",Ic=n=>Math.floor(n/10),Mo=n=>n<wM||n<vo&&(xe.p.pass3||(xe.p.sec3||[]).includes(Ic(n)));function AM(n){return Co({crys:Sc})?(xe.p.sec3=(xe.p.sec3||[]).concat([n]),xn(),!0):!1}var Jp=()=>{let n=0;for(;n<vo&&Gn.stars[n]>0;)n++;return n},Ai=Math.floor(Jp()/5),fo=0,Fn=0,Ao=1,Et=2,Ea=3,jn=4,ge=Fn,nn=0,$=null,Ie=0,Ft=0,di=3,ds=0,ci=!1,Hu="",$p=0,O={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},Fe=[],gn=[],Xi=[],Ri=[],RM=[],_r=[],_n=[],ei=!1,po=0,Cu=0,wn=0,Vn=34,Gi=()=>null;var CM=()=>null,Ci={},uc={atk:1,spd:1},Dp=0,gr=1,wi=1,bc=0,ga=3,Eo=0,So=!1,Tc=0,fc=0,dc=0,pc=0,Di=0,pi=0,mo=0,xa=0,vr=0,kt=0,fi=0,Pt=0,ve=null,PM=0,ya=0,_a=0,wc=!1,qi=!1,go=Ji.get("h3dfree",0),Np=["rocks","rings","mines","squad","cells","nebula","hunt","trench"];function Kp(n){let e=Np[n%Np.length],t=Pc(e==="rocks"?0:e==="rings"?1:e==="squad"?2:e==="trench"?3:e==="mines"?5:e==="cells"?6:e==="hunt"?7:8);return Object.assign({},t,{free:!0,kind:e,sec:Math.floor(n/2),phase:n,time:1e9,need:1e9,total:1e9,len:1e9,name:"Modo libre",goal:()=>ie("Aguanta todo lo que puedas")})}function ua(n){if(qi=n<0,!(!qi&&!Mo(n))){qi&&(n=0),nn=n,$=qi?Kp(0):Pc(n),oc=1234+n*977,fo=0,hn&&Mc(),ge=Ao,Ie=0,Ft=0,window.__h3dRefresh(),bc=lf.reduce((e,t)=>e+(t|0),0),gr=Math.pow((1+.5*tt(6))/(1-.1*tt(0))*(1+.6*Math.min(1,tt(7))+.3*(tt(7)>=2))*(1+.3*tt(8))*(1+.25*tt(9)+.25*tt(14)),.6),wi=1+Math.min(.9,bc*.035);{let e=$.sec,t=Po(xe.p.shipSel);gr*=1+.15*e,wi=Math.min(2.4,wi*(1+.12*e)),uc={atk:t.v[0]/1e3,spd:t.v[2]/300},ga=3+tt(10)+Math.max(0,Math.floor((t.v[3]-1500)/600)),Dp=Math.max(0,(t.v[1]-800)/120)}di=ga,Eo=[0,4,7,10][tt(1)]+Dp,So=tt(12)>0,Tc=0,fc=0,dc=2,pc=0,Di=0,ds=0,ci=!1,O={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},pi=tt(15)>0?1:0,mo=0,xa=0,vr=0,Fe=[],gn=[],Xi=[],Ri=[],_r=[],_n=[],ei=!1,kt=0,fi=0,Pt=0,ve=null,wn=.6,Vn=Math.min(58,34*(1+.05*$.sec)),ya=0,$.kind==="boss"&&(ve={variant:$.variant||0,x:0,y:-2,z:105,hp:Math.round(($.variant?640:560)*gr),max:Math.round(($.variant?640:560)*gr),phase:1,t:0,cores:[],fireT:2})}}var IM={shield:3800968,cred:16765498,bomb:16731486,slow:11824127,triple:2289919};function Qp(){let n=xt()*100;return n<30?"shield":n<58?"cred":n<72?"bomb":n<86?"slow":"triple"}function LM(n){let e=n.pk;if(Ft+=150,bt(760,.15,"sine",.06,1500),e==="cred"){let t=50+10*($.sec|0);Pi("cr",t),Di=Di|0,yn(Ce("+{0} cr\xE9ditos",t),n.x,n.y,0,B.yel)}else e==="bomb"?(pi=Math.min(3,pi+1),yn(ie("+1 BOMBA"),n.x,n.y,0,B.red)):e==="slow"?(xa=5,yn(ie("C\xC1MARA LENTA"),n.x,n.y,0,B.pur)):e==="triple"&&(vr=8,yn(ie("TRIPLE DISPARO"),n.x,n.y,0,B.cyan))}function jp(){if(!(pi<=0||ge!==Et)){pi--,_a=.5,ya=.4,Wi(.35),bt(90,.6,"sawtooth",.08,40);for(let n of Fe)!n.dead&&n.z<gt&&n.z>O.zs-2&&(n.type==="rock"||n.type==="fighter"||n.type==="mine")&&(n.hp=0,Qu(n,1,1));for(let n of Xi)n.done=n.dead=!0;Xi=[],ve&&em(Math.round(ve.max*.08)),yn(ie("\xA1BOMBA!"),O.x,O.y-3,0,B.org)}}function yn(n,e,t,i,r){_r.push({s:n,x:e,y:t,z:i,col:r,t:0})}function Ni(n,e,t,i,r){bM(n,e,t,(r||22)>40);for(let s=0;s<(r||22);s++)Ri.push({x:n,y:e,z:t,vx:X(-9,9),vy:X(-9,9),vz:X(-14,10),t:0,life:X(.5,1.1),col:i})}var Pu="";function mc(n){if(!(ds>0||O.roll>0||Eo>0)){if(n&&(Pu=n),So){So=!1,Tc=[0,40,30,20][tt(12)],ds=.6,yn(ie("\xA1ABSORBIDO!"),O.x,O.y-2,0,B.cyan),bt(900,.2,"sine",.05,300);return}di--,ds=1.3,ya=.35,_a=.25,Wi(.22),bt(140,.3,"sawtooth",.07,50),yn(ie("\xA1IMPACTO!"),O.x,O.y-2,0,B.red),di<=0&&(Ni(O.x,O.y,0,B.cyan,70),Ni(O.x,O.y,0,B.org,50),Ii(!1,ie("\xA1Sin escudos!")+(Pu?" \xB7 "+Ce("te alcanz\xF3: {0}",ie(Pu)):"")))}}function Ii(n,e){if(ge!==Et)return;if(Ft=Math.round(Ft),ci=n,Hu=e||"",ge=Ea,$p=0,qi){ci=!1,Di=Math.round(Math.min(400,Ft/400)),Ci={},Pi("cr",Di*10),xr="",Sr(Math.min(200,Math.round(Ft/600))+fo),xn(),wc=Ft>go,wc&&(go=Ft,Ji.set("h3dfree",go));return}let t=Math.min(3,Math.max(1,di)),i=!(Gn.stars[nn]>0);if(Di=Math.round((n?8+4*t+(i?15:0):2)*(1+.2*$.sec)*1.2),Ci={},Pi("cr",Di*10),n&&$.kind==="boss"?(Pi("nuc",2+$.sec),Pi("frag",1+Math.floor($.sec/2)),Ci={nuc:2+$.sec,frag:1+Math.floor($.sec/2)},i&&(Pi("plan",1),Ci.lic=1),fo+=80):n&&Math.random()<.35&&(Pi("nuc",1),Ci={nuc:1}),xr="",Sr((n?60+6*nn+(i?30:0):8)+fo),xn(),n){let r=t;Ft+=di*500,Gn.stars[nn]=Math.max(Gn.stars[nn]||0,r),Gn.best[nn]=Math.max(Gn.best[nn]||0,Ft),Ji.set("h3d",Gn),bt(523,.12,"square",.06),setTimeout(()=>bt(659,.12,"square",.06),120),setTimeout(()=>bt(784,.25,"square",.06),240)}}function DM(){if(!$)return 0;let n=$.kind;return n==="rocks"||n==="mines"||n==="nebula"?Ie/$.time:n==="rings"||n==="cells"||n==="trench"?Pt/($.total||$.len||1):n==="squad"||n==="hunt"?kt/$.need:n==="boss"&&ve?1-ve.hp/ve.max:0}function NM(){if(!$||$.kind==="boss"||$.free)return!1;let n=Math.min(2,Math.floor(DM()*3));if(n>($.wave||0)){$.wave=n,$.calm=Ie+3,$.bannerT=Ie+2.6,bt(660,.2,"square",.05,990);for(let e=0;e<2;e++)Fe.push({type:"pow",yset:1,x:X(-be*.6,be*.6),y:X(yt+2,_t-1),z:gt+e*25,r:1.2,ax:0,ay:0})}return Ie<($.calm||0)}function UM(n){var t;if(qi&&ge===Et){let i=Math.floor(Ie/25);i!==$.phase&&($=Kp(i),Vn=Math.min(64,34*(1+.05*$.sec)),wi=Math.min(2.6,wi*1.05),gr*=1.05,$.bannerT=Ie+2.6,$.wave=-1,Pt=0,kt=0,fi=0,bt(660,.2,"square",.05,990))}if(wn-=n,wn>0)return;if(NM()){wn=.3;return}let e=$.kind;if(e==="rocks"){let i=xt()<.35,r=i?X(2.2,3):X(1,1.7),s=xt()<.55,a=X(-be,be),o=X(yt,_t),l=gt/Vn,h=s?X(-14,14):0,f=s?-X(10,22):0;if(Fe.push({type:"rock",yset:1,x:a+h,y:o+f,z:gt,r,hp:i?3:1,big:i,hot:s&&xt()<.5,m:Gi(r),ax:X(0,6),ay:X(0,6),sx:X(-3,3),sy:X(-3,3),vx:-h/l,vy:-f/l,curve:X(-1.5,1.5)}),xt()<.2*wi){let c=-X(8,16);Fe.push({type:"rock",yset:1,hot:!0,x:O.x+X(-1,1),y:O.y+c,z:gt,r:1.3,hp:1,m:Gi(1.3),ax:0,ay:0,sx:3,sy:2,vx:0,vy:-c/l})}xt()<.08*(1+.5*tt(3))&&Fe.push({type:"pow",yset:1,x:X(-be*.8,be*.8),y:X(yt+1,_t-.5),z:gt,r:1.2,ax:0,ay:0}),wn=X(.13,.3)*(1-Math.min(.45,Ie/$.time*.5))*($.sec===0?1.9:1.3)/wi,Ie>6&&Ie-($.lastF||0)>11&&!Fe.some(c=>c.type==="fighter")&&($.lastF=Ie,ha(bc>=18?4:3,0,30,50))}else if(e==="rings")if(Pt<$.total){let i=Fe.filter(c=>c.type==="ring").pop(),r=i?i.x:0,s=i?i.y:0,a=Pt*.7+($.ringPh=(t=$.ringPh)!=null?t:X(0,6)),o=xt()<.25,l=$e((yt+_t)/2+Math.sin(a*.9)*(_t-yt)*.38+(o?X(-5,5):X(-2,2)),yt+1.5,_t-1),h=$e(Math.cos(a*.6)*be*.7+(o?X(-5,5):X(-1.5,1.5)),-be*.85,be*.85),f=Pt>4&&xt()<.4;Fe.push({type:"ring",yset:1,x:h,y:l,z:gt,r:2.7,m:CM(2.7),az:0,vx:f?X(-2.2,2.2):0,vy:f?X(-1.8,1.8):0,orb:Pt>8&&xt()<.3?X(1.5,2.5):0,cx0:h,cy0:l}),(Pt===2||Pt===9)&&!Fe.some(c=>c.elite)&&Up(),Pt%6===4&&Fe.filter(c=>c.type==="fighter").length<3&&ha(3,Pt%2,30,52),Pt++,wn=1.45;for(let c=0;c<2;c++)Fe.push({type:"rock",x:X(-be,be),y:X(-An,An),z:gt+X(10,40),r:1.2,hp:1,m:Gi(1.2),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0})}else Fe.some(i=>i.type==="ring")?wn=.5:Ii(fi>=$.need,fi>=$.need?"":Ce("ANILLOS {0}/{1}",fi,$.need)+" \xB7 "+Ce("Te faltaron {0} anillos: pasa por el centro",$.need-fi));else if(e==="squad"){if(Fe.filter(i=>i.type==="fighter").length<6&&Pt<$.need+20){let r=X(-4,4),s=X(-8,2),a=Pt%3;ha(5,a),Pt+=5,wn=4.5}else wn=.5;xt()<.3&&Fe.push({type:"rock",x:X(-be,be),y:X(-An,An),z:gt,r:1,hp:1,m:Gi(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0})}else if(e==="trench")if(Pt<$.len){let i=Pt%6,r=X(-be*.6,be*.6),s=X(-An*.6,An*.6),a,o=[3.9,3.5,4.3,3.7,3.4,4.5][i],l=[3.8,3.4,4.2,3.6,3.3,4.4][(i+2)%6],h=X(yt+l,_t+.4-l*.6);a=[r-o,h-l,r+o,h+l],Fe.push({type:"gate",x:0,y:0,z:gt,gap:a,slide:Pt>14&&i===5?X(-3,3):0,ph:X(0,6)}),Pt++,wn=Math.max(.75,1.25-Pt*.015),Pt%5===3&&!Fe.some(f=>f.type==="fighter")&&ha(Pt>15?3:2,0,30,52),Pt%4===2&&Fe.push({type:"pow",x:(a[0]+a[2])/2*.5,y:(a[1]+a[3])/2,z:gt+6,r:1.2,ax:0,ay:0})}else Fe.some(i=>i.type==="gate")?wn=.5:Ii(!0);else if(e==="mines"){let i=xt()<.3,r=i?3+Math.floor(xt()*3):1,s=X(-be,be),a=X(yt+1,_t-.5),o=xt()<.5;for(let l=0;l<r;l++)Fe.push({type:"mine",yset:1,x:$e(s+(o?(l-(r-1)/2)*3:0),-be,be),y:$e(a+(o?0:(l-(r-1)/2)*2.6),yt,_t),z:gt+l*(o?0:2),r:1.1,hp:1,ph:X(0,6),hunter:xt()<.35});xt()<.06*(1+.5*tt(3))&&Fe.push({type:"pow",yset:1,x:X(-be*.8,be*.8),y:X(yt+1,_t-.5),z:gt,r:1.2,ax:0,ay:0}),wn=X(.28,.5)*(1-Math.min(.35,Ie/90))/wi}else if(e==="cells"){Pt<$.total&&Ie-($.lastCell||0)>1.6&&($.lastCell=Ie,Pt++,Fe.push({type:"cell",yset:1,x:X(-be*.85,be*.85),y:X(yt+1,_t-.3),z:gt,r:1,ax:0,ay:0}));let i=xt()<.5?1:-1,r=gt/Vn,s=i*X(16,24),a=-X(6,16),o=X(-be,be),l=X(yt,_t);Ie>5&&Ie-($.lastF||0)>13&&!Fe.some(h=>h.type==="fighter")&&($.lastF=Ie,ha(3,1,30,50)),Fe.push({type:"rock",comet:!0,yset:1,hot:!0,x:o+s,y:l+a,z:gt,r:X(.9,1.5),hp:1,m:Gi(1.2),ax:X(0,6),ay:X(0,6),sx:4,sy:3,vx:-s/r*1.1,vy:-a/r}),wn=X(.22,.4)/wi,Pt>=$.total&&!Fe.some(h=>h.type==="cell")&&Ii(kt>=$.need,kt>=$.need?"":Ce("CELDAS {0}/{1}",kt,$.need)+" \xB7 "+Ce("Te faltaron {0} celdas de energ\xEDa",$.need-kt))}else if(e==="hunt"){Fe.filter(i=>i.elite).length<(Ie>30?2:1)&&kt+Fe.filter(i=>i.elite).length<$.need+2&&Up();for(let i of Fe)i.elite&&!i.dead&&i.z<gt-10&&i.z>30&&xt()<.025&&Fe.push({type:"mine",yset:1,x:i.x,y:$e(i.y,yt,_t),z:i.z,r:1.1,hp:1,ph:X(0,6),hunter:!1});xt()<.25&&Fe.push({type:"rock",x:X(-be,be),y:X(-An,An),z:gt,r:1,hp:1,m:Gi(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),xt()<.04*(1+.5*tt(3))&&Fe.push({type:"pow",yset:1,x:X(-be*.7,be*.7),y:X(yt+1,_t-.5),z:gt,r:1.2,ax:0,ay:0}),wn=X(.3,.6)}else if(e==="nebula"){let i=xt();if(i<.62){let r=X(1,2);Fe.push({type:"rock",yset:1,x:X(-be,be),y:X(yt,_t),z:gt,r,hp:r>1.6?2:1,m:Gi(r),ax:X(0,6),ay:X(0,6),sx:X(-2,2),sy:X(-2,2),vx:X(-1.5,1.5),vy:0})}else if(i<.8)Fe.push({type:"mine",yset:1,x:X(-be,be),y:X(yt+1,_t-.5),z:gt,r:1.1,hp:1,ph:X(0,6),hunter:!1});else if(i<.86&&Ie-($.lastGate||-9)>3){$.lastGate=Ie;let r=4.2,s=4,a=X(-be*.5,be*.5),o=X(yt+s,_t+.4-s*.6);Fe.push({type:"gate",x:0,y:0,z:gt,gap:[a-r,o-s,a+r,o+s],slide:0,ph:0})}xt()<.05*(1+.5*tt(3))&&Fe.push({type:"pow",yset:1,x:X(-be*.7,be*.7),y:X(yt+1,_t-.5),z:gt,r:1.2,ax:0,ay:0}),wn=X(.25,.45)/wi}else e==="boss"&&(ve&&!Fe.some(i=>i.type==="fighter")&&Ie>3&&Ie-(ve.lastAdd||0)>7&&(ve.lastAdd=Ie,ha(ve.phase===3?4:3,1,26,44)),xt()<.35&&Fe.push({type:"rock",x:X(-be,be),y:X(-An,An),z:gt,r:1.1,hp:1,m:Gi(1.1),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0}),xt()<.05*(1+.5*tt(3))&&Fe.push({type:"pow",x:X(-be*.7,be*.7),y:X(-An*.7,An*.7),z:gt,r:1.2,ax:0,ay:0}),wn=X(.5,.9))}function ha(n,e,t,i){let r=[...Array(n).keys()].sort(()=>xt()-.5);for(let s=0;s<n;s++){let a=s-(n-1)/2,o=s%2?1:-1,l=(s+Math.floor(xt()*5))%5,h=(r[s]+.5)/n;Fe.push({type:"fighter",pat:l,x:o*(be+6+X(0,6)),y:-X(2,7),z:gt+s*18+X(0,12)+(e===1?Math.abs(a)*6:0),bx:$e(-be+1+h*(2*be-2)+X(-1,1),-be+1,be-1),by:X(yt+1,_t-1),r:2.4,hp:3,m:null,v:Math.floor(xt()*10),hold:X(t||30,i||55)*1.5,t:0,fireT:X(.8,2.4),dive:0,ph:s*1.3+X(0,2),diveAt:X(10,16),ax:0,ay:0,az:0,spin:0,pitch:0})}}function Up(){Fe.push({type:"fighter",elite:!0,pat:5,x:X(-3,3),y:-12,z:gt+20,bx:0,by:-3,r:2.6,hp:$&&$.kind==="hunt"?16:8,m:null,hold:60,t:0,fireT:2.5,dive:0,ph:X(0,6),diveAt:999,ax:0,ay:0,az:0,spin:0,pitch:0})}var OM=["laser","laser","laser","missile","plasma"];function Kn(n,e,t,i,r,s,a){let o=Math.max(1,(t-O.zs)/s);a=a||"orb",Xi.push({x:n,y:e,z:t,vx:(i-n)/o,vy:(r-e)/o,vz:-s,kind:a,r:a==="laser"||a==="beam"?.45:a==="missile"||a==="shard"?.6:.7,hp:a==="missile"?1:0,t:0})}function FM(n){let e=n;ge===Et&&xa>0&&(xa-=n,n*=.5),ge===Et&&vr>0&&(vr-=e),ge===Et&&tt(15)>0&&pi<1&&(mo+=e,mo>=[0,90,70,50][tt(15)]&&(mo=0,pi=1,yn(ie("\xA1BOMBA LISTA!"),O.x,O.y-2,0,B.org))),Ie+=n,PM+=n,ge===Ao&&Ie>2.4&&(ge=Et,Ie=0);for(let s of RM)s[2]-=n*(ge===Et?Vn*1.6:12),s[2]<-dr+1&&(s[2]+=gt+dr,s[0]=X(-60,60),s[1]=X(-80,80));let t=O.tx-O.x,i=O.ty-O.y,r=1-Math.exp(-e*14*(1+.12*tt(4))*uc.spd);O.x+=t*r,O.y+=i*r,O.zs+=(O.tz-O.zs)*r,O.bank+=(-t*.12-O.bank)*r,O.x=$e(O.x,-be,be),O.y=$e(O.y,yt,_t),O.zs=$e(O.zs,Mr,xo);for(let s of Fe)s._sq||(s._sq=1,s.type==="pow"&&!s.pk&&(s.pk=Qp()),s.type!=="gate"&&s.type!=="fighter"&&!s.yset&&(s.y=yt+1+(s.y+An)/(2*An)*(_t-yt-1.5)),s.hp&&(s.hp=Math.max(1,Math.round(s.hp*gr)))),s.type==="fighter"?s.y=$e(s.y,yt-2,_t):(s.type==="pow"||s.type==="ring")&&!s.crossed&&(s.y=$e(s.y,yt,_t));Os+=(O.x*.9-Os)*(1-Math.exp(-n*5)),Cp+=(O.y*.3-4.5-Cp)*(1-Math.exp(-n*5)),Nu=yr?0:O.bank*.25,O.roll>0&&(O.roll-=n),O.rollCd>0&&(O.rollCd-=n),ds>0&&(ds-=n),ya>0&&(ya-=n),_a>0&&(_a-=n);for(let s of Ri)s.t+=n,s.x+=s.vx*n,s.y+=s.vy*n,s.z+=(s.vz-Vn*.5)*n;Ri=Ri.filter(s=>s.t<s.life);for(let s of _r)s.t+=n;if(_r=_r.filter(s=>s.t<1.1),ge===Et){if(UM(n),Eo>0&&(Eo-=n),!So&&tt(12)>0&&(Tc-=n,Tc<=0&&(So=!0)),tt(11)>0&&di<ga&&(fc+=n,fc>=[0,60,45,30][tt(11)]&&(fc=0,di++,yn(ie("+1 ESCUDO"),O.x,O.y-2,0,B.grn))),Cu-=n,Cu<=0&&!ei){Cu=.16*(1-.1*tt(0));let s=tt(8),a=O.x,o=O.y;gn.push({x:a-.9,y:o,z:O.zs+1.5,vz:120,pierce:s},{x:a+.9,y:o,z:O.zs+1.5,vz:120,pierce:s}),tt(7)>=1&&gn.push({x:a-2.3,y:o,z:O.zs+1,vz:120,vx:-3,pierce:s},{x:a+2.3,y:o,z:O.zs+1,vz:120,vx:3,pierce:s}),tt(7)>=2&&gn.push({x:a,y:o-.4,z:O.zs+2,vz:125,pierce:s}),vr>0&&gn.push({x:a,y:o,z:O.zs+2,vz:125,vx:-9,pierce:s,mult:1},{x:a,y:o,z:O.zs+2,vz:125,vx:9,pierce:s,mult:1},{x:a,y:o-.6,z:O.zs+2,vz:130,pierce:s+1,mult:1}),bt(880,.04,"square",.012,600)}if(tt(9)>0&&(dc-=n,dc<=0)){dc=[0,6,4.5,3][tt(9)];let s=null,a=1e9;for(let o of Fe)if((o.type==="fighter"||o.type==="rock"||o.type==="core")&&o.z>8&&o.z<110){let l=Math.hypot(o.x-O.x,o.y-O.y)+o.z*.1;l<a&&(a=l,s=o)}!s&&ve&&ve.phase!==2&&(s=ve),s&&(gn.push({x:O.x,y:O.y,z:O.zs+1,vx:X(-12,12),vy:-14,vz:25,target:s,mult:1}),bt(420,.2,"sawtooth",.03,900))}if(tt(14)>0&&(pc-=n,pc<=0&&(pc=.5/tt(14),gn.push({x:O.x+3.4,y:O.y-1.4,z:O.zs+1,vz:115}))),tt(2)>0)for(let s of Fe)s.type==="pow"&&s.z<45&&(s.x+=(O.x-s.x)*n*.9*tt(2),s.y+=(O.y-s.y)*n*.9*tt(2));if(ei&&(po-=n,po<=0&&_n.length<8)){po=.14;let s=null,a=1e9;for(let o of Fe)if((o.type==="fighter"||o.type==="rock"||o.type==="core"||o.type==="bossbody")&&o.z>O.zs+4&&o.z<110&&!_n.includes(o)){let l=Math.hypot(o.x-O.x,o.y-O.y)+o.z*.05;l<a&&(a=l,s=o)}ve&&ve.phase!==2&&!_n.some(o=>o===ve)&&ve.z<110&&Math.hypot(ve.x-O.x,ve.y-O.y)+ve.z*.05<a&&(s=ve),s&&(_n.push(s),bt(1200+_n.length*90,.05,"sine",.04))}for(let s of gn){if(s.target){let a=s.target;if(a.dead)s.target=null;else{let o=a.x-s.x,l=a.y-s.y,h=a.z-s.z,f=Math.hypot(o,l,h)||1;s.vx+=(o/f*90-(s.vx||0))*Math.min(1,n*6),s.vy+=(l/f*90-(s.vy||0))*Math.min(1,n*6),s.vz+=(h/f*90-s.vz)*Math.min(1,n*6)}}s.x+=(s.vx||0)*n,s.y+=(s.vy||0)*n,s.z+=s.vz*n}for(let s of Fe)if(s.type==="fighter"){s.t+=n;let a=s.x,o=s.y,l=s.z;if(!s.arrived&&!s.dive){s.z-=Vn*1.25*n;let u=Math.min(1,n*1.1);s.x+=(s.bx-s.x)*u,s.y+=(s.by-s.y)*u,s.z<=O.zs+s.hold+6&&(s.arrived=1,s.at=0,s.wa=X(4,9),s.wf=X(.9,1.7),s.wz=X(3,7))}else if(s.dive)s.z-=Vn*1.6*n,s.x+=(O.x-s.x)*n*1.2,s.y+=(O.y-s.y)*Math.min(1,n*2),s.spin+=n*6;else{s.at+=n,s.bx+=(O.x-s.bx)*n*.08,s.bx=$e(s.bx,-be+1,be-1);let u=s.at,p=O.zs+s.hold,g,x,m,d;switch(s.pat){case 1:d=u*2+s.ph,g=s.bx+Math.cos(d)*5.5,x=-5+Math.sin(d)*5,m=p+Math.sin(u*.6+s.ph)*4,s.spin=d;break;case 2:d=u*1.3+s.ph,g=s.bx+Math.sin(u*.7)*5,x=-5-Math.sin(d)*5.5,m=p+Math.cos(d)*10,s.pitch=d;break;case 3:d=u*1.1+s.ph,g=$e(O.x+Math.cos(d)*be*.85,-be-1,be+1),x=-5+Math.sin(u*1.4+s.ph)*5.5,m=p+Math.sin(d)*9;break;case 4:d=u*.9+s.ph,g=Math.sin(d)*(be+.5),x=-5+Math.cos(u*1.8)*5.5,m=p+Math.cos(d)*8;break;default:g=$e(s.bx+Math.sin(u*s.wf+s.ph)*s.wa,-be-1,be+1),x=-5+Math.sin(u*1.3+s.ph)*5,m=p+Math.sin(u*.8+s.ph*1.7)*s.wz*1.5;case 5:d=u*.45+s.ph,g=$e(O.x*.4+Math.sin(u*1.7+s.ph)*(be-1),-be,be),x=-5+Math.cos(u*1.3)*5.5,m=O.zs+30+(Math.sin(d)*.5+.5)*70,s.spin=Math.sin(u*2.5)*2.2;break}if(!s.evT||s.evT<=0){for(let y of gn)if(!y.target&&y.z<s.z&&s.z-y.z<22&&Math.abs(y.x-s.x)<2.6&&Math.abs(y.y-s.y)<3){s.evx=(s.x>=y.x?1:-1)*X(5,8),s.evy=(s.y>=y.y?1:-1)*X(2,4),s.evT=X(.5,.9);break}}s.evT>0&&(s.evT-=n,g+=s.evx,x+=s.evy,s.spin+=n*5*Math.sign(s.evx));let v=Math.min(1,n*3.5);s.x+=(g-s.x)*v,s.y+=($e(x,yt-1,_t)-s.y)*v,s.z+=(m-s.z)*v,s.at>s.diveAt&&(s.dive=1,Kn(s.x,s.y,s.z,O.x,O.y,34)),s.elite&&s.at>26&&(s.diveAt=0)}if(!s.dive&&s.z<140&&s.z>O.zs+6&&(s.fireT-=n,s.fireT<=0&&(s.fireT=X(.85,1.6)*(s.elite?.7:1),s.burst=s.elite?4:3,s.burstT=0),s.burst>0&&(s.burstT-=n,s.burstT<=0))){s.burstT=.16,s.burst--;{let u=s.elite?"beam":OM[nn%5]||"laser";u==="missile"?s.burst===1&&Kn(s.x,s.y,s.z-1.5,O.x,O.y,20,"missile"):u==="beam"?(Kn(s.x-1.2,s.y,s.z-1.5,O.x-.6,O.y,44,"beam"),Kn(s.x+1.2,s.y,s.z-1.5,O.x+.6,O.y,44,"beam")):Kn(s.x,s.y,s.z-1.5,O.x+X(-.6,.6),O.y+X(-.5,.5),u==="laser"?46:30,u)}Ri.push({x:s.x,y:s.y,z:s.z-1.5,vx:0,vy:0,vz:-4,t:0,life:.15,col:B.red}),bt(330,.06,"triangle",.02,200)}let h=(s.x-a)/n,f=(s.y-o)/n,c=(s.z-l)/n;s.bank=(s.bank||0)+($e(-h*.09,-1.2,1.2)-(s.bank||0))*Math.min(1,n*5),s.pit=(s.pit||0)+($e(f*.07+(s.pat===2&&!s.dive,0),-1,1)-(s.pit||0))*Math.min(1,n*5),s.yaw=(s.yaw||0)+($e(h*.03,-.6,.6)-(s.yaw||0))*Math.min(1,n*5)}else if(s.type==="gate"){if(s.z-=Vn*n,s.slide){let a=Math.sin(Ie*2+s.ph)*s.slide*n;s.gap[0]+=a,s.gap[2]+=a}}else s.type==="core"?(s.a+=n*1.4,s.x=ve.x+Math.cos(s.a)*7.5,s.y=ve.y+Math.sin(s.a*1.3)*3,s.z=ve.z-7+Math.sin(s.a)*5):(s.z-=Vn*n,s.vx&&(s.x+=s.vx*n),s.vy&&(s.y+=s.vy*n),s.curve&&(s.vx+=s.curve*n*.4),s.ax+=(s.sx||.8)*n,s.ay+=(s.sy||.6)*n,s.hot&&s.z>2&&xt()<.7&&Ri.push({x:s.x+X(-.4,.4)*s.r,y:s.y+X(-.4,.4)*s.r,z:s.z+s.r*.6,vx:-s.vx*.3,vy:-s.vy*.3,vz:10,t:0,life:X(.25,.5),col:s.comet?xt()<.5?B.cyan:"#cfefff":xt()<.5?B.org:B.yel}),s.type==="ring"&&(s.az+=n*.6,s.orb&&(s.oa=(s.oa||0)+n*1.6,s.x=$e(s.cx0+Math.cos(s.oa)*s.orb*1.6,-be,be),s.y=$e(s.cy0+Math.sin(s.oa)*s.orb,yt+1,_t-.5)),(s.x>be||s.x<-be)&&(s.vx=-s.vx),s.vy&&(s.y<yt+1||s.y>_t-.5)&&(s.vy=-s.vy)));for(let s of Fe)if(s.type==="mine"&&!s.dead&&s.z>O.zs+2&&s.z<34&&(s.hunter||$.kind==="hunt")){let a=O.x-s.x,o=O.y-s.y,l=Math.hypot(a,o);l<7&&(s.armed=1,s.x+=a/(l||1)*n*4.5,s.y+=o/(l||1)*n*3.5)}ve&&BM(n);for(let s of gn)if(!s.dead){for(let a of Fe)if(!(a.dead||!(a.type==="rock"||a.type==="fighter"||a.type==="core"||a.type==="mine"))&&Math.abs(a.z-s.z)<3.5+(s.target?2:0)&&Math.hypot(a.x-s.x,a.y-s.y)<a.r+.6){if(s.lastHit===a)continue;if(s.pierce>0&&!s.target?(s.pierce--,s.lastHit=a):s.dead=!0,Qu(a,(s.target?3:1)*(1+.5*tt(6))*uc.atk,s.mult||1),s.dead)break}!s.dead&&ve&&ve.phase!==2&&Math.abs(ve.z-s.z)<7&&Math.hypot(ve.x-s.x,ve.y-s.y)<9.5&&(s.dead=!0,em((s.target?6:1)*uc.atk)),s.z>gt+10&&(s.dead=!0)}gn=gn.filter(s=>!s.dead);for(let s of Fe)if(!(s.dead||s.type==="core")){if(s.z<=O.zs&&!s.crossed){s.crossed=!0;let a=Math.hypot(s.x-O.x,s.y-O.y);if(s.type==="ring")a<s.r-.5&&(fi++,Ft+=300+Math.round((s.r-a)*120),yn(ie("\xA1ANILLO!"),s.x,s.y,0,B.yel),bt(990,.1,"sine",.06,1500));else if(s.type==="cell")a<s.r+1.7+1.5*tt(2)&&(kt++,Ft+=200,yn(ie("+1 ENERG\xCDA"),s.x,s.y,0,B.grn),bt(880,.12,"sine",.06,1760));else if(s.type==="pow"&&s.pk&&s.pk!=="shield")a<s.r+1.3+1.5*tt(2)&&LM(s);else if(s.type==="pow")a<s.r+1.3+1.5*tt(2)&&(di<ga&&di++,Ft+=250,yn("+1",s.x,s.y,0,B.grn),bt(700,.15,"sine",.06,1400));else if(s.type==="gate"){let o=s.gap;O.x>o[0]+.9&&O.x<o[2]-.9&&O.y>o[1]+.6&&O.y<o[3]-.6?(Ft+=120,bt(520,.05,"triangle",.03)):mc("una compuerta"),fi++}else a<s.r+.65?O.roll>0?(s.dead=!0,Ni(s.x,s.y,0,B.cyan,12)):mc(s.type==="mine"?"una mina":s.type==="fighter"?"un caza enemigo":s.comet?"un cometa":"un asteroide"):s.type==="rock"&&a<s.r+3&&(Ft+=40)}s.z<-dr+2&&(s.dead=!0)}for(let s of Xi){if(s.t+=n,s.kind==="missile"&&s.t<2.2&&s.z>O.zs+4){let a=Math.max(1,(s.z-O.zs)/20);s.vx+=((O.x-s.x)/a-s.vx)*Math.min(1,n*2.2),s.vy+=((O.y-s.y)/a-s.vy)*Math.min(1,n*2.2),xt()<.8&&Ri.push({x:s.x,y:s.y,z:s.z+.8,vx:X(-1,1),vy:X(-1,1),vz:6,t:0,life:X(.3,.6),col:"#bbbbbb"})}s.kind==="spore"&&(s.x+=Math.sin(s.t*5+s.z)*n*2.2),s.x+=s.vx*n,s.y+=s.vy*n,s.z+=s.vz*n,s.z<=O.zs&&!s.done&&(s.done=!0,Math.hypot(s.x-O.x,s.y-O.y)<s.r+.45&&(O.roll>0?(yn(ie("\xA1DESVIADO!"),O.x,O.y-2,0,B.cyan),gn.push({x:s.x,y:s.y,z:O.zs+.5,vz:90,mult:2}),bt(1500,.06,"square",.03)):mc({missile:"un misil",laser:"un l\xE1ser",beam:"un rayo",plasma:"un disco de plasma",spore:"una espora del Tit\xE1n",shard:"un cristal del Tit\xE1n"}[s.kind]||"un disparo del Tit\xE1n")))}for(let s of Xi)if(s.kind==="missile"&&!s.dead){for(let a of gn)if(!a.dead&&Math.abs(a.z-s.z)<2.5&&Math.hypot(a.x-s.x,a.y-s.y)<1.1){a.dead=!0,s.dead=!0,Ni(s.x,s.y,s.z,B.org,14),Ft+=60;break}}Xi=Xi.filter(s=>!s.dead&&s.z>-dr+1),Fe=Fe.filter(s=>!s.dead),($.kind==="rocks"||$.kind==="mines"||$.kind==="nebula")&&Ie>=$.time&&Ii(!0),$.kind==="hunt"&&kt>=$.need&&Ii(!0),$.kind==="hunt"&&Ie>=$.time&&kt<$.need&&Ii(!1,Ce("INTERCEPTORES {0}/{1}",kt,$.need)+" \xB7 "+ie("Se acab\xF3 el tiempo")),$.kind==="squad"&&kt>=$.need&&Ii(!0),$.kind==="squad"&&Pt>=$.need+20&&!Fe.some(s=>s.type==="fighter")&&kt<$.need&&Ii(!1,Ce("CAZAS {0}/{1}",kt,$.need)+" \xB7 "+Ce("Escaparon demasiados: te faltaron {0}",$.need-kt))}}function Qu(n,e,t){if(n.hp-=e,n.hp>0){bt(300,.04,"square",.02);return}if(n.dead=!0,_n=_n.filter(i=>i!==n),n.type==="rock"){if(Ft+=(n.big?60:25)*t,Ni(n.x,n.y,n.z,B.org,n.big?26:12),Wi(.07),n.big)for(let i=0;i<3;i++)Fe.push({type:"rock",x:n.x+X(-1,1),y:n.y+X(-1,1),z:n.z,r:1,hp:1,m:Gi(1),ax:0,ay:0,sx:2,sy:2,vx:X(-4,4),vy:X(-4,4)})}else if(n.type==="fighter")kt++,fo+=3,Ft+=(n.dive?300:150)*t,Ni(n.x,n.y,n.z,B.mag,30),Wi(.1);else if(n.type==="core")Ft+=500,Ni(n.x,n.y,n.z,B.yel,40),Wi(.15);else if(n.type==="mine"){Ft+=80*t,Ni(n.x,n.y,n.z,B.red,28),Wi(.12);for(let i of Fe)i!==n&&i.type==="mine"&&!i.dead&&Math.abs(i.z-n.z)<6&&Math.hypot(i.x-n.x,i.y-n.y)<5&&(i.hp=0,Qu(i,1,t))}}function BM(n){let e=ve;if(e.t+=n,!e.inPlace)e.z-=n*14,e.z<=90&&(e.inPlace=1,e.t0=e.t,e.chargeT=5,e.cz=90);else{e.chargeT-=n;let t=92+Math.sin((e.t-e.t0)*.45)*20;e.chargeT<=0&&e.phase!==2&&(e.charging=1,e.chargeT=e.phase===3?4:7,e.ct=0,bt(90,.6,"sawtooth",.06,40)),e.charging&&(e.ct+=n,t=e.ct<1.3?O.zs+36:110,e.ct>1.9&&(e.charging=0)),e.cz+=(t-e.cz)*Math.min(1,n*(e.charging&&e.ct<1.3?2.2:1)),e.z=e.cz}if(e.x=Math.sin(e.t*.55)*9+Math.sin(e.t*1.3)*2,e.y=-6.5+Math.sin(e.t*.7)*4.5+Math.sin(e.t*1.9)*1.2,e.variant||zM(n),e.fireT-=n,e.fireT<=0){if(e.variant===1&&e.phase!==2){let t=e.atk=((e.atk|0)+1)%4;if(t===0){e.fireT=2.2;let i=12,r=Math.floor(xt()*i),s=X(18,30);for(let a=0;a<i;a++)if(a!==r&&a!==(r+1)%i){let o=Math.PI*2*a/i;Kn(e.x,e.y,e.z-4,O.x+Math.cos(o)*5,O.y+Math.sin(o)*4,s,"shard")}}else if(t===1){e.fireT=1.6;for(let i=0;i<6;i++)Kn(e.x+X(-4,4),e.y+X(-3,3),e.z-4,O.x+X(-2.5,2.5),O.y+X(-2,2),22+i*5,"shard")}else if(t===2){e.fireT=1.9;for(let i=0;i<7;i++){let r=-be+i*(2*be/6);Kn(r,yt-4,e.z-10,r+X(-1,1),$e(O.y+X(-1,1),yt,_t),X(24,34),"shard")}}else{e.fireT=e.phase===3?.9:1.3;for(let i=-2;i<=2;i++)Kn(e.x,e.y,e.z-4,O.x+i*3.4+Math.sin(e.t*3)*2,O.y+i%2*2.5,36,"beam")}}else if(e.phase===1){e.fireT=1.8;let t=6,i=X(17,27);for(let r=0;r<t;r++){let s=Math.PI*2*r/t+e.t;Kn(e.x,e.y,e.z-4,O.x+Math.cos(s)*4,O.y+Math.sin(s)*2,i+r,"spore")}Kn(e.x,e.y,e.z-4,O.x,O.y,i+8,"spore")}else if(e.phase===2){e.fireT=1.2;for(let t of Fe)t.type==="core"&&Kn(t.x,t.y,t.z,O.x,O.y,X(28,40),e.variant?"shard":"spore")}else{e.fireT=.9;for(let t=0;t<7;t++){let i=Math.PI*2*t/7+e.t*2;Kn(e.x,e.y,e.z-4,O.x+Math.cos(i)*6,O.y+Math.sin(i)*2,X(20,32),"spore")}}bt(180,.2,"sawtooth",.04,90)}e.phase===2&&!Fe.some(t=>t.type==="core")&&(e.phase=3,yn(ie("FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!"),0,-6,20,B.yel),bt(400,.4,"square",.05,900))}function zM(n){let e=ve;if(!e.tent){e.tent=[];for(let t=0;t<6;t++)e.tent.push({a0:t/6*Math.PI*2+.3,state:0,st:0,next:2+t*1.3+xt()*2,tx:0,ty:0,tz:0,pts:[]})}for(let t of e.tent){let i=t.a0+Math.sin(e.t*.9+t.a0)*.35,r=Math.cos(i),s=Math.sin(i)*.8,a=e.x+r*8,o=e.y+s*8,l=e.z-2,h=e.x+r*18,f=e.y+s*14+Math.sin(e.t*1.7+t.a0)*3,c=e.z-8-(Math.sin(e.t*1.3+t.a0*2)*.5+.5)*14;if(t.next-=n,t.state===0&&t.next<=0&&e.inPlace&&e.phase!==2&&e.z-O.zs<60&&(t.state=1,t.st=0),t.state>0){if(t.st+=n,t.state===1&&t.st>.7&&(t.state=2,t.st=0,t.tx=O.x,t.ty=O.y,t.tz=O.zs,bt(120,.3,"sawtooth",.05,60)),t.state===2){let u=Math.min(1,t.st/.55),p=u*u*(3-2*u);h+=(t.tx-h)*p,f+=(t.ty-f)*p,c+=(t.tz-c)*p,t.st>.85&&(t.state=3,t.st=0)}if(t.state===3){let u=1-Math.min(1,t.st/.9);h+=(t.tx-h)*u,f+=(t.ty-f)*u,c+=(t.tz-c)*u,t.st>.9&&(t.state=0,t.next=(e.phase===3?2.2:3.6)+xt()*2.5)}}t.pts.length=0;for(let u=0;u<18;u++){let p=u/17,g=a+r*6,x=o+s*6+2,m=(l+c)/2+3,d=1-p;t.pts.push([d*d*a+2*d*p*g+p*p*h,d*d*o+2*d*p*x+p*p*f,d*d*l+2*d*p*m+p*p*c])}if(ge===Et)for(let u=11;u<18;u++){let p=t.pts[u];if(Math.abs(p[2]-O.zs)<1.8&&Math.hypot(p[0]-O.x,p[1]-O.y)<1.1+(1.1-u*.048)){mc("un tent\xE1culo");break}}}}function em(n){let e=ve;if(e.phase!==2){if(e.hp-=n,Ft+=10*n,xt()<.3&&Ni(e.x+X(-4,4),e.y+X(-4,4),e.z-5,B.grn,5),e.phase===1&&e.hp<=e.max*.55){e.phase=2,yn(ie("FASE 2: \xA1destruye sus n\xFAcleos!"),0,-6,20,B.yel),bt(260,.4,"square",.05,700),_n=_n.filter(t=>t!==e);for(let t=0;t<3;t++)Fe.push({type:"core",a:Math.PI*2*t/3,x:0,y:0,z:0,r:1.8,hp:10,m:Gi(1.6),ax:0,ay:0,sx:2,sy:3})}e.hp<=0&&(Ni(e.x,e.y,e.z,B.grn,90),Ni(e.x,e.y,e.z,B.yel,60),Wi(.3),Ft+=3e3,ve=null,Ii(!0))}}function HM(){if(pi>0||tt(15)>0){let t=_*8,i=pe-_*21,r=pi>0;R.save(),R.globalAlpha=r?.95:.35,R.fillStyle="rgba(255,77,94,.25)",R.strokeStyle=B.red,R.lineWidth=2*Ut,R.beginPath(),R.arc(t,i,_*4.6,0,7),R.fill(),R.stroke(),R.restore(),ee("\u{1F4A3}",t,i,_*4.4,"#fff","center","bold",r?1:.4),(pi>1||!r)&&ee(r?"x"+pi:Math.ceil([0,90,70,50][tt(15)]-mo)+"s",t+_*4.5,i-_*3.8,_*2.6,r?B.yel:B.gry)}{let t=_*15;xa>0&&(ee(Ce("C\xC1MARA LENTA {0} s",Math.ceil(xa)),_*3,t,_*2.8,B.pur,"left"),t+=_*4),vr>0&&ee(Ce("TRIPLE DISPARO {0} s",Math.ceil(vr)),_*3,t,_*2.8,B.cyan,"left")}if($&&$.bannerT&&Ie<$.bannerT&&ge===Et&&$.free)Vs(Ce("FASE {0}",$.phase+1),P/2,pe*.3,_*8,B.yel),ee(ie(Pc({rocks:0,rings:1,squad:2,trench:3,mines:5,cells:6,hunt:7,nebula:8}[$.kind]).name),P/2,pe*.3+_*8,_*3.6,B.cyan);else if($&&$.bannerT&&Ie<$.bannerT&&ge===Et){let t=Math.min(1,($.bannerT-Ie)*2);Vs(Ce("OLEADA {0}/3",($.wave||0)+1),P/2,pe*.3,_*8,B.yel),ee(ie("\xA1Respira! Premios a la vista"),P/2,pe*.3+_*8,_*3.4,B.grn,"center","bold",t)}for(let t=0;t<ga;t++){R.strokeStyle=t<di?B.cyan:"#334",R.fillStyle=t<di?"rgba(34,240,255,.25)":"transparent",R.lineWidth=2*Ut;let i=Math.min(_*5.6,_*26/ga),r=_*5+t*i,s=_*7;R.beginPath(),R.moveTo(r,s-_*2.4),R.lineTo(r+_*2.2,s-_*1.4),R.lineTo(r+_*1.8,s+_*1.4),R.lineTo(r,s+_*2.6),R.lineTo(r-_*1.8,s+_*1.4),R.lineTo(r-_*2.2,s-_*1.4),R.closePath(),R.fill(),R.stroke()}ee(Qt(Math.round(Ft)),P-_*15,_*7,_*5,"#fff","right"),R.strokeStyle="#fff",R.lineWidth=2*Ut,R.beginPath(),R.arc(P-_*7,_*7,_*4,0,7),R.stroke(),R.fillStyle="#fff",R.fillRect(P-_*8.4,_*5.2,_*.9,_*3.6),R.fillRect(P-_*6.5,_*5.2,_*.9,_*3.6);let n="",e=0;if($.free)n=Ce("LIBRE \xB7 FASE {0} \xB7 {1}",$.phase+1,Math.floor(Ie)+" s"),e=Ie%25/25;else if($.kind==="rocks")n=Ce("BALIZA {0} s",Math.max(0,Math.ceil($.time-Ie))),e=Ie/$.time;else if($.kind==="rings")n=Ce("ANILLOS {0}/{1}",fi,$.need),e=fi/$.need;else if($.kind==="squad")n=Ce("CAZAS {0}/{1}",kt,$.need),e=kt/$.need;else if($.kind==="trench"){let t=Math.round(fi/$.len*100);n=Ce("TRINCHERA {0} %",t),e=fi/$.len}else $.kind==="boss"?(n=$.boss,e=ve?ve.hp/ve.max:0):$.kind==="mines"||$.kind==="nebula"?(n=Ce("BALIZA {0} s",Math.max(0,Math.ceil($.time-Ie))),e=Ie/$.time):$.kind==="cells"?(n=Ce("CELDAS {0}/{1}",kt,$.need),e=kt/$.need):$.kind==="hunt"&&(n=Ce("INTERCEPTORES {0}/{1} \xB7 {2} s",kt,$.need,Math.max(0,Math.ceil($.time-Ie))),e=kt/$.need);ee(n,P/2,_*5,_*3.6,$.col),R.fillStyle="rgba(255,255,255,.12)",R.fillRect(P*.3,_*8,P*.4,_*1.2),R.fillStyle=$.col,R.fillRect(P*.3,_*8,P*.4*$e(e,0,1),_*1.2);{let t=cf(),i=(O.tz-Mr)/(xo-Mr),r=t.y1-i*(t.y1-t.y0);R.globalAlpha=.35,R.fillStyle="#0a1430",R.beginPath(),R.roundRect(t.x-_*2,t.y0-_*2,_*4,t.y1-t.y0+_*4,_*2),R.fill(),R.globalAlpha=.7,R.strokeStyle=B.cyan,R.lineWidth=1.5*Ut,R.stroke(),R.globalAlpha=1,R.fillStyle=B.cyan,R.beginPath(),R.arc(t.x,r,_*2.6,0,7),R.fill(),ee("\u25B2",t.x,t.y0-_*5,_*3,B.cyan),ee("\u25BC",t.x,t.y1+_*5,_*3,B.cyan);let s=(_t-O.y)/(_t-yt);R.globalAlpha=.6,R.fillStyle=B.grn,R.fillRect(_*3,pe*.62-s*pe*.2,_*1.2,s*pe*.2),R.strokeStyle=B.grn,R.strokeRect(_*3,pe*.42,_*1.2,pe*.2),R.globalAlpha=1}R.globalAlpha=O.rollCd>0?.3:.9,R.strokeStyle=B.cyan,R.lineWidth=2*Ut,R.beginPath(),R.arc(_*8,pe-_*9,_*4.2,0,7),R.stroke(),ee("\u27F2",_*8,pe-_*9,_*5,B.cyan),R.globalAlpha=1}function kM(){R.save(),R.shadowColor=B.cyan,R.shadowBlur=_*4,ee(ie("HORIZONTE"),P/2,pe*.075,_*11,"#E9FDFF"),R.restore(),ee("E S Q U I V A",P/2,pe*.075+_*9,_*3.6,B.yel),ee(ie("MODO 3D"),P/2,pe*.075+_*15,_*3.4,B.mag),ee(`\u25C6 ${Qt(Yi("cr"))}`,_*5,_*6,_*3.4,"#FFD23A","left"),[["AVENTURA","tabadv",B.cyan],["LIBRE","tabfree",B.grn]].forEach((s,a)=>{let o=fa===a,l=P*(a?.7:.3),h=pe*.075+_*23,f=P*.36,c=_*8.5;R.save(),R.fillStyle=o?"rgba(34,240,255,.18)":"rgba(6,10,26,.6)",R.strokeStyle=o?s[2]:"rgba(255,255,255,.25)",R.lineWidth=(o?2.5:1.5)*Ut,R.beginPath(),R.roundRect(l-f/2,h-c/2,f,c,c/2),R.fill(),R.stroke(),R.restore(),ee(ie(s[0]),l,h,_*3.6,o?"#fff":B.gry),mn.push({id:s[1],x:l-f/2,y:h-c/2,w:f,h:c})});let n=pe*.36,e=_*13.4,t=_*11.6;if(fa===1){let s=P*.08,a=P*.84,o=e*5-_*2;R.save(),R.strokeStyle=B.grn,R.lineWidth=2*Ut,R.shadowColor=B.grn,R.shadowBlur=_*2,R.fillStyle="rgba(6,10,26,.78)",R.beginPath(),R.roundRect(s,n-_*6,a,o,_*3),R.fill(),R.stroke(),R.restore(),Vs(ie("MODO LIBRE 3D"),P/2,n+_*4,_*6,B.grn);let l=[ie("Partida sin fin y gratis"),ie("Cada 25 s cambia el reto: asteroides, anillos, minas, cazas, cometas, nebulosa\u2026"),ie("La dificultad sube en cada fase"),ie("Cr\xE9ditos y experiencia seg\xFAn tus puntos")],h=n+_*13;l.forEach(f=>{ma(f,a*.9,_*3).forEach(c=>{ee(c,P/2,h,_*3,"#fff","center","normal"),h+=_*4.4}),h+=_*1.2}),ee(Ce("R\xE9cord: {0}",Qt(go)),P/2,h+_*2,_*3.6,B.yel),kn("JUGAR",P/2,n+o-_*14,B.grn,"playfree",P*.6)}else{let s=Jp(),a=vo/5-1;Ai=$e(Ai,0,a);let o=Ai,l=Ic(o*5),h=!Mo(o*5);ee(Ce("NIVELES {0}-{1} \xB7 {2}",o*5+1,o*5+5,Zp(o)),P/2,pe*.335,_*3.1,h?B.yel:B.gry,"center","bold",1,P*.7),Ai>0&&(ee("\u25C0",_*6,pe*.335,_*5,"#fff"),mn.push({id:"secprev",x:0,y:pe*.335-_*5,w:_*14,h:_*10})),Ai<a&&(ee("\u25B6",P-_*6,pe*.335,_*5,"#fff"),mn.push({id:"secnext",x:P-_*14,y:pe*.335-_*5,w:_*14,h:_*10}));for(let f=0;f<5;f++){let c=Ai*5+f,u=n+f*e,p=Pc(c),g=P*.08,x=P*.84,m=!Mo(c);R.save(),R.globalAlpha=m?.35:1,R.strokeStyle=p.col,R.lineWidth=2*Ut,R.shadowColor=p.col,R.shadowBlur=_*1.5,R.fillStyle="rgba(6,10,26,.72)",R.beginPath(),R.roundRect(g,u,x,t,_*3),R.fill(),R.stroke(),R.restore(),ee(String(c+1),g+_*6.5,u+t/2,_*(c+1>99?4:5.5),p.col,"center","bold",m?.4:1),ee(m?"\u{1F512} "+ie(p.name):ie(p.name),g+_*13,u+t*.36,_*3.6,"#fff","left","bold",m?.5:1,x*.55),ee(p.goal(),g+_*13,u+t*.7,_*2.6,B.gry,"left","normal",m?.5:1,x*.62);let d=Gn.stars[c]||0;for(let v=0;v<3;v++)ee("\u2605",g+x-_*14+v*_*4.4,u+t*.36,_*3.8,v<d?B.yel:"#333");Gn.best[c]&&ee(Ce("R\xC9CORD {0}",Qt(Gn.best[c])),g+x-_*3,u+t*.72,_*2.5,B.gry,"right","normal"),m||mn.push({id:"lv"+c,x:g,y:u,w:x,h:t})}if(h){let f=P*.1,c=P*.8,u=n+e*1.1,p=e*2.9;R.save(),R.strokeStyle=B.yel,R.lineWidth=2.5*Ut,R.shadowColor=B.yel,R.shadowBlur=_*3,R.fillStyle="rgba(8,10,24,.94)",R.beginPath(),R.roundRect(f,u,c,p,_*3),R.fill(),R.stroke(),R.restore(),ee(Ce("\u{1F512} SECTOR {0} \xB7 NIVELES {1}-{2}",hm(l),l*10+1,l*10+10),P/2,u+_*6,_*3.4,B.yel,"center","bold",1,c*.92);let g=Yi("crys")>=Sc;Ui(Ce("DESBLOQUEAR \xB7 {0} \u25C7",Sc),P/2,u+_*15,c*.86,_*8.5,g?B.cyan:"#556","buysec"),ee(Ce("Tienes {0} cristales",Qt(Yi("crys"))),P/2,u+_*22,_*2.6,g?B.grn:B.gry,"center","normal"),Ui(Ce("PASE GAL\xC1CTICO \xB7 {0}",Ku),P/2,u+_*30,c*.86,_*8.5,B.mag,"pass3"),ee(To>0?ie("Disponible pr\xF3ximamente en Google Play"):ie("Abre los 90 niveles de una vez"),P/2,u+_*37,_*2.6,To>0?B.yel:B.gry,"center","normal",1,c*.9)}}let i=n+5*e+_*2;ee(Ce("Comodidad (c\xE1mara fija): {0}",ie(yr?"S\xCD":"NO")),P/2,i,_*3,B.gry,"center","normal"),mn.push({id:"comfort",x:P*.1,y:i-_*3,w:P*.8,h:_*6}),i+=_*4.4,ee(Ce("Pilotas: {0} \xB7 nivel {1}",ie(dn[xe.p.shipSel].name),xe.p.ships[xe.p.shipSel].lv),P/2,i,_*2.6,B.gry,"center","normal",.9);let r=Math.min(pe-_*9,i+_*11);kn("TALLER",P*.28,r,B.org,"taller",P*.4),kn("VOLVER",P*.72,r,B.pur,"back",P*.4)}function GM(){R.globalAlpha=.55,R.fillStyle="#000",R.fillRect(0,pe*.27,P,pe*.36),R.globalAlpha=1,qi?Vs(ie("MODO LIBRE"),P/2,pe*.33,_*8,B.grn):(Vs(Ce("NIVEL {0}",nn+1),P/2,pe*.33,_*8,$.col),ee(Ce("SECTOR {0} \xB7 {1}",$.sec+1,Zp($.sec)),P/2,pe*.295,_*2.8,B.gry)),ee(ie($.name),P/2,pe*.4,_*4.6,"#fff"),ee($.goal(),P/2,pe*.45,_*3.6,B.yel);let n=pe*.5;for(let e of ma(ie("Arrastra: lados y altura \xB7 Barra derecha: adelante/atr\xE1s \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel"),P*.86,_*2.8))ee(e,P/2,n,_*2.8,B.gry,"center","normal"),n+=_*3.8;for(let e of ma(ie("Ordenador: flechas (lados y altura) \xB7 W/S: adelante/atr\xE1s \xB7 Espacio: fijar \xB7 May\xFAs: tonel"),P*.86,_*2.6))ee(e,P/2,n,_*2.6,B.gry,"center","normal",.7),n+=_*3.6}function VM(){if(R.globalAlpha=.6,R.fillStyle="#000",R.fillRect(0,0,P,pe),R.globalAlpha=1,qi){Vs(ie("PARTIDA TERMINADA"),P/2,pe*.22,_*7,B.cyan),ee(Ce("Fase {0} \xB7 {1} s",$.phase+1,Math.floor(Ie)),P/2,pe*.285,_*3.6,B.yel),ee(`${Qt(Math.round(Ft))} ${ie("puntos")}`,P/2,pe*.35,_*5,"#fff"),ee(wc?ie("\xA1NUEVO R\xC9CORD!"):Ce("R\xE9cord: {0}",Qt(go)),P/2,pe*.395,_*3.4,wc?B.yel:B.gry),Di&&ee(Ce("+{0} cr\xE9ditos",Qt(Di*10)),P/2,pe*.435,_*3.2,"#FFD23A"),xr&&ee(xr,P/2,pe*.47,_*3.4,B.cyan);let e=pe*.54;kn("OTRA VEZ",P/2,e,B.cyan,"freeagain"),e+=_*15,kn("TALLER",P/2,e,B.org,"taller"),e+=_*15,kn("MEN\xDA",P/2,e,B.pur,"menu");return}if(Vs(ie(ci?"NIVEL SUPERADO":"NIVEL FALLIDO"),P/2,pe*.22,_*7,ci?B.grn:B.red),!ci&&Hu){let e=Hu.split(" \xB7 ");ee(e[0],P/2,pe*.285,_*3.8,B.yel,"center","bold",1,P*.9),e[1]&&ee(e[1],P/2,pe*.325,_*3,"#fff","center","normal",1,P*.9)}if(ci)for(let e=0;e<3;e++)ee("\u2605",P/2+(e-1)*_*13,pe*.3,_*11,e<Math.max(1,di)?B.yel:"#333");ee(`${Qt(Math.round(Ft))} ${ie("puntos")}`,P/2,pe*.39,_*5,"#fff"),Di&&ee(Ce("+{0} cr\xE9ditos",Qt(Di*10))+(Ci.nuc?Ce(" \xB7 +{0} n\xFAcleos",Ci.nuc):"")+(Ci.frag?Ce(" \xB7 +{0} fragmentos",Ci.frag):"")+(Ci.lic?Ce(" \xB7 +{0} licencia de vuelo",Ci.lic):""),P/2,pe*.43,_*3.2,"#FFD23A"),xr&&ee(xr,P/2,pe*.465,_*3.4,B.cyan);let n=pe*.52;ci&&nn+1<vo&&Mo(nn+1)?(kn("SIGUIENTE",P/2,n,B.grn,"next"),n+=_*15):ci&&nn+1<vo&&(ee(Ce("Desbloquea el sector {0}",hm(Ic(nn+1))),P/2,n-_*4,_*3.2,B.yel),ee(Ce("{0} cristales o Pase Gal\xE1ctico ({1})",Sc,Ku),P/2,n+_*.5,_*2.6,B.gry,"center","normal"),n+=_*6,kn("VER SECTOR",P/2,n+_*3,B.yel,"gosector"),n+=_*18),ci||(kn("REINTENTAR",P/2,n,B.cyan,"retry"),n+=_*15),kn("TALLER",P/2,n,B.org,"taller"),n+=_*15,kn("MEN\xDA",P/2,n,B.pur,"menu")}function WM(){R.globalAlpha=.6,R.fillStyle="#000",R.fillRect(0,0,P,pe),R.globalAlpha=1,Vs(ie("PAUSA"),P/2,pe*.3,_*9,B.cyan),kn("CONTINUAR",P/2,pe*.45,B.grn,"resume"),kn("TALLER",P/2,pe*.45+_*15,B.org,"taller"),kn("MEN\xDA",P/2,pe*.45+_*30,B.pur,"menu")}var gs=window.EsquivaAndroid||null,tm=window.parent!==window;if(gs)try{fs=gs.getLang()|0,document.documentElement.lang=["es","en","zh"][fs]}catch{}var va=[["cr","Cr\xE9ditos gal\xE1cticos","#FFD23A","\u25C6"],["nuc","N\xFAcleos de energ\xEDa","#3BA0FF","\u25CF"],["frag","Fragmentos tecnol\xF3gicos","#B46BFF","\u25B2"],["crys","Cristales c\xF3smicos","#7FFFF0","\u25C7"],["plan","Licencias de vuelo","#5CFF9E","\u25A4"],["caps","C\xE1psulas espaciales","#FF9A3C","\u2B22"]],ju=["Cadete","Piloto","Comandante","Capit\xE1n","Almirante","Mariscal espacial","Guardi\xE1n gal\xE1ctico","Conquistador estelar","\xC9lite c\xF3smica","Leyenda gal\xE1ctica","Soberano del cosmos"],Op=["COM\xDAN","POCO COM\xDAN","RARA","\xC9PICA","LEGENDARIA","M\xCDTICA"],Ac=["#B8BEC8","#3BFF7A","#3BA0FF","#B46BFF","#FFC83A","#FF3B4E"],dn=[{name:"VANGUARDIA",desc:"Equilibrada y fiable",hull:0,base:[1e3,800,300,1500],gr:[22,18,3,30],rank:1,plans:0,prop:[1,1,1]},{name:"PHANTOM X-7",desc:"Ataque devastador \xB7 doble ca\xF1\xF3n",hull:1,base:[1150,720,310,1400],gr:[28,16,3,26],rank:10,plans:3,prop:[.92,1,1.15]},{name:"CENTELLA",desc:"La m\xE1s r\xE1pida \xB7 r\xE1fagas",hull:2,base:[1050,700,345,1300],gr:[22,15,4,24],rank:20,plans:5,prop:[.82,.92,1.12]},{name:"\xC9GIDA",desc:"Escudo y casco enormes \xB7 abanico",hull:3,base:[980,960,280,1850],gr:[20,24,2,40],rank:30,plans:7,prop:[1.25,1.12,.95]},{name:"LEVIAT\xC1N",desc:"Nave insignia \xB7 evoluciona en combate",hull:4,base:[1220,900,320,1950],gr:[30,22,3,38],rank:45,plans:10,prop:[1.15,1.1,1.22]}],nm=["Ataque","Escudo","Velocidad","Casco"],ku=["DIAMANTE","CORSARIO","ACORAZADO","CELESTIAL"],XM=[10,20,35,50],qM=[0,6,14,30],YM=[0,3e3,9e3,22e3],ef=["MORRO","ALAS","MOTORES","CA\xD1ONES"],us=[[{n:"EST\xC1NDAR"},{n:"LANZA",m:[.04,0,0,0],rank:8},{n:"MARTILLO",m:[0,0,0,.05],rank:18},{n:"AGUIJ\xD3N",m:[.07,0,.02,0],rank:35}],[{n:"DELTA"},{n:"FLECHA",m:[0,0,.04,0],rank:6},{n:"DOBLES",m:[0,.05,0,0],rank:15},{n:"GUADA\xD1A",m:[.03,0,.03,0],rank:28}],[{n:"GEMELOS"},{n:"TRIPLE",m:[0,0,.05,0],rank:12},{n:"CU\xC1DRUPLE",m:[0,0,.08,0],rank:25},{n:"I\xD3NICO",m:[0,.03,.06,0],rank:40}],[{n:"GEMELOS"},{n:"PESADOS",m:[.06,0,0,0],rank:10},{n:"L\xC1SER",m:[.04,0,.02,0],rank:22},{n:"PLASMA",m:[.09,0,0,0],rank:45}]],Ro=[["Original",null],["Cian",2289919],["Verde ne\xF3n",3932026],["Naranja",16747038],["Magenta",16722902],["Rojo",16726862],["Blanco",16053503],["Oro",16762938],["Negro",2105896]],Lc=[["Fuego",16747038],["Plasma",2854143],["T\xF3xica",3932026],["Fantasma",11824127],["Solar",16769354]],Gu=["CADENCIA","BLINDAJE","IM\xC1N","SUERTE","MOTOR","ESQUIVA R\xC1PIDA","POTENCIA","DISPARO DOBLE","L\xC1SER PERFORANTE","MISILES","ESCUDOS EXTRA","REGENERACI\xD3N","ESCUDO ABSORBENTE","DURACI\xD3N","DRON","BOMBA RECARGABLE"],ZM=["Dispara un 10 % m\xE1s r\xE1pido por nivel","Empiezas con escudo (4/7/10 s)","Atrae power-ups y cr\xE9ditos","Aparecen m\xE1s power-ups","Nave m\xE1s \xE1gil: +12 % por nivel","Toca 2 veces: impulso invulnerable (8/6/4 s)","+1 de da\xF1o en cada disparo","Ca\xF1ones extra (nivel 2: en cada r\xE1faga)","Los disparos atraviesan 1/2 objetivos","Misil teledirigido cada 6 / 4,5 / 3 s","+1 escudo por nivel en cada partida","Recupera 1 escudo cada 60 / 45 / 30 s","Bloquea 1 golpe; recarga 40 / 30 / 20 s","Los power-ups duran +25 % por nivel","Un dron dispara contigo","Bot\xF3n de bomba: recarga 90 / 70 / 50 s"],im=[3,3,3,3,3,3,3,2,2,3,2,3,3,3,3,3],JM=[60,70,60,80,50,100,110,150,140,170,200,150,140,80,190,160],$M=[1,2,3.2],sm=(n,e)=>Math.round(JM[n]*$M[Math.min(2,e)]/5)*5,rm=[{c:3,give:["cr",1e3]},{c:5,give:["nuc",3]},{c:8,give:["frag",4]},{c:4,give:["caps",1]},{c:12,give:["plan",1]}],KM=[["Pu\xF1ado de cristales",30,"0,99 \u20AC"],["Bolsa de cristales",80,"1,99 \u20AC"],["Cofre de cristales",200,"3,99 \u20AC"]],xe={p:null};function QM(){return dn.map((n,e)=>({own:e===0?1:0,lv:1,evo:0,parts:[0,0,0,0]}))}function jM(n){n=n||{};for(let e of["scrap","xp","nuc","frag","crys","plan","caps","artPend","chestStreak","paint","trail","shipSel"])n[e]=+n[e]||0;for(Array.isArray(n.up)||(n.up=[]);n.up.length<16;)n.up.push(0);(!Array.isArray(n.ships)||n.ships.length!==dn.length)&&(n.ships=QM());for(let e of n.ships)e.lv=Math.max(1,e.lv|0),e.evo=e.evo|0,Array.isArray(e.parts)||(e.parts=[0,0,0,0]);return n.ships[0].own=1,(!n.partsOwned||typeof n.partsOwned!="object")&&(n.partsOwned={}),typeof n.lastChestDay!="string"&&(n.lastChestDay=""),n.econ||(n.econ=2,n.artPend+=1,n.caps+=1),n.paint=$e(n.paint,0,Ro.length-1),n.trail=$e(n.trail,0,Lc.length-1),n.shipSel=$e(n.shipSel,0,dn.length-1),n.ships[n.shipSel].own||(n.shipSel=0),n}function tf(){let n=null;if(gs)try{n=JSON.parse(gs.getProg())}catch{}return n||(n=Ji.get("prog",{})),xe.p=jM(n),xe.p}function xn(){let n=xe.p,e=Po(n.shipSel);if(n.stats={ship:n.shipSel,tier:e.tier,atk:e.v[0],shd:e.v[1],spd:e.v[2],hp:e.v[3],lv:n.ships[n.shipSel].lv,paint:Ro[n.paint][1]||0},n.hull=dn[n.shipSel].hull,gs)try{gs.setProg(JSON.stringify(n))}catch{}else{let t=Ji.get("prog",{});Ji.set("prog",Object.assign(t,n))}}var Yi=n=>n==="cr"?xe.p.scrap*10:xe.p[n]|0;function Pi(n,e){n==="cr"?xe.p.scrap=Math.max(0,xe.p.scrap+Math.round(e/10)):xe.p[n]=Math.max(0,(xe.p[n]|0)+e)}var Vu=n=>Object.keys(n).every(e=>Yi(e)>=n[e]);function Co(n){if(!Vu(n))return!1;for(let e in n)Pi(e,-n[e]);return!0}var Qt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,fs===0?".":",");function e1(n){return Object.keys(n).filter(e=>n[e]>0).map(e=>`${Qt(n[e])} ${ie(va.find(t=>t[0]===e)[1].split(" ")[0].toLowerCase())}`).join(" + ")}var Iu=n=>Math.round(50+8*Math.pow(n,1.3));function ps(n){let e=1,t=Math.max(0,n|0);for(;e<100&&t>=Iu(e);)t-=Iu(e),e++;return{lv:e,into:t,need:e<100?Iu(e):0,name:ju[Math.min(10,Math.floor(e/10))]}}var xr="";function Sr(n){let e=ps(xe.p.xp).lv;xe.p.xp+=Math.max(0,Math.round(n));let t=ps(xe.p.xp).lv;return t>e&&(xe.p.artPend+=t-e,Math.floor(t/5)>Math.floor(e/5)&&(xe.p.crys+=2,xe.p.plan+=1),xr=Ce("\xA1RANGO {0}! \xB7 {1}",t,ie(ps(xe.p.xp).name))),t>e}function Po(n,e){let t=dn[n],i=xe.p.ships[n],r=e||i.lv,s=r<=10?0:r<=20?1:r<=35?2:3,a=t.base.map((l,h)=>l+t.gr[h]*(r-1)),o=[1,1,1,1];return i.parts.forEach((l,h)=>{let f=(us[h][l]||{}).m;f&&f.forEach((c,u)=>o[u]+=c)}),{tier:s,lv:r,v:a.map((l,h)=>Math.round(l*o[h]*(1+.08*s))),stars:Math.min(5,1+Math.floor((r-1)/10))}}function nf(n){let e=xe.p.ships[n];if(e.lv>=50)return null;if(e.lv>=XM[e.evo]){let t=e.evo+1;return{evolve:!0,cost:{cr:YM[t],frag:qM[t]}}}return{evolve:!1,cost:{cr:Math.round((220+60*Math.pow(e.lv,1.4))/10)*10,nuc:1+Math.floor(e.lv/3)}}}function t1(n){let e=nf(n);if(!e||!Co(e.cost))return!1;let t=xe.p.ships[n];return e.evolve?(t.evo++,Sr(80)):(t.lv++,Sr(15)),xn(),!0}function n1(n){let e=dn[n],t=ps(xe.p.xp).lv;return xe.p.ships[n].own||t<e.rank||!Co({plan:e.plans})?!1:(xe.p.ships[n].own=1,xn(),!0)}function Wu(n,e){let t=us[n][e];return e===0||ps(xe.p.xp).lv>=(t.rank||0)||(xe.p.partsOwned[n]||[]).includes(e)}var am=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},i1=()=>{let n=new Date(Date.now()-864e5);return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},om=()=>xe.p.lastChestDay!==am(),bo=()=>(om()?1:0)+(xe.p.artPend|0);function lm(n,e){let t=Math.min(1,n/100),i=Math.min(6,e||0)*.02;return[Math.max(5,60-50*t-i*100),25,10+12*t,4+12*t+i*40,1+7*t+i*20,.2+3.5*t+i*5]}var Fp={cr:[150,300,600,1200,2500,5e3],nuc:[1,1,2,4,7,12],frag:[0,1,2,3,6,10],crys:[0,0,0,1,3,6],plan:[0,0,0,1,1,2],caps:[0,0,1,1,2,3]};function s1(){if(!bo())return null;let n=xe.p.chestStreak;om()?(xe.p.chestStreak=xe.p.lastChestDay===i1()?xe.p.chestStreak+1:1,n=xe.p.chestStreak,xe.p.lastChestDay=am()):xe.p.artPend--;let e=lm(ps(xe.p.xp).lv,n),t=e.reduce((a,o)=>a+o,0),i=Math.random()*t,r=0;for(let a=0;a<e.length;a++){if(i<e[a]){r=a;break}i-=e[a]}let s={};for(let a in Fp){let o=Fp[a][r];if(o){let l=a==="cr"?Math.round(o*(.8+Math.random()*.4)/10)*10:o;Pi(a,l),s[a]=l}}return typeof xe.p.cores=="number"&&(xe.p.cores=Math.min(9,xe.p.cores+1)),xe.p.artSeen=!0,Sr(20),xn(),{rar:r,got:s}}function r1(){let n=null,e=0;for(;bo()&&e<50;){let t=s1();if(!t)break;e++,n||(n={rar:t.rar,got:{}}),n.rar=Math.max(n.rar,t.rar);for(let i in t.got)n.got[i]=(n.got[i]||0)+t.got[i]}return n&&(n.n=e),n}function a1(){if(!Co({caps:1}))return null;let n=Math.random(),e;if(n<.1){let t=[];if(us.forEach((i,r)=>i.forEach((s,a)=>{Wu(r,a)||t.push([r,a])})),t.length){let[i,r]=t[Math.floor(Math.random()*t.length)];(xe.p.partsOwned[i]=xe.p.partsOwned[i]||[]).push(r),e={part:[i,r]}}}if(!e){let t=n<.55?"cr":n<.8?"nuc":n<.93?"frag":n<.97?"plan":"crys",i=t==="plan"?1:t==="cr"?500+Math.floor(Math.random()*11)*100:t==="nuc"?2+Math.floor(Math.random()*3):t==="frag"?1+Math.floor(Math.random()*3):1+Math.floor(Math.random()*2);Pi(t,i),e={k:t,n:i}}return Sr(5),xn(),e}var o1=[{body:1776414,body2:2829104,glow:16765466,rough:.55,metal:.45},{body:4858232,body2:1907234,glow:16722902,rough:.45,metal:.6},{body:9344158,body2:3817546,glow:3123455,rough:.38,metal:.8,panel:2054732},{body:13620700,body2:1924951,glow:2610880,rough:.5,metal:.25,flat:!0}],Bp=[null,11824127,16756768,2883504,16726862],zp=[null,2757712,9067038,2906746,3811886];function l1(n,e,t){t=t|0;let i=Object.assign({},o1[n]);Bp[t]&&(i.glow=Bp[t],i.body=new Ue(i.body).lerp(new Ue(zp[t]),.55).getHex(),i.body2=new Ue(i.body2).lerp(new Ue(zp[t]),.35).getHex());let r=e!=null?new Ue(e).lerp(new Ue(i.body),.35):new Ue(i.body);return{body:new ft({color:r,roughness:i.rough,metalness:i.metal,flatShading:!!i.flat,map:n===2?Q.hull.map:null}),body2:new ft({color:i.body2,roughness:.5,metalness:.6,flatShading:!!i.flat}),glow:new ot({color:vt(i.glow,2.6),toneMapped:!1}),dark:new ft({color:789776,roughness:.25,metalness:.3}),panel:new ft({color:i.panel||i.body2,roughness:.6,metalness:.4}),glass:Q.glass,glowHex:i.glow}}function c1(n,e,t){return new lr(n,{depth:e,bevelEnabled:!!t,bevelThickness:t||0,bevelSize:t||0,bevelSegments:2})}function h1(n){let e=new Is;e.moveTo(n[0],n[1]);for(let t=2;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);return e.closePath(),e}function Jn(n,e,t,i){let r=new j(c1(h1(n),e,i),t);return r.rotation.x=-Math.PI/2,r}var Ht=(n,e,t,i)=>new j(new Tn(n,e,t),i),li=(n,e,t,i,r)=>new j(new Yn(n,e,t,i),r);function cm(n,e,t,i,r){let s=dn[n],a=l1(e,i,n),o=new wt,l=new wt;o.add(l);let[h,f,c,u]=t||[0,0,0,0],p=[],g=[1,1.35,.85,1.5][h],x=[1,.8,1.35,.7][h],m=[1,.85,1,1.2][f],d=[1,1.5,1,1.25][f];if(e===0){let M=new j(new oi(1,0),a.body);M.scale.set(2.3*m,.42,2.5*g),l.add(M);let S=new j(new oi(1,0),a.body2);S.scale.set(.75*x,.6,1.9*g),S.position.y=.18,l.add(S);for(let k of[1,-1]){let Z=li(.52,.52,.14,8,a.body2);Z.position.set(k*1.05*m,.28,.15),l.add(Z);let D=li(.42,.42,.16,8,a.glow);D.position.set(k*1.05*m,.29,.15),l.add(D);for(let V=-2;V<=2;V++){let te=Ht(.7,.02,.05,a.dark);te.position.set(k*1.05*m,.38,.15+V*.14),l.add(te)}let z=Ht(.06,.04,.7,a.glow);z.position.set(k*.5,.22,-1.2*g),z.rotation.y=k*.35,l.add(z)}let U=Ht(.5,.05,.12,a.glow);U.position.set(0,.42,-.8*g),l.add(U)}else if(e===1){let M=Jn([0,2.6*g,.55*x,1.4,.7,-1.8,.4,-2.4,-.4,-2.4,-.7,-1.8,-.55*x,1.4],.42,a.body,.06);M.position.y=-.1,l.add(M);let S=Jn([0,1.9*g,.3,.9,.38,-1.9,-.38,-1.9,-.3,.9],.3,a.body2,.04);S.position.y=.3,l.add(S);for(let U of[1,-1]){let k=Ht(.42,.38,3.6,a.body2);k.position.set(U*.95,0,-.1),l.add(k);let Z=Jn([.2,.2,2.4*m,-.4*d,2.5*m,-1.6*d,.3,-1.2],.18,a.body,.04);Z.scale.x=U,Z.position.set(0,-.05,.3),l.add(Z);let D=Jn([0,0,.8,-.2,.7,-.9,0,-.7],.1,a.body,0);D.rotation.set(0,0,U*1.2),D.position.set(U*2.3*m,.2,-.9*d),l.add(D);for(let V=0;V<3;V++){let te=Ht(.06,.05,.5,a.glow);te.position.set(U*(1.2+V*.38)*m,.16,-.4-V*.25),l.add(te)}let z=Ht(.05,.05,1.6,a.glow);z.position.set(U*.7,.24,.2),l.add(z)}}else if(e===2){let M=new j(new as(.62*x,1.9*g,6,14),a.body);M.rotation.x=Math.PI/2,M.position.z=-1.5*g,l.add(M);let S=new j(new Xt(.4,16,10),a.glass);S.scale.set(1,.7,1.6),S.position.set(0,.48,-2.2*g),l.add(S);let U=Ht(1.1,.7,3.2,a.body);U.position.set(0,.05,.6),l.add(U);let k=Ht(.9,.3,1.6,a.panel);k.position.set(0,.45,.3),l.add(k);for(let D of[1,-1]){let z=Jn([.4,.8,2.9*m,1.6*d,3.1*m,1*d,.6,-1.2],.16,a.body,.05);z.scale.x=D,l.add(z);let V=Jn([.8,.55,2.4*m,1.25*d,2.45*m,.95*d,.9,-.5],.06,a.panel,0);V.scale.x=D,V.position.y=.12,l.add(V);let te=[.5*D,-.8],se=[2.95*D*m,-1.6*d],ne=se[0]-te[0],ce=se[1]-te[1],le=Ht(Math.hypot(ne,ce),.05,.08,a.glow);le.position.set((te[0]+se[0])/2,.14,(te[1]+se[1])/2),le.rotation.y=-Math.atan2(ce,ne),l.add(le);let Se=li(.34,.4,1.8,14,a.body2);Se.rotation.x=Math.PI/2,Se.position.set(D*1.25,-.3,.9),l.add(Se);let K=Jn([0,0,.7,-.1,.45,-1.1,0,-.9],.08,a.body,0);K.rotation.set(0,Math.PI/2,D*.25),K.position.set(D*.3,.4,1.6),l.add(K);let he=Ht(.06,.1,.35,a.glow);he.position.set(D*.45,1.05,2.3),l.add(he)}let Z=li(.02,.02,1.6,5,a.body2);Z.rotation.x=Math.PI/2.4,Z.position.set(.6,.5,1.8),l.add(Z)}else{let M=Jn([0,2.8*g,.7*x,2.4*g,.9,-.6,.6,-2.2,-.6,-2.2,-.9,-.6,-.7*x,2.4*g],.5,a.body,.03);M.position.y=-.25,l.add(M);let S=Ht(1.9,.54,.32,a.body2);S.position.set(0,.02,-.9),S.rotation.y=.35,l.add(S);for(let U=0;U<4;U++){let k=Ht(.32,.03,.5,a.dark);k.position.set(U%2?.2:-.2,.27,.35+Math.floor(U/2)*.58),l.add(k)}for(let U of[1,-1]){let k=li(.42,.42,1.6,6,a.body);k.rotation.x=Math.PI/2,k.rotation.y=Math.PI/6,k.position.set(U*1.25,.25,.6),l.add(k);let Z=li(.44,.44,.22,6,a.body2);Z.rotation.x=Math.PI/2,Z.position.set(U*1.25,.25,.25),l.add(Z);let D=Jn([.4,-.2,2.3*m,-1*d,2.3*m,-2.1*d,.6,-1.7],.12,a.body,0);D.scale.x=U,D.position.y=-.15,l.add(D);let z=Ht(1.8*m,.05,.1,a.body2);z.position.set(U*1.4*m,-.17,-1.45*d+1.1),z.rotation.y=U*-.45,l.add(z);let V=Ht(.14,.14,1.4,a.body);V.position.set(U*2.15*m,-.08,-.2),l.add(V)}}let v=u===2?a.glow:a.body2,y=[.06,.1,.045,.08][u],b=[1,1,1.5,.9][u];for(let M of[1,-1]){let S=M*[1.6,1.2,1.55,2.15][e]*m,U=e===0?-.9:e===3?-.95:-1,k=li(y,y*1.2,b,8,v);if(k.rotation.x=Math.PI/2,k.position.set(S,0,U),l.add(k),u===3){let Z=new j(new Xt(.16,10,8),a.glow);Z.position.set(S,0,U-b/2-.1),l.add(Z)}}let I=[2,3,4,2][c],A=r!=null?r:a.glowHex,C=c===3;for(let M=0;M<I;M++){let S=I===2?M?.55:-.55:I===3?(M-1)*.6:(M-1.5)*.45,U=[2.4,2.45,2.1,2.3][e],k=li(C?.3:.2,C?.3:.22,.3,12,a.body2);k.rotation.x=Math.PI/2,k.position.set(S,0,U),l.add(k);let Z=li(C?.24:.15,C?.24:.15,.05,12,new ot({color:vt(C?6737151:A,2),toneMapped:!1}));Z.rotation.x=Math.PI/2,Z.position.set(S,0,U+.16),l.add(Z);let D=pn(C?6737151:A,C?1.2:.9,.4);D.position.set(S,0,U+.45),l.add(D),p.push(D)}if(n===1)for(let M of[1,-1]){let S=Ht(.2,.2,3,a.body2);S.position.set(M*1.75,.05,.7),l.add(S);let U=Jn([0,0,.9,-.35,.75,-1.2,0,-1],.08,a.body,0);U.rotation.set(0,Math.PI/2,M*-.2),U.position.set(M*1.75,.2,2.2),l.add(U);let k=Ht(.05,.5,.05,a.glow);k.position.set(M*1.85,.7,1.9),l.add(k);let Z=Jn([0,.45,.85,0,.7,-.25,0,-.1],.06,a.body,0);Z.scale.x=M,Z.position.set(M*.55,.05,-1.9),l.add(Z);let D=li(.06,.07,2.4,8,a.body2);D.rotation.x=Math.PI/2,D.position.set(M*.9,-.15,-1.9),l.add(D);let z=Ht(.08,.08,.12,a.glow);z.position.set(M*.9,-.15,-3.15),l.add(z)}else if(n===2){let M=new j(new os(.2,2.4,10),a.body2);M.rotation.x=-Math.PI/2,M.position.set(0,.1,-3.3),l.add(M);let S=Ht(.06,.06,.5,a.glow);S.position.set(0,.15,-2.6),l.add(S);for(let Z of[1,-1]){let D=[[.45,-1.6],[.95,-.9],[.7,-.6],[1.3,.3]];for(let V=0;V<3;V++){let te=D[V],se=D[V+1],ne=(se[0]-te[0])*Z,ce=se[1]-te[1],le=Ht(Math.hypot(ne,ce),.06,.09,a.glow);le.position.set((te[0]+se[0])/2*Z,.32,(te[1]+se[1])/2),le.rotation.y=-Math.atan2(ce,ne),l.add(le)}let z=Jn([0,0,.9,-.8,.2,-.8],.08,a.body,0);z.scale.x=Z,z.position.set(Z*.35,.05,2),l.add(z)}let U=new j(new cn(.62,.1,8,28),a.body2);U.position.set(0,.1,2.35),l.add(U);let k=new j(new cn(.62,.035,6,28),a.glow);k.position.set(0,.1,2.42),l.add(k)}else if(n===3){let M=new j(new cn(2.55,.09,8,48),a.body2);M.rotation.x=Math.PI/2,M.position.y=.05,l.add(M);let S=new j(new cn(2.55,.035,6,48),a.glow);S.rotation.x=Math.PI/2,S.position.y=.14,l.add(S);for(let U=0;U<4;U++){let k=U*Math.PI/2+Math.PI/4,Z=new j(new Xt(.2,10,8),a.glow);Z.position.set(Math.cos(k)*2.55,.1,Math.sin(k)*2.55),l.add(Z)}for(let U of[1,-1]){let k=Ht(.3,.55,2.2,a.body);k.position.set(U*1.85,.05,.1),l.add(k);let Z=Ht(.05,.06,1.8,a.glow);Z.position.set(U*2.02,.2,.1),l.add(Z)}}else if(n===4){let M=Ht(.8,.55,1.3,a.body2);M.position.set(0,.6,.8),l.add(M);let S=Ht(.62,.12,.05,a.glow);S.position.set(0,.72,.14),l.add(S);let U=Jn([0,0,.5,-.3,.3,-1.6,0,-1.2],.08,a.body2,0);U.rotation.set(0,Math.PI/2,0),U.position.set(-.04,.85,1.6),l.add(U);for(let k of[1,-1]){let Z=li(.28,.32,.25,12,a.body2);Z.position.set(k*1.35,.42,-.3),l.add(Z);for(let z of[-.09,.09]){let V=li(.045,.05,1.1,6,a.body);V.rotation.x=Math.PI/2,V.position.set(k*1.35+z,.5,-.85),l.add(V)}let D=Ht(.16,.16,3.4,a.body2);D.position.set(k*.75,-.25,.2),l.add(D)}}l.scale.set(s.prop[0],s.prop[1],s.prop[2]);let H=new j(new Xt(2.6,32,16),new Kt({uniforms:{c:{value:new Ue(6744831)},opacity:{value:0},time:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 c; uniform float opacity; uniform float time; varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 4.5); float hex = 0.5 + 0.5 * sin(vP.x * 6.0 + time * 3.0) * sin(vP.z * 6.0 - time * 2.0); gl_FragColor = vec4(c * 1.8, (f * 0.9 + f * hex * 0.3) * opacity); }",transparent:!0,blending:Bn,depthWrite:!1}));return H.scale.set(.85,.5,.95),o.add(H),o.userData={flames:p,shield:H,body:l},o}var Ws=5,Sa=6,Io=7,Ma=new URLSearchParams(location.search).get("mode")||"3d",fa=0,To=0,hm=n=>["I","II","III","IV","V","VI","VII","VIII","IX","X"][n]||String(n+1),hi=0,zs=0,da=0,Xu=0,sf="",gc=0,bi=null,Hp="",Hn=null,Un=null,br=0,wo=null,u1=["NAVES","PIEZAS","MEJORAS","PINTURA","C\xC1PSULAS","TIENDA"];function fr(n){sf=n,gc=2.4}function rf(n){tf(),Rc(),da=0,wo=null,Un=null,n==="hangar"?(ge=Ws,zs=xe.p.shipSel):n==="artifact"?(ge=Sa,br=0):n==="rank"?ge=Io:ge=Fn}window.__openMode=n=>{Ma=n||"3d",rf(Ma)};function af(){Ma!=="3d"?um():ge=Fn}function f1(n,e){e=e||["cr","nuc","frag","crys","plan","caps"];let t=P/e.length;e.forEach((i,r)=>{let s=va.find(o=>o[0]===i),a=t*r+t/2;ee(s[3],a-_*4.2,n,_*3.4,s[2]),ee(Qt(Yi(i)),a+_*.8,n,_*2.9,"#fff","center")})}function of(){R.strokeStyle="#fff",R.lineWidth=2.5*Ut,R.beginPath(),R.moveTo(_*9,_*5),R.lineTo(_*5,_*9),R.lineTo(_*9,_*13),R.stroke(),mn.push({id:"hback",x:0,y:0,w:_*16,h:_*18})}function xs(n,e,t,i,r,s){R.save(),R.fillStyle=`rgba(6,10,26,${s==null?.78:s})`,R.strokeStyle=r||"rgba(120,160,255,.35)",R.lineWidth=1.5*Ut,R.beginPath(),R.roundRect(n,e,t,i,_*2.5),R.fill(),R.stroke(),R.restore()}function Ui(n,e,t,i,r,s,a,o){R.save(),R.globalAlpha=o?.4:1,R.strokeStyle=s,R.lineWidth=2*Ut,R.fillStyle="rgba(10,14,30,.85)",R.beginPath(),R.roundRect(e-i/2,t-r/2,i,r,r/2),R.fill(),R.stroke(),R.restore(),ee(ie(n),e,t+1,Math.min(_*3.6,r*.42),o?"#889":"#fff"),o||mn.push({id:a,x:e-i/2,y:t-r/2,w:i,h:r})}var d1=n=>"\u2605".repeat(n)+"\u2606".repeat(5-n);function p1(n){of(),ee(ie("TALLER"),P/2,_*9,_*6,B.org),f1(_*17),u1.forEach((t,i)=>{let r=P*(.18+i%3*.32),s=pe*.43+Math.floor(i/3)*_*9;Ui(t,r,s,P*.29,_*7.2,i===hi?B.org:"rgba(150,170,220,.5)","tab"+i),i===hi&&(R.fillStyle=B.org,R.fillRect(r-P*.1,s+_*3.4,P*.2,_*.5))});let e=pe*.43+_*19;if(hi===0?m1(e):hi===1?g1(e):hi===2?x1(e):hi===3?y1(e):hi===4?_1(e):v1(e),To>0&&(To-=n),gc>0){gc-=n;let t=Math.min(1,gc*2);xs(P*.08,pe*.36-_*5,P*.84,_*9,B.yel,.9*t),ee(sf,P/2,pe*.36,_*3.2,B.yel,"center","bold",t)}}function m1(n){let e=zs,t=dn[e],i=xe.p.ships[e],r=Po(e),s=ps(xe.p.xp).lv;ee("\u25C0",_*8,pe*.25,_*7,"#fff"),mn.push({id:"sprev",x:0,y:pe*.16,w:_*16,h:pe*.18}),ee("\u25B6",P-_*8,pe*.25,_*7,"#fff"),mn.push({id:"snext",x:P-_*16,y:pe*.16,w:_*16,h:pe*.18}),ee(ie(t.name),P/2,_*24,_*5,"#fff"),ee(Ce("Nivel {0} / 50",i.lv)+"  "+d1(r.stars),P/2,_*29.5,_*3.4,B.yel),xs(P*.06,pe*.37-_*3,P*.88,_*6,null,.6),ee(ie("Forma")+": "+ie(ku[r.tier])+" \xB7 "+ie(t.desc),P/2,pe*.37,_*2.7,"#fff","center","normal",1,P*.84);let a=[2600,2100,520,3800],o=n;if(xs(P*.04,o-_*4,P*.92,_*5.4*4+_*2.4,null,.72),nm.forEach((h,f)=>{ee(ie(h),P*.08,o,_*3,"#fff","left","bold",1,P*.25),R.fillStyle="rgba(255,255,255,.1)",R.fillRect(P*.34,o-_*1,P*.42,_*2),R.fillStyle=[B.red,B.cyan,B.grn,B.org][f],R.fillRect(P*.34,o-_*1,P*.42*$e(r.v[f]/a[f],0,1),_*2),ee(Qt(r.v[f]),P*.92,o,_*3.2,"#fff","right"),o+=_*5.4}),o+=_*2,!i.own){let h=s>=t.rank;ee(Ce("Requiere rango {0} ({1}) y {2} licencias de vuelo",t.rank,ie(ju[Math.min(10,Math.floor(t.rank/10))]),t.plans),P/2,o,_*2.8,h?B.grn:B.red,"center","bold",1,P*.9),Ui("DESBLOQUEAR",P/2,o+_*9,P*.6,_*9,B.grn,"sunlock",!h||Yi("plan")<t.plans);return}let l=nf(e);l?(ee(ie("Coste de mejora")+": "+e1(l.cost),P/2,o,_*2.8,Vu(l.cost)?"#fff":B.red,"center","bold",1,P*.9),Ui(l.evolve?"EVOLUCIONAR":"MEJORAR",P*.3,o+_*9,P*.4,_*9,l.evolve?B.pur:B.org,"sup",!Vu(l.cost))):ee(ie("\xA1Nivel m\xE1ximo!"),P*.3,o+_*9,_*3.4,B.yel),l&&l.evolve&&ee(Ce("Evoluciona a {0}",ie(ku[i.evo+1])),P/2,o+_*4.2,_*2.6,B.pur,"center","normal"),Ui(xe.p.shipSel===e?"EN USO":"USAR",P*.73,o+_*9,P*.36,_*9,B.cyan,"suse",xe.p.shipSel===e)}function g1(n){let e=xe.p.shipSel,t=xe.p.ships[e];ee(ie(dn[e].name),P/2,_*24,_*5,"#fff"),ee(ie("Piezas de la nave que est\xE1s usando"),P/2,_*29.5,_*2.8,B.gry,"center","normal",1,P*.94);let i=n;ef.forEach((r,s)=>{let a=t.parts[s],o=us[s][a];xs(P*.05,i-_*4.5,P*.9,_*11),ee(ie(r),P/2,i-_*2.2,_*2.5,B.cyan,"center","bold",1,P*.55),ee(ie(o.n),P/2,i+_*1.2,_*3.6,"#fff","center","bold",1,P*.55);let l=o.m?o.m.map((h,f)=>h?`+${Math.round(h*100)}% ${ie(nm[f])}`:"").filter(Boolean).join(" \xB7 "):ie("Sin bonificaci\xF3n");ee(l,P/2,i+_*4.3,_*2.4,B.grn,"center","normal",1,P*.58),ee("\u25C0",P*.12,i+_*1,_*5,"#fff"),mn.push({id:"pp"+s,x:P*.05,y:i-_*4.5,w:P*.2,h:_*10.5}),ee("\u25B6",P*.88,i+_*1,_*5,"#fff"),mn.push({id:"pn"+s,x:P*.75,y:i-_*4.5,w:P*.2,h:_*10.5}),i+=_*12.5}),ee(ie("Las piezas se desbloquean con tu rango o en c\xE1psulas."),P/2,i,_*2.6,B.gry,"center","normal",1,P*.9)}function x1(n){ee(ie("TECNOLOG\xCDAS"),P/2,_*24,_*4.6,"#fff"),ee(ie("Mejoras generales para todas las naves"),P/2,_*29.5,_*2.8,B.gry,"center","normal",1,P*.94),R.save(),R.beginPath(),R.rect(0,n-_*5,P,pe-n+_*5),R.clip();let e=_*12.5,t=Math.max(0,Gu.length*e-(pe-n));da=$e(da,0,t),Gu.forEach((i,r)=>{let s=n+r*e-da;if(s<n-e||s>pe+e)return;let a=xe.p.up[r]|0,o=im[r];xs(P*.04,s-_*4.8,P*.92,_*11),ee(ie(i),P*.08,s-_*1.4,_*3.1,"#fff","left","bold",1,P*.48),ee(ie(ZM[r]),P*.08,s+_*3,_*2.3,B.gry,"left","normal",1,P*.62);for(let l=0;l<o;l++)R.fillStyle=l<a?B.org:"rgba(255,255,255,.15)",R.fillRect(P*.58+l*_*3,s-_*2.8,_*2.3,_*1.4);if(a<o){let l=sm(r,a)*10;Ui(Qt(l)+" \u25C6",P*.82,s+_*.5,P*.22,_*7,B.yel,"up"+r,Yi("cr")<l)}else ee(ie("M\xC1X"),P*.82,s+_*.5,_*3,B.grn)}),R.restore()}function y1(n){ee(ie("PINTURA Y ESTELA"),P/2,_*24,_*4.6,"#fff"),ee(ie("Gratis: personaliza tu nave como quieras"),P/2,_*29.5,_*2.8,B.gry,"center","normal",1,P*.94);let e=n;ee(ie("PINTURA"),P*.08,e,_*3,B.gry,"left","normal"),e+=_*7,Ro.forEach((t,i)=>{let r=P*(.12+i%5*.19),s=e+Math.floor(i/5)*_*13;R.beginPath(),R.arc(r,s,_*4.2,0,7),R.fillStyle=t[1]==null?"#444a58":"#"+t[1].toString(16).padStart(6,"0"),R.fill(),R.strokeStyle="rgba(255,255,255,.45)",R.lineWidth=1.5*Ut,R.stroke(),xe.p.paint===i&&(R.strokeStyle=B.yel,R.lineWidth=3*Ut,R.stroke()),ee(ie(t[0]),r,s+_*6.3,_*2.3,"#fff","center","normal",1,P*.18),mn.push({id:"paint"+i,x:r-_*5,y:s-_*5,w:_*10,h:_*12})}),e+=_*30,ee(ie("ESTELA DE LOS MOTORES"),P*.08,e,_*3,B.gry,"left","normal"),e+=_*7,Lc.forEach((t,i)=>{let r=P*(.12+i*.19);R.beginPath(),R.arc(r,e,_*4.2,0,7),R.fillStyle="#"+t[1].toString(16).padStart(6,"0"),R.fill(),xe.p.trail===i&&(R.strokeStyle="#fff",R.lineWidth=3*Ut,R.stroke()),ee(ie(t[0]),r,e+_*6.3,_*2.3,"#fff","center","normal",1,P*.18),mn.push({id:"trail"+i,x:r-_*5,y:e-_*5,w:_*10,h:_*12})})}function _1(n){ee(ie("C\xC1PSULAS ESPACIALES"),P/2,_*24,_*4.6,"#fff"),ee(Ce("Tienes {0}",Yi("caps")),P/2,_*29.5,_*3.2,B.org);let e=n,t=ma(ie("Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas."),P*.84,_*2.8);xs(P*.05,e-_*3.5,P*.9,t.length*_*4.2+_*2.6,null,.72),t.forEach(i=>{ee(i,P/2,e,_*2.8,"#fff","center","normal"),e+=_*4.2}),Ui("ABRIR C\xC1PSULA",P/2,e+_*8,P*.62,_*10,B.org,"capopen",Yi("caps")<1),wo&&(e+=_*22,xs(P*.1,e-_*6,P*.8,_*12,B.yel),ee(wo,P/2,e,_*3.6,B.yel))}function v1(n){ee(ie("TIENDA DE CRISTALES"),P/2,_*24,_*4.6,"#fff"),ee(ie("Todo se puede ganar jugando: los cristales solo aceleran"),P/2,_*29.5,_*2.6,B.gry,"center","normal",1,P*.94);let e=n;rm.forEach((t,i)=>{let r=va.find(s=>s[0]===t.give[0]);xs(P*.05,e-_*4.2,P*.9,_*8.4),ee(`${r[3]} ${Qt(t.give[1])} ${ie(r[1])}`,P*.09,e,_*2.9,r[2],"left","bold",1,P*.6),Ui(`${t.c} \u25C7`,P*.82,e,P*.2,_*6.4,"#7FFFF0","shop"+i,Yi("crys")<t.c),e+=_*9.6}),e+=_*3,ee(ie("PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY"),P/2,e,_*2.6,B.yel,"center","bold",1,P*.9),e+=_*6,KM.forEach(t=>{ee(`\u25C7 ${t[1]} \xB7 ${ie(t[0])}`,P*.09,e,_*2.7,"#7FFFF0","left","normal",1,P*.62),ee(ie(t[2]),P*.91,e,_*2.7,B.gry,"right","normal"),e+=_*5}),ee(xe.p.pass3?ie("PASE GAL\xC1CTICO: activo"):`\u2605 ${ie("Pase Gal\xE1ctico: niveles 3D 11-100")}`,P*.09,e,_*2.7,B.mag,"left","bold",1,P*.62),xe.p.pass3||ee(Ku,P*.91,e,_*2.7,B.gry,"right","normal")}function M1(n){let e=zs;if(n==="hback")xn(),af();else if(n.startsWith("tab"))hi=+n.slice(3),da=0,wo=null;else if(n==="sprev")zs=(zs+dn.length-1)%dn.length;else if(n==="snext")zs=(zs+1)%dn.length;else if(n==="sup"){let t=nf(e).evolve;t1(e)&&(fr(t?Ce("\xA1{0} evoluciona a {1}!",dn[e].name,ie(ku[xe.p.ships[e].evo])):Ce("{0} sube al nivel {1}",dn[e].name,xe.p.ships[e].lv)),Wi(.1))}else if(n==="sunlock")n1(e)&&fr(Ce("\xA1{0} desbloqueada!",dn[e].name));else if(n==="suse")xe.p.shipSel=e,xn(),fr(Ce("Pilotas la {0}",dn[e].name));else if(n.startsWith("pp")||n.startsWith("pn")){let t=+n.slice(2),i=xe.p.ships[xe.p.shipSel],r=us[t].length,s=i.parts[t];for(let o=0;o<r&&(s=(s+(n[1]==="n"?1:r-1))%r,!Wu(t,s));o++);s===i.parts[t]?fr(ie("Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas")):(i.parts[t]=s,xn());let a=us[t].map((o,l)=>l).filter(o=>!Wu(t,o));if(a.length&&s===i.parts[t]){let o=us[t][a[0]];fr(Ce("Siguiente: {0} (rango {1})",ie(o.n),o.rank))}}else if(n.startsWith("up")){let t=+n.slice(2),i=sm(t,xe.p.up[t]|0);xe.p.scrap>=i&&xe.p.up[t]<im[t]&&(xe.p.scrap-=i,xe.p.up[t]++,Sr(10),xn(),fr(Ce("{0} nivel {1}",ie(Gu[t]),xe.p.up[t])))}else if(n.startsWith("paint"))xe.p.paint=+n.slice(5),xn();else if(n.startsWith("trail"))xe.p.trail=+n.slice(5),xn();else if(n==="capopen"){let t=a1();t&&(wo=t.part?Ce("\xA1Pieza nueva: {0} ({1})!",ie(us[t.part[0]][t.part[1]].n),ie(ef[t.part[0]])):`+${Qt(t.n)} ${ie(va.find(i=>i[0]===t.k)[1])}`,Wi(.08))}else if(n.startsWith("shop")){let t=rm[+n.slice(4)];Co({crys:t.c})&&(Pi(t.give[0],t.give[1]),xn(),fr(`+${Qt(t.give[1])} ${ie(va.find(i=>i[0]===t.give[0])[1])}`))}}function E1(n){br+=n,of(),ee(ie("ARTEFACTO ALIEN\xCDGENA"),P/2,_*10,_*5,"#C8F7FF");let e=bo();if(Un){let t=Ac[Un.rar];R.save(),R.shadowColor=t,R.shadowBlur=_*4,ee(ie(Op[Un.rar]),P/2,_*18,_*7,t),R.restore(),Un.n>1&&ee(Ce("{0} artefactos abiertos \xB7 mejor rareza",Un.n),P/2,_*25,_*2.8,B.gry,"center","normal");let i=pe*.6;for(let r in Un.got){let s=va.find(a=>a[0]===r);ee(`${s[3]} +${Qt(Un.got[r])} ${ie(s[1])}`,P/2,i,_*3.3,s[2]),i+=_*5.2}typeof xe.p.cores=="number"&&(ee(Ce("+{0} carga de energ\xEDa",Un.n||1),P/2,i,_*3,B.cyan),i+=_*5.2)}else{if(ee(e?e>1?Ce("\xD7{0} \xB7 se abren todos a la vez",e):ie("Listo para abrir"):ie("Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s"),P/2,_*17,_*3,e?B.grn:B.gry,"center","normal"),e>1&&(R.save(),R.fillStyle=B.red,R.beginPath(),R.arc(P*.66,pe*.24,_*5,0,7),R.fill(),R.restore(),ee("\xD7"+e,P*.66,pe*.24,_*4,"#fff")),e){let s=.6+.4*Math.sin(br*5);ee(ie(e>1?"Toca el artefacto para abrirlos":"Toca el artefacto para abrirlo"),P/2,pe*.55,_*3.4,"#fff","center","bold",s),mn.push({id:"artopen",x:P*.15,y:pe*.2,w:P*.7,h:pe*.4})}let t=lm(ps(xe.p.xp).lv,xe.p.chestStreak),i=t.reduce((s,a)=>s+a,0),r=pe*.7;ee(ie("PROBABILIDADES SEG\xDAN TU RANGO"),P/2,r,_*2.6,B.gry),r+=_*5,Op.forEach((s,a)=>{let o=P*(.1+a%3*.3)+P*.05,l=r+Math.floor(a/3)*_*6;ee(`${ie(s)} ${(t[a]/i*100).toFixed(1)}%`,o+P*.04,l,_*2.5,Ac[a])})}Ui("VOLVER",P/2,pe-_*11,P*.6,_*10,B.pur,"hback")}function S1(n){if(n==="hback")af();else if(n==="artopen"){let e=r1();if(e){Un=e,br=0;for(let t=0;t<70;t++)Ri.push({x:0,y:-10.8,z:-2,vx:X(-12,12),vy:X(-12,12),vz:X(-12,12),t:0,life:X(.6,1.4),col:Ac[e.rar]});Wi(.2),bt(523,.2,"triangle",.07,1046)}}else n==="artagain"&&(Un=null,br=0)}function b1(){of();let n=ps(xe.p.xp);ee(ie("RANGO GAL\xC1CTICO"),P/2,_*10,_*6,B.yel),ee(ie(n.name),P/2,_*21,_*8,"#fff"),ee(Ce("Nivel {0}",n.lv),P/2,_*29,_*4.8,B.cyan),R.fillStyle="rgba(255,255,255,.12)",R.fillRect(P*.1,_*33.5,P*.8,_*2.6),R.fillStyle=B.cyan,R.fillRect(P*.1,_*33.5,P*.8*(n.need?n.into/n.need:1),_*2.6),ee(n.need?Ce("{0} / {1} EXP",Qt(n.into),Qt(n.need)):ie("\xA1Rango m\xE1ximo!"),P/2,_*40,_*3.4,"#fff","center","normal");let e=_*47,t=pe-_*35,i=$e((t-e-_*30)/11,_*4,_*6.2),r=Math.min(_*4,i*.7);xs(P*.05,e-i*.7,P*.9,i*11+i*.4,null,.55);let s=e;ju.forEach((o,l)=>{let h=l===10?100:l===0?1:l*10,f=l===10?100:l*10+9,c=n.lv>=h&&n.lv<=f;ee(l===10?"100":`${h}-${f}`,P*.1,s,r,c?B.yel:B.gry,"left",c?"bold":"normal"),ee(ie(o),P*.36,s,r*1.05,c?B.yel:"#dde","left",c?"bold":"normal",1,P*.56),s+=i}),s+=i*.6,ee(ie("PR\xD3XIMOS DESBLOQUEOS"),P/2,s,_*3.6,B.grn),s+=_*6;let a=[];dn.forEach(o=>{o.rank>n.lv&&a.push([o.rank,Ce("Nave {0}",ie(o.name))])}),us.forEach((o,l)=>o.forEach(h=>{h.rank>n.lv&&a.push([h.rank,Ce("{0}: {1}",ie(ef[l]),ie(h.n))])})),a.sort((o,l)=>o[0]-l[0]).slice(0,4).forEach(o=>{ee(`${ie("Rango")} ${o[0]} \xB7 ${o[1]}`,P/2,s,_*3.4,"#fff","center","normal",1,P*.9),s+=_*5.2}),ma(ie("Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves."),P*.88,_*3).forEach((o,l)=>ee(o,P/2,pe-_*31+l*_*4.2,_*3,B.gry,"center","normal")),Ui("VOLVER",P/2,pe-_*11,P*.6,_*10,B.pur,"hback")}function T1(){let n=new wt,e=new j(new ls(1.4,0),new Mi({color:2241348,metalness:.6,roughness:.15,clearcoat:1,emissive:2779903,emissiveIntensity:.9,flatShading:!0}));n.add(e),n.userData.core=e;let t=new j(new oi(.8,0),new ot({color:vt(8965375,2.5),toneMapped:!1}));n.add(t),n.userData.inner=t;let i=[];for(let a=0;a<3;a++){let o=new j(new cn(2.1+a*.45,.05,8,80),new ot({color:vt(6728447,2),toneMapped:!1,transparent:!0,opacity:.8}));o.rotation.set(Math.random()*3,Math.random()*3,0),n.add(o),i.push(o)}n.userData.rings=i;let r=pn(6728447,9,.5);n.add(r),n.userData.halo=r;let s=[];for(let a=0;a<6;a++){let o=new j(new Gl(.3,0),e.material);n.add(o),s.push(o)}return n.userData.shards=s,n}function w1(n){if(ge===Ws&&hi<=1){let t=hi===1?xe.p.shipSel:zs,i=xe.p.ships[t],r=Po(t),s=[t,r.tier,i.parts.join(""),xe.p.paint,xe.p.trail].join("|");s!==Hp&&(bi&&mt.remove(bi),bi=cm(t,r.tier,i.parts,Ro[xe.p.paint][1],Lc[xe.p.trail][1]),Hp=s,mt.add(bi)),bi.visible=!0,Xu+=n*.5,bi.position.set(0,11.6,6),bi.rotation.set(.45,Xu,0),bi.scale.setScalar(1.05),i.own||bi.traverse(a=>{a.material&&a.material.color&&!a.userData.dim&&(a.userData.dim=1)})}else bi&&(bi.visible=!1);if(ge===Sa){Hn||(Hn=T1(),mt.add(Hn)),Hn.visible=!Un||br<.25;let t=Un?Ac[Un.rar]:"#66aaff",i=new Ue(t);Hn.position.set(0,10.8,2),Hn.rotation.y+=n*(bo()?.9:.3);let r=bo()?1+Math.sin(Ie*4)*.06:1;Hn.scale.setScalar(r*(Un?1+br*4:1)),Hn.userData.core.material.emissive.copy(i),Hn.userData.inner.material.color.copy(i).multiplyScalar(2.5),Hn.userData.halo.material.color.copy(i).multiplyScalar(2),Hn.userData.rings.forEach((s,a)=>{s.rotation.x+=n*(.4+a*.3),s.rotation.y+=n*(.3+a*.2),s.material.color.copy(i).multiplyScalar(2)}),Hn.userData.shards.forEach((s,a)=>{let o=Ie*.8+a/6*Math.PI*2;s.position.set(Math.cos(o)*3.2,Math.sin(o*1.3)*1.2,Math.sin(o)*3.2),s.rotation.set(Ie*2,Ie*3,0)})}else Hn&&(Hn.visible=!1)}var A1={on:(()=>{try{let n=localStorage.getItem("esq_music");return n===null?!0:JSON.parse(n)}catch{return!0}})(),ac:null,gain:null,src:null,buf:null,busy:!1,VOL:.13,start(){if(!this.on||this.src||this.busy)return;try{this.ac=this.ac||new(window.AudioContext||window.webkitAudioContext)}catch{return}this.ac.state==="suspended"&&this.ac.resume();let n=()=>{this.gain=this.ac.createGain(),this.gain.gain.setValueAtTime(0,this.ac.currentTime),this.gain.gain.linearRampToValueAtTime(this.VOL,this.ac.currentTime+2.5),this.gain.connect(this.ac.destination),this.src=this.ac.createBufferSource(),this.src.buffer=this.buf,this.src.loop=!0,this.src.connect(this.gain),this.src.start()};if(this.buf)return n();this.busy=!0,fetch("musica.mp3").then(e=>e.arrayBuffer()).then(e=>new Promise((t,i)=>this.ac.decodeAudioData(e,t,i))).then(e=>{this.buf=e,this.busy=!1,this.on&&n()}).catch(()=>{this.busy=!1})},stop(){if(this.src){try{this.src.stop()}catch{}this.src.disconnect(),this.src=null}},toggle(){this.on=!this.on;try{localStorage.setItem("esq_music",JSON.stringify(this.on))}catch{}return this.on?this.start():this.stop(),this.on}};function um(){if(xn(),gs)try{gs.close()}catch{}else if(tm)try{parent.postMessage({h3d:"close"},"*")}catch{}else location.href="index.html"}function R1(){xn(),rf("hangar")}tf();var lf=xe.p.up,tt=n=>lf[n]|0;window.__h3dState=()=>ge;window.__h3dRefresh=()=>{tf(),lf=xe.p.up,typeof Mc=="function"&&Mc()};window.__h3dBack=()=>ge===Et?(ge=jn,!0):ge===jn||ge===Ea||ge===Ao?(ge=Fn,Rc(),!0):ge===Ws||ge===Sa||ge===Io?(xn(),Ma!=="3d"?!1:(ge=Fn,!0)):!1;var Zi=document.getElementById("c"),R=Zi.getContext("2d"),P=0,pe=0,_=1,Ut=1;function qu(){Ut=Math.min(window.devicePixelRatio||1,2);let n=getComputedStyle(document.body),e=window.innerWidth,t=Math.max(200,window.innerHeight-(parseFloat(n.paddingTop)||0)-(parseFloat(n.paddingBottom)||0)),i=Math.min(e,t*.62);for(let r of[Zi,yc])r.style.width=i+"px",r.style.height=t+"px";document.getElementById("wrap").style.width=i+"px",P=Zi.width=Math.round(i*Ut),pe=Zi.height=Math.round(t*Ut),_=P/100,$u()}window.addEventListener("resize",qu);function C1(){for(let e of _n){let t=ao(e.x,e.y,e.z);if(!t)continue;let i=Math.max(_*3.5,(e.r||8)*t[2]*1.15);R.strokeStyle=B.cyan,R.lineWidth=2.5*Ut,R.save(),R.translate(t[0],t[1]),R.rotate(Ie*3),R.beginPath();for(let r=0;r<4;r++)R.rotate(Math.PI/2),R.moveTo(i,i*.45),R.lineTo(i,i),R.lineTo(i*.45,i);R.stroke(),R.restore()}if(ei){let e=ao(O.x,O.y,O.zs+30);e&&(R.strokeStyle=B.cyan,R.globalAlpha=.7,R.lineWidth=1.5*Ut,R.beginPath(),R.arc(e[0],e[1],_*(11+Math.sin(Ie*10)*2),0,7),R.stroke(),R.globalAlpha=1,ee(`${_n.length}/8`,e[0],e[1]-_*15,_*3.6,B.cyan))}for(let e of _r){let t=ao(e.x,e.y-e.t*3,e.z);t&&(R.save(),R.shadowColor=e.col,R.shadowBlur=_*2,ee(e.s,t[0],t[1],_*4.4,e.col,"center","bold",1-e.t/1.1),R.restore())}if(ve&&ve.phase===2){for(let e of Fe)if(e.type==="core"){let t=ao(e.x,e.y,e.z),i=ao(ve.x,ve.y,ve.z);t&&i&&(R.strokeStyle=B.yel,R.globalAlpha=.45,R.lineWidth=2*Ut,R.beginPath(),R.moveTo(t[0],t[1]),R.lineTo(i[0],i[1]),R.stroke(),R.globalAlpha=1)}}let n=R.createRadialGradient(P/2,pe/2,pe*.3,P/2,pe/2,pe*.75);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,.45)"),R.fillStyle=n,R.fillRect(0,0,P,pe),_a>0&&(R.globalAlpha=_a*1.4,R.fillStyle=B.red,R.fillRect(0,0,P,pe),R.globalAlpha=1)}function Rc(){Fe=[],gn=[],Xi=[],Ri=[],_r=[],_n=[],ei=!1,ve=null}var Yu=performance.now(),Lu=0,ac=0;function P1(n){if(SM(n),R.clearRect(0,0,P,pe),mn.length=0,ge===Fn){kM();return}if(ge===Ws){p1(n);return}if(ge===Sa){E1(n);return}if(ge===Io){b1();return}C1(),(ge===Et||ge===jn)&&HM(),ge===Ao&&GM(),ge===Ea&&VM(),ge===jn&&WM()}function fm(n){let e=(n-Yu)/1e3,t=Math.min(.05,e);Yu=n,ge===Et&&(Lu+=e,ac++,ac>=90&&(ac/Lu<38&&lo>.6&&(lo=Math.max(.6,lo-.2),$u(),lo<=.6&&(_c.enabled=!1)),Lu=0,ac=0));try{ge!==jn&&(ge===Ea&&($p+=t),FM(t)),P1(ge===jn?0:t)}catch(i){console.error(i)}requestAnimationFrame(fm)}function I1(){qu(),R.fillStyle="#05081A",R.fillRect(0,0,P,pe),ee(ie("Cargando\u2026"),P/2,pe/2,_*4.5,B.cyan),setTimeout(()=>{try{_M()}catch(n){console.error(n),R.fillStyle="#05081A",R.fillRect(0,0,P,pe),ma(ie("Tu dispositivo no admite gr\xE1ficos 3D (WebGL)."),P*.8,_*4).forEach((t,i)=>ee(t,P/2,pe/2+i*_*6,_*4,B.red));return}qu(),rf(Ma),Yu=performance.now(),requestAnimationFrame(fm)},30)}I1();var Nn=null,kp=0,Cc=null,Qn=null,cf=()=>({x:P-_*7,y0:pe*.42,y1:pe*.86});function L1(n,e){let t=cf();return ge===Et&&n>P-_*15&&e>t.y0-_*6&&e<t.y1+_*6}function dm(n){let e=cf(),t=$e((e.y1-n)/(e.y1-e.y0),0,1);O.tz=Mr+t*(xo-Mr)}var D1=()=>be*2.6/P;function xc(n){let e=Zi.getBoundingClientRect();return[(n.clientX-e.left)*Ut,(n.clientY-e.top)*Ut]}function N1(n,e){for(let t=mn.length-1;t>=0;t--){let i=mn[t];if(n>=i.x&&n<=i.x+i.w&&e>=i.y&&e<=i.y+i.h)return i.id}return null}function pm(n){if(bt(660,.06,"square",.04),ge===Ws){M1(n);return}if(ge===Sa){S1(n);return}if(ge===Io){n==="hback"&&af();return}if(n==="secprev"){Ai--;return}if(n==="secnext"){Ai++;return}n&&n.startsWith("lv")?ua(+n.slice(2)):n==="back"?um():n==="taller"?R1():n==="comfort"?(yr=!yr,Ji.set("h3d_comfort",yr)):n==="next"?Mo(nn+1)&&ua(nn+1):n==="freeagain"?ua(-1):n==="gosector"?(ge=Fn,Rc(),fa=0,Ai=Math.floor((nn+1)/5)):n==="tabadv"?fa=0:n==="tabfree"?fa=1:n==="playfree"?ua(-1):n==="buysec"?AM(Ic(Ai*5))?(sf="",bt(880,.2,"square",.06,1320)):bt(140,.2,"sawtooth",.05):n==="pass3"?To=3:n==="retry"?ua(nn):n==="menu"?(ge=Fn,Rc(),qi||(Ai=Math.floor(nn/5)),fa=qi?1:0):n==="resume"&&(ge=Et)}function hf(){if(_n.length){let n=_n.length;n>=2&&yn(Ce("\xA1FIJADOS x{0}!",n),O.x,O.y-3,0,B.cyan);for(let e of _n)gn.push({x:O.x,y:O.y,z:O.zs+1,vx:X(-20,20),vy:X(-25,-5),vz:30,target:e,mult:n});bt(500,.25,"sawtooth",.05,1600)}_n=[],ei=!1}function Zu(){O.rollCd>0||ge!==Et||(O.roll=.6,O.rollCd=2.5*(1-.2*tt(5)),yn(ie("\xA1TONEL!"),O.x,O.y-2.5,0,B.wht),bt(400,.3,"sine",.05,1200))}Zi.addEventListener("pointerdown",n=>{Gp(),!gs&&!tm&&A1.start();let[e,t]=xc(n);if(Zi.setPointerCapture(n.pointerId),ge===Et&&Math.hypot(e-(P-_*7),t-_*7)<_*6){ge=jn;return}if(ge===Et&&Math.hypot(e-_*8,t-(pe-_*9))<_*6){Zu();return}if(ge===Et&&pi>0&&Math.hypot(e-_*8,t-(pe-_*21))<_*6){jp();return}if(ge!==Et){Qn={id:n.pointerId,x:e,y:t,lx:e,ly:t,moved:0};return}if(L1(e,t)){Cc=n.pointerId,dm(t);return}let i=performance.now();i-kp<280&&Zu(),kp=i,Nn={id:n.pointerId,x:e,y:t,sx:O.tx,sy:O.ty,still:0,lx:e,ly:t,t:i}});Zi.addEventListener("pointermove",n=>{if(Qn&&n.pointerId===Qn.id){let[r,s]=xc(n),a=s-Qn.ly,o=r-Qn.lx;Qn.moved+=Math.abs(o)+Math.abs(a),ge===Ws&&hi===2&&(da-=a),ge===Ws&&hi<=1&&Qn.y<pe*.38&&(Xu+=o*.01),Qn.lx=r,Qn.ly=s;return}if(Cc===n.pointerId&&ge===Et){dm(xc(n)[1]);return}if(!Nn||n.pointerId!==Nn.id||ge!==Et)return;let[e,t]=xc(n),i=D1();O.tx=$e(O.tx+(e-Nn.lx)*i,-be,be),O.ty=$e(O.ty+(t-Nn.ly)*i*.9,yt,_t),Math.hypot(e-Nn.lx,t-Nn.ly)>3*Ut&&(Nn.t=performance.now(),ei&&hf()),Nn.lx=e,Nn.ly=t});var mm=n=>{if(Qn&&n.pointerId===Qn.id){let e=Qn;if(Qn=null,e.moved<12*Ut){let t=N1(e.x,e.y);t&&pm(t)}return}Cc===n.pointerId&&(Cc=null),Nn&&n.pointerId===Nn.id&&(Nn=null,ei&&hf())};Zi.addEventListener("pointerup",mm);Zi.addEventListener("pointercancel",mm);setInterval(()=>{Nn&&ge===Et&&!ei&&performance.now()-Nn.t>350&&(ei=!0,po=0,bt(900,.08,"sine",.04))},50);var Vi={};addEventListener("keydown",n=>{Gp(),Vi[n.key.toLowerCase()]=!0,n.key==="Escape"&&(ge===Et?ge=jn:ge===jn&&(ge=Et)),n.key==="Shift"&&Zu(),(n.key==="b"||n.key==="B")&&jp(),n.key===" "&&ge===Et&&!ei&&(ei=!0,po=0,n.preventDefault()),n.key==="Enter"&&ge===Ea&&pm(ci?"next":"retry")});addEventListener("keyup",n=>{Vi[n.key.toLowerCase()]=!1,n.key===" "&&ei&&hf()});setInterval(()=>{if(ge!==Et)return;let n=.32;(Vi.arrowleft||Vi.a)&&(O.tx=$e(O.tx-n,-be,be)),(Vi.arrowright||Vi.d)&&(O.tx=$e(O.tx+n,-be,be)),Vi.arrowup&&(O.ty=$e(O.ty-n*.8,yt,_t)),Vi.arrowdown&&(O.ty=$e(O.ty+n*.8,yt,_t)),Vi.w&&(O.tz=$e(O.tz+n,Mr,xo)),Vi.s&&(O.tz=$e(O.tz-n,Mr,xo))},16);document.addEventListener("visibilitychange",()=>{document.hidden&&ge===Et&&(ge=jn)});window.__h3d={dbg:()=>({SUMUP:bc,DENS:wi,ARMOR:gr,counter:kt,t:Ie}),startLevel:ua,get state(){return ge},set t(n){Ie=n},finish:(n,e)=>Ii(n,e),objs:()=>Fe,setShip:(n,e)=>{O.tx=n,O.ty=e}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
