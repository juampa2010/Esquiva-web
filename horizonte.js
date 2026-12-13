(()=>{var Jh="160";var jp=0,$u=1,em=2;var Nd=1,tm=2,Wi=3,gs=0,nn=1,xn=2;var Ai=0,zr=1,Dn=2,Ku=3,Qu=4,nm=5,Xs=100,im=101,sm=102,ju=103,ef=104,rm=200,am=201,om=202,lm=203,ih=204,sh=205,cm=206,hm=207,um=208,fm=209,dm=210,pm=211,mm=212,gm=213,xm=214,ym=0,_m=1,vm=2,$o=3,Mm=4,Em=5,Sm=6,bm=7,Ud=0,Tm=1,wm=2,ps=0,$h=1,Kh=2,Qh=3,Wa=4,Am=5,jh=6;var Od=300,Gr=301,Vr=302,rh=303,ah=304,Il=306,Ks=1e3,fi=1001,oh=1002,Tn=1003,tf=1004;var Mc=1005;var Qn=1006,Rm=1007;var Aa=1008;var ms=1009,Cm=1010,Pm=1011,eu=1012,Fd=1013,fs=1014,ds=1015,pi=1016,Bd=1017,zd=1018,Zs=1020,Im=1021,di=1023,Lm=1024,Dm=1025,Js=1026,Wr=1027,Nm=1028,Hd=1029,Um=1030,kd=1031,Gd=1033,Ec=33776,Sc=33777,bc=33778,Tc=33779,nf=35840,sf=35841,rf=35842,af=35843,Vd=36196,of=37492,lf=37496,cf=37808,hf=37809,uf=37810,ff=37811,df=37812,pf=37813,mf=37814,gf=37815,xf=37816,yf=37817,_f=37818,vf=37819,Mf=37820,Ef=37821,wc=36492,Sf=36494,bf=36495,Om=36283,Tf=36284,wf=36285,Af=36286;var Ko=2300,Qo=2301,Ac=2302,Rf=2400,Cf=2401,Pf=2402;var Wd=3e3,$s=3001,Fm=3200,Bm=3201,Xd=0,zm=1,jn="",Yt="srgb",Yi="srgb-linear",tu="display-p3",Ll="display-p3-linear",jo="linear",Tt="srgb",el="rec709",tl="p3";var gr=7680;var If=519,Hm=512,km=513,Gm=514,qd=515,Vm=516,Wm=517,Xm=518,qm=519,lh=35044,Dl=35048;var Lf="300 es",ch=1035,qi=2e3,nl=2001,xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,va=Math.PI/180,Ra=180/Math.PI;function Ri(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function $t(n,e,t){return Math.max(e,Math.min(t,n))}function nu(n,e){return(n%e+e)%e}function Ym(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Zm(n,e,t){return n!==e?(t-n)/(e-n):0}function Ma(n,e,t){return(1-t)*n+t*e}function Jm(n,e,t,i){return Ma(n,e,1-Math.exp(-t*i))}function $m(n,e=1){return e-Math.abs(nu(n,e*2)-e)}function Km(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function eg(n,e){return n+Math.random()*(e-n)}function tg(n){return n*(.5-Math.random())}function ng(n){n!==void 0&&(Df=n);let e=Df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ig(n){return n*va}function sg(n){return n*Ra}function hh(n){return(n&n-1)===0&&n!==0}function rg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function il(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ag(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Xa={DEG2RAD:va,RAD2DEG:Ra,generateUUID:Ri,clamp:$t,euclideanModulo:nu,mapLinear:Ym,inverseLerp:Zm,lerp:Ma,damp:Jm,pingpong:$m,smoothstep:Km,smootherstep:Qm,randInt:jm,randFloat:eg,randFloatSpread:tg,seededRandom:ng,degToRad:ig,radToDeg:sg,isPowerOfTwo:hh,ceilPowerOfTwo:rg,floorPowerOfTwo:il,setQuaternionFromProperEuler:ag,normalize:bt,denormalize:wi},re=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],x=s[0],m=s[3],d=s[6],v=s[1],y=s[4],b=s[7],C=s[2],A=s[5],R=s[8];return r[0]=a*x+o*v+l*C,r[3]=a*m+o*y+l*A,r[6]=a*d+o*b+l*R,r[1]=c*x+u*v+h*C,r[4]=c*m+u*y+h*A,r[7]=c*d+u*b+h*R,r[2]=f*x+p*v+g*C,r[5]=f*m+p*y+g*A,r[8]=f*d+p*b+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,g=t*h+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new lt;function Yd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function og(){let n=sl("canvas");return n.style.display="block",n}var Nf={};function Ea(n){n in Nf||(Nf[n]=!0,console.warn(n))}var Uf=new lt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Of=new lt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),yo={[Yi]:{transfer:jo,primaries:el,toReference:n=>n,fromReference:n=>n},[Yt]:{transfer:Tt,primaries:el,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ll]:{transfer:jo,primaries:tl,toReference:n=>n.applyMatrix3(Of),fromReference:n=>n.applyMatrix3(Uf)},[tu]:{transfer:Tt,primaries:tl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Of),fromReference:n=>n.applyMatrix3(Uf).convertLinearToSRGB()}},lg=new Set([Yi,Ll]),yt={enabled:!0,_workingColorSpace:Yi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!lg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=yo[e].toReference,s=yo[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return yo[n].primaries},getTransfer:function(n){return n===jn?jo:yo[n].transfer}};function Hr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xr,rl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xr===void 0&&(xr=sl("canvas")),xr.width=e.width,xr.height=e.height;let i=xr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=xr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=sl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hr(t[i]/255)*255):t[i]=Hr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cg=0,al=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ri(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pc(s[a].image)):r.push(Pc(s[a]))}else r=Pc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Pc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hg=0,ei=class n extends xs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=fi,s=fi,r=Qn,a=Aa,o=di,l=ms,c=n.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Ri(),this.name="",this.source=new al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Ea("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===$s?Yt:jn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ks:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case oh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ks:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case oh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ea("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Yt?$s:Wd}set encoding(e){Ea("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===$s?Yt:jn}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=Od;ei.DEFAULT_ANISOTROPY=1;var Ut=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(p+1)/2,C=(d+1)/2,A=(u+f)/4,R=(h+x)/4,H=(g+m)/4;return y>b&&y>C?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=R/i):b>C?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=A/s,r=H/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=R/r,s=H/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uh=class extends xs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Ea("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===$s?Yt:jn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new ei(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new al(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends uh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ol=class extends ei{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fh=class extends ei{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ys=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==p||u!==g){let m=1-o,d=l*f+c*p+u*g+h*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let C=Math.sqrt(y),A=Math.atan2(C,d*v);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}let b=o*v;if(l=l*m+f*b,c=c*m+p*b,u=u*m+g*b,h=h*m+x*b,m===1-o){let C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-o*p,e[t+2]=c*g+u*p+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ic=new I,Ff=new ys,Qs=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fa),vo.subVectors(this.max,fa),yr.subVectors(e.a,fa),_r.subVectors(e.b,fa),vr.subVectors(e.c,fa),os.subVectors(_r,yr),ls.subVectors(vr,_r),Hs.subVectors(yr,vr);let t=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Hs.z,Hs.y,os.z,0,-os.x,ls.z,0,-ls.x,Hs.z,0,-Hs.x,-os.y,os.x,0,-ls.y,ls.x,0,-Hs.y,Hs.x,0];return!Lc(t,yr,_r,vr,vo)||(t=[1,0,0,0,1,0,0,0,1],!Lc(t,yr,_r,vr,vo))?!1:(Mo.crossVectors(os,ls),t=[Mo.x,Mo.y,Mo.z],Lc(t,yr,_r,vr,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zi=[new I,new I,new I,new I,new I,new I,new I,new I],ci=new I,_o=new Qs,yr=new I,_r=new I,vr=new I,os=new I,ls=new I,Hs=new I,fa=new I,vo=new I,Mo=new I,ks=new I;function Lc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ks.fromArray(n,r);let o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=e.dot(ks),c=t.dot(ks),u=i.dot(ks);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ug=new Qs,da=new I,Dc=new I,js=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ug.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(da,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(Dc)),this.expandByPoint(da.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hi=new I,Nc=new I,Eo=new I,cs=new I,Uc=new I,So=new I,Oc=new I,Ca=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Nc.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),cs.copy(this.origin).sub(Nc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=cs.dot(this.direction),l=-cs.dot(Eo),c=cs.lengthSq(),u=Math.abs(1-a*a),h,f,p,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nc).addScaledVector(Eo,f),p}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);let i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,i,s,r){Uc.subVectors(t,e),So.subVectors(i,e),Oc.crossVectors(Uc,So);let a=this.direction.dot(Oc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;cs.subVectors(this.origin,e);let l=o*this.direction.dot(So.crossVectors(cs,So));if(l<0)return null;let c=o*this.direction.dot(Uc.cross(cs));if(c<0||l+c>a)return null;let u=-o*cs.dot(Oc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,f,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,f,p,g,x,m)}set(e,t,i,s,r,a,o,l,c,u,h,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Mr.setFromMatrixColumn(e,0).length(),r=1/Mr.setFromMatrixColumn(e,1).length(),a=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fg,e,dg)}lookAt(e,t,i){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),hs.crossVectors(i,Bn),hs.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),hs.crossVectors(i,Bn)),hs.normalize(),bo.crossVectors(Bn,hs),s[0]=hs.x,s[4]=bo.x,s[8]=Bn.x,s[1]=hs.y,s[5]=bo.y,s[9]=Bn.y,s[2]=hs.z,s[6]=bo.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],v=i[3],y=i[7],b=i[11],C=i[15],A=s[0],R=s[4],H=s[8],M=s[12],S=s[1],U=s[5],z=s[9],Y=s[13],P=s[2],B=s[6],G=s[10],K=s[14],j=s[3],Q=s[7],le=s[11],oe=s[15];return r[0]=a*A+o*S+l*P+c*j,r[4]=a*R+o*U+l*B+c*Q,r[8]=a*H+o*z+l*G+c*le,r[12]=a*M+o*Y+l*K+c*oe,r[1]=u*A+h*S+f*P+p*j,r[5]=u*R+h*U+f*B+p*Q,r[9]=u*H+h*z+f*G+p*le,r[13]=u*M+h*Y+f*K+p*oe,r[2]=g*A+x*S+m*P+d*j,r[6]=g*R+x*U+m*B+d*Q,r[10]=g*H+x*z+m*G+d*le,r[14]=g*M+x*Y+m*K+d*oe,r[3]=v*A+y*S+b*P+C*j,r[7]=v*R+y*U+b*B+C*Q,r[11]=v*H+y*z+b*G+C*le,r[15]=v*M+y*Y+b*K+C*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*h-s*c*h-r*o*f+i*c*f+s*o*p-i*l*p)+x*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*u-r*l*u)+m*(+t*c*h-t*o*p-r*a*h+i*a*p+r*o*u-i*c*u)+d*(-s*o*u-t*l*h+t*o*f+s*a*h-i*a*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=h*m*c-x*f*c+x*l*p-o*m*p-h*l*d+o*f*d,y=g*f*c-u*m*c-g*l*p+a*m*p+u*l*d-a*f*d,b=u*x*c-g*h*c+g*o*p-a*x*p-u*o*d+a*h*d,C=g*h*l-u*x*l-g*o*f+a*x*f+u*o*m-a*h*m,A=t*v+i*y+s*b+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=v*R,e[1]=(x*f*r-h*m*r-x*s*p+i*m*p+h*s*d-i*f*d)*R,e[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*d+i*l*d)*R,e[3]=(h*l*r-o*f*r-h*s*c+i*f*c+o*s*p-i*l*p)*R,e[4]=y*R,e[5]=(u*m*r-g*f*r+g*s*p-t*m*p-u*s*d+t*f*d)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*d-t*l*d)*R,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*p+t*l*p)*R,e[8]=b*R,e[9]=(g*h*r-u*x*r-g*i*p+t*x*p+u*i*d-t*h*d)*R,e[10]=(a*x*r-g*o*r+g*i*c-t*x*c-a*i*d+t*o*d)*R,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*p-t*o*p)*R,e[12]=C*R,e[13]=(u*x*s-g*h*s+g*i*f-t*x*f-u*i*m+t*h*m)*R,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*m-t*o*m)*R,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*f+t*o*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,g=r*h,x=a*u,m=a*h,d=o*h,v=l*c,y=l*u,b=l*h,C=i.x,A=i.y,R=i.z;return s[0]=(1-(x+d))*C,s[1]=(p+b)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(p-b)*A,s[5]=(1-(f+d))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+y)*R,s[9]=(m-v)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),o=Mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hi.copy(this);let c=1/r,u=1/a,h=1/o;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,t.setFromRotationMatrix(hi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=qi){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),p,g;if(o===qi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===nl)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=qi){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),f=(t+e)*c,p=(i+s)*u,g,x;if(o===qi)g=(a+r)*h,x=-2*h;else if(o===nl)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Mr=new I,hi=new zt,fg=new I(0,0,0),dg=new I(1,1,1),hs=new I,bo=new I,Bn=new I,Bf=new zt,zf=new ys,ll=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zf.setFromEuler(this),this.setFromQuaternion(zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ll.DEFAULT_ORDER="XYZ";var cl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pg=0,Hf=new I,Er=new ys,ki=new zt,To=new I,pa=new I,mg=new I,gg=new ys,kf=new I(1,0,0),Gf=new I(0,1,0),Vf=new I(0,0,1),xg={type:"added"},yg={type:"removed"},sn=class n extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new ll,i=new ys,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new lt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(kf,e)}rotateY(e){return this.rotateOnAxis(Gf,e)}rotateZ(e){return this.rotateOnAxis(Vf,e)}translateOnAxis(e,t){return Hf.copy(e).applyQuaternion(this.quaternion),this.position.add(Hf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kf,e)}translateY(e){return this.translateOnAxis(Gf,e)}translateZ(e){return this.translateOnAxis(Vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?To.copy(e):To.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(pa,To,this.up):ki.lookAt(To,pa,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(ki),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(xg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};sn.DEFAULT_UP=new I(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new I,Gi=new I,Fc=new I,Vi=new I,Sr=new I,br=new I,Wf=new I,Bc=new I,zc=new I,Hc=new I,wo=!1,Ys=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ui.subVectors(s,t),Gi.subVectors(i,t),Fc.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Gi),l=ui.dot(Fc),c=Gi.dot(Gi),u=Gi.dot(Fc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getUV(e,t,i,s,r,a,o,l){return wo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),wo=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static isFrontFacing(e,t,i,s){return ui.subVectors(i,t),Gi.subVectors(e,t),ui.cross(Gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ui.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return wo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),wo=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Sr.subVectors(s,i),br.subVectors(r,i),Bc.subVectors(e,i);let l=Sr.dot(Bc),c=br.dot(Bc);if(l<=0&&c<=0)return t.copy(i);zc.subVectors(e,s);let u=Sr.dot(zc),h=br.dot(zc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Sr,a);Hc.subVectors(e,r);let p=Sr.dot(Hc),g=br.dot(Hc);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(br,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Wf.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Wf,o);let d=1/(m+x+f);return a=x*d,o=f*d,t.copy(i).addScaledVector(Sr,a).addScaledVector(br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function kc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=nu(e,1),t=$t(t,0,1),i=$t(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=kc(a,r,e+1/3),this.g=kc(a,r,e),this.b=kc(a,r,e-1/3)}return yt.toWorkingColorSpace(this,s),this}setStyle(e,t=Yt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let i=Zd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}copyLinearToSRGB(e){return this.r=Cc(e.r),this.g=Cc(e.g),this.b=Cc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return yt.fromWorkingColorSpace(mn.copy(this),e),Math.round($t(mn.r*255,0,255))*65536+Math.round($t(mn.g*255,0,255))*256+Math.round($t(mn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.fromWorkingColorSpace(mn.copy(this),t);let i=mn.r,s=mn.g,r=mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Yt){yt.fromWorkingColorSpace(mn.copy(this),e);let t=mn.r,i=mn.g,s=mn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(Ao);let i=Ma(us.h,Ao.h,t),s=Ma(us.s,Ao.s,t),r=Ma(us.l,Ao.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new De;De.NAMES=Zd;var _g=0,Ci=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=zr,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=$o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zr&&(i.blending=this.blending),this.side!==gs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ih&&(i.blendSrc=this.blendSrc),this.blendDst!==sh&&(i.blendDst=this.blendDst),this.blendEquation!==Xs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$o&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==If&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ft=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new I,Ro=new re,Ct=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ds,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lh&&(e.usage=this.usage),e}};var hl=class extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ul=class extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}};var vg=0,Kn=new zt,Gc=new sn,Tr=new I,zn=new Qs,ma=new Qs,tn=new I,Lt=class n extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yd(e)?ul:hl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return Gc.lookAt(e),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ct(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ma.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(zn.min,ma.min),zn.expandByPoint(tn),tn.addVectors(zn.max,ma.max),zn.expandByPoint(tn)):(zn.expandByPoint(ma.min),zn.expandByPoint(ma.max))}zn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)tn.fromBufferAttribute(o,c),l&&(Tr.fromBufferAttribute(e,c),tn.add(Tr)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let S=0;S<o;S++)c[S]=new I,u[S]=new I;let h=new I,f=new I,p=new I,g=new re,x=new re,m=new re,d=new I,v=new I;function y(S,U,z){h.fromArray(s,S*3),f.fromArray(s,U*3),p.fromArray(s,z*3),g.fromArray(a,S*2),x.fromArray(a,U*2),m.fromArray(a,z*2),f.sub(h),p.sub(h),x.sub(g),m.sub(g);let Y=1/(x.x*m.y-m.x*x.y);isFinite(Y)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(Y),v.copy(p).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(Y),c[S].add(d),c[U].add(d),c[z].add(d),u[S].add(v),u[U].add(v),u[z].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let S=0,U=b.length;S<U;++S){let z=b[S],Y=z.start,P=z.count;for(let B=Y,G=Y+P;B<G;B+=3)y(i[B+0],i[B+1],i[B+2])}let C=new I,A=new I,R=new I,H=new I;function M(S){R.fromArray(r,S*3),H.copy(R);let U=c[S];C.copy(U),C.sub(R.multiplyScalar(R.dot(U))).normalize(),A.crossVectors(H,U);let Y=A.dot(u[S])<0?-1:1;l[S*4]=C.x,l[S*4+1]=C.y,l[S*4+2]=C.z,l[S*4+3]=Y}for(let S=0,U=b.length;S<U;++S){let z=b[S],Y=z.start,P=z.count;for(let B=Y,G=Y+P;B<G;B+=3)M(i[B+0]),M(i[B+1]),M(i[B+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new Ct(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xf=new zt,Gs=new Ca,Co=new js,qf=new I,wr=new I,Ar=new I,Rr=new I,Vc=new I,Po=new I,Io=new re,Lo=new re,Do=new re,Yf=new I,Zf=new I,Jf=new I,No=new I,Uo=new I,ce=class extends sn{constructor(e=new Lt,t=new ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Vc.fromBufferAttribute(h,e),a?Po.addScaledVector(Vc,u):Po.addScaledVector(Vc.sub(t),u))}t.add(Po)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(Co.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Co,qf)===null||Gs.origin.distanceToSquared(qf)>(e.far-e.near)**2))&&(Xf.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(Xf),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,C=y;b<C;b+=3){let A=o.getX(b),R=o.getX(b+1),H=o.getX(b+2);s=Oo(this,d,e,i,c,u,h,A,R,H),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);s=Oo(this,a,e,i,c,u,h,v,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,C=y;b<C;b+=3){let A=b,R=b+1,H=b+2;s=Oo(this,d,e,i,c,u,h,A,R,H),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=m,y=m+1,b=m+2;s=Oo(this,a,e,i,c,u,h,v,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Mg(n,e,t,i,s,r,a,o){let l;if(e.side===nn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===gs,o),l===null)return null;Uo.copy(o),Uo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Uo);return c<t.near||c>t.far?null:{distance:c,point:Uo.clone(),object:n}}function Oo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,wr),n.getVertexPosition(l,Ar),n.getVertexPosition(c,Rr);let u=Mg(n,e,t,i,wr,Ar,Rr,No);if(u){s&&(Io.fromBufferAttribute(s,o),Lo.fromBufferAttribute(s,l),Do.fromBufferAttribute(s,c),u.uv=Ys.getInterpolation(No,wr,Ar,Rr,Io,Lo,Do,new re)),r&&(Io.fromBufferAttribute(r,o),Lo.fromBufferAttribute(r,l),Do.fromBufferAttribute(r,c),u.uv1=Ys.getInterpolation(No,wr,Ar,Rr,Io,Lo,Do,new re),u.uv2=u.uv1),a&&(Yf.fromBufferAttribute(a,o),Zf.fromBufferAttribute(a,l),Jf.fromBufferAttribute(a,c),u.normal=Ys.getInterpolation(No,wr,Ar,Rr,Yf,Zf,Jf,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};Ys.getNormal(wr,Ar,Rr,h.normal),u.face=h}return u}var Hn=class n extends Lt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function g(x,m,d,v,y,b,C,A,R,H,M){let S=b/R,U=C/H,z=b/2,Y=C/2,P=A/2,B=R+1,G=H+1,K=0,j=0,Q=new I;for(let le=0;le<G;le++){let oe=le*U-Y;for(let Ee=0;Ee<B;Ee++){let J=Ee*S-z;Q[x]=J*v,Q[m]=oe*y,Q[d]=P,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[d]=A>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(Ee/R),h.push(1-le/H),K+=1}}for(let le=0;le<H;le++)for(let oe=0;oe<R;oe++){let Ee=f+oe+B*le,J=f+oe+B*(le+1),he=f+(oe+1)+B*(le+1),we=f+(oe+1)+B*le;l.push(Ee,J,we),l.push(J,he,we),j+=6}o.addGroup(p,j,M),p+=j,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=Xr(n[t]);for(let s in i)e[s]=i[s]}return e}function Eg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jd(n){return n.getRenderTarget()===null?n.outputColorSpace:yt.workingColorSpace}var Ss={clone:Xr,merge:bn},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=Eg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},fl=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gn=class extends fl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(va*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cr=-90,Pr=1,dh=class extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new gn(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let a=new gn(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let o=new gn(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let l=new gn(Cr,Pr,e,t);l.layers=this.layers,this.add(l);let c=new gn(Cr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},dl=class extends ei{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Gr,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ph=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Ea("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===$s?Yt:jn),this.texture=new dl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:Xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:Ai});r.uniforms.tEquirect.value=t;let a=new ce(s,r),o=t.minFilter;return t.minFilter===Aa&&(t.minFilter=Qn),new dh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Wc=new I,Tg=new I,wg=new lt,Xi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Wc.subVectors(i,t).cross(Tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Wc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wg.getNormalMatrix(e),s=this.coplanarPoint(Wc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new js,Fo=new I,Pa=class{constructor(e=new Xi,t=new Xi,i=new Xi,s=new Xi,r=new Xi,a=new Xi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],v=s[13],y=s[14],b=s[15];if(i[0].setComponents(l-r,f-c,m-p,b-d).normalize(),i[1].setComponents(l+r,f+c,m+p,b+d).normalize(),i[2].setComponents(l+a,f+u,m+g,b+v).normalize(),i[3].setComponents(l-a,f-u,m-g,b-v).normalize(),i[4].setComponents(l-o,f-h,m-x,b-y).normalize(),t===qi)i[5].setComponents(l+o,f+h,m+x,b+y).normalize();else if(t===nl)i[5].setComponents(o,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){return Vs.center.set(0,0,0),Vs.radius=.7071067811865476,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Fo.x=s.normal.x>0?e.max.x:e.min.x,Fo.y=s.normal.y>0?e.max.y:e.min.y,Fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $d(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ag(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,u){let h=c.array,f=c.usage,p=h.byteLength,g=n.createBuffer();n.bindBuffer(u,g),n.bufferData(u,h,f),c.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,u,h){let f=u.array,p=u._updateRange,g=u.updateRanges;if(n.bindBuffer(h,c),p.count===-1&&g.length===0&&n.bufferSubData(h,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let d=g[x];t?n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}u.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):n.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);if(h===void 0)i.set(c,s(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:a,remove:o,update:l}}var _s=class n extends Lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let v=d*f-a;for(let y=0;y<c;y++){let b=y*h-r;g.push(b,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let y=v+c*d,b=v+c*(d+1),C=v+1+c*(d+1),A=v+1+c*d;p.push(y,b,A),p.push(b,C,A)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cg=`#ifdef USE_ALPHAHASH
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
#endif`,Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ng=`#ifdef USE_AOMAP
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
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Og=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Gg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Kg=`#define PI 3.141592653589793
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
} // validated`,Qg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jg=`vec3 transformedNormal = objectNormal;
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
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`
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
}`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,x0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v0=`uniform bool receiveShadow;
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
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,A0=`struct PhysicalMaterial {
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
}`,R0=`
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,N0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G0=`#ifdef USE_MORPHNORMALS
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
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,W0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fx=`float getShadowMask() {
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
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rx=`uniform sampler2D t2D;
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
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
}`,Nx=`#if DEPTH_PACKING == 3200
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
}`,Ux=`#define DISTANCE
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
}`,Ox=`#define DISTANCE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Vx=`#define LAMBERT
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define MATCAP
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
}`,Yx=`#define NORMAL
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
}`,Zx=`#define NORMAL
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
}`,Jx=`#define PHONG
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
}`,$x=`#define PHONG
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
}`,Kx=`#define STANDARD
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
}`,Qx=`#define STANDARD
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
}`,jx=`#define TOON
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
}`,ey=`#define TOON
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
}`,ty=`uniform float size;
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#include <common>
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
}`,sy=`uniform vec3 color;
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
}`,ry=`uniform float rotation;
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
}`,ay=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Rg,alphahash_pars_fragment:Cg,alphamap_fragment:Pg,alphamap_pars_fragment:Ig,alphatest_fragment:Lg,alphatest_pars_fragment:Dg,aomap_fragment:Ng,aomap_pars_fragment:Ug,batching_pars_vertex:Og,batching_vertex:Fg,begin_vertex:Bg,beginnormal_vertex:zg,bsdfs:Hg,iridescence_fragment:kg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:Xg,clipping_planes_vertex:qg,color_fragment:Yg,color_pars_fragment:Zg,color_pars_vertex:Jg,color_vertex:$g,common:Kg,cube_uv_reflection_fragment:Qg,defaultnormal_vertex:jg,displacementmap_pars_vertex:e0,displacementmap_vertex:t0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:a0,envmap_common_pars_fragment:o0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:M0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:f0,fog_fragment:d0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_fragment:g0,lightmap_pars_fragment:x0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:_0,lights_pars_begin:v0,lights_toon_fragment:E0,lights_toon_pars_fragment:S0,lights_phong_fragment:b0,lights_phong_pars_fragment:T0,lights_physical_fragment:w0,lights_physical_pars_fragment:A0,lights_fragment_begin:R0,lights_fragment_maps:C0,lights_fragment_end:P0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:N0,map_fragment:U0,map_pars_fragment:O0,map_particle_fragment:F0,map_particle_pars_fragment:B0,metalnessmap_fragment:z0,metalnessmap_pars_fragment:H0,morphcolor_vertex:k0,morphnormal_vertex:G0,morphtarget_pars_vertex:V0,morphtarget_vertex:W0,normal_fragment_begin:X0,normal_fragment_maps:q0,normal_pars_fragment:Y0,normal_pars_vertex:Z0,normal_vertex:J0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:ex,opaque_fragment:tx,packing:nx,premultiplied_alpha_fragment:ix,project_vertex:sx,dithering_fragment:rx,dithering_pars_fragment:ax,roughnessmap_fragment:ox,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:hx,shadowmap_vertex:ux,shadowmask_pars_fragment:fx,skinbase_vertex:dx,skinning_pars_vertex:px,skinning_vertex:mx,skinnormal_vertex:gx,specularmap_fragment:xx,specularmap_pars_fragment:yx,tonemapping_fragment:_x,tonemapping_pars_fragment:vx,transmission_fragment:Mx,transmission_pars_fragment:Ex,uv_pars_fragment:Sx,uv_pars_vertex:bx,uv_vertex:Tx,worldpos_vertex:wx,background_vert:Ax,background_frag:Rx,backgroundCube_vert:Cx,backgroundCube_frag:Px,cube_vert:Ix,cube_frag:Lx,depth_vert:Dx,depth_frag:Nx,distanceRGBA_vert:Ux,distanceRGBA_frag:Ox,equirect_vert:Fx,equirect_frag:Bx,linedashed_vert:zx,linedashed_frag:Hx,meshbasic_vert:kx,meshbasic_frag:Gx,meshlambert_vert:Vx,meshlambert_frag:Wx,meshmatcap_vert:Xx,meshmatcap_frag:qx,meshnormal_vert:Yx,meshnormal_frag:Zx,meshphong_vert:Jx,meshphong_frag:$x,meshphysical_vert:Kx,meshphysical_frag:Qx,meshtoon_vert:jx,meshtoon_frag:ey,points_vert:ty,points_frag:ny,shadow_vert:iy,shadow_frag:sy,sprite_vert:ry,sprite_frag:ay},Me={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ti={basic:{uniforms:bn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:bn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new De(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:bn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:bn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:bn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new De(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:bn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:bn([Me.points,Me.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:bn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:bn([Me.common,Me.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:bn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:bn([Me.sprite,Me.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:bn([Me.common,Me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:bn([Me.lights,Me.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Ti.physical={uniforms:bn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Bo={r:0,b:0,g:0};function oy(n,e,t,i,s,r,a){let o=new De(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function g(m,d){let v=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?t:e).get(y)),y===null?x(o,l):y&&y.isColor&&(x(y,1),v=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Il)?(u===void 0&&(u=new ce(new Hn(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Xr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=yt.getTransfer(y.colorSpace)!==Tt,(h!==y||f!==y.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,p=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ce(new _s(2,2),new Zt({name:"BackgroundMaterial",uniforms:Xr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=yt.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,d){m.getRGB(Bo,Jd(n)),i.buffers.color.setClear(Bo.r,Bo.g,Bo.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(m,d=1){o.set(m),l=d,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:g}}function ly(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),c=l,u=!1;function h(P,B,G,K,j){let Q=!1;if(a){let le=x(K,G,B);c!==le&&(c=le,p(c.object)),Q=d(P,K,G,j),Q&&v(P,K,G,j)}else{let le=B.wireframe===!0;(c.geometry!==K.id||c.program!==G.id||c.wireframe!==le)&&(c.geometry=K.id,c.program=G.id,c.wireframe=le,Q=!0)}j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(Q||u)&&(u=!1,H(P,B,G,K),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function x(P,B,G){let K=G.wireframe===!0,j=o[P.id];j===void 0&&(j={},o[P.id]=j);let Q=j[B.id];Q===void 0&&(Q={},j[B.id]=Q);let le=Q[K];return le===void 0&&(le=m(f()),Q[K]=le),le}function m(P){let B=[],G=[],K=[];for(let j=0;j<s;j++)B[j]=0,G[j]=0,K[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:G,attributeDivisors:K,object:P,attributes:{},index:null}}function d(P,B,G,K){let j=c.attributes,Q=B.attributes,le=0,oe=G.getAttributes();for(let Ee in oe)if(oe[Ee].location>=0){let he=j[Ee],we=Q[Ee];if(we===void 0&&(Ee==="instanceMatrix"&&P.instanceMatrix&&(we=P.instanceMatrix),Ee==="instanceColor"&&P.instanceColor&&(we=P.instanceColor)),he===void 0||he.attribute!==we||we&&he.data!==we.data)return!0;le++}return c.attributesNum!==le||c.index!==K}function v(P,B,G,K){let j={},Q=B.attributes,le=0,oe=G.getAttributes();for(let Ee in oe)if(oe[Ee].location>=0){let he=Q[Ee];he===void 0&&(Ee==="instanceMatrix"&&P.instanceMatrix&&(he=P.instanceMatrix),Ee==="instanceColor"&&P.instanceColor&&(he=P.instanceColor));let we={};we.attribute=he,he&&he.data&&(we.data=he.data),j[Ee]=we,le++}c.attributes=j,c.attributesNum=le,c.index=K}function y(){let P=c.newAttributes;for(let B=0,G=P.length;B<G;B++)P[B]=0}function b(P){C(P,0)}function C(P,B){let G=c.newAttributes,K=c.enabledAttributes,j=c.attributeDivisors;G[P]=1,K[P]===0&&(n.enableVertexAttribArray(P),K[P]=1),j[P]!==B&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,B),j[P]=B)}function A(){let P=c.newAttributes,B=c.enabledAttributes;for(let G=0,K=B.length;G<K;G++)B[G]!==P[G]&&(n.disableVertexAttribArray(G),B[G]=0)}function R(P,B,G,K,j,Q,le){le===!0?n.vertexAttribIPointer(P,B,G,j,Q):n.vertexAttribPointer(P,B,G,K,j,Q)}function H(P,B,G,K){if(i.isWebGL2===!1&&(P.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let j=K.attributes,Q=G.getAttributes(),le=B.defaultAttributeValues;for(let oe in Q){let Ee=Q[oe];if(Ee.location>=0){let J=j[oe];if(J===void 0&&(oe==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),oe==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let he=J.normalized,we=J.itemSize,Fe=t.get(J);if(Fe===void 0)continue;let Ie=Fe.buffer,Ye=Fe.type,Qe=Fe.bytesPerElement,Be=i.isWebGL2===!0&&(Ye===n.INT||Ye===n.UNSIGNED_INT||J.gpuType===Fd);if(J.isInterleavedBufferAttribute){let $e=J.data,N=$e.stride,_e=J.offset;if($e.isInstancedInterleavedBuffer){for(let te=0;te<Ee.locationSize;te++)C(Ee.location+te,$e.meshPerAttribute);P.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=$e.meshPerAttribute*$e.count)}else for(let te=0;te<Ee.locationSize;te++)b(Ee.location+te);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let te=0;te<Ee.locationSize;te++)R(Ee.location+te,we/Ee.locationSize,Ye,he,N*Qe,(_e+we/Ee.locationSize*te)*Qe,Be)}else{if(J.isInstancedBufferAttribute){for(let $e=0;$e<Ee.locationSize;$e++)C(Ee.location+$e,J.meshPerAttribute);P.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let $e=0;$e<Ee.locationSize;$e++)b(Ee.location+$e);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let $e=0;$e<Ee.locationSize;$e++)R(Ee.location+$e,we/Ee.locationSize,Ye,he,we*Qe,we/Ee.locationSize*$e*Qe,Be)}}else if(le!==void 0){let he=le[oe];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(Ee.location,he);break;case 3:n.vertexAttrib3fv(Ee.location,he);break;case 4:n.vertexAttrib4fv(Ee.location,he);break;default:n.vertexAttrib1fv(Ee.location,he)}}}}A()}function M(){z();for(let P in o){let B=o[P];for(let G in B){let K=B[G];for(let j in K)g(K[j].object),delete K[j];delete B[G]}delete o[P]}}function S(P){if(o[P.id]===void 0)return;let B=o[P.id];for(let G in B){let K=B[G];for(let j in K)g(K[j].object),delete K[j];delete B[G]}delete o[P.id]}function U(P){for(let B in o){let G=o[B];if(G[P.id]===void 0)continue;let K=G[P.id];for(let j in K)g(K[j].object),delete K[j];delete G[P.id]}}function z(){Y(),u=!0,c!==l&&(c=l,p(c.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:z,resetDefaultState:Y,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:b,disableUnusedAttributes:A}}function cy(n,e,t,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,h){n.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,f){if(f===0)return;let p,g;if(s)p=n,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,u,h,f),t.update(h,r,f)}function c(u,h,f){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(u[g],h[g]);else{p.multiDrawArraysWEBGL(r,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function hy(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,b=a||e.has("OES_texture_float"),C=y&&b,A=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:C,maxSamples:A}}function uy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Xi,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:i,y=v*4,b=d.clippingState||null;l.value=b,b=u(g,f,y,p);for(let C=0;C!==y;++C)b[C]=t[C];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function fy(n){let e=new WeakMap;function t(a,o){return o===rh?a.mapping=Gr:o===ah&&(a.mapping=Vr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===rh||o===ah)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ph(l.height/2);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var qr=class extends fl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Or=4,$f=[.125,.215,.35,.446,.526,.582],qs=20,Xc=new qr,Kf=new De,qc=null,Yc=0,Zc=0,Ws=(1+Math.sqrt(5))/2,Ir=1/Ws,Qf=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Ws,Ir),new I(0,Ws,-Ir),new I(Ir,0,Ws),new I(-Ir,0,Ws),new I(Ws,Ir,0),new I(-Ws,Ir,0)],Yr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qc,Yc,Zc),e.scissorTest=!1,zo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gr||e.mapping===Vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:pi,format:di,colorSpace:Yi,depthBuffer:!1},s=jf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dy(r)),this._blurMaterial=py(r,e,t)}return s}_compileMaterial(e){let t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,Xc)}_sceneToCubeUV(e,t,i,s){let o=new gn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Kf),u.toneMapping=ps,u.autoClear=!1;let p=new ft({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new ce(new Hn,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Kf),x=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):v===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let y=this._cubeSize;zo(s,v*y,d>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Gr||e.mapping===Vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ed());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;zo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Xc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Qf[(s-1)%Qf.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ce(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*qs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):qs;m>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qs}`);let d=[],v=0;for(let R=0;R<qs;++R){let H=R/x,M=Math.exp(-H*H/2);d.push(M),R===0?v+=M:R<m&&(v+=2*M)}for(let R=0;R<d.length;R++)d[R]=d[R]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let b=this._sizeLods[s],C=3*b*(s>y-Or?s-y+Or:0),A=4*(this._cubeSize-b);zo(t,C,A,3*b,2*b),l.setRenderTarget(t),l.render(h,Xc)}};function dy(n){let e=[],t=[],i=[],s=n,r=n-Or+1+$f.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Or?l=$f[a-n+Or-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*p),y=new Float32Array(m*g*p),b=new Float32Array(d*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,H=A>2?0:-1,M=[R,H,0,R+2/3,H,0,R+2/3,H+1,0,R,H,0,R+2/3,H+1,0,R,H+1,0];v.set(M,x*g*A),y.set(f,m*g*A);let S=[A,A,A,A,A,A];b.set(S,d*g*A)}let C=new Lt;C.setAttribute("position",new Ct(v,x)),C.setAttribute("uv",new Ct(y,m)),C.setAttribute("faceIndex",new Ct(b,d)),e.push(C),s>Or&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function jf(n,e,t){let i=new wn(n,e,t);return i.texture.mapping=Il,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function py(n,e,t){let i=new Float32Array(qs),s=new I(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:iu(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function ed(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:iu(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function td(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function iu(){return`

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
	`}function my(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===rh||l===ah,u=l===Gr||l===Vr;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new Yr(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(c&&h&&h.height>0||u&&h&&s(h)){t===null&&(t=new Yr(n));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function gy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function xy(n,e,t,i){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],n.ARRAY_BUFFER)}}function c(h){let f=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let y=0,b=v.length;y<b;y+=3){let C=v[y+0],A=v[y+1],R=v[y+2];f.push(C,A,A,R,R,C)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,b=v.length/3-1;y<b;y+=3){let C=y+0,A=y+1,R=y+2;f.push(C,A,A,R,R,C)}}else return;let m=new(Yd(f)?ul:hl)(f,1);m.version=x;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function yy(n,e,t,i){let s=i.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function u(p,g){n.drawElements(r,g,o,p*l),t.update(g,r,1)}function h(p,g,x){if(x===0)return;let m,d;if(s)m=n,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,g,o,p*l,x),t.update(g,r,x)}function f(p,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<x;d++)this.render(p[d]/l,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,o,p,0,x);let d=0;for(let v=0;v<x;v++)d+=g[v];t.update(d,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function _y(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function vy(n,e){return n[0]-e[0]}function My(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Ey(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new Ut,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,h){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(u);if(x===void 0||x.count!==g){let P=function(){z.dispose(),r.delete(u),u.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let v=u.morphAttributes.position!==void 0,y=u.morphAttributes.normal!==void 0,b=u.morphAttributes.color!==void 0,C=u.morphAttributes.position||[],A=u.morphAttributes.normal||[],R=u.morphAttributes.color||[],H=0;v===!0&&(H=1),y===!0&&(H=2),b===!0&&(H=3);let M=u.attributes.position.count*H,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let U=new Float32Array(M*S*4*g),z=new ol(U,M,S,g);z.type=ds,z.needsUpdate=!0;let Y=H*4;for(let B=0;B<g;B++){let G=C[B],K=A[B],j=R[B],Q=M*S*4*B;for(let le=0;le<G.count;le++){let oe=le*Y;v===!0&&(a.fromBufferAttribute(G,le),U[Q+oe+0]=a.x,U[Q+oe+1]=a.y,U[Q+oe+2]=a.z,U[Q+oe+3]=0),y===!0&&(a.fromBufferAttribute(K,le),U[Q+oe+4]=a.x,U[Q+oe+5]=a.y,U[Q+oe+6]=a.z,U[Q+oe+7]=0),b===!0&&(a.fromBufferAttribute(j,le),U[Q+oe+8]=a.x,U[Q+oe+9]=a.y,U[Q+oe+10]=a.z,U[Q+oe+11]=j.itemSize===4?a.w:1)}}x={count:g,texture:z,size:new re(M,S)},r.set(u,x),u.addEventListener("dispose",P)}let m=0;for(let v=0;v<f.length;v++)m+=f[v];let d=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",d),h.getUniforms().setValue(n,"morphTargetInfluences",f),h.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let p=f===void 0?0:f.length,g=i[u.id];if(g===void 0||g.length!==p){g=[];for(let y=0;y<p;y++)g[y]=[y,0];i[u.id]=g}for(let y=0;y<p;y++){let b=g[y];b[0]=y,b[1]=f[y]}g.sort(My);for(let y=0;y<8;y++)y<p&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(vy);let x=u.morphAttributes.position,m=u.morphAttributes.normal,d=0;for(let y=0;y<8;y++){let b=o[y],C=b[0],A=b[1];C!==Number.MAX_SAFE_INTEGER&&A?(x&&u.getAttribute("morphTarget"+y)!==x[C]&&u.setAttribute("morphTarget"+y,x[C]),m&&u.getAttribute("morphNormal"+y)!==m[C]&&u.setAttribute("morphNormal"+y,m[C]),s[y]=A,d+=A):(x&&u.hasAttribute("morphTarget"+y)===!0&&u.deleteAttribute("morphTarget"+y),m&&u.hasAttribute("morphNormal"+y)===!0&&u.deleteAttribute("morphNormal"+y),s[y]=0)}let v=u.morphTargetsRelative?1:1-d;h.getUniforms().setValue(n,"morphTargetBaseInfluence",v),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Sy(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var pl=class extends ei{constructor(e,t,i,s,r,a,o,l,c,u){if(u=u!==void 0?u:Js,u!==Js&&u!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Js&&(i=fs),i===void 0&&u===Wr&&(i=Zs),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kd=new ei,Qd=new pl(1,1);Qd.compareFunction=qd;var jd=new ol,ep=new fh,tp=new dl,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function jr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nl(n,e){let t=id[e];t===void 0&&(t=new Int32Array(e),id[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function by(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function Ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function Ry(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;ad.set(i),n.uniformMatrix2fv(this.addr,!1,ad),Qt(t,i)}}function Cy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;rd.set(i),n.uniformMatrix3fv(this.addr,!1,rd),Qt(t,i)}}function Py(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;sd.set(i),n.uniformMatrix4fv(this.addr,!1,sd),Qt(t,i)}}function Iy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function Uy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function zy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Qd:Kd;t.setTexture2D(e||r,s)}function Hy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ep,s)}function ky(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||tp,s)}function Gy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||jd,s)}function Vy(n){switch(n){case 5126:return by;case 35664:return Ty;case 35665:return wy;case 35666:return Ay;case 35674:return Ry;case 35675:return Cy;case 35676:return Py;case 5124:case 35670:return Iy;case 35667:case 35671:return Ly;case 35668:case 35672:return Dy;case 35669:case 35673:return Ny;case 5125:return Uy;case 36294:return Oy;case 36295:return Fy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Gy}}function Wy(n,e){n.uniform1fv(this.addr,e)}function Xy(n,e){let t=jr(e,this.size,2);n.uniform2fv(this.addr,t)}function qy(n,e){let t=jr(e,this.size,3);n.uniform3fv(this.addr,t)}function Yy(n,e){let t=jr(e,this.size,4);n.uniform4fv(this.addr,t)}function Zy(n,e){let t=jr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jy(n,e){let t=jr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $y(n,e){let t=jr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ky(n,e){n.uniform1iv(this.addr,e)}function Qy(n,e){n.uniform2iv(this.addr,e)}function jy(n,e){n.uniform3iv(this.addr,e)}function e_(n,e){n.uniform4iv(this.addr,e)}function t_(n,e){n.uniform1uiv(this.addr,e)}function n_(n,e){n.uniform2uiv(this.addr,e)}function i_(n,e){n.uniform3uiv(this.addr,e)}function s_(n,e){n.uniform4uiv(this.addr,e)}function r_(n,e,t){let i=this.cache,s=e.length,r=Nl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kd,r[a])}function a_(n,e,t){let i=this.cache,s=e.length,r=Nl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ep,r[a])}function o_(n,e,t){let i=this.cache,s=e.length,r=Nl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||tp,r[a])}function l_(n,e,t){let i=this.cache,s=e.length,r=Nl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jd,r[a])}function c_(n){switch(n){case 5126:return Wy;case 35664:return Xy;case 35665:return qy;case 35666:return Yy;case 35674:return Zy;case 35675:return Jy;case 35676:return $y;case 5124:case 35670:return Ky;case 35667:case 35671:return Qy;case 35668:case 35672:return jy;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}var mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vy(t.type)}},gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c_(t.type)}},xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Jc=/(\w+)(\])?(\[|\.)?/g;function od(n,e){n.seq.push(e),n.map[e.id]=e}function h_(n,e,t){let i=n.name,s=i.length;for(Jc.lastIndex=0;;){let r=Jc.exec(i),a=Jc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){od(t,c===void 0?new mh(o,n,e):new gh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new xh(o),od(t,h)),t=h}}}var kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);h_(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function ld(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var u_=37297,f_=0;function d_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function p_(n){let e=yt.getPrimaries(yt.workingColorSpace),t=yt.getPrimaries(n),i;switch(e===t?i="":e===tl&&t===el?i="LinearDisplayP3ToLinearSRGB":e===el&&t===tl&&(i="LinearSRGBToLinearDisplayP3"),n){case Yi:case Ll:return[i,"LinearTransferOETF"];case Yt:case tu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function cd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+d_(n.getShaderSource(e),a)}else return s}function m_(n,e){let t=p_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function g_(n,e){let t;switch(e){case $h:t="Linear";break;case Kh:t="Reinhard";break;case Qh:t="OptimizedCineon";break;case Wa:t="ACESFilmic";break;case jh:t="AgX";break;case Am:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function x_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Fr).join(`
`)}function y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Fr).join(`
`)}function __(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function v_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Fr(n){return n!==""}function hd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ud(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(n){return n.replace(M_,S_)}var E_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function S_(n,e){let t=st[e];if(t===void 0){let i=E_.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return yh(t)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(n){return n.replace(b_,T_)}function T_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function w_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===tm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function A_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Gr:case Vr:e="ENVMAP_TYPE_CUBE";break;case Il:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Vr:e="ENVMAP_MODE_REFRACTION";break}return e}function C_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ud:e="ENVMAP_BLENDING_MULTIPLY";break;case Tm:e="ENVMAP_BLENDING_MIX";break;case wm:e="ENVMAP_BLENDING_ADD";break}return e}function P_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function I_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=w_(t),c=A_(t),u=R_(t),h=C_(t),f=P_(t),p=t.isWebGL2?"":x_(t),g=y_(t),x=__(r),m=s.createProgram(),d,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fr).join(`
`),d.length>0&&(d+=`
`),v=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fr).join(`
`),v.length>0&&(v+=`
`)):(d=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),v=[p,dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ps?"#define TONE_MAPPING":"",t.toneMapping!==ps?st.tonemapping_pars_fragment:"",t.toneMapping!==ps?g_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,m_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fr).join(`
`)),a=yh(a),a=hd(a,t),a=ud(a,t),o=yh(o),o=hd(o,t),o=ud(o,t),a=fd(a),o=fd(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=y+d+a,C=y+v+o,A=ld(s,s.VERTEX_SHADER,b),R=ld(s,s.FRAGMENT_SHADER,C);s.attachShader(m,A),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function H(z){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(m).trim(),P=s.getShaderInfoLog(A).trim(),B=s.getShaderInfoLog(R).trim(),G=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,A,R);else{let j=cd(s,A,"vertex"),Q=cd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+j+`
`+Q)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(P===""||B==="")&&(K=!1);K&&(z.diagnostics={runnable:G,programLog:Y,vertexShader:{log:P,prefix:d},fragmentShader:{log:B,prefix:v}})}s.deleteShader(A),s.deleteShader(R),M=new kr(s,m),S=v_(s,m)}let M;this.getUniforms=function(){return M===void 0&&H(this),M};let S;this.getAttributes=function(){return S===void 0&&H(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,u_)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=R,this}var L_=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vh(e),t.set(e,i)),i}},vh=class{constructor(e){this.id=L_++,this.code=e,this.usedTimes=0}};function D_(n,e,t,i,s,r,a){let o=new cl,l=new _h,c=[],u=s.isWebGL2,h=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function m(M,S,U,z,Y){let P=z.fog,B=Y.geometry,G=M.isMeshStandardMaterial?z.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),j=K&&K.mapping===Il?K.image.height:null,Q=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let le=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,oe=le!==void 0?le.length:0,Ee=0;B.morphAttributes.position!==void 0&&(Ee=1),B.morphAttributes.normal!==void 0&&(Ee=2),B.morphAttributes.color!==void 0&&(Ee=3);let J,he,we,Fe;if(Q){let Mn=Ti[Q];J=Mn.vertexShader,he=Mn.fragmentShader}else J=M.vertexShader,he=M.fragmentShader,l.update(M),we=l.getVertexShaderID(M),Fe=l.getFragmentShaderID(M);let Ie=n.getRenderTarget(),Ye=Y.isInstancedMesh===!0,Qe=Y.isBatchedMesh===!0,Be=!!M.map,$e=!!M.matcap,N=!!K,_e=!!M.aoMap,te=!!M.lightMap,me=!!M.bumpMap,ee=!!M.normalMap,ke=!!M.displacementMap,Re=!!M.emissiveMap,T=!!M.metalnessMap,E=!!M.roughnessMap,V=M.anisotropy>0,pe=M.clearcoat>0,fe=M.iridescence>0,ue=M.sheen>0,Ue=M.transmission>0,Se=V&&!!M.anisotropyMap,Le=pe&&!!M.clearcoatMap,Ve=pe&&!!M.clearcoatNormalMap,et=pe&&!!M.clearcoatRoughnessMap,de=fe&&!!M.iridescenceMap,xt=fe&&!!M.iridescenceThicknessMap,ht=ue&&!!M.sheenColorMap,Ke=ue&&!!M.sheenRoughnessMap,Ge=!!M.specularMap,Ne=!!M.specularColorMap,it=!!M.specularIntensityMap,Et=Ue&&!!M.transmissionMap,Gt=Ue&&!!M.thicknessMap,at=!!M.gradientMap,ve=!!M.alphaMap,O=M.alphaTest>0,be=!!M.alphaHash,Te=!!M.extensions,Ze=!!B.attributes.uv1,We=!!B.attributes.uv2,wt=!!B.attributes.uv3,At=ps;return M.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(At=n.toneMapping),{isWebGL2:u,shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:J,fragmentShader:he,defines:M.defines,customVertexShaderID:we,customFragmentShaderID:Fe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Qe,instancing:Ye,instancingColor:Ye&&Y.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Yi,map:Be,matcap:$e,envMap:N,envMapMode:N&&K.mapping,envMapCubeUVHeight:j,aoMap:_e,lightMap:te,bumpMap:me,normalMap:ee,displacementMap:f&&ke,emissiveMap:Re,normalMapObjectSpace:ee&&M.normalMapType===zm,normalMapTangentSpace:ee&&M.normalMapType===Xd,metalnessMap:T,roughnessMap:E,anisotropy:V,anisotropyMap:Se,clearcoat:pe,clearcoatMap:Le,clearcoatNormalMap:Ve,clearcoatRoughnessMap:et,iridescence:fe,iridescenceMap:de,iridescenceThicknessMap:xt,sheen:ue,sheenColorMap:ht,sheenRoughnessMap:Ke,specularMap:Ge,specularColorMap:Ne,specularIntensityMap:it,transmission:Ue,transmissionMap:Et,thicknessMap:Gt,gradientMap:at,opaque:M.transparent===!1&&M.blending===zr,alphaMap:ve,alphaTest:O,alphaHash:be,combine:M.combine,mapUv:Be&&x(M.map.channel),aoMapUv:_e&&x(M.aoMap.channel),lightMapUv:te&&x(M.lightMap.channel),bumpMapUv:me&&x(M.bumpMap.channel),normalMapUv:ee&&x(M.normalMap.channel),displacementMapUv:ke&&x(M.displacementMap.channel),emissiveMapUv:Re&&x(M.emissiveMap.channel),metalnessMapUv:T&&x(M.metalnessMap.channel),roughnessMapUv:E&&x(M.roughnessMap.channel),anisotropyMapUv:Se&&x(M.anisotropyMap.channel),clearcoatMapUv:Le&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&x(M.sheenRoughnessMap.channel),specularMapUv:Ge&&x(M.specularMap.channel),specularColorMapUv:Ne&&x(M.specularColorMap.channel),specularIntensityMapUv:it&&x(M.specularIntensityMap.channel),transmissionMapUv:Et&&x(M.transmissionMap.channel),thicknessMapUv:Gt&&x(M.thicknessMap.channel),alphaMapUv:ve&&x(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ee||V),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:Ze,vertexUv2s:We,vertexUv3s:wt,pointsUvs:Y.isPoints===!0&&!!B.attributes.uv&&(Be||ve),fog:!!P,useFog:M.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:Y.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:At,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Be&&M.map.isVideoTexture===!0&&yt.getTransfer(M.map.colorSpace)===Tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xn,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Te&&M.extensions.derivatives===!0,extensionFragDepth:Te&&M.extensions.fragDepth===!0,extensionDrawBuffers:Te&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Te&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Te&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function d(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)S.push(U),S.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(v(S,M),y(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function b(M){let S=g[M.type],U;if(S){let z=Ti[S];U=Ss.clone(z.uniforms)}else U=M.uniforms;return U}function C(M,S){let U;for(let z=0,Y=c.length;z<Y;z++){let P=c[z];if(P.cacheKey===S){U=P,++U.usedTimes;break}}return U===void 0&&(U=new I_(n,S,M,r),c.push(U)),U}function A(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),M.destroy()}}function R(M){l.remove(M)}function H(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:H}}function N_(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function U_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function pd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function md(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,f,p,g,x,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),e++,d}function o(h,f,p,g,x,m){let d=a(h,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(h,f,p,g,x,m){let d=a(h,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||U_),i.length>1&&i.sort(f||pd),s.length>1&&s.sort(f||pd)}function u(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function O_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new md,n.set(i,[a])):s>=r.length?(a=new md,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function F_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new De};break;case"SpotLight":t={position:new I,direction:new I,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function B_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var z_=0;function H_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function k_(n,e){let t=new F_,i=B_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new I);let r=new I,a=new zt,o=new zt;function l(u,h){let f=0,p=0,g=0;for(let z=0;z<9;z++)s.probe[z].set(0,0,0);let x=0,m=0,d=0,v=0,y=0,b=0,C=0,A=0,R=0,H=0,M=0;u.sort(H_);let S=h===!0?Math.PI:1;for(let z=0,Y=u.length;z<Y;z++){let P=u[z],B=P.color,G=P.intensity,K=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=B.r*G*S,p+=B.g*G*S,g+=B.b*G*S;else if(P.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(P.sh.coefficients[Q],G);M++}else if(P.isDirectionalLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity*S),P.castShadow){let le=P.shadow,oe=i.get(P);oe.shadowBias=le.bias,oe.shadowNormalBias=le.normalBias,oe.shadowRadius=le.radius,oe.shadowMapSize=le.mapSize,s.directionalShadow[x]=oe,s.directionalShadowMap[x]=j,s.directionalShadowMatrix[x]=P.shadow.matrix,b++}s.directional[x]=Q,x++}else if(P.isSpotLight){let Q=t.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(B).multiplyScalar(G*S),Q.distance=K,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,s.spot[d]=Q;let le=P.shadow;if(P.map&&(s.spotLightMap[R]=P.map,R++,le.updateMatrices(P),P.castShadow&&H++),s.spotLightMatrix[d]=le.matrix,P.castShadow){let oe=i.get(P);oe.shadowBias=le.bias,oe.shadowNormalBias=le.normalBias,oe.shadowRadius=le.radius,oe.shadowMapSize=le.mapSize,s.spotShadow[d]=oe,s.spotShadowMap[d]=j,A++}d++}else if(P.isRectAreaLight){let Q=t.get(P);Q.color.copy(B).multiplyScalar(G),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),s.rectArea[v]=Q,v++}else if(P.isPointLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity*S),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){let le=P.shadow,oe=i.get(P);oe.shadowBias=le.bias,oe.shadowNormalBias=le.normalBias,oe.shadowRadius=le.radius,oe.shadowMapSize=le.mapSize,oe.shadowCameraNear=le.camera.near,oe.shadowCameraFar=le.camera.far,s.pointShadow[m]=oe,s.pointShadowMap[m]=j,s.pointShadowMatrix[m]=P.shadow.matrix,C++}s.point[m]=Q,m++}else if(P.isHemisphereLight){let Q=t.get(P);Q.skyColor.copy(P.color).multiplyScalar(G*S),Q.groundColor.copy(P.groundColor).multiplyScalar(G*S),s.hemi[y]=Q,y++}}v>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Me.LTC_FLOAT_1,s.rectAreaLTC2=Me.LTC_FLOAT_2):(s.rectAreaLTC1=Me.LTC_HALF_1,s.rectAreaLTC2=Me.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Me.LTC_FLOAT_1,s.rectAreaLTC2=Me.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Me.LTC_HALF_1,s.rectAreaLTC2=Me.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=g;let U=s.hash;(U.directionalLength!==x||U.pointLength!==m||U.spotLength!==d||U.rectAreaLength!==v||U.hemiLength!==y||U.numDirectionalShadows!==b||U.numPointShadows!==C||U.numSpotShadows!==A||U.numSpotMaps!==R||U.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=d,s.rectArea.length=v,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=A+R-H,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=M,U.directionalLength=x,U.pointLength=m,U.spotLength=d,U.rectAreaLength=v,U.hemiLength=y,U.numDirectionalShadows=b,U.numPointShadows=C,U.numSpotShadows=A,U.numSpotMaps=R,U.numLightProbes=M,s.version=z_++)}function c(u,h){let f=0,p=0,g=0,x=0,m=0,d=h.matrixWorldInverse;for(let v=0,y=u.length;v<y;v++){let b=u[v];if(b.isDirectionalLight){let C=s.directional[f];C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(d),f++}else if(b.isSpotLight){let C=s.spot[g];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(d),C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let C=s.rectArea[x];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(d),o.identity(),a.copy(b.matrixWorld),a.premultiply(d),o.extractRotation(a),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let C=s.point[p];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let C=s.hemi[m];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:s}}function gd(n,e){let t=new k_(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(h){i.push(h)}function o(h){s.push(h)}function l(h){t.setup(i,h)}function c(h){t.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function G_(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new gd(n,e),t.set(r,[l])):a>=o.length?(l=new gd(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var Mh=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eh=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},V_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`;function X_(n,e,t){let i=new Pa,s=new re,r=new re,a=new Ut,o=new Mh({depthPacking:Bm}),l=new Eh,c={},u=t.maxTextureSize,h={[gs]:nn,[nn]:gs,[xn]:xn},f=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:V_,fragmentShader:W_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nd;let d=this.type;this.render=function(A,R,H){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ai),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let Y=d!==Wi&&this.type===Wi,P=d===Wi&&this.type!==Wi;for(let B=0,G=A.length;B<G;B++){let K=A[B],j=K.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Q=j.getFrameExtents();if(s.multiply(Q),r.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,j.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,j.mapSize.y=r.y)),j.map===null||Y===!0||P===!0){let oe=this.type!==Wi?{minFilter:Tn,magFilter:Tn}:{};j.map!==null&&j.map.dispose(),j.map=new wn(s.x,s.y,oe),j.map.texture.name=K.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let le=j.getViewportCount();for(let oe=0;oe<le;oe++){let Ee=j.getViewport(oe);a.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),z.viewport(a),j.updateMatrices(K,oe),i=j.getFrustum(),b(R,H,j.camera,K,this.type)}j.isPointLightShadow!==!0&&this.type===Wi&&v(j,H),j.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,U)};function v(A,R){let H=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new wn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,H,f,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,H,p,x,null)}function y(A,R,H,M){let S=null,U=H.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)S=U;else if(S=H.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let z=S.uuid,Y=R.uuid,P=c[z];P===void 0&&(P={},c[z]=P);let B=P[Y];B===void 0&&(B=S.clone(),P[Y]=B,R.addEventListener("dispose",C)),S=B}if(S.visible=R.visible,S.wireframe=R.wireframe,M===Wi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,H.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=n.properties.get(S);z.light=H}return S}function b(A,R,H,M,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Wi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld);let Y=e.update(A),P=A.material;if(Array.isArray(P)){let B=Y.groups;for(let G=0,K=B.length;G<K;G++){let j=B[G],Q=P[j.materialIndex];if(Q&&Q.visible){let le=y(A,Q,M,S);A.onBeforeShadow(n,A,R,H,Y,le,j),n.renderBufferDirect(H,null,Y,le,A,j),A.onAfterShadow(n,A,R,H,Y,le,j)}}}else if(P.visible){let B=y(A,P,M,S);A.onBeforeShadow(n,A,R,H,Y,B,null),n.renderBufferDirect(H,null,Y,B,A,null),A.onAfterShadow(n,A,R,H,Y,B,null)}}let z=A.children;for(let Y=0,P=z.length;Y<P;Y++)b(z[Y],R,H,M,S)}function C(A){A.target.removeEventListener("dispose",C);for(let H in c){let M=c[H],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function q_(n,e,t){let i=t.isWebGL2;function s(){let O=!1,be=new Ut,Te=null,Ze=new Ut(0,0,0,0);return{setMask:function(We){Te!==We&&!O&&(n.colorMask(We,We,We,We),Te=We)},setLocked:function(We){O=We},setClear:function(We,wt,At,jt,Mn){Mn===!0&&(We*=jt,wt*=jt,At*=jt),be.set(We,wt,At,jt),Ze.equals(be)===!1&&(n.clearColor(We,wt,At,jt),Ze.copy(be))},reset:function(){O=!1,Te=null,Ze.set(-1,0,0,0)}}}function r(){let O=!1,be=null,Te=null,Ze=null;return{setTest:function(We){We?Qe(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(We){be!==We&&!O&&(n.depthMask(We),be=We)},setFunc:function(We){if(Te!==We){switch(We){case ym:n.depthFunc(n.NEVER);break;case _m:n.depthFunc(n.ALWAYS);break;case vm:n.depthFunc(n.LESS);break;case $o:n.depthFunc(n.LEQUAL);break;case Mm:n.depthFunc(n.EQUAL);break;case Em:n.depthFunc(n.GEQUAL);break;case Sm:n.depthFunc(n.GREATER);break;case bm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=We}},setLocked:function(We){O=We},setClear:function(We){Ze!==We&&(n.clearDepth(We),Ze=We)},reset:function(){O=!1,be=null,Te=null,Ze=null}}}function a(){let O=!1,be=null,Te=null,Ze=null,We=null,wt=null,At=null,jt=null,Mn=null;return{setTest:function(Rt){O||(Rt?Qe(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(Rt){be!==Rt&&!O&&(n.stencilMask(Rt),be=Rt)},setFunc:function(Rt,En,bi){(Te!==Rt||Ze!==En||We!==bi)&&(n.stencilFunc(Rt,En,bi),Te=Rt,Ze=En,We=bi)},setOp:function(Rt,En,bi){(wt!==Rt||At!==En||jt!==bi)&&(n.stencilOp(Rt,En,bi),wt=Rt,At=En,jt=bi)},setLocked:function(Rt){O=Rt},setClear:function(Rt){Mn!==Rt&&(n.clearStencil(Rt),Mn=Rt)},reset:function(){O=!1,be=null,Te=null,Ze=null,We=null,wt=null,At=null,jt=null,Mn=null}}}let o=new s,l=new r,c=new a,u=new WeakMap,h=new WeakMap,f={},p={},g=new WeakMap,x=[],m=null,d=!1,v=null,y=null,b=null,C=null,A=null,R=null,H=null,M=new De(0,0,0),S=0,U=!1,z=null,Y=null,P=null,B=null,G=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,Q=0,le=n.getParameter(n.VERSION);le.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(le)[1]),j=Q>=1):le.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),j=Q>=2);let oe=null,Ee={},J=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),we=new Ut().fromArray(J),Fe=new Ut().fromArray(he);function Ie(O,be,Te,Ze){let We=new Uint8Array(4),wt=n.createTexture();n.bindTexture(O,wt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<Te;At++)i&&(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)?n.texImage3D(be,0,n.RGBA,1,1,Ze,0,n.RGBA,n.UNSIGNED_BYTE,We):n.texImage2D(be+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,We);return wt}let Ye={};Ye[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ye[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Qe(n.DEPTH_TEST),l.setFunc($o),Re(!1),T($u),Qe(n.CULL_FACE),ee(Ai);function Qe(O){f[O]!==!0&&(n.enable(O),f[O]=!0)}function Be(O){f[O]!==!1&&(n.disable(O),f[O]=!1)}function $e(O,be){return p[O]!==be?(n.bindFramebuffer(O,be),p[O]=be,i&&(O===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=be),O===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=be)),!0):!1}function N(O,be){let Te=x,Ze=!1;if(O)if(Te=g.get(be),Te===void 0&&(Te=[],g.set(be,Te)),O.isWebGLMultipleRenderTargets){let We=O.texture;if(Te.length!==We.length||Te[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,At=We.length;wt<At;wt++)Te[wt]=n.COLOR_ATTACHMENT0+wt;Te.length=We.length,Ze=!0}}else Te[0]!==n.COLOR_ATTACHMENT0&&(Te[0]=n.COLOR_ATTACHMENT0,Ze=!0);else Te[0]!==n.BACK&&(Te[0]=n.BACK,Ze=!0);Ze&&(t.isWebGL2?n.drawBuffers(Te):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Te))}function _e(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let te={[Xs]:n.FUNC_ADD,[im]:n.FUNC_SUBTRACT,[sm]:n.FUNC_REVERSE_SUBTRACT};if(i)te[ju]=n.MIN,te[ef]=n.MAX;else{let O=e.get("EXT_blend_minmax");O!==null&&(te[ju]=O.MIN_EXT,te[ef]=O.MAX_EXT)}let me={[rm]:n.ZERO,[am]:n.ONE,[om]:n.SRC_COLOR,[ih]:n.SRC_ALPHA,[dm]:n.SRC_ALPHA_SATURATE,[um]:n.DST_COLOR,[cm]:n.DST_ALPHA,[lm]:n.ONE_MINUS_SRC_COLOR,[sh]:n.ONE_MINUS_SRC_ALPHA,[fm]:n.ONE_MINUS_DST_COLOR,[hm]:n.ONE_MINUS_DST_ALPHA,[pm]:n.CONSTANT_COLOR,[mm]:n.ONE_MINUS_CONSTANT_COLOR,[gm]:n.CONSTANT_ALPHA,[xm]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(O,be,Te,Ze,We,wt,At,jt,Mn,Rt){if(O===Ai){d===!0&&(Be(n.BLEND),d=!1);return}if(d===!1&&(Qe(n.BLEND),d=!0),O!==nm){if(O!==v||Rt!==U){if((y!==Xs||A!==Xs)&&(n.blendEquation(n.FUNC_ADD),y=Xs,A=Xs),Rt)switch(O){case zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dn:n.blendFunc(n.ONE,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,C=null,R=null,H=null,M.set(0,0,0),S=0,v=O,U=Rt}return}We=We||be,wt=wt||Te,At=At||Ze,(be!==y||We!==A)&&(n.blendEquationSeparate(te[be],te[We]),y=be,A=We),(Te!==b||Ze!==C||wt!==R||At!==H)&&(n.blendFuncSeparate(me[Te],me[Ze],me[wt],me[At]),b=Te,C=Ze,R=wt,H=At),(jt.equals(M)===!1||Mn!==S)&&(n.blendColor(jt.r,jt.g,jt.b,Mn),M.copy(jt),S=Mn),v=O,U=!1}function ke(O,be){O.side===xn?Be(n.CULL_FACE):Qe(n.CULL_FACE);let Te=O.side===nn;be&&(Te=!Te),Re(Te),O.blending===zr&&O.transparent===!1?ee(Ai):ee(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),o.setMask(O.colorWrite);let Ze=O.stencilWrite;c.setTest(Ze),Ze&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),V(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Qe(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(O){z!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),z=O)}function T(O){O!==jp?(Qe(n.CULL_FACE),O!==Y&&(O===$u?n.cullFace(n.BACK):O===em?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),Y=O}function E(O){O!==P&&(j&&n.lineWidth(O),P=O)}function V(O,be,Te){O?(Qe(n.POLYGON_OFFSET_FILL),(B!==be||G!==Te)&&(n.polygonOffset(be,Te),B=be,G=Te)):Be(n.POLYGON_OFFSET_FILL)}function pe(O){O?Qe(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function fe(O){O===void 0&&(O=n.TEXTURE0+K-1),oe!==O&&(n.activeTexture(O),oe=O)}function ue(O,be,Te){Te===void 0&&(oe===null?Te=n.TEXTURE0+K-1:Te=oe);let Ze=Ee[Te];Ze===void 0&&(Ze={type:void 0,texture:void 0},Ee[Te]=Ze),(Ze.type!==O||Ze.texture!==be)&&(oe!==Te&&(n.activeTexture(Te),oe=Te),n.bindTexture(O,be||Ye[O]),Ze.type=O,Ze.texture=be)}function Ue(){let O=Ee[oe];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Se(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ke(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ge(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ne(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(O){we.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),we.copy(O))}function Et(O){Fe.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Fe.copy(O))}function Gt(O,be){let Te=h.get(be);Te===void 0&&(Te=new WeakMap,h.set(be,Te));let Ze=Te.get(O);Ze===void 0&&(Ze=n.getUniformBlockIndex(be,O.name),Te.set(O,Ze))}function at(O,be){let Ze=h.get(be).get(O);u.get(be)!==Ze&&(n.uniformBlockBinding(be,Ze,O.__bindingPointIndex),u.set(be,Ze))}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},oe=null,Ee={},p={},g=new WeakMap,x=[],m=null,d=!1,v=null,y=null,b=null,C=null,A=null,R=null,H=null,M=new De(0,0,0),S=0,U=!1,z=null,Y=null,P=null,B=null,G=null,we.set(0,0,n.canvas.width,n.canvas.height),Fe.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Qe,disable:Be,bindFramebuffer:$e,drawBuffers:N,useProgram:_e,setBlending:ee,setMaterial:ke,setFlipSided:Re,setCullFace:T,setLineWidth:E,setPolygonOffset:V,setScissorTest:pe,activeTexture:fe,bindTexture:ue,unbindTexture:Ue,compressedTexImage2D:Se,compressedTexImage3D:Le,texImage2D:Ge,texImage3D:Ne,updateUBOMapping:Gt,uniformBlockBinding:at,texStorage2D:ht,texStorage3D:Ke,texSubImage2D:Ve,texSubImage3D:et,compressedTexSubImage2D:de,compressedTexSubImage3D:xt,scissor:it,viewport:Et,reset:ve}}function Y_(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,E){return p?new OffscreenCanvas(T,E):sl("canvas")}function x(T,E,V,pe){let fe=1;if((T.width>pe||T.height>pe)&&(fe=pe/Math.max(T.width,T.height)),fe<1||E===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let ue=E?il:Math.floor,Ue=ue(fe*T.width),Se=ue(fe*T.height);h===void 0&&(h=g(Ue,Se));let Le=V?g(Ue,Se):h;return Le.width=Ue,Le.height=Se,Le.getContext("2d").drawImage(T,0,0,Ue,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Ue+"x"+Se+")."),Le}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return hh(T.width)&&hh(T.height)}function d(T){return o?!1:T.wrapS!==fi||T.wrapT!==fi||T.minFilter!==Tn&&T.minFilter!==Qn}function v(T,E){return T.generateMipmaps&&E&&T.minFilter!==Tn&&T.minFilter!==Qn}function y(T){n.generateMipmap(T)}function b(T,E,V,pe,fe=!1){if(o===!1)return E;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ue=E;if(E===n.RED&&(V===n.FLOAT&&(ue=n.R32F),V===n.HALF_FLOAT&&(ue=n.R16F),V===n.UNSIGNED_BYTE&&(ue=n.R8)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ue=n.R8UI),V===n.UNSIGNED_SHORT&&(ue=n.R16UI),V===n.UNSIGNED_INT&&(ue=n.R32UI),V===n.BYTE&&(ue=n.R8I),V===n.SHORT&&(ue=n.R16I),V===n.INT&&(ue=n.R32I)),E===n.RG&&(V===n.FLOAT&&(ue=n.RG32F),V===n.HALF_FLOAT&&(ue=n.RG16F),V===n.UNSIGNED_BYTE&&(ue=n.RG8)),E===n.RGBA){let Ue=fe?jo:yt.getTransfer(pe);V===n.FLOAT&&(ue=n.RGBA32F),V===n.HALF_FLOAT&&(ue=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ue=Ue===Tt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function C(T,E,V){return v(T,V)===!0||T.isFramebufferTexture&&T.minFilter!==Tn&&T.minFilter!==Qn?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function A(T){return T===Tn||T===tf||T===Mc?n.NEAREST:n.LINEAR}function R(T){let E=T.target;E.removeEventListener("dispose",R),M(E),E.isVideoTexture&&u.delete(E)}function H(T){let E=T.target;E.removeEventListener("dispose",H),U(E)}function M(T){let E=i.get(T);if(E.__webglInit===void 0)return;let V=T.source,pe=f.get(V);if(pe){let fe=pe[E.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&S(T),Object.keys(pe).length===0&&f.delete(V)}i.remove(T)}function S(T){let E=i.get(T);n.deleteTexture(E.__webglTexture);let V=T.source,pe=f.get(V);delete pe[E.__cacheKey],a.memory.textures--}function U(T){let E=T.texture,V=i.get(T),pe=i.get(E);if(pe.__webglTexture!==void 0&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(V.__webglFramebuffer[fe]))for(let ue=0;ue<V.__webglFramebuffer[fe].length;ue++)n.deleteFramebuffer(V.__webglFramebuffer[fe][ue]);else n.deleteFramebuffer(V.__webglFramebuffer[fe]);V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer[fe])}else{if(Array.isArray(V.__webglFramebuffer))for(let fe=0;fe<V.__webglFramebuffer.length;fe++)n.deleteFramebuffer(V.__webglFramebuffer[fe]);else n.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&n.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let fe=0;fe<V.__webglColorRenderbuffer.length;fe++)V.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(V.__webglColorRenderbuffer[fe]);V.__webglDepthRenderbuffer&&n.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let fe=0,ue=E.length;fe<ue;fe++){let Ue=i.get(E[fe]);Ue.__webglTexture&&(n.deleteTexture(Ue.__webglTexture),a.memory.textures--),i.remove(E[fe])}i.remove(E),i.remove(T)}let z=0;function Y(){z=0}function P(){let T=z;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),z+=1,T}function B(T){let E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function G(T,E){let V=i.get(T);if(T.isVideoTexture&&ke(T),T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){let pe=T.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{we(V,T,E);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function K(T,E){let V=i.get(T);if(T.version>0&&V.__version!==T.version){we(V,T,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function j(T,E){let V=i.get(T);if(T.version>0&&V.__version!==T.version){we(V,T,E);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function Q(T,E){let V=i.get(T);if(T.version>0&&V.__version!==T.version){Fe(V,T,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let le={[Ks]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[oh]:n.MIRRORED_REPEAT},oe={[Tn]:n.NEAREST,[tf]:n.NEAREST_MIPMAP_NEAREST,[Mc]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[Rm]:n.LINEAR_MIPMAP_NEAREST,[Aa]:n.LINEAR_MIPMAP_LINEAR},Ee={[Hm]:n.NEVER,[qm]:n.ALWAYS,[km]:n.LESS,[qd]:n.LEQUAL,[Gm]:n.EQUAL,[Xm]:n.GEQUAL,[Vm]:n.GREATER,[Wm]:n.NOTEQUAL};function J(T,E,V){if(V?(n.texParameteri(T,n.TEXTURE_WRAP_S,le[E.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,le[E.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,le[E.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,oe[E.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,oe[E.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==fi||E.wrapT!==fi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,A(E.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,A(E.minFilter)),E.minFilter!==Tn&&E.minFilter!==Qn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ee[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let pe=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===Tn||E.minFilter!==Mc&&E.minFilter!==Aa||E.type===ds&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===pi&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(T,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function he(T,E){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",R));let pe=E.source,fe=f.get(pe);fe===void 0&&(fe={},f.set(pe,fe));let ue=B(E);if(ue!==T.__cacheKey){fe[ue]===void 0&&(fe[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),fe[ue].usedTimes++;let Ue=fe[T.__cacheKey];Ue!==void 0&&(fe[T.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(E)),T.__cacheKey=ue,T.__webglTexture=fe[ue].texture}return V}function we(T,E,V){let pe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pe=n.TEXTURE_3D);let fe=he(T,E),ue=E.source;t.bindTexture(pe,T.__webglTexture,n.TEXTURE0+V);let Ue=i.get(ue);if(ue.version!==Ue.__version||fe===!0){t.activeTexture(n.TEXTURE0+V);let Se=yt.getPrimaries(yt.workingColorSpace),Le=E.colorSpace===jn?null:yt.getPrimaries(E.colorSpace),Ve=E.colorSpace===jn||Se===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let et=d(E)&&m(E.image)===!1,de=x(E.image,et,!1,s.maxTextureSize);de=Re(E,de);let xt=m(de)||o,ht=r.convert(E.format,E.colorSpace),Ke=r.convert(E.type),Ge=b(E.internalFormat,ht,Ke,E.colorSpace,E.isVideoTexture);J(pe,E,xt);let Ne,it=E.mipmaps,Et=o&&E.isVideoTexture!==!0&&Ge!==Vd,Gt=Ue.__version===void 0||fe===!0,at=C(E,de,xt);if(E.isDepthTexture)Ge=n.DEPTH_COMPONENT,o?E.type===ds?Ge=n.DEPTH_COMPONENT32F:E.type===fs?Ge=n.DEPTH_COMPONENT24:E.type===Zs?Ge=n.DEPTH24_STENCIL8:Ge=n.DEPTH_COMPONENT16:E.type===ds&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Js&&Ge===n.DEPTH_COMPONENT&&E.type!==eu&&E.type!==fs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=fs,Ke=r.convert(E.type)),E.format===Wr&&Ge===n.DEPTH_COMPONENT&&(Ge=n.DEPTH_STENCIL,E.type!==Zs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Zs,Ke=r.convert(E.type))),Gt&&(Et?t.texStorage2D(n.TEXTURE_2D,1,Ge,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ge,de.width,de.height,0,ht,Ke,null));else if(E.isDataTexture)if(it.length>0&&xt){Et&&Gt&&t.texStorage2D(n.TEXTURE_2D,at,Ge,it[0].width,it[0].height);for(let ve=0,O=it.length;ve<O;ve++)Ne=it[ve],Et?t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Ne.width,Ne.height,ht,Ke,Ne.data):t.texImage2D(n.TEXTURE_2D,ve,Ge,Ne.width,Ne.height,0,ht,Ke,Ne.data);E.generateMipmaps=!1}else Et?(Gt&&t.texStorage2D(n.TEXTURE_2D,at,Ge,de.width,de.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,ht,Ke,de.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,de.width,de.height,0,ht,Ke,de.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Et&&Gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,Ge,it[0].width,it[0].height,de.depth);for(let ve=0,O=it.length;ve<O;ve++)Ne=it[ve],E.format!==di?ht!==null?Et?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,Ne.width,Ne.height,de.depth,ht,Ne.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,Ge,Ne.width,Ne.height,de.depth,0,Ne.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,Ne.width,Ne.height,de.depth,ht,Ke,Ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,Ge,Ne.width,Ne.height,de.depth,0,ht,Ke,Ne.data)}else{Et&&Gt&&t.texStorage2D(n.TEXTURE_2D,at,Ge,it[0].width,it[0].height);for(let ve=0,O=it.length;ve<O;ve++)Ne=it[ve],E.format!==di?ht!==null?Et?t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,Ne.width,Ne.height,ht,Ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,Ge,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Ne.width,Ne.height,ht,Ke,Ne.data):t.texImage2D(n.TEXTURE_2D,ve,Ge,Ne.width,Ne.height,0,ht,Ke,Ne.data)}else if(E.isDataArrayTexture)Et?(Gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,Ge,de.width,de.height,de.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,ht,Ke,de.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,de.width,de.height,de.depth,0,ht,Ke,de.data);else if(E.isData3DTexture)Et?(Gt&&t.texStorage3D(n.TEXTURE_3D,at,Ge,de.width,de.height,de.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,ht,Ke,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,de.width,de.height,de.depth,0,ht,Ke,de.data);else if(E.isFramebufferTexture){if(Gt)if(Et)t.texStorage2D(n.TEXTURE_2D,at,Ge,de.width,de.height);else{let ve=de.width,O=de.height;for(let be=0;be<at;be++)t.texImage2D(n.TEXTURE_2D,be,Ge,ve,O,0,ht,Ke,null),ve>>=1,O>>=1}}else if(it.length>0&&xt){Et&&Gt&&t.texStorage2D(n.TEXTURE_2D,at,Ge,it[0].width,it[0].height);for(let ve=0,O=it.length;ve<O;ve++)Ne=it[ve],Et?t.texSubImage2D(n.TEXTURE_2D,ve,0,0,ht,Ke,Ne):t.texImage2D(n.TEXTURE_2D,ve,Ge,ht,Ke,Ne);E.generateMipmaps=!1}else Et?(Gt&&t.texStorage2D(n.TEXTURE_2D,at,Ge,de.width,de.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,Ke,de)):t.texImage2D(n.TEXTURE_2D,0,Ge,ht,Ke,de);v(E,xt)&&y(pe),Ue.__version=ue.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Fe(T,E,V){if(E.image.length!==6)return;let pe=he(T,E),fe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+V);let ue=i.get(fe);if(fe.version!==ue.__version||pe===!0){t.activeTexture(n.TEXTURE0+V);let Ue=yt.getPrimaries(yt.workingColorSpace),Se=E.colorSpace===jn?null:yt.getPrimaries(E.colorSpace),Le=E.colorSpace===jn||Ue===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Ve=E.isCompressedTexture||E.image[0].isCompressedTexture,et=E.image[0]&&E.image[0].isDataTexture,de=[];for(let ve=0;ve<6;ve++)!Ve&&!et?de[ve]=x(E.image[ve],!1,!0,s.maxCubemapSize):de[ve]=et?E.image[ve].image:E.image[ve],de[ve]=Re(E,de[ve]);let xt=de[0],ht=m(xt)||o,Ke=r.convert(E.format,E.colorSpace),Ge=r.convert(E.type),Ne=b(E.internalFormat,Ke,Ge,E.colorSpace),it=o&&E.isVideoTexture!==!0,Et=ue.__version===void 0||pe===!0,Gt=C(E,xt,ht);J(n.TEXTURE_CUBE_MAP,E,ht);let at;if(Ve){it&&Et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,Ne,xt.width,xt.height);for(let ve=0;ve<6;ve++){at=de[ve].mipmaps;for(let O=0;O<at.length;O++){let be=at[O];E.format!==di?Ke!==null?it?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O,0,0,be.width,be.height,Ke,be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O,Ne,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O,0,0,be.width,be.height,Ke,Ge,be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O,Ne,be.width,be.height,0,Ke,Ge,be.data)}}}else{at=E.mipmaps,it&&Et&&(at.length>0&&Gt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,Ne,de[0].width,de[0].height));for(let ve=0;ve<6;ve++)if(et){it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,de[ve].width,de[ve].height,Ke,Ge,de[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ne,de[ve].width,de[ve].height,0,Ke,Ge,de[ve].data);for(let O=0;O<at.length;O++){let Te=at[O].image[ve].image;it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O+1,0,0,Te.width,Te.height,Ke,Ge,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O+1,Ne,Te.width,Te.height,0,Ke,Ge,Te.data)}}else{it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ke,Ge,de[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ne,Ke,Ge,de[ve]);for(let O=0;O<at.length;O++){let be=at[O];it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O+1,0,0,Ke,Ge,be.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O+1,Ne,Ke,Ge,be.image[ve])}}}v(E,ht)&&y(n.TEXTURE_CUBE_MAP),ue.__version=fe.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Ie(T,E,V,pe,fe,ue){let Ue=r.convert(V.format,V.colorSpace),Se=r.convert(V.type),Le=b(V.internalFormat,Ue,Se,V.colorSpace);if(!i.get(E).__hasExternalTextures){let et=Math.max(1,E.width>>ue),de=Math.max(1,E.height>>ue);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,ue,Le,et,de,E.depth,0,Ue,Se,null):t.texImage2D(fe,ue,Le,et,de,0,Ue,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ee(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,fe,i.get(V).__webglTexture,0,me(E)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,fe,i.get(V).__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(T,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,T),E.depthBuffer&&!E.stencilBuffer){let pe=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(V||ee(E)){let fe=E.depthTexture;fe&&fe.isDepthTexture&&(fe.type===ds?pe=n.DEPTH_COMPONENT32F:fe.type===fs&&(pe=n.DEPTH_COMPONENT24));let ue=me(E);ee(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,pe,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,pe,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,pe,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(E.depthBuffer&&E.stencilBuffer){let pe=me(E);V&&ee(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,n.DEPTH24_STENCIL8,E.width,E.height):ee(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let pe=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let fe=0;fe<pe.length;fe++){let ue=pe[fe],Ue=r.convert(ue.format,ue.colorSpace),Se=r.convert(ue.type),Le=b(ue.internalFormat,Ue,Se,ue.colorSpace),Ve=me(E);V&&ee(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Le,E.width,E.height):ee(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve,Le,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Le,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qe(T,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);let pe=i.get(E.depthTexture).__webglTexture,fe=me(E);if(E.depthTexture.format===Js)ee(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0);else if(E.depthTexture.format===Wr)ee(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function Be(T){let E=i.get(T),V=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Qe(E.__webglFramebuffer,T)}else if(V){E.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[pe]),E.__webglDepthbuffer[pe]=n.createRenderbuffer(),Ye(E.__webglDepthbuffer[pe],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),Ye(E.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(T,E,V){let pe=i.get(T);E!==void 0&&Ie(pe.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Be(T)}function N(T){let E=T.texture,V=i.get(T),pe=i.get(E);T.addEventListener("dispose",H),T.isWebGLMultipleRenderTargets!==!0&&(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=E.version,a.memory.textures++);let fe=T.isWebGLCubeRenderTarget===!0,ue=T.isWebGLMultipleRenderTargets===!0,Ue=m(T)||o;if(fe){V.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(o&&E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[Se]=[];for(let Le=0;Le<E.mipmaps.length;Le++)V.__webglFramebuffer[Se][Le]=n.createFramebuffer()}else V.__webglFramebuffer[Se]=n.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Se=0;Se<E.mipmaps.length;Se++)V.__webglFramebuffer[Se]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ue)if(s.drawBuffers){let Se=T.texture;for(let Le=0,Ve=Se.length;Le<Ve;Le++){let et=i.get(Se[Le]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&ee(T)===!1){let Se=ue?E:[E];V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Le=0;Le<Se.length;Le++){let Ve=Se[Le];V.__webglColorRenderbuffer[Le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Le]);let et=r.convert(Ve.format,Ve.colorSpace),de=r.convert(Ve.type),xt=b(Ve.internalFormat,et,de,Ve.colorSpace,T.isXRRenderTarget===!0),ht=me(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,xt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,V.__webglColorRenderbuffer[Le])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),J(n.TEXTURE_CUBE_MAP,E,Ue);for(let Se=0;Se<6;Se++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let Le=0;Le<E.mipmaps.length;Le++)Ie(V.__webglFramebuffer[Se][Le],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le);else Ie(V.__webglFramebuffer[Se],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);v(E,Ue)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){let Se=T.texture;for(let Le=0,Ve=Se.length;Le<Ve;Le++){let et=Se[Le],de=i.get(et);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),J(n.TEXTURE_2D,et,Ue),Ie(V.__webglFramebuffer,T,et,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,0),v(et,Ue)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let Se=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?Se=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Se,pe.__webglTexture),J(Se,E,Ue),o&&E.mipmaps&&E.mipmaps.length>0)for(let Le=0;Le<E.mipmaps.length;Le++)Ie(V.__webglFramebuffer[Le],T,E,n.COLOR_ATTACHMENT0,Se,Le);else Ie(V.__webglFramebuffer,T,E,n.COLOR_ATTACHMENT0,Se,0);v(E,Ue)&&y(Se),t.unbindTexture()}T.depthBuffer&&Be(T)}function _e(T){let E=m(T)||o,V=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let pe=0,fe=V.length;pe<fe;pe++){let ue=V[pe];if(v(ue,E)){let Ue=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Se=i.get(ue).__webglTexture;t.bindTexture(Ue,Se),y(Ue),t.unbindTexture()}}}function te(T){if(o&&T.samples>0&&ee(T)===!1){let E=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],V=T.width,pe=T.height,fe=n.COLOR_BUFFER_BIT,ue=[],Ue=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(T),Le=T.isWebGLMultipleRenderTargets===!0;if(Le)for(let Ve=0;Ve<E.length;Ve++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ve=0;Ve<E.length;Ve++){ue.push(n.COLOR_ATTACHMENT0+Ve),T.depthBuffer&&ue.push(Ue);let et=Se.__ignoreDepthValues!==void 0?Se.__ignoreDepthValues:!1;if(et===!1&&(T.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),Le&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ve]),et===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ue]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ue])),Le){let de=i.get(E[Ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,V,pe,0,0,V,pe,fe,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Le)for(let Ve=0;Ve<E.length;Ve++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ve]);let et=i.get(E[Ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,et,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}}function me(T){return Math.min(s.maxSamples,T.samples)}function ee(T){let E=i.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ke(T){let E=a.render.frame;u.get(T)!==E&&(u.set(T,E),T.update())}function Re(T,E){let V=T.colorSpace,pe=T.format,fe=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===ch||V!==Yi&&V!==jn&&(yt.getTransfer(V)===Tt?o===!1?e.has("EXT_sRGB")===!0&&pe===di?(T.format=ch,T.minFilter=Qn,T.generateMipmaps=!1):E=rl.sRGBToLinear(E):(pe!==di||fe!==ms)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}this.allocateTextureUnit=P,this.resetTextureUnits=Y,this.setTexture2D=G,this.setTexture2DArray=K,this.setTexture3D=j,this.setTextureCube=Q,this.rebindTextures=$e,this.setupRenderTarget=N,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=ee}function Z_(n,e,t){let i=t.isWebGL2;function s(r,a=jn){let o,l=yt.getTransfer(a);if(r===ms)return n.UNSIGNED_BYTE;if(r===Bd)return n.UNSIGNED_SHORT_4_4_4_4;if(r===zd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Cm)return n.BYTE;if(r===Pm)return n.SHORT;if(r===eu)return n.UNSIGNED_SHORT;if(r===Fd)return n.INT;if(r===fs)return n.UNSIGNED_INT;if(r===ds)return n.FLOAT;if(r===pi)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Im)return n.ALPHA;if(r===di)return n.RGBA;if(r===Lm)return n.LUMINANCE;if(r===Dm)return n.LUMINANCE_ALPHA;if(r===Js)return n.DEPTH_COMPONENT;if(r===Wr)return n.DEPTH_STENCIL;if(r===ch)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Nm)return n.RED;if(r===Hd)return n.RED_INTEGER;if(r===Um)return n.RG;if(r===kd)return n.RG_INTEGER;if(r===Gd)return n.RGBA_INTEGER;if(r===Ec||r===Sc||r===bc||r===Tc)if(l===Tt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ec)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Sc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===bc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Tc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ec)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Sc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===bc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Tc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===nf||r===sf||r===rf||r===af)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===nf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===sf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===rf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===af)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Vd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===of||r===lf)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===of)return l===Tt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===lf)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===cf||r===hf||r===uf||r===ff||r===df||r===pf||r===mf||r===gf||r===xf||r===yf||r===_f||r===vf||r===Mf||r===Ef)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===cf)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hf)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===uf)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ff)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===df)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===pf)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===mf)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===gf)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xf)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===yf)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_f)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vf)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Mf)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ef)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===wc||r===Sf||r===bf)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===wc)return l===Tt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Sf)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===bf)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Om||r===Tf||r===wf||r===Af)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===wc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Tf)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===wf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Af)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Zs?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Sh=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},It=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},J_={type:"move"},Sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(J_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},bh=class extends xs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null,x=t.getContextAttributes(),m=null,d=null,v=[],y=[],b=new re,C=null,A=new gn;A.layers.enable(1),A.viewport=new Ut;let R=new gn;R.layers.enable(2),R.viewport=new Ut;let H=[A,R],M=new Sh;M.layers.enable(1),M.layers.enable(2);let S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=v[J];return he===void 0&&(he=new Sa,v[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=v[J];return he===void 0&&(he=new Sa,v[J]=he),he.getGripSpace()},this.getHand=function(J){let he=v[J];return he===void 0&&(he=new Sa,v[J]=he),he.getHandSpace()};function z(J){let he=y.indexOf(J.inputSource);if(he===-1)return;let we=v[he];we!==void 0&&(we.update(J.inputSource,J.frame,c||a),we.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",P);for(let J=0;J<v.length;J++){let he=y[J];he!==null&&(y[J]=null,v[J].disconnect(he))}S=null,U=null,e.setRenderTarget(m),p=null,f=null,h=null,s=null,d=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let he={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new wn(p.framebufferWidth,p.framebufferHeight,{format:di,type:ms,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let he=null,we=null,Fe=null;x.depth&&(Fe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?Wr:Js,we=x.stencil?Zs:fs);let Ie={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new wn(f.textureWidth,f.textureHeight,{format:di,type:ms,depthTexture:new pl(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ye=e.properties.get(d);Ye.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(J){for(let he=0;he<J.removed.length;he++){let we=J.removed[he],Fe=y.indexOf(we);Fe>=0&&(y[Fe]=null,v[Fe].disconnect(we))}for(let he=0;he<J.added.length;he++){let we=J.added[he],Fe=y.indexOf(we);if(Fe===-1){for(let Ye=0;Ye<v.length;Ye++)if(Ye>=y.length){y.push(we),Fe=Ye;break}else if(y[Ye]===null){y[Ye]=we,Fe=Ye;break}if(Fe===-1)break}let Ie=v[Fe];Ie&&Ie.connect(we)}}let B=new I,G=new I;function K(J,he,we){B.setFromMatrixPosition(he.matrixWorld),G.setFromMatrixPosition(we.matrixWorld);let Fe=B.distanceTo(G),Ie=he.projectionMatrix.elements,Ye=we.projectionMatrix.elements,Qe=Ie[14]/(Ie[10]-1),Be=Ie[14]/(Ie[10]+1),$e=(Ie[9]+1)/Ie[5],N=(Ie[9]-1)/Ie[5],_e=(Ie[8]-1)/Ie[0],te=(Ye[8]+1)/Ye[0],me=Qe*_e,ee=Qe*te,ke=Fe/(-_e+te),Re=ke*-_e;he.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Re),J.translateZ(ke),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let T=Qe+ke,E=Be+ke,V=me-Re,pe=ee+(Fe-Re),fe=$e*Be/E*T,ue=N*Be/E*T;J.projectionMatrix.makePerspective(V,pe,fe,ue,T,E),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function j(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;M.near=R.near=A.near=J.near,M.far=R.far=A.far=J.far,(S!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,U=M.far);let he=J.parent,we=M.cameras;j(M,he);for(let Fe=0;Fe<we.length;Fe++)j(we[Fe],he);we.length===2?K(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),Q(J,M,he)};function Q(J,he,we){we===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(we.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ra*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)};let le=null;function oe(J,he){if(u=he.getViewerPose(c||a),g=he,u!==null){let we=u.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let Fe=!1;we.length!==M.cameras.length&&(M.cameras.length=0,Fe=!0);for(let Ie=0;Ie<we.length;Ie++){let Ye=we[Ie],Qe=null;if(p!==null)Qe=p.getViewport(Ye);else{let $e=h.getViewSubImage(f,Ye);Qe=$e.viewport,Ie===0&&(e.setRenderTargetTextures(d,$e.colorTexture,f.ignoreDepthValues?void 0:$e.depthStencilTexture),e.setRenderTarget(d))}let Be=H[Ie];Be===void 0&&(Be=new gn,Be.layers.enable(Ie),Be.viewport=new Ut,H[Ie]=Be),Be.matrix.fromArray(Ye.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ye.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Ie===0&&(M.matrix.copy(Be.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Fe===!0&&M.cameras.push(Be)}}for(let we=0;we<v.length;we++){let Fe=y[we],Ie=v[we];Fe!==null&&Ie!==void 0&&Ie.update(Fe,he,c||a)}le&&le(J,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),g=null}let Ee=new $d;Ee.setAnimationLoop(oe),this.setAnimationLoop=function(J){le=J},this.dispose=function(){}}};function $_(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Jd(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,y,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,v,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===nn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===nn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*y,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===nn&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function K_(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,y){let b=y.program;i.uniformBlockBinding(v,b)}function c(v,y){let b=s[v.id];b===void 0&&(g(v),b=u(v),s[v.id]=b,v.addEventListener("dispose",m));let C=y.program;i.updateUBOMapping(v,C);let A=e.render.frame;r[v.id]!==A&&(f(v),r[v.id]=A)}function u(v){let y=h();v.__bindingPointIndex=y;let b=n.createBuffer(),C=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,b),b}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],b=v.uniforms,C=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,R=b.length;A<R;A++){let H=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,S=H.length;M<S;M++){let U=H[M];if(p(U,A,M,C)===!0){let z=U.__offset,Y=Array.isArray(U.value)?U.value:[U.value],P=0;for(let B=0;B<Y.length;B++){let G=Y[B],K=x(G);typeof G=="number"||typeof G=="boolean"?(U.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,z+P,U.__data)):G.isMatrix3?(U.__data[0]=G.elements[0],U.__data[1]=G.elements[1],U.__data[2]=G.elements[2],U.__data[3]=0,U.__data[4]=G.elements[3],U.__data[5]=G.elements[4],U.__data[6]=G.elements[5],U.__data[7]=0,U.__data[8]=G.elements[6],U.__data[9]=G.elements[7],U.__data[10]=G.elements[8],U.__data[11]=0):(G.toArray(U.__data,P),P+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,y,b,C){let A=v.value,R=y+"_"+b;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{let H=C[R];if(typeof A=="number"||typeof A=="boolean"){if(H!==A)return C[R]=A,!0}else if(H.equals(A)===!1)return H.copy(A),!0}return!1}function g(v){let y=v.uniforms,b=0,C=16;for(let R=0,H=y.length;R<H;R++){let M=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,U=M.length;S<U;S++){let z=M[S],Y=Array.isArray(z.value)?z.value:[z.value];for(let P=0,B=Y.length;P<B;P++){let G=Y[P],K=x(G),j=b%C;j!==0&&C-j<K.boundary&&(b+=C-j),z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=K.storage}}}let A=b%C;return A>0&&(b+=C-A),v.__size=b,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ia=class{constructor(e={}){let{canvas:t=og(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,d=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yt,this._useLegacyLights=!1,this.toneMapping=ps,this.toneMappingExposure=1;let y=this,b=!1,C=0,A=0,R=null,H=-1,M=null,S=new Ut,U=new Ut,z=null,Y=new De(0),P=0,B=t.width,G=t.height,K=1,j=null,Q=null,le=new Ut(0,0,B,G),oe=new Ut(0,0,B,G),Ee=!1,J=new Pa,he=!1,we=!1,Fe=null,Ie=new zt,Ye=new re,Qe=new I,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function $e(){return R===null?K:1}let N=i;function _e(w,k){for(let q=0;q<w.length;q++){let Z=w[q],X=t.getContext(Z,k);if(X!==null)return X}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jh}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",be,!1),N===null){let k=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&k.shift(),N=_e(k,w),N===null)throw _e(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let te,me,ee,ke,Re,T,E,V,pe,fe,ue,Ue,Se,Le,Ve,et,de,xt,ht,Ke,Ge,Ne,it,Et;function Gt(){te=new gy(N),me=new hy(N,te,e),te.init(me),Ne=new Z_(N,te,me),ee=new q_(N,te,me),ke=new _y(N),Re=new N_,T=new Y_(N,te,ee,Re,me,Ne,ke),E=new fy(y),V=new my(y),pe=new Ag(N,me),it=new ly(N,te,pe,me),fe=new xy(N,pe,ke,it),ue=new Sy(N,fe,pe,ke),ht=new Ey(N,me,T),et=new uy(Re),Ue=new D_(y,E,V,te,me,it,et),Se=new $_(y,Re),Le=new O_,Ve=new G_(te,me),xt=new oy(y,E,V,ee,ue,f,l),de=new X_(y,ue,me),Et=new K_(N,ke,me,ee),Ke=new cy(N,te,ke,me),Ge=new yy(N,te,ke,me),ke.programs=Ue.programs,y.capabilities=me,y.extensions=te,y.properties=Re,y.renderLists=Le,y.shadowMap=de,y.state=ee,y.info=ke}Gt();let at=new bh(y,N);this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize(B,G,!1))},this.getSize=function(w){return w.set(B,G)},this.setSize=function(w,k,q=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,G=k,t.width=Math.floor(w*K),t.height=Math.floor(k*K),q===!0&&(t.style.width=w+"px",t.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(B*K,G*K).floor()},this.setDrawingBufferSize=function(w,k,q){B=w,G=k,K=q,t.width=Math.floor(w*q),t.height=Math.floor(k*q),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(S)},this.getViewport=function(w){return w.copy(le)},this.setViewport=function(w,k,q,Z){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,k,q,Z),ee.viewport(S.copy(le).multiplyScalar(K).floor())},this.getScissor=function(w){return w.copy(oe)},this.setScissor=function(w,k,q,Z){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,k,q,Z),ee.scissor(U.copy(oe).multiplyScalar(K).floor())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(w){ee.setScissorTest(Ee=w)},this.setOpaqueSort=function(w){j=w},this.setTransparentSort=function(w){Q=w},this.getClearColor=function(w){return w.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor.apply(xt,arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha.apply(xt,arguments)},this.clear=function(w=!0,k=!0,q=!0){let Z=0;if(w){let X=!1;if(R!==null){let Pe=R.texture.format;X=Pe===Gd||Pe===kd||Pe===Hd}if(X){let Pe=R.texture.type,ze=Pe===ms||Pe===fs||Pe===eu||Pe===Zs||Pe===Bd||Pe===zd,qe=xt.getClearColor(),Je=xt.getClearAlpha(),rt=qe.r,je=qe.g,tt=qe.b;ze?(p[0]=rt,p[1]=je,p[2]=tt,p[3]=Je,N.clearBufferuiv(N.COLOR,0,p)):(g[0]=rt,g[1]=je,g[2]=tt,g[3]=Je,N.clearBufferiv(N.COLOR,0,g))}else Z|=N.COLOR_BUFFER_BIT}k&&(Z|=N.DEPTH_BUFFER_BIT),q&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Le.dispose(),Ve.dispose(),Re.dispose(),E.dispose(),V.dispose(),ue.dispose(),it.dispose(),Et.dispose(),Ue.dispose(),at.dispose(),at.removeEventListener("sessionstart",Mn),at.removeEventListener("sessionend",Rt),Fe&&(Fe.dispose(),Fe=null),En.stop()};function ve(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=ke.autoReset,k=de.enabled,q=de.autoUpdate,Z=de.needsUpdate,X=de.type;Gt(),ke.autoReset=w,de.enabled=k,de.autoUpdate=q,de.needsUpdate=Z,de.type=X}function be(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Te(w){let k=w.target;k.removeEventListener("dispose",Te),Ze(k)}function Ze(w){We(w),Re.remove(w)}function We(w){let k=Re.get(w).programs;k!==void 0&&(k.forEach(function(q){Ue.releaseProgram(q)}),w.isShaderMaterial&&Ue.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,q,Z,X,Pe){k===null&&(k=Be);let ze=X.isMesh&&X.matrixWorld.determinant()<0,qe=Jp(w,k,q,Z,X);ee.setMaterial(Z,ze);let Je=q.index,rt=1;if(Z.wireframe===!0){if(Je=fe.getWireframeAttribute(q),Je===void 0)return;rt=2}let je=q.drawRange,tt=q.attributes.position,Wt=je.start*rt,Fn=(je.start+je.count)*rt;Pe!==null&&(Wt=Math.max(Wt,Pe.start*rt),Fn=Math.min(Fn,(Pe.start+Pe.count)*rt)),Je!==null?(Wt=Math.max(Wt,0),Fn=Math.min(Fn,Je.count)):tt!=null&&(Wt=Math.max(Wt,0),Fn=Math.min(Fn,tt.count));let en=Fn-Wt;if(en<0||en===1/0)return;it.setup(X,Z,qe,q,Je);let Bi,Ft=Ke;if(Je!==null&&(Bi=pe.get(Je),Ft=Ge,Ft.setIndex(Bi)),X.isMesh)Z.wireframe===!0?(ee.setLineWidth(Z.wireframeLinewidth*$e()),Ft.setMode(N.LINES)):Ft.setMode(N.TRIANGLES);else if(X.isLine){let ot=Z.linewidth;ot===void 0&&(ot=1),ee.setLineWidth(ot*$e()),X.isLineSegments?Ft.setMode(N.LINES):X.isLineLoop?Ft.setMode(N.LINE_LOOP):Ft.setMode(N.LINE_STRIP)}else X.isPoints?Ft.setMode(N.POINTS):X.isSprite&&Ft.setMode(N.TRIANGLES);if(X.isBatchedMesh)Ft.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)Ft.renderInstances(Wt,en,X.count);else if(q.isInstancedBufferGeometry){let ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,xc=Math.min(q.instanceCount,ot);Ft.renderInstances(Wt,en,xc)}else Ft.render(Wt,en)};function wt(w,k,q){w.transparent===!0&&w.side===xn&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,xo(w,k,q),w.side=gs,w.needsUpdate=!0,xo(w,k,q),w.side=xn):xo(w,k,q)}this.compile=function(w,k,q=null){q===null&&(q=w),m=Ve.get(q),m.init(),v.push(m),q.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),w!==q&&w.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights(y._useLegacyLights);let Z=new Set;return w.traverse(function(X){let Pe=X.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){let qe=Pe[ze];wt(qe,q,X),Z.add(qe)}else wt(Pe,q,X),Z.add(Pe)}),v.pop(),m=null,Z},this.compileAsync=function(w,k,q=null){let Z=this.compile(w,k,q);return new Promise(X=>{function Pe(){if(Z.forEach(function(ze){Re.get(ze).currentProgram.isReady()&&Z.delete(ze)}),Z.size===0){X(w);return}setTimeout(Pe,10)}te.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let At=null;function jt(w){At&&At(w)}function Mn(){En.stop()}function Rt(){En.start()}let En=new $d;En.setAnimationLoop(jt),typeof self!="undefined"&&En.setContext(self),this.setAnimationLoop=function(w){At=w,at.setAnimationLoop(w),w===null?En.stop():En.start()},at.addEventListener("sessionstart",Mn),at.addEventListener("sessionend",Rt),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(k),k=at.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,k,R),m=Ve.get(w,v.length),m.init(),v.push(m),Ie.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),J.setFromProjectionMatrix(Ie),we=this.localClippingEnabled,he=et.init(this.clippingPlanes,we),x=Le.get(w,d.length),x.init(),d.push(x),bi(w,k,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(j,Q),this.info.render.frame++,he===!0&&et.beginShadows();let q=m.state.shadowsArray;if(de.render(q,w,k),he===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset(),xt.render(x,w),m.setupLights(y._useLegacyLights),k.isArrayCamera){let Z=k.cameras;for(let X=0,Pe=Z.length;X<Pe;X++){let ze=Z[X];Wu(x,w,ze,ze.viewport)}}else Wu(x,w,k);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(y,w,k),it.resetDefaultState(),H=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function bi(w,k,q,Z){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){Z&&Qe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ie);let ze=ue.update(w),qe=w.material;qe.visible&&x.push(w,ze,qe,q,Qe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){let ze=ue.update(w),qe=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Qe.copy(w.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Qe.copy(ze.boundingSphere.center)),Qe.applyMatrix4(w.matrixWorld).applyMatrix4(Ie)),Array.isArray(qe)){let Je=ze.groups;for(let rt=0,je=Je.length;rt<je;rt++){let tt=Je[rt],Wt=qe[tt.materialIndex];Wt&&Wt.visible&&x.push(w,ze,Wt,q,Qe.z,tt)}}else qe.visible&&x.push(w,ze,qe,q,Qe.z,null)}}let Pe=w.children;for(let ze=0,qe=Pe.length;ze<qe;ze++)bi(Pe[ze],k,q,Z)}function Wu(w,k,q,Z){let X=w.opaque,Pe=w.transmissive,ze=w.transparent;m.setupLightsView(q),he===!0&&et.setGlobalState(y.clippingPlanes,q),Pe.length>0&&Zp(X,Pe,k,q),Z&&ee.viewport(S.copy(Z)),X.length>0&&go(X,k,q),Pe.length>0&&go(Pe,k,q),ze.length>0&&go(ze,k,q),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Zp(w,k,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;let Pe=me.isWebGL2;Fe===null&&(Fe=new wn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")?pi:ms,minFilter:Aa,samples:Pe?4:0})),y.getDrawingBufferSize(Ye),Pe?Fe.setSize(Ye.x,Ye.y):Fe.setSize(il(Ye.x),il(Ye.y));let ze=y.getRenderTarget();y.setRenderTarget(Fe),y.getClearColor(Y),P=y.getClearAlpha(),P<1&&y.setClearColor(16777215,.5),y.clear();let qe=y.toneMapping;y.toneMapping=ps,go(w,q,Z),T.updateMultisampleRenderTarget(Fe),T.updateRenderTargetMipmap(Fe);let Je=!1;for(let rt=0,je=k.length;rt<je;rt++){let tt=k[rt],Wt=tt.object,Fn=tt.geometry,en=tt.material,Bi=tt.group;if(en.side===xn&&Wt.layers.test(Z.layers)){let Ft=en.side;en.side=nn,en.needsUpdate=!0,Xu(Wt,q,Z,Fn,en,Bi),en.side=Ft,en.needsUpdate=!0,Je=!0}}Je===!0&&(T.updateMultisampleRenderTarget(Fe),T.updateRenderTargetMipmap(Fe)),y.setRenderTarget(ze),y.setClearColor(Y,P),y.toneMapping=qe}function go(w,k,q){let Z=k.isScene===!0?k.overrideMaterial:null;for(let X=0,Pe=w.length;X<Pe;X++){let ze=w[X],qe=ze.object,Je=ze.geometry,rt=Z===null?ze.material:Z,je=ze.group;qe.layers.test(q.layers)&&Xu(qe,k,q,Je,rt,je)}}function Xu(w,k,q,Z,X,Pe){w.onBeforeRender(y,k,q,Z,X,Pe),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(y,k,q,Z,w,Pe),X.transparent===!0&&X.side===xn&&X.forceSinglePass===!1?(X.side=nn,X.needsUpdate=!0,y.renderBufferDirect(q,k,Z,X,w,Pe),X.side=gs,X.needsUpdate=!0,y.renderBufferDirect(q,k,Z,X,w,Pe),X.side=xn):y.renderBufferDirect(q,k,Z,X,w,Pe),w.onAfterRender(y,k,q,Z,X,Pe)}function xo(w,k,q){k.isScene!==!0&&(k=Be);let Z=Re.get(w),X=m.state.lights,Pe=m.state.shadowsArray,ze=X.state.version,qe=Ue.getParameters(w,X.state,Pe,k,q),Je=Ue.getProgramCacheKey(qe),rt=Z.programs;Z.environment=w.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(w.isMeshStandardMaterial?V:E).get(w.envMap||Z.environment),rt===void 0&&(w.addEventListener("dispose",Te),rt=new Map,Z.programs=rt);let je=rt.get(Je);if(je!==void 0){if(Z.currentProgram===je&&Z.lightsStateVersion===ze)return Yu(w,qe),je}else qe.uniforms=Ue.getUniforms(w),w.onBuild(q,qe,y),w.onBeforeCompile(qe,y),je=Ue.acquireProgram(qe,Je),rt.set(Je,je),Z.uniforms=qe.uniforms;let tt=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(tt.clippingPlanes=et.uniform),Yu(w,qe),Z.needsLights=Kp(w),Z.lightsStateVersion=ze,Z.needsLights&&(tt.ambientLightColor.value=X.state.ambient,tt.lightProbe.value=X.state.probe,tt.directionalLights.value=X.state.directional,tt.directionalLightShadows.value=X.state.directionalShadow,tt.spotLights.value=X.state.spot,tt.spotLightShadows.value=X.state.spotShadow,tt.rectAreaLights.value=X.state.rectArea,tt.ltc_1.value=X.state.rectAreaLTC1,tt.ltc_2.value=X.state.rectAreaLTC2,tt.pointLights.value=X.state.point,tt.pointLightShadows.value=X.state.pointShadow,tt.hemisphereLights.value=X.state.hemi,tt.directionalShadowMap.value=X.state.directionalShadowMap,tt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,tt.spotShadowMap.value=X.state.spotShadowMap,tt.spotLightMatrix.value=X.state.spotLightMatrix,tt.spotLightMap.value=X.state.spotLightMap,tt.pointShadowMap.value=X.state.pointShadowMap,tt.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.currentProgram=je,Z.uniformsList=null,je}function qu(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=kr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Yu(w,k){let q=Re.get(w);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Jp(w,k,q,Z,X){k.isScene!==!0&&(k=Be),T.resetTextureUnits();let Pe=k.fog,ze=Z.isMeshStandardMaterial?k.environment:null,qe=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Yi,Je=(Z.isMeshStandardMaterial?V:E).get(Z.envMap||ze),rt=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,je=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),tt=!!q.morphAttributes.position,Wt=!!q.morphAttributes.normal,Fn=!!q.morphAttributes.color,en=ps;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(en=y.toneMapping);let Bi=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ft=Bi!==void 0?Bi.length:0,ot=Re.get(Z),xc=m.state.lights;if(he===!0&&(we===!0||w!==M)){let $n=w===M&&Z.id===H;et.setState(Z,w,$n)}let Vt=!1;Z.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==xc.state.version||ot.outputColorSpace!==qe||X.isBatchedMesh&&ot.batching===!1||!X.isBatchedMesh&&ot.batching===!0||X.isInstancedMesh&&ot.instancing===!1||!X.isInstancedMesh&&ot.instancing===!0||X.isSkinnedMesh&&ot.skinning===!1||!X.isSkinnedMesh&&ot.skinning===!0||X.isInstancedMesh&&ot.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ot.instancingColor===!1&&X.instanceColor!==null||ot.envMap!==Je||Z.fog===!0&&ot.fog!==Pe||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==et.numPlanes||ot.numIntersection!==et.numIntersection)||ot.vertexAlphas!==rt||ot.vertexTangents!==je||ot.morphTargets!==tt||ot.morphNormals!==Wt||ot.morphColors!==Fn||ot.toneMapping!==en||me.isWebGL2===!0&&ot.morphTargetsCount!==Ft)&&(Vt=!0):(Vt=!0,ot.__version=Z.version);let Bs=ot.currentProgram;Vt===!0&&(Bs=xo(Z,k,X));let Zu=!1,ua=!1,yc=!1,dn=Bs.getUniforms(),zs=ot.uniforms;if(ee.useProgram(Bs.program)&&(Zu=!0,ua=!0,yc=!0),Z.id!==H&&(H=Z.id,ua=!0),Zu||M!==w){dn.setValue(N,"projectionMatrix",w.projectionMatrix),dn.setValue(N,"viewMatrix",w.matrixWorldInverse);let $n=dn.map.cameraPosition;$n!==void 0&&$n.setValue(N,Qe.setFromMatrixPosition(w.matrixWorld)),me.logarithmicDepthBuffer&&dn.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&dn.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,ua=!0,yc=!0)}if(X.isSkinnedMesh){dn.setOptional(N,X,"bindMatrix"),dn.setOptional(N,X,"bindMatrixInverse");let $n=X.skeleton;$n&&(me.floatVertexTextures?($n.boneTexture===null&&$n.computeBoneTexture(),dn.setValue(N,"boneTexture",$n.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(dn.setOptional(N,X,"batchingTexture"),dn.setValue(N,"batchingTexture",X._matricesTexture,T));let _c=q.morphAttributes;if((_c.position!==void 0||_c.normal!==void 0||_c.color!==void 0&&me.isWebGL2===!0)&&ht.update(X,q,Bs),(ua||ot.receiveShadow!==X.receiveShadow)&&(ot.receiveShadow=X.receiveShadow,dn.setValue(N,"receiveShadow",X.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(zs.envMap.value=Je,zs.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),ua&&(dn.setValue(N,"toneMappingExposure",y.toneMappingExposure),ot.needsLights&&$p(zs,yc),Pe&&Z.fog===!0&&Se.refreshFogUniforms(zs,Pe),Se.refreshMaterialUniforms(zs,Z,K,G,Fe),kr.upload(N,qu(ot),zs,T)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(kr.upload(N,qu(ot),zs,T),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&dn.setValue(N,"center",X.center),dn.setValue(N,"modelViewMatrix",X.modelViewMatrix),dn.setValue(N,"normalMatrix",X.normalMatrix),dn.setValue(N,"modelMatrix",X.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let $n=Z.uniformsGroups;for(let vc=0,Qp=$n.length;vc<Qp;vc++)if(me.isWebGL2){let Ju=$n[vc];Et.update(Ju,Bs),Et.bind(Ju,Bs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Bs}function $p(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Kp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,k,q){Re.get(w.texture).__webglTexture=k,Re.get(w.depthTexture).__webglTexture=q;let Z=Re.get(w);Z.__hasExternalTextures=!0,Z.__hasExternalTextures&&(Z.__autoAllocateDepthBuffer=q===void 0,Z.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,k){let q=Re.get(w);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,q=0){R=w,C=k,A=q;let Z=!0,X=null,Pe=!1,ze=!1;if(w){let Je=Re.get(w);Je.__useDefaultFramebuffer!==void 0?(ee.bindFramebuffer(N.FRAMEBUFFER,null),Z=!1):Je.__webglFramebuffer===void 0?T.setupRenderTarget(w):Je.__hasExternalTextures&&T.rebindTextures(w,Re.get(w.texture).__webglTexture,Re.get(w.depthTexture).__webglTexture);let rt=w.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(ze=!0);let je=Re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(je[k])?X=je[k][q]:X=je[k],Pe=!0):me.isWebGL2&&w.samples>0&&T.useMultisampledRTT(w)===!1?X=Re.get(w).__webglMultisampledFramebuffer:Array.isArray(je)?X=je[q]:X=je,S.copy(w.viewport),U.copy(w.scissor),z=w.scissorTest}else S.copy(le).multiplyScalar(K).floor(),U.copy(oe).multiplyScalar(K).floor(),z=Ee;if(ee.bindFramebuffer(N.FRAMEBUFFER,X)&&me.drawBuffers&&Z&&ee.drawBuffers(w,X),ee.viewport(S),ee.scissor(U),ee.setScissorTest(z),Pe){let Je=Re.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,Je.__webglTexture,q)}else if(ze){let Je=Re.get(w.texture),rt=k||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Je.__webglTexture,q||0,rt)}H=-1},this.readRenderTargetPixels=function(w,k,q,Z,X,Pe,ze){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0&&(qe=qe[ze]),qe){ee.bindFramebuffer(N.FRAMEBUFFER,qe);try{let Je=w.texture,rt=Je.format,je=Je.type;if(rt!==di&&Ne.convert(rt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let tt=je===pi&&(te.has("EXT_color_buffer_half_float")||me.isWebGL2&&te.has("EXT_color_buffer_float"));if(je!==ms&&Ne.convert(je)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(je===ds&&(me.isWebGL2||te.has("OES_texture_float")||te.has("WEBGL_color_buffer_float")))&&!tt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-Z&&q>=0&&q<=w.height-X&&N.readPixels(k,q,Z,X,Ne.convert(rt),Ne.convert(je),Pe)}finally{let Je=R!==null?Re.get(R).__webglFramebuffer:null;ee.bindFramebuffer(N.FRAMEBUFFER,Je)}}},this.copyFramebufferToTexture=function(w,k,q=0){let Z=Math.pow(2,-q),X=Math.floor(k.image.width*Z),Pe=Math.floor(k.image.height*Z);T.setTexture2D(k,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,w.x,w.y,X,Pe),ee.unbindTexture()},this.copyTextureToTexture=function(w,k,q,Z=0){let X=k.image.width,Pe=k.image.height,ze=Ne.convert(q.format),qe=Ne.convert(q.type);T.setTexture2D(q,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment),k.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Z,w.x,w.y,X,Pe,ze,qe,k.image.data):k.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Z,w.x,w.y,k.mipmaps[0].width,k.mipmaps[0].height,ze,k.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,Z,w.x,w.y,ze,qe,k.image),Z===0&&q.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),ee.unbindTexture()},this.copyTextureToTexture3D=function(w,k,q,Z,X=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Pe=w.max.x-w.min.x+1,ze=w.max.y-w.min.y+1,qe=w.max.z-w.min.z+1,Je=Ne.convert(Z.format),rt=Ne.convert(Z.type),je;if(Z.isData3DTexture)T.setTexture3D(Z,0),je=N.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)T.setTexture2DArray(Z,0),je=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Z.unpackAlignment);let tt=N.getParameter(N.UNPACK_ROW_LENGTH),Wt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Fn=N.getParameter(N.UNPACK_SKIP_PIXELS),en=N.getParameter(N.UNPACK_SKIP_ROWS),Bi=N.getParameter(N.UNPACK_SKIP_IMAGES),Ft=q.isCompressedTexture?q.mipmaps[X]:q.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,Ft.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ft.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,w.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,w.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,w.min.z),q.isDataTexture||q.isData3DTexture?N.texSubImage3D(je,X,k.x,k.y,k.z,Pe,ze,qe,Je,rt,Ft.data):q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(je,X,k.x,k.y,k.z,Pe,ze,qe,Je,Ft.data)):N.texSubImage3D(je,X,k.x,k.y,k.z,Pe,ze,qe,Je,rt,Ft),N.pixelStorei(N.UNPACK_ROW_LENGTH,tt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Wt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Fn),N.pixelStorei(N.UNPACK_SKIP_ROWS,en),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Bi),X===0&&Z.generateMipmaps&&N.generateMipmap(je),ee.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),ee.unbindTexture()},this.resetState=function(){C=0,A=0,R=null,ee.reset(),it.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===tu?"display-p3":"srgb",t.unpackColorSpace=yt.workingColorSpace===Ll?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Yt?$s:Wd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===$s?Yt:Yi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Th=class extends Ia{};Th.prototype.isWebGL1Renderer=!0;var ml=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zr=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},gl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new I,La=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Da=class extends Ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,ga=new I,Dr=new I,Nr=new I,Ur=new re,xa=new re,np=new zt,Ho=new I,ya=new I,ko=new I,xd=new re,$c=new re,yd=new re,xl=class extends sn{constructor(e=new Da){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new gl(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new La(i,3,0,!1)),Lr.setAttribute("uv",new La(i,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),np.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Nr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Go(Ho.set(-.5,-.5,0),Nr,a,Dr,s,r),Go(ya.set(.5,-.5,0),Nr,a,Dr,s,r),Go(ko.set(.5,.5,0),Nr,a,Dr,s,r),xd.set(0,0),$c.set(1,0),yd.set(1,1);let o=e.ray.intersectTriangle(Ho,ya,ko,!1,ga);if(o===null&&(Go(ya.set(-.5,.5,0),Nr,a,Dr,s,r),$c.set(0,1),o=e.ray.intersectTriangle(Ho,ko,ya,!1,ga),o===null))return;let l=e.ray.origin.distanceTo(ga);l<e.near||l>e.far||t.push({distance:l,point:ga.clone(),uv:Ys.getInterpolation(ga,Ho,ya,ko,xd,$c,yd,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Go(n,e,t,i,s,r){Ur.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(xa.x=r*Ur.x-s*Ur.y,xa.y=s*Ur.x+r*Ur.y):xa.copy(Ur),n.copy(e),n.x+=xa.x,n.y+=xa.y,n.applyMatrix4(np)}var Na=class extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_d=new I,vd=new I,Md=new zt,Kc=new Ca,Vo=new js,wh=class extends sn{constructor(e=new Lt,t=new Na){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)_d.fromBufferAttribute(t,s-1),vd.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=_d.distanceTo(vd);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;Md.copy(s).invert(),Kc.copy(e.ray).applyMatrix4(Md);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new I,u=new I,h=new I,f=new I,p=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){let d=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let y=d,b=v-1;y<b;y+=p){let C=g.getX(y),A=g.getX(y+1);if(c.fromBufferAttribute(m,C),u.fromBufferAttribute(m,A),Kc.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let H=e.ray.origin.distanceTo(f);H<e.near||H>e.far||t.push({distance:H,point:h.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let y=d,b=v-1;y<b;y+=p){if(c.fromBufferAttribute(m,y),u.fromBufferAttribute(m,y+1),Kc.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(f);A<e.near||A>e.far||t.push({distance:A,point:h.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Ed=new I,Sd=new I,yl=class extends wh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Ed.fromBufferAttribute(t,s),Sd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ed.distanceTo(Sd);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Jr=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bd=new zt,Ah=new Ca,Wo=new js,Xo=new I,Ua=class extends sn{constructor(e=new Lt,t=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;bd.copy(s).invert(),Ah.copy(e.ray).applyMatrix4(bd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);Xo.fromBufferAttribute(h,m),Td(Xo,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,x=p;g<x;g++)Xo.fromBufferAttribute(h,g),Td(Xo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Td(n,e,t,i,s,r,a){let o=Ah.distanceSqToPoint(n);if(o<t){let l=new I;Ah.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var _l=class extends ei{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,s=[],r=[],a=[],o=new I,l=new zt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($t(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos($t(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Oa=class extends ti{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new re,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rh=class extends Oa{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function su(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var qo=new I,Qc=new su,jc=new su,eh=new su,Ch=class extends ti{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),c=qo);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Qc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),jc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),eh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),jc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),eh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Qc.calc(l),jc.calc(l),eh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Q_(n,e){let t=1-n;return t*t*e}function j_(n,e){return 2*(1-n)*n*e}function ev(n,e){return n*n*e}function ba(n,e,t,i){return Q_(n,e)+j_(n,t)+ev(n,i)}function tv(n,e){let t=1-n;return t*t*t*e}function nv(n,e){let t=1-n;return 3*t*t*n*e}function iv(n,e){return 3*(1-n)*n*n*e}function sv(n,e){return n*n*n*e}function Ta(n,e,t,i,s){return tv(n,e)+nv(n,t)+iv(n,i)+sv(n,s)}var vl=class extends ti{constructor(e=new re,t=new re,i=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ta(e,s.x,r.x,a.x,o.x),Ta(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ph=class extends ti{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ta(e,s.x,r.x,a.x,o.x),Ta(e,s.y,r.y,a.y,o.y),Ta(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ml=class extends ti{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ih=class extends ti{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends ti{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ba(e,s.x,r.x,a.x),ba(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lh=class extends ti{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ba(e,s.x,r.x,a.x),ba(e,s.y,r.y,a.y),ba(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(wd(o,l.x,c.x,u.x,h.x),wd(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Dh=Object.freeze({__proto__:null,ArcCurve:Rh,CatmullRomCurve3:Ch,CubicBezierCurve:vl,CubicBezierCurve3:Ph,EllipseCurve:Oa,LineCurve:Ml,LineCurve3:Ih,QuadraticBezierCurve:El,QuadraticBezierCurve3:Lh,SplineCurve:Sl}),Nh=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Dh[s.type]().fromJSON(s))}return this}},Fa=class extends Nh{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ml(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new El(this.currentPoint.clone(),new re(e,t),new re(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new vl(this.currentPoint.clone(),new re(e,t),new re(i,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Sl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Oa(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bl=class n extends Lt{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=$t(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new I,f=new re,p=new I,g=new I,x=new I,m=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=t;v++){let y=i+v*u*s,b=Math.sin(y),C=Math.cos(y);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*b,h.y=e[A].y,h.z=e[A].x*C,a.push(h.x,h.y,h.z),f.x=v/t,f.y=A/(e.length-1),o.push(f.x,f.y);let R=l[3*A+0]*b,H=l[3*A+1],M=l[3*A+0]*C;c.push(R,H,M)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let b=y+v*e.length,C=b,A=b+e.length,R=b+e.length+1,H=b+1;r.push(C,A,H),r.push(R,H,A)}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},vs=class n extends bl{constructor(e=1,t=1,i=4,s=8){let r=new Fa;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Tl=class n extends Lt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,u=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=i+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pi=class n extends Lt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],g=0,x=[],m=i/2,d=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(p,2));function v(){let b=new I,C=new I,A=0,R=(t-e)/i;for(let H=0;H<=r;H++){let M=[],S=H/r,U=S*(t-e)+e;for(let z=0;z<=s;z++){let Y=z/s,P=Y*l+o,B=Math.sin(P),G=Math.cos(P);C.x=U*B,C.y=-S*i+m,C.z=U*G,h.push(C.x,C.y,C.z),b.set(B,R,G).normalize(),f.push(b.x,b.y,b.z),p.push(Y,1-S),M.push(g++)}x.push(M)}for(let H=0;H<s;H++)for(let M=0;M<r;M++){let S=x[M][H],U=x[M+1][H],z=x[M+1][H+1],Y=x[M][H+1];u.push(S,U,Y),u.push(U,z,Y),A+=6}c.addGroup(d,A,0),d+=A}function y(b){let C=g,A=new re,R=new I,H=0,M=b===!0?e:t,S=b===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),g++;let U=g;for(let z=0;z<=s;z++){let P=z/s*l+o,B=Math.cos(P),G=Math.sin(P);R.x=M*G,R.y=m*S,R.z=M*B,h.push(R.x,R.y,R.z),f.push(0,S,0),A.x=B*.5+.5,A.y=G*.5*S+.5,p.push(A.x,A.y),g++}for(let z=0;z<s;z++){let Y=C+z,P=U+z;b===!0?u.push(P,P+1,Y):u.push(P+1,P,Y),H+=3}c.addGroup(d,H,b===!0?1:2),d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$r=class n extends Pi{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ba=class n extends Lt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new I,b=new I,C=new I;for(let A=0;A<t.length;A+=3)p(t[A+0],y),p(t[A+1],b),p(t[A+2],C),l(y,b,C,v)}function l(v,y,b,C){let A=C+1,R=[];for(let H=0;H<=A;H++){R[H]=[];let M=v.clone().lerp(b,H/A),S=y.clone().lerp(b,H/A),U=A-H;for(let z=0;z<=U;z++)z===0&&H===A?R[H][z]=M:R[H][z]=M.clone().lerp(S,z/U)}for(let H=0;H<A;H++)for(let M=0;M<2*(A-H)-1;M++){let S=Math.floor(M/2);M%2===0?(f(R[H][S+1]),f(R[H+1][S]),f(R[H][S])):(f(R[H][S+1]),f(R[H+1][S+1]),f(R[H+1][S]))}}function c(v){let y=new I;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function u(){let v=new I;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=m(v)/2/Math.PI+.5,C=d(v)/Math.PI+.5;a.push(b,1-C)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],C=a[v+4],A=Math.max(y,b,C),R=Math.min(y,b,C);A>.9&&R<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),C<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,y){let b=v*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let v=new I,y=new I,b=new I,C=new I,A=new re,R=new re,H=new re;for(let M=0,S=0;M<r.length;M+=9,S+=6){v.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),A.set(a[S+0],a[S+1]),R.set(a[S+2],a[S+3]),H.set(a[S+4],a[S+5]),C.copy(v).add(y).add(b).divideScalar(3);let U=m(C);x(A,S+0,v,U),x(R,S+2,y,U),x(H,S+4,b,U)}}function x(v,y,b,C){C<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=C/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Ms=class extends Fa{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Fa().fromJSON(s))}return this}},rv={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=ip(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,f,p;if(i&&(r=hv(n,e,r,t)),n.length>80*t){o=c=n[0],l=u=n[1];for(let g=t;g<s;g+=t)h=n[g],f=n[g+1],h<o&&(o=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);p=Math.max(c-o,u-l),p=p!==0?32767/p:0}return za(r,a,t,o,l,p,0),a}};function ip(n,e,t,i,s){let r,a;if(s===Mv(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Ad(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Ad(r,n[r],n[r+1],a);return a&&Ul(a,a.next)&&(ka(a),a=a.next),a}function er(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ul(t,t.next)||Bt(t.prev,t,t.next)===0)){if(ka(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function za(n,e,t,i,s,r,a){if(!n)return;!a&&r&&mv(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?ov(n,i,s,r):av(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),ka(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=lv(er(n),e,t),za(n,e,t,i,s,r,2)):a===2&&cv(n,e,t,i,s,r):za(er(n),e,t,i,s,r,1);break}}}function av(n){let e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&Br(s,o,r,l,a,c,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ov(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Bt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,x=o>l?o>c?o:c:l>c?l:c,m=u>h?u>f?u:f:h>f?h:f,d=Uh(p,g,e,t,i),v=Uh(x,m,e,t,i),y=n.prevZ,b=n.nextZ;for(;y&&y.z>=d&&b&&b.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Br(o,u,l,h,c,f,y.x,y.y)&&Bt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Br(o,u,l,h,c,f,b.x,b.y)&&Bt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Br(o,u,l,h,c,f,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Br(o,u,l,h,c,f,b.x,b.y)&&Bt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function lv(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ul(s,r)&&sp(s,i,i.next,r)&&Ha(s,r)&&Ha(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),ka(i),ka(i.next),i=n=r),i=i.next}while(i!==n);return er(i)}function cv(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yv(a,o)){let l=rp(a,o);a=er(a,a.next),l=er(l,l.next),za(a,e,t,i,s,r,0),za(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function hv(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=ip(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(xv(c));for(s.sort(uv),r=0;r<s.length;r++)t=fv(s[r],t);return t}function uv(n,e){return n.x-e.x}function fv(n,e){let t=dv(n,e);if(!t)return e;let i=rp(t,n);return er(i,i.next),er(t,t.next)}function dv(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Br(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),Ha(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&pv(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function pv(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function mv(n,e,t,i){let s=n;do s.z===0&&(s.z=Uh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,gv(s)}function gv(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function Uh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function xv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Br(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function yv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_v(n,e)&&(Ha(n,e)&&Ha(e,n)&&vv(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||Ul(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ul(n,e){return n.x===e.x&&n.y===e.y}function sp(n,e,t,i){let s=Zo(Bt(n,e,t)),r=Zo(Bt(n,e,i)),a=Zo(Bt(t,i,n)),o=Zo(Bt(t,i,e));return!!(s!==r&&a!==o||s===0&&Yo(n,t,e)||r===0&&Yo(n,i,e)||a===0&&Yo(t,n,i)||o===0&&Yo(t,e,i))}function Yo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Zo(n){return n>0?1:n<0?-1:0}function _v(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ha(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function vv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function rp(n,e){let t=new Oh(n.i,n.x,n.y),i=new Oh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ad(n,e,t,i){let s=new Oh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ka(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Oh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mv(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var wa=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Rd(e),Cd(i,e);let a=e.length;t.forEach(Rd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Cd(i,t[l]);let o=rv.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Rd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Cd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var tr=class n extends Lt{constructor(e=new Ms([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Ev,y,b=!1,C,A,R,H;d&&(y=d.getSpacedPoints(u),b=!0,f=!1,C=d.computeFrenetFrames(u,!1),A=new I,R=new I,H=new I),f||(m=0,p=0,g=0,x=0);let M=o.extractPoints(c),S=M.shape,U=M.holes;if(!wa.isClockWise(S)){S=S.reverse();for(let N=0,_e=U.length;N<_e;N++){let te=U[N];wa.isClockWise(te)&&(U[N]=te.reverse())}}let Y=wa.triangulateShape(S,U),P=S;for(let N=0,_e=U.length;N<_e;N++){let te=U[N];S=S.concat(te)}function B(N,_e,te){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(_e,te)}let G=S.length,K=Y.length;function j(N,_e,te){let me,ee,ke,Re=N.x-_e.x,T=N.y-_e.y,E=te.x-N.x,V=te.y-N.y,pe=Re*Re+T*T,fe=Re*V-T*E;if(Math.abs(fe)>Number.EPSILON){let ue=Math.sqrt(pe),Ue=Math.sqrt(E*E+V*V),Se=_e.x-T/ue,Le=_e.y+Re/ue,Ve=te.x-V/Ue,et=te.y+E/Ue,de=((Ve-Se)*V-(et-Le)*E)/(Re*V-T*E);me=Se+Re*de-N.x,ee=Le+T*de-N.y;let xt=me*me+ee*ee;if(xt<=2)return new re(me,ee);ke=Math.sqrt(xt/2)}else{let ue=!1;Re>Number.EPSILON?E>Number.EPSILON&&(ue=!0):Re<-Number.EPSILON?E<-Number.EPSILON&&(ue=!0):Math.sign(T)===Math.sign(V)&&(ue=!0),ue?(me=-T,ee=Re,ke=Math.sqrt(pe)):(me=Re,ee=T,ke=Math.sqrt(pe/2))}return new re(me/ke,ee/ke)}let Q=[];for(let N=0,_e=P.length,te=_e-1,me=N+1;N<_e;N++,te++,me++)te===_e&&(te=0),me===_e&&(me=0),Q[N]=j(P[N],P[te],P[me]);let le=[],oe,Ee=Q.concat();for(let N=0,_e=U.length;N<_e;N++){let te=U[N];oe=[];for(let me=0,ee=te.length,ke=ee-1,Re=me+1;me<ee;me++,ke++,Re++)ke===ee&&(ke=0),Re===ee&&(Re=0),oe[me]=j(te[me],te[ke],te[Re]);le.push(oe),Ee=Ee.concat(oe)}for(let N=0;N<m;N++){let _e=N/m,te=p*Math.cos(_e*Math.PI/2),me=g*Math.sin(_e*Math.PI/2)+x;for(let ee=0,ke=P.length;ee<ke;ee++){let Re=B(P[ee],Q[ee],me);Ie(Re.x,Re.y,-te)}for(let ee=0,ke=U.length;ee<ke;ee++){let Re=U[ee];oe=le[ee];for(let T=0,E=Re.length;T<E;T++){let V=B(Re[T],oe[T],me);Ie(V.x,V.y,-te)}}}let J=g+x;for(let N=0;N<G;N++){let _e=f?B(S[N],Ee[N],J):S[N];b?(R.copy(C.normals[0]).multiplyScalar(_e.x),A.copy(C.binormals[0]).multiplyScalar(_e.y),H.copy(y[0]).add(R).add(A),Ie(H.x,H.y,H.z)):Ie(_e.x,_e.y,0)}for(let N=1;N<=u;N++)for(let _e=0;_e<G;_e++){let te=f?B(S[_e],Ee[_e],J):S[_e];b?(R.copy(C.normals[N]).multiplyScalar(te.x),A.copy(C.binormals[N]).multiplyScalar(te.y),H.copy(y[N]).add(R).add(A),Ie(H.x,H.y,H.z)):Ie(te.x,te.y,h/u*N)}for(let N=m-1;N>=0;N--){let _e=N/m,te=p*Math.cos(_e*Math.PI/2),me=g*Math.sin(_e*Math.PI/2)+x;for(let ee=0,ke=P.length;ee<ke;ee++){let Re=B(P[ee],Q[ee],me);Ie(Re.x,Re.y,h+te)}for(let ee=0,ke=U.length;ee<ke;ee++){let Re=U[ee];oe=le[ee];for(let T=0,E=Re.length;T<E;T++){let V=B(Re[T],oe[T],me);b?Ie(V.x,V.y+y[u-1].y,y[u-1].x+te):Ie(V.x,V.y,h+te)}}}he(),we();function he(){let N=s.length/3;if(f){let _e=0,te=G*_e;for(let me=0;me<K;me++){let ee=Y[me];Ye(ee[2]+te,ee[1]+te,ee[0]+te)}_e=u+m*2,te=G*_e;for(let me=0;me<K;me++){let ee=Y[me];Ye(ee[0]+te,ee[1]+te,ee[2]+te)}}else{for(let _e=0;_e<K;_e++){let te=Y[_e];Ye(te[2],te[1],te[0])}for(let _e=0;_e<K;_e++){let te=Y[_e];Ye(te[0]+G*u,te[1]+G*u,te[2]+G*u)}}i.addGroup(N,s.length/3-N,0)}function we(){let N=s.length/3,_e=0;Fe(P,_e),_e+=P.length;for(let te=0,me=U.length;te<me;te++){let ee=U[te];Fe(ee,_e),_e+=ee.length}i.addGroup(N,s.length/3-N,1)}function Fe(N,_e){let te=N.length;for(;--te>=0;){let me=te,ee=te-1;ee<0&&(ee=N.length-1);for(let ke=0,Re=u+m*2;ke<Re;ke++){let T=G*ke,E=G*(ke+1),V=_e+me+T,pe=_e+ee+T,fe=_e+ee+E,ue=_e+me+E;Qe(V,pe,fe,ue)}}}function Ie(N,_e,te){l.push(N),l.push(_e),l.push(te)}function Ye(N,_e,te){Be(N),Be(_e),Be(te);let me=s.length/3,ee=v.generateTopUV(i,s,me-3,me-2,me-1);$e(ee[0]),$e(ee[1]),$e(ee[2])}function Qe(N,_e,te,me){Be(N),Be(_e),Be(me),Be(_e),Be(te),Be(me);let ee=s.length/3,ke=v.generateSideWallUV(i,s,ee-6,ee-3,ee-2,ee-1);$e(ke[0]),$e(ke[1]),$e(ke[3]),$e(ke[1]),$e(ke[2]),$e(ke[3])}function Be(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function $e(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Sv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dh[s.type]().fromJSON(s)),new n(i,e.options)}},Ev={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new re(r,a),new re(o,l),new re(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-h),new re(f,1-g),new re(x,1-d)]:[new re(o,1-l),new re(u,1-h),new re(p,1-g),new re(m,1-d)]}};function Sv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nr=class n extends Ba{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Zi=class n extends Ba{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Es=class n extends Lt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/s,p=new I,g=new re;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let d=r+m/i*a;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let d=0;d<i;d++){let v=d+m,y=v,b=v+i+1,C=v+i+2,A=v+1;o.push(y,b,A),o.push(b,C,A)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Jt=class n extends Lt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new I,f=new I,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],y=d/i,b=0;d===0&&a===0?b=.5/t:d===i&&l===Math.PI&&(b=-.5/t);for(let C=0;C<=t;C++){let A=C/t;h.x=-e*Math.cos(s+A*r)*Math.sin(a+y*o),h.y=e*Math.cos(a+y*o),h.z=e*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(A+b,1-y),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){let y=u[d][v+1],b=u[d][v],C=u[d+1][v],A=u[d+1][v+1];(d!==0||a>0)&&p.push(y,b,A),(d!==i-1||l<Math.PI)&&p.push(b,C,A)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},wl=class n extends Ba{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},An=class n extends Lt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new I,h=new I,f=new I;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,v=(s+1)*p+g;a.push(x,m,v),a.push(m,d,v)}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Al=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gt=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xd,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ii=class extends gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Jo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function bv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Kr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fh=class extends Kr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rf,endingEnd:Rf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cf:r=e,o=2*t-i;break;case Pf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cf:a=e,l=2*i-t;break;case Pf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let C=0;C!==o;++C)r[C]=d*a[u+C]+v*a[c+C]+y*a[l+C]+b*a[h+C];return r}},Bh=class extends Kr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},zh=class extends Kr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jo(t,this.TimeBufferType),this.values=Jo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Jo(e.times,Array),values:Jo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ko:t=this.InterpolantFactoryMethodDiscrete;break;case Qo:t=this.InterpolantFactoryMethodLinear;break;case Ac:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&bv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ac,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,f=h-i,p=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Qo;var ir=class extends mi{};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Ko;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Hh=class extends mi{};Hh.prototype.ValueTypeName="color";var kh=class extends mi{};kh.prototype.ValueTypeName="number";var Gh=class extends Kr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ys.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ga=class extends mi{InterpolantFactoryMethodLinear(e){return new Gh(this.times,this.values,this.getValueSize(),e)}};Ga.prototype.ValueTypeName="quaternion";Ga.prototype.DefaultInterpolation=Qo;Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends mi{};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Ko;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vh=class extends mi{};Vh.prototype.ValueTypeName="vector";var Wh=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Tv=new Wh,Xh=class{constructor(e){this.manager=e!==void 0?e:Tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Va=class extends sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Rl=class extends Va{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},th=new zt,Pd=new I,Id=new I,Cl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pa,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pd),Id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Id),t.updateMatrixWorld(),th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ld=new zt,_a=new I,nh=new I,qh=class extends Cl{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new Ut(2,1,1,1),new Ut(0,1,1,1),new Ut(3,1,1,1),new Ut(1,1,1,1),new Ut(3,0,1,1),new Ut(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),_a.setFromMatrixPosition(e.matrixWorld),i.position.copy(_a),nh.copy(i.position),nh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(nh),i.updateMatrixWorld(),s.makeTranslation(-_a.x,-_a.y,-_a.z),Ld.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld)}},rr=class extends Va{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new qh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Yh=class extends Cl{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends Va{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Pl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Dd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Dd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Dd(){return(typeof performance=="undefined"?Date:performance).now()}var ru="\\[\\]\\.:\\/",wv=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",Av="[^"+ru.replace("\\.","")+"]",Rv=/((?:WC+[\/:])*)/.source.replace("WC",au),Cv=/(WCOD+)?/.source.replace("WCOD",Av),Pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),Iv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Lv=new RegExp("^"+Rv+Cv+Pv+Iv+"$"),Dv=["material","materials","bones","map"],Zh=class{constructor(e,t,i){let s=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wv,"")}static parseTrackName(e){let t=Lv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Dv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Zh;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o1=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jh}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jh);var Ol={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Uv=new qr(-1,1,1,-1,0,1),ou=class extends Lt{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},Ov=new ou,bs=class{constructor(e){this._mesh=new ce(Ov,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Uv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Fl=class extends kn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ss.clone(e.uniforms),this.material=new Zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new bs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var qa=class extends kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Bl=class extends kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var zl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new re);this._width=i.width,this._height=i.height,t=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fl(Ol),this.copyPass.material.blending=Ai,this.clock=new Pl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}qa!==void 0&&(a instanceof qa?i=!0:a instanceof Bl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hl=class extends kn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new De}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var ap={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ea=class n extends kn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new re(e.x,e.y):new re(256,256),this.clearColor=new De(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(r,a,{type:pi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new wn(r,a,{type:pi});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new wn(r,a,{type:pi});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=ap;this.highPassUniforms=Ss.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new re(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Ol;this.copyUniforms=Ss.clone(u.uniforms),this.blendMaterial=new Zt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Dn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new De,this.oldClearAlpha=1,this.basic=new ft,this.fsQuad=new bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new re(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Zt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ea.BlurDirectionX=new re(1,0);ea.BlurDirectionY=new re(0,1);var op={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var kl=class extends kn{constructor(){super();let e=op;this.uniforms=Ss.clone(e.uniforms),this.material=new Al({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},yt.getTransfer(this._outputColorSpace)===Tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$h?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===jh&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Gl=class extends Zr{constructor(e=null){super();let t=new Hn;t.deleteAttribute("uv");let i=new gt({side:nn}),s=new gt,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new rr(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new ce(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new ce(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new ce(t,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let u=new ce(t,s);u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),this.add(u);let h=new ce(t,s);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let f=new ce(t,s);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let p=new ce(t,s);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let g=new ce(t,ta(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new ce(t,ta(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new ce(t,ta(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let d=new ce(t,ta(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let v=new ce(t,ta(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let y=new ce(t,ta(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ta(n){let e=new ft;return e.color.setScalar(n),e}function lu(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,a=0,o=Object.keys(n.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let v=0,y=o.length;v<y;v++){let b=o[v],C=n.attributes[b];l[b]=new Ct(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let A=n.morphAttributes[b];A&&(c[b]=new Ct(new A.array.constructor(A.count*A.itemSize),A.itemSize,A.normalized))}let p=e*.5,g=Math.log10(1/e),x=Math.pow(10,g),m=p*x;for(let v=0;v<r;v++){let y=i?i.getX(v):v,b="";for(let C=0,A=o.length;C<A;C++){let R=o[C],H=n.getAttribute(R),M=H.itemSize;for(let S=0;S<M;S++)b+=`${~~(H[h[S]](y)*x+m)},`}if(b in t)u.push(t[b]);else{for(let C=0,A=o.length;C<A;C++){let R=o[C],H=n.getAttribute(R),M=n.morphAttributes[R],S=H.itemSize,U=l[R],z=c[R];for(let Y=0;Y<S;Y++){let P=h[Y],B=f[Y];if(U[B](a,H[P](y)),M)for(let G=0,K=M.length;G<K;G++)z[G][B](a,M[G][P](y))}}t[b]=a,u.push(a),a++}}let d=n.clone();for(let v in n.attributes){let y=l[v];if(d.setAttribute(v,new Ct(y.array.slice(0,a*y.itemSize),y.itemSize,y.normalized)),v in c)for(let b=0;b<c[v].length;b++){let C=c[v][b];d.morphAttributes[v][b]=new Ct(C.array.slice(0,a*C.itemSize),C.itemSize,C.normalized)}}return d.setIndex(u),d}var Us={get(n,e){try{let t=localStorage.getItem("esq_"+n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem("esq_"+n,JSON.stringify(e))}catch{}}},ts=Us.get("lang",0);ts>=0&&ts<=2||(ts=0);document.documentElement.lang=["es","en","zh"][ts];var lp={"OLEADA {0}/3":["WAVE {0}/3","\u7B2C {0}/3 \u6CE2"],"\xA1Respira! Premios a la vista":["Breathe! Rewards incoming","\u5598\u53E3\u6C14\uFF01\u5956\u52B1\u6765\u4E86"],MEJORAR:["UPGRADE","\u5347\u7EA7"],EVOLUCIONAR:["EVOLVE","\u8FDB\u5316"],USAR:["USE","\u4F7F\u7528"],"EN USO":["IN USE","\u4F7F\u7528\u4E2D"]," \xB7 +{0} fragmentos":[" \xB7 +{0} fragments"," \xB7 +{0} \u788E\u7247"]," \xB7 +{0} n\xFAcleos":[" \xB7 +{0} cores"," \xB7 +{0} \u6838\u5FC3"],"+1 carga de energ\xEDa":["+1 energy charge","+1 \u80FD\u91CF"],"+1 de da\xF1o en cada disparo":["+1 damage per shot","\u6BCF\u6B21\u5C04\u51FB\u4F24\u5BB3 +1"],"+1 escudo por nivel en cada partida":["+1 shield per level each game","\u6BCF\u7EA7\u6BCF\u5C40 +1 \u62A4\u76FE"],"+{0} cr\xE9ditos":["+{0} credits","+{0} \u4FE1\u7528\u70B9"],"ABISMO DE CASIOPEA":["CASSIOPEIA ABYSS","\u4ED9\u540E\u5EA7\u6DF1\u6E0A"],"ABRIR C\xC1PSULA":["OPEN CAPSULE","\u6253\u5F00\u80F6\u56CA"],"ABRIR OTRO":["OPEN ANOTHER","\u518D\u5F00\u4E00\u4E2A"],ACORAZADO:["DREADNOUGHT","\u65E0\u754F\u8230"],AGUIJ\u00D3N:["STINGER","\u6BD2\u523A"],ALAS:["WINGS","\u673A\u7FFC"],"ARTEFACTO ALIEN\xCDGENA":["ALIEN ARTIFACT","\u5916\u661F\u795E\u5668"],Almirante:["Admiral","\u4E0A\u5C06"],"Aparecen m\xE1s power-ups":["More power-ups appear","\u51FA\u73B0\u66F4\u591A\u9053\u5177"],Ataque:["Attack","\u653B\u51FB"],"Ataque devastador \xB7 doble ca\xF1\xF3n":["Devastating attack \xB7 twin cannon","\u6BC1\u706D\u653B\u51FB \xB7 \u53CC\u70AE"],"Atrae power-ups y chatarra":["Attracts power-ups and credits","\u5438\u5F15\u9053\u5177\u548C\u4FE1\u7528\u70B9"],BLINDAJE:["ARMOR","\u88C5\u7532"],"BOMBA RECARGABLE":["RECHARGEABLE BOMB","\u53EF\u5145\u80FD\u70B8\u5F39"],Blanco:["White","\u767D\u8272"],"Bloquea 1 golpe; recarga 40 / 30 / 20 s":["Blocks 1 hit; recharges in 40 / 30 / 20 s","\u62B5\u6321 1 \u6B21\u653B\u51FB\uFF1B40 / 30 / 20 \u79D2\u5145\u80FD"],"Bolsa de cristales":["Bag of crystals","\u4E00\u888B\u6C34\u6676"],"Bot\xF3n de bomba: recarga 90 / 70 / 50 s":["Bomb button: recharges in 90 / 70 / 50 s","\u70B8\u5F39\u6309\u94AE\uFF1A90 / 70 / 50 \u79D2\u5145\u80FD"],CADENCIA:["FIRE RATE","\u5C04\u901F"],CA\u00D1ONES:["CANNONS","\u70AE\u7BA1"],CELESTIAL:["CELESTIAL","\u5929\u7A79"],CENTELLA:["SPARK","\u95EA\u5149"],"CINTUR\xD3N DE ORI\xD3N":["ORION BELT","\u730E\u6237\u5E26"],COM\u00DAN:["COMMON","\u666E\u901A"],"CORAZ\xD3N DE LA V\xCDA L\xC1CTEA":["HEART OF THE MILKY WAY","\u94F6\u6CB3\u4E4B\u5FC3"],CORSARIO:["CORSAIR","\u6D77\u76D7"],CU\u00C1DRUPLE:["QUAD","\u56DB\u8054"],Cadete:["Cadet","\u5B66\u5458"],Capit\u00E1n:["Captain","\u8230\u957F"],Casco:["Hull","\u8239\u4F53"],"Ca\xF1ones extra (nivel 2: en cada r\xE1faga)":["Extra cannons (level 2: every burst)","\u989D\u5916\u70AE\u7BA1\uFF082 \u7EA7\uFF1A\u6BCF\u8F6E\u9F50\u5C04\uFF09"],Cian:["Cyan","\u9752\u8272"],"Cofre de cristales":["Chest of crystals","\u4E00\u7BB1\u6C34\u6676"],Comandante:["Commander","\u6307\u6325\u5B98"],"Conquistador estelar":["Stellar Conqueror","\u661F\u9645\u5F81\u670D\u8005"],"Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas":["Get more parts by ranking up or from capsules","\u63D0\u5347\u519B\u8854\u6216\u5F00\u80F6\u56CA\u83B7\u5F97\u66F4\u591A\u90E8\u4EF6"],"Coste de mejora":["Upgrade cost","\u5347\u7EA7\u8D39\u7528"],"Cristales c\xF3smicos":["Cosmic crystals","\u5B87\u5B99\u6C34\u6676"],"Cr\xE9ditos gal\xE1cticos":["Galactic credits","\u94F6\u6CB3\u4FE1\u7528\u70B9"],C\u00C1PSULAS:["CAPSULES","\u80F6\u56CA"],"C\xC1PSULAS ESPACIALES":["SPACE CAPSULES","\u592A\u7A7A\u80F6\u56CA"],"C\xE1psulas espaciales":["Space capsules","\u592A\u7A7A\u80F6\u56CA"],DELTA:["DELTA","\u4E09\u89D2\u7FFC"],DESBLOQUEAR:["UNLOCK","\u89E3\u9501"],DIAMANTE:["DIAMOND","\u94BB\u77F3"],"DISPARO DOBLE":["DOUBLE SHOT","\u53CC\u53D1"],DOBLES:["DOUBLE","\u53CC\u8054"],DRON:["DRONE","\u65E0\u4EBA\u673A"],DURACI\u00D3N:["DURATION","\u6301\u7EED\u65F6\u95F4"],"Dispara un 10 % m\xE1s r\xE1pido por nivel":["Fires 10% faster per level","\u6BCF\u7EA7\u5C04\u901F\u63D0\u5347 10%"],"ESCUDO ABSORBENTE":["ABSORB SHIELD","\u5438\u6536\u62A4\u76FE"],"ESCUDOS EXTRA":["EXTRA SHIELDS","\u989D\u5916\u62A4\u76FE"],"ESQUIVA R\xC1PIDA":["QUICK DODGE","\u5FEB\u901F\u95EA\u907F"],"ESTELA DE LOS MOTORES":["ENGINE TRAIL","\u5F15\u64CE\u5C3E\u7130"],EST\u00C1NDAR:["STANDARD","\u6807\u51C6"],"Empiezas con escudo (4/7/10 s)":["Start with a shield (4/7/10 s)","\u5F00\u5C40\u5E26\u62A4\u76FE\uFF084/7/10 \u79D2\uFF09"],"Equilibrada y fiable":["Balanced and reliable","\u5747\u8861\u53EF\u9760"],Escudo:["Shield","\u62A4\u76FE"],"Escudo y casco enormes \xB7 abanico":["Huge shield and hull \xB7 spread shot","\u8D85\u5F3A\u62A4\u76FE\u548C\u8239\u4F53 \xB7 \u6247\u5F62\u5C04\u51FB"],"Evoluciona a {0}":["Evolves into {0}","\u8FDB\u5316\u4E3A {0}"],FLECHA:["ARROW","\u7BAD"],"FORJA DE VEGA":["FORGE OF VEGA","\u7EC7\u5973\u661F\u7194\u7089"],"FRONTERA DE ANDR\xD3MEDA":["ANDROMEDA FRONTIER","\u4ED9\u5973\u5EA7\u8FB9\u5883"],Fantasma:["Ghost","\u5E7D\u7075"],Forma:["Form","\u5F62\u6001"],"Fragmentos tecnol\xF3gicos":["Tech fragments","\u79D1\u6280\u788E\u7247"],Fuego:["Fire","\u706B\u7130"],GEMELOS:["TWIN","\u53CC\u5B50"],GUADA\u00D1A:["SCYTHE","\u9570\u5200"],"Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves.":["You earn experience by completing levels, defeating enemies, opening artifacts and upgrading ships.","\u5B8C\u6210\u5173\u5361\u3001\u51FB\u8D25\u654C\u4EBA\u3001\u6253\u5F00\u795E\u5668\u548C\u5347\u7EA7\u98DE\u8239\u90FD\u80FD\u83B7\u5F97\u7ECF\u9A8C\u3002"],"Gratis: personaliza tu nave como quieras":["Free: customize your ship as you like","\u514D\u8D39\uFF1A\u968F\u610F\u5B9A\u5236\u4F60\u7684\u98DE\u8239"],"Guardi\xE1n gal\xE1ctico":["Galactic Guardian","\u94F6\u6CB3\u5B88\u62A4\u8005"],IM\u00C1N:["MAGNET","\u78C1\u94C1"],I\u00D3NICO:["ION","\u79BB\u5B50"],LANZA:["LANCE","\u957F\u77DB"],LEGENDARIA:["LEGENDARY","\u4F20\u8BF4"],LEVIAT\u00C1N:["LEVIATHAN","\u5229\u7EF4\u5766"],"La m\xE1s r\xE1pida \xB7 r\xE1fagas":["The fastest \xB7 bursts","\u6700\u5FEB \xB7 \u8FDE\u5C04"],"Las piezas se desbloquean con tu rango o en c\xE1psulas.":["Parts unlock with your rank or from capsules.","\u90E8\u4EF6\u968F\u519B\u8854\u6216\u80F6\u56CA\u89E3\u9501\u3002"],"Leyenda gal\xE1ctica":["Galactic Legend","\u94F6\u6CB3\u4F20\u5947"],"Los disparos atraviesan 1/2 objetivos":["Shots pierce 1/2 targets","\u5B50\u5F39\u7A7F\u900F 1/2 \u4E2A\u76EE\u6807"],"Los power-ups duran +25 % por nivel":["Power-ups last +25% per level","\u9053\u5177\u6BCF\u7EA7\u6301\u7EED\u65F6\u95F4 +25%"],L\u00C1SER:["LASER","\u6FC0\u5149"],"L\xC1SER PERFORANTE":["PIERCING LASER","\u7A7F\u900F\u6FC0\u5149"],"MAR DE SIRIO":["SEA OF SIRIUS","\u5929\u72FC\u661F\u4E4B\u6D77"],MARTILLO:["HAMMER","\u6218\u9524"],MEJORAS:["UPGRADES","\u5347\u7EA7"],MISILES:["MISSILES","\u5BFC\u5F39"],"MODO 3D":["3D MODE","3D \u6A21\u5F0F"],MORRO:["NOSE","\u673A\u5934"],MOTOR:["ENGINE","\u5F15\u64CE"],MOTORES:["ENGINES","\u5F15\u64CE"],Magenta:["Magenta","\u54C1\u7EA2"],"Mariscal espacial":["Space Marshal","\u592A\u7A7A\u5143\u5E05"],"Mejoras generales para todas las naves":["General upgrades for all ships","\u6240\u6709\u98DE\u8239\u901A\u7528\u5347\u7EA7"],"Misil teledirigido cada 6 / 4,5 / 3 s":["Homing missile every 6 / 4.5 / 3 s","\u6BCF 6 / 4.5 / 3 \u79D2\u53D1\u5C04\u8FFD\u8E2A\u5BFC\u5F39"],M\u00C1X:["MAX","\u6EE1\u7EA7"],M\u00CDTICA:["MYTHIC","\u795E\u8BDD"],NAVES:["SHIPS","\u98DE\u8239"],"NEBULOSA CARMES\xCD":["CRIMSON NEBULA","\u6DF1\u7EA2\u661F\u4E91"],Naranja:["Orange","\u6A59\u8272"],"Nave insignia \xB7 evoluciona en combate":["Flagship \xB7 evolves in combat","\u65D7\u8230 \xB7 \u6218\u6597\u4E2D\u8FDB\u5316"],"Nave m\xE1s \xE1gil: +12 % por nivel":["More agile ship: +12% per level","\u98DE\u8239\u66F4\u7075\u6D3B\uFF1A\u6BCF\u7EA7 +12%"],"Nave {0}":["Ship {0}","\u98DE\u8239 {0}"],Negro:["Black","\u9ED1\u8272"],"Nivel {0}":["Level {0}","\u7B2C {0} \u7EA7"],"Nivel {0} / 50":["Level {0} / 50","\u7B49\u7EA7 {0} / 50"],"N\xFAcleos de energ\xEDa":["Energy cores","\u80FD\u91CF\u6838\u5FC3"],Original:["Original","\u539F\u8272"],Oro:["Gold","\u91D1\u8272"],"PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY":["CRYSTAL PACKS \xB7 COMING SOON TO GOOGLE PLAY","\u6C34\u6676\u793C\u5305 \xB7 \u5373\u5C06\u767B\u9646 GOOGLE PLAY"],PESADOS:["HEAVY","\u91CD\u578B"],PIEZAS:["PARTS","\u90E8\u4EF6"],PINTURA:["PAINT","\u6D82\u88C5"],"PINTURA Y ESTELA":["PAINT AND TRAIL","\u6D82\u88C5\u4E0E\u5C3E\u7130"],PLASMA:["PLASMA","\u7B49\u79BB\u5B50"],"POCO COM\xDAN":["UNCOMMON","\u4F18\u79C0"],POTENCIA:["POWER","\u5A01\u529B"],"PROBABILIDADES SEG\xDAN TU RANGO":["ODDS BY YOUR RANK","\u6309\u519B\u8854\u7684\u6982\u7387"],"PR\xD3XIMOS DESBLOQUEOS":["NEXT UNLOCKS","\u5373\u5C06\u89E3\u9501"],"Piezas de la nave que est\xE1s usando":["Parts of the ship you're flying","\u5F53\u524D\u98DE\u8239\u7684\u90E8\u4EF6"],"Pilotas la {0}":["You fly the {0}","\u4F60\u9A7E\u9A76 {0}"],"Pilotas: {0} \xB7 nivel {1}":["Flying: {0} \xB7 level {1}","\u9A7E\u9A76\uFF1A{0} \xB7 \u7B49\u7EA7 {1}"],Piloto:["Pilot","\u98DE\u884C\u5458"],Plasma:["Plasma","\u7B49\u79BB\u5B50"],"Pu\xF1ado de cristales":["Handful of crystals","\u4E00\u628A\u6C34\u6676"],"RANGO GAL\xC1CTICO":["GALACTIC RANK","\u94F6\u6CB3\u519B\u8854"],RARA:["RARE","\u7A00\u6709"],REGENERACI\u00D3N:["REGENERATION","\u518D\u751F"],"RUINAS DE ALTAIR":["RUINS OF ALTAIR","\u725B\u90CE\u661F\u9057\u8FF9"],Rango:["Rank","\u519B\u8854"],"Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas.":["Random reward: credits, cores, fragments, crystals or a new part for your ship. Found in alien artifacts.","\u968F\u673A\u5956\u52B1\uFF1A\u4FE1\u7528\u70B9\u3001\u6838\u5FC3\u3001\u788E\u7247\u3001\u6C34\u6676\u6216\u98DE\u8239\u65B0\u90E8\u4EF6\u3002\u53EF\u4ECE\u5916\u661F\u795E\u5668\u4E2D\u83B7\u5F97\u3002"],"Recupera 1 escudo cada 60 / 45 / 30 s":["Restores 1 shield every 60 / 45 / 30 s","\u6BCF 60 / 45 / 30 \u79D2\u6062\u590D 1 \u4E2A\u62A4\u76FE"],Rojo:["Red","\u7EA2\u8272"],"SECTOR {0} \xB7 {1}":["SECTOR {0} \xB7 {1}","\u7B2C {0} \u533A \xB7 {1}"],SUERTE:["LUCK","\u5E78\u8FD0"],"Siguiente: {0} (rango {1})":["Next: {0} (rank {1})","\u4E0B\u4E00\u4E2A\uFF1A{0}\uFF08\u519B\u8854 {1}\uFF09"],"Sin bonificaci\xF3n":["No bonus","\u65E0\u52A0\u6210"],"Soberano del cosmos":["Sovereign of the Cosmos","\u5B87\u5B99\u4E3B\u5BB0"],Solar:["Solar","\u592A\u9633"],TECNOLOG\u00CDAS:["TECHNOLOGIES","\u79D1\u6280"],TIENDA:["SHOP","\u5546\u5E97"],"TIENDA DE CRISTALES":["CRYSTAL SHOP","\u6C34\u6676\u5546\u5E97"],TRIPLE:["TRIPLE","\u4E09\u8054"],"Tienes {0}":["You have {0}","\u4F60\u6709 {0} \u4E2A"],"Tienes {0} para abrir":["You have {0} to open","\u6709 {0} \u4E2A\u5F85\u6253\u5F00"],"Toca 2 veces: impulso invulnerable (8/6/4 s)":["Double tap: invulnerable dash (8/6/4 s)","\u53CC\u51FB\uFF1A\u65E0\u654C\u51B2\u523A\uFF088/6/4 \u79D2\uFF09"],"Toca el artefacto para abrirlo":["Tap the artifact to open it","\u70B9\u51FB\u795E\u5668\u6253\u5F00"],"Todo se puede ganar jugando: los cristales solo aceleran":["Everything can be earned by playing: crystals only speed things up","\u4E00\u5207\u90FD\u80FD\u9760\u6E38\u620F\u83B7\u5F97\uFF1A\u6C34\u6676\u53EA\u662F\u52A0\u901F"],T\u00F3xica:["Toxic","\u5267\u6BD2"],"Un dron dispara contigo":["A drone fires alongside you","\u65E0\u4EBA\u673A\u4E0E\u4F60\u4E00\u8D77\u5C04\u51FB"],VANGUARDIA:["VANGUARD","\u5148\u950B"],Velocidad:["Speed","\u901F\u5EA6"],"Verde ne\xF3n":["Neon green","\u9713\u8679\u7EFF"],"Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s":["Come back tomorrow or rank up to get more","\u660E\u5929\u518D\u6765\u6216\u63D0\u5347\u519B\u8854\u83B7\u5F97\u66F4\u591A"],"{0} / {1} EXP":["{0} / {1} XP","{0} / {1} \u7ECF\u9A8C"],"{0} colosal":["Colossal {0}","\u5DE8\u578B {0}"],"{0} nivel {1}":["{0} level {1}","{0} \u7B49\u7EA7 {1}"],"{0} sube al nivel {1}":["{0} reaches level {1}","{0} \u5347\u81F3 {1} \u7EA7"],"\xA1Nivel m\xE1ximo!":["Max level!","\u5DF2\u6EE1\u7EA7\uFF01"],"\xA1Pieza nueva: {0} ({1})!":["New part: {0} ({1})!","\u65B0\u90E8\u4EF6\uFF1A{0}\uFF08{1}\uFF09\uFF01"],"\xA1RANGO {0}! \xB7 {1}":["RANK {0}! \xB7 {1}","\u519B\u8854 {0}\uFF01\xB7 {1}"],"\xA1Rango m\xE1ximo!":["Max rank!","\u5DF2\u8FBE\u6700\u9AD8\u519B\u8854\uFF01"],"\xA1{0} desbloqueada!":["{0} unlocked!","{0} \u5DF2\u89E3\u9501\uFF01"],"\xA1{0} evoluciona a {1}!":["{0} evolves into {1}!","{0} \u8FDB\u5316\u4E3A {1}\uFF01"],\u00C9GIDA:["AEGIS","\u795E\u76FE"],\u00C9PICA:["EPIC","\u53F2\u8BD7"],"\xC9lite c\xF3smica":["Cosmic Elite","\u5B87\u5B99\u7CBE\u82F1"],cr\u00E9ditos:["credits","\u4FE1\u7528\u70B9"],n\u00FAcleos:["cores","\u6838\u5FC3"],fragmentos:["fragments","\u788E\u7247"],cristales:["crystals","\u6C34\u6676"],c\u00E1psulas:["capsules","\u80F6\u56CA"],"Llegar\xE1n en futuras versiones, con un coste asociado":["Coming in future versions, at a cost","\u5C06\u5728\u672A\u6765\u7248\u672C\u4E2D\u63A8\u51FA\uFF08\u9700\u4ED8\u8D39\uFF09"],"Habr\xE1 m\xE1s niveles en futuras versiones, con un coste asociado":["More levels will come in future versions, at a cost","\u672A\u6765\u7248\u672C\u5C06\u63A8\u51FA\u66F4\u591A\u5173\u5361\uFF08\u9700\u4ED8\u8D39\uFF09"],"Campo de minas":["Minefield","\u96F7\u533A"],"Cruza el campo minado: {0} s":["Cross the minefield: {0} s","\u7A7F\u8D8A\u96F7\u533A\uFF1A{0} \u79D2"],"Lluvia de cometas":["Comet shower","\u5F57\u661F\u96E8"],"Recoge {0} celdas de energ\xEDa":["Collect {0} energy cells","\u6536\u96C6 {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Caza del interceptor":["Interceptor hunt","\u8FFD\u730E\u62E6\u622A\u673A"],"Derriba {0} interceptores en {1} s":["Shoot down {0} interceptors in {1} s","\u5728 {1} \u79D2\u5185\u51FB\u843D {0} \u67B6\u62E6\u622A\u673A"],"Nebulosa oscura":["Dark nebula","\u6697\u661F\u4E91"],"Sobrevive a ciegas: {0} s":["Survive blind: {0} s","\u76F2\u98DE\u6C42\u751F\uFF1A{0} \u79D2"],"Derrota al Tit\xE1n de cristal":["Defeat the crystal Titan","\u51FB\u8D25\u6C34\u6676\u6CF0\u5766"],"\xA1CADENA!":["CHAIN!","\u8FDE\u9501\uFF01"],"+1 ENERG\xCDA":["+1 ENERGY","+1 \u80FD\u91CF"],"CELDAS {0}/{1}":["CELLS {0}/{1}","\u6676\u4F53 {0}/{1}"],"INTERCEPTORES {0}/{1}":["INTERCEPTORS {0}/{1}","\u62E6\u622A\u673A {0}/{1}"],"INTERCEPTORES {0}/{1} \xB7 {2} s":["INTERCEPTORS {0}/{1} \xB7 {2} s","\u62E6\u622A\u673A {0}/{1} \xB7 {2} \u79D2"],"Licencias de vuelo":["Flight licenses","\u98DE\u884C\u6267\u7167"],licencias:["licenses","\u6267\u7167"],"Requiere rango {0} ({1}) y {2} licencias de vuelo":["Requires rank {0} ({1}) and {2} flight licenses","\u9700\u8981\u519B\u8854 {0}\uFF08{1}\uFF09\u548C {2} \u5F20\u98DE\u884C\u6267\u7167"]," \xB7 +{0} licencia de vuelo":[" \xB7 +{0} flight license"," \xB7 +{0} \u5F20\u98DE\u884C\u6267\u7167"],"PACK COMPLETO \xB7 NIVELES 11-100":["FULL PACK \xB7 LEVELS 11-100","\u5B8C\u6574\u5305 \xB7 \u7B2C 11-100 \u5173"],PR\u00D3XIMAMENTE:["COMING SOON","\u5373\u5C06\u63A8\u51FA"],"90 niveles nuevos, m\xE1s complejos":["90 new, more complex levels","90 \u4E2A\u66F4\u590D\u6742\u7684\u65B0\u5173\u5361"],"Escenarios, enemigos y jefes distintos":["New scenery, enemies and bosses","\u5168\u65B0\u573A\u666F\u3001\u654C\u4EBA\u548C\u9996\u9886"],"Nuevas armas y mec\xE1nicas 3D":["New weapons and 3D mechanics","\u65B0\u6B66\u5668\u548C 3D \u73A9\u6CD5"],"\xA1Has superado los 10 niveles gratuitos!":["You beat the 10 free levels!","\u4F60\u5DF2\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361\uFF01"],"Supera los 10 niveles gratuitos":["Beat the 10 free levels","\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361"],HORIZONTE:["HORIZON","\u5730\u5E73\u7EBF"],"MODO AVANZADO 3D \xB7 DEMO":["ADVANCED 3D MODE \xB7 DEMO","\u8FDB\u9636 3D \u6A21\u5F0F \xB7 \u8BD5\u73A9"],"SECTOR 1 \xB7 CINTUR\xD3N DE ORI\xD3N":["SECTOR 1 \xB7 ORION BELT","\u7B2C 1 \u533A \xB7 \u730E\u6237\u5E26"],"Campo de asteroides":["Asteroid field","\u5C0F\u884C\u661F\u5E26"],"Anillos de salto":["Jump rings","\u8DC3\u8FC1\u5149\u73AF"],"Escuadr\xF3n en picado":["Diving squadron","\u4FEF\u51B2\u4E2D\u961F"],"La trinchera":["The trench","\u6218\u58D5"],"GLORBAX colosal":["Colossal GLORBAX","\u5DE8\u578B GLORBAX"],"Llega a la baliza: {0} s":["Reach the beacon: {0} s","\u5230\u8FBE\u4FE1\u6807\uFF1A{0} \u79D2"],"Cruza {0} anillos por el centro":["Fly through {0} rings","\u7A7F\u8FC7 {0} \u4E2A\u5149\u73AF"],"Derriba {0} cazas":["Shoot down {0} fighters","\u51FB\u843D {0} \u67B6\u6218\u673A"],"Cruza la trinchera sin chocar":["Cross the trench without crashing","\u7A7F\u8D8A\u6218\u58D5\u4E0D\u8981\u649E\u5899"],"Derrota al Tit\xE1n":["Defeat the Titan","\u51FB\u8D25\u6CF0\u5766"],JUGAR:["PLAY","\u5F00\u59CB"],VOLVER:["BACK","\u8FD4\u56DE"],"VOLVER AL JUEGO":["BACK TO THE GAME","\u8FD4\u56DE\u6E38\u620F"],"NIVEL {0}":["LEVEL {0}","\u7B2C {0} \u5173"],"NIVEL SUPERADO":["LEVEL CLEARED","\u5173\u5361\u901A\u8FC7"],"NIVEL FALLIDO":["LEVEL FAILED","\u5173\u5361\u5931\u8D25"],SIGUIENTE:["NEXT","\u4E0B\u4E00\u5173"],REINTENTAR:["RETRY","\u91CD\u8BD5"],MEN\u00DA:["MENU","\u83DC\u5355"],PAUSA:["PAUSED","\u6682\u505C"],CONTINUAR:["CONTINUE","\u7EE7\u7EED"],"Toca para empezar":["Tap to start","\u70B9\u51FB\u5F00\u59CB"],"Arrastra: lados y altura \xB7 Barra derecha: adelante/atr\xE1s \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel":["Drag: sides and height \xB7 Right bar: forward/back \xB7 Hold still: lock on \xB7 Double tap: roll","\u62D6\u52A8\uFF1A\u5DE6\u53F3\u548C\u9AD8\u5EA6 \xB7 \u53F3\u4FA7\u6ED1\u6761\uFF1A\u524D\u8FDB/\u540E\u9000 \xB7 \u6309\u4F4F\u4E0D\u52A8\uFF1A\u9501\u5B9A \xB7 \u53CC\u51FB\uFF1A\u7FFB\u6EDA"],"Ordenador: flechas (lados y altura) \xB7 W/S: adelante/atr\xE1s \xB7 Espacio: fijar \xB7 May\xFAs: tonel":["Computer: arrows (sides and height) \xB7 W/S: forward/back \xB7 Space: lock on \xB7 Shift: roll","\u7535\u8111\uFF1A\u65B9\u5411\u952E\uFF08\u5DE6\u53F3\u548C\u9AD8\u5EA6\uFF09\xB7 W/S\uFF1A\u524D\u8FDB/\u540E\u9000 \xB7 \u7A7A\u683C\uFF1A\u9501\u5B9A \xB7 Shift\uFF1A\u7FFB\u6EDA"],"\xA1FIJADOS x{0}!":["LOCKED x{0}!","\u9501\u5B9A x{0}\uFF01"],"\xA1TONEL!":["BARREL ROLL!","\u7FFB\u6EDA\uFF01"],"\xA1DESVIADO!":["DEFLECTED!","\u53CD\u5F39\uFF01"],"\xA1ANILLO!":["RING!","\u5149\u73AF\uFF01"],"\xA1IMPACTO!":["HIT!","\u88AB\u51FB\u4E2D\uFF01"],"FASE 2: \xA1destruye sus n\xFAcleos!":["PHASE 2: destroy its cores!","\u7B2C 2 \u9636\u6BB5\uFF1A\u6467\u6BC1\u6838\u5FC3\uFF01"],"FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!":["PHASE 3: the heart is exposed!","\u7B2C 3 \u9636\u6BB5\uFF1A\u6838\u5FC3\u66B4\u9732\uFF01"],"R\xC9CORD {0}":["BEST {0}","\u7EAA\u5F55 {0}"],"Fin de la demo \xB7 Modo Avanzado 3D completo: 2,99 \u20AC (pr\xF3ximamente en Google Play)":["End of demo \xB7 Full Advanced 3D mode: \u20AC2.99 (coming soon on Google Play)","\u8BD5\u73A9\u7ED3\u675F \xB7 \u5B8C\u6574\u8FDB\u9636 3D \u6A21\u5F0F\uFF1A2.99 \u20AC\uFF08\u5373\u5C06\u767B\u9646 Google Play\uFF09"],"Prototipo: la versi\xF3n final tendr\xE1 m\xE1s sectores, Titanes colosales, rutas ramificadas, escuadrilla y reto diario.":["Prototype: the final version will have more sectors, colossal Titans, branching routes, wingmen and a daily challenge.","\u539F\u578B\uFF1A\u6B63\u5F0F\u7248\u5C06\u6709\u66F4\u591A\u661F\u533A\u3001\u5DE8\u578B\u5B88\u62A4\u8005\u3001\u5206\u652F\u8DEF\u7EBF\u3001\u50DA\u673A\u548C\u6BCF\u65E5\u6311\u6218\u3002"],"ANILLOS {0}/{1}":["RINGS {0}/{1}","\u5149\u73AF {0}/{1}"],"CAZAS {0}/{1}":["FIGHTERS {0}/{1}","\u6218\u673A {0}/{1}"],"TRINCHERA {0} %":["TRENCH {0} %","\u6218\u58D5 {0} %"],"BALIZA {0} s":["BEACON {0} s","\u4FE1\u6807 {0} \u79D2"],"\xA1Se acab\xF3 el tiempo!":["Time's up!","\u65F6\u95F4\u5230\uFF01"],"\xA1Sin escudos!":["No shields left!","\u62A4\u76FE\u8017\u5C3D\uFF01"],"Comodidad (c\xE1mara fija): {0}":["Comfort (steady camera): {0}","\u8212\u9002\u6A21\u5F0F\uFF08\u56FA\u5B9A\u955C\u5934\uFF09\uFF1A{0}"],S\u00CD:["ON","\u5F00"],NO:["OFF","\u5173"],puntos:["points","\u5206"],"Cargando\u2026":["Loading\u2026","\u52A0\u8F7D\u4E2D\u2026"],"Tu dispositivo no admite gr\xE1ficos 3D (WebGL).":["Your device does not support 3D graphics (WebGL).","\u4F60\u7684\u8BBE\u5907\u4E0D\u652F\u6301 3D \u56FE\u5F62 (WebGL)\u3002"],TALLER:["WORKSHOP","\u5DE5\u574A"],"+{0} chatarra":["+{0} scrap","+{0} \u5E9F\u6599"],"\xA1ABSORBIDO!":["ABSORBED!","\u5DF2\u5438\u6536\uFF01"],"Las mejoras del TALLER tambi\xE9n funcionan en 3D.":["WORKSHOP upgrades also work in 3D.","\u5DE5\u574A\u5347\u7EA7\u5728 3D \u4E2D\u540C\u6837\u6709\u6548\u3002"],"\xA1MISIL!":["MISSILE!","\u5BFC\u5F39\uFF01"],"+1 ESCUDO":["+1 SHIELD","+1 \u62A4\u76FE"]},ne=n=>ts&&lp[n]?lp[n][ts-1]:n,Xe=(n,...e)=>ne(n).replace(/\{(\d)\}/g,(t,i)=>e[+i]),gu="ui-monospace,Menlo,Consolas,monospace",an=null;function Ep(){if(!an)try{an=new(window.AudioContext||window.webkitAudioContext)}catch{}an&&an.state==="suspended"&&an.resume()}function Pt(n,e,t,i,s){if(!an)return;let r=an.currentTime,a=an.createOscillator(),o=an.createGain();a.type=t||"square",a.frequency.setValueAtTime(n,r),s&&a.frequency.exponentialRampToValueAtTime(s,r+e),o.gain.setValueAtTime(i||.05,r),o.gain.exponentialRampToValueAtTime(1e-4,r+e),a.connect(o),o.connect(an.destination),a.start(r),a.stop(r+e)}function Qi(n){if(!an)return;let e=an.currentTime,t=an.sampleRate*.35|0,i=an.createBuffer(1,t,an.sampleRate),s=i.getChannelData(0);for(let o=0;o<t;o++)s[o]=(Math.random()*2-1)*Math.pow(1-o/t,2);let r=an.createBufferSource(),a=an.createGain();r.buffer=i,a.gain.value=n||.18,r.connect(a),a.connect(an.destination),r.start(e)}var Xl=1,_t=()=>(Xl=Xl*16807%2147483647,(Xl-1)/2147483646),$=(n,e)=>n+(e-n)*_t(),nt=(n,e,t)=>n<e?e:n>t?t:n,W={cyan:"#22F0FF",mag:"#FF2BD6",yel:"#FFE14A",grn:"#39FF88",red:"#FF4D5E",org:"#FF9A2E",pur:"#A66BFF",wht:"#EAF2FF",gry:"#C3CBDD"},Ae=11,_n=12,or=22,mt=150,fr=-3,eo=24,Ka=-2.6,St=-12,vt=2.1,ws=0,cp=0,xu=0,hr=Us.get("h3d_comfort",!1),Ja=1,ic=document.getElementById("g"),Ji,dt,Pn,lr,sc,Ei,Sp,cu,pt=new I;function Ts(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function Qa(n,e,t){let i=Math.floor(n),s=Math.floor(e),r=Math.floor(t),a=n-i,o=e-s,l=t-r,c=a*a*(3-2*a),u=o*o*(3-2*o),h=l*l*(3-2*l),f=(p,g,x)=>p+(g-p)*x;return f(f(f(Ts(i,s,r),Ts(i+1,s,r),c),f(Ts(i,s+1,r),Ts(i+1,s+1,r),c),u),f(f(Ts(i,s,r+1),Ts(i+1,s,r+1),c),f(Ts(i,s+1,r+1),Ts(i+1,s+1,r+1),c),u),h)}function dr(n,e,t,i){let s=0,r=.5,a=1;for(let o=0;o<(i||4);o++)s+=r*Qa(n*a,e*a,t*a),a*=2.03,r*=.5;return s}function ss(n,e,t,i){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new _l(s);return i!==!1&&(r.colorSpace=Yt),r.anisotropy=4,r}function Fv(){return ss(128,128,(n,e)=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(.6,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function Bv(){return ss(64,64,(n,e)=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function bp(n){let e=n||to[0],t=e.seed||0;return ss(1024,512,(i,s,r)=>{let a=i.createImageData(s,r),o=a.data;for(let l=0;l<r;l++){let c=l/r*Math.PI,u=Math.cos(c),h=Math.sin(c);for(let f=0;f<s;f++){let p=f/s*Math.PI*2,g=h*Math.cos(p)*2.2,x=h*Math.sin(p)*2.2,m=u*2.2,d=dr(g+3+t,m,x,4),v=dr(g*1.7-5,m*1.7+2+t,x*1.7,3),y=Math.exp(-Math.pow(u*2.4+(d-.5)*1.6,2)),b=Math.max(0,d-.42)*2.4*(.35+y),C=Math.max(0,v-.5)*2*y,A=(l*s+f)*4;for(let R=0;R<3;R++)o[A+R]=Math.min(255,e.bg[R]+e.ca[R]*b+e.cb[R]*C+e.bg[R]*y*1.5);o[A+3]=255}}i.putImageData(a,0,0);for(let l=0;l<1600;l++){let c=Math.random()*s,u=Math.random()*r,h=Math.random()<.03?1.4:.6;i.globalAlpha=.4+Math.random()*.6,i.fillStyle=Math.random()<.2?"#ffd9b0":Math.random()<.3?"#b9d4ff":"#fff",i.beginPath(),i.arc(c,u,h,0,7),i.fill()}})}function hu(n,e){return ss(512,512,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i);for(let s=0;s<900;s++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.05})`,t.fillRect(Math.random()*i,Math.random()*i,30+Math.random()*90,8+Math.random()*40);t.strokeStyle=e,t.lineWidth=2;for(let s=0;s<26;s++){let r=Math.floor(Math.random()*8)*64,a=Math.floor(Math.random()*8)*64,o=64*(1+Math.floor(Math.random()*3)),l=64*(1+Math.floor(Math.random()*2));t.strokeRect(r+1,a+1,o-2,l-2)}t.fillStyle=e;for(let s=0;s<160;s++)t.beginPath(),t.arc(Math.random()*i,Math.random()*i,1.4,0,7),t.fill()})}function Tp(n){let e=n||to[0],t=e.p0,i=e.p1;return ss(512,256,(s,r,a)=>{let o=s.createImageData(r,a),l=o.data;for(let c=0;c<a;c++)for(let u=0;u<r;u++){let h=u/r*8,f=c/a*4,p=dr(h,f*3.2+dr(h*.5,f,1,3)*2.5,1.7,5),g=(c*r+u)*4;for(let x=0;x<3;x++)l[g+x]=t[x]+(i[x]-t[x])*Math.min(1,p*1.25);l[g+3]=255}s.putImageData(o,0,0)})}function zv(){return ss(512,256,(n,e,t)=>{let i=n.createImageData(e,t),s=i.data;for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=dr(a/40,r/40,3,4),l=Math.max(0,1-Math.abs(o-.5)*14),c=(r*e+a)*4;s[c]=30+200*l,s[c+1]=120+135*l,s[c+2]=40+80*l,s[c+3]=255}n.putImageData(i,0,0)})}var to=[{name:"violeta",seed:0,bg:[6,8,24],ca:[150,40,210],cb:[115,18,120],fog:658210,p0:[110,70,140],p1:[255,190,150],atm:4892927,sun:16769712,sunSize:420,hemi:9087231,planetPos:[-420,-320,-1050],planetR:1,extra:""},{name:"\xE1mbar",seed:11,bg:[16,9,6],ca:[235,140,40],cb:[210,70,30],fog:1707784,p0:[150,85,40],p1:[255,228,175],atm:16756832,sun:16760944,sunSize:520,hemi:16763024,planetPos:[520,160,-1150],planetR:1.3,extra:"rings"},{name:"carmes\xED",seed:23,bg:[18,4,10],ca:[225,35,70],cb:[130,20,170],fog:1705488,p0:[38,28,34],p1:[150,115,112],atm:16728160,sun:16732224,sunSize:760,hemi:16747162,planetPos:[-360,260,-900],planetR:.7,extra:""},{name:"turquesa",seed:37,bg:[4,14,18],ca:[30,190,170],cb:[40,90,215],fog:398360,p0:[60,110,140],p1:[225,245,255],atm:10479871,sun:12576511,sunSize:380,hemi:10479871,planetPos:[-480,-260,-1100],planetR:1.1,extra:"station"},{name:"abismo",seed:51,bg:[3,3,10],ca:[60,40,150],cb:[190,90,35],fog:328975,p0:[20,40,25],p1:[120,200,120],atm:3800968,sun:16763024,sunSize:0,hemi:12628223,planetPos:[0,0,0],planetR:0,extra:"blackhole"}],rc={},no=-1,yu,ql,_u,wp,on={};function Hv(){let n=ss(512,8,(g,x,m)=>{for(let d=0;d<x;d++){let v=Qa(d/9,1,1)*.7+Qa(d/40,2,2)*.5,y=d<30||d>x-20?0:v*.85;g.fillStyle=`rgba(255,${200+v*40|0},${150+v*60|0},${y})`,g.fillRect(d,0,1,m)}}),e=new Es(330,620,128,1),t=e.attributes.uv,i=e.attributes.position;for(let g=0;g<t.count;g++){let x=Math.hypot(i.getX(g),i.getY(g));t.setXY(g,(x-330)/290,.5)}let s=new ce(e,new ft({map:n,transparent:!0,side:xn,depthWrite:!1,fog:!1,opacity:.9}));s.rotation.set(-1.15,.25,.3),on.rings=s;let r=new It,a=new gt({color:10135229,metalness:.85,roughness:.35,fog:!1});r.add(new ce(new An(120,14,16,64),a));for(let g=0;g<4;g++){let x=new ce(new Pi(5,5,240,10),a);x.rotation.z=g*Math.PI/4,r.add(x)}r.add(new ce(new Jt(34,32,16),a));for(let g=0;g<24;g++){let x=g/24*Math.PI*2,m=new ce(new Jt(3.5,8,6),new ft({color:Mt(g%3?10479871:16765562,3),toneMapped:!1,fog:!1}));m.position.set(Math.cos(x)*134,Math.sin(x)*134,0),r.add(m)}r.position.set(420,300,-1100),r.rotation.set(.9,.4,0),on.station=r;let o=new It;o.add(new ce(new Jt(110,48,24),new ft({color:0,fog:!1})));let l=ss(512,8,(g,x,m)=>{for(let d=0;d<x;d++){let v=d/x,y=.6+.4*Qa(d/7,3,3),b=Math.pow(1-v,1.6)*y*(v<.03?v/.03:1);g.fillStyle=`rgba(255,${170+85*(1-v)|0},${90+140*(1-v)|0},${b})`,g.fillRect(d,0,1,m)}}),c=new Es(125,420,160,1),u=c.attributes.uv,h=c.attributes.position;for(let g=0;g<u.count;g++){let x=Math.hypot(h.getX(g),h.getY(g));u.setXY(g,(x-125)/295,.5)}let f=new ce(c,new ft({map:l,color:Mt(16777215,1.6),transparent:!0,side:xn,blending:Dn,depthWrite:!1,fog:!1,toneMapped:!1}));f.rotation.set(-1.3,0,.2),o.add(f),o.userData.disk=f;let p=cn(16756848,700,.35);p.material.fog=!1,o.add(p),o.position.set(-260,210,-1150),on.blackhole=o;for(let g in on)on[g].visible=!1,dt.add(on[g])}function hp(n){if(!Iu||n===no)return;no=n;let e=to[n],t=rc[n]||(rc[n]={sky:bp(e),planet:e.planetR?Tp(e):null});Is.material.map=t.sky,Is.material.needsUpdate=!0,dt.fog.color.set(e.fog),yu.color.set(e.hemi),ql.color.set(e.sun),Ls.visible=e.sunSize>0,Ls.material.color=Mt(e.sun,2),Ls.scale.set(e.sunSize,e.sunSize,1),si.visible=e.planetR>0,e.planetR&&(_u.material.map=t.planet,_u.material.needsUpdate=!0,si.scale.setScalar(e.planetR),si.position.set(...e.planetPos),wp.material.color=Mt(e.atm,2));for(let i in on)on[i].visible=e.extra===i;e.extra==="rings"&&(on.rings.position.copy(si.position),on.rings.scale.setScalar(e.planetR))}var ie={},Mt=(n,e)=>new De(n).multiplyScalar(e);function kv(){let n=hu("#c9d2de","rgba(40,50,70,.55)"),e=hu("#3a4152","rgba(0,0,0,.6)"),t=hu("#5b2735","rgba(0,0,0,.6)");n.wrapS=n.wrapT=e.wrapS=e.wrapT=t.wrapS=t.wrapT=Ks,ie.hull=new gt({color:16777215,map:n,metalness:.78,roughness:.3}),ie.hullDark=new gt({color:16777215,map:e,metalness:.85,roughness:.38}),ie.wing=new gt({color:15265526,map:n,metalness:.75,roughness:.32,side:xn}),ie.glass=new Ii({color:862805,metalness:.2,roughness:.05,clearcoat:1,clearcoatRoughness:.05,emissive:670310,emissiveIntensity:.6}),ie.enemy=new gt({color:16777215,map:t,metalness:.8,roughness:.35}),ie.elite=new gt({color:14076159,map:t,metalness:.9,roughness:.25,emissive:3807872,emissiveIntensity:.8}),ie.raptor=new gt({color:13818084,map:n,metalness:.75,roughness:.3}),ie.raptorDark=new gt({color:5923444,map:e,metalness:.85,roughness:.35}),ie.raptorRed=new gt({color:16777215,map:t,metalness:.7,roughness:.3,emissive:3801096,emissiveIntensity:.6}),ie.redGlass=new Ii({color:4194312,metalness:.1,roughness:.05,clearcoat:1,emissive:16719920,emissiveIntensity:.9}),ie.eliteGlass=new Ii({color:1706048,metalness:.1,roughness:.05,clearcoat:1,emissive:10510591,emissiveIntensity:1}),ie.purpleGlow=new ft({color:Mt(11824127,3),toneMapped:!1}),ie.engineGlow=new ft({color:Mt(16747066,2),toneMapped:!1}),ie.enemyWing=new gt({color:9081510,map:e,metalness:.85,roughness:.4,side:xn}),ie.cyan=new ft({color:Mt(2289919,3),toneMapped:!1}),ie.mag=new ft({color:Mt(16722902,3),toneMapped:!1}),ie.nozzle=new ft({color:Mt(16734936,1.1),toneMapped:!1}),ie.red=new ft({color:Mt(16724804,4),toneMapped:!1}),ie.orange=new ft({color:Mt(16747050,3.5),toneMapped:!1}),ie.green=new ft({color:Mt(3800968,3),toneMapped:!1}),ie.yellow=new ft({color:Mt(16769354,3),toneMapped:!1}),ie.white=new ft({color:Mt(16777215,3),toneMapped:!1}),ie.gold=new gt({color:16763210,metalness:1,roughness:.22,emissive:3810304,emissiveIntensity:.6}),ie.rock=new gt({vertexColors:!0,roughness:.95,metalness:.02,envMapIntensity:.35}),ie.lava=new gt({vertexColors:!0,roughness:.9,metalness:.02,envMapIntensity:.35,emissive:4198400,emissiveIntensity:1}),ie.gate=new gt({color:9411509,map:e,metalness:.85,roughness:.4,transparent:!0,opacity:.78,depthWrite:!1}),ie.wall=new gt({color:5857914,map:e.clone(),metalness:.7,roughness:.5,side:xn}),ie.wall.map.wrapS=ie.wall.map.wrapT=Ks,ie.wall.map.repeat.set(1,18),ie.wall.map.needsUpdate=!0,ie.blob=new Ii({envMapIntensity:.35,color:3123290,roughness:.42,metalness:.05,clearcoat:.8,clearcoatRoughness:.2,emissive:16777215,emissiveMap:zv(),emissiveIntensity:.55,sheen:.5,sheenColor:new De(10158020)}),ie.tentacle=new Ii({envMapIntensity:.35,color:2787916,roughness:.35,clearcoat:.9,clearcoatRoughness:.15,emissive:667672,emissiveIntensity:.6}),ie.tentacleHot=new Ii({color:12595242,roughness:.3,clearcoat:.9,emissive:16724e3,emissiveIntensity:1.4}),ie.eye=new gt({color:16774064,emissive:16765498,emissiveIntensity:.45,roughness:.3}),ie.pupil=new gt({color:328965,roughness:.1,metalness:.3}),ie.core=new gt({color:16769674,emissive:16758810,emissiveIntensity:2.5,metalness:.3,roughness:.25}),ie.ringFx=new ft({color:Mt(16777215,1.5),transparent:!0,opacity:.5,blending:Dn,depthWrite:!1,toneMapped:!1,side:xn})}function cn(n,e,t){let i=new xl(new Da({map:Sp,color:Mt(n,2),transparent:!0,opacity:t==null?1:t,blending:Dn,depthWrite:!1,toneMapped:!1}));return i.scale.set(e,e,1),i}var Wn={};function Gv(){if(Wn.hull)return Wn;let n=new Ms;n.moveTo(0,2.9),n.lineTo(.32,1.9),n.lineTo(.5,.7),n.lineTo(2.75,-.65),n.lineTo(2.85,-1.15),n.lineTo(1.05,-.95),n.lineTo(.8,-1.75),n.lineTo(.3,-1.5),n.lineTo(-.3,-1.5),n.lineTo(-.8,-1.75),n.lineTo(-1.05,-.95),n.lineTo(-2.85,-1.15),n.lineTo(-2.75,-.65),n.lineTo(-.5,.7),n.lineTo(-.32,1.9),n.closePath(),Wn.hull=new tr(n,{depth:.18,bevelEnabled:!0,bevelThickness:.14,bevelSize:.12,bevelSegments:3,curveSegments:4});let e=new Ms;e.moveTo(0,2.3),e.quadraticCurveTo(.42,1.2,.38,-.9),e.lineTo(-.38,-.9),e.quadraticCurveTo(-.42,1.2,0,2.3),Wn.spine=new tr(e,{depth:.3,bevelEnabled:!0,bevelThickness:.16,bevelSize:.1,bevelSegments:3});let t=new Ms;return t.moveTo(0,0),t.lineTo(.95,0),t.lineTo(.55,.85),t.lineTo(.3,.85),t.closePath(),Wn.fin=new tr(t,{depth:.05,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1}),Wn.canopy=new Jt(.3,20,12),Wn.engine=new Pi(.22,.27,1.1,16),Wn.nozzle=new Pi(.19,.19,.05,16),Wn.gun=new Pi(.05,.06,1,8),Wn.edge=new Hn(1,.035,.06),Wn.halo=new An(2.1,.06,8,64),Wn}function Vv(n){let e=Gv(),t=new It,i=n?ie.purpleGlow:ie.red,s=n?ie.elite:ie.raptor,r=new ce(e.hull,s);r.rotation.x=Math.PI/2,r.position.y=.12,t.add(r);let a=new ce(e.spine,n?ie.raptorDark:ie.raptorRed);a.rotation.x=Math.PI/2,a.position.y=.38,t.add(a);let o=new ce(e.canopy,n?ie.eliteGlass:ie.redGlass);o.scale.set(.9,.6,2.2),o.position.set(0,.52,1.05),t.add(o);for(let c of[1,-1]){let u=[.5*c,.7],h=[2.75*c,-.65],f=h[0]-u[0],p=h[1]-u[1],g=Math.hypot(f,p),x=new ce(e.edge,i);x.scale.x=g,x.position.set((u[0]+h[0])/2,.14,(u[1]+h[1])/2),x.rotation.y=-Math.atan2(p,f),t.add(x);let m=new ce(e.fin,ie.raptorDark);m.rotation.set(0,Math.PI/2,c*.38),m.position.set(.62*c,.3,-.6),t.add(m);let d=new ce(e.engine,ie.raptorDark);d.rotation.x=Math.PI/2,d.position.set(.55*c,.05,-1.45),t.add(d);let v=new ce(e.nozzle,ie.engineGlow);v.rotation.x=Math.PI/2,v.position.set(.55*c,.05,-2.01),t.add(v);let y=cn(n?11824127:16742954,1.1,.55);y.position.set(.55*c,.05,-2.3),t.add(y);let b=new ce(e.gun,ie.raptorDark);b.rotation.x=Math.PI/2,b.position.set(2.78*c,.1,-.55),t.add(b);let C=new ce(Wn.canopy,i);C.scale.setScalar(.22),C.position.set(2.78*c,.1,-.03),t.add(C)}if(n){let c=new ce(e.halo,ie.purpleGlow);c.rotation.x=Math.PI/2,t.add(c),t.userData.halo=c}let l=new It;return l.add(t),l.userData.inner=t,l}var vu=[];function Wv(){for(let n=0;n<6;n++){let e=new nr(1,4);e.deleteAttribute("normal"),e.deleteAttribute("uv"),e=lu(e);let t=e.attributes.position,i=new Float32Array(t.count*3),s=n*17.3;for(let r=0;r<t.count;r++){pt.fromBufferAttribute(t,r).normalize();let a=dr(pt.x*1.6+s,pt.y*1.6,pt.z*1.6,4),o=Qa(pt.x*5+s,pt.y*5,pt.z*5),l=Math.max(0,.62-dr(pt.x*2.4-s,pt.y*2.4,pt.z*2.4,2))*.5,c=.78+.55*a-l*.5+o*.05;t.setXYZ(r,pt.x*c*(n%2?1.15:1),pt.y*c*.9,pt.z*c);let u=Math.max(.05,.16+.2*a+.08*o-l*.25);i[r*3]=u*1.08,i[r*3+1]=u*.92,i[r*3+2]=u*.8}e.setAttribute("color",new Ct(i,3)),e.computeVertexNormals(),vu.push(e)}}function Xv(n){let e=new It;e.add(new ce(new An(n,.2,16,72),ie.gold));let t=new ce(new An(n-.28,.045,8,72),ie.yellow);e.add(t);for(let s=0;s<8;s++){let r=s/8*Math.PI*2,a=new ce(new Hn(.5,.5,.5),ie.hullDark);a.position.set(Math.cos(r)*n,Math.sin(r)*n,0),a.rotation.z=r,e.add(a);let o=new ce(new Jt(.12,8,6),ie.cyan);o.position.set(Math.cos(r)*(n+.28),Math.sin(r)*(n+.28),0),e.add(o)}let i=cn(16767050,n*3.2,.25);return e.add(i),e}function qv(){let n=new It,e=new ce(new Zi(.75,0),new gt({color:8257456,emissive:2162560,emissiveIntensity:1.6,metalness:.2,roughness:.15}));n.add(e);let t=new ce(new An(1.25,.05,8,48),ie.green);return n.add(t),n.add(cn(3800968,3.5,.6)),n.userData.spin=[e,t],n}function Yv(n){let e=new It,t=n.gap,i=-Ae-4,s=Ae+4,r=-_n-4,a=_n+4,o=1.2,l=[[i,r,s,t[1]],[i,t[3],s,a],[i,t[1],t[0],t[3]],[t[2],t[1],s,t[3]]];for(let g of l){let x=g[2]-g[0],m=g[3]-g[1];if(x<.1||m<.1)continue;let d=new ce(new Hn(x,m,o),ie.gate);d.position.set((g[0]+g[2])/2,-(g[1]+g[3])/2,0),e.add(d)}let c=t[2]-t[0],u=t[3]-t[1],h=(t[0]+t[2])/2,f=-(t[1]+t[3])/2;for(let[g,x,m,d]of[[c,.12,h,f+u/2],[c,.12,h,f-u/2],[.12,u,h-c/2,f],[.12,u,h+c/2,f]]){let v=new ce(new Hn(Math.min(g,60),Math.min(x,60),o+.1),ie.orange);v.position.set(m,d,0),e.add(v)}let p=new ce(new _s(Math.min(c,40),Math.min(u,40)),new ft({color:Mt(3800968,.6),transparent:!0,opacity:.06,blending:Dn,depthWrite:!1,toneMapped:!1}));return p.position.set(h,f,0),e.add(p),e}var Gn=null,xi=null,Yl=null;function Zv(){let n=new It;xi=new nr(8.5,4),xi.deleteAttribute("uv"),xi.deleteAttribute("normal"),xi=lu(xi);let e=xi.attributes.position,t=new Float32Array(e.count*2);for(let o=0;o<e.count;o++)pt.fromBufferAttribute(e,o).normalize(),t[o*2]=.5+Math.atan2(pt.z,pt.x)/(Math.PI*2),t[o*2+1]=.5+Math.asin(pt.y)/Math.PI;xi.setAttribute("uv",new Ct(t,2)),Yl=Float32Array.from(e.array),xi.computeVertexNormals();let i=new ce(xi,ie.blob);n.add(i),n.userData.body=i;for(let o of[-1,1]){let l=new ce(new Jt(1.5,24,16),ie.eye);l.position.set(o*3,2,7.2),n.add(l);let c=new ce(new Jt(.7,16,12),ie.pupil);c.position.set(o*3,2,8.4),c.scale.set(1,1.5,.5),n.add(c)}n.userData.pupils=n.children.filter(o=>o.material===ie.pupil);let s=new ce(new An(2.2,.35,10,40,Math.PI),ie.red);s.position.set(0,-1.5,7.6),s.rotation.z=Math.PI,n.add(s);let r=new It;dt.add(r),n.userData.tentG=r;let a=[];for(let o=0;o<6;o++){let l=[];for(let c=0;c<18;c++){let u=new ce(new Jt(1.1-c*.048,16,12),ie.tentacle);r.add(u),l.push(u)}a.push(l)}return n.userData.tent=a,n}function ac(){if(!dt)return;rn&&dt.remove(rn);let n=xe.p.shipSel,e=xe.p.ships[n],t=po(n);rn=kp(n,t.tier,e.parts,fo[xe.p.paint][1],mc[xe.p.trail][1]),dt.add(rn)}var cr,$a,Ps,As,Is,si,Ls,rn,uu,Ki,Rs,Ap=[],sa,oc,Iu=!1,Mu=2500;function Jv(){Ji=new Ia({canvas:ic,antialias:!0,powerPreference:"high-performance"}),Ji.toneMapping=Wa,Ji.toneMappingExposure=1.05,Ji.outputColorSpace=Yt,dt=new Zr,dt.fog=new ml(658210,70,mt+40),Pn=new gn(80,1,.1,3e3);let n=new Yr(Ji);dt.environment=n.fromScene(new Gl,.04).texture,Sp=Fv(),cu=Bv(),kv(),Wv(),Is=new ce(new Jt(1500,48,24),new ft({map:(rc[0]={sky:bp(to[0]),planet:Tp(to[0])}).sky,side:nn,fog:!1,toneMapped:!1})),dt.add(Is);let e=new Float32Array(3e3*3),t=new Float32Array(3e3*3);for(let h=0;h<3e3;h++){pt.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(1200),e.set([pt.x,pt.y,pt.z],h*3);let f=.6+Math.random()*.4;t.set([f,f*(.85+Math.random()*.15),f],h*3)}let i=new Lt;i.setAttribute("position",new Ct(e,3)),i.setAttribute("color",new Ct(t,3)),dt.add(new Ua(i,new Jr({size:2.2,sizeAttenuation:!1,vertexColors:!0,map:cu,transparent:!0,depthWrite:!1,fog:!1,blending:Dn}))),si=new It;let s=_u=new ce(new Jt(260,64,32),new gt({map:rc[0].planet,roughness:.9,metalness:0,fog:!1}));si.add(s);let r=wp=cn(4892927,640,.55);r.material.fog=!1,si.add(r),si.position.set(-420,-320,-1050),dt.add(si),Ls=cn(16769712,420,.9),Ls.material.fog=!1,Ls.position.set(700,520,-1300),dt.add(Ls),yu=new Rl(9087231,1706786,.55),dt.add(yu);let a=new Qr(16773340,1.9);a.position.set(30,40,20),dt.add(a);let o=new Qr(6258175,1.6);o.position.set(-30,10,-60),dt.add(o),ql=new Qr(16763024,1.1),ql.position.set(700,520,-1300),dt.add(ql),sa=new rr(16752704,0,60,1.6),dt.add(sa),oc=new rr(16728016,3,10,2),dt.add(oc),Ei=new It,dt.add(Ei),ac(),cr=new ce(new Tl(1.2,32),new ft({color:0,transparent:!0,opacity:.45,depthWrite:!1})),cr.rotation.x=-Math.PI/2,dt.add(cr),As=new It;{let h=new ce(new Zi(.55,1),ie.hullDark);h.scale.set(1,.6,1.4),As.add(h);let f=new ce(new Jt(.18,10,8),ie.cyan);f.position.z=-.6,As.add(f),As.add(cn(2289919,1.6,.7))}dt.add(As),Ki=new Lt,Ki.setAttribute("position",new Ct(new Float32Array(Mu*3),3).setUsage(Dl)),Ki.setAttribute("color",new Ct(new Float32Array(Mu*3),3).setUsage(Dl)),uu=new Ua(Ki,new Jr({size:.9,map:cu,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1})),uu.frustumCulled=!1,dt.add(uu);let l=new Float32Array(260*6),c=new Lt;c.setAttribute("position",new Ct(l,3).setUsage(Dl)),Rs=new yl(c,new Na({color:Mt(10475775,1.2),transparent:!0,opacity:.35,blending:Dn,depthWrite:!1,toneMapped:!1})),Rs.frustumCulled=!1,Rs.userData.p=[];for(let h=0;h<260;h++)Rs.userData.p.push([$(-40,40),$(-40,40),$(0,mt)]);dt.add(Rs);let u=ss(256,256,(h,f)=>{h.fillStyle="#000",h.fillRect(0,0,f,f),h.strokeStyle="rgba(80,200,255,.9)",h.lineWidth=3,h.strokeRect(1,1,f-2,f-2),h.strokeStyle="rgba(80,200,255,.25)",h.lineWidth=1,h.beginPath(),h.moveTo(f/2,0),h.lineTo(f/2,f),h.moveTo(0,f/2),h.lineTo(f,f/2),h.stroke()});u.wrapS=u.wrapT=Ks,u.repeat.set(15,40),$a=new ce(new _s(90,240),new gt({color:725028,metalness:.9,roughness:.35,transparent:!0,opacity:.55})),$a.rotation.x=-Math.PI/2,$a.position.set(0,Ka-.02,-90),dt.add($a),Ps=new ce(new _s(90,240),new ft({map:u,color:Mt(4245759,.55),transparent:!0,opacity:.55,blending:Dn,depthWrite:!1,toneMapped:!1})),Ps.rotation.x=-Math.PI/2,Ps.position.set(0,Ka,-90),dt.add(Ps);for(let h of[-1,1]){let f=new ce(new _s(mt+60,30),ie.wall);f.rotation.y=Math.PI/2,f.position.set(h*(Ae+5),10,-mt/2+20),f.visible=!1,dt.add(f),Ap.push(f)}lr=new zl(Ji),lr.addPass(new Hl(dt,Pn)),sc=new ea(new re(256,256),.8,.45,.9),lr.addPass(sc),lr.addPass(new kl),Hv(),Iu=!0,no=0,Lu()}function Lu(){if(!Ji)return;let n=parseFloat(ic.style.width),e=parseFloat(ic.style.height),t=Math.min(window.devicePixelRatio||1,1.6)*Ja;Ji.setPixelRatio(t),Ji.setSize(n,e,!1),lr.setPixelRatio(t),lr.setSize(n,e),sc.resolution.set(n*t/2,e*t/2);let i=n/e,s=nt(9.5/21/i,Math.tan(Xa.degToRad(28)),Math.tan(Xa.degToRad(40)));Pn.aspect=i,Pn.fov=Xa.radToDeg(2*Math.atan(s)),Pn.updateProjectionMatrix()}function Ya(n,e,t){if(!Pn||(pt.set(n,-e,-t).project(Pn),pt.z>1||pt.z<-1))return null;let i=Math.max(1,t+or),s=ye/(2*Math.tan(Xa.degToRad(Pn.fov/2))*i);return[(pt.x*.5+.5)*D,(-pt.y*.5+.5)*ye,s]}var Zl=0,up={};function Rn(n,e){return up[n]||(up[n]=e())}function $v(){let n=new It;ie.mineBody=ie.mineBody||new gt({color:3158845,metalness:.85,roughness:.3}),ie.mineLight=ie.mineLight||new ft({color:Mt(16722490,2.4),toneMapped:!1}),n.add(new ce(Rn("mineS",()=>new nr(.85,1)),ie.mineBody));let e=Rn("mineP",()=>new $r(.16,.7,6));for(let s of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,-.7,0]]){let r=new ce(e,ie.mineBody);pt.set(...s).normalize(),r.position.copy(pt).multiplyScalar(1.05),r.quaternion.setFromUnitVectors(new I(0,1,0),pt),n.add(r)}let t=new ce(Rn("mineL",()=>new Jt(.28,10,8)),ie.mineLight);t.position.set(0,.7,.45),n.add(t);let i=cn(16722490,2.6,.7);return i.position.copy(t.position),n.add(i),n.userData.blink=i,n}function Kv(){let n=new It;ie.cellMat=ie.cellMat||new ft({color:Mt(3800968,2.2),toneMapped:!1});let e=new ce(Rn("cellO",()=>new Zi(.8,0)),ie.cellMat);return e.scale.set(1,1.5,1),n.add(e),n.add(cn(3800968,3.4,.6)),n.userData.spin=e,n}function Qv(n){if(n.mesh)return n.mesh;let e;if(n.type==="rock"||n.type==="core"){let t=vu[Math.abs(Math.round(n.r*977+(n.x||0)*13))%vu.length];if(e=new ce(t,n.type==="core"?ie.core:n.big?ie.lava:ie.rock),e.scale.setScalar(n.r*(n.type==="core"?.9:1)),n.type==="core"){let i=cn(16761402,n.r*5,.8);e.add(i)}}else n.type==="fighter"?(e=Vv(n.elite),e.scale.setScalar(n.elite?1.75:1.5)):n.type==="ring"?e=Xv(n.r):n.type==="pow"?e=qv():n.type==="mine"?e=$v():n.type==="cell"?e=Kv():n.type==="gate"&&(e=Yv(n));if(e.userData.o=n,Ei.add(e),n.mesh=e,n.type!=="core"&&n.type!=="gate"){let t=new ce(Rn("ring",()=>new Es(.92,1,64)),ie.ringFx.clone());t.material.color=Mt(n.type==="ring"?16769354:n.type==="pow"||n.type==="cell"?3800968:n.type==="mine"?16722490:n.type==="fighter"?16731498:16751150,1.4),Ei.add(t),n.ringM=t}return e}function fp(n,e){if(n.mesh)return n.mesh;let t;if(e&&n.kind==="laser")t=new ce(Rn("elaser",()=>new vs(.12,2.6,4,6)),ie.orange),t.add(cn(16747050,2.2,.7)),t.userData.orient=1;else if(e&&n.kind==="beam")t=new ce(Rn("ebeam",()=>new vs(.1,3.6,4,6)),ie.purpleGlow),t.add(cn(11824127,2.2,.6)),t.userData.orient=1;else if(e&&n.kind==="missile"){t=new It;let i=new ce(Rn("emis",()=>new Pi(.16,.2,1.4,10)),ie.raptorDark);t.add(i);let s=new ce(Rn("emistip",()=>new $r(.17,.5,10)),ie.red);s.position.y=.95,t.add(s);let r=cn(16752704,1.6,.9);r.position.y=-1,t.add(r),t.userData.orient=1}else e&&n.kind==="plasma"&&(t=new ce(Rn("eplasma",()=>new An(.55,.16,8,24)),ie.green),t.add(cn(3800968,3,.8)),t.userData.spin=1);if(t){let i=new ce(Rn("ring",()=>new Es(.92,1,64)),ie.ringFx.clone());return i.material.color=Mt(16747050,1.4),Ei.add(i),n.ringM=i,Ei.add(t),n.mesh=t,t}if(e){ie.orb=ie.orb||new ft({color:Mt(16724821,1.15),toneMapped:!1}),t=new ce(Rn("eshot",()=>new Jt(.55,14,10)),ie.orb),t.add(cn(16724821,1.9,.35));let i=new ce(Rn("ring",()=>new Es(.92,1,64)),ie.ringFx.clone());i.material.color=Mt(16724821,1.4),Ei.add(i),n.ringM=i}else n.target?(t=new ce(Rn("missile",()=>new vs(.14,.9,4,8)),ie.cyan),t.add(cn(2289919,2.2,.9))):t=new ce(Rn("bolt",()=>new vs(.07,1.6,4,6)),n.mult?ie.yellow:ie.cyan);return t.rotation.x=Math.PI/2,Ei.add(t),n.mesh=t,t}function Za(n){n&&(n.userData.f=Zl)}function jv(n){if(!Iu)return;Zl++;let e=ge===Fs||ge===ha||ge===mo,t=ge!==Un&&!e;if(ge===Un||e)ws+=(0-ws)*.05,xu=0,Pn.position.set(ws,10.5,20),Pn.lookAt(0,-2,-38);else{let h=-F.y,f=-F.zs;Pn.position.set(ws,h+10,f+16),Pn.lookAt(ws*.9,h+8,f-30),hr||Pn.rotateZ(xu)}oo>0&&!hr&&(Pn.position.x+=$(-.35,.35),Pn.position.y+=$(-.35,.35)),hp(ge===Un||e?0:Ln%5),on.blackhole&&on.blackhole.visible&&(on.blackhole.userData.disk.rotation.z+=n*.15),on.station&&on.station.visible&&(on.station.rotation.z+=n*.03),Is.rotation.y+=n*.004,Is.rotation.x=.25,si.rotation.y+=n*.01,si.children[0].rotation.y+=n*.02;let i=ge===Un&&la==="3d"||ge===uo||ge===Dt||ge===Zn||ge===ca&&yi;if(rn.visible=i&&!(ns>0&&Math.floor(ns*12)%2),ge===Un)rn.position.set(0,12.6,5),rn.rotation.set(.35,He*.6,Math.sin(He*.8)*.15),rn.scale.setScalar(.9);else{let h=F.roll>0?(1-F.roll/.6)*Math.PI*2:0;rn.scale.setScalar(.82),rn.position.set(F.x,-F.y,-F.zs),rn.rotation.set(-.05-(F.tz-F.zs)*.03,-F.bank*.25,-F.bank*2.2+h)}for(let h of rn.userData.flames){let f=(h.material.color.r>1.5?1.05:.55)*(1+Math.sin(He*50+h.id)*.1+(ge===Dt?.12:0));h.scale.set(f,f,1)}{let h=rn.userData.shield.material.uniforms;h.time.value=He,h.opacity.value=F.roll>0?.8:ro>0?.45+Math.sin(He*6)*.1:ns>0?.35*(1+Math.sin(He*30)):0}QM(n),As.visible=ge!==Un&&i&&ut(14)>0,As.position.set(F.x+3.4,-F.y+1.4+Math.sin(He*3)*.3,-F.zs+.5),As.rotation.z=He*2,cr.visible=rn.visible&&ge!==Un,cr.position.set(F.x,Ka+.03,-F.zs);{let h=(vt-F.y)/(vt-St);cr.scale.set(1.3-h*.5,1-h*.35,1),cr.material.opacity=.5-h*.3}oc.position.set(rn.position.x,rn.position.y,rn.position.z+2.4),oc.intensity=i?1.2:0,Ps.material.map.offset.y=(Ps.material.map.offset.y+n*(t?Yn:6)/6)%1,Ps.material.color=Mt(se&&t?new De(se.col).getHex():4245759,.55),Ps.position.x=$a.position.x=ws*.5;{let h=t&&se&&se.kind==="nebula";if(dt.fog.near=h?4:70,dt.fog.far=h?46:mt+40,h){dt.fog.color.set(460303),Is.material.color.setScalar(.18),si.visible=!1,Ls.visible=!1;for(let f in on)on[f].visible=!1;window.__nebOn=1}else if(window.__nebOn){window.__nebOn=0,Is.material.color.setScalar(1);let f=no;no=-1,hp(f)}}for(let h of Ap)h.visible=t&&se&&se.kind==="trench",h.material.map.offset.y=He*Yn/18%1;for(let h of Oe){let f=Qv(h);if(Za(f),f.position.set(h.x,-h.y,-h.z),f.visible=h.type==="gate"?h.z>F.zs-1.5:h.z>F.zs-.8,h.type==="rock"||h.type==="core")f.rotation.set(h.ax||0,h.ay||0,0);else if(h.type==="fighter")f.userData.inner.userData.halo&&(f.userData.inner.userData.halo.rotation.z=He*3),pt.set(F.x+(h.arrived?0:(h.x-F.x)*.5),-F.y,-F.zs),f.lookAt(pt),f.rotateZ(-(h.bank||0)*1.2+(h.pat===1||h.dive||h.evT>0?h.spin:0));else if(h.type==="ring")f.rotation.z=h.az||0;else if(h.type==="pow")f.userData.spin[0].rotation.y=He*2,f.userData.spin[1].rotation.x=He*1.5;else if(h.type==="mine")f.rotation.set(He*.7+h.ph,He*.5,0),f.userData.blink.material.opacity=Math.sin(He*(h.armed?18:6)+h.ph)>0?.9:.15;else if(h.type==="cell")f.userData.spin.rotation.y=He*2.5;else if(h.type==="gate"&&h.slide){let p=(h.gap[0]+h.gap[2])/2;f.position.x=p-(h.gx0==null?h.gx0=p:h.gx0)}if(h.ringM){Za(h.ringM);let p=nt(1-h.z/70,0,1),g=h.type==="pow"||h.type==="cell",x=Math.hypot(h.x-F.x,h.y-F.y)<(h.r||1)+2.2,m=h.z-F.zs;h.ringM.visible=h.type!=="ring"&&m>-1&&m<30&&(g||x),h.ringM.position.set(h.x,Ka+.05,-h.z),h.ringM.rotation.x=-Math.PI/2;let d=(h.r||1)*1.1;h.ringM.scale.set(d,d,1),h.ringM.material.opacity=g?.55:.5+.4*Math.sin(He*14)}if(h.type==="ring"&&h.mesh){let p=Math.abs(h.x-F.x),g=p<h.r-.2&&h.z<40;h.mesh.children[1].material=g?ie.green:ie.yellow}}for(let h of vn){let f=fp(h,!1);Za(f),f.position.set(h.x,-h.y,-h.z),h.target&&(pt.set(h.vx||0,-(h.vy||0),-h.vz).normalize(),f.quaternion.setFromUnitVectors(new I(0,1,0),pt))}for(let h of Ds){let f=fp(h,!0);if(Za(f),f.position.set(h.x,-h.y,-h.z),f.visible=h.z>F.zs-.8,f.userData.orient&&(pt.set(h.vx,-h.vy,-h.vz).normalize(),f.quaternion.setFromUnitVectors(new I(0,1,0),pt)),f.userData.spin&&(f.rotation.x=Math.PI/2,f.rotation.z=He*9),h.ringM){Za(h.ringM);let p=nt(1-h.z/60,0,1);h.ringM.visible=h.z>F.zs-1&&h.z<F.zs+30&&Math.hypot(h.x-F.x,h.y-F.y)<2.5,h.ringM.position.set(h.x,Ka+.05,-h.z),h.ringM.rotation.x=-Math.PI/2,h.ringM.scale.set(.8,.8,1),h.ringM.material.opacity=.6*p+.2}}if(Ce){Gn||(Gn=Zv(),dt.add(Gn)),Gn.visible=!0,Gn.scale.setScalar(1.05),Gn.position.set(Ce.x,-Ce.y,-Ce.z),Gn.rotation.set(Math.sin(Ce.t*.7)*.12,Math.sin(Ce.t*.5)*.25,Math.sin(Ce.t*.4)*.08);let h=xi.attributes.position,f=Ce.t,p=Ce.phase===3?.16:.1,g=Ce.variant===1;for(let x=0;x<h.count;x++){let m=Yl[x*3],d=Yl[x*3+1],v=Yl[x*3+2],y=g?1+.32*Math.pow(Math.abs(Math.sin(m*1.1)*Math.sin(d*1.3)*Math.sin(v*.9+f*.6)),.6):1+p*Math.sin(m*.55+f*2.2)*Math.sin(d*.6+f*1.7)+.05*Math.sin(v*1.3+f*4);h.setXYZ(x,m*y,d*y*.9,v*y)}h.needsUpdate=!0,Zl%3===0&&xi.computeVertexNormals(),ie.blob.color.set(Ce.variant===1?Ce.phase===2?4080214:Ce.phase===3?10103910:4927390:Ce.phase===2?7307142:Ce.phase===3?14239546:3134315),ie.blob.roughness=Ce.variant===1?.38:.5,ie.blob.metalness=Ce.variant===1?.35:.05,ie.blob.emissiveIntensity=(Ce.phase===3?.22+Math.sin(f*8)*.08:Ce.phase===2?.03:.07+Math.sin(f*2.5)*.03)*(Ce.variant?.5:1),ie.blob.envMapIntensity=Ce.variant?.12:.25,ie.blob.clearcoat=Ce.variant?.3:.6,Gn.userData.tentG.visible=!Ce.variant,Ce.tent&&Gn.userData.tent.forEach((x,m)=>{let d=Ce.tent[m];x.forEach((v,y)=>{let b=d.pts[y];b&&v.position.set(b[0],-b[1],-b[2]),v.material=d.state===1||d.state===2?ie.tentacleHot:ie.tentacle})});for(let x of Gn.userData.pupils){let m=x.position.x>0?1:-1;x.position.set(m*3+nt((F.x-Ce.x)*.05,-.6,.6),2+nt((Ce.y-F.y)*.05,-.6,.6),8.4)}}else Gn&&(Gn.visible=!1,Gn.userData.tentG.visible=!1);let s=Ki.attributes.position.array,r=Ki.attributes.color.array,a=0,o=new De;for(let h of _i){if(a>=Mu)break;let f=1-h.t/h.life;s[a*3]=h.x,s[a*3+1]=-h.y,s[a*3+2]=-h.z,o.set(h.col).multiplyScalar(2.2*f),r[a*3]=o.r,r[a*3+1]=o.g,r[a*3+2]=o.b,a++}Ki.setDrawRange(0,a),Ki.attributes.position.needsUpdate=!0,Ki.attributes.color.needsUpdate=!0;let l=Rs.geometry.attributes.position.array,c=t&&ge!==Zn?Yn*1.4:8,u=t?2+Yn*.12:.6;Rs.userData.p.forEach((h,f)=>{ge!==Zn&&(h[2]-=c*n),h[2]<-or+1&&(h[2]+=mt+or,h[0]=$(-40,40),h[1]=$(-40,40),Math.abs(h[0])<9&&Math.abs(h[1])<12&&(h[0]+=18*Math.sign(h[0]||1))),l.set([h[0],-h[1],-h[2],h[0],-h[1],-(h[2]+u)],f*6)}),Rs.geometry.attributes.position.needsUpdate=!0,sa.intensity=Math.max(0,sa.intensity-n*160);for(let h=Ei.children.length-1;h>=0;h--){let f=Ei.children[h];f.userData.f!==Zl&&Ei.remove(f)}lr.render(n)}function eM(n,e,t,i){sa.position.set(n,-e,-t),sa.intensity=i?260:120}function ae(n,e,t,i,s,r,a,o,l){if(L.globalAlpha=o==null?1:o,L.font=`${a||"bold"} ${i}px ${gu}`,L.textAlign=r||"center",L.textBaseline="middle",l){let c=L.measureText(n).width;c>l&&(i=Math.max(i*.62,i*l/c),L.font=`${a||"bold"} ${i}px ${gu}`)}L.lineJoin="round",L.strokeStyle="rgba(0,0,0,.75)",L.lineWidth=Math.max(1.5,i*.2),L.strokeText(n,e,t,l||void 0),L.fillStyle=s,L.fillText(n,e,t,l||void 0),L.globalAlpha=1}function pc(n,e,t,i,s){L.save(),L.shadowColor=s,L.shadowBlur=i*.6,ae(n,e,t,i,s),L.restore(),ae(n,e,t,i,"#fff","center","bold",.85)}function io(n,e,t){L.font=`${t}px ${gu}`;let i=/[　-鿿＀-￯]/.test(n),s=i?[...n]:n.split(" "),r=[],a="";for(let o of s){let l=a?i?a+o:a+" "+o:o;L.measureText(l).width>e&&a?(r.push(a),a=o):a=l}return a&&r.push(a),r}var fn=[];function ji(n,e,t,i,s,r){let a=r||_*62,o=_*11.5;L.save(),L.strokeStyle=i,L.lineWidth=2.5*kt,L.shadowColor=i,L.shadowBlur=_*3,L.fillStyle="rgba(10,14,30,.75)",L.beginPath(),L.roundRect(e-a/2,t-o/2,a,o,o/2),L.fill(),L.stroke(),L.restore(),ae(ne(n),e,t+1,_*4.6,"#fff"),fn.push({id:s,x:e-a/2,y:t-o/2,w:a,h:o})}var dp=["GLORBAX","VORMULH","KRAAZ-TUL","MOGGRATH","XILTHOR","ZUBBAROTH","NYARGH","QUOLLOTH","BRAKKUS","OOZMAR","THRAXIL","GURGANTH","VELLMOOR","SKRIVAX","MALGOTH","YTHRUZ","KORVALAX","DRAUGMOR","ZEPHRAAL","AZATHUL"],fu=["CINTUR\xD3N DE ORI\xD3N","NEBULOSA CARMES\xCD","ABISMO DE CASIOPEA","FRONTERA DE ANDR\xD3MEDA","CORAZ\xD3N DE LA V\xCDA L\xC1CTEA","MAR DE SIRIO","FORJA DE VEGA","RUINAS DE ALTAIR"],tM=[""," II"," III"," IV"," V"," VI"," VII"," VIII"," IX"," X"],Rp=n=>{var e;return ne(fu[n%fu.length])+((e=tM[Math.floor(n/fu.length)])!=null?e:" +")};function Cp(n){let e=Math.floor(n/5),t=n%5;if(e===1)return t===0?{name:"Campo de minas",goal:()=>Xe("Cruza el campo minado: {0} s",90),kind:"mines",time:90,col:W.red,sec:e}:t===1?{name:"Lluvia de cometas",goal:()=>Xe("Recoge {0} celdas de energ\xEDa",28),kind:"cells",need:28,total:42,col:W.grn,sec:e}:t===2?{name:"Caza del interceptor",goal:()=>Xe("Derriba {0} interceptores en {1} s",7,150),kind:"hunt",need:7,time:150,col:W.pur,sec:e}:t===3?{name:"Nebulosa oscura",goal:()=>Xe("Sobrevive a ciegas: {0} s",90),kind:"nebula",time:90,col:W.cyan,sec:e}:{name:Xe("{0} colosal","VORMULH"),boss:"VORMULH",goal:()=>ne("Derrota al Tit\xE1n de cristal"),kind:"boss",variant:1,col:W.pur,sec:e};if(t===0){let s=80+e*10;return{name:"Campo de asteroides",goal:()=>Xe("Llega a la baliza: {0} s",s),kind:"rocks",time:s,col:W.cyan,sec:e}}if(t===1){let s=30+2*e,r=42+2*e;return{name:"Anillos de salto",goal:()=>Xe("Cruza {0} anillos por el centro",s),kind:"rings",need:s,total:r,col:W.yel,sec:e}}if(t===2){let s=40+4*e;return{name:"Escuadr\xF3n en picado",goal:()=>Xe("Derriba {0} cazas",s),kind:"squad",need:s,col:W.mag,sec:e}}if(t===3){let s=75+6*e;return{name:"La trinchera",goal:()=>ne("Cruza la trinchera sin chocar"),kind:"trench",len:s,col:W.grn,sec:e}}let i=dp[e%dp.length];return{name:Xe("{0} colosal",i),boss:i,goal:()=>ne("Derrota al Tit\xE1n"),kind:"boss",col:W.grn,sec:e}}var On=Us.get("h3d",{stars:[],best:[]});Array.isArray(On.stars)||(On.stars=[]);Array.isArray(On.best)||(On.best=[]);var pr=10,Pp=()=>{let n=0;for(;n<pr&&On.stars[n]>0;)n++;return n},Xn=Math.floor(Pp()/5),lc=0,Un=0,uo=1,Dt=2,ca=3,Zn=4,ge=Un,Ln=0,se=null,He=0,hn=0,oi=3,ns=0,yi=!1,Eu="",Ip=0,F={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},Oe=[],vn=[],Ds=[],_i=[],nM=[],ur=[],un=[],Jn=!1,ja=0,du=0,yn=0,Yn=34,Li=()=>null;var iM=()=>null,$i={},Jl={atk:1,spd:1},pp=0,na=1,Ni=1,so=0,ra=3,ro=0,ao=!1,cc=0,$l=0,Kl=0,Ql=0,hc=0,Xt=0,Ui=0,Ht=0,Ce=null,sM=0,oo=0,lo=0;function jl(n){n>=pr&&(n=pr-1),Ln=n,se=Cp(n),Xl=1234+n*977,lc=0,rn&&ac(),ge=uo,He=0,hn=0,window.__h3dRefresh(),so=Hu.reduce((e,t)=>e+(t|0),0),na=Math.pow((1+.5*ut(6))/(1-.1*ut(0))*(1+.6*Math.min(1,ut(7))+.3*(ut(7)>=2))*(1+.3*ut(8))*(1+.25*ut(9)+.25*ut(14)),.6),Ni=1+Math.min(.9,so*.035);{let e=se.sec,t=po(xe.p.shipSel);na*=1+.15*e,Ni=Math.min(2.4,Ni*(1+.12*e)),Jl={atk:t.v[0]/1e3,spd:t.v[2]/300},ra=3+ut(10)+Math.max(0,Math.floor((t.v[3]-1500)/600)),pp=Math.max(0,(t.v[1]-800)/120)}oi=ra,ro=[0,4,7,10][ut(1)]+pp,ao=ut(12)>0,cc=0,$l=0,Kl=2,Ql=0,hc=0,ns=0,yi=!1,F={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},Oe=[],vn=[],Ds=[],_i=[],ur=[],un=[],Jn=!1,Xt=0,Ui=0,Ht=0,Ce=null,yn=.6,Yn=Math.min(58,34*(1+.05*se.sec)),oo=0,se.kind==="boss"&&(Ce={variant:se.variant||0,x:0,y:-2,z:80,hp:Math.round((se.variant?640:560)*na),max:Math.round((se.variant?640:560)*na),phase:1,t:0,cores:[],fireT:2})}function ri(n,e,t,i,s){ur.push({s:n,x:e,y:t,z:i,col:s,t:0})}function Si(n,e,t,i,s){eM(n,e,t,(s||22)>40);for(let r=0;r<(s||22);r++)_i.push({x:n,y:e,z:t,vx:$(-9,9),vy:$(-9,9),vz:$(-14,10),t:0,life:$(.5,1.1),col:i})}function ec(){if(!(ns>0||F.roll>0||ro>0)){if(ao){ao=!1,cc=[0,40,30,20][ut(12)],ns=.6,ri(ne("\xA1ABSORBIDO!"),F.x,F.y-2,0,W.cyan),Pt(900,.2,"sine",.05,300);return}oi--,ns=1.3,oo=.35,lo=.25,Qi(.22),Pt(140,.3,"sawtooth",.07,50),ri(ne("\xA1IMPACTO!"),F.x,F.y-2,0,W.red),oi<=0&&(Si(F.x,F.y,0,W.cyan,70),Si(F.x,F.y,0,W.org,50),Mi(!1,ne("\xA1Sin escudos!")))}}function Mi(n,e){if(ge!==Dt)return;yi=n,Eu=e||"",ge=ca,Ip=0;let t=Math.min(3,Math.max(1,oi)),i=!(On.stars[Ln]>0);if(hc=Math.round((n?8+4*t+(i?15:0):2)*(1+.2*se.sec)*1.8),n&&se.kind==="boss"?(Ns("nuc",2+se.sec),Ns("frag",1+Math.floor(se.sec/2)),$i={nuc:2+se.sec,frag:1+Math.floor(se.sec/2)},i&&(Ns("plan",1),$i.lic=1),lc+=80):n&&Math.random()<.35&&(Ns("nuc",1),$i={nuc:1}),fc="",oa((n?60+6*Ln+(i?30:0):8)+lc),In(),n){let s=t;hn+=oi*500,On.stars[Ln]=Math.max(On.stars[Ln]||0,s),On.best[Ln]=Math.max(On.best[Ln]||0,hn),Us.set("h3d",On),Pt(523,.12,"square",.06),setTimeout(()=>Pt(659,.12,"square",.06),120),setTimeout(()=>Pt(784,.25,"square",.06),240)}}function rM(){if(!se)return 0;let n=se.kind;return n==="rocks"||n==="mines"||n==="nebula"?He/se.time:n==="rings"||n==="cells"||n==="trench"?Ht/(se.total||se.len||1):n==="squad"||n==="hunt"?Xt/se.need:n==="boss"&&Ce?1-Ce.hp/Ce.max:0}function aM(){if(!se||se.kind==="boss")return!1;let n=Math.min(2,Math.floor(rM()*3));if(n>(se.wave||0)){se.wave=n,se.calm=He+3,se.bannerT=He+2.6,Pt(660,.2,"square",.05,990);for(let e=0;e<2;e++)Oe.push({type:"pow",yset:1,x:$(-Ae*.6,Ae*.6),y:$(St+2,vt-1),z:mt+e*25,r:1.2,ax:0,ay:0})}return He<(se.calm||0)}function oM(n){if(yn-=n,yn>0)return;if(aM()){yn=.3;return}let e=se.kind;if(e==="rocks"){let t=_t()<.35,i=t?$(2.2,3):$(1,1.7),s=_t()<.55,r=$(-Ae,Ae),a=$(St,vt),o=mt/Yn,l=s?$(-14,14):0,c=s?-$(10,22):0;if(Oe.push({type:"rock",yset:1,x:r+l,y:a+c,z:mt,r:i,hp:t?3:1,big:t,hot:s&&_t()<.5,m:Li(i),ax:$(0,6),ay:$(0,6),sx:$(-3,3),sy:$(-3,3),vx:-l/o,vy:-c/o,curve:$(-1.5,1.5)}),_t()<.2*Ni){let u=-$(8,16);Oe.push({type:"rock",yset:1,hot:!0,x:F.x+$(-1,1),y:F.y+u,z:mt,r:1.3,hp:1,m:Li(1.3),ax:0,ay:0,sx:3,sy:2,vx:0,vy:-u/o})}_t()<.08*(1+.5*ut(3))&&Oe.push({type:"pow",yset:1,x:$(-Ae*.8,Ae*.8),y:$(St+1,vt-.5),z:mt,r:1.2,ax:0,ay:0}),yn=$(.13,.3)*(1-Math.min(.45,He/se.time*.5))/Ni,so>=6&&He>4&&!Oe.some(u=>u.type==="fighter")&&_t()<.05*Ni&&Vl(so>=18?3:2,0,30,50)}else if(e==="rings")if(Ht<se.total){let t=Oe.filter(a=>a.type==="ring").pop(),i=t?t.x:0,s=t?t.y:0,r=t?nt(s+$(-3.5,3.5),St+1.5,vt-1):-2;Oe.push({type:"ring",yset:1,x:nt(i+$(-4.5,4.5),-Ae*.8,Ae*.8),y:r,z:mt,r:2.7,m:iM(2.7),az:0,vx:$(-1,1)*(Ht>6?1.1:0),vy:Ht>10?$(-.8,.8):0}),(Ht===2||Ht===9)&&!Oe.some(a=>a.elite)&&mp(),Ht++,yn=1.45;for(let a=0;a<2;a++)Oe.push({type:"rock",x:$(-Ae,Ae),y:$(-_n,_n),z:mt+$(10,40),r:1.2,hp:1,m:Li(1.2),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0})}else Oe.some(t=>t.type==="ring")?yn=.5:Mi(Ui>=se.need,Ui>=se.need?"":Xe("ANILLOS {0}/{1}",Ui,se.need));else if(e==="squad"){if(Oe.filter(t=>t.type==="fighter").length<6&&Ht<se.need+20){let i=$(-4,4),s=$(-8,2),r=Ht%3;Vl(5,r),Ht+=5,yn=4.5}else yn=.5;_t()<.3&&Oe.push({type:"rock",x:$(-Ae,Ae),y:$(-_n,_n),z:mt,r:1,hp:1,m:Li(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0})}else if(e==="trench")if(Ht<se.len){let t=Ht%6,i=$(-Ae*.6,Ae*.6),s=$(-_n*.6,_n*.6),r,a=[3.9,3.5,4.3,3.7,3.4,4.5][t],o=[3.8,3.4,4.2,3.6,3.3,4.4][(t+2)%6],l=$(St+o,vt+.4-o*.6);r=[i-a,l-o,i+a,l+o],Oe.push({type:"gate",x:0,y:0,z:mt,gap:r,slide:Ht>14&&t===5?$(-3,3):0,ph:$(0,6)}),Ht++,yn=Math.max(.75,1.25-Ht*.015),Ht%5===3&&!Oe.some(c=>c.type==="fighter")&&Vl(Ht>15?3:2,0,30,52),Ht%4===2&&Oe.push({type:"pow",x:(r[0]+r[2])/2*.5,y:(r[1]+r[3])/2,z:mt+6,r:1.2,ax:0,ay:0})}else Oe.some(t=>t.type==="gate")?yn=.5:Mi(!0);else if(e==="mines"){let t=_t()<.3,i=t?3+Math.floor(_t()*3):1,s=$(-Ae,Ae),r=$(St+1,vt-.5),a=_t()<.5;for(let o=0;o<i;o++)Oe.push({type:"mine",yset:1,x:nt(s+(a?(o-(i-1)/2)*3:0),-Ae,Ae),y:nt(r+(a?0:(o-(i-1)/2)*2.6),St,vt),z:mt+o*(a?0:2),r:1.1,hp:1,ph:$(0,6),hunter:_t()<.35});_t()<.06*(1+.5*ut(3))&&Oe.push({type:"pow",yset:1,x:$(-Ae*.8,Ae*.8),y:$(St+1,vt-.5),z:mt,r:1.2,ax:0,ay:0}),yn=$(.28,.5)*(1-Math.min(.35,He/90))/Ni}else if(e==="cells"){Ht<se.total&&He-(se.lastCell||0)>1.6&&(se.lastCell=He,Ht++,Oe.push({type:"cell",yset:1,x:$(-Ae*.85,Ae*.85),y:$(St+1,vt-.3),z:mt,r:1,ax:0,ay:0}));let t=_t()<.5?1:-1,i=mt/Yn,s=t*$(16,24),r=-$(6,16),a=$(-Ae,Ae),o=$(St,vt);Oe.push({type:"rock",yset:1,hot:!0,x:a+s,y:o+r,z:mt,r:$(.9,1.5),hp:1,m:Li(1.2),ax:$(0,6),ay:$(0,6),sx:4,sy:3,vx:-s/i*1.1,vy:-r/i}),yn=$(.22,.4)/Ni,Ht>=se.total&&!Oe.some(l=>l.type==="cell")&&Mi(Xt>=se.need,Xt>=se.need?"":Xe("CELDAS {0}/{1}",Xt,se.need))}else if(e==="hunt"){Oe.filter(t=>t.elite).length<(He>30?2:1)&&Xt+Oe.filter(t=>t.elite).length<se.need+2&&mp();for(let t of Oe)t.elite&&!t.dead&&t.z<mt-10&&t.z>30&&_t()<.025&&Oe.push({type:"mine",yset:1,x:t.x,y:nt(t.y,St,vt),z:t.z,r:1.1,hp:1,ph:$(0,6),hunter:!1});_t()<.25&&Oe.push({type:"rock",x:$(-Ae,Ae),y:$(-_n,_n),z:mt,r:1,hp:1,m:Li(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),_t()<.04*(1+.5*ut(3))&&Oe.push({type:"pow",yset:1,x:$(-Ae*.7,Ae*.7),y:$(St+1,vt-.5),z:mt,r:1.2,ax:0,ay:0}),yn=$(.3,.6)}else if(e==="nebula"){let t=_t();if(t<.62){let i=$(1,2);Oe.push({type:"rock",yset:1,x:$(-Ae,Ae),y:$(St,vt),z:mt,r:i,hp:i>1.6?2:1,m:Li(i),ax:$(0,6),ay:$(0,6),sx:$(-2,2),sy:$(-2,2),vx:$(-1.5,1.5),vy:0})}else if(t<.8)Oe.push({type:"mine",yset:1,x:$(-Ae,Ae),y:$(St+1,vt-.5),z:mt,r:1.1,hp:1,ph:$(0,6),hunter:!1});else if(t<.86&&He-(se.lastGate||-9)>3){se.lastGate=He;let i=4.2,s=4,r=$(-Ae*.5,Ae*.5),a=$(St+s,vt+.4-s*.6);Oe.push({type:"gate",x:0,y:0,z:mt,gap:[r-i,a-s,r+i,a+s],slide:0,ph:0})}_t()<.05*(1+.5*ut(3))&&Oe.push({type:"pow",yset:1,x:$(-Ae*.7,Ae*.7),y:$(St+1,vt-.5),z:mt,r:1.2,ax:0,ay:0}),yn=$(.25,.45)/Ni}else e==="boss"&&(Ce&&!Oe.some(t=>t.type==="fighter")&&He>3&&He-(Ce.lastAdd||0)>7&&(Ce.lastAdd=He,Vl(Ce.phase===3?4:3,1,26,44)),_t()<.35&&Oe.push({type:"rock",x:$(-Ae,Ae),y:$(-_n,_n),z:mt,r:1.1,hp:1,m:Li(1.1),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0}),_t()<.05*(1+.5*ut(3))&&Oe.push({type:"pow",x:$(-Ae*.7,Ae*.7),y:$(-_n*.7,_n*.7),z:mt,r:1.2,ax:0,ay:0}),yn=$(.5,.9))}function Vl(n,e,t,i){let s=[...Array(n).keys()].sort(()=>_t()-.5);for(let r=0;r<n;r++){let a=r-(n-1)/2,o=r%2?1:-1,l=(r+Math.floor(_t()*5))%5,c=(s[r]+.5)/n;Oe.push({type:"fighter",pat:l,x:o*(Ae+6+$(0,6)),y:-$(2,7),z:mt+r*18+$(0,12)+(e===1?Math.abs(a)*6:0),bx:nt(-Ae+1+c*(2*Ae-2)+$(-1,1),-Ae+1,Ae-1),by:$(St+1,vt-1),r:2.4,hp:3,m:null,hold:$(t||30,i||55),t:0,fireT:$(.8,2.4),dive:0,ph:r*1.3+$(0,2),diveAt:$(10,16),ax:0,ay:0,az:0,spin:0,pitch:0})}}function mp(){Oe.push({type:"fighter",elite:!0,pat:5,x:$(-3,3),y:-12,z:mt+20,bx:0,by:-3,r:2.6,hp:se&&se.kind==="hunt"?16:8,m:null,hold:60,t:0,fireT:2.5,dive:0,ph:$(0,6),diveAt:999,ax:0,ay:0,az:0,spin:0,pitch:0})}var lM=["laser","laser","laser","missile","plasma"];function vi(n,e,t,i,s,r,a){let o=Math.max(1,(t-F.zs)/r);a=a||"orb",Ds.push({x:n,y:e,z:t,vx:(i-n)/o,vy:(s-e)/o,vz:-r,kind:a,r:a==="laser"||a==="beam"?.45:a==="missile"?.6:.7,hp:a==="missile"?1:0,t:0})}function cM(n){He+=n,sM+=n,ge===uo&&He>2.4&&(ge=Dt,He=0);for(let s of nM)s[2]-=n*(ge===Dt?Yn*1.6:12),s[2]<-or+1&&(s[2]+=mt+or,s[0]=$(-60,60),s[1]=$(-80,80));let e=F.tx-F.x,t=F.ty-F.y,i=1-Math.exp(-n*14*(1+.12*ut(4))*Jl.spd);F.x+=e*i,F.y+=t*i,F.zs+=(F.tz-F.zs)*i,F.bank+=(-e*.12-F.bank)*i,F.x=nt(F.x,-Ae,Ae),F.y=nt(F.y,St,vt),F.zs=nt(F.zs,fr,eo);for(let s of Oe)s._sq||(s._sq=1,s.type!=="gate"&&s.type!=="fighter"&&!s.yset&&(s.y=St+1+(s.y+_n)/(2*_n)*(vt-St-1.5)),s.hp&&(s.hp=Math.max(1,Math.round(s.hp*na)))),s.type==="fighter"?s.y=nt(s.y,St-2,vt):(s.type==="pow"||s.type==="ring")&&!s.crossed&&(s.y=nt(s.y,St,vt));ws+=(F.x*.9-ws)*(1-Math.exp(-n*5)),cp+=(F.y*.3-4.5-cp)*(1-Math.exp(-n*5)),xu=hr?0:F.bank*.25,F.roll>0&&(F.roll-=n),F.rollCd>0&&(F.rollCd-=n),ns>0&&(ns-=n),oo>0&&(oo-=n),lo>0&&(lo-=n);for(let s of _i)s.t+=n,s.x+=s.vx*n,s.y+=s.vy*n,s.z+=(s.vz-Yn*.5)*n;_i=_i.filter(s=>s.t<s.life);for(let s of ur)s.t+=n;if(ur=ur.filter(s=>s.t<1.1),ge===Dt){if(oM(n),ro>0&&(ro-=n),!ao&&ut(12)>0&&(cc-=n,cc<=0&&(ao=!0)),ut(11)>0&&oi<ra&&($l+=n,$l>=[0,60,45,30][ut(11)]&&($l=0,oi++,ri(ne("+1 ESCUDO"),F.x,F.y-2,0,W.grn))),du-=n,du<=0&&!Jn){du=.16*(1-.1*ut(0));let s=ut(8),r=F.x,a=F.y;vn.push({x:r-.9,y:a,z:F.zs+1.5,vz:120,pierce:s},{x:r+.9,y:a,z:F.zs+1.5,vz:120,pierce:s}),ut(7)>=1&&vn.push({x:r-2.3,y:a,z:F.zs+1,vz:120,vx:-3,pierce:s},{x:r+2.3,y:a,z:F.zs+1,vz:120,vx:3,pierce:s}),ut(7)>=2&&vn.push({x:r,y:a-.4,z:F.zs+2,vz:125,pierce:s}),Pt(880,.04,"square",.012,600)}if(ut(9)>0&&(Kl-=n,Kl<=0)){Kl=[0,6,4.5,3][ut(9)];let s=null,r=1e9;for(let a of Oe)if((a.type==="fighter"||a.type==="rock"||a.type==="core")&&a.z>8&&a.z<110){let o=Math.hypot(a.x-F.x,a.y-F.y)+a.z*.1;o<r&&(r=o,s=a)}!s&&Ce&&Ce.phase!==2&&(s=Ce),s&&(vn.push({x:F.x,y:F.y,z:F.zs+1,vx:$(-12,12),vy:-14,vz:25,target:s,mult:1}),Pt(420,.2,"sawtooth",.03,900))}if(ut(14)>0&&(Ql-=n,Ql<=0&&(Ql=.5/ut(14),vn.push({x:F.x+3.4,y:F.y-1.4,z:F.zs+1,vz:115}))),ut(2)>0)for(let s of Oe)s.type==="pow"&&s.z<45&&(s.x+=(F.x-s.x)*n*.9*ut(2),s.y+=(F.y-s.y)*n*.9*ut(2));if(Jn&&(ja-=n,ja<=0&&un.length<8)){ja=.14;let s=null,r=1e9;for(let a of Oe)if((a.type==="fighter"||a.type==="rock"||a.type==="core"||a.type==="bossbody")&&a.z>F.zs+4&&a.z<110&&!un.includes(a)){let o=Math.hypot(a.x-F.x,a.y-F.y)+a.z*.05;o<r&&(r=o,s=a)}Ce&&Ce.phase!==2&&!un.some(a=>a===Ce)&&Ce.z<110&&Math.hypot(Ce.x-F.x,Ce.y-F.y)+Ce.z*.05<r&&(s=Ce),s&&(un.push(s),Pt(1200+un.length*90,.05,"sine",.04))}for(let s of vn){if(s.target){let r=s.target;if(r.dead)s.target=null;else{let a=r.x-s.x,o=r.y-s.y,l=r.z-s.z,c=Math.hypot(a,o,l)||1;s.vx+=(a/c*90-(s.vx||0))*Math.min(1,n*6),s.vy+=(o/c*90-(s.vy||0))*Math.min(1,n*6),s.vz+=(l/c*90-s.vz)*Math.min(1,n*6)}}s.x+=(s.vx||0)*n,s.y+=(s.vy||0)*n,s.z+=s.vz*n}for(let s of Oe)if(s.type==="fighter"){s.t+=n;let r=s.x,a=s.y,o=s.z;if(!s.arrived&&!s.dive){s.z-=Yn*1.25*n;let h=Math.min(1,n*1.1);s.x+=(s.bx-s.x)*h,s.y+=(s.by-s.y)*h,s.z<=F.zs+s.hold+6&&(s.arrived=1,s.at=0,s.wa=$(4,9),s.wf=$(.9,1.7),s.wz=$(3,7))}else if(s.dive)s.z-=Yn*1.6*n,s.x+=(F.x-s.x)*n*1.2,s.y+=(F.y-s.y)*Math.min(1,n*2),s.spin+=n*6;else{s.at+=n,s.bx+=(F.x-s.bx)*n*.08,s.bx=nt(s.bx,-Ae+1,Ae-1);let h=s.at,f=F.zs+s.hold,p,g,x,m;switch(s.pat){case 1:m=h*2+s.ph,p=s.bx+Math.cos(m)*5.5,g=-5+Math.sin(m)*5,x=f+Math.sin(h*.6+s.ph)*4,s.spin=m;break;case 2:m=h*1.3+s.ph,p=s.bx+Math.sin(h*.7)*5,g=-5-Math.sin(m)*5.5,x=f+Math.cos(m)*10,s.pitch=m;break;case 3:m=h*1.1+s.ph,p=nt(F.x+Math.cos(m)*Ae*.85,-Ae-1,Ae+1),g=-5+Math.sin(h*1.4+s.ph)*5.5,x=f+Math.sin(m)*9;break;case 4:m=h*.9+s.ph,p=Math.sin(m)*(Ae+.5),g=-5+Math.cos(h*1.8)*5.5,x=f+Math.cos(m)*8;break;default:p=nt(s.bx+Math.sin(h*s.wf+s.ph)*s.wa,-Ae-1,Ae+1),g=-5+Math.sin(h*1.3+s.ph)*5,x=f+Math.sin(h*.8+s.ph*1.7)*s.wz*1.5;case 5:m=h*.45+s.ph,p=nt(F.x*.4+Math.sin(h*1.7+s.ph)*(Ae-1),-Ae,Ae),g=-5+Math.cos(h*1.3)*5.5,x=F.zs+30+(Math.sin(m)*.5+.5)*70,s.spin=Math.sin(h*2.5)*2.2;break}if(!s.evT||s.evT<=0){for(let v of vn)if(!v.target&&v.z<s.z&&s.z-v.z<22&&Math.abs(v.x-s.x)<2.6&&Math.abs(v.y-s.y)<3){s.evx=(s.x>=v.x?1:-1)*$(5,8),s.evy=(s.y>=v.y?1:-1)*$(2,4),s.evT=$(.5,.9);break}}s.evT>0&&(s.evT-=n,p+=s.evx,g+=s.evy,s.spin+=n*5*Math.sign(s.evx));let d=Math.min(1,n*3.5);s.x+=(p-s.x)*d,s.y+=(nt(g,St-1,vt)-s.y)*d,s.z+=(x-s.z)*d,s.at>s.diveAt&&(s.dive=1,vi(s.x,s.y,s.z,F.x,F.y,34)),s.elite&&s.at>26&&(s.diveAt=0)}if(!s.dive&&s.z<105&&s.z>F.zs+6&&(s.fireT-=n,s.fireT<=0&&(s.fireT=$(.85,1.6)*(s.elite?.7:1),s.burst=s.elite?4:3,s.burstT=0),s.burst>0&&(s.burstT-=n,s.burstT<=0))){s.burstT=.16,s.burst--;{let h=s.elite?"beam":lM[Ln%5]||"laser";h==="missile"?s.burst===1&&vi(s.x,s.y,s.z-1.5,F.x,F.y,20,"missile"):h==="beam"?(vi(s.x-1.2,s.y,s.z-1.5,F.x-.6,F.y,44,"beam"),vi(s.x+1.2,s.y,s.z-1.5,F.x+.6,F.y,44,"beam")):vi(s.x,s.y,s.z-1.5,F.x+$(-.6,.6),F.y+$(-.5,.5),h==="laser"?46:30,h)}_i.push({x:s.x,y:s.y,z:s.z-1.5,vx:0,vy:0,vz:-4,t:0,life:.15,col:W.red}),Pt(330,.06,"triangle",.02,200)}let l=(s.x-r)/n,c=(s.y-a)/n,u=(s.z-o)/n;s.bank=(s.bank||0)+(nt(-l*.09,-1.2,1.2)-(s.bank||0))*Math.min(1,n*5),s.pit=(s.pit||0)+(nt(c*.07+(s.pat===2&&!s.dive,0),-1,1)-(s.pit||0))*Math.min(1,n*5),s.yaw=(s.yaw||0)+(nt(l*.03,-.6,.6)-(s.yaw||0))*Math.min(1,n*5)}else if(s.type==="gate"){if(s.z-=Yn*n,s.slide){let r=Math.sin(He*2+s.ph)*s.slide*n;s.gap[0]+=r,s.gap[2]+=r}}else s.type==="core"?(s.a+=n*1.4,s.x=Ce.x+Math.cos(s.a)*7.5,s.y=Ce.y+Math.sin(s.a*1.3)*3,s.z=Ce.z-7+Math.sin(s.a)*5):(s.z-=Yn*n,s.vx&&(s.x+=s.vx*n),s.vy&&(s.y+=s.vy*n),s.curve&&(s.vx+=s.curve*n*.4),s.ax+=(s.sx||.8)*n,s.ay+=(s.sy||.6)*n,s.hot&&s.z>2&&_t()<.7&&_i.push({x:s.x+$(-.4,.4)*s.r,y:s.y+$(-.4,.4)*s.r,z:s.z+s.r*.6,vx:-s.vx*.3,vy:-s.vy*.3,vz:10,t:0,life:$(.25,.5),col:_t()<.5?W.org:W.yel}),s.type==="ring"&&(s.az+=n*.6,(s.x>Ae||s.x<-Ae)&&(s.vx=-s.vx),s.vy&&(s.y<St+1||s.y>vt-.5)&&(s.vy=-s.vy)));for(let s of Oe)if(s.type==="mine"&&!s.dead&&s.z>F.zs+2&&s.z<34&&(s.hunter||se.kind==="hunt")){let r=F.x-s.x,a=F.y-s.y,o=Math.hypot(r,a);o<7&&(s.armed=1,s.x+=r/(o||1)*n*4.5,s.y+=a/(o||1)*n*3.5)}Ce&&hM(n);for(let s of vn)if(!s.dead){for(let r of Oe)if(!(r.dead||!(r.type==="rock"||r.type==="fighter"||r.type==="core"||r.type==="mine"))&&Math.abs(r.z-s.z)<3.5+(s.target?2:0)&&Math.hypot(r.x-s.x,r.y-s.y)<r.r+.6){if(s.lastHit===r)continue;if(s.pierce>0&&!s.target?(s.pierce--,s.lastHit=r):s.dead=!0,Lp(r,(s.target?3:1)*(1+.5*ut(6))*Jl.atk,s.mult||1),s.dead)break}!s.dead&&Ce&&Ce.phase!==2&&Math.abs(Ce.z-s.z)<7&&Math.hypot(Ce.x-s.x,Ce.y-s.y)<9.5&&(s.dead=!0,fM((s.target?6:1)*Jl.atk)),s.z>mt+10&&(s.dead=!0)}vn=vn.filter(s=>!s.dead);for(let s of Oe)if(!(s.dead||s.type==="core")){if(s.z<=F.zs&&!s.crossed){s.crossed=!0;let r=Math.hypot(s.x-F.x,s.y-F.y);if(s.type==="ring")r<s.r-.5&&(Ui++,hn+=300+Math.round((s.r-r)*120),ri(ne("\xA1ANILLO!"),s.x,s.y,0,W.yel),Pt(990,.1,"sine",.06,1500));else if(s.type==="cell")r<s.r+1.7+1.5*ut(2)&&(Xt++,hn+=200,ri(ne("+1 ENERG\xCDA"),s.x,s.y,0,W.grn),Pt(880,.12,"sine",.06,1760));else if(s.type==="pow")r<s.r+1.3+1.5*ut(2)&&(oi<ra&&oi++,hn+=250,ri("+1",s.x,s.y,0,W.grn),Pt(700,.15,"sine",.06,1400));else if(s.type==="gate"){let a=s.gap;F.x>a[0]+.9&&F.x<a[2]-.9&&F.y>a[1]+.6&&F.y<a[3]-.6?(hn+=120,Pt(520,.05,"triangle",.03)):ec(),Ui++}else r<s.r+.65?F.roll>0?(s.dead=!0,Si(s.x,s.y,0,W.cyan,12)):ec():s.type==="rock"&&r<s.r+3&&(hn+=40)}s.z<-or+2&&(s.dead=!0)}for(let s of Ds){if(s.t+=n,s.kind==="missile"&&s.t<2.2&&s.z>F.zs+4){let r=Math.max(1,(s.z-F.zs)/20);s.vx+=((F.x-s.x)/r-s.vx)*Math.min(1,n*2.2),s.vy+=((F.y-s.y)/r-s.vy)*Math.min(1,n*2.2),_t()<.8&&_i.push({x:s.x,y:s.y,z:s.z+.8,vx:$(-1,1),vy:$(-1,1),vz:6,t:0,life:$(.3,.6),col:"#bbbbbb"})}s.x+=s.vx*n,s.y+=s.vy*n,s.z+=s.vz*n,s.z<=F.zs&&!s.done&&(s.done=!0,Math.hypot(s.x-F.x,s.y-F.y)<s.r+.45&&(F.roll>0?(ri(ne("\xA1DESVIADO!"),F.x,F.y-2,0,W.cyan),vn.push({x:s.x,y:s.y,z:F.zs+.5,vz:90,mult:2}),Pt(1500,.06,"square",.03)):ec()))}for(let s of Ds)if(s.kind==="missile"&&!s.dead){for(let r of vn)if(!r.dead&&Math.abs(r.z-s.z)<2.5&&Math.hypot(r.x-s.x,r.y-s.y)<1.1){r.dead=!0,s.dead=!0,Si(s.x,s.y,s.z,W.org,14),hn+=60;break}}Ds=Ds.filter(s=>!s.dead&&s.z>-or+1),Oe=Oe.filter(s=>!s.dead),(se.kind==="rocks"||se.kind==="mines"||se.kind==="nebula")&&He>=se.time&&Mi(!0),se.kind==="hunt"&&Xt>=se.need&&Mi(!0),se.kind==="hunt"&&He>=se.time&&Xt<se.need&&Mi(!1,Xe("INTERCEPTORES {0}/{1}",Xt,se.need)),se.kind==="squad"&&Xt>=se.need&&Mi(!0),se.kind==="squad"&&Ht>=se.need+20&&!Oe.some(s=>s.type==="fighter")&&Xt<se.need&&Mi(!1,Xe("CAZAS {0}/{1}",Xt,se.need))}}function Lp(n,e,t){if(n.hp-=e,n.hp>0){Pt(300,.04,"square",.02);return}if(n.dead=!0,un=un.filter(i=>i!==n),n.type==="rock"){if(hn+=(n.big?60:25)*t,Si(n.x,n.y,n.z,W.org,n.big?26:12),Qi(.07),n.big)for(let i=0;i<3;i++)Oe.push({type:"rock",x:n.x+$(-1,1),y:n.y+$(-1,1),z:n.z,r:1,hp:1,m:Li(1),ax:0,ay:0,sx:2,sy:2,vx:$(-4,4),vy:$(-4,4)})}else if(n.type==="fighter")Xt++,lc+=3,hn+=(n.dive?300:150)*t,Si(n.x,n.y,n.z,W.mag,30),Qi(.1);else if(n.type==="core")hn+=500,Si(n.x,n.y,n.z,W.yel,40),Qi(.15);else if(n.type==="mine"){hn+=80*t,Si(n.x,n.y,n.z,W.red,28),Qi(.12);for(let i of Oe)i!==n&&i.type==="mine"&&!i.dead&&Math.abs(i.z-n.z)<6&&Math.hypot(i.x-n.x,i.y-n.y)<5&&(i.hp=0,Lp(i,1,t),ri(ne("\xA1CADENA!"),i.x,i.y,i.z,W.org))}}function hM(n){let e=Ce;if(e.t+=n,!e.inPlace)e.z-=n*14,e.z<=72&&(e.inPlace=1,e.t0=e.t,e.chargeT=5,e.cz=72);else{e.chargeT-=n;let t=75+Math.sin((e.t-e.t0)*.45)*20;e.chargeT<=0&&e.phase!==2&&(e.charging=1,e.chargeT=e.phase===3?4:7,e.ct=0,Pt(90,.6,"sawtooth",.06,40)),e.charging&&(e.ct+=n,t=e.ct<1.3?F.zs+24:95,e.ct>1.9&&(e.charging=0)),e.cz+=(t-e.cz)*Math.min(1,n*(e.charging&&e.ct<1.3?2.2:1)),e.z=e.cz}if(e.x=Math.sin(e.t*.55)*9+Math.sin(e.t*1.3)*2,e.y=-6.5+Math.sin(e.t*.7)*4.5+Math.sin(e.t*1.9)*1.2,e.variant||uM(n),e.fireT-=n,e.fireT<=0){if(e.variant===1&&e.phase!==2)if(e.phase===1){e.fireT=2.1;let t=14,i=Math.floor(_t()*t);for(let s=0;s<t;s++)if(s!==i&&s!==(i+1)%t){let r=Math.PI*2*s/t;vi(e.x,e.y,e.z-4,F.x+Math.cos(r)*4.5,F.y+Math.sin(r)*3.5,24)}}else{e.fireT=1.1;for(let t=-2;t<=2;t++)vi(e.x,e.y,e.z-4,F.x+t*3.2+Math.sin(e.t*3)*2,F.y+t%2*2,34,"beam")}else if(e.phase===1){e.fireT=1.8;let t=6;for(let i=0;i<t;i++){let s=Math.PI*2*i/t+e.t;vi(e.x,e.y,e.z-4,F.x+Math.cos(s)*4,F.y,26)}vi(e.x,e.y,e.z-4,F.x,F.y,28)}else if(e.phase===2){e.fireT=1.2;for(let t of Oe)t.type==="core"&&vi(t.x,t.y,t.z,F.x,F.y,36)}else{e.fireT=.9;for(let t=0;t<7;t++){let i=Math.PI*2*t/7+e.t*2;vi(e.x,e.y,e.z-4,F.x+Math.cos(i)*6,F.y,27)}}Pt(180,.2,"sawtooth",.04,90)}e.phase===2&&!Oe.some(t=>t.type==="core")&&(e.phase=3,ri(ne("FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!"),0,-6,20,W.yel),Pt(400,.4,"square",.05,900))}function uM(n){let e=Ce;if(!e.tent){e.tent=[];for(let t=0;t<6;t++)e.tent.push({a0:t/6*Math.PI*2+.3,state:0,st:0,next:2+t*1.3+_t()*2,tx:0,ty:0,tz:0,pts:[]})}for(let t of e.tent){let i=t.a0+Math.sin(e.t*.9+t.a0)*.35,s=Math.cos(i),r=Math.sin(i)*.8,a=e.x+s*8,o=e.y+r*8,l=e.z-2,c=e.x+s*18,u=e.y+r*14+Math.sin(e.t*1.7+t.a0)*3,h=e.z-8-(Math.sin(e.t*1.3+t.a0*2)*.5+.5)*14;if(t.next-=n,t.state===0&&t.next<=0&&e.inPlace&&e.phase!==2&&e.z-F.zs<52&&(t.state=1,t.st=0),t.state>0){if(t.st+=n,t.state===1&&t.st>.7&&(t.state=2,t.st=0,t.tx=F.x,t.ty=F.y,t.tz=F.zs,Pt(120,.3,"sawtooth",.05,60)),t.state===2){let f=Math.min(1,t.st/.55),p=f*f*(3-2*f);c+=(t.tx-c)*p,u+=(t.ty-u)*p,h+=(t.tz-h)*p,t.st>.85&&(t.state=3,t.st=0)}if(t.state===3){let f=1-Math.min(1,t.st/.9);c+=(t.tx-c)*f,u+=(t.ty-u)*f,h+=(t.tz-h)*f,t.st>.9&&(t.state=0,t.next=(e.phase===3?2.2:3.6)+_t()*2.5)}}t.pts.length=0;for(let f=0;f<18;f++){let p=f/17,g=a+s*6,x=o+r*6+2,m=(l+h)/2+3,d=1-p;t.pts.push([d*d*a+2*d*p*g+p*p*c,d*d*o+2*d*p*x+p*p*u,d*d*l+2*d*p*m+p*p*h])}if(ge===Dt)for(let f=11;f<18;f++){let p=t.pts[f];if(Math.abs(p[2]-F.zs)<1.8&&Math.hypot(p[0]-F.x,p[1]-F.y)<1.1+(1.1-f*.048)){ec();break}}}}function fM(n){let e=Ce;if(e.phase!==2){if(e.hp-=n,hn+=10*n,_t()<.3&&Si(e.x+$(-4,4),e.y+$(-4,4),e.z-5,W.grn,5),e.phase===1&&e.hp<=e.max*.55){e.phase=2,ri(ne("FASE 2: \xA1destruye sus n\xFAcleos!"),0,-6,20,W.yel),Pt(260,.4,"square",.05,700),un=un.filter(t=>t!==e);for(let t=0;t<3;t++)Oe.push({type:"core",a:Math.PI*2*t/3,x:0,y:0,z:0,r:1.8,hp:10,m:Li(1.6),ax:0,ay:0,sx:2,sy:3})}e.hp<=0&&(Si(e.x,e.y,e.z,W.grn,90),Si(e.x,e.y,e.z,W.yel,60),Qi(.3),hn+=3e3,Ce=null,Mi(!0))}}function dM(){if(se&&se.bannerT&&He<se.bannerT&&ge===Dt){let t=Math.min(1,(se.bannerT-He)*2);pc(Xe("OLEADA {0}/3",(se.wave||0)+1),D/2,ye*.3,_*8,W.yel),ae(ne("\xA1Respira! Premios a la vista"),D/2,ye*.3+_*8,_*3.4,W.grn,"center","bold",t)}for(let t=0;t<ra;t++){L.strokeStyle=t<oi?W.cyan:"#334",L.fillStyle=t<oi?"rgba(34,240,255,.25)":"transparent",L.lineWidth=2*kt;let i=Math.min(_*5.6,_*26/ra),s=_*5+t*i,r=_*7;L.beginPath(),L.moveTo(s,r-_*2.4),L.lineTo(s+_*2.2,r-_*1.4),L.lineTo(s+_*1.8,r+_*1.4),L.lineTo(s,r+_*2.6),L.lineTo(s-_*1.8,r+_*1.4),L.lineTo(s-_*2.2,r-_*1.4),L.closePath(),L.fill(),L.stroke()}ae(String(hn),D-_*15,_*7,_*5,"#fff","right"),L.strokeStyle="#fff",L.lineWidth=2*kt,L.beginPath(),L.arc(D-_*7,_*7,_*4,0,7),L.stroke(),L.fillStyle="#fff",L.fillRect(D-_*8.4,_*5.2,_*.9,_*3.6),L.fillRect(D-_*6.5,_*5.2,_*.9,_*3.6);let n="",e=0;if(se.kind==="rocks")n=Xe("BALIZA {0} s",Math.max(0,Math.ceil(se.time-He))),e=He/se.time;else if(se.kind==="rings")n=Xe("ANILLOS {0}/{1}",Ui,se.need),e=Ui/se.need;else if(se.kind==="squad")n=Xe("CAZAS {0}/{1}",Xt,se.need),e=Xt/se.need;else if(se.kind==="trench"){let t=Math.round(Ui/se.len*100);n=Xe("TRINCHERA {0} %",t),e=Ui/se.len}else se.kind==="boss"?(n=se.boss,e=Ce?Ce.hp/Ce.max:0):se.kind==="mines"||se.kind==="nebula"?(n=Xe("BALIZA {0} s",Math.max(0,Math.ceil(se.time-He))),e=He/se.time):se.kind==="cells"?(n=Xe("CELDAS {0}/{1}",Xt,se.need),e=Xt/se.need):se.kind==="hunt"&&(n=Xe("INTERCEPTORES {0}/{1} \xB7 {2} s",Xt,se.need,Math.max(0,Math.ceil(se.time-He))),e=Xt/se.need);ae(n,D/2,_*5,_*3.6,se.col),L.fillStyle="rgba(255,255,255,.12)",L.fillRect(D*.3,_*8,D*.4,_*1.2),L.fillStyle=se.col,L.fillRect(D*.3,_*8,D*.4*nt(e,0,1),_*1.2);{let t=Gu(),i=(F.tz-fr)/(eo-fr),s=t.y1-i*(t.y1-t.y0);L.globalAlpha=.35,L.fillStyle="#0a1430",L.beginPath(),L.roundRect(t.x-_*2,t.y0-_*2,_*4,t.y1-t.y0+_*4,_*2),L.fill(),L.globalAlpha=.7,L.strokeStyle=W.cyan,L.lineWidth=1.5*kt,L.stroke(),L.globalAlpha=1,L.fillStyle=W.cyan,L.beginPath(),L.arc(t.x,s,_*2.6,0,7),L.fill(),ae("\u25B2",t.x,t.y0-_*5,_*3,W.cyan),ae("\u25BC",t.x,t.y1+_*5,_*3,W.cyan);let r=(vt-F.y)/(vt-St);L.globalAlpha=.6,L.fillStyle=W.grn,L.fillRect(_*3,ye*.62-r*ye*.2,_*1.2,r*ye*.2),L.strokeStyle=W.grn,L.strokeRect(_*3,ye*.42,_*1.2,ye*.2),L.globalAlpha=1}L.globalAlpha=F.rollCd>0?.3:.9,L.strokeStyle=W.cyan,L.lineWidth=2*kt,L.beginPath(),L.arc(_*8,ye-_*9,_*4.2,0,7),L.stroke(),ae("\u27F2",_*8,ye-_*9,_*5,W.cyan),L.globalAlpha=1}function pM(){L.save(),L.shadowColor=W.cyan,L.shadowBlur=_*4,ae(ne("HORIZONTE"),D/2,ye*.075,_*11,"#E9FDFF"),L.restore(),ae("E S Q U I V A",D/2,ye*.075+_*9,_*3.6,W.yel),ae(ne("MODO 3D"),D/2,ye*.075+_*15,_*3.4,W.mag),ae(`\u25C6 ${li(Os("cr"))}`,_*5,_*6,_*3.4,"#FFD23A","left");let n=Pp(),e=2;Xn=nt(Xn,0,e),ae(Xn>=2?ne("PACK COMPLETO \xB7 NIVELES 11-100"):Xe("SECTOR {0} \xB7 {1}",Xn+1,Rp(Xn)),D/2,ye*.335,_*3.1,Xn>=2?W.yel:W.gry),Xn>0&&(ae("\u25C0",_*6,ye*.335,_*5,"#fff"),fn.push({id:"secprev",x:0,y:ye*.335-_*5,w:_*14,h:_*10})),Xn<e&&(ae("\u25B6",D-_*6,ye*.335,_*5,"#fff"),fn.push({id:"secnext",x:D-_*14,y:ye*.335-_*5,w:_*14,h:_*10}));let t=ye*.36,i=_*13.4,s=_*11.6;if(Xn>=2){let o=D*.08,l=D*.84,c=i*5-_*2;L.save(),L.strokeStyle=W.yel,L.lineWidth=2*kt,L.shadowColor=W.yel,L.shadowBlur=_*2,L.fillStyle="rgba(6,10,26,.78)",L.beginPath(),L.roundRect(o,t,l,c,_*3),L.fill(),L.stroke(),L.restore(),ae("\u{1F512}",D/2,t+_*12,_*9,W.yel),ae(ne("PR\xD3XIMAMENTE"),D/2,t+_*24,_*5,W.yel),[ne("90 niveles nuevos, m\xE1s complejos"),ne("Escenarios, enemigos y jefes distintos"),ne("Nuevas armas y mec\xE1nicas 3D"),ne("Llegar\xE1n en futuras versiones, con un coste asociado")].forEach((h,f)=>ae(h,D/2,t+_*(32+f*6),_*2.9,f===3?W.cyan:"#fff","center","normal")),ae(n>=pr?ne("\xA1Has superado los 10 niveles gratuitos!"):ne("Supera los 10 niveles gratuitos"),D/2,t+c-_*4,_*2.7,W.grn,"center","normal")}else for(let o=0;o<5;o++){let l=Xn*5+o,c=t+o*i,u=Cp(l),h=D*.08,f=D*.84,p=l>=pr;L.save(),L.globalAlpha=p?.45:1,L.strokeStyle=u.col,L.lineWidth=2*kt,L.shadowColor=u.col,L.shadowBlur=_*1.5,L.fillStyle="rgba(6,10,26,.72)",L.beginPath(),L.roundRect(h,c,f,s,_*3),L.fill(),L.stroke(),L.restore(),ae(String(l+1),h+_*6.5,c+s/2,_*(l+1>99?4:5.5),u.col),ae(p?"\u{1F512} "+ne(u.name):ne(u.name),h+_*13,c+s*.36,_*3.6,"#fff","left"),ae(u.goal(),h+_*13,c+s*.7,_*2.6,W.gry,"left","normal");let g=On.stars[l]||0;for(let x=0;x<3;x++)ae("\u2605",h+f-_*14+x*_*4.4,c+s*.36,_*3.8,x<g?W.yel:"#333");On.best[l]&&ae(Xe("R\xC9CORD {0}",On.best[l]),h+f-_*3,c+s*.72,_*2.5,W.gry,"right","normal"),p||fn.push({id:"lv"+l,x:h,y:c,w:f,h:s})}let r=t+5*i+_*2;ae(Xe("Comodidad (c\xE1mara fija): {0}",ne(hr?"S\xCD":"NO")),D/2,r,_*3,W.gry,"center","normal"),fn.push({id:"comfort",x:D*.1,y:r-_*3,w:D*.8,h:_*6}),r+=_*4.4,ae(Xe("Pilotas: {0} \xB7 nivel {1}",ne(ln[xe.p.shipSel].name),xe.p.ships[xe.p.shipSel].lv),D/2,r,_*2.6,W.gry,"center","normal",.9);let a=Math.min(ye-_*9,r+_*11);ji("TALLER",D*.28,a,W.org,"taller",D*.4),ji("VOLVER",D*.72,a,W.pur,"back",D*.4)}function mM(){L.globalAlpha=.55,L.fillStyle="#000",L.fillRect(0,ye*.27,D,ye*.36),L.globalAlpha=1,pc(Xe("NIVEL {0}",Ln+1),D/2,ye*.33,_*8,se.col),ae(Xe("SECTOR {0} \xB7 {1}",se.sec+1,Rp(se.sec)),D/2,ye*.295,_*2.8,W.gry),ae(ne(se.name),D/2,ye*.4,_*4.6,"#fff"),ae(se.goal(),D/2,ye*.45,_*3.6,W.yel);let n=ye*.5;for(let e of io(ne("Arrastra: lados y altura \xB7 Barra derecha: adelante/atr\xE1s \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel"),D*.86,_*2.8))ae(e,D/2,n,_*2.8,W.gry,"center","normal"),n+=_*3.8;for(let e of io(ne("Ordenador: flechas (lados y altura) \xB7 W/S: adelante/atr\xE1s \xB7 Espacio: fijar \xB7 May\xFAs: tonel"),D*.86,_*2.6))ae(e,D/2,n,_*2.6,W.gry,"center","normal",.7),n+=_*3.6}function gM(){if(L.globalAlpha=.6,L.fillStyle="#000",L.fillRect(0,0,D,ye),L.globalAlpha=1,pc(ne(yi?"NIVEL SUPERADO":"NIVEL FALLIDO"),D/2,ye*.22,_*7,yi?W.grn:W.red),!yi&&Eu&&ae(Eu,D/2,ye*.29,_*3.8,W.yel),yi)for(let e=0;e<3;e++)ae("\u2605",D/2+(e-1)*_*13,ye*.3,_*11,e<Math.max(1,oi)?W.yel:"#333");ae(`${hn} ${ne("puntos")}`,D/2,ye*.39,_*5,"#fff"),hc&&ae(Xe("+{0} cr\xE9ditos",li(hc*10))+($i.nuc?Xe(" \xB7 +{0} n\xFAcleos",$i.nuc):"")+($i.frag?Xe(" \xB7 +{0} fragmentos",$i.frag):"")+($i.lic?Xe(" \xB7 +{0} licencia de vuelo",$i.lic):""),D/2,ye*.43,_*3.2,"#FFD23A"),fc&&ae(fc,D/2,ye*.465,_*3.4,W.cyan);let n=ye*.52;yi&&Ln+1<pr?(ji("SIGUIENTE",D/2,n,W.grn,"next"),n+=_*15):yi&&(ae(ne("\xA1Has superado los 10 niveles gratuitos!"),D/2,n-_*3,_*3.2,W.yel),ae(ne("Habr\xE1 m\xE1s niveles en futuras versiones, con un coste asociado"),D/2,n+_*2,_*2.6,W.gry,"center","normal"),n+=_*12),yi||(ji("REINTENTAR",D/2,n,W.cyan,"retry"),n+=_*15),ji("TALLER",D/2,n,W.org,"taller"),n+=_*15,ji("MEN\xDA",D/2,n,W.pur,"menu")}function xM(){L.globalAlpha=.6,L.fillStyle="#000",L.fillRect(0,0,D,ye),L.globalAlpha=1,pc(ne("PAUSA"),D/2,ye*.3,_*9,W.cyan),ji("CONTINUAR",D/2,ye*.45,W.grn,"resume"),ji("TALLER",D/2,ye*.45+_*15,W.org,"taller"),ji("MEN\xDA",D/2,ye*.45+_*30,W.pur,"menu")}var rs=window.EsquivaAndroid||null,Dp=window.parent!==window;if(rs)try{ts=rs.getLang()|0,document.documentElement.lang=["es","en","zh"][ts]}catch{}var aa=[["cr","Cr\xE9ditos gal\xE1cticos","#FFD23A","\u25C6"],["nuc","N\xFAcleos de energ\xEDa","#3BA0FF","\u25CF"],["frag","Fragmentos tecnol\xF3gicos","#B46BFF","\u25B2"],["crys","Cristales c\xF3smicos","#7FFFF0","\u25C7"],["plan","Licencias de vuelo","#5CFF9E","\u25A4"],["caps","C\xE1psulas espaciales","#FF9A3C","\u2B22"]],Du=["Cadete","Piloto","Comandante","Capit\xE1n","Almirante","Mariscal espacial","Guardi\xE1n gal\xE1ctico","Conquistador estelar","\xC9lite c\xF3smica","Leyenda gal\xE1ctica","Soberano del cosmos"],gp=["COM\xDAN","POCO COM\xDAN","RARA","\xC9PICA","LEGENDARIA","M\xCDTICA"],uc=["#B8BEC8","#3BFF7A","#3BA0FF","#B46BFF","#FFC83A","#FF3B4E"],ln=[{name:"VANGUARDIA",desc:"Equilibrada y fiable",hull:0,base:[1e3,800,300,1500],gr:[22,18,3,30],rank:1,plans:0,prop:[1,1,1]},{name:"PHANTOM X-7",desc:"Ataque devastador \xB7 doble ca\xF1\xF3n",hull:1,base:[1150,720,310,1400],gr:[28,16,3,26],rank:10,plans:3,prop:[.92,1,1.15]},{name:"CENTELLA",desc:"La m\xE1s r\xE1pida \xB7 r\xE1fagas",hull:2,base:[1050,700,345,1300],gr:[22,15,4,24],rank:20,plans:5,prop:[.82,.92,1.12]},{name:"\xC9GIDA",desc:"Escudo y casco enormes \xB7 abanico",hull:3,base:[980,960,280,1850],gr:[20,24,2,40],rank:30,plans:7,prop:[1.25,1.12,.95]},{name:"LEVIAT\xC1N",desc:"Nave insignia \xB7 evoluciona en combate",hull:4,base:[1220,900,320,1950],gr:[30,22,3,38],rank:45,plans:10,prop:[1.15,1.1,1.22]}],Np=["Ataque","Escudo","Velocidad","Casco"],Su=["DIAMANTE","CORSARIO","ACORAZADO","CELESTIAL"],yM=[10,20,35,50],_M=[0,6,14,30],vM=[0,2e3,6e3,15e3],Nu=["MORRO","ALAS","MOTORES","CA\xD1ONES"],es=[[{n:"EST\xC1NDAR"},{n:"LANZA",m:[.04,0,0,0],rank:8},{n:"MARTILLO",m:[0,0,0,.05],rank:18},{n:"AGUIJ\xD3N",m:[.07,0,.02,0],rank:35}],[{n:"DELTA"},{n:"FLECHA",m:[0,0,.04,0],rank:6},{n:"DOBLES",m:[0,.05,0,0],rank:15},{n:"GUADA\xD1A",m:[.03,0,.03,0],rank:28}],[{n:"GEMELOS"},{n:"TRIPLE",m:[0,0,.05,0],rank:12},{n:"CU\xC1DRUPLE",m:[0,0,.08,0],rank:25},{n:"I\xD3NICO",m:[0,.03,.06,0],rank:40}],[{n:"GEMELOS"},{n:"PESADOS",m:[.06,0,0,0],rank:10},{n:"L\xC1SER",m:[.04,0,.02,0],rank:22},{n:"PLASMA",m:[.09,0,0,0],rank:45}]],fo=[["Original",null],["Cian",2289919],["Verde ne\xF3n",3932026],["Naranja",16747038],["Magenta",16722902],["Rojo",16726862],["Blanco",16053503],["Oro",16762938],["Negro",2105896]],mc=[["Fuego",16747038],["Plasma",2854143],["T\xF3xica",3932026],["Fantasma",11824127],["Solar",16769354]],bu=["CADENCIA","BLINDAJE","IM\xC1N","SUERTE","MOTOR","ESQUIVA R\xC1PIDA","POTENCIA","DISPARO DOBLE","L\xC1SER PERFORANTE","MISILES","ESCUDOS EXTRA","REGENERACI\xD3N","ESCUDO ABSORBENTE","DURACI\xD3N","DRON","BOMBA RECARGABLE"],MM=["Dispara un 10 % m\xE1s r\xE1pido por nivel","Empiezas con escudo (4/7/10 s)","Atrae power-ups y chatarra","Aparecen m\xE1s power-ups","Nave m\xE1s \xE1gil: +12 % por nivel","Toca 2 veces: impulso invulnerable (8/6/4 s)","+1 de da\xF1o en cada disparo","Ca\xF1ones extra (nivel 2: en cada r\xE1faga)","Los disparos atraviesan 1/2 objetivos","Misil teledirigido cada 6 / 4,5 / 3 s","+1 escudo por nivel en cada partida","Recupera 1 escudo cada 60 / 45 / 30 s","Bloquea 1 golpe; recarga 40 / 30 / 20 s","Los power-ups duran +25 % por nivel","Un dron dispara contigo","Bot\xF3n de bomba: recarga 90 / 70 / 50 s"],Up=[3,3,3,3,3,3,3,2,2,3,2,3,3,3,3,3],EM=[60,70,60,80,50,100,110,150,140,170,200,150,140,80,190,160],SM=[1,2,3.2],Op=(n,e)=>Math.round(EM[n]*SM[Math.min(2,e)]/5)*5,Fp=[{c:3,give:["cr",1e3]},{c:5,give:["nuc",3]},{c:8,give:["frag",4]},{c:4,give:["caps",1]},{c:12,give:["plan",1]}],bM=[["Pu\xF1ado de cristales",30,"0,99 \u20AC"],["Bolsa de cristales",80,"1,99 \u20AC"],["Cofre de cristales",200,"3,99 \u20AC"]],xe={p:null};function TM(){return ln.map((n,e)=>({own:e===0?1:0,lv:1,evo:0,parts:[0,0,0,0]}))}function wM(n){n=n||{};for(let e of["scrap","xp","nuc","frag","crys","plan","caps","artPend","chestStreak","paint","trail","shipSel"])n[e]=+n[e]||0;for(Array.isArray(n.up)||(n.up=[]);n.up.length<16;)n.up.push(0);(!Array.isArray(n.ships)||n.ships.length!==ln.length)&&(n.ships=TM());for(let e of n.ships)e.lv=Math.max(1,e.lv|0),e.evo=e.evo|0,Array.isArray(e.parts)||(e.parts=[0,0,0,0]);return n.ships[0].own=1,(!n.partsOwned||typeof n.partsOwned!="object")&&(n.partsOwned={}),typeof n.lastChestDay!="string"&&(n.lastChestDay=""),n.econ||(n.econ=2,n.artPend+=1,n.caps+=1),n.paint=nt(n.paint,0,fo.length-1),n.trail=nt(n.trail,0,mc.length-1),n.shipSel=nt(n.shipSel,0,ln.length-1),n.ships[n.shipSel].own||(n.shipSel=0),n}function Uu(){let n=null;if(rs)try{n=JSON.parse(rs.getProg())}catch{}return n||(n=Us.get("prog",{})),xe.p=wM(n),xe.p}function In(){let n=xe.p,e=po(n.shipSel);if(n.stats={ship:n.shipSel,tier:e.tier,atk:e.v[0],shd:e.v[1],spd:e.v[2],hp:e.v[3],lv:n.ships[n.shipSel].lv,paint:fo[n.paint][1]||0},n.hull=ln[n.shipSel].hull,rs)try{rs.setProg(JSON.stringify(n))}catch{}else{let t=Us.get("prog",{});Us.set("prog",Object.assign(t,n))}}var Os=n=>n==="cr"?xe.p.scrap*10:xe.p[n]|0;function Ns(n,e){n==="cr"?xe.p.scrap=Math.max(0,xe.p.scrap+Math.round(e/10)):xe.p[n]=Math.max(0,(xe.p[n]|0)+e)}var Tu=n=>Object.keys(n).every(e=>Os(e)>=n[e]);function gc(n){if(!Tu(n))return!1;for(let e in n)Ns(e,-n[e]);return!0}var li=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,ts===0?".":",");function AM(n){return Object.keys(n).filter(e=>n[e]>0).map(e=>`${li(n[e])} ${ne(aa.find(t=>t[0]===e)[1].split(" ")[0].toLowerCase())}`).join(" + ")}var pu=n=>Math.round(50+8*Math.pow(n,1.3));function is(n){let e=1,t=Math.max(0,n|0);for(;e<100&&t>=pu(e);)t-=pu(e),e++;return{lv:e,into:t,need:e<100?pu(e):0,name:Du[Math.min(10,Math.floor(e/10))]}}var fc="";function oa(n){let e=is(xe.p.xp).lv;xe.p.xp+=Math.max(0,Math.round(n));let t=is(xe.p.xp).lv;return t>e&&(xe.p.artPend+=t-e,Math.floor(t/5)>Math.floor(e/5)&&(xe.p.crys+=2,xe.p.plan+=1),fc=Xe("\xA1RANGO {0}! \xB7 {1}",t,ne(is(xe.p.xp).name))),t>e}function po(n,e){let t=ln[n],i=xe.p.ships[n],s=e||i.lv,r=s<=10?0:s<=20?1:s<=35?2:3,a=t.base.map((l,c)=>l+t.gr[c]*(s-1)),o=[1,1,1,1];return i.parts.forEach((l,c)=>{let u=(es[c][l]||{}).m;u&&u.forEach((h,f)=>o[f]+=h)}),{tier:r,lv:s,v:a.map((l,c)=>Math.round(l*o[c]*(1+.08*r))),stars:Math.min(5,1+Math.floor((s-1)/10))}}function Ou(n){let e=xe.p.ships[n];if(e.lv>=50)return null;if(e.lv>=yM[e.evo]){let t=e.evo+1;return{evolve:!0,cost:{cr:vM[t],frag:_M[t]}}}return{evolve:!1,cost:{cr:Math.round((150+40*Math.pow(e.lv,1.4))/10)*10,nuc:1+Math.floor(e.lv/4)}}}function RM(n){let e=Ou(n);if(!e||!gc(e.cost))return!1;let t=xe.p.ships[n];return e.evolve?(t.evo++,oa(80)):(t.lv++,oa(15)),In(),!0}function CM(n){let e=ln[n],t=is(xe.p.xp).lv;return xe.p.ships[n].own||t<e.rank||!gc({plan:e.plans})?!1:(xe.p.ships[n].own=1,In(),!0)}function wu(n,e){let t=es[n][e];return e===0||is(xe.p.xp).lv>=(t.rank||0)||(xe.p.partsOwned[n]||[]).includes(e)}var Bp=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},PM=()=>{let n=new Date(Date.now()-864e5);return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},zp=()=>xe.p.lastChestDay!==Bp(),co=()=>(zp()?1:0)+(xe.p.artPend|0);function Hp(n,e){let t=Math.min(1,n/100),i=Math.min(6,e||0)*.02;return[Math.max(5,60-50*t-i*100),25,10+12*t,4+12*t+i*40,1+7*t+i*20,.2+3.5*t+i*5]}var xp={cr:[300,600,1200,2500,5e3,1e4],nuc:[1,2,4,7,12,20],frag:[0,1,3,5,9,16],crys:[0,0,1,2,5,10],plan:[0,0,0,1,2,3],caps:[0,1,1,2,3,4]};function IM(){if(!co())return null;let n=xe.p.chestStreak;zp()?(xe.p.chestStreak=xe.p.lastChestDay===PM()?xe.p.chestStreak+1:1,n=xe.p.chestStreak,xe.p.lastChestDay=Bp()):xe.p.artPend--;let e=Hp(is(xe.p.xp).lv,n),t=e.reduce((a,o)=>a+o,0),i=Math.random()*t,s=0;for(let a=0;a<e.length;a++){if(i<e[a]){s=a;break}i-=e[a]}let r={};for(let a in xp){let o=xp[a][s];if(o){let l=a==="cr"?Math.round(o*(.8+Math.random()*.4)/10)*10:o;Ns(a,l),r[a]=l}}return typeof xe.p.cores=="number"&&(xe.p.cores=Math.min(9,xe.p.cores+1)),xe.p.artSeen=!0,oa(20),In(),{rar:s,got:r}}function LM(){if(!gc({caps:1}))return null;let n=Math.random(),e;if(n<.1){let t=[];if(es.forEach((i,s)=>i.forEach((r,a)=>{wu(s,a)||t.push([s,a])})),t.length){let[i,s]=t[Math.floor(Math.random()*t.length)];(xe.p.partsOwned[i]=xe.p.partsOwned[i]||[]).push(s),e={part:[i,s]}}}if(!e){let t=n<.55?"cr":n<.8?"nuc":n<.93?"frag":n<.97?"plan":"crys",i=t==="plan"?1:t==="cr"?500+Math.floor(Math.random()*11)*100:t==="nuc"?2+Math.floor(Math.random()*3):t==="frag"?1+Math.floor(Math.random()*3):1+Math.floor(Math.random()*2);Ns(t,i),e={k:t,n:i}}return oa(5),In(),e}var DM=[{body:1776414,body2:2829104,glow:16765466,rough:.55,metal:.45},{body:4858232,body2:1907234,glow:16722902,rough:.45,metal:.6},{body:9344158,body2:3817546,glow:3123455,rough:.38,metal:.8,panel:2054732},{body:13620700,body2:1924951,glow:2610880,rough:.5,metal:.25,flat:!0}],yp=[null,11824127,16756768,2883504,16726862],_p=[null,2757712,9067038,2906746,3811886];function NM(n,e,t){t=t|0;let i=Object.assign({},DM[n]);yp[t]&&(i.glow=yp[t],i.body=new De(i.body).lerp(new De(_p[t]),.55).getHex(),i.body2=new De(i.body2).lerp(new De(_p[t]),.35).getHex());let s=e!=null?new De(e).lerp(new De(i.body),.35):new De(i.body);return{body:new gt({color:s,roughness:i.rough,metalness:i.metal,flatShading:!!i.flat,map:n===2?ie.hull.map:null}),body2:new gt({color:i.body2,roughness:.5,metalness:.6,flatShading:!!i.flat}),glow:new ft({color:Mt(i.glow,2.6),toneMapped:!1}),dark:new gt({color:789776,roughness:.25,metalness:.3}),panel:new gt({color:i.panel||i.body2,roughness:.6,metalness:.4}),glass:ie.glass,glowHex:i.glow}}function UM(n,e,t){return new tr(n,{depth:e,bevelEnabled:!!t,bevelThickness:t||0,bevelSize:t||0,bevelSegments:2})}function OM(n){let e=new Ms;e.moveTo(n[0],n[1]);for(let t=2;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);return e.closePath(),e}function Vn(n,e,t,i){let s=new ce(UM(OM(n),e,i),t);return s.rotation.x=-Math.PI/2,s}var Ot=(n,e,t,i)=>new ce(new Hn(n,e,t),i),ni=(n,e,t,i,s)=>new ce(new Pi(n,e,t,i),s);function kp(n,e,t,i,s){let r=ln[n],a=NM(e,i,n),o=new It,l=new It;o.add(l);let[c,u,h,f]=t||[0,0,0,0],p=[],g=[1,1.35,.85,1.5][c],x=[1,.8,1.35,.7][c],m=[1,.85,1,1.2][u],d=[1,1.5,1,1.25][u];if(e===0){let M=new ce(new Zi(1,0),a.body);M.scale.set(2.3*m,.42,2.5*g),l.add(M);let S=new ce(new Zi(1,0),a.body2);S.scale.set(.75*x,.6,1.9*g),S.position.y=.18,l.add(S);for(let z of[1,-1]){let Y=ni(.52,.52,.14,8,a.body2);Y.position.set(z*1.05*m,.28,.15),l.add(Y);let P=ni(.42,.42,.16,8,a.glow);P.position.set(z*1.05*m,.29,.15),l.add(P);for(let G=-2;G<=2;G++){let K=Ot(.7,.02,.05,a.dark);K.position.set(z*1.05*m,.38,.15+G*.14),l.add(K)}let B=Ot(.06,.04,.7,a.glow);B.position.set(z*.5,.22,-1.2*g),B.rotation.y=z*.35,l.add(B)}let U=Ot(.5,.05,.12,a.glow);U.position.set(0,.42,-.8*g),l.add(U)}else if(e===1){let M=Vn([0,2.6*g,.55*x,1.4,.7,-1.8,.4,-2.4,-.4,-2.4,-.7,-1.8,-.55*x,1.4],.42,a.body,.06);M.position.y=-.1,l.add(M);let S=Vn([0,1.9*g,.3,.9,.38,-1.9,-.38,-1.9,-.3,.9],.3,a.body2,.04);S.position.y=.3,l.add(S);for(let U of[1,-1]){let z=Ot(.42,.38,3.6,a.body2);z.position.set(U*.95,0,-.1),l.add(z);let Y=Vn([.2,.2,2.4*m,-.4*d,2.5*m,-1.6*d,.3,-1.2],.18,a.body,.04);Y.scale.x=U,Y.position.set(0,-.05,.3),l.add(Y);let P=Vn([0,0,.8,-.2,.7,-.9,0,-.7],.1,a.body,0);P.rotation.set(0,0,U*1.2),P.position.set(U*2.3*m,.2,-.9*d),l.add(P);for(let G=0;G<3;G++){let K=Ot(.06,.05,.5,a.glow);K.position.set(U*(1.2+G*.38)*m,.16,-.4-G*.25),l.add(K)}let B=Ot(.05,.05,1.6,a.glow);B.position.set(U*.7,.24,.2),l.add(B)}}else if(e===2){let M=new ce(new vs(.62*x,1.9*g,6,14),a.body);M.rotation.x=Math.PI/2,M.position.z=-1.5*g,l.add(M);let S=new ce(new Jt(.4,16,10),a.glass);S.scale.set(1,.7,1.6),S.position.set(0,.48,-2.2*g),l.add(S);let U=Ot(1.1,.7,3.2,a.body);U.position.set(0,.05,.6),l.add(U);let z=Ot(.9,.3,1.6,a.panel);z.position.set(0,.45,.3),l.add(z);for(let P of[1,-1]){let B=Vn([.4,.8,2.9*m,1.6*d,3.1*m,1*d,.6,-1.2],.16,a.body,.05);B.scale.x=P,l.add(B);let G=Vn([.8,.55,2.4*m,1.25*d,2.45*m,.95*d,.9,-.5],.06,a.panel,0);G.scale.x=P,G.position.y=.12,l.add(G);let K=[.5*P,-.8],j=[2.95*P*m,-1.6*d],Q=j[0]-K[0],le=j[1]-K[1],oe=Ot(Math.hypot(Q,le),.05,.08,a.glow);oe.position.set((K[0]+j[0])/2,.14,(K[1]+j[1])/2),oe.rotation.y=-Math.atan2(le,Q),l.add(oe);let Ee=ni(.34,.4,1.8,14,a.body2);Ee.rotation.x=Math.PI/2,Ee.position.set(P*1.25,-.3,.9),l.add(Ee);let J=Vn([0,0,.7,-.1,.45,-1.1,0,-.9],.08,a.body,0);J.rotation.set(0,Math.PI/2,P*.25),J.position.set(P*.3,.4,1.6),l.add(J);let he=Ot(.06,.1,.35,a.glow);he.position.set(P*.45,1.05,2.3),l.add(he)}let Y=ni(.02,.02,1.6,5,a.body2);Y.rotation.x=Math.PI/2.4,Y.position.set(.6,.5,1.8),l.add(Y)}else{let M=Vn([0,2.8*g,.7*x,2.4*g,.9,-.6,.6,-2.2,-.6,-2.2,-.9,-.6,-.7*x,2.4*g],.5,a.body,.03);M.position.y=-.25,l.add(M);let S=Ot(1.9,.54,.32,a.body2);S.position.set(0,.02,-.9),S.rotation.y=.35,l.add(S);for(let U=0;U<4;U++){let z=Ot(.32,.03,.5,a.dark);z.position.set(U%2?.2:-.2,.27,.35+Math.floor(U/2)*.58),l.add(z)}for(let U of[1,-1]){let z=ni(.42,.42,1.6,6,a.body);z.rotation.x=Math.PI/2,z.rotation.y=Math.PI/6,z.position.set(U*1.25,.25,.6),l.add(z);let Y=ni(.44,.44,.22,6,a.body2);Y.rotation.x=Math.PI/2,Y.position.set(U*1.25,.25,.25),l.add(Y);let P=Vn([.4,-.2,2.3*m,-1*d,2.3*m,-2.1*d,.6,-1.7],.12,a.body,0);P.scale.x=U,P.position.y=-.15,l.add(P);let B=Ot(1.8*m,.05,.1,a.body2);B.position.set(U*1.4*m,-.17,-1.45*d+1.1),B.rotation.y=U*-.45,l.add(B);let G=Ot(.14,.14,1.4,a.body);G.position.set(U*2.15*m,-.08,-.2),l.add(G)}}let v=f===2?a.glow:a.body2,y=[.06,.1,.045,.08][f],b=[1,1,1.5,.9][f];for(let M of[1,-1]){let S=M*[1.6,1.2,1.55,2.15][e]*m,U=e===0?-.9:e===3?-.95:-1,z=ni(y,y*1.2,b,8,v);if(z.rotation.x=Math.PI/2,z.position.set(S,0,U),l.add(z),f===3){let Y=new ce(new Jt(.16,10,8),a.glow);Y.position.set(S,0,U-b/2-.1),l.add(Y)}}let C=[2,3,4,2][h],A=s!=null?s:a.glowHex,R=h===3;for(let M=0;M<C;M++){let S=C===2?M?.55:-.55:C===3?(M-1)*.6:(M-1.5)*.45,U=[2.4,2.45,2.1,2.3][e],z=ni(R?.3:.2,R?.3:.22,.3,12,a.body2);z.rotation.x=Math.PI/2,z.position.set(S,0,U),l.add(z);let Y=ni(R?.24:.15,R?.24:.15,.05,12,new ft({color:Mt(R?6737151:A,2),toneMapped:!1}));Y.rotation.x=Math.PI/2,Y.position.set(S,0,U+.16),l.add(Y);let P=cn(R?6737151:A,R?1.2:.9,.4);P.position.set(S,0,U+.45),l.add(P),p.push(P)}if(n===1)for(let M of[1,-1]){let S=Ot(.2,.2,3,a.body2);S.position.set(M*1.75,.05,.7),l.add(S);let U=Vn([0,0,.9,-.35,.75,-1.2,0,-1],.08,a.body,0);U.rotation.set(0,Math.PI/2,M*-.2),U.position.set(M*1.75,.2,2.2),l.add(U);let z=Ot(.05,.5,.05,a.glow);z.position.set(M*1.85,.7,1.9),l.add(z);let Y=Vn([0,.45,.85,0,.7,-.25,0,-.1],.06,a.body,0);Y.scale.x=M,Y.position.set(M*.55,.05,-1.9),l.add(Y);let P=ni(.06,.07,2.4,8,a.body2);P.rotation.x=Math.PI/2,P.position.set(M*.9,-.15,-1.9),l.add(P);let B=Ot(.08,.08,.12,a.glow);B.position.set(M*.9,-.15,-3.15),l.add(B)}else if(n===2){let M=new ce(new $r(.2,2.4,10),a.body2);M.rotation.x=-Math.PI/2,M.position.set(0,.1,-3.3),l.add(M);let S=Ot(.06,.06,.5,a.glow);S.position.set(0,.15,-2.6),l.add(S);for(let Y of[1,-1]){let P=[[.45,-1.6],[.95,-.9],[.7,-.6],[1.3,.3]];for(let G=0;G<3;G++){let K=P[G],j=P[G+1],Q=(j[0]-K[0])*Y,le=j[1]-K[1],oe=Ot(Math.hypot(Q,le),.06,.09,a.glow);oe.position.set((K[0]+j[0])/2*Y,.32,(K[1]+j[1])/2),oe.rotation.y=-Math.atan2(le,Q),l.add(oe)}let B=Vn([0,0,.9,-.8,.2,-.8],.08,a.body,0);B.scale.x=Y,B.position.set(Y*.35,.05,2),l.add(B)}let U=new ce(new An(.62,.1,8,28),a.body2);U.position.set(0,.1,2.35),l.add(U);let z=new ce(new An(.62,.035,6,28),a.glow);z.position.set(0,.1,2.42),l.add(z)}else if(n===3){let M=new ce(new An(2.55,.09,8,48),a.body2);M.rotation.x=Math.PI/2,M.position.y=.05,l.add(M);let S=new ce(new An(2.55,.035,6,48),a.glow);S.rotation.x=Math.PI/2,S.position.y=.14,l.add(S);for(let U=0;U<4;U++){let z=U*Math.PI/2+Math.PI/4,Y=new ce(new Jt(.2,10,8),a.glow);Y.position.set(Math.cos(z)*2.55,.1,Math.sin(z)*2.55),l.add(Y)}for(let U of[1,-1]){let z=Ot(.3,.55,2.2,a.body);z.position.set(U*1.85,.05,.1),l.add(z);let Y=Ot(.05,.06,1.8,a.glow);Y.position.set(U*2.02,.2,.1),l.add(Y)}}else if(n===4){let M=Ot(.8,.55,1.3,a.body2);M.position.set(0,.6,.8),l.add(M);let S=Ot(.62,.12,.05,a.glow);S.position.set(0,.72,.14),l.add(S);let U=Vn([0,0,.5,-.3,.3,-1.6,0,-1.2],.08,a.body2,0);U.rotation.set(0,Math.PI/2,0),U.position.set(-.04,.85,1.6),l.add(U);for(let z of[1,-1]){let Y=ni(.28,.32,.25,12,a.body2);Y.position.set(z*1.35,.42,-.3),l.add(Y);for(let B of[-.09,.09]){let G=ni(.045,.05,1.1,6,a.body);G.rotation.x=Math.PI/2,G.position.set(z*1.35+B,.5,-.85),l.add(G)}let P=Ot(.16,.16,3.4,a.body2);P.position.set(z*.75,-.25,.2),l.add(P)}}l.scale.set(r.prop[0],r.prop[1],r.prop[2]);let H=new ce(new Jt(2.6,32,16),new Zt({uniforms:{c:{value:new De(6744831)},opacity:{value:0},time:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 c; uniform float opacity; uniform float time; varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 4.5); float hex = 0.5 + 0.5 * sin(vP.x * 6.0 + time * 3.0) * sin(vP.z * 6.0 - time * 2.0); gl_FragColor = vec4(c * 1.8, (f * 0.9 + f * hex * 0.3) * opacity); }",transparent:!0,blending:Dn,depthWrite:!1}));return H.scale.set(.85,.5,.95),o.add(H),o.userData={flames:p,shield:H,body:l},o}var Fs=5,ha=6,mo=7,la=new URLSearchParams(location.search).get("mode")||"3d",ii=0,Cs=0,ia=0,Au=0,Gp="",tc=0,gi=null,vp="",Nn=null,ai=null,mr=0,ho=null,FM=["NAVES","PIEZAS","MEJORAS","PINTURA","C\xC1PSULAS","TIENDA"];function ar(n){Gp=n,tc=2.4}function Fu(n){Uu(),ku(),ia=0,ho=null,ai=null,n==="hangar"?(ge=Fs,Cs=xe.p.shipSel):n==="artifact"?(ge=ha,mr=0):n==="rank"?ge=mo:ge=Un}window.__openMode=n=>{la=n||"3d",Fu(la)};function Bu(){la!=="3d"?Vp():ge=Un}function BM(n,e){e=e||["cr","nuc","frag","crys","plan","caps"];let t=D/e.length;e.forEach((i,s)=>{let r=aa.find(o=>o[0]===i),a=t*s+t/2;ae(r[3],a-_*4.2,n,_*3.4,r[2]),ae(li(Os(i)),a+_*.8,n,_*2.9,"#fff","center")})}function zu(){L.strokeStyle="#fff",L.lineWidth=2.5*kt,L.beginPath(),L.moveTo(_*9,_*5),L.lineTo(_*5,_*9),L.lineTo(_*9,_*13),L.stroke(),fn.push({id:"hback",x:0,y:0,w:_*16,h:_*18})}function as(n,e,t,i,s,r){L.save(),L.fillStyle=`rgba(6,10,26,${r==null?.78:r})`,L.strokeStyle=s||"rgba(120,160,255,.35)",L.lineWidth=1.5*kt,L.beginPath(),L.roundRect(n,e,t,i,_*2.5),L.fill(),L.stroke(),L.restore()}function Oi(n,e,t,i,s,r,a,o){L.save(),L.globalAlpha=o?.4:1,L.strokeStyle=r,L.lineWidth=2*kt,L.fillStyle="rgba(10,14,30,.85)",L.beginPath(),L.roundRect(e-i/2,t-s/2,i,s,s/2),L.fill(),L.stroke(),L.restore(),ae(ne(n),e,t+1,Math.min(_*3.6,s*.42),o?"#889":"#fff"),o||fn.push({id:a,x:e-i/2,y:t-s/2,w:i,h:s})}var zM=n=>"\u2605".repeat(n)+"\u2606".repeat(5-n);function HM(n){zu(),ae(ne("TALLER"),D/2,_*9,_*6,W.org),BM(_*17),FM.forEach((t,i)=>{let s=D*(.18+i%3*.32),r=ye*.43+Math.floor(i/3)*_*9;Oi(t,s,r,D*.29,_*7.2,i===ii?W.org:"rgba(150,170,220,.5)","tab"+i),i===ii&&(L.fillStyle=W.org,L.fillRect(s-D*.1,r+_*3.4,D*.2,_*.5))});let e=ye*.43+_*19;if(ii===0?kM(e):ii===1?GM(e):ii===2?VM(e):ii===3?WM(e):ii===4?XM(e):qM(e),tc>0){tc-=n;let t=Math.min(1,tc*2);as(D*.08,ye*.36-_*5,D*.84,_*9,W.yel,.9*t),ae(Gp,D/2,ye*.36,_*3.2,W.yel,"center","bold",t)}}function kM(n){let e=Cs,t=ln[e],i=xe.p.ships[e],s=po(e),r=is(xe.p.xp).lv;ae("\u25C0",_*8,ye*.25,_*7,"#fff"),fn.push({id:"sprev",x:0,y:ye*.16,w:_*16,h:ye*.18}),ae("\u25B6",D-_*8,ye*.25,_*7,"#fff"),fn.push({id:"snext",x:D-_*16,y:ye*.16,w:_*16,h:ye*.18}),ae(ne(t.name),D/2,_*24,_*5,"#fff"),ae(Xe("Nivel {0} / 50",i.lv)+"  "+zM(s.stars),D/2,_*29.5,_*3.4,W.yel),as(D*.06,ye*.37-_*3,D*.88,_*6,null,.6),ae(ne("Forma")+": "+ne(Su[s.tier])+" \xB7 "+ne(t.desc),D/2,ye*.37,_*2.7,"#fff","center","normal",1,D*.84);let a=[2600,2100,520,3800],o=n;if(as(D*.04,o-_*4,D*.92,_*5.4*4+_*2.4,null,.72),Np.forEach((c,u)=>{ae(ne(c),D*.08,o,_*3,"#fff","left","bold",1,D*.25),L.fillStyle="rgba(255,255,255,.1)",L.fillRect(D*.34,o-_*1,D*.42,_*2),L.fillStyle=[W.red,W.cyan,W.grn,W.org][u],L.fillRect(D*.34,o-_*1,D*.42*nt(s.v[u]/a[u],0,1),_*2),ae(li(s.v[u]),D*.92,o,_*3.2,"#fff","right"),o+=_*5.4}),o+=_*2,!i.own){let c=r>=t.rank;ae(Xe("Requiere rango {0} ({1}) y {2} licencias de vuelo",t.rank,ne(Du[Math.min(10,Math.floor(t.rank/10))]),t.plans),D/2,o,_*2.8,c?W.grn:W.red,"center","bold",1,D*.9),Oi("DESBLOQUEAR",D/2,o+_*9,D*.6,_*9,W.grn,"sunlock",!c||Os("plan")<t.plans);return}let l=Ou(e);l?(ae(ne("Coste de mejora")+": "+AM(l.cost),D/2,o,_*2.8,Tu(l.cost)?"#fff":W.red,"center","bold",1,D*.9),Oi(l.evolve?"EVOLUCIONAR":"MEJORAR",D*.3,o+_*9,D*.4,_*9,l.evolve?W.pur:W.org,"sup",!Tu(l.cost))):ae(ne("\xA1Nivel m\xE1ximo!"),D*.3,o+_*9,_*3.4,W.yel),l&&l.evolve&&ae(Xe("Evoluciona a {0}",ne(Su[i.evo+1])),D/2,o+_*4.2,_*2.6,W.pur,"center","normal"),Oi(xe.p.shipSel===e?"EN USO":"USAR",D*.73,o+_*9,D*.36,_*9,W.cyan,"suse",xe.p.shipSel===e)}function GM(n){let e=xe.p.shipSel,t=xe.p.ships[e];ae(ne(ln[e].name),D/2,_*24,_*5,"#fff"),ae(ne("Piezas de la nave que est\xE1s usando"),D/2,_*29.5,_*2.8,W.gry,"center","normal",1,D*.94);let i=n;Nu.forEach((s,r)=>{let a=t.parts[r],o=es[r][a];as(D*.05,i-_*4.5,D*.9,_*11),ae(ne(s),D/2,i-_*2.2,_*2.5,W.cyan,"center","bold",1,D*.55),ae(ne(o.n),D/2,i+_*1.2,_*3.6,"#fff","center","bold",1,D*.55);let l=o.m?o.m.map((c,u)=>c?`+${Math.round(c*100)}% ${ne(Np[u])}`:"").filter(Boolean).join(" \xB7 "):ne("Sin bonificaci\xF3n");ae(l,D/2,i+_*4.3,_*2.4,W.grn,"center","normal",1,D*.58),ae("\u25C0",D*.12,i+_*1,_*5,"#fff"),fn.push({id:"pp"+r,x:D*.05,y:i-_*4.5,w:D*.2,h:_*10.5}),ae("\u25B6",D*.88,i+_*1,_*5,"#fff"),fn.push({id:"pn"+r,x:D*.75,y:i-_*4.5,w:D*.2,h:_*10.5}),i+=_*12.5}),ae(ne("Las piezas se desbloquean con tu rango o en c\xE1psulas."),D/2,i,_*2.6,W.gry,"center","normal",1,D*.9)}function VM(n){ae(ne("TECNOLOG\xCDAS"),D/2,_*24,_*4.6,"#fff"),ae(ne("Mejoras generales para todas las naves"),D/2,_*29.5,_*2.8,W.gry,"center","normal",1,D*.94),L.save(),L.beginPath(),L.rect(0,n-_*5,D,ye-n+_*5),L.clip();let e=_*12.5,t=Math.max(0,bu.length*e-(ye-n));ia=nt(ia,0,t),bu.forEach((i,s)=>{let r=n+s*e-ia;if(r<n-e||r>ye+e)return;let a=xe.p.up[s]|0,o=Up[s];as(D*.04,r-_*4.8,D*.92,_*11),ae(ne(i),D*.08,r-_*1.4,_*3.1,"#fff","left","bold",1,D*.48),ae(ne(MM[s]),D*.08,r+_*3,_*2.3,W.gry,"left","normal",1,D*.62);for(let l=0;l<o;l++)L.fillStyle=l<a?W.org:"rgba(255,255,255,.15)",L.fillRect(D*.58+l*_*3,r-_*2.8,_*2.3,_*1.4);if(a<o){let l=Op(s,a)*10;Oi(li(l)+" \u25C6",D*.82,r+_*.5,D*.22,_*7,W.yel,"up"+s,Os("cr")<l)}else ae(ne("M\xC1X"),D*.82,r+_*.5,_*3,W.grn)}),L.restore()}function WM(n){ae(ne("PINTURA Y ESTELA"),D/2,_*24,_*4.6,"#fff"),ae(ne("Gratis: personaliza tu nave como quieras"),D/2,_*29.5,_*2.8,W.gry,"center","normal",1,D*.94);let e=n;ae(ne("PINTURA"),D*.08,e,_*3,W.gry,"left","normal"),e+=_*7,fo.forEach((t,i)=>{let s=D*(.12+i%5*.19),r=e+Math.floor(i/5)*_*13;L.beginPath(),L.arc(s,r,_*4.2,0,7),L.fillStyle=t[1]==null?"#444a58":"#"+t[1].toString(16).padStart(6,"0"),L.fill(),L.strokeStyle="rgba(255,255,255,.45)",L.lineWidth=1.5*kt,L.stroke(),xe.p.paint===i&&(L.strokeStyle=W.yel,L.lineWidth=3*kt,L.stroke()),ae(ne(t[0]),s,r+_*6.3,_*2.3,"#fff","center","normal",1,D*.18),fn.push({id:"paint"+i,x:s-_*5,y:r-_*5,w:_*10,h:_*12})}),e+=_*30,ae(ne("ESTELA DE LOS MOTORES"),D*.08,e,_*3,W.gry,"left","normal"),e+=_*7,mc.forEach((t,i)=>{let s=D*(.12+i*.19);L.beginPath(),L.arc(s,e,_*4.2,0,7),L.fillStyle="#"+t[1].toString(16).padStart(6,"0"),L.fill(),xe.p.trail===i&&(L.strokeStyle="#fff",L.lineWidth=3*kt,L.stroke()),ae(ne(t[0]),s,e+_*6.3,_*2.3,"#fff","center","normal",1,D*.18),fn.push({id:"trail"+i,x:s-_*5,y:e-_*5,w:_*10,h:_*12})})}function XM(n){ae(ne("C\xC1PSULAS ESPACIALES"),D/2,_*24,_*4.6,"#fff"),ae(Xe("Tienes {0}",Os("caps")),D/2,_*29.5,_*3.2,W.org);let e=n,t=io(ne("Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas."),D*.84,_*2.8);as(D*.05,e-_*3.5,D*.9,t.length*_*4.2+_*2.6,null,.72),t.forEach(i=>{ae(i,D/2,e,_*2.8,"#fff","center","normal"),e+=_*4.2}),Oi("ABRIR C\xC1PSULA",D/2,e+_*8,D*.62,_*10,W.org,"capopen",Os("caps")<1),ho&&(e+=_*22,as(D*.1,e-_*6,D*.8,_*12,W.yel),ae(ho,D/2,e,_*3.6,W.yel))}function qM(n){ae(ne("TIENDA DE CRISTALES"),D/2,_*24,_*4.6,"#fff"),ae(ne("Todo se puede ganar jugando: los cristales solo aceleran"),D/2,_*29.5,_*2.6,W.gry,"center","normal",1,D*.94);let e=n;Fp.forEach((t,i)=>{let s=aa.find(r=>r[0]===t.give[0]);as(D*.05,e-_*4.2,D*.9,_*8.4),ae(`${s[3]} ${li(t.give[1])} ${ne(s[1])}`,D*.09,e,_*2.9,s[2],"left","bold",1,D*.6),Oi(`${t.c} \u25C7`,D*.82,e,D*.2,_*6.4,"#7FFFF0","shop"+i,Os("crys")<t.c),e+=_*9.6}),e+=_*3,ae(ne("PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY"),D/2,e,_*2.6,W.yel,"center","bold",1,D*.9),e+=_*6,bM.forEach(t=>{ae(`\u25C7 ${t[1]} \xB7 ${ne(t[0])}`,D*.09,e,_*2.7,"#7FFFF0","left","normal",1,D*.62),ae(ne(t[2]),D*.91,e,_*2.7,W.gry,"right","normal"),e+=_*5})}function YM(n){let e=Cs;if(n==="hback")In(),Bu();else if(n.startsWith("tab"))ii=+n.slice(3),ia=0,ho=null;else if(n==="sprev")Cs=(Cs+ln.length-1)%ln.length;else if(n==="snext")Cs=(Cs+1)%ln.length;else if(n==="sup"){let t=Ou(e).evolve;RM(e)&&(ar(t?Xe("\xA1{0} evoluciona a {1}!",ln[e].name,ne(Su[xe.p.ships[e].evo])):Xe("{0} sube al nivel {1}",ln[e].name,xe.p.ships[e].lv)),Qi(.1))}else if(n==="sunlock")CM(e)&&ar(Xe("\xA1{0} desbloqueada!",ln[e].name));else if(n==="suse")xe.p.shipSel=e,In(),ar(Xe("Pilotas la {0}",ln[e].name));else if(n.startsWith("pp")||n.startsWith("pn")){let t=+n.slice(2),i=xe.p.ships[xe.p.shipSel],s=es[t].length,r=i.parts[t];for(let o=0;o<s&&(r=(r+(n[1]==="n"?1:s-1))%s,!wu(t,r));o++);r===i.parts[t]?ar(ne("Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas")):(i.parts[t]=r,In());let a=es[t].map((o,l)=>l).filter(o=>!wu(t,o));if(a.length&&r===i.parts[t]){let o=es[t][a[0]];ar(Xe("Siguiente: {0} (rango {1})",ne(o.n),o.rank))}}else if(n.startsWith("up")){let t=+n.slice(2),i=Op(t,xe.p.up[t]|0);xe.p.scrap>=i&&xe.p.up[t]<Up[t]&&(xe.p.scrap-=i,xe.p.up[t]++,oa(10),In(),ar(Xe("{0} nivel {1}",ne(bu[t]),xe.p.up[t])))}else if(n.startsWith("paint"))xe.p.paint=+n.slice(5),In();else if(n.startsWith("trail"))xe.p.trail=+n.slice(5),In();else if(n==="capopen"){let t=LM();t&&(ho=t.part?Xe("\xA1Pieza nueva: {0} ({1})!",ne(es[t.part[0]][t.part[1]].n),ne(Nu[t.part[0]])):`+${li(t.n)} ${ne(aa.find(i=>i[0]===t.k)[1])}`,Qi(.08))}else if(n.startsWith("shop")){let t=Fp[+n.slice(4)];gc({crys:t.c})&&(Ns(t.give[0],t.give[1]),In(),ar(`+${li(t.give[1])} ${ne(aa.find(i=>i[0]===t.give[0])[1])}`))}}function ZM(n){mr+=n,zu(),ae(ne("ARTEFACTO ALIEN\xCDGENA"),D/2,_*10,_*5,"#C8F7FF");let e=co();if(ai){let t=uc[ai.rar];L.save(),L.shadowColor=t,L.shadowBlur=_*4,ae(ne(gp[ai.rar]),D/2,_*18,_*7,t),L.restore();let i=ye*.6;for(let s in ai.got){let r=aa.find(a=>a[0]===s);ae(`${r[3]} +${li(ai.got[s])} ${ne(r[1])}`,D/2,i,_*3.3,r[2]),i+=_*5.2}typeof xe.p.cores=="number"&&(ae(ne("+1 carga de energ\xEDa"),D/2,i,_*3,W.cyan),i+=_*5.2),co()&&Oi("ABRIR OTRO",D/2,ye-_*24,D*.6,_*10,W.grn,"artagain")}else{if(ae(e?Xe("Tienes {0} para abrir",e):ne("Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s"),D/2,_*17,_*3,e?W.grn:W.gry,"center","normal"),e){let r=.6+.4*Math.sin(mr*5);ae(ne("Toca el artefacto para abrirlo"),D/2,ye*.55,_*3.4,"#fff","center","bold",r),fn.push({id:"artopen",x:D*.15,y:ye*.2,w:D*.7,h:ye*.4})}let t=Hp(is(xe.p.xp).lv,xe.p.chestStreak),i=t.reduce((r,a)=>r+a,0),s=ye*.7;ae(ne("PROBABILIDADES SEG\xDAN TU RANGO"),D/2,s,_*2.6,W.gry),s+=_*5,gp.forEach((r,a)=>{let o=D*(.1+a%3*.3)+D*.05,l=s+Math.floor(a/3)*_*6;ae(`${ne(r)} ${(t[a]/i*100).toFixed(1)}%`,o+D*.04,l,_*2.5,uc[a])})}Oi("VOLVER",D/2,ye-_*11,D*.6,_*10,W.pur,"hback")}function JM(n){if(n==="hback")Bu();else if(n==="artopen"){let e=IM();if(e){ai=e,mr=0;for(let t=0;t<70;t++)_i.push({x:0,y:-10.8,z:-2,vx:$(-12,12),vy:$(-12,12),vz:$(-12,12),t:0,life:$(.6,1.4),col:uc[e.rar]});Qi(.2),Pt(523,.2,"triangle",.07,1046)}}else n==="artagain"&&(ai=null,mr=0)}function $M(){zu();let n=is(xe.p.xp);ae(ne("RANGO GAL\xC1CTICO"),D/2,_*10,_*6,W.yel),ae(ne(n.name),D/2,_*21,_*8,"#fff"),ae(Xe("Nivel {0}",n.lv),D/2,_*29,_*4.8,W.cyan),L.fillStyle="rgba(255,255,255,.12)",L.fillRect(D*.1,_*33.5,D*.8,_*2.6),L.fillStyle=W.cyan,L.fillRect(D*.1,_*33.5,D*.8*(n.need?n.into/n.need:1),_*2.6),ae(n.need?Xe("{0} / {1} EXP",li(n.into),li(n.need)):ne("\xA1Rango m\xE1ximo!"),D/2,_*40,_*3.4,"#fff","center","normal");let e=_*47,t=ye-_*35,i=nt((t-e-_*30)/11,_*4,_*6.2),s=Math.min(_*4,i*.7);as(D*.05,e-i*.7,D*.9,i*11+i*.4,null,.55);let r=e;Du.forEach((o,l)=>{let c=l===10?100:l===0?1:l*10,u=l===10?100:l*10+9,h=n.lv>=c&&n.lv<=u;ae(l===10?"100":`${c}-${u}`,D*.1,r,s,h?W.yel:W.gry,"left",h?"bold":"normal"),ae(ne(o),D*.36,r,s*1.05,h?W.yel:"#dde","left",h?"bold":"normal",1,D*.56),r+=i}),r+=i*.6,ae(ne("PR\xD3XIMOS DESBLOQUEOS"),D/2,r,_*3.6,W.grn),r+=_*6;let a=[];ln.forEach(o=>{o.rank>n.lv&&a.push([o.rank,Xe("Nave {0}",ne(o.name))])}),es.forEach((o,l)=>o.forEach(c=>{c.rank>n.lv&&a.push([c.rank,Xe("{0}: {1}",ne(Nu[l]),ne(c.n))])})),a.sort((o,l)=>o[0]-l[0]).slice(0,4).forEach(o=>{ae(`${ne("Rango")} ${o[0]} \xB7 ${o[1]}`,D/2,r,_*3.4,"#fff","center","normal",1,D*.9),r+=_*5.2}),io(ne("Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves."),D*.88,_*3).forEach((o,l)=>ae(o,D/2,ye-_*31+l*_*4.2,_*3,W.gry,"center","normal")),Oi("VOLVER",D/2,ye-_*11,D*.6,_*10,W.pur,"hback")}function KM(){let n=new It,e=new ce(new nr(1.4,0),new Ii({color:2241348,metalness:.6,roughness:.15,clearcoat:1,emissive:2779903,emissiveIntensity:.9,flatShading:!0}));n.add(e),n.userData.core=e;let t=new ce(new Zi(.8,0),new ft({color:Mt(8965375,2.5),toneMapped:!1}));n.add(t),n.userData.inner=t;let i=[];for(let a=0;a<3;a++){let o=new ce(new An(2.1+a*.45,.05,8,80),new ft({color:Mt(6728447,2),toneMapped:!1,transparent:!0,opacity:.8}));o.rotation.set(Math.random()*3,Math.random()*3,0),n.add(o),i.push(o)}n.userData.rings=i;let s=cn(6728447,9,.5);n.add(s),n.userData.halo=s;let r=[];for(let a=0;a<6;a++){let o=new ce(new wl(.3,0),e.material);n.add(o),r.push(o)}return n.userData.shards=r,n}function QM(n){if(ge===Fs&&ii<=1){let t=ii===1?xe.p.shipSel:Cs,i=xe.p.ships[t],s=po(t),r=[t,s.tier,i.parts.join(""),xe.p.paint,xe.p.trail].join("|");r!==vp&&(gi&&dt.remove(gi),gi=kp(t,s.tier,i.parts,fo[xe.p.paint][1],mc[xe.p.trail][1]),vp=r,dt.add(gi)),gi.visible=!0,Au+=n*.5,gi.position.set(0,11.6,6),gi.rotation.set(.45,Au,0),gi.scale.setScalar(1.05),i.own||gi.traverse(a=>{a.material&&a.material.color&&!a.userData.dim&&(a.userData.dim=1)})}else gi&&(gi.visible=!1);if(ge===ha){Nn||(Nn=KM(),dt.add(Nn)),Nn.visible=!ai||mr<.25;let t=ai?uc[ai.rar]:"#66aaff",i=new De(t);Nn.position.set(0,10.8,2),Nn.rotation.y+=n*(co()?.9:.3);let s=co()?1+Math.sin(He*4)*.06:1;Nn.scale.setScalar(s*(ai?1+mr*4:1)),Nn.userData.core.material.emissive.copy(i),Nn.userData.inner.material.color.copy(i).multiplyScalar(2.5),Nn.userData.halo.material.color.copy(i).multiplyScalar(2),Nn.userData.rings.forEach((r,a)=>{r.rotation.x+=n*(.4+a*.3),r.rotation.y+=n*(.3+a*.2),r.material.color.copy(i).multiplyScalar(2)}),Nn.userData.shards.forEach((r,a)=>{let o=He*.8+a/6*Math.PI*2;r.position.set(Math.cos(o)*3.2,Math.sin(o*1.3)*1.2,Math.sin(o)*3.2),r.rotation.set(He*2,He*3,0)})}else Nn&&(Nn.visible=!1)}var jM={on:(()=>{try{let n=localStorage.getItem("esq_music");return n===null?!0:JSON.parse(n)}catch{return!0}})(),ac:null,gain:null,src:null,buf:null,busy:!1,VOL:.13,start(){if(!this.on||this.src||this.busy)return;try{this.ac=this.ac||new(window.AudioContext||window.webkitAudioContext)}catch{return}this.ac.state==="suspended"&&this.ac.resume();let n=()=>{this.gain=this.ac.createGain(),this.gain.gain.setValueAtTime(0,this.ac.currentTime),this.gain.gain.linearRampToValueAtTime(this.VOL,this.ac.currentTime+2.5),this.gain.connect(this.ac.destination),this.src=this.ac.createBufferSource(),this.src.buffer=this.buf,this.src.loop=!0,this.src.connect(this.gain),this.src.start()};if(this.buf)return n();this.busy=!0,fetch("musica.mp3").then(e=>e.arrayBuffer()).then(e=>new Promise((t,i)=>this.ac.decodeAudioData(e,t,i))).then(e=>{this.buf=e,this.busy=!1,this.on&&n()}).catch(()=>{this.busy=!1})},stop(){if(this.src){try{this.src.stop()}catch{}this.src.disconnect(),this.src=null}},toggle(){this.on=!this.on;try{localStorage.setItem("esq_music",JSON.stringify(this.on))}catch{}return this.on?this.start():this.stop(),this.on}};function Vp(){if(In(),rs)try{rs.close()}catch{}else if(Dp)try{parent.postMessage({h3d:"close"},"*")}catch{}else location.href="index.html"}function e1(){In(),Fu("hangar")}Uu();var Hu=xe.p.up,ut=n=>Hu[n]|0;window.__h3dState=()=>ge;window.__h3dRefresh=()=>{Uu(),Hu=xe.p.up,typeof ac=="function"&&ac()};window.__h3dBack=()=>ge===Dt?(ge=Zn,!0):ge===Zn||ge===ca||ge===uo?(ge=Un,ku(),!0):ge===Fs||ge===ha||ge===mo?(In(),la!=="3d"?!1:(ge=Un,!0)):!1;var Fi=document.getElementById("c"),L=Fi.getContext("2d"),D=0,ye=0,_=1,kt=1;function Ru(){kt=Math.min(window.devicePixelRatio||1,2);let n=getComputedStyle(document.body),e=window.innerWidth,t=Math.max(200,window.innerHeight-(parseFloat(n.paddingTop)||0)-(parseFloat(n.paddingBottom)||0)),i=Math.min(e,t*.62);for(let s of[Fi,ic])s.style.width=i+"px",s.style.height=t+"px";document.getElementById("wrap").style.width=i+"px",D=Fi.width=Math.round(i*kt),ye=Fi.height=Math.round(t*kt),_=D/100,Lu()}window.addEventListener("resize",Ru);function t1(){for(let e of un){let t=Ya(e.x,e.y,e.z);if(!t)continue;let i=Math.max(_*3.5,(e.r||8)*t[2]*1.15);L.strokeStyle=W.cyan,L.lineWidth=2.5*kt,L.save(),L.translate(t[0],t[1]),L.rotate(He*3),L.beginPath();for(let s=0;s<4;s++)L.rotate(Math.PI/2),L.moveTo(i,i*.45),L.lineTo(i,i),L.lineTo(i*.45,i);L.stroke(),L.restore()}if(Jn){let e=Ya(F.x,F.y,F.zs+30);e&&(L.strokeStyle=W.cyan,L.globalAlpha=.7,L.lineWidth=1.5*kt,L.beginPath(),L.arc(e[0],e[1],_*(11+Math.sin(He*10)*2),0,7),L.stroke(),L.globalAlpha=1,ae(`${un.length}/8`,e[0],e[1]-_*15,_*3.6,W.cyan))}for(let e of ur){let t=Ya(e.x,e.y-e.t*3,e.z);t&&(L.save(),L.shadowColor=e.col,L.shadowBlur=_*2,ae(e.s,t[0],t[1],_*4.4,e.col,"center","bold",1-e.t/1.1),L.restore())}if(Ce&&Ce.phase===2){for(let e of Oe)if(e.type==="core"){let t=Ya(e.x,e.y,e.z),i=Ya(Ce.x,Ce.y,Ce.z);t&&i&&(L.strokeStyle=W.yel,L.globalAlpha=.45,L.lineWidth=2*kt,L.beginPath(),L.moveTo(t[0],t[1]),L.lineTo(i[0],i[1]),L.stroke(),L.globalAlpha=1)}}let n=L.createRadialGradient(D/2,ye/2,ye*.3,D/2,ye/2,ye*.75);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,.45)"),L.fillStyle=n,L.fillRect(0,0,D,ye),lo>0&&(L.globalAlpha=lo*1.4,L.fillStyle=W.red,L.fillRect(0,0,D,ye),L.globalAlpha=1)}function ku(){Oe=[],vn=[],Ds=[],_i=[],ur=[],un=[],Jn=!1,Ce=null}var Cu=performance.now(),mu=0,Wl=0;function n1(n){if(jv(n),L.clearRect(0,0,D,ye),fn.length=0,ge===Un){pM();return}if(ge===Fs){HM(n);return}if(ge===ha){ZM(n);return}if(ge===mo){$M();return}t1(),(ge===Dt||ge===Zn)&&dM(),ge===uo&&mM(),ge===ca&&gM(),ge===Zn&&xM()}function Wp(n){let e=(n-Cu)/1e3,t=Math.min(.05,e);Cu=n,ge===Dt&&(mu+=e,Wl++,Wl>=90&&(Wl/mu<38&&Ja>.6&&(Ja=Math.max(.6,Ja-.2),Lu(),Ja<=.6&&(sc.enabled=!1)),mu=0,Wl=0));try{ge!==Zn&&(ge===ca&&(Ip+=t),cM(t)),n1(ge===Zn?0:t)}catch(i){console.error(i)}requestAnimationFrame(Wp)}function i1(){Ru(),L.fillStyle="#05081A",L.fillRect(0,0,D,ye),ae(ne("Cargando\u2026"),D/2,ye/2,_*4.5,W.cyan),setTimeout(()=>{try{Jv()}catch(n){console.error(n),L.fillStyle="#05081A",L.fillRect(0,0,D,ye),io(ne("Tu dispositivo no admite gr\xE1ficos 3D (WebGL)."),D*.8,_*4).forEach((t,i)=>ae(t,D/2,ye/2+i*_*6,_*4,W.red));return}Ru(),Fu(la),Cu=performance.now(),requestAnimationFrame(Wp)},30)}i1();var Cn=null,Mp=0,dc=null,qn=null,Gu=()=>({x:D-_*7,y0:ye*.42,y1:ye*.86});function s1(n,e){let t=Gu();return ge===Dt&&n>D-_*15&&e>t.y0-_*6&&e<t.y1+_*6}function Xp(n){let e=Gu(),t=nt((e.y1-n)/(e.y1-e.y0),0,1);F.tz=fr+t*(eo-fr)}var r1=()=>Ae*2.6/D;function nc(n){let e=Fi.getBoundingClientRect();return[(n.clientX-e.left)*kt,(n.clientY-e.top)*kt]}function a1(n,e){for(let t=fn.length-1;t>=0;t--){let i=fn[t];if(n>=i.x&&n<=i.x+i.w&&e>=i.y&&e<=i.y+i.h)return i.id}return null}function qp(n){if(Pt(660,.06,"square",.04),ge===Fs){YM(n);return}if(ge===ha){JM(n);return}if(ge===mo){n==="hback"&&Bu();return}if(n==="secprev"){Xn--;return}if(n==="secnext"){Xn++;return}n&&n.startsWith("lv")?jl(+n.slice(2)):n==="back"?Vp():n==="taller"?e1():n==="comfort"?(hr=!hr,Us.set("h3d_comfort",hr)):n==="next"?Ln+1<pr&&jl(Ln+1):n==="retry"?jl(Ln):n==="menu"?(ge=Un,ku(),Xn=Math.floor(Ln/5)):n==="resume"&&(ge=Dt)}function Vu(){if(un.length){let n=un.length;n>=2&&ri(Xe("\xA1FIJADOS x{0}!",n),F.x,F.y-3,0,W.cyan);for(let e of un)vn.push({x:F.x,y:F.y,z:F.zs+1,vx:$(-20,20),vy:$(-25,-5),vz:30,target:e,mult:n});Pt(500,.25,"sawtooth",.05,1600)}un=[],Jn=!1}function Pu(){F.rollCd>0||ge!==Dt||(F.roll=.6,F.rollCd=2.5*(1-.2*ut(5)),ri(ne("\xA1TONEL!"),F.x,F.y-2.5,0,W.wht),Pt(400,.3,"sine",.05,1200))}Fi.addEventListener("pointerdown",n=>{Ep(),!rs&&!Dp&&jM.start();let[e,t]=nc(n);if(Fi.setPointerCapture(n.pointerId),ge===Dt&&Math.hypot(e-(D-_*7),t-_*7)<_*6){ge=Zn;return}if(ge===Dt&&Math.hypot(e-_*8,t-(ye-_*9))<_*6){Pu();return}if(ge!==Dt){qn={id:n.pointerId,x:e,y:t,lx:e,ly:t,moved:0};return}if(s1(e,t)){dc=n.pointerId,Xp(t);return}let i=performance.now();i-Mp<280&&Pu(),Mp=i,Cn={id:n.pointerId,x:e,y:t,sx:F.tx,sy:F.ty,still:0,lx:e,ly:t,t:i}});Fi.addEventListener("pointermove",n=>{if(qn&&n.pointerId===qn.id){let[s,r]=nc(n),a=r-qn.ly,o=s-qn.lx;qn.moved+=Math.abs(o)+Math.abs(a),ge===Fs&&ii===2&&(ia-=a),ge===Fs&&ii<=1&&qn.y<ye*.38&&(Au+=o*.01),qn.lx=s,qn.ly=r;return}if(dc===n.pointerId&&ge===Dt){Xp(nc(n)[1]);return}if(!Cn||n.pointerId!==Cn.id||ge!==Dt)return;let[e,t]=nc(n),i=r1();F.tx=nt(F.tx+(e-Cn.lx)*i,-Ae,Ae),F.ty=nt(F.ty+(t-Cn.ly)*i*.9,St,vt),Math.hypot(e-Cn.lx,t-Cn.ly)>3*kt&&(Cn.t=performance.now(),Jn&&Vu()),Cn.lx=e,Cn.ly=t});var Yp=n=>{if(qn&&n.pointerId===qn.id){let e=qn;if(qn=null,e.moved<12*kt){let t=a1(e.x,e.y);t&&qp(t)}return}dc===n.pointerId&&(dc=null),Cn&&n.pointerId===Cn.id&&(Cn=null,Jn&&Vu())};Fi.addEventListener("pointerup",Yp);Fi.addEventListener("pointercancel",Yp);setInterval(()=>{Cn&&ge===Dt&&!Jn&&performance.now()-Cn.t>350&&(Jn=!0,ja=0,Pt(900,.08,"sine",.04))},50);var Di={};addEventListener("keydown",n=>{Ep(),Di[n.key.toLowerCase()]=!0,n.key==="Escape"&&(ge===Dt?ge=Zn:ge===Zn&&(ge=Dt)),n.key==="Shift"&&Pu(),n.key===" "&&ge===Dt&&!Jn&&(Jn=!0,ja=0,n.preventDefault()),n.key==="Enter"&&ge===ca&&qp(yi?"next":"retry")});addEventListener("keyup",n=>{Di[n.key.toLowerCase()]=!1,n.key===" "&&Jn&&Vu()});setInterval(()=>{if(ge!==Dt)return;let n=.32;(Di.arrowleft||Di.a)&&(F.tx=nt(F.tx-n,-Ae,Ae)),(Di.arrowright||Di.d)&&(F.tx=nt(F.tx+n,-Ae,Ae)),Di.arrowup&&(F.ty=nt(F.ty-n*.8,St,vt)),Di.arrowdown&&(F.ty=nt(F.ty+n*.8,St,vt)),Di.w&&(F.tz=nt(F.tz+n,fr,eo)),Di.s&&(F.tz=nt(F.tz-n,fr,eo))},16);document.addEventListener("visibilitychange",()=>{document.hidden&&ge===Dt&&(ge=Zn)});window.__h3d={dbg:()=>({SUMUP:so,DENS:Ni,ARMOR:na,counter:Xt,t:He}),startLevel:jl,get state(){return ge},set t(n){He=n},finish:n=>Mi(n),objs:()=>Oe,setShip:(n,e)=>{F.tx=n,F.ty=e}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
