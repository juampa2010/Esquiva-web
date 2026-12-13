(()=>{var $h="160";var nm=0,ju=1,im=2;var Fd=1,sm=2,Xi=3,_s=0,sn=1,_n=2;var Pi=0,kr=1,Nn=2,ef=3,tf=4,rm=5,Zs=100,am=101,om=102,nf=103,sf=104,lm=200,cm=201,hm=202,um=203,sh=204,rh=205,fm=206,dm=207,pm=208,mm=209,gm=210,xm=211,ym=212,_m=213,vm=214,Mm=0,Em=1,Sm=2,Ko=3,bm=4,Tm=5,wm=6,Am=7,Bd=0,Rm=1,Cm=2,xs=0,Kh=1,Qh=2,jh=3,qa=4,Pm=5,eu=6;var zd=300,Wr=301,Xr=302,ah=303,oh=304,Ll=306,er=1e3,pi=1001,lh=1002,An=1003,rf=1004;var Ec=1005;var jn=1006,Im=1007;var Ca=1008;var ys=1009,Lm=1010,Dm=1011,tu=1012,Hd=1013,ms=1014,gs=1015,gi=1016,kd=1017,Gd=1018,Ks=1020,Nm=1021,mi=1023,Um=1024,Om=1025,Qs=1026,qr=1027,Fm=1028,Vd=1029,Bm=1030,Wd=1031,Xd=1033,Sc=33776,bc=33777,Tc=33778,wc=33779,af=35840,of=35841,lf=35842,cf=35843,qd=36196,hf=37492,uf=37496,ff=37808,df=37809,pf=37810,mf=37811,gf=37812,xf=37813,yf=37814,_f=37815,vf=37816,Mf=37817,Ef=37818,Sf=37819,bf=37820,Tf=37821,Ac=36492,wf=36494,Af=36495,zm=36283,Rf=36284,Cf=36285,Pf=36286;var Qo=2300,jo=2301,Rc=2302,If=2400,Lf=2401,Df=2402;var Yd=3e3,js=3001,Hm=3200,km=3201,Zd=0,Gm=1,ei="",Jt="srgb",Zi="srgb-linear",nu="display-p3",Dl="display-p3-linear",el="linear",wt="srgb",tl="rec709",nl="p3";var yr=7680;var Nf=519,Vm=512,Wm=513,Xm=514,Jd=515,qm=516,Ym=517,Zm=518,Jm=519,ch=35044,Nl=35048;var Uf="300 es",hh=1035,Yi=2e3,il=2001,vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Of=1234567,Ea=Math.PI/180,Pa=180/Math.PI;function Ii(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function Kt(n,e,t){return Math.max(e,Math.min(t,n))}function iu(n,e){return(n%e+e)%e}function $m(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Km(n,e,t){return n!==e?(t-n)/(e-n):0}function Sa(n,e,t){return(1-t)*n+t*e}function Qm(n,e,t,i){return Sa(n,e,1-Math.exp(-t*i))}function jm(n,e=1){return e-Math.abs(iu(n,e*2)-e)}function e0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function t0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function n0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function i0(n,e){return n+Math.random()*(e-n)}function s0(n){return n*(.5-Math.random())}function r0(n){n!==void 0&&(Of=n);let e=Of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function a0(n){return n*Ea}function o0(n){return n*Pa}function uh(n){return(n&n-1)===0&&n!==0}function l0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function sl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function c0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+i)/2),f=a((e+i)/2),c=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*c,l*u,o*h);break;case"YZY":n.set(l*u,o*f,l*c,o*h);break;case"ZXZ":n.set(l*c,l*u,o*f,o*h);break;case"XZX":n.set(o*f,l*g,l*p,o*h);break;case"YXY":n.set(l*p,o*f,l*g,o*h);break;case"ZYZ":n.set(l*g,l*p,o*f,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ci(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Tt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ya={DEG2RAD:Ea,RAD2DEG:Pa,generateUUID:Ii,clamp:Kt,euclideanModulo:iu,mapLinear:$m,inverseLerp:Km,lerp:Sa,damp:Qm,pingpong:jm,smoothstep:e0,smootherstep:t0,randInt:n0,randFloat:i0,randFloatSpread:s0,seededRandom:r0,degToRad:a0,radToDeg:o0,isPowerOfTwo:uh,ceilPowerOfTwo:l0,floorPowerOfTwo:sl,setQuaternionFromProperEuler:c0,normalize:Tt,denormalize:Ci},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class n{constructor(e,t,i,s,r,a,o,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h)}set(e,t,i,s,r,a,o,l,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],f=i[4],c=i[7],u=i[2],p=i[5],g=i[8],x=s[0],m=s[3],d=s[6],v=s[1],y=s[4],b=s[7],C=s[2],A=s[5],R=s[8];return r[0]=a*x+o*v+l*C,r[3]=a*m+o*y+l*A,r[6]=a*d+o*b+l*R,r[1]=h*x+f*v+c*C,r[4]=h*m+f*y+c*A,r[7]=h*d+f*b+c*R,r[2]=u*x+p*v+g*C,r[5]=u*m+p*y+g*A,r[8]=u*d+p*b+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-i*r*f+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],c=f*a-o*h,u=o*l-f*r,p=h*r-a*l,g=t*c+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=c*x,e[1]=(s*h-f*i)*x,e[2]=(o*i-s*a)*x,e[3]=u*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-h*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Cc.makeScale(e,t)),this}rotate(e){return this.premultiply(Cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cc=new lt;function $d(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function rl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h0(){let n=rl("canvas");return n.style.display="block",n}var Ff={};function ba(n){n in Ff||(Ff[n]=!0,console.warn(n))}var Bf=new lt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zf=new lt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_o={[Zi]:{transfer:el,primaries:tl,toReference:n=>n,fromReference:n=>n},[Jt]:{transfer:wt,primaries:tl,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Dl]:{transfer:el,primaries:nl,toReference:n=>n.applyMatrix3(zf),fromReference:n=>n.applyMatrix3(Bf)},[nu]:{transfer:wt,primaries:nl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(zf),fromReference:n=>n.applyMatrix3(Bf).convertLinearToSRGB()}},u0=new Set([Zi,Dl]),Et={enabled:!0,_workingColorSpace:Zi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!u0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=_o[e].toReference,s=_o[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return _o[n].primaries},getTransfer:function(n){return n===ei?el:_o[n].transfer}};function Gr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,al=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_r===void 0&&(_r=rl("canvas")),_r.width=e.width,_r.height=e.height;let i=_r.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=_r}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=rl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gr(t[i]/255)*255):t[i]=Gr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f0=0,ol=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Ii(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ic(s[a].image)):r.push(Ic(s[a]))}else r=Ic(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ic(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var d0=0,ti=class n extends vs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=pi,s=pi,r=jn,a=Ca,o=mi,l=ys,h=n.DEFAULT_ANISOTROPY,f=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Ii(),this.name="",this.source=new ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(ba("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===js?Jt:ei),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case lh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case lh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ba("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Jt?js:Yd}set encoding(e){ba("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===js?Jt:ei}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=zd;ti.DEFAULT_ANISOTROPY=1;var Ot=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],f=l[4],c=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(c-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(c+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(h+1)/2,b=(p+1)/2,C=(d+1)/2,A=(f+u)/4,R=(c+x)/4,z=(g+m)/4;return y>b&&y>C?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=R/i):b>C?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=A/s,r=z/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=R/r,s=z/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(c-x)*(c-x)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(c-x)/v,this.z=(u-f)/v,this.w=Math.acos((h+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fh=class extends vs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(ba("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===js?Jt:ei),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new ti(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ol(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends fh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ll=class extends ti{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dh=class extends ti{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],h=i[s+1],f=i[s+2],c=i[s+3],u=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=f,e[t+3]=c;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(c!==x||l!==u||h!==p||f!==g){let m=1-o,d=l*u+h*p+f*g+c*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let C=Math.sqrt(y),A=Math.atan2(C,d*v);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}let b=o*v;if(l=l*m+u*b,h=h*m+p*b,f=f*m+g*b,c=c*m+x*b,m===1-o){let C=1/Math.sqrt(l*l+h*h+f*f+c*c);l*=C,h*=C,f*=C,c*=C}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],f=i[s+3],c=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+f*c+l*p-h*u,e[t+1]=l*g+f*u+h*c-o*p,e[t+2]=h*g+f*p+o*u-l*c,e[t+3]=f*g-o*c-l*u-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),f=o(s/2),c=o(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*f*c+h*p*g,this._y=h*p*c-u*f*g,this._z=h*f*g+u*p*c,this._w=h*f*c-u*p*g;break;case"YXZ":this._x=u*f*c+h*p*g,this._y=h*p*c-u*f*g,this._z=h*f*g-u*p*c,this._w=h*f*c+u*p*g;break;case"ZXY":this._x=u*f*c-h*p*g,this._y=h*p*c+u*f*g,this._z=h*f*g+u*p*c,this._w=h*f*c-u*p*g;break;case"ZYX":this._x=u*f*c-h*p*g,this._y=h*p*c+u*f*g,this._z=h*f*g-u*p*c,this._w=h*f*c+u*p*g;break;case"YZX":this._x=u*f*c+h*p*g,this._y=h*p*c+u*f*g,this._z=h*f*g-u*p*c,this._w=h*f*c-u*p*g;break;case"XZY":this._x=u*f*c-h*p*g,this._y=h*p*c-u*f*g,this._z=h*f*g+u*p*c,this._w=h*f*c+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],f=t[6],c=t[10],u=i+o+c;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(i>o&&i>c){let p=2*Math.sqrt(1+i-o-c);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>c){let p=2*Math.sqrt(1+o-i-c);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+c-i-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,f=t._w;return this._x=i*f+a*o+s*h-r*l,this._y=s*f+a*l+r*o-i*h,this._z=r*f+a*h+i*l-s*o,this._w=a*f-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),f=Math.atan2(h,o),c=Math.sin((1-t)*f)/h,u=Math.sin(t*f)/h;return this._w=a*c+this._w*u,this._x=i*c+this._x*u,this._y=s*c+this._y*u,this._z=r*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),f=2*(o*t-r*s),c=2*(r*i-a*t);return this.x=t+l*h+a*c-o*f,this.y=i+l*f+o*h-r*c,this.z=s+l*c+r*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new P,Hf=new Ms,tr=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vo.copy(i.boundingBox)),vo.applyMatrix4(e.matrixWorld),this.union(vo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),Mo.subVectors(this.max,pa),vr.subVectors(e.a,pa),Mr.subVectors(e.b,pa),Er.subVectors(e.c,pa),hs.subVectors(Mr,vr),us.subVectors(Er,Mr),Vs.subVectors(vr,Er);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Vs.z,Vs.y,hs.z,0,-hs.x,us.z,0,-us.x,Vs.z,0,-Vs.x,-hs.y,hs.x,0,-us.y,us.x,0,-Vs.y,Vs.x,0];return!Dc(t,vr,Mr,Er,Mo)||(t=[1,0,0,0,1,0,0,0,1],!Dc(t,vr,Mr,Er,Mo))?!1:(Eo.crossVectors(hs,us),t=[Eo.x,Eo.y,Eo.z],Dc(t,vr,Mr,Er,Mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Hi=[new P,new P,new P,new P,new P,new P,new P,new P],ui=new P,vo=new tr,vr=new P,Mr=new P,Er=new P,hs=new P,us=new P,Vs=new P,pa=new P,Mo=new P,Eo=new P,Ws=new P;function Dc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ws.fromArray(n,r);let o=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=e.dot(Ws),h=t.dot(Ws),f=i.dot(Ws);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var p0=new tr,ma=new P,Nc=new P,nr=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):p0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(Nc)),this.expandByPoint(ma.copy(e.center).sub(Nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ki=new P,Uc=new P,So=new P,fs=new P,Oc=new P,bo=new P,Fc=new P,Ia=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Uc.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(Uc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(So),o=fs.dot(this.direction),l=-fs.dot(So),h=fs.lengthSq(),f=Math.abs(1-a*a),c,u,p,g;if(f>0)if(c=a*l-o,u=a*o-l,g=r*f,c>=0)if(u>=-g)if(u<=g){let x=1/f;c*=x,u*=x,p=c*(c+a*u+2*o)+u*(a*c+u+2*l)+h}else u=r,c=Math.max(0,-(a*u+o)),p=-c*c+u*(u+2*l)+h;else u=-r,c=Math.max(0,-(a*u+o)),p=-c*c+u*(u+2*l)+h;else u<=-g?(c=Math.max(0,-(-a*r+o)),u=c>0?-r:Math.min(Math.max(-r,-l),r),p=-c*c+u*(u+2*l)+h):u<=g?(c=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+h):(c=Math.max(0,-(a*r+o)),u=c>0?r:Math.min(Math.max(-r,-l),r),p=-c*c+u*(u+2*l)+h);else u=a>0?-r:r,c=Math.max(0,-(a*u+o)),p=-c*c+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Uc).addScaledVector(So,u),p}intersectSphere(e,t){ki.subVectors(e.center,this.origin);let i=ki.dot(this.direction),s=ki.dot(ki)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,h=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(e.min.z-u.z)*c,l=(e.max.z-u.z)*c):(o=(e.max.z-u.z)*c,l=(e.min.z-u.z)*c),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,i,s,r){Oc.subVectors(t,e),bo.subVectors(i,e),Fc.crossVectors(Oc,bo);let a=this.direction.dot(Fc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fs.subVectors(this.origin,e);let l=o*this.direction.dot(bo.crossVectors(fs,bo));if(l<0)return null;let h=o*this.direction.dot(Oc.cross(fs));if(h<0||l+h>a)return null;let f=-o*fs.dot(Fc);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class n{constructor(e,t,i,s,r,a,o,l,h,f,c,u,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h,f,c,u,p,g,x,m)}set(e,t,i,s,r,a,o,l,h,f,c,u,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=h,d[6]=f,d[10]=c,d[14]=u,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),f=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*c,g=o*f,x=o*c;t[0]=l*f,t[4]=-l*c,t[8]=h,t[1]=p+g*h,t[5]=u-x*h,t[9]=-o*l,t[2]=x-u*h,t[6]=g+p*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*c,g=h*f,x=h*c;t[0]=u+x*o,t[4]=g*o-p,t[8]=a*h,t[1]=a*c,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*c,g=h*f,x=h*c;t[0]=u-x*o,t[4]=-a*c,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=x-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*c,g=o*f,x=o*c;t[0]=l*f,t[4]=g*h-p,t[8]=u*h+x,t[1]=l*c,t[5]=x*h+u,t[9]=p*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*h,g=o*l,x=o*h;t[0]=l*f,t[4]=x-u*c,t[8]=g*c+p,t[1]=c,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=p*c+g,t[10]=u-x*c}else if(e.order==="XZY"){let u=a*l,p=a*h,g=o*l,x=o*h;t[0]=l*f,t[4]=-c,t[8]=h*f,t[1]=u*c+x,t[5]=a*f,t[9]=p*c-g,t[2]=g*c-p,t[6]=o*f,t[10]=x*c+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m0,e,g0)}lookAt(e,t,i){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ds.crossVectors(i,Hn),ds.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ds.crossVectors(i,Hn)),ds.normalize(),To.crossVectors(Hn,ds),s[0]=ds.x,s[4]=To.x,s[8]=Hn.x,s[1]=ds.y,s[5]=To.y,s[9]=Hn.y,s[2]=ds.z,s[6]=To.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],f=i[1],c=i[5],u=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],v=i[3],y=i[7],b=i[11],C=i[15],A=s[0],R=s[4],z=s[8],M=s[12],S=s[1],U=s[5],H=s[9],Z=s[13],I=s[2],B=s[6],G=s[10],K=s[14],j=s[3],Q=s[7],ce=s[11],le=s[15];return r[0]=a*A+o*S+l*I+h*j,r[4]=a*R+o*U+l*B+h*Q,r[8]=a*z+o*H+l*G+h*ce,r[12]=a*M+o*Z+l*K+h*le,r[1]=f*A+c*S+u*I+p*j,r[5]=f*R+c*U+u*B+p*Q,r[9]=f*z+c*H+u*G+p*ce,r[13]=f*M+c*Z+u*K+p*le,r[2]=g*A+x*S+m*I+d*j,r[6]=g*R+x*U+m*B+d*Q,r[10]=g*z+x*H+m*G+d*ce,r[14]=g*M+x*Z+m*K+d*le,r[3]=v*A+y*S+b*I+C*j,r[7]=v*R+y*U+b*B+C*Q,r[11]=v*z+y*H+b*G+C*ce,r[15]=v*M+y*Z+b*K+C*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],f=e[2],c=e[6],u=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*c-s*h*c-r*o*u+i*h*u+s*o*p-i*l*p)+x*(+t*l*p-t*h*u+r*a*u-s*a*p+s*h*f-r*l*f)+m*(+t*h*c-t*o*p-r*a*c+i*a*p+r*o*f-i*h*f)+d*(-s*o*f-t*l*c+t*o*u+s*a*c-i*a*u+i*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],c=e[9],u=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=c*m*h-x*u*h+x*l*p-o*m*p-c*l*d+o*u*d,y=g*u*h-f*m*h-g*l*p+a*m*p+f*l*d-a*u*d,b=f*x*h-g*c*h+g*o*p-a*x*p-f*o*d+a*c*d,C=g*c*l-f*x*l-g*o*u+a*x*u+f*o*m-a*c*m,A=t*v+i*y+s*b+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=v*R,e[1]=(x*u*r-c*m*r-x*s*p+i*m*p+c*s*d-i*u*d)*R,e[2]=(o*m*r-x*l*r+x*s*h-i*m*h-o*s*d+i*l*d)*R,e[3]=(c*l*r-o*u*r-c*s*h+i*u*h+o*s*p-i*l*p)*R,e[4]=y*R,e[5]=(f*m*r-g*u*r+g*s*p-t*m*p-f*s*d+t*u*d)*R,e[6]=(g*l*r-a*m*r-g*s*h+t*m*h+a*s*d-t*l*d)*R,e[7]=(a*u*r-f*l*r+f*s*h-t*u*h-a*s*p+t*l*p)*R,e[8]=b*R,e[9]=(g*c*r-f*x*r-g*i*p+t*x*p+f*i*d-t*c*d)*R,e[10]=(a*x*r-g*o*r+g*i*h-t*x*h-a*i*d+t*o*d)*R,e[11]=(f*o*r-a*c*r-f*i*h+t*c*h+a*i*p-t*o*p)*R,e[12]=C*R,e[13]=(f*x*s-g*c*s+g*i*u-t*x*u-f*i*m+t*c*m)*R,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*m-t*o*m)*R,e[15]=(a*c*s-f*o*s+f*i*l-t*c*l-a*i*u+t*o*u)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,f=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,f*o+i,f*l-s*a,0,h*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,f=a+a,c=o+o,u=r*h,p=r*f,g=r*c,x=a*f,m=a*c,d=o*c,v=l*h,y=l*f,b=l*c,C=i.x,A=i.y,R=i.z;return s[0]=(1-(x+d))*C,s[1]=(p+b)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(p-b)*A,s[5]=(1-(u+d))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+y)*R,s[9]=(m-v)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Sr.set(s[0],s[1],s[2]).length(),a=Sr.set(s[4],s[5],s[6]).length(),o=Sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fi.copy(this);let h=1/r,f=1/a,c=1/o;return fi.elements[0]*=h,fi.elements[1]*=h,fi.elements[2]*=h,fi.elements[4]*=f,fi.elements[5]*=f,fi.elements[6]*=f,fi.elements[8]*=c,fi.elements[9]*=c,fi.elements[10]*=c,t.setFromRotationMatrix(fi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Yi){let l=this.elements,h=2*r/(t-e),f=2*r/(i-s),c=(t+e)/(t-e),u=(i+s)/(i-s),p,g;if(o===Yi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===il)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Yi){let l=this.elements,h=1/(t-e),f=1/(i-s),c=1/(a-r),u=(t+e)*h,p=(i+s)*f,g,x;if(o===Yi)g=(a+r)*c,x=-2*c;else if(o===il)g=r*c,x=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Sr=new P,fi=new kt,m0=new P(0,0,0),g0=new P(1,1,1),ds=new P,To=new P,Hn=new P,kf=new kt,Gf=new Ms,cl=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],f=s[9],c=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cl.DEFAULT_ORDER="XYZ";var hl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x0=0,Vf=new P,br=new Ms,Gi=new kt,wo=new P,ga=new P,y0=new P,_0=new Ms,Wf=new P(1,0,0),Xf=new P(0,1,0),qf=new P(0,0,1),v0={type:"added"},M0={type:"removed"},rn=class n extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new cl,i=new Ms,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new lt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(Xf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Vf.copy(e).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(Xf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wo.copy(e):wo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(ga,wo,this.up):Gi.lookAt(wo,ga,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Gi),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(v0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,_0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let c=l[h];r(e.shapes,c)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),f=a(e.images),c=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),c.length>0&&(i.shapes=c),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};rn.DEFAULT_UP=new P(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new P,Vi=new P,Bc=new P,Wi=new P,Tr=new P,wr=new P,Yf=new P,zc=new P,Hc=new P,kc=new P,Ao=!1,$s=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){di.subVectors(s,t),Vi.subVectors(i,t),Bc.subVectors(e,t);let a=di.dot(di),o=di.dot(Vi),l=di.dot(Bc),h=Vi.dot(Vi),f=Vi.dot(Bc),c=a*h-o*o;if(c===0)return r.set(0,0,0),null;let u=1/c,p=(h*l-o*f)*u,g=(a*f-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getUV(e,t,i,s,r,a,o,l){return Ao===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ao=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static isFrontFacing(e,t,i,s){return di.subVectors(i,t),Vi.subVectors(e,t),di.cross(Vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),di.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Ao===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ao=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Tr.subVectors(s,i),wr.subVectors(r,i),zc.subVectors(e,i);let l=Tr.dot(zc),h=wr.dot(zc);if(l<=0&&h<=0)return t.copy(i);Hc.subVectors(e,s);let f=Tr.dot(Hc),c=wr.dot(Hc);if(f>=0&&c<=f)return t.copy(s);let u=l*c-f*h;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(Tr,a);kc.subVectors(e,r);let p=Tr.dot(kc),g=wr.dot(kc);if(g>=0&&p<=g)return t.copy(r);let x=p*h-l*g;if(x<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(wr,o);let m=f*g-p*c;if(m<=0&&c-f>=0&&p-g>=0)return Yf.subVectors(r,s),o=(c-f)/(c-f+(p-g)),t.copy(s).addScaledVector(Yf,o);let d=1/(m+x+u);return a=x*d,o=u*d,t.copy(i).addScaledVector(Tr,a).addScaledVector(wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function Gc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Et.workingColorSpace){if(e=iu(e,1),t=Kt(t,0,1),i=Kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Gc(a,r,e+1/3),this.g=Gc(a,r,e),this.b=Gc(a,r,e-1/3)}return Et.toWorkingColorSpace(this,s),this}setStyle(e,t=Jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=Kd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}copyLinearToSRGB(e){return this.r=Pc(e.r),this.g=Pc(e.g),this.b=Pc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return Et.fromWorkingColorSpace(xn.copy(this),e),Math.round(Kt(xn.r*255,0,255))*65536+Math.round(Kt(xn.g*255,0,255))*256+Math.round(Kt(xn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.fromWorkingColorSpace(xn.copy(this),t);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,f=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=f<=.5?c/(a+o):c/(2-a-o),a){case i:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-i)/c+2;break;case r:l=(i-s)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=Et.workingColorSpace){return Et.fromWorkingColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Jt){Et.fromWorkingColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,s=xn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL(Ro);let i=Sa(ps.h,Ro.h,t),s=Sa(ps.s,Ro.s,t),r=Sa(ps.l,Ro.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new De;De.NAMES=Kd;var E0=0,Li=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=kr,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==kr&&(i.blending=this.blending),this.side!==_s&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sh&&(i.blendSrc=this.blendSrc),this.blendDst!==rh&&(i.blendDst=this.blendDst),this.blendEquation!==Zs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ko&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==yr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==yr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ht=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Zt=new P,Co=new oe,Pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ch,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=gs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ch&&(e.usage=this.usage),e}};var ul=class extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fl=class extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var S0=0,Qn=new kt,Vc=new rn,Ar=new P,kn=new tr,xa=new tr,nn=new P,Lt=class n extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($d(e)?fl:ul)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return Vc.lookAt(e),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ct(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(kn.min,xa.min),kn.expandByPoint(nn),nn.addVectors(kn.max,xa.max),kn.expandByPoint(nn)):(kn.expandByPoint(xa.min),kn.expandByPoint(xa.max))}kn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)nn.fromBufferAttribute(o,h),l&&(Ar.fromBufferAttribute(e,h),nn.add(Ar)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,h=[],f=[];for(let S=0;S<o;S++)h[S]=new P,f[S]=new P;let c=new P,u=new P,p=new P,g=new oe,x=new oe,m=new oe,d=new P,v=new P;function y(S,U,H){c.fromArray(s,S*3),u.fromArray(s,U*3),p.fromArray(s,H*3),g.fromArray(a,S*2),x.fromArray(a,U*2),m.fromArray(a,H*2),u.sub(c),p.sub(c),x.sub(g),m.sub(g);let Z=1/(x.x*m.y-m.x*x.y);isFinite(Z)&&(d.copy(u).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(Z),v.copy(p).multiplyScalar(x.x).addScaledVector(u,-m.x).multiplyScalar(Z),h[S].add(d),h[U].add(d),h[H].add(d),f[S].add(v),f[U].add(v),f[H].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let S=0,U=b.length;S<U;++S){let H=b[S],Z=H.start,I=H.count;for(let B=Z,G=Z+I;B<G;B+=3)y(i[B+0],i[B+1],i[B+2])}let C=new P,A=new P,R=new P,z=new P;function M(S){R.fromArray(r,S*3),z.copy(R);let U=h[S];C.copy(U),C.sub(R.multiplyScalar(R.dot(U))).normalize(),A.crossVectors(z,U);let Z=A.dot(f[S])<0?-1:1;l[S*4]=C.x,l[S*4+1]=C.y,l[S*4+2]=C.z,l[S*4+3]=Z}for(let S=0,U=b.length;S<U;++S){let H=b[S],Z=H.start,I=H.count;for(let B=Z,G=Z+I;B<G;B+=3)M(i[B+0]),M(i[B+1]),M(i[B+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,h=new P,f=new P,c=new P;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),f.subVectors(a,r),c.subVectors(s,r),f.cross(c),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),o.add(f),l.add(f),h.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),c.subVectors(s,r),f.cross(c),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){let h=o.array,f=o.itemSize,c=o.normalized,u=new h.constructor(l.length*f),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*f;for(let d=0;d<f;d++)u[g++]=h[p++]}return new Pt(u,f,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let f=0,c=h.length;f<c;f++){let u=h[f],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let c=0,u=h.length;c<u;c++){let p=h[c];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let r=e.morphAttributes;for(let h in r){let f=[],c=r[h];for(let u=0,p=c.length;u<p;u++)f.push(c[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zf=new kt,Xs=new Ia,Po=new nr,Jf=new P,Rr=new P,Cr=new P,Pr=new P,Wc=new P,Io=new P,Lo=new oe,Do=new oe,No=new oe,$f=new P,Kf=new P,Qf=new P,Uo=new P,Oo=new P,te=class extends rn{constructor(e=new Lt,t=new ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Io.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let f=o[l],c=r[l];f!==0&&(Wc.fromBufferAttribute(c,e),a?Io.addScaledVector(Wc,f):Io.addScaledVector(Wc.sub(t),f))}t.add(Io)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(r),Xs.copy(e.ray).recast(e.near),!(Po.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Po,Jf)===null||Xs.origin.distanceToSquared(Jf)>(e.far-e.near)**2))&&(Zf.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(Zf),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,c=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,C=y;b<C;b+=3){let A=o.getX(b),R=o.getX(b+1),z=o.getX(b+2);s=Fo(this,d,e,i,h,f,c,A,R,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);s=Fo(this,a,e,i,h,f,c,v,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,C=y;b<C;b+=3){let A=b,R=b+1,z=b+2;s=Fo(this,d,e,i,h,f,c,A,R,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=m,y=m+1,b=m+2;s=Fo(this,a,e,i,h,f,c,v,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function b0(n,e,t,i,s,r,a,o){let l;if(e.side===sn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===_s,o),l===null)return null;Oo.copy(o),Oo.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Oo);return h<t.near||h>t.far?null:{distance:h,point:Oo.clone(),object:n}}function Fo(n,e,t,i,s,r,a,o,l,h){n.getVertexPosition(o,Rr),n.getVertexPosition(l,Cr),n.getVertexPosition(h,Pr);let f=b0(n,e,t,i,Rr,Cr,Pr,Uo);if(f){s&&(Lo.fromBufferAttribute(s,o),Do.fromBufferAttribute(s,l),No.fromBufferAttribute(s,h),f.uv=$s.getInterpolation(Uo,Rr,Cr,Pr,Lo,Do,No,new oe)),r&&(Lo.fromBufferAttribute(r,o),Do.fromBufferAttribute(r,l),No.fromBufferAttribute(r,h),f.uv1=$s.getInterpolation(Uo,Rr,Cr,Pr,Lo,Do,No,new oe),f.uv2=f.uv1),a&&($f.fromBufferAttribute(a,o),Kf.fromBufferAttribute(a,l),Qf.fromBufferAttribute(a,h),f.normal=$s.getInterpolation(Uo,Rr,Cr,Pr,$f,Kf,Qf,new P),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new P,materialIndex:0};$s.getNormal(Rr,Cr,Pr,c.normal),f.face=c}return f}var Cn=class n extends Lt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],f=[],c=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(c,2));function g(x,m,d,v,y,b,C,A,R,z,M){let S=b/R,U=C/z,H=b/2,Z=C/2,I=A/2,B=R+1,G=z+1,K=0,j=0,Q=new P;for(let ce=0;ce<G;ce++){let le=ce*U-Z;for(let Se=0;Se<B;Se++){let $=Se*S-H;Q[x]=$*v,Q[m]=le*y,Q[d]=I,h.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[d]=A>0?1:-1,f.push(Q.x,Q.y,Q.z),c.push(Se/R),c.push(1-ce/z),K+=1}}for(let ce=0;ce<z;ce++)for(let le=0;le<R;le++){let Se=u+le+B*ce,$=u+le+B*(ce+1),he=u+(le+1)+B*(ce+1),Re=u+(le+1)+B*ce;l.push(Se,$,Re),l.push($,he,Re),j+=6}o.addGroup(p,j,M),p+=j,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=Yr(n[t]);for(let s in i)e[s]=i[s]}return e}function T0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qd(n){return n.getRenderTarget()===null?n.outputColorSpace:Et.workingColorSpace}var ws={clone:Yr,merge:wn},w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=T0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},dl=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yn=class extends dl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ea*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ir=-90,Lr=1,ph=class extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Ir,Lr,e,t);s.layers=this.layers,this.add(s);let r=new yn(Ir,Lr,e,t);r.layers=this.layers,this.add(r);let a=new yn(Ir,Lr,e,t);a.layers=this.layers,this.add(a);let o=new yn(Ir,Lr,e,t);o.layers=this.layers,this.add(o);let l=new yn(Ir,Lr,e,t);l.layers=this.layers,this.add(l);let h=new yn(Ir,Lr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,f]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(c,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},pl=class extends ti{constructor(e,t,i,s,r,a,o,l,h,f){e=e!==void 0?e:[],t=t!==void 0?t:Wr,super(e,t,i,s,r,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mh=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(ba("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===js?Jt:ei),this.texture=new pl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Pi});r.uniforms.tEquirect.value=t;let a=new te(s,r),o=t.minFilter;return t.minFilter===Ca&&(t.minFilter=jn),new ph(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Xc=new P,R0=new P,C0=new lt,qi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xc.subVectors(i,t).cross(R0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Xc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||C0.getNormalMatrix(e),s=this.coplanarPoint(Xc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qs=new nr,Bo=new P,La=class{constructor(e=new qi,t=new qi,i=new qi,s=new qi,r=new qi,a=new qi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],f=s[5],c=s[6],u=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],v=s[13],y=s[14],b=s[15];if(i[0].setComponents(l-r,u-h,m-p,b-d).normalize(),i[1].setComponents(l+r,u+h,m+p,b+d).normalize(),i[2].setComponents(l+a,u+f,m+g,b+v).normalize(),i[3].setComponents(l-a,u-f,m-g,b-v).normalize(),i[4].setComponents(l-o,u-c,m-x,b-y).normalize(),t===Yi)i[5].setComponents(l+o,u+c,m+x,b+y).normalize();else if(t===il)i[5].setComponents(o,c,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){return qs.center.set(0,0,0),qs.radius=.7071067811865476,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Bo.x=s.normal.x>0?e.max.x:e.min.x,Bo.y=s.normal.y>0?e.max.y:e.min.y,Bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jd(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function P0(n,e){let t=e.isWebGL2,i=new WeakMap;function s(h,f){let c=h.array,u=h.usage,p=c.byteLength,g=n.createBuffer();n.bindBuffer(f,g),n.bufferData(f,c,u),h.onUploadCallback();let x;if(c instanceof Float32Array)x=n.FLOAT;else if(c instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=n.SHORT;else if(c instanceof Uint32Array)x=n.UNSIGNED_INT;else if(c instanceof Int32Array)x=n.INT;else if(c instanceof Int8Array)x=n.BYTE;else if(c instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:h.version,size:p}}function r(h,f,c){let u=f.array,p=f._updateRange,g=f.updateRanges;if(n.bindBuffer(c,h),p.count===-1&&g.length===0&&n.bufferSubData(c,0,u),g.length!==0){for(let x=0,m=g.length;x<m;x++){let d=g[x];t?n.bufferSubData(c,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count):n.bufferSubData(c,d.start*u.BYTES_PER_ELEMENT,u.subarray(d.start,d.start+d.count))}f.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(c,p.offset*u.BYTES_PER_ELEMENT,u,p.offset,p.count):n.bufferSubData(c,p.offset*u.BYTES_PER_ELEMENT,u.subarray(p.offset,p.offset+p.count)),p.count=-1),f.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=i.get(h);f&&(n.deleteBuffer(f.buffer),i.delete(h))}function l(h,f){if(h.isGLBufferAttribute){let u=i.get(h);(!u||u.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);if(c===void 0)i.set(h,s(h,f));else if(c.version<h.version){if(c.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,h,f),c.version=h.version}}return{get:a,remove:o,update:l}}var Es=class n extends Lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,f=l+1,c=e/o,u=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<f;d++){let v=d*u-a;for(let y=0;y<h;y++){let b=y*c-r;g.push(b,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let y=v+h*d,b=v+h*(d+1),C=v+1+h*(d+1),A=v+1+h*d;p.push(y,b,A),p.push(b,C,A)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,B0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,tg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`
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
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Pg=`struct PhysicalMaterial {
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
}`,Ig=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Fg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xg=`#ifdef USE_MORPHNORMALS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mx=`float getShadowMask() {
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
}`,gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ix=`uniform sampler2D t2D;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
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
}`,Fx=`#if DEPTH_PACKING == 3200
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
}`,Bx=`#define DISTANCE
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
}`,zx=`#define DISTANCE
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`uniform float scale;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#define LAMBERT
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
}`,Yx=`#define LAMBERT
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
}`,Zx=`#define MATCAP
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
}`,Jx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,Kx=`#define NORMAL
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
}`,Qx=`#define PHONG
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
}`,jx=`#define PHONG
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
}`,ey=`#define STANDARD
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
}`,ty=`#define STANDARD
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
}`,ny=`#define TOON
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
}`,iy=`#define TOON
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
}`,sy=`uniform float size;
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
}`,ry=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,oy=`uniform vec3 color;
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
}`,ly=`uniform float rotation;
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
}`,cy=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:I0,alphahash_pars_fragment:L0,alphamap_fragment:D0,alphamap_pars_fragment:N0,alphatest_fragment:U0,alphatest_pars_fragment:O0,aomap_fragment:F0,aomap_pars_fragment:B0,batching_pars_vertex:z0,batching_vertex:H0,begin_vertex:k0,beginnormal_vertex:G0,bsdfs:V0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:J0,color_fragment:$0,color_pars_fragment:K0,color_pars_vertex:Q0,color_vertex:j0,common:eg,cube_uv_reflection_fragment:tg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:ag,colorspace_fragment:og,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:fg,envmap_physical_pars_fragment:bg,envmap_vertex:dg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:xg,gradientmap_pars_fragment:yg,lightmap_fragment:_g,lightmap_pars_fragment:vg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Eg,lights_pars_begin:Sg,lights_toon_fragment:Tg,lights_toon_pars_fragment:wg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Rg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Pg,lights_fragment_begin:Ig,lights_fragment_maps:Lg,lights_fragment_end:Dg,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Fg,map_fragment:Bg,map_pars_fragment:zg,map_particle_fragment:Hg,map_particle_pars_fragment:kg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Vg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:qg,morphtarget_vertex:Yg,normal_fragment_begin:Zg,normal_fragment_maps:Jg,normal_pars_fragment:$g,normal_pars_vertex:Kg,normal_vertex:Qg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:ex,clearcoat_normal_fragment_maps:tx,clearcoat_pars_fragment:nx,iridescence_pars_fragment:ix,opaque_fragment:sx,packing:rx,premultiplied_alpha_fragment:ax,project_vertex:ox,dithering_fragment:lx,dithering_pars_fragment:cx,roughnessmap_fragment:hx,roughnessmap_pars_fragment:ux,shadowmap_pars_fragment:fx,shadowmap_pars_vertex:dx,shadowmap_vertex:px,shadowmask_pars_fragment:mx,skinbase_vertex:gx,skinning_pars_vertex:xx,skinning_vertex:yx,skinnormal_vertex:_x,specularmap_fragment:vx,specularmap_pars_fragment:Mx,tonemapping_fragment:Ex,tonemapping_pars_fragment:Sx,transmission_fragment:bx,transmission_pars_fragment:Tx,uv_pars_fragment:wx,uv_pars_vertex:Ax,uv_vertex:Rx,worldpos_vertex:Cx,background_vert:Px,background_frag:Ix,backgroundCube_vert:Lx,backgroundCube_frag:Dx,cube_vert:Nx,cube_frag:Ux,depth_vert:Ox,depth_frag:Fx,distanceRGBA_vert:Bx,distanceRGBA_frag:zx,equirect_vert:Hx,equirect_frag:kx,linedashed_vert:Gx,linedashed_frag:Vx,meshbasic_vert:Wx,meshbasic_frag:Xx,meshlambert_vert:qx,meshlambert_frag:Yx,meshmatcap_vert:Zx,meshmatcap_frag:Jx,meshnormal_vert:$x,meshnormal_frag:Kx,meshphong_vert:Qx,meshphong_frag:jx,meshphysical_vert:ey,meshphysical_frag:ty,meshtoon_vert:ny,meshtoon_frag:iy,points_vert:sy,points_frag:ry,shadow_vert:ay,shadow_frag:oy,sprite_vert:ly,sprite_frag:cy},Me={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ri={basic:{uniforms:wn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:wn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new De(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:wn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:wn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:wn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new De(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:wn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:wn([Me.points,Me.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:wn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:wn([Me.common,Me.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:wn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:wn([Me.sprite,Me.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:wn([Me.common,Me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:wn([Me.lights,Me.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Ri.physical={uniforms:wn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var zo={r:0,b:0,g:0};function hy(n,e,t,i,s,r,a){let o=new De(0),l=r===!0?0:1,h,f,c=null,u=0,p=null;function g(m,d){let v=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?t:e).get(y)),y===null?x(o,l):y&&y.isColor&&(x(y,1),v=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Ll)?(f===void 0&&(f=new te(new Cn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Yr(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,f.material.toneMapped=Et.getTransfer(y.colorSpace)!==wt,(c!==y||u!==y.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,c=y,u=y.version,p=n.toneMapping),f.layers.enableAll(),m.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new te(new Es(2,2),new $t({name:"BackgroundMaterial",uniforms:Yr(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=Et.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||u!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,c=y,u=y.version,p=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function x(m,d){m.getRGB(zo,Qd(n)),i.buffers.color.setClear(zo.r,zo.g,zo.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(m,d=1){o.set(m),l=d,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:g}}function uy(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),h=l,f=!1;function c(I,B,G,K,j){let Q=!1;if(a){let ce=x(K,G,B);h!==ce&&(h=ce,p(h.object)),Q=d(I,K,G,j),Q&&v(I,K,G,j)}else{let ce=B.wireframe===!0;(h.geometry!==K.id||h.program!==G.id||h.wireframe!==ce)&&(h.geometry=K.id,h.program=G.id,h.wireframe=ce,Q=!0)}j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(Q||f)&&(f=!1,z(I,B,G,K),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(I){return i.isWebGL2?n.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return i.isWebGL2?n.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,B,G){let K=G.wireframe===!0,j=o[I.id];j===void 0&&(j={},o[I.id]=j);let Q=j[B.id];Q===void 0&&(Q={},j[B.id]=Q);let ce=Q[K];return ce===void 0&&(ce=m(u()),Q[K]=ce),ce}function m(I){let B=[],G=[],K=[];for(let j=0;j<s;j++)B[j]=0,G[j]=0,K[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:G,attributeDivisors:K,object:I,attributes:{},index:null}}function d(I,B,G,K){let j=h.attributes,Q=B.attributes,ce=0,le=G.getAttributes();for(let Se in le)if(le[Se].location>=0){let he=j[Se],Re=Q[Se];if(Re===void 0&&(Se==="instanceMatrix"&&I.instanceMatrix&&(Re=I.instanceMatrix),Se==="instanceColor"&&I.instanceColor&&(Re=I.instanceColor)),he===void 0||he.attribute!==Re||Re&&he.data!==Re.data)return!0;ce++}return h.attributesNum!==ce||h.index!==K}function v(I,B,G,K){let j={},Q=B.attributes,ce=0,le=G.getAttributes();for(let Se in le)if(le[Se].location>=0){let he=Q[Se];he===void 0&&(Se==="instanceMatrix"&&I.instanceMatrix&&(he=I.instanceMatrix),Se==="instanceColor"&&I.instanceColor&&(he=I.instanceColor));let Re={};Re.attribute=he,he&&he.data&&(Re.data=he.data),j[Se]=Re,ce++}h.attributes=j,h.attributesNum=ce,h.index=K}function y(){let I=h.newAttributes;for(let B=0,G=I.length;B<G;B++)I[B]=0}function b(I){C(I,0)}function C(I,B){let G=h.newAttributes,K=h.enabledAttributes,j=h.attributeDivisors;G[I]=1,K[I]===0&&(n.enableVertexAttribArray(I),K[I]=1),j[I]!==B&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,B),j[I]=B)}function A(){let I=h.newAttributes,B=h.enabledAttributes;for(let G=0,K=B.length;G<K;G++)B[G]!==I[G]&&(n.disableVertexAttribArray(G),B[G]=0)}function R(I,B,G,K,j,Q,ce){ce===!0?n.vertexAttribIPointer(I,B,G,j,Q):n.vertexAttribPointer(I,B,G,K,j,Q)}function z(I,B,G,K){if(i.isWebGL2===!1&&(I.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let j=K.attributes,Q=G.getAttributes(),ce=B.defaultAttributeValues;for(let le in Q){let Se=Q[le];if(Se.location>=0){let $=j[le];if($===void 0&&(le==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),le==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let he=$.normalized,Re=$.itemSize,Be=t.get($);if(Be===void 0)continue;let Ie=Be.buffer,Ye=Be.type,Qe=Be.bytesPerElement,ze=i.isWebGL2===!0&&(Ye===n.INT||Ye===n.UNSIGNED_INT||$.gpuType===Hd);if($.isInterleavedBufferAttribute){let $e=$.data,N=$e.stride,_e=$.offset;if($e.isInstancedInterleavedBuffer){for(let ie=0;ie<Se.locationSize;ie++)C(Se.location+ie,$e.meshPerAttribute);I.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=$e.meshPerAttribute*$e.count)}else for(let ie=0;ie<Se.locationSize;ie++)b(Se.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let ie=0;ie<Se.locationSize;ie++)R(Se.location+ie,Re/Se.locationSize,Ye,he,N*Qe,(_e+Re/Se.locationSize*ie)*Qe,ze)}else{if($.isInstancedBufferAttribute){for(let $e=0;$e<Se.locationSize;$e++)C(Se.location+$e,$.meshPerAttribute);I.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let $e=0;$e<Se.locationSize;$e++)b(Se.location+$e);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let $e=0;$e<Se.locationSize;$e++)R(Se.location+$e,Re/Se.locationSize,Ye,he,Re*Qe,Re/Se.locationSize*$e*Qe,ze)}}else if(ce!==void 0){let he=ce[le];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(Se.location,he);break;case 3:n.vertexAttrib3fv(Se.location,he);break;case 4:n.vertexAttrib4fv(Se.location,he);break;default:n.vertexAttrib1fv(Se.location,he)}}}}A()}function M(){H();for(let I in o){let B=o[I];for(let G in B){let K=B[G];for(let j in K)g(K[j].object),delete K[j];delete B[G]}delete o[I]}}function S(I){if(o[I.id]===void 0)return;let B=o[I.id];for(let G in B){let K=B[G];for(let j in K)g(K[j].object),delete K[j];delete B[G]}delete o[I.id]}function U(I){for(let B in o){let G=o[B];if(G[I.id]===void 0)continue;let K=G[I.id];for(let j in K)g(K[j].object),delete K[j];delete G[I.id]}}function H(){Z(),f=!0,h!==l&&(h=l,p(h.object))}function Z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:c,reset:H,resetDefaultState:Z,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:b,disableUnusedAttributes:A}}function fy(n,e,t,i){let s=i.isWebGL2,r;function a(f){r=f}function o(f,c){n.drawArrays(r,f,c),t.update(c,r,1)}function l(f,c,u){if(u===0)return;let p,g;if(s)p=n,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,f,c,u),t.update(c,r,u)}function h(f,c,u){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<u;g++)this.render(f[g],c[g]);else{p.multiDrawArraysWEBGL(r,f,0,c,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function dy(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=a||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,c=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,b=a||e.has("OES_texture_float"),C=y&&b,A=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:f,maxTextures:c,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:C,maxSamples:A}}function py(n){let e=this,t=null,i=0,s=!1,r=!1,a=new qi,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let p=c.length!==0||u||i!==0||s;return s=u,i=c.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,u){t=f(c,u,0)},this.setState=function(c,u,p){let g=c.clippingPlanes,x=c.clipIntersection,m=c.clipShadows,d=n.get(c);if(!s||g===null||g.length===0||r&&!m)r?f(null):h();else{let v=r?0:i,y=v*4,b=d.clippingState||null;l.value=b,b=f(g,u,y,p);for(let C=0;C!==y;++C)b[C]=t[C];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(c,u,p,g){let x=c!==null?c.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,b=p;y!==x;++y,b+=4)a.copy(c[y]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function my(n){let e=new WeakMap;function t(a,o){return o===ah?a.mapping=Wr:o===oh&&(a.mapping=Xr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ah||o===oh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new mh(l.height/2);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Zr=class extends dl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Br=4,jf=[.125,.215,.35,.446,.526,.582],Js=20,qc=new Zr,ed=new De,Yc=null,Zc=0,Jc=0,Ys=(1+Math.sqrt(5))/2,Dr=1/Ys,td=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,Ys,Dr),new P(0,Ys,-Dr),new P(Dr,0,Ys),new P(-Dr,0,Ys),new P(Ys,Dr,0),new P(-Ys,Dr,0)],Jr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yc,Zc,Jc),e.scissorTest=!1,Ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wr||e.mapping===Xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:gi,format:mi,colorSpace:Zi,depthBuffer:!1},s=nd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gy(r)),this._blurMaterial=xy(r,e,t)}return s}_compileMaterial(e){let t=new te(this._lodPlanes[0],e);this._renderer.compile(t,qc)}_sceneToCubeUV(e,t,i,s){let o=new yn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,c=f.autoClear,u=f.toneMapping;f.getClearColor(ed),f.toneMapping=xs,f.autoClear=!1;let p=new ht({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new te(new Cn,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(ed),x=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(o.up.set(0,l[d],0),o.lookAt(h[d],0,0)):v===1?(o.up.set(0,0,l[d]),o.lookAt(0,h[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,h[d]));let y=this._cubeSize;Ho(s,v*y,d>2?y:0,y,y),f.setRenderTarget(s),x&&f.render(g,o),f.render(e,o)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Wr||e.mapping===Xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=id());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new te(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ho(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,qc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=td[(s-1)%td.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,c=new te(this._lodPlanes[s],h),u=h.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Js-1),x=r/g,m=isFinite(r)?1+Math.floor(f*x):Js;m>Js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Js}`);let d=[],v=0;for(let R=0;R<Js;++R){let z=R/x,M=Math.exp(-z*z/2);d.push(M),R===0?v+=M:R<m&&(v+=2*M)}for(let R=0;R<d.length;R++)d[R]=d[R]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-i;let b=this._sizeLods[s],C=3*b*(s>y-Br?s-y+Br:0),A=4*(this._cubeSize-b);Ho(t,C,A,3*b,2*b),l.setRenderTarget(t),l.render(c,qc)}};function gy(n){let e=[],t=[],i=[],s=n,r=n-Br+1+jf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Br?l=jf[a-n+Br-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),f=-h,c=1+h,u=[f,f,c,f,c,c,f,f,c,c,f,c],p=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*p),y=new Float32Array(m*g*p),b=new Float32Array(d*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,z=A>2?0:-1,M=[R,z,0,R+2/3,z,0,R+2/3,z+1,0,R,z,0,R+2/3,z+1,0,R,z+1,0];v.set(M,x*g*A),y.set(u,m*g*A);let S=[A,A,A,A,A,A];b.set(S,d*g*A)}let C=new Lt;C.setAttribute("position",new Pt(v,x)),C.setAttribute("uv",new Pt(y,m)),C.setAttribute("faceIndex",new Pt(b,d)),e.push(C),s>Br&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function nd(n,e,t){let i=new Rn(n,e,t);return i.texture.mapping=Ll,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ho(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function xy(n,e,t){let i=new Float32Array(Js),s=new P(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:su(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function id(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function sd(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function su(){return`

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
	`}function yy(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===ah||l===oh,f=l===Wr||l===Xr;if(h||f)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let c=e.get(o);return t===null&&(t=new Jr(n)),c=h?t.fromEquirectangular(o,c):t.fromCubemap(o,c),e.set(o,c),c.texture}else{if(e.has(o))return e.get(o).texture;{let c=o.image;if(h&&c&&c.height>0||f&&c&&s(c)){t===null&&(t=new Jr(n));let u=h?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let f=0;f<h;f++)o[f]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function _y(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function vy(n,e,t,i){let s={},r=new WeakMap;function a(c){let u=c.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(c,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(c){let u=c.attributes;for(let g in u)e.update(u[g],n.ARRAY_BUFFER);let p=c.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],n.ARRAY_BUFFER)}}function h(c){let u=[],p=c.index,g=c.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let y=0,b=v.length;y<b;y+=3){let C=v[y+0],A=v[y+1],R=v[y+2];u.push(C,A,A,R,R,C)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,b=v.length/3-1;y<b;y+=3){let C=y+0,A=y+1,R=y+2;u.push(C,A,A,R,R,C)}}else return;let m=new($d(u)?fl:ul)(u,1);m.version=x;let d=r.get(c);d&&e.remove(d),r.set(c,m)}function f(c){let u=r.get(c);if(u){let p=c.index;p!==null&&u.version<p.version&&h(c)}else h(c);return r.get(c)}return{get:o,update:l,getWireframeAttribute:f}}function My(n,e,t,i){let s=i.isWebGL2,r;function a(p){r=p}let o,l;function h(p){o=p.type,l=p.bytesPerElement}function f(p,g){n.drawElements(r,g,o,p*l),t.update(g,r,1)}function c(p,g,x){if(x===0)return;let m,d;if(s)m=n,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,g,o,p*l,x),t.update(g,r,x)}function u(p,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<x;d++)this.render(p[d]/l,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,o,p,0,x);let d=0;for(let v=0;v<x;v++)d+=g[v];t.update(d,r,1)}}this.setMode=a,this.setIndex=h,this.render=f,this.renderInstances=c,this.renderMultiDraw=u}function Ey(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Sy(n,e){return n[0]-e[0]}function by(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Ty(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new Ot,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,f,c){let u=h.morphTargetInfluences;if(e.isWebGL2===!0){let p=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(f);if(x===void 0||x.count!==g){let I=function(){H.dispose(),r.delete(f),f.removeEventListener("dispose",I)};x!==void 0&&x.texture.dispose();let v=f.morphAttributes.position!==void 0,y=f.morphAttributes.normal!==void 0,b=f.morphAttributes.color!==void 0,C=f.morphAttributes.position||[],A=f.morphAttributes.normal||[],R=f.morphAttributes.color||[],z=0;v===!0&&(z=1),y===!0&&(z=2),b===!0&&(z=3);let M=f.attributes.position.count*z,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let U=new Float32Array(M*S*4*g),H=new ll(U,M,S,g);H.type=gs,H.needsUpdate=!0;let Z=z*4;for(let B=0;B<g;B++){let G=C[B],K=A[B],j=R[B],Q=M*S*4*B;for(let ce=0;ce<G.count;ce++){let le=ce*Z;v===!0&&(a.fromBufferAttribute(G,ce),U[Q+le+0]=a.x,U[Q+le+1]=a.y,U[Q+le+2]=a.z,U[Q+le+3]=0),y===!0&&(a.fromBufferAttribute(K,ce),U[Q+le+4]=a.x,U[Q+le+5]=a.y,U[Q+le+6]=a.z,U[Q+le+7]=0),b===!0&&(a.fromBufferAttribute(j,ce),U[Q+le+8]=a.x,U[Q+le+9]=a.y,U[Q+le+10]=a.z,U[Q+le+11]=j.itemSize===4?a.w:1)}}x={count:g,texture:H,size:new oe(M,S)},r.set(f,x),f.addEventListener("dispose",I)}let m=0;for(let v=0;v<u.length;v++)m+=u[v];let d=f.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",d),c.getUniforms().setValue(n,"morphTargetInfluences",u),c.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let p=u===void 0?0:u.length,g=i[f.id];if(g===void 0||g.length!==p){g=[];for(let y=0;y<p;y++)g[y]=[y,0];i[f.id]=g}for(let y=0;y<p;y++){let b=g[y];b[0]=y,b[1]=u[y]}g.sort(by);for(let y=0;y<8;y++)y<p&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Sy);let x=f.morphAttributes.position,m=f.morphAttributes.normal,d=0;for(let y=0;y<8;y++){let b=o[y],C=b[0],A=b[1];C!==Number.MAX_SAFE_INTEGER&&A?(x&&f.getAttribute("morphTarget"+y)!==x[C]&&f.setAttribute("morphTarget"+y,x[C]),m&&f.getAttribute("morphNormal"+y)!==m[C]&&f.setAttribute("morphNormal"+y,m[C]),s[y]=A,d+=A):(x&&f.hasAttribute("morphTarget"+y)===!0&&f.deleteAttribute("morphTarget"+y),m&&f.hasAttribute("morphNormal"+y)===!0&&f.deleteAttribute("morphNormal"+y),s[y]=0)}let v=f.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function wy(n,e,t,i){let s=new WeakMap;function r(l){let h=i.render.frame,f=l.geometry,c=e.get(l,f);if(s.get(c)!==h&&(e.update(c),s.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return c}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var ml=class extends ti{constructor(e,t,i,s,r,a,o,l,h,f){if(f=f!==void 0?f:Qs,f!==Qs&&f!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Qs&&(i=ms),i===void 0&&f===qr&&(i=Ks),super(null,s,r,a,o,l,f,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ep=new ti,tp=new ml(1,1);tp.compareFunction=Jd;var np=new ll,ip=new dh,sp=new pl,rd=[],ad=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function ea(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ul(n,e){let t=ad[e];t===void 0&&(t=new Int32Array(e),ad[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ay(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function Cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function Py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function Iy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;cd.set(i),n.uniformMatrix2fv(this.addr,!1,cd),jt(t,i)}}function Ly(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;ld.set(i),n.uniformMatrix3fv(this.addr,!1,ld),jt(t,i)}}function Dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;od.set(i),n.uniformMatrix4fv(this.addr,!1,od),jt(t,i)}}function Ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function By(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Gy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?tp:ep;t.setTexture2D(e||r,s)}function Vy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ip,s)}function Wy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||sp,s)}function Xy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||np,s)}function qy(n){switch(n){case 5126:return Ay;case 35664:return Ry;case 35665:return Cy;case 35666:return Py;case 35674:return Iy;case 35675:return Ly;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return Uy;case 35668:case 35672:return Oy;case 35669:case 35673:return Fy;case 5125:return By;case 36294:return zy;case 36295:return Hy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return Xy}}function Yy(n,e){n.uniform1fv(this.addr,e)}function Zy(n,e){let t=ea(e,this.size,2);n.uniform2fv(this.addr,t)}function Jy(n,e){let t=ea(e,this.size,3);n.uniform3fv(this.addr,t)}function $y(n,e){let t=ea(e,this.size,4);n.uniform4fv(this.addr,t)}function Ky(n,e){let t=ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Qy(n,e){let t=ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jy(n,e){let t=ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function e_(n,e){n.uniform1iv(this.addr,e)}function t_(n,e){n.uniform2iv(this.addr,e)}function n_(n,e){n.uniform3iv(this.addr,e)}function i_(n,e){n.uniform4iv(this.addr,e)}function s_(n,e){n.uniform1uiv(this.addr,e)}function r_(n,e){n.uniform2uiv(this.addr,e)}function a_(n,e){n.uniform3uiv(this.addr,e)}function o_(n,e){n.uniform4uiv(this.addr,e)}function l_(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ep,r[a])}function c_(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ip,r[a])}function h_(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||sp,r[a])}function u_(n,e,t){let i=this.cache,s=e.length,r=Ul(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||np,r[a])}function f_(n){switch(n){case 5126:return Yy;case 35664:return Zy;case 35665:return Jy;case 35666:return $y;case 35674:return Ky;case 35675:return Qy;case 35676:return jy;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}var gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qy(t.type)}},xh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f_(t.type)}},yh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},$c=/(\w+)(\])?(\[|\.)?/g;function hd(n,e){n.seq.push(e),n.map[e.id]=e}function d_(n,e,t){let i=n.name,s=i.length;for($c.lastIndex=0;;){let r=$c.exec(i),a=$c.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){hd(t,h===void 0?new gh(o,n,e):new xh(o,n,e));break}else{let c=t.map[o];c===void 0&&(c=new yh(o),hd(t,c)),t=c}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);d_(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function ud(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var p_=37297,m_=0;function g_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function x_(n){let e=Et.getPrimaries(Et.workingColorSpace),t=Et.getPrimaries(n),i;switch(e===t?i="":e===nl&&t===tl?i="LinearDisplayP3ToLinearSRGB":e===tl&&t===nl&&(i="LinearSRGBToLinearDisplayP3"),n){case Zi:case Dl:return[i,"LinearTransferOETF"];case Jt:case nu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function fd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+g_(n.getShaderSource(e),a)}else return s}function y_(n,e){let t=x_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function __(n,e){let t;switch(e){case Kh:t="Linear";break;case Qh:t="Reinhard";break;case jh:t="OptimizedCineon";break;case qa:t="ACESFilmic";break;case eu:t="AgX";break;case Pm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function v_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(zr).join(`
`)}function M_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(zr).join(`
`)}function E_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function S_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function zr(n){return n!==""}function dd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(n){return n.replace(b_,w_)}var T_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function w_(n,e){let t=st[e];if(t===void 0){let i=T_.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return _h(t)}var A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(n){return n.replace(A_,R_)}function R_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function C_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===sm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function P_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Wr:case Xr:e="ENVMAP_TYPE_CUBE";break;case Ll:e="ENVMAP_TYPE_CUBE_UV";break}return e}function I_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Xr:e="ENVMAP_MODE_REFRACTION";break}return e}function L_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bd:e="ENVMAP_BLENDING_MULTIPLY";break;case Rm:e="ENVMAP_BLENDING_MIX";break;case Cm:e="ENVMAP_BLENDING_ADD";break}return e}function D_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function N_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=C_(t),h=P_(t),f=I_(t),c=L_(t),u=D_(t),p=t.isWebGL2?"":v_(t),g=M_(t),x=E_(r),m=s.createProgram(),d,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(zr).join(`
`),d.length>0&&(d+=`
`),v=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(zr).join(`
`),v.length>0&&(v+=`
`)):(d=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),v=[p,gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+c:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xs?"#define TONE_MAPPING":"",t.toneMapping!==xs?st.tonemapping_pars_fragment:"",t.toneMapping!==xs?__("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,y_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),a=_h(a),a=dd(a,t),a=pd(a,t),o=_h(o),o=dd(o,t),o=pd(o,t),a=md(a),o=md(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=y+d+a,C=y+v+o,A=ud(s,s.VERTEX_SHADER,b),R=ud(s,s.FRAGMENT_SHADER,C);s.attachShader(m,A),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function z(H){if(n.debug.checkShaderErrors){let Z=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(A).trim(),B=s.getShaderInfoLog(R).trim(),G=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,A,R);else{let j=fd(s,A,"vertex"),Q=fd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+Z+`
`+j+`
`+Q)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(I===""||B==="")&&(K=!1);K&&(H.diagnostics={runnable:G,programLog:Z,vertexShader:{log:I,prefix:d},fragmentShader:{log:B,prefix:v}})}s.deleteShader(A),s.deleteShader(R),M=new Vr(s,m),S=S_(s,m)}let M;this.getUniforms=function(){return M===void 0&&z(this),M};let S;this.getAttributes=function(){return S===void 0&&z(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,p_)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=R,this}var U_=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mh(e),t.set(e,i)),i}},Mh=class{constructor(e){this.id=U_++,this.code=e,this.usedTimes=0}};function O_(n,e,t,i,s,r,a){let o=new hl,l=new vh,h=[],f=s.isWebGL2,c=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function m(M,S,U,H,Z){let I=H.fog,B=Z.geometry,G=M.isMeshStandardMaterial?H.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),j=K&&K.mapping===Ll?K.image.height:null,Q=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ce=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,le=ce!==void 0?ce.length:0,Se=0;B.morphAttributes.position!==void 0&&(Se=1),B.morphAttributes.normal!==void 0&&(Se=2),B.morphAttributes.color!==void 0&&(Se=3);let $,he,Re,Be;if(Q){let Sn=Ri[Q];$=Sn.vertexShader,he=Sn.fragmentShader}else $=M.vertexShader,he=M.fragmentShader,l.update(M),Re=l.getVertexShaderID(M),Be=l.getFragmentShaderID(M);let Ie=n.getRenderTarget(),Ye=Z.isInstancedMesh===!0,Qe=Z.isBatchedMesh===!0,ze=!!M.map,$e=!!M.matcap,N=!!K,_e=!!M.aoMap,ie=!!M.lightMap,me=!!M.bumpMap,ne=!!M.normalMap,ke=!!M.displacementMap,Ce=!!M.emissiveMap,T=!!M.metalnessMap,E=!!M.roughnessMap,V=M.anisotropy>0,pe=M.clearcoat>0,fe=M.iridescence>0,ue=M.sheen>0,Fe=M.transmission>0,be=V&&!!M.anisotropyMap,Le=pe&&!!M.clearcoatMap,We=pe&&!!M.clearcoatNormalMap,tt=pe&&!!M.clearcoatRoughnessMap,de=fe&&!!M.iridescenceMap,yt=fe&&!!M.iridescenceThicknessMap,dt=ue&&!!M.sheenColorMap,Ke=ue&&!!M.sheenRoughnessMap,Ge=!!M.specularMap,Ue=!!M.specularColorMap,it=!!M.specularIntensityMap,St=Fe&&!!M.transmissionMap,Vt=Fe&&!!M.thicknessMap,at=!!M.gradientMap,ve=!!M.alphaMap,O=M.alphaTest>0,Te=!!M.alphaHash,we=!!M.extensions,Ze=!!B.attributes.uv1,Xe=!!B.attributes.uv2,At=!!B.attributes.uv3,Rt=xs;return M.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(Rt=n.toneMapping),{isWebGL2:f,shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:$,fragmentShader:he,defines:M.defines,customVertexShaderID:Re,customFragmentShaderID:Be,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Qe,instancing:Ye,instancingColor:Ye&&Z.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Zi,map:ze,matcap:$e,envMap:N,envMapMode:N&&K.mapping,envMapCubeUVHeight:j,aoMap:_e,lightMap:ie,bumpMap:me,normalMap:ne,displacementMap:u&&ke,emissiveMap:Ce,normalMapObjectSpace:ne&&M.normalMapType===Gm,normalMapTangentSpace:ne&&M.normalMapType===Zd,metalnessMap:T,roughnessMap:E,anisotropy:V,anisotropyMap:be,clearcoat:pe,clearcoatMap:Le,clearcoatNormalMap:We,clearcoatRoughnessMap:tt,iridescence:fe,iridescenceMap:de,iridescenceThicknessMap:yt,sheen:ue,sheenColorMap:dt,sheenRoughnessMap:Ke,specularMap:Ge,specularColorMap:Ue,specularIntensityMap:it,transmission:Fe,transmissionMap:St,thicknessMap:Vt,gradientMap:at,opaque:M.transparent===!1&&M.blending===kr,alphaMap:ve,alphaTest:O,alphaHash:Te,combine:M.combine,mapUv:ze&&x(M.map.channel),aoMapUv:_e&&x(M.aoMap.channel),lightMapUv:ie&&x(M.lightMap.channel),bumpMapUv:me&&x(M.bumpMap.channel),normalMapUv:ne&&x(M.normalMap.channel),displacementMapUv:ke&&x(M.displacementMap.channel),emissiveMapUv:Ce&&x(M.emissiveMap.channel),metalnessMapUv:T&&x(M.metalnessMap.channel),roughnessMapUv:E&&x(M.roughnessMap.channel),anisotropyMapUv:be&&x(M.anisotropyMap.channel),clearcoatMapUv:Le&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:We&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&x(M.sheenRoughnessMap.channel),specularMapUv:Ge&&x(M.specularMap.channel),specularColorMapUv:Ue&&x(M.specularColorMap.channel),specularIntensityMapUv:it&&x(M.specularIntensityMap.channel),transmissionMapUv:St&&x(M.transmissionMap.channel),thicknessMapUv:Vt&&x(M.thicknessMap.channel),alphaMapUv:ve&&x(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ne||V),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:Ze,vertexUv2s:Xe,vertexUv3s:At,pointsUvs:Z.isPoints===!0&&!!B.attributes.uv&&(ze||ve),fog:!!I,useFog:M.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:c,skinning:Z.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Se,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Rt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ze&&M.map.isVideoTexture===!0&&Et.getTransfer(M.map.colorSpace)===wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_n,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:we&&M.extensions.derivatives===!0,extensionFragDepth:we&&M.extensions.fragDepth===!0,extensionDrawBuffers:we&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:we&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:we&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function d(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)S.push(U),S.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(v(S,M),y(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function b(M){let S=g[M.type],U;if(S){let H=Ri[S];U=ws.clone(H.uniforms)}else U=M.uniforms;return U}function C(M,S){let U;for(let H=0,Z=h.length;H<Z;H++){let I=h[H];if(I.cacheKey===S){U=I,++U.usedTimes;break}}return U===void 0&&(U=new N_(n,S,M,r),h.push(U)),U}function A(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:z}}function F_(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function B_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function xd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(c,u,p,g,x,m){let d=n[e];return d===void 0?(d={id:c.id,object:c,geometry:u,material:p,groupOrder:g,renderOrder:c.renderOrder,z:x,group:m},n[e]=d):(d.id=c.id,d.object=c,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=c.renderOrder,d.z=x,d.group=m),e++,d}function o(c,u,p,g,x,m){let d=a(c,u,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(c,u,p,g,x,m){let d=a(c,u,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function h(c,u){t.length>1&&t.sort(c||B_),i.length>1&&i.sort(u||xd),s.length>1&&s.sort(u||xd)}function f(){for(let c=e,u=n.length;c<u;c++){let p=n[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:f,sort:h}}function z_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new yd,n.set(i,[a])):s>=r.length?(a=new yd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function H_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new De};break;case"SpotLight":t={position:new P,direction:new P,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function k_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var G_=0;function V_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function W_(n,e){let t=new H_,i=k_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new P);let r=new P,a=new kt,o=new kt;function l(f,c){let u=0,p=0,g=0;for(let H=0;H<9;H++)s.probe[H].set(0,0,0);let x=0,m=0,d=0,v=0,y=0,b=0,C=0,A=0,R=0,z=0,M=0;f.sort(V_);let S=c===!0?Math.PI:1;for(let H=0,Z=f.length;H<Z;H++){let I=f[H],B=I.color,G=I.intensity,K=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=B.r*G*S,p+=B.g*G*S,g+=B.b*G*S;else if(I.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(I.sh.coefficients[Q],G);M++}else if(I.isDirectionalLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity*S),I.castShadow){let ce=I.shadow,le=i.get(I);le.shadowBias=ce.bias,le.shadowNormalBias=ce.normalBias,le.shadowRadius=ce.radius,le.shadowMapSize=ce.mapSize,s.directionalShadow[x]=le,s.directionalShadowMap[x]=j,s.directionalShadowMatrix[x]=I.shadow.matrix,b++}s.directional[x]=Q,x++}else if(I.isSpotLight){let Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(B).multiplyScalar(G*S),Q.distance=K,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,s.spot[d]=Q;let ce=I.shadow;if(I.map&&(s.spotLightMap[R]=I.map,R++,ce.updateMatrices(I),I.castShadow&&z++),s.spotLightMatrix[d]=ce.matrix,I.castShadow){let le=i.get(I);le.shadowBias=ce.bias,le.shadowNormalBias=ce.normalBias,le.shadowRadius=ce.radius,le.shadowMapSize=ce.mapSize,s.spotShadow[d]=le,s.spotShadowMap[d]=j,A++}d++}else if(I.isRectAreaLight){let Q=t.get(I);Q.color.copy(B).multiplyScalar(G),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),s.rectArea[v]=Q,v++}else if(I.isPointLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity*S),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let ce=I.shadow,le=i.get(I);le.shadowBias=ce.bias,le.shadowNormalBias=ce.normalBias,le.shadowRadius=ce.radius,le.shadowMapSize=ce.mapSize,le.shadowCameraNear=ce.camera.near,le.shadowCameraFar=ce.camera.far,s.pointShadow[m]=le,s.pointShadowMap[m]=j,s.pointShadowMatrix[m]=I.shadow.matrix,C++}s.point[m]=Q,m++}else if(I.isHemisphereLight){let Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(G*S),Q.groundColor.copy(I.groundColor).multiplyScalar(G*S),s.hemi[y]=Q,y++}}v>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Me.LTC_FLOAT_1,s.rectAreaLTC2=Me.LTC_FLOAT_2):(s.rectAreaLTC1=Me.LTC_HALF_1,s.rectAreaLTC2=Me.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Me.LTC_FLOAT_1,s.rectAreaLTC2=Me.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Me.LTC_HALF_1,s.rectAreaLTC2=Me.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=p,s.ambient[2]=g;let U=s.hash;(U.directionalLength!==x||U.pointLength!==m||U.spotLength!==d||U.rectAreaLength!==v||U.hemiLength!==y||U.numDirectionalShadows!==b||U.numPointShadows!==C||U.numSpotShadows!==A||U.numSpotMaps!==R||U.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=d,s.rectArea.length=v,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=A+R-z,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=M,U.directionalLength=x,U.pointLength=m,U.spotLength=d,U.rectAreaLength=v,U.hemiLength=y,U.numDirectionalShadows=b,U.numPointShadows=C,U.numSpotShadows=A,U.numSpotMaps=R,U.numLightProbes=M,s.version=G_++)}function h(f,c){let u=0,p=0,g=0,x=0,m=0,d=c.matrixWorldInverse;for(let v=0,y=f.length;v<y;v++){let b=f[v];if(b.isDirectionalLight){let C=s.directional[u];C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(d),u++}else if(b.isSpotLight){let C=s.spot[g];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(d),C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let C=s.rectArea[x];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(d),o.identity(),a.copy(b.matrixWorld),a.premultiply(d),o.extractRotation(a),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let C=s.point[p];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let C=s.hemi[m];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(d),m++}}}return{setup:l,setupView:h,state:s}}function _d(n,e){let t=new W_(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(c){i.push(c)}function o(c){s.push(c)}function l(c){t.setup(i,c)}function h(c){t.setupView(i,c)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function X_(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new _d(n,e),t.set(r,[l])):a>=o.length?(l=new _d(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var Eh=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sh=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`;function Z_(n,e,t){let i=new La,s=new oe,r=new oe,a=new Ot,o=new Eh({depthPacking:km}),l=new Sh,h={},f=t.maxTextureSize,c={[_s]:sn,[sn]:_s,[_n]:_n},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:q_,fragmentShader:Y_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new te(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fd;let d=this.type;this.render=function(A,R,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Pi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Z=d!==Xi&&this.type===Xi,I=d===Xi&&this.type!==Xi;for(let B=0,G=A.length;B<G;B++){let K=A[B],j=K.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Q=j.getFrameExtents();if(s.multiply(Q),r.copy(j.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Q.x),s.x=r.x*Q.x,j.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Q.y),s.y=r.y*Q.y,j.mapSize.y=r.y)),j.map===null||Z===!0||I===!0){let le=this.type!==Xi?{minFilter:An,magFilter:An}:{};j.map!==null&&j.map.dispose(),j.map=new Rn(s.x,s.y,le),j.map.texture.name=K.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let ce=j.getViewportCount();for(let le=0;le<ce;le++){let Se=j.getViewport(le);a.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),H.viewport(a),j.updateMatrices(K,le),i=j.getFrustum(),b(R,z,j.camera,K,this.type)}j.isPointLightShadow!==!0&&this.type===Xi&&v(j,z),j.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,U)};function v(A,R){let z=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Rn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,z,u,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,z,p,x,null)}function y(A,R,z,M){let S=null,U=z.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)S=U;else if(S=z.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=S.uuid,Z=R.uuid,I=h[H];I===void 0&&(I={},h[H]=I);let B=I[Z];B===void 0&&(B=S.clone(),I[Z]=B,R.addEventListener("dispose",C)),S=B}if(S.visible=R.visible,S.wireframe=R.wireframe,M===Xi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:c[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,z.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=n.properties.get(S);H.light=z}return S}function b(A,R,z,M,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Xi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld);let Z=e.update(A),I=A.material;if(Array.isArray(I)){let B=Z.groups;for(let G=0,K=B.length;G<K;G++){let j=B[G],Q=I[j.materialIndex];if(Q&&Q.visible){let ce=y(A,Q,M,S);A.onBeforeShadow(n,A,R,z,Z,ce,j),n.renderBufferDirect(z,null,Z,ce,A,j),A.onAfterShadow(n,A,R,z,Z,ce,j)}}}else if(I.visible){let B=y(A,I,M,S);A.onBeforeShadow(n,A,R,z,Z,B,null),n.renderBufferDirect(z,null,Z,B,A,null),A.onAfterShadow(n,A,R,z,Z,B,null)}}let H=A.children;for(let Z=0,I=H.length;Z<I;Z++)b(H[Z],R,z,M,S)}function C(A){A.target.removeEventListener("dispose",C);for(let z in h){let M=h[z],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function J_(n,e,t){let i=t.isWebGL2;function s(){let O=!1,Te=new Ot,we=null,Ze=new Ot(0,0,0,0);return{setMask:function(Xe){we!==Xe&&!O&&(n.colorMask(Xe,Xe,Xe,Xe),we=Xe)},setLocked:function(Xe){O=Xe},setClear:function(Xe,At,Rt,en,Sn){Sn===!0&&(Xe*=en,At*=en,Rt*=en),Te.set(Xe,At,Rt,en),Ze.equals(Te)===!1&&(n.clearColor(Xe,At,Rt,en),Ze.copy(Te))},reset:function(){O=!1,we=null,Ze.set(-1,0,0,0)}}}function r(){let O=!1,Te=null,we=null,Ze=null;return{setTest:function(Xe){Xe?Qe(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(Xe){Te!==Xe&&!O&&(n.depthMask(Xe),Te=Xe)},setFunc:function(Xe){if(we!==Xe){switch(Xe){case Mm:n.depthFunc(n.NEVER);break;case Em:n.depthFunc(n.ALWAYS);break;case Sm:n.depthFunc(n.LESS);break;case Ko:n.depthFunc(n.LEQUAL);break;case bm:n.depthFunc(n.EQUAL);break;case Tm:n.depthFunc(n.GEQUAL);break;case wm:n.depthFunc(n.GREATER);break;case Am:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=Xe}},setLocked:function(Xe){O=Xe},setClear:function(Xe){Ze!==Xe&&(n.clearDepth(Xe),Ze=Xe)},reset:function(){O=!1,Te=null,we=null,Ze=null}}}function a(){let O=!1,Te=null,we=null,Ze=null,Xe=null,At=null,Rt=null,en=null,Sn=null;return{setTest:function(Ct){O||(Ct?Qe(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(Ct){Te!==Ct&&!O&&(n.stencilMask(Ct),Te=Ct)},setFunc:function(Ct,bn,Ai){(we!==Ct||Ze!==bn||Xe!==Ai)&&(n.stencilFunc(Ct,bn,Ai),we=Ct,Ze=bn,Xe=Ai)},setOp:function(Ct,bn,Ai){(At!==Ct||Rt!==bn||en!==Ai)&&(n.stencilOp(Ct,bn,Ai),At=Ct,Rt=bn,en=Ai)},setLocked:function(Ct){O=Ct},setClear:function(Ct){Sn!==Ct&&(n.clearStencil(Ct),Sn=Ct)},reset:function(){O=!1,Te=null,we=null,Ze=null,Xe=null,At=null,Rt=null,en=null,Sn=null}}}let o=new s,l=new r,h=new a,f=new WeakMap,c=new WeakMap,u={},p={},g=new WeakMap,x=[],m=null,d=!1,v=null,y=null,b=null,C=null,A=null,R=null,z=null,M=new De(0,0,0),S=0,U=!1,H=null,Z=null,I=null,B=null,G=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,Q=0,ce=n.getParameter(n.VERSION);ce.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(ce)[1]),j=Q>=1):ce.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),j=Q>=2);let le=null,Se={},$=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),Re=new Ot().fromArray($),Be=new Ot().fromArray(he);function Ie(O,Te,we,Ze){let Xe=new Uint8Array(4),At=n.createTexture();n.bindTexture(O,At),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<we;Rt++)i&&(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)?n.texImage3D(Te,0,n.RGBA,1,1,Ze,0,n.RGBA,n.UNSIGNED_BYTE,Xe):n.texImage2D(Te+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Xe);return At}let Ye={};Ye[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ye[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Qe(n.DEPTH_TEST),l.setFunc(Ko),Ce(!1),T(ju),Qe(n.CULL_FACE),ne(Pi);function Qe(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function ze(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function $e(O,Te){return p[O]!==Te?(n.bindFramebuffer(O,Te),p[O]=Te,i&&(O===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Te),O===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Te)),!0):!1}function N(O,Te){let we=x,Ze=!1;if(O)if(we=g.get(Te),we===void 0&&(we=[],g.set(Te,we)),O.isWebGLMultipleRenderTargets){let Xe=O.texture;if(we.length!==Xe.length||we[0]!==n.COLOR_ATTACHMENT0){for(let At=0,Rt=Xe.length;At<Rt;At++)we[At]=n.COLOR_ATTACHMENT0+At;we.length=Xe.length,Ze=!0}}else we[0]!==n.COLOR_ATTACHMENT0&&(we[0]=n.COLOR_ATTACHMENT0,Ze=!0);else we[0]!==n.BACK&&(we[0]=n.BACK,Ze=!0);Ze&&(t.isWebGL2?n.drawBuffers(we):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(we))}function _e(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let ie={[Zs]:n.FUNC_ADD,[am]:n.FUNC_SUBTRACT,[om]:n.FUNC_REVERSE_SUBTRACT};if(i)ie[nf]=n.MIN,ie[sf]=n.MAX;else{let O=e.get("EXT_blend_minmax");O!==null&&(ie[nf]=O.MIN_EXT,ie[sf]=O.MAX_EXT)}let me={[lm]:n.ZERO,[cm]:n.ONE,[hm]:n.SRC_COLOR,[sh]:n.SRC_ALPHA,[gm]:n.SRC_ALPHA_SATURATE,[pm]:n.DST_COLOR,[fm]:n.DST_ALPHA,[um]:n.ONE_MINUS_SRC_COLOR,[rh]:n.ONE_MINUS_SRC_ALPHA,[mm]:n.ONE_MINUS_DST_COLOR,[dm]:n.ONE_MINUS_DST_ALPHA,[xm]:n.CONSTANT_COLOR,[ym]:n.ONE_MINUS_CONSTANT_COLOR,[_m]:n.CONSTANT_ALPHA,[vm]:n.ONE_MINUS_CONSTANT_ALPHA};function ne(O,Te,we,Ze,Xe,At,Rt,en,Sn,Ct){if(O===Pi){d===!0&&(ze(n.BLEND),d=!1);return}if(d===!1&&(Qe(n.BLEND),d=!0),O!==rm){if(O!==v||Ct!==U){if((y!==Zs||A!==Zs)&&(n.blendEquation(n.FUNC_ADD),y=Zs,A=Zs),Ct)switch(O){case kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nn:n.blendFunc(n.ONE,n.ONE);break;case ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,C=null,R=null,z=null,M.set(0,0,0),S=0,v=O,U=Ct}return}Xe=Xe||Te,At=At||we,Rt=Rt||Ze,(Te!==y||Xe!==A)&&(n.blendEquationSeparate(ie[Te],ie[Xe]),y=Te,A=Xe),(we!==b||Ze!==C||At!==R||Rt!==z)&&(n.blendFuncSeparate(me[we],me[Ze],me[At],me[Rt]),b=we,C=Ze,R=At,z=Rt),(en.equals(M)===!1||Sn!==S)&&(n.blendColor(en.r,en.g,en.b,Sn),M.copy(en),S=Sn),v=O,U=!1}function ke(O,Te){O.side===_n?ze(n.CULL_FACE):Qe(n.CULL_FACE);let we=O.side===sn;Te&&(we=!we),Ce(we),O.blending===kr&&O.transparent===!1?ne(Pi):ne(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),o.setMask(O.colorWrite);let Ze=O.stencilWrite;h.setTest(Ze),Ze&&(h.setMask(O.stencilWriteMask),h.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),h.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),V(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Qe(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(O){H!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),H=O)}function T(O){O!==nm?(Qe(n.CULL_FACE),O!==Z&&(O===ju?n.cullFace(n.BACK):O===im?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),Z=O}function E(O){O!==I&&(j&&n.lineWidth(O),I=O)}function V(O,Te,we){O?(Qe(n.POLYGON_OFFSET_FILL),(B!==Te||G!==we)&&(n.polygonOffset(Te,we),B=Te,G=we)):ze(n.POLYGON_OFFSET_FILL)}function pe(O){O?Qe(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function fe(O){O===void 0&&(O=n.TEXTURE0+K-1),le!==O&&(n.activeTexture(O),le=O)}function ue(O,Te,we){we===void 0&&(le===null?we=n.TEXTURE0+K-1:we=le);let Ze=Se[we];Ze===void 0&&(Ze={type:void 0,texture:void 0},Se[we]=Ze),(Ze.type!==O||Ze.texture!==Te)&&(le!==we&&(n.activeTexture(we),le=we),n.bindTexture(O,Te||Ye[O]),Ze.type=O,Ze.texture=Te)}function Fe(){let O=Se[le];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function be(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function We(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ke(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ge(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(O){Re.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Re.copy(O))}function St(O){Be.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Be.copy(O))}function Vt(O,Te){let we=c.get(Te);we===void 0&&(we=new WeakMap,c.set(Te,we));let Ze=we.get(O);Ze===void 0&&(Ze=n.getUniformBlockIndex(Te,O.name),we.set(O,Ze))}function at(O,Te){let Ze=c.get(Te).get(O);f.get(Te)!==Ze&&(n.uniformBlockBinding(Te,Ze,O.__bindingPointIndex),f.set(Te,Ze))}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},le=null,Se={},p={},g=new WeakMap,x=[],m=null,d=!1,v=null,y=null,b=null,C=null,A=null,R=null,z=null,M=new De(0,0,0),S=0,U=!1,H=null,Z=null,I=null,B=null,G=null,Re.set(0,0,n.canvas.width,n.canvas.height),Be.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:Qe,disable:ze,bindFramebuffer:$e,drawBuffers:N,useProgram:_e,setBlending:ne,setMaterial:ke,setFlipSided:Ce,setCullFace:T,setLineWidth:E,setPolygonOffset:V,setScissorTest:pe,activeTexture:fe,bindTexture:ue,unbindTexture:Fe,compressedTexImage2D:be,compressedTexImage3D:Le,texImage2D:Ge,texImage3D:Ue,updateUBOMapping:Vt,uniformBlockBinding:at,texStorage2D:dt,texStorage3D:Ke,texSubImage2D:We,texSubImage3D:tt,compressedTexSubImage2D:de,compressedTexSubImage3D:yt,scissor:it,viewport:St,reset:ve}}function $_(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,c,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,E){return p?new OffscreenCanvas(T,E):rl("canvas")}function x(T,E,V,pe){let fe=1;if((T.width>pe||T.height>pe)&&(fe=pe/Math.max(T.width,T.height)),fe<1||E===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let ue=E?sl:Math.floor,Fe=ue(fe*T.width),be=ue(fe*T.height);c===void 0&&(c=g(Fe,be));let Le=V?g(Fe,be):c;return Le.width=Fe,Le.height=be,Le.getContext("2d").drawImage(T,0,0,Fe,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Fe+"x"+be+")."),Le}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return uh(T.width)&&uh(T.height)}function d(T){return o?!1:T.wrapS!==pi||T.wrapT!==pi||T.minFilter!==An&&T.minFilter!==jn}function v(T,E){return T.generateMipmaps&&E&&T.minFilter!==An&&T.minFilter!==jn}function y(T){n.generateMipmap(T)}function b(T,E,V,pe,fe=!1){if(o===!1)return E;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ue=E;if(E===n.RED&&(V===n.FLOAT&&(ue=n.R32F),V===n.HALF_FLOAT&&(ue=n.R16F),V===n.UNSIGNED_BYTE&&(ue=n.R8)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ue=n.R8UI),V===n.UNSIGNED_SHORT&&(ue=n.R16UI),V===n.UNSIGNED_INT&&(ue=n.R32UI),V===n.BYTE&&(ue=n.R8I),V===n.SHORT&&(ue=n.R16I),V===n.INT&&(ue=n.R32I)),E===n.RG&&(V===n.FLOAT&&(ue=n.RG32F),V===n.HALF_FLOAT&&(ue=n.RG16F),V===n.UNSIGNED_BYTE&&(ue=n.RG8)),E===n.RGBA){let Fe=fe?el:Et.getTransfer(pe);V===n.FLOAT&&(ue=n.RGBA32F),V===n.HALF_FLOAT&&(ue=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ue=Fe===wt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function C(T,E,V){return v(T,V)===!0||T.isFramebufferTexture&&T.minFilter!==An&&T.minFilter!==jn?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function A(T){return T===An||T===rf||T===Ec?n.NEAREST:n.LINEAR}function R(T){let E=T.target;E.removeEventListener("dispose",R),M(E),E.isVideoTexture&&f.delete(E)}function z(T){let E=T.target;E.removeEventListener("dispose",z),U(E)}function M(T){let E=i.get(T);if(E.__webglInit===void 0)return;let V=T.source,pe=u.get(V);if(pe){let fe=pe[E.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&S(T),Object.keys(pe).length===0&&u.delete(V)}i.remove(T)}function S(T){let E=i.get(T);n.deleteTexture(E.__webglTexture);let V=T.source,pe=u.get(V);delete pe[E.__cacheKey],a.memory.textures--}function U(T){let E=T.texture,V=i.get(T),pe=i.get(E);if(pe.__webglTexture!==void 0&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(V.__webglFramebuffer[fe]))for(let ue=0;ue<V.__webglFramebuffer[fe].length;ue++)n.deleteFramebuffer(V.__webglFramebuffer[fe][ue]);else n.deleteFramebuffer(V.__webglFramebuffer[fe]);V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer[fe])}else{if(Array.isArray(V.__webglFramebuffer))for(let fe=0;fe<V.__webglFramebuffer.length;fe++)n.deleteFramebuffer(V.__webglFramebuffer[fe]);else n.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&n.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let fe=0;fe<V.__webglColorRenderbuffer.length;fe++)V.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(V.__webglColorRenderbuffer[fe]);V.__webglDepthRenderbuffer&&n.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let fe=0,ue=E.length;fe<ue;fe++){let Fe=i.get(E[fe]);Fe.__webglTexture&&(n.deleteTexture(Fe.__webglTexture),a.memory.textures--),i.remove(E[fe])}i.remove(E),i.remove(T)}let H=0;function Z(){H=0}function I(){let T=H;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),H+=1,T}function B(T){let E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function G(T,E){let V=i.get(T);if(T.isVideoTexture&&ke(T),T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){let pe=T.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Re(V,T,E);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function K(T,E){let V=i.get(T);if(T.version>0&&V.__version!==T.version){Re(V,T,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function j(T,E){let V=i.get(T);if(T.version>0&&V.__version!==T.version){Re(V,T,E);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function Q(T,E){let V=i.get(T);if(T.version>0&&V.__version!==T.version){Be(V,T,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let ce={[er]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[lh]:n.MIRRORED_REPEAT},le={[An]:n.NEAREST,[rf]:n.NEAREST_MIPMAP_NEAREST,[Ec]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[Im]:n.LINEAR_MIPMAP_NEAREST,[Ca]:n.LINEAR_MIPMAP_LINEAR},Se={[Vm]:n.NEVER,[Jm]:n.ALWAYS,[Wm]:n.LESS,[Jd]:n.LEQUAL,[Xm]:n.EQUAL,[Zm]:n.GEQUAL,[qm]:n.GREATER,[Ym]:n.NOTEQUAL};function $(T,E,V){if(V?(n.texParameteri(T,n.TEXTURE_WRAP_S,ce[E.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ce[E.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ce[E.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,le[E.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,le[E.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==pi||E.wrapT!==pi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,A(E.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,A(E.minFilter)),E.minFilter!==An&&E.minFilter!==jn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let pe=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===An||E.minFilter!==Ec&&E.minFilter!==Ca||E.type===gs&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===gi&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(T,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function he(T,E){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",R));let pe=E.source,fe=u.get(pe);fe===void 0&&(fe={},u.set(pe,fe));let ue=B(E);if(ue!==T.__cacheKey){fe[ue]===void 0&&(fe[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),fe[ue].usedTimes++;let Fe=fe[T.__cacheKey];Fe!==void 0&&(fe[T.__cacheKey].usedTimes--,Fe.usedTimes===0&&S(E)),T.__cacheKey=ue,T.__webglTexture=fe[ue].texture}return V}function Re(T,E,V){let pe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pe=n.TEXTURE_3D);let fe=he(T,E),ue=E.source;t.bindTexture(pe,T.__webglTexture,n.TEXTURE0+V);let Fe=i.get(ue);if(ue.version!==Fe.__version||fe===!0){t.activeTexture(n.TEXTURE0+V);let be=Et.getPrimaries(Et.workingColorSpace),Le=E.colorSpace===ei?null:Et.getPrimaries(E.colorSpace),We=E.colorSpace===ei||be===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let tt=d(E)&&m(E.image)===!1,de=x(E.image,tt,!1,s.maxTextureSize);de=Ce(E,de);let yt=m(de)||o,dt=r.convert(E.format,E.colorSpace),Ke=r.convert(E.type),Ge=b(E.internalFormat,dt,Ke,E.colorSpace,E.isVideoTexture);$(pe,E,yt);let Ue,it=E.mipmaps,St=o&&E.isVideoTexture!==!0&&Ge!==qd,Vt=Fe.__version===void 0||fe===!0,at=C(E,de,yt);if(E.isDepthTexture)Ge=n.DEPTH_COMPONENT,o?E.type===gs?Ge=n.DEPTH_COMPONENT32F:E.type===ms?Ge=n.DEPTH_COMPONENT24:E.type===Ks?Ge=n.DEPTH24_STENCIL8:Ge=n.DEPTH_COMPONENT16:E.type===gs&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Qs&&Ge===n.DEPTH_COMPONENT&&E.type!==tu&&E.type!==ms&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=ms,Ke=r.convert(E.type)),E.format===qr&&Ge===n.DEPTH_COMPONENT&&(Ge=n.DEPTH_STENCIL,E.type!==Ks&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Ks,Ke=r.convert(E.type))),Vt&&(St?t.texStorage2D(n.TEXTURE_2D,1,Ge,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ge,de.width,de.height,0,dt,Ke,null));else if(E.isDataTexture)if(it.length>0&&yt){St&&Vt&&t.texStorage2D(n.TEXTURE_2D,at,Ge,it[0].width,it[0].height);for(let ve=0,O=it.length;ve<O;ve++)Ue=it[ve],St?t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Ue.width,Ue.height,dt,Ke,Ue.data):t.texImage2D(n.TEXTURE_2D,ve,Ge,Ue.width,Ue.height,0,dt,Ke,Ue.data);E.generateMipmaps=!1}else St?(Vt&&t.texStorage2D(n.TEXTURE_2D,at,Ge,de.width,de.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,dt,Ke,de.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,de.width,de.height,0,dt,Ke,de.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){St&&Vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,Ge,it[0].width,it[0].height,de.depth);for(let ve=0,O=it.length;ve<O;ve++)Ue=it[ve],E.format!==mi?dt!==null?St?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,Ue.width,Ue.height,de.depth,dt,Ue.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,Ge,Ue.width,Ue.height,de.depth,0,Ue.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,Ue.width,Ue.height,de.depth,dt,Ke,Ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,Ge,Ue.width,Ue.height,de.depth,0,dt,Ke,Ue.data)}else{St&&Vt&&t.texStorage2D(n.TEXTURE_2D,at,Ge,it[0].width,it[0].height);for(let ve=0,O=it.length;ve<O;ve++)Ue=it[ve],E.format!==mi?dt!==null?St?t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,Ue.width,Ue.height,dt,Ue.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,Ge,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Ue.width,Ue.height,dt,Ke,Ue.data):t.texImage2D(n.TEXTURE_2D,ve,Ge,Ue.width,Ue.height,0,dt,Ke,Ue.data)}else if(E.isDataArrayTexture)St?(Vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,Ge,de.width,de.height,de.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,dt,Ke,de.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,de.width,de.height,de.depth,0,dt,Ke,de.data);else if(E.isData3DTexture)St?(Vt&&t.texStorage3D(n.TEXTURE_3D,at,Ge,de.width,de.height,de.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,dt,Ke,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,de.width,de.height,de.depth,0,dt,Ke,de.data);else if(E.isFramebufferTexture){if(Vt)if(St)t.texStorage2D(n.TEXTURE_2D,at,Ge,de.width,de.height);else{let ve=de.width,O=de.height;for(let Te=0;Te<at;Te++)t.texImage2D(n.TEXTURE_2D,Te,Ge,ve,O,0,dt,Ke,null),ve>>=1,O>>=1}}else if(it.length>0&&yt){St&&Vt&&t.texStorage2D(n.TEXTURE_2D,at,Ge,it[0].width,it[0].height);for(let ve=0,O=it.length;ve<O;ve++)Ue=it[ve],St?t.texSubImage2D(n.TEXTURE_2D,ve,0,0,dt,Ke,Ue):t.texImage2D(n.TEXTURE_2D,ve,Ge,dt,Ke,Ue);E.generateMipmaps=!1}else St?(Vt&&t.texStorage2D(n.TEXTURE_2D,at,Ge,de.width,de.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Ke,de)):t.texImage2D(n.TEXTURE_2D,0,Ge,dt,Ke,de);v(E,yt)&&y(pe),Fe.__version=ue.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Be(T,E,V){if(E.image.length!==6)return;let pe=he(T,E),fe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+V);let ue=i.get(fe);if(fe.version!==ue.__version||pe===!0){t.activeTexture(n.TEXTURE0+V);let Fe=Et.getPrimaries(Et.workingColorSpace),be=E.colorSpace===ei?null:Et.getPrimaries(E.colorSpace),Le=E.colorSpace===ei||Fe===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let We=E.isCompressedTexture||E.image[0].isCompressedTexture,tt=E.image[0]&&E.image[0].isDataTexture,de=[];for(let ve=0;ve<6;ve++)!We&&!tt?de[ve]=x(E.image[ve],!1,!0,s.maxCubemapSize):de[ve]=tt?E.image[ve].image:E.image[ve],de[ve]=Ce(E,de[ve]);let yt=de[0],dt=m(yt)||o,Ke=r.convert(E.format,E.colorSpace),Ge=r.convert(E.type),Ue=b(E.internalFormat,Ke,Ge,E.colorSpace),it=o&&E.isVideoTexture!==!0,St=ue.__version===void 0||pe===!0,Vt=C(E,yt,dt);$(n.TEXTURE_CUBE_MAP,E,dt);let at;if(We){it&&St&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Vt,Ue,yt.width,yt.height);for(let ve=0;ve<6;ve++){at=de[ve].mipmaps;for(let O=0;O<at.length;O++){let Te=at[O];E.format!==mi?Ke!==null?it?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O,0,0,Te.width,Te.height,Ke,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O,Ue,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O,0,0,Te.width,Te.height,Ke,Ge,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O,Ue,Te.width,Te.height,0,Ke,Ge,Te.data)}}}else{at=E.mipmaps,it&&St&&(at.length>0&&Vt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Vt,Ue,de[0].width,de[0].height));for(let ve=0;ve<6;ve++)if(tt){it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,de[ve].width,de[ve].height,Ke,Ge,de[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ue,de[ve].width,de[ve].height,0,Ke,Ge,de[ve].data);for(let O=0;O<at.length;O++){let we=at[O].image[ve].image;it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O+1,0,0,we.width,we.height,Ke,Ge,we.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O+1,Ue,we.width,we.height,0,Ke,Ge,we.data)}}else{it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ke,Ge,de[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ue,Ke,Ge,de[ve]);for(let O=0;O<at.length;O++){let Te=at[O];it?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O+1,0,0,Ke,Ge,Te.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O+1,Ue,Ke,Ge,Te.image[ve])}}}v(E,dt)&&y(n.TEXTURE_CUBE_MAP),ue.__version=fe.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Ie(T,E,V,pe,fe,ue){let Fe=r.convert(V.format,V.colorSpace),be=r.convert(V.type),Le=b(V.internalFormat,Fe,be,V.colorSpace);if(!i.get(E).__hasExternalTextures){let tt=Math.max(1,E.width>>ue),de=Math.max(1,E.height>>ue);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,ue,Le,tt,de,E.depth,0,Fe,be,null):t.texImage2D(fe,ue,Le,tt,de,0,Fe,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ne(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,fe,i.get(V).__webglTexture,0,me(E)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,fe,i.get(V).__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(T,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,T),E.depthBuffer&&!E.stencilBuffer){let pe=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(V||ne(E)){let fe=E.depthTexture;fe&&fe.isDepthTexture&&(fe.type===gs?pe=n.DEPTH_COMPONENT32F:fe.type===ms&&(pe=n.DEPTH_COMPONENT24));let ue=me(E);ne(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,pe,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,pe,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,pe,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(E.depthBuffer&&E.stencilBuffer){let pe=me(E);V&&ne(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,n.DEPTH24_STENCIL8,E.width,E.height):ne(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let pe=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let fe=0;fe<pe.length;fe++){let ue=pe[fe],Fe=r.convert(ue.format,ue.colorSpace),be=r.convert(ue.type),Le=b(ue.internalFormat,Fe,be,ue.colorSpace),We=me(E);V&&ne(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Le,E.width,E.height):ne(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,Le,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Le,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qe(T,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);let pe=i.get(E.depthTexture).__webglTexture,fe=me(E);if(E.depthTexture.format===Qs)ne(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0);else if(E.depthTexture.format===qr)ne(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function ze(T){let E=i.get(T),V=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Qe(E.__webglFramebuffer,T)}else if(V){E.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[pe]),E.__webglDepthbuffer[pe]=n.createRenderbuffer(),Ye(E.__webglDepthbuffer[pe],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),Ye(E.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(T,E,V){let pe=i.get(T);E!==void 0&&Ie(pe.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ze(T)}function N(T){let E=T.texture,V=i.get(T),pe=i.get(E);T.addEventListener("dispose",z),T.isWebGLMultipleRenderTargets!==!0&&(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=E.version,a.memory.textures++);let fe=T.isWebGLCubeRenderTarget===!0,ue=T.isWebGLMultipleRenderTargets===!0,Fe=m(T)||o;if(fe){V.__webglFramebuffer=[];for(let be=0;be<6;be++)if(o&&E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[be]=[];for(let Le=0;Le<E.mipmaps.length;Le++)V.__webglFramebuffer[be][Le]=n.createFramebuffer()}else V.__webglFramebuffer[be]=n.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let be=0;be<E.mipmaps.length;be++)V.__webglFramebuffer[be]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ue)if(s.drawBuffers){let be=T.texture;for(let Le=0,We=be.length;Le<We;Le++){let tt=i.get(be[Le]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&ne(T)===!1){let be=ue?E:[E];V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Le=0;Le<be.length;Le++){let We=be[Le];V.__webglColorRenderbuffer[Le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Le]);let tt=r.convert(We.format,We.colorSpace),de=r.convert(We.type),yt=b(We.internalFormat,tt,de,We.colorSpace,T.isXRRenderTarget===!0),dt=me(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,yt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,V.__webglColorRenderbuffer[Le])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),$(n.TEXTURE_CUBE_MAP,E,Fe);for(let be=0;be<6;be++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let Le=0;Le<E.mipmaps.length;Le++)Ie(V.__webglFramebuffer[be][Le],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Le);else Ie(V.__webglFramebuffer[be],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);v(E,Fe)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){let be=T.texture;for(let Le=0,We=be.length;Le<We;Le++){let tt=be[Le],de=i.get(tt);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),$(n.TEXTURE_2D,tt,Fe),Ie(V.__webglFramebuffer,T,tt,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,0),v(tt,Fe)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?be=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(be,pe.__webglTexture),$(be,E,Fe),o&&E.mipmaps&&E.mipmaps.length>0)for(let Le=0;Le<E.mipmaps.length;Le++)Ie(V.__webglFramebuffer[Le],T,E,n.COLOR_ATTACHMENT0,be,Le);else Ie(V.__webglFramebuffer,T,E,n.COLOR_ATTACHMENT0,be,0);v(E,Fe)&&y(be),t.unbindTexture()}T.depthBuffer&&ze(T)}function _e(T){let E=m(T)||o,V=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let pe=0,fe=V.length;pe<fe;pe++){let ue=V[pe];if(v(ue,E)){let Fe=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,be=i.get(ue).__webglTexture;t.bindTexture(Fe,be),y(Fe),t.unbindTexture()}}}function ie(T){if(o&&T.samples>0&&ne(T)===!1){let E=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],V=T.width,pe=T.height,fe=n.COLOR_BUFFER_BIT,ue=[],Fe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(T),Le=T.isWebGLMultipleRenderTargets===!0;if(Le)for(let We=0;We<E.length;We++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let We=0;We<E.length;We++){ue.push(n.COLOR_ATTACHMENT0+We),T.depthBuffer&&ue.push(Fe);let tt=be.__ignoreDepthValues!==void 0?be.__ignoreDepthValues:!1;if(tt===!1&&(T.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),Le&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[We]),tt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Fe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Fe])),Le){let de=i.get(E[We]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,V,pe,0,0,V,pe,fe,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Le)for(let We=0;We<E.length;We++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,be.__webglColorRenderbuffer[We]);let tt=i.get(E[We]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,tt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}}function me(T){return Math.min(s.maxSamples,T.samples)}function ne(T){let E=i.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ke(T){let E=a.render.frame;f.get(T)!==E&&(f.set(T,E),T.update())}function Ce(T,E){let V=T.colorSpace,pe=T.format,fe=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===hh||V!==Zi&&V!==ei&&(Et.getTransfer(V)===wt?o===!1?e.has("EXT_sRGB")===!0&&pe===mi?(T.format=hh,T.minFilter=jn,T.generateMipmaps=!1):E=al.sRGBToLinear(E):(pe!==mi||fe!==ys)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}this.allocateTextureUnit=I,this.resetTextureUnits=Z,this.setTexture2D=G,this.setTexture2DArray=K,this.setTexture3D=j,this.setTextureCube=Q,this.rebindTextures=$e,this.setupRenderTarget=N,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=ne}function K_(n,e,t){let i=t.isWebGL2;function s(r,a=ei){let o,l=Et.getTransfer(a);if(r===ys)return n.UNSIGNED_BYTE;if(r===kd)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Gd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Lm)return n.BYTE;if(r===Dm)return n.SHORT;if(r===tu)return n.UNSIGNED_SHORT;if(r===Hd)return n.INT;if(r===ms)return n.UNSIGNED_INT;if(r===gs)return n.FLOAT;if(r===gi)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Nm)return n.ALPHA;if(r===mi)return n.RGBA;if(r===Um)return n.LUMINANCE;if(r===Om)return n.LUMINANCE_ALPHA;if(r===Qs)return n.DEPTH_COMPONENT;if(r===qr)return n.DEPTH_STENCIL;if(r===hh)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Fm)return n.RED;if(r===Vd)return n.RED_INTEGER;if(r===Bm)return n.RG;if(r===Wd)return n.RG_INTEGER;if(r===Xd)return n.RGBA_INTEGER;if(r===Sc||r===bc||r===Tc||r===wc)if(l===wt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Sc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===bc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Tc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===wc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Sc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===bc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Tc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===wc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===af||r===of||r===lf||r===cf)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===af)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===of)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===lf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===cf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===qd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===hf||r===uf)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===hf)return l===wt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===uf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ff||r===df||r===pf||r===mf||r===gf||r===xf||r===yf||r===_f||r===vf||r===Mf||r===Ef||r===Sf||r===bf||r===Tf)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===ff)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===df)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===pf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===mf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===xf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===yf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===_f)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===vf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Mf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ef)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Sf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===bf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Tf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ac||r===wf||r===Af)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Ac)return l===wt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wf)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Af)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===zm||r===Rf||r===Cf||r===Pf)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Ac)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Rf)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Cf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Pf)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ks?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var bh=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},bt=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q_={type:"move"},Ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(h,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let f=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],u=f.position.distanceTo(c.position),p=.02,g=.005;h.inputState.pinching&&u>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Th=class extends vs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,f=null,c=null,u=null,p=null,g=null,x=t.getContextAttributes(),m=null,d=null,v=[],y=[],b=new oe,C=null,A=new yn;A.layers.enable(1),A.viewport=new Ot;let R=new yn;R.layers.enable(2),R.viewport=new Ot;let z=[A,R],M=new bh;M.layers.enable(1),M.layers.enable(2);let S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let he=v[$];return he===void 0&&(he=new Ta,v[$]=he),he.getTargetRaySpace()},this.getControllerGrip=function($){let he=v[$];return he===void 0&&(he=new Ta,v[$]=he),he.getGripSpace()},this.getHand=function($){let he=v[$];return he===void 0&&(he=new Ta,v[$]=he),he.getHandSpace()};function H($){let he=y.indexOf($.inputSource);if(he===-1)return;let Re=v[he];Re!==void 0&&(Re.update($.inputSource,$.frame,h||a),Re.dispatchEvent({type:$.type,data:$.inputSource}))}function Z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",I);for(let $=0;$<v.length;$++){let he=y[$];he!==null&&(y[$]=null,v[$].disconnect(he))}S=null,U=null,e.setRenderTarget(m),p=null,u=null,c=null,s=null,d=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return c},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let he={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Rn(p.framebufferWidth,p.framebufferHeight,{format:mi,type:ys,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let he=null,Re=null,Be=null;x.depth&&(Be=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?qr:Qs,Re=x.stencil?Ks:ms);let Ie={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};c=new XRWebGLBinding(s,t),u=c.createProjectionLayer(Ie),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),d=new Rn(u.textureWidth,u.textureHeight,{format:mi,type:ys,depthTexture:new ml(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ye=e.properties.get(d);Ye.__ignoreDepthValues=u.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I($){for(let he=0;he<$.removed.length;he++){let Re=$.removed[he],Be=y.indexOf(Re);Be>=0&&(y[Be]=null,v[Be].disconnect(Re))}for(let he=0;he<$.added.length;he++){let Re=$.added[he],Be=y.indexOf(Re);if(Be===-1){for(let Ye=0;Ye<v.length;Ye++)if(Ye>=y.length){y.push(Re),Be=Ye;break}else if(y[Ye]===null){y[Ye]=Re,Be=Ye;break}if(Be===-1)break}let Ie=v[Be];Ie&&Ie.connect(Re)}}let B=new P,G=new P;function K($,he,Re){B.setFromMatrixPosition(he.matrixWorld),G.setFromMatrixPosition(Re.matrixWorld);let Be=B.distanceTo(G),Ie=he.projectionMatrix.elements,Ye=Re.projectionMatrix.elements,Qe=Ie[14]/(Ie[10]-1),ze=Ie[14]/(Ie[10]+1),$e=(Ie[9]+1)/Ie[5],N=(Ie[9]-1)/Ie[5],_e=(Ie[8]-1)/Ie[0],ie=(Ye[8]+1)/Ye[0],me=Qe*_e,ne=Qe*ie,ke=Be/(-_e+ie),Ce=ke*-_e;he.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ce),$.translateZ(ke),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert();let T=Qe+ke,E=ze+ke,V=me-Ce,pe=ne+(Be-Ce),fe=$e*ze/E*T,ue=N*ze/E*T;$.projectionMatrix.makePerspective(V,pe,fe,ue,T,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}function j($,he){he===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(he.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;M.near=R.near=A.near=$.near,M.far=R.far=A.far=$.far,(S!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,U=M.far);let he=$.parent,Re=M.cameras;j(M,he);for(let Be=0;Be<Re.length;Be++)j(Re[Be],he);Re.length===2?K(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),Q($,M,he)};function Q($,he,Re){Re===null?$.matrix.copy(he.matrixWorld):($.matrix.copy(Re.matrixWorld),$.matrix.invert(),$.matrix.multiply(he.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(he.projectionMatrix),$.projectionMatrixInverse.copy(he.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Pa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)};let ce=null;function le($,he){if(f=he.getViewerPose(h||a),g=he,f!==null){let Re=f.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let Be=!1;Re.length!==M.cameras.length&&(M.cameras.length=0,Be=!0);for(let Ie=0;Ie<Re.length;Ie++){let Ye=Re[Ie],Qe=null;if(p!==null)Qe=p.getViewport(Ye);else{let $e=c.getViewSubImage(u,Ye);Qe=$e.viewport,Ie===0&&(e.setRenderTargetTextures(d,$e.colorTexture,u.ignoreDepthValues?void 0:$e.depthStencilTexture),e.setRenderTarget(d))}let ze=z[Ie];ze===void 0&&(ze=new yn,ze.layers.enable(Ie),ze.viewport=new Ot,z[Ie]=ze),ze.matrix.fromArray(Ye.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ye.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Ie===0&&(M.matrix.copy(ze.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Be===!0&&M.cameras.push(ze)}}for(let Re=0;Re<v.length;Re++){let Be=y[Re],Ie=v[Re];Be!==null&&Ie!==void 0&&Ie.update(Be,he,h||a)}ce&&ce($,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),g=null}let Se=new jd;Se.setAnimationLoop(le),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}};function j_(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Qd(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,y,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),c(m,d)):d.isMeshPhongMaterial?(r(m,d),f(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,v,y):d.isSpriteMaterial?h(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===sn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===sn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*y,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function c(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===sn&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ev(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,y){let b=y.program;i.uniformBlockBinding(v,b)}function h(v,y){let b=s[v.id];b===void 0&&(g(v),b=f(v),s[v.id]=b,v.addEventListener("dispose",m));let C=y.program;i.updateUBOMapping(v,C);let A=e.render.frame;r[v.id]!==A&&(u(v),r[v.id]=A)}function f(v){let y=c();v.__bindingPointIndex=y;let b=n.createBuffer(),C=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,b),b}function c(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=s[v.id],b=v.uniforms,C=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,R=b.length;A<R;A++){let z=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,S=z.length;M<S;M++){let U=z[M];if(p(U,A,M,C)===!0){let H=U.__offset,Z=Array.isArray(U.value)?U.value:[U.value],I=0;for(let B=0;B<Z.length;B++){let G=Z[B],K=x(G);typeof G=="number"||typeof G=="boolean"?(U.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,H+I,U.__data)):G.isMatrix3?(U.__data[0]=G.elements[0],U.__data[1]=G.elements[1],U.__data[2]=G.elements[2],U.__data[3]=0,U.__data[4]=G.elements[3],U.__data[5]=G.elements[4],U.__data[6]=G.elements[5],U.__data[7]=0,U.__data[8]=G.elements[6],U.__data[9]=G.elements[7],U.__data[10]=G.elements[8],U.__data[11]=0):(G.toArray(U.__data,I),I+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,y,b,C){let A=v.value,R=y+"_"+b;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{let z=C[R];if(typeof A=="number"||typeof A=="boolean"){if(z!==A)return C[R]=A,!0}else if(z.equals(A)===!1)return z.copy(A),!0}return!1}function g(v){let y=v.uniforms,b=0,C=16;for(let R=0,z=y.length;R<z;R++){let M=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,U=M.length;S<U;S++){let H=M[S],Z=Array.isArray(H.value)?H.value:[H.value];for(let I=0,B=Z.length;I<B;I++){let G=Z[I],K=x(G),j=b%C;j!==0&&C-j<K.boundary&&(b+=C-j),H.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=K.storage}}}let A=b%C;return A>0&&(b+=C-A),v.__size=b,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:h,dispose:d}}var Da=class{constructor(e={}){let{canvas:t=h0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,d=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this._useLegacyLights=!1,this.toneMapping=xs,this.toneMappingExposure=1;let y=this,b=!1,C=0,A=0,R=null,z=-1,M=null,S=new Ot,U=new Ot,H=null,Z=new De(0),I=0,B=t.width,G=t.height,K=1,j=null,Q=null,ce=new Ot(0,0,B,G),le=new Ot(0,0,B,G),Se=!1,$=new La,he=!1,Re=!1,Be=null,Ie=new kt,Ye=new oe,Qe=new P,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function $e(){return R===null?K:1}let N=i;function _e(w,k){for(let Y=0;Y<w.length;Y++){let J=w[Y],X=t.getContext(J,k);if(X!==null)return X}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$h}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",Te,!1),N===null){let k=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&k.shift(),N=_e(k,w),N===null)throw _e(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ie,me,ne,ke,Ce,T,E,V,pe,fe,ue,Fe,be,Le,We,tt,de,yt,dt,Ke,Ge,Ue,it,St;function Vt(){ie=new _y(N),me=new dy(N,ie,e),ie.init(me),Ue=new K_(N,ie,me),ne=new J_(N,ie,me),ke=new Ey(N),Ce=new F_,T=new $_(N,ie,ne,Ce,me,Ue,ke),E=new my(y),V=new yy(y),pe=new P0(N,me),it=new uy(N,ie,pe,me),fe=new vy(N,pe,ke,it),ue=new wy(N,fe,pe,ke),dt=new Ty(N,me,T),tt=new py(Ce),Fe=new O_(y,E,V,ie,me,it,tt),be=new j_(y,Ce),Le=new z_,We=new X_(ie,me),yt=new hy(y,E,V,ne,ue,u,l),de=new Z_(y,ue,me),St=new ev(N,ke,me,ne),Ke=new fy(N,ie,ke,me),Ge=new My(N,ie,ke,me),ke.programs=Fe.programs,y.capabilities=me,y.extensions=ie,y.properties=Ce,y.renderLists=Le,y.shadowMap=de,y.state=ne,y.info=ke}Vt();let at=new Th(y,N);this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=ie.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ie.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize(B,G,!1))},this.getSize=function(w){return w.set(B,G)},this.setSize=function(w,k,Y=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,G=k,t.width=Math.floor(w*K),t.height=Math.floor(k*K),Y===!0&&(t.style.width=w+"px",t.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(B*K,G*K).floor()},this.setDrawingBufferSize=function(w,k,Y){B=w,G=k,K=Y,t.width=Math.floor(w*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(S)},this.getViewport=function(w){return w.copy(ce)},this.setViewport=function(w,k,Y,J){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,k,Y,J),ne.viewport(S.copy(ce).multiplyScalar(K).floor())},this.getScissor=function(w){return w.copy(le)},this.setScissor=function(w,k,Y,J){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,k,Y,J),ne.scissor(U.copy(le).multiplyScalar(K).floor())},this.getScissorTest=function(){return Se},this.setScissorTest=function(w){ne.setScissorTest(Se=w)},this.setOpaqueSort=function(w){j=w},this.setTransparentSort=function(w){Q=w},this.getClearColor=function(w){return w.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(w=!0,k=!0,Y=!0){let J=0;if(w){let X=!1;if(R!==null){let Pe=R.texture.format;X=Pe===Xd||Pe===Wd||Pe===Vd}if(X){let Pe=R.texture.type,He=Pe===ys||Pe===ms||Pe===tu||Pe===Ks||Pe===kd||Pe===Gd,qe=yt.getClearColor(),Je=yt.getClearAlpha(),rt=qe.r,je=qe.g,nt=qe.b;He?(p[0]=rt,p[1]=je,p[2]=nt,p[3]=Je,N.clearBufferuiv(N.COLOR,0,p)):(g[0]=rt,g[1]=je,g[2]=nt,g[3]=Je,N.clearBufferiv(N.COLOR,0,g))}else J|=N.COLOR_BUFFER_BIT}k&&(J|=N.DEPTH_BUFFER_BIT),Y&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Le.dispose(),We.dispose(),Ce.dispose(),E.dispose(),V.dispose(),ue.dispose(),it.dispose(),St.dispose(),Fe.dispose(),at.dispose(),at.removeEventListener("sessionstart",Sn),at.removeEventListener("sessionend",Ct),Be&&(Be.dispose(),Be=null),bn.stop()};function ve(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=ke.autoReset,k=de.enabled,Y=de.autoUpdate,J=de.needsUpdate,X=de.type;Vt(),ke.autoReset=w,de.enabled=k,de.autoUpdate=Y,de.needsUpdate=J,de.type=X}function Te(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function we(w){let k=w.target;k.removeEventListener("dispose",we),Ze(k)}function Ze(w){Xe(w),Ce.remove(w)}function Xe(w){let k=Ce.get(w).programs;k!==void 0&&(k.forEach(function(Y){Fe.releaseProgram(Y)}),w.isShaderMaterial&&Fe.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,Y,J,X,Pe){k===null&&(k=ze);let He=X.isMesh&&X.matrixWorld.determinant()<0,qe=Qp(w,k,Y,J,X);ne.setMaterial(J,He);let Je=Y.index,rt=1;if(J.wireframe===!0){if(Je=fe.getWireframeAttribute(Y),Je===void 0)return;rt=2}let je=Y.drawRange,nt=Y.attributes.position,qt=je.start*rt,zn=(je.start+je.count)*rt;Pe!==null&&(qt=Math.max(qt,Pe.start*rt),zn=Math.min(zn,(Pe.start+Pe.count)*rt)),Je!==null?(qt=Math.max(qt,0),zn=Math.min(zn,Je.count)):nt!=null&&(qt=Math.max(qt,0),zn=Math.min(zn,nt.count));let tn=zn-qt;if(tn<0||tn===1/0)return;it.setup(X,J,qe,Y,Je);let zi,zt=Ke;if(Je!==null&&(zi=pe.get(Je),zt=Ge,zt.setIndex(zi)),X.isMesh)J.wireframe===!0?(ne.setLineWidth(J.wireframeLinewidth*$e()),zt.setMode(N.LINES)):zt.setMode(N.TRIANGLES);else if(X.isLine){let ot=J.linewidth;ot===void 0&&(ot=1),ne.setLineWidth(ot*$e()),X.isLineSegments?zt.setMode(N.LINES):X.isLineLoop?zt.setMode(N.LINE_LOOP):zt.setMode(N.LINE_STRIP)}else X.isPoints?zt.setMode(N.POINTS):X.isSprite&&zt.setMode(N.TRIANGLES);if(X.isBatchedMesh)zt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)zt.renderInstances(qt,tn,X.count);else if(Y.isInstancedBufferGeometry){let ot=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,yc=Math.min(Y.instanceCount,ot);zt.renderInstances(qt,tn,yc)}else zt.render(qt,tn)};function At(w,k,Y){w.transparent===!0&&w.side===_n&&w.forceSinglePass===!1?(w.side=sn,w.needsUpdate=!0,yo(w,k,Y),w.side=_s,w.needsUpdate=!0,yo(w,k,Y),w.side=_n):yo(w,k,Y)}this.compile=function(w,k,Y=null){Y===null&&(Y=w),m=We.get(Y),m.init(),v.push(m),Y.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),w!==Y&&w.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights(y._useLegacyLights);let J=new Set;return w.traverse(function(X){let Pe=X.material;if(Pe)if(Array.isArray(Pe))for(let He=0;He<Pe.length;He++){let qe=Pe[He];At(qe,Y,X),J.add(qe)}else At(Pe,Y,X),J.add(Pe)}),v.pop(),m=null,J},this.compileAsync=function(w,k,Y=null){let J=this.compile(w,k,Y);return new Promise(X=>{function Pe(){if(J.forEach(function(He){Ce.get(He).currentProgram.isReady()&&J.delete(He)}),J.size===0){X(w);return}setTimeout(Pe,10)}ie.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Rt=null;function en(w){Rt&&Rt(w)}function Sn(){bn.stop()}function Ct(){bn.start()}let bn=new jd;bn.setAnimationLoop(en),typeof self!="undefined"&&bn.setContext(self),this.setAnimationLoop=function(w){Rt=w,at.setAnimationLoop(w),w===null?bn.stop():bn.start()},at.addEventListener("sessionstart",Sn),at.addEventListener("sessionend",Ct),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(k),k=at.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,k,R),m=We.get(w,v.length),m.init(),v.push(m),Ie.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),$.setFromProjectionMatrix(Ie),Re=this.localClippingEnabled,he=tt.init(this.clippingPlanes,Re),x=Le.get(w,d.length),x.init(),d.push(x),Ai(w,k,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(j,Q),this.info.render.frame++,he===!0&&tt.beginShadows();let Y=m.state.shadowsArray;if(de.render(Y,w,k),he===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset(),yt.render(x,w),m.setupLights(y._useLegacyLights),k.isArrayCamera){let J=k.cameras;for(let X=0,Pe=J.length;X<Pe;X++){let He=J[X];Yu(x,w,He,He.viewport)}}else Yu(x,w,k);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(y,w,k),it.resetDefaultState(),z=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function Ai(w,k,Y,J){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){J&&Qe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ie);let He=ue.update(w),qe=w.material;qe.visible&&x.push(w,He,qe,Y,Qe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){let He=ue.update(w),qe=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Qe.copy(w.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Qe.copy(He.boundingSphere.center)),Qe.applyMatrix4(w.matrixWorld).applyMatrix4(Ie)),Array.isArray(qe)){let Je=He.groups;for(let rt=0,je=Je.length;rt<je;rt++){let nt=Je[rt],qt=qe[nt.materialIndex];qt&&qt.visible&&x.push(w,He,qt,Y,Qe.z,nt)}}else qe.visible&&x.push(w,He,qe,Y,Qe.z,null)}}let Pe=w.children;for(let He=0,qe=Pe.length;He<qe;He++)Ai(Pe[He],k,Y,J)}function Yu(w,k,Y,J){let X=w.opaque,Pe=w.transmissive,He=w.transparent;m.setupLightsView(Y),he===!0&&tt.setGlobalState(y.clippingPlanes,Y),Pe.length>0&&Kp(X,Pe,k,Y),J&&ne.viewport(S.copy(J)),X.length>0&&xo(X,k,Y),Pe.length>0&&xo(Pe,k,Y),He.length>0&&xo(He,k,Y),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Kp(w,k,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;let Pe=me.isWebGL2;Be===null&&(Be=new Rn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")?gi:ys,minFilter:Ca,samples:Pe?4:0})),y.getDrawingBufferSize(Ye),Pe?Be.setSize(Ye.x,Ye.y):Be.setSize(sl(Ye.x),sl(Ye.y));let He=y.getRenderTarget();y.setRenderTarget(Be),y.getClearColor(Z),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear();let qe=y.toneMapping;y.toneMapping=xs,xo(w,Y,J),T.updateMultisampleRenderTarget(Be),T.updateRenderTargetMipmap(Be);let Je=!1;for(let rt=0,je=k.length;rt<je;rt++){let nt=k[rt],qt=nt.object,zn=nt.geometry,tn=nt.material,zi=nt.group;if(tn.side===_n&&qt.layers.test(J.layers)){let zt=tn.side;tn.side=sn,tn.needsUpdate=!0,Zu(qt,Y,J,zn,tn,zi),tn.side=zt,tn.needsUpdate=!0,Je=!0}}Je===!0&&(T.updateMultisampleRenderTarget(Be),T.updateRenderTargetMipmap(Be)),y.setRenderTarget(He),y.setClearColor(Z,I),y.toneMapping=qe}function xo(w,k,Y){let J=k.isScene===!0?k.overrideMaterial:null;for(let X=0,Pe=w.length;X<Pe;X++){let He=w[X],qe=He.object,Je=He.geometry,rt=J===null?He.material:J,je=He.group;qe.layers.test(Y.layers)&&Zu(qe,k,Y,Je,rt,je)}}function Zu(w,k,Y,J,X,Pe){w.onBeforeRender(y,k,Y,J,X,Pe),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(y,k,Y,J,w,Pe),X.transparent===!0&&X.side===_n&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,y.renderBufferDirect(Y,k,J,X,w,Pe),X.side=_s,X.needsUpdate=!0,y.renderBufferDirect(Y,k,J,X,w,Pe),X.side=_n):y.renderBufferDirect(Y,k,J,X,w,Pe),w.onAfterRender(y,k,Y,J,X,Pe)}function yo(w,k,Y){k.isScene!==!0&&(k=ze);let J=Ce.get(w),X=m.state.lights,Pe=m.state.shadowsArray,He=X.state.version,qe=Fe.getParameters(w,X.state,Pe,k,Y),Je=Fe.getProgramCacheKey(qe),rt=J.programs;J.environment=w.isMeshStandardMaterial?k.environment:null,J.fog=k.fog,J.envMap=(w.isMeshStandardMaterial?V:E).get(w.envMap||J.environment),rt===void 0&&(w.addEventListener("dispose",we),rt=new Map,J.programs=rt);let je=rt.get(Je);if(je!==void 0){if(J.currentProgram===je&&J.lightsStateVersion===He)return $u(w,qe),je}else qe.uniforms=Fe.getUniforms(w),w.onBuild(Y,qe,y),w.onBeforeCompile(qe,y),je=Fe.acquireProgram(qe,Je),rt.set(Je,je),J.uniforms=qe.uniforms;let nt=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(nt.clippingPlanes=tt.uniform),$u(w,qe),J.needsLights=em(w),J.lightsStateVersion=He,J.needsLights&&(nt.ambientLightColor.value=X.state.ambient,nt.lightProbe.value=X.state.probe,nt.directionalLights.value=X.state.directional,nt.directionalLightShadows.value=X.state.directionalShadow,nt.spotLights.value=X.state.spot,nt.spotLightShadows.value=X.state.spotShadow,nt.rectAreaLights.value=X.state.rectArea,nt.ltc_1.value=X.state.rectAreaLTC1,nt.ltc_2.value=X.state.rectAreaLTC2,nt.pointLights.value=X.state.point,nt.pointLightShadows.value=X.state.pointShadow,nt.hemisphereLights.value=X.state.hemi,nt.directionalShadowMap.value=X.state.directionalShadowMap,nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,nt.spotShadowMap.value=X.state.spotShadowMap,nt.spotLightMatrix.value=X.state.spotLightMatrix,nt.spotLightMap.value=X.state.spotLightMap,nt.pointShadowMap.value=X.state.pointShadowMap,nt.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=je,J.uniformsList=null,je}function Ju(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Vr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function $u(w,k){let Y=Ce.get(w);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Qp(w,k,Y,J,X){k.isScene!==!0&&(k=ze),T.resetTextureUnits();let Pe=k.fog,He=J.isMeshStandardMaterial?k.environment:null,qe=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Zi,Je=(J.isMeshStandardMaterial?V:E).get(J.envMap||He),rt=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,je=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),nt=!!Y.morphAttributes.position,qt=!!Y.morphAttributes.normal,zn=!!Y.morphAttributes.color,tn=xs;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(tn=y.toneMapping);let zi=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,zt=zi!==void 0?zi.length:0,ot=Ce.get(J),yc=m.state.lights;if(he===!0&&(Re===!0||w!==M)){let Kn=w===M&&J.id===z;tt.setState(J,w,Kn)}let Wt=!1;J.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==yc.state.version||ot.outputColorSpace!==qe||X.isBatchedMesh&&ot.batching===!1||!X.isBatchedMesh&&ot.batching===!0||X.isInstancedMesh&&ot.instancing===!1||!X.isInstancedMesh&&ot.instancing===!0||X.isSkinnedMesh&&ot.skinning===!1||!X.isSkinnedMesh&&ot.skinning===!0||X.isInstancedMesh&&ot.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ot.instancingColor===!1&&X.instanceColor!==null||ot.envMap!==Je||J.fog===!0&&ot.fog!==Pe||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==tt.numPlanes||ot.numIntersection!==tt.numIntersection)||ot.vertexAlphas!==rt||ot.vertexTangents!==je||ot.morphTargets!==nt||ot.morphNormals!==qt||ot.morphColors!==zn||ot.toneMapping!==tn||me.isWebGL2===!0&&ot.morphTargetsCount!==zt)&&(Wt=!0):(Wt=!0,ot.__version=J.version);let ks=ot.currentProgram;Wt===!0&&(ks=yo(J,k,X));let Ku=!1,da=!1,_c=!1,mn=ks.getUniforms(),Gs=ot.uniforms;if(ne.useProgram(ks.program)&&(Ku=!0,da=!0,_c=!0),J.id!==z&&(z=J.id,da=!0),Ku||M!==w){mn.setValue(N,"projectionMatrix",w.projectionMatrix),mn.setValue(N,"viewMatrix",w.matrixWorldInverse);let Kn=mn.map.cameraPosition;Kn!==void 0&&Kn.setValue(N,Qe.setFromMatrixPosition(w.matrixWorld)),me.logarithmicDepthBuffer&&mn.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&mn.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,da=!0,_c=!0)}if(X.isSkinnedMesh){mn.setOptional(N,X,"bindMatrix"),mn.setOptional(N,X,"bindMatrixInverse");let Kn=X.skeleton;Kn&&(me.floatVertexTextures?(Kn.boneTexture===null&&Kn.computeBoneTexture(),mn.setValue(N,"boneTexture",Kn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(mn.setOptional(N,X,"batchingTexture"),mn.setValue(N,"batchingTexture",X._matricesTexture,T));let vc=Y.morphAttributes;if((vc.position!==void 0||vc.normal!==void 0||vc.color!==void 0&&me.isWebGL2===!0)&&dt.update(X,Y,ks),(da||ot.receiveShadow!==X.receiveShadow)&&(ot.receiveShadow=X.receiveShadow,mn.setValue(N,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Gs.envMap.value=Je,Gs.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),da&&(mn.setValue(N,"toneMappingExposure",y.toneMappingExposure),ot.needsLights&&jp(Gs,_c),Pe&&J.fog===!0&&be.refreshFogUniforms(Gs,Pe),be.refreshMaterialUniforms(Gs,J,K,G,Be),Vr.upload(N,Ju(ot),Gs,T)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Vr.upload(N,Ju(ot),Gs,T),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&mn.setValue(N,"center",X.center),mn.setValue(N,"modelViewMatrix",X.modelViewMatrix),mn.setValue(N,"normalMatrix",X.normalMatrix),mn.setValue(N,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Kn=J.uniformsGroups;for(let Mc=0,tm=Kn.length;Mc<tm;Mc++)if(me.isWebGL2){let Qu=Kn[Mc];St.update(Qu,ks),St.bind(Qu,ks)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ks}function jp(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function em(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,k,Y){Ce.get(w.texture).__webglTexture=k,Ce.get(w.depthTexture).__webglTexture=Y;let J=Ce.get(w);J.__hasExternalTextures=!0,J.__hasExternalTextures&&(J.__autoAllocateDepthBuffer=Y===void 0,J.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,k){let Y=Ce.get(w);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,Y=0){R=w,C=k,A=Y;let J=!0,X=null,Pe=!1,He=!1;if(w){let Je=Ce.get(w);Je.__useDefaultFramebuffer!==void 0?(ne.bindFramebuffer(N.FRAMEBUFFER,null),J=!1):Je.__webglFramebuffer===void 0?T.setupRenderTarget(w):Je.__hasExternalTextures&&T.rebindTextures(w,Ce.get(w.texture).__webglTexture,Ce.get(w.depthTexture).__webglTexture);let rt=w.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(He=!0);let je=Ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(je[k])?X=je[k][Y]:X=je[k],Pe=!0):me.isWebGL2&&w.samples>0&&T.useMultisampledRTT(w)===!1?X=Ce.get(w).__webglMultisampledFramebuffer:Array.isArray(je)?X=je[Y]:X=je,S.copy(w.viewport),U.copy(w.scissor),H=w.scissorTest}else S.copy(ce).multiplyScalar(K).floor(),U.copy(le).multiplyScalar(K).floor(),H=Se;if(ne.bindFramebuffer(N.FRAMEBUFFER,X)&&me.drawBuffers&&J&&ne.drawBuffers(w,X),ne.viewport(S),ne.scissor(U),ne.setScissorTest(H),Pe){let Je=Ce.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,Je.__webglTexture,Y)}else if(He){let Je=Ce.get(w.texture),rt=k||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Je.__webglTexture,Y||0,rt)}z=-1},this.readRenderTargetPixels=function(w,k,Y,J,X,Pe,He){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&He!==void 0&&(qe=qe[He]),qe){ne.bindFramebuffer(N.FRAMEBUFFER,qe);try{let Je=w.texture,rt=Je.format,je=Je.type;if(rt!==mi&&Ue.convert(rt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let nt=je===gi&&(ie.has("EXT_color_buffer_half_float")||me.isWebGL2&&ie.has("EXT_color_buffer_float"));if(je!==ys&&Ue.convert(je)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(je===gs&&(me.isWebGL2||ie.has("OES_texture_float")||ie.has("WEBGL_color_buffer_float")))&&!nt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-J&&Y>=0&&Y<=w.height-X&&N.readPixels(k,Y,J,X,Ue.convert(rt),Ue.convert(je),Pe)}finally{let Je=R!==null?Ce.get(R).__webglFramebuffer:null;ne.bindFramebuffer(N.FRAMEBUFFER,Je)}}},this.copyFramebufferToTexture=function(w,k,Y=0){let J=Math.pow(2,-Y),X=Math.floor(k.image.width*J),Pe=Math.floor(k.image.height*J);T.setTexture2D(k,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,w.x,w.y,X,Pe),ne.unbindTexture()},this.copyTextureToTexture=function(w,k,Y,J=0){let X=k.image.width,Pe=k.image.height,He=Ue.convert(Y.format),qe=Ue.convert(Y.type);T.setTexture2D(Y,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment),k.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,J,w.x,w.y,X,Pe,He,qe,k.image.data):k.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,J,w.x,w.y,k.mipmaps[0].width,k.mipmaps[0].height,He,k.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,J,w.x,w.y,He,qe,k.image),J===0&&Y.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),ne.unbindTexture()},this.copyTextureToTexture3D=function(w,k,Y,J,X=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Pe=w.max.x-w.min.x+1,He=w.max.y-w.min.y+1,qe=w.max.z-w.min.z+1,Je=Ue.convert(J.format),rt=Ue.convert(J.type),je;if(J.isData3DTexture)T.setTexture3D(J,0),je=N.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)T.setTexture2DArray(J,0),je=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,J.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,J.unpackAlignment);let nt=N.getParameter(N.UNPACK_ROW_LENGTH),qt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),zn=N.getParameter(N.UNPACK_SKIP_PIXELS),tn=N.getParameter(N.UNPACK_SKIP_ROWS),zi=N.getParameter(N.UNPACK_SKIP_IMAGES),zt=Y.isCompressedTexture?Y.mipmaps[X]:Y.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,zt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,zt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,w.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,w.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,w.min.z),Y.isDataTexture||Y.isData3DTexture?N.texSubImage3D(je,X,k.x,k.y,k.z,Pe,He,qe,Je,rt,zt.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(je,X,k.x,k.y,k.z,Pe,He,qe,Je,zt.data)):N.texSubImage3D(je,X,k.x,k.y,k.z,Pe,He,qe,Je,rt,zt),N.pixelStorei(N.UNPACK_ROW_LENGTH,nt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,qt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,zn),N.pixelStorei(N.UNPACK_SKIP_ROWS,tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,zi),X===0&&J.generateMipmaps&&N.generateMipmap(je),ne.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),ne.unbindTexture()},this.resetState=function(){C=0,A=0,R=null,ne.reset(),it.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===nu?"display-p3":"srgb",t.unpackColorSpace=Et.workingColorSpace===Dl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Jt?js:Yd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===js?Jt:Zi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},wh=class extends Da{};wh.prototype.isWebGL1Renderer=!0;var gl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$r=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},xl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ch,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new P,Na=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ci(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ua=class extends Li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nr,ya=new P,Ur=new P,Or=new P,Fr=new oe,_a=new oe,rp=new kt,ko=new P,va=new P,Go=new P,vd=new oe,Kc=new oe,Md=new oe,yl=class extends rn{constructor(e=new Ua){if(super(),this.isSprite=!0,this.type="Sprite",Nr===void 0){Nr=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xl(t,5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute("position",new Na(i,3,0,!1)),Nr.setAttribute("uv",new Na(i,2,3,!1))}this.geometry=Nr,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),rp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Or.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Vo(ko.set(-.5,-.5,0),Or,a,Ur,s,r),Vo(va.set(.5,-.5,0),Or,a,Ur,s,r),Vo(Go.set(.5,.5,0),Or,a,Ur,s,r),vd.set(0,0),Kc.set(1,0),Md.set(1,1);let o=e.ray.intersectTriangle(ko,va,Go,!1,ya);if(o===null&&(Vo(va.set(-.5,.5,0),Or,a,Ur,s,r),Kc.set(0,1),o=e.ray.intersectTriangle(ko,Go,va,!1,ya),o===null))return;let l=e.ray.origin.distanceTo(ya);l<e.near||l>e.far||t.push({distance:l,point:ya.clone(),uv:$s.getInterpolation(ya,ko,va,Go,vd,Kc,Md,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Vo(n,e,t,i,s,r){Fr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(_a.x=r*Fr.x-s*Fr.y,_a.y=s*Fr.x+r*Fr.y):_a.copy(Fr),n.copy(e),n.x+=_a.x,n.y+=_a.y,n.applyMatrix4(rp)}var Oa=class extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ed=new P,Sd=new P,bd=new kt,Qc=new Ia,Wo=new nr,Ah=class extends rn{constructor(e=new Lt,t=new Oa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ed.fromBufferAttribute(t,s-1),Sd.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ed.distanceTo(Sd);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;bd.copy(s).invert(),Qc.copy(e.ray).applyMatrix4(bd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=new P,f=new P,c=new P,u=new P,p=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){let d=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let y=d,b=v-1;y<b;y+=p){let C=g.getX(y),A=g.getX(y+1);if(h.fromBufferAttribute(m,C),f.fromBufferAttribute(m,A),Qc.distanceSqToSegment(h,f,u,c)>l)continue;u.applyMatrix4(this.matrixWorld);let z=e.ray.origin.distanceTo(u);z<e.near||z>e.far||t.push({distance:z,point:c.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let y=d,b=v-1;y<b;y+=p){if(h.fromBufferAttribute(m,y),f.fromBufferAttribute(m,y+1),Qc.distanceSqToSegment(h,f,u,c)>l)continue;u.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(u);A<e.near||A>e.far||t.push({distance:A,point:c.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Td=new P,wd=new P,_l=class extends Ah{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Td.fromBufferAttribute(t,s),wd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Td.distanceTo(wd);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kr=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ad=new kt,Rh=new Ia,Xo=new nr,qo=new P,Fa=class extends rn{constructor(e=new Lt,t=new Kr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,e.ray.intersectsSphere(Xo)===!1)return;Ad.copy(s).invert(),Rh.copy(e.ray).applyMatrix4(Ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,c=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=u,x=p;g<x;g++){let m=h.getX(g);qo.fromBufferAttribute(c,m),Rd(qo,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,x=p;g<x;g++)qo.fromBufferAttribute(c,g),Rd(qo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rd(n,e,t,i,s,r,a){let o=Rh.distanceSqToPoint(n);if(o<t){let l=new P;Rh.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var vl=class extends ti{constructor(e,t,i,s,r,a,o,l,h){super(e,t,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,p=(a-f)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new oe:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new P,s=[],r=[],a=[],o=new P,l=new kt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),c=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=h&&(h=f,i.set(1,0,0)),c<=h&&(h=c,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Kt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Kt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ba=class extends ni{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new oe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=l-this.aX,p=h-this.aY;l=u*f-p*c+this.aX,h=u*c+p*f+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ch=class extends Ba{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ru(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,f,c){let u=(a-r)/h-(o-r)/(h+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+c)+(l-o)/c;u*=f,p*=f,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Yo=new P,jc=new ru,eh=new ru,th=new ru,Ph=class extends ni{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(Yo.subVectors(s[0],s[1]).add(s[0]),h=Yo);let c=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Yo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(c),p),x=Math.pow(c.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(f),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),jc.initNonuniformCatmullRom(h.x,c.x,u.x,f.x,g,x,m),eh.initNonuniformCatmullRom(h.y,c.y,u.y,f.y,g,x,m),th.initNonuniformCatmullRom(h.z,c.z,u.z,f.z,g,x,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(h.x,c.x,u.x,f.x,this.tension),eh.initCatmullRom(h.y,c.y,u.y,f.y,this.tension),th.initCatmullRom(h.z,c.z,u.z,f.z,this.tension));return i.set(jc.calc(l),eh.calc(l),th.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function tv(n,e){let t=1-n;return t*t*e}function nv(n,e){return 2*(1-n)*n*e}function iv(n,e){return n*n*e}function wa(n,e,t,i){return tv(n,e)+nv(n,t)+iv(n,i)}function sv(n,e){let t=1-n;return t*t*t*e}function rv(n,e){let t=1-n;return 3*t*t*n*e}function av(n,e){return 3*(1-n)*n*n*e}function ov(n,e){return n*n*n*e}function Aa(n,e,t,i,s){return sv(n,e)+rv(n,t)+av(n,i)+ov(n,s)}var Ml=class extends ni{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Aa(e,s.x,r.x,a.x,o.x),Aa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ih=class extends ni{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Aa(e,s.x,r.x,a.x,o.x),Aa(e,s.y,r.y,a.y,o.y),Aa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends ni{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lh=class extends ni{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends ni{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dh=class extends ni{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y),wa(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],c=s[a>s.length-3?s.length-1:a+2];return i.set(Cd(o,l.x,h.x,f.x,c.x),Cd(o,l.y,h.y,f.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},Nh=Object.freeze({__proto__:null,ArcCurve:Ch,CatmullRomCurve3:Ph,CubicBezierCurve:Ml,CubicBezierCurve3:Ih,EllipseCurve:Ba,LineCurve:El,LineCurve3:Lh,QuadraticBezierCurve:Sl,QuadraticBezierCurve3:Dh,SplineCurve:bl}),Uh=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let f=l[h];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Nh[s.type]().fromJSON(s))}return this}},za=class extends Uh{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new El(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Sl(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ml(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new bl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let h=new Ba(e,t,i,s,r,a,o,l);if(this.curves.length>0){let c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Tl=class n extends Lt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Kt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],f=1/t,c=new P,u=new oe,p=new P,g=new P,x=new P,m=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=t;v++){let y=i+v*f*s,b=Math.sin(y),C=Math.cos(y);for(let A=0;A<=e.length-1;A++){c.x=e[A].x*b,c.y=e[A].y,c.z=e[A].x*C,a.push(c.x,c.y,c.z),u.x=v/t,u.y=A/(e.length-1),o.push(u.x,u.y);let R=l[3*A+0]*b,z=l[3*A+1],M=l[3*A+0]*C;h.push(R,z,M)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let b=y+v*e.length,C=b,A=b+e.length,R=b+e.length+1,z=b+1;r.push(C,A,z),r.push(R,z,A)}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ss=class n extends Tl{constructor(e=1,t=1,i=4,s=8){let r=new za;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},wl=class n extends Lt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new P,f=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,u=3;c<=t;c++,u+=3){let p=i+c/t*s;h.x=e*Math.cos(p),h.y=e*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Di=class n extends Lt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],c=[],u=[],p=[],g=0,x=[],m=i/2,d=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(p,2));function v(){let b=new P,C=new P,A=0,R=(t-e)/i;for(let z=0;z<=r;z++){let M=[],S=z/r,U=S*(t-e)+e;for(let H=0;H<=s;H++){let Z=H/s,I=Z*l+o,B=Math.sin(I),G=Math.cos(I);C.x=U*B,C.y=-S*i+m,C.z=U*G,c.push(C.x,C.y,C.z),b.set(B,R,G).normalize(),u.push(b.x,b.y,b.z),p.push(Z,1-S),M.push(g++)}x.push(M)}for(let z=0;z<s;z++)for(let M=0;M<r;M++){let S=x[M][z],U=x[M+1][z],H=x[M+1][z+1],Z=x[M][z+1];f.push(S,U,Z),f.push(U,H,Z),A+=6}h.addGroup(d,A,0),d+=A}function y(b){let C=g,A=new oe,R=new P,z=0,M=b===!0?e:t,S=b===!0?1:-1;for(let H=1;H<=s;H++)c.push(0,m*S,0),u.push(0,S,0),p.push(.5,.5),g++;let U=g;for(let H=0;H<=s;H++){let I=H/s*l+o,B=Math.cos(I),G=Math.sin(I);R.x=M*G,R.y=m*S,R.z=M*B,c.push(R.x,R.y,R.z),u.push(0,S,0),A.x=B*.5+.5,A.y=G*.5*S+.5,p.push(A.x,A.y),g++}for(let H=0;H<s;H++){let Z=C+H,I=U+H;b===!0?f.push(I,I+1,Z):f.push(I+1,I,Z),z+=3}h.addGroup(d,z,b===!0?1:2),d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ji=class n extends Di{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class n extends Lt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),h(i),f(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new P,b=new P,C=new P;for(let A=0;A<t.length;A+=3)p(t[A+0],y),p(t[A+1],b),p(t[A+2],C),l(y,b,C,v)}function l(v,y,b,C){let A=C+1,R=[];for(let z=0;z<=A;z++){R[z]=[];let M=v.clone().lerp(b,z/A),S=y.clone().lerp(b,z/A),U=A-z;for(let H=0;H<=U;H++)H===0&&z===A?R[z][H]=M:R[z][H]=M.clone().lerp(S,H/U)}for(let z=0;z<A;z++)for(let M=0;M<2*(A-z)-1;M++){let S=Math.floor(M/2);M%2===0?(u(R[z][S+1]),u(R[z+1][S]),u(R[z][S])):(u(R[z][S+1]),u(R[z+1][S+1]),u(R[z+1][S]))}}function h(v){let y=new P;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function f(){let v=new P;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=m(v)/2/Math.PI+.5,C=d(v)/Math.PI+.5;a.push(b,1-C)}g(),c()}function c(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],C=a[v+4],A=Math.max(y,b,C),R=Math.min(y,b,C);A>.9&&R<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),C<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,y){let b=v*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let v=new P,y=new P,b=new P,C=new P,A=new oe,R=new oe,z=new oe;for(let M=0,S=0;M<r.length;M+=9,S+=6){v.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),A.set(a[S+0],a[S+1]),R.set(a[S+2],a[S+3]),z.set(a[S+4],a[S+5]),C.copy(v).add(y).add(b).divideScalar(3);let U=m(C);x(A,S+0,v,U),x(R,S+2,y,U),x(z,S+4,b,U)}}function x(v,y,b,C){C<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=C/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var bs=class extends za{constructor(e){super(e),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new za().fromJSON(s))}return this}},lv={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=ap(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h,f,c,u,p;if(i&&(r=dv(n,e,r,t)),n.length>80*t){o=h=n[0],l=f=n[1];for(let g=t;g<s;g+=t)c=n[g],u=n[g+1],c<o&&(o=c),u<l&&(l=u),c>h&&(h=c),u>f&&(f=u);p=Math.max(h-o,f-l),p=p!==0?32767/p:0}return ka(r,a,t,o,l,p,0),a}};function ap(n,e,t,i,s){let r,a;if(s===bv(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Pd(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Pd(r,n[r],n[r+1],a);return a&&Ol(a,a.next)&&(Va(a),a=a.next),a}function ir(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ol(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Va(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ka(n,e,t,i,s,r,a){if(!n)return;!a&&r&&yv(n,i,s,r);let o=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,r?hv(n,i,s,r):cv(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(h.i/t|0),Va(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=uv(ir(n),e,t),ka(n,e,t,i,s,r,2)):a===2&&fv(n,e,t,i,s,r):ka(ir(n),e,t,i,s,r,1);break}}}function cv(n){let e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,h=i.y,f=s<r?s<a?s:a:r<a?r:a,c=o<l?o<h?o:h:l<h?l:h,u=s>r?s>a?s:a:r>a?r:a,p=o>l?o>h?o:h:l>h?l:h,g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=u&&g.y>=c&&g.y<=p&&Hr(s,o,r,l,a,h,g.x,g.y)&&Ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hv(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,f=s.y,c=r.y,u=a.y,p=o<l?o<h?o:h:l<h?l:h,g=f<c?f<u?f:u:c<u?c:u,x=o>l?o>h?o:h:l>h?l:h,m=f>c?f>u?f:u:c>u?c:u,d=Oh(p,g,e,t,i),v=Oh(x,m,e,t,i),y=n.prevZ,b=n.nextZ;for(;y&&y.z>=d&&b&&b.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Hr(o,f,l,c,h,u,y.x,y.y)&&Ht(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Hr(o,f,l,c,h,u,b.x,b.y)&&Ht(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Hr(o,f,l,c,h,u,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Hr(o,f,l,c,h,u,b.x,b.y)&&Ht(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function uv(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ol(s,r)&&op(s,i,i.next,r)&&Ga(s,r)&&Ga(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Va(i),Va(i.next),i=n=r),i=i.next}while(i!==n);return ir(i)}function fv(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mv(a,o)){let l=lp(a,o);a=ir(a,a.next),l=ir(l,l.next),ka(a,e,t,i,s,r,0),ka(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function dv(n,e,t,i){let s=[],r,a,o,l,h;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,h=ap(n,o,l,i,!1),h===h.next&&(h.steiner=!0),s.push(vv(h));for(s.sort(pv),r=0;r<s.length;r++)t=mv(s[r],t);return t}function pv(n,e){return n.x-e.x}function mv(n,e){let t=gv(n,e);if(!t)return e;let i=lp(t,n);return ir(i,i.next),ir(t,t.next)}function gv(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,h=s.y,f=1/0,c;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Hr(a<h?r:i,a,l,h,a<h?i:r,a,t.x,t.y)&&(c=Math.abs(a-t.y)/(r-t.x),Ga(t,n)&&(c<f||c===f&&(t.x>s.x||t.x===s.x&&xv(s,t)))&&(s=t,f=c)),t=t.next;while(t!==o);return s}function xv(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function yv(n,e,t,i){let s=n;do s.z===0&&(s.z=Oh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_v(s)}function _v(n){let e,t,i,s,r,a,o,l,h=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<h&&(o++,i=i.nextZ,!!i);e++);for(l=h;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,h*=2}while(a>1);return n}function Oh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Hr(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Mv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ev(n,e)&&(Ga(n,e)&&Ga(e,n)&&Sv(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||Ol(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ol(n,e){return n.x===e.x&&n.y===e.y}function op(n,e,t,i){let s=Jo(Ht(n,e,t)),r=Jo(Ht(n,e,i)),a=Jo(Ht(t,i,n)),o=Jo(Ht(t,i,e));return!!(s!==r&&a!==o||s===0&&Zo(n,t,e)||r===0&&Zo(n,i,e)||a===0&&Zo(t,n,i)||o===0&&Zo(t,e,i))}function Zo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Jo(n){return n>0?1:n<0?-1:0}function Ev(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&op(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ga(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function Sv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function lp(n,e){let t=new Fh(n.i,n.x,n.y),i=new Fh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Pd(n,e,t,i){let s=new Fh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Va(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bv(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ra=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Id(e),Ld(i,e);let a=e.length;t.forEach(Id);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ld(i,t[l]);let o=lv.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Id(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ld(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var sr=class n extends Lt{constructor(e=new bs([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Tv,y,b=!1,C,A,R,z;d&&(y=d.getSpacedPoints(f),b=!0,u=!1,C=d.computeFrenetFrames(f,!1),A=new P,R=new P,z=new P),u||(m=0,p=0,g=0,x=0);let M=o.extractPoints(h),S=M.shape,U=M.holes;if(!Ra.isClockWise(S)){S=S.reverse();for(let N=0,_e=U.length;N<_e;N++){let ie=U[N];Ra.isClockWise(ie)&&(U[N]=ie.reverse())}}let Z=Ra.triangulateShape(S,U),I=S;for(let N=0,_e=U.length;N<_e;N++){let ie=U[N];S=S.concat(ie)}function B(N,_e,ie){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(_e,ie)}let G=S.length,K=Z.length;function j(N,_e,ie){let me,ne,ke,Ce=N.x-_e.x,T=N.y-_e.y,E=ie.x-N.x,V=ie.y-N.y,pe=Ce*Ce+T*T,fe=Ce*V-T*E;if(Math.abs(fe)>Number.EPSILON){let ue=Math.sqrt(pe),Fe=Math.sqrt(E*E+V*V),be=_e.x-T/ue,Le=_e.y+Ce/ue,We=ie.x-V/Fe,tt=ie.y+E/Fe,de=((We-be)*V-(tt-Le)*E)/(Ce*V-T*E);me=be+Ce*de-N.x,ne=Le+T*de-N.y;let yt=me*me+ne*ne;if(yt<=2)return new oe(me,ne);ke=Math.sqrt(yt/2)}else{let ue=!1;Ce>Number.EPSILON?E>Number.EPSILON&&(ue=!0):Ce<-Number.EPSILON?E<-Number.EPSILON&&(ue=!0):Math.sign(T)===Math.sign(V)&&(ue=!0),ue?(me=-T,ne=Ce,ke=Math.sqrt(pe)):(me=Ce,ne=T,ke=Math.sqrt(pe/2))}return new oe(me/ke,ne/ke)}let Q=[];for(let N=0,_e=I.length,ie=_e-1,me=N+1;N<_e;N++,ie++,me++)ie===_e&&(ie=0),me===_e&&(me=0),Q[N]=j(I[N],I[ie],I[me]);let ce=[],le,Se=Q.concat();for(let N=0,_e=U.length;N<_e;N++){let ie=U[N];le=[];for(let me=0,ne=ie.length,ke=ne-1,Ce=me+1;me<ne;me++,ke++,Ce++)ke===ne&&(ke=0),Ce===ne&&(Ce=0),le[me]=j(ie[me],ie[ke],ie[Ce]);ce.push(le),Se=Se.concat(le)}for(let N=0;N<m;N++){let _e=N/m,ie=p*Math.cos(_e*Math.PI/2),me=g*Math.sin(_e*Math.PI/2)+x;for(let ne=0,ke=I.length;ne<ke;ne++){let Ce=B(I[ne],Q[ne],me);Ie(Ce.x,Ce.y,-ie)}for(let ne=0,ke=U.length;ne<ke;ne++){let Ce=U[ne];le=ce[ne];for(let T=0,E=Ce.length;T<E;T++){let V=B(Ce[T],le[T],me);Ie(V.x,V.y,-ie)}}}let $=g+x;for(let N=0;N<G;N++){let _e=u?B(S[N],Se[N],$):S[N];b?(R.copy(C.normals[0]).multiplyScalar(_e.x),A.copy(C.binormals[0]).multiplyScalar(_e.y),z.copy(y[0]).add(R).add(A),Ie(z.x,z.y,z.z)):Ie(_e.x,_e.y,0)}for(let N=1;N<=f;N++)for(let _e=0;_e<G;_e++){let ie=u?B(S[_e],Se[_e],$):S[_e];b?(R.copy(C.normals[N]).multiplyScalar(ie.x),A.copy(C.binormals[N]).multiplyScalar(ie.y),z.copy(y[N]).add(R).add(A),Ie(z.x,z.y,z.z)):Ie(ie.x,ie.y,c/f*N)}for(let N=m-1;N>=0;N--){let _e=N/m,ie=p*Math.cos(_e*Math.PI/2),me=g*Math.sin(_e*Math.PI/2)+x;for(let ne=0,ke=I.length;ne<ke;ne++){let Ce=B(I[ne],Q[ne],me);Ie(Ce.x,Ce.y,c+ie)}for(let ne=0,ke=U.length;ne<ke;ne++){let Ce=U[ne];le=ce[ne];for(let T=0,E=Ce.length;T<E;T++){let V=B(Ce[T],le[T],me);b?Ie(V.x,V.y+y[f-1].y,y[f-1].x+ie):Ie(V.x,V.y,c+ie)}}}he(),Re();function he(){let N=s.length/3;if(u){let _e=0,ie=G*_e;for(let me=0;me<K;me++){let ne=Z[me];Ye(ne[2]+ie,ne[1]+ie,ne[0]+ie)}_e=f+m*2,ie=G*_e;for(let me=0;me<K;me++){let ne=Z[me];Ye(ne[0]+ie,ne[1]+ie,ne[2]+ie)}}else{for(let _e=0;_e<K;_e++){let ie=Z[_e];Ye(ie[2],ie[1],ie[0])}for(let _e=0;_e<K;_e++){let ie=Z[_e];Ye(ie[0]+G*f,ie[1]+G*f,ie[2]+G*f)}}i.addGroup(N,s.length/3-N,0)}function Re(){let N=s.length/3,_e=0;Be(I,_e),_e+=I.length;for(let ie=0,me=U.length;ie<me;ie++){let ne=U[ie];Be(ne,_e),_e+=ne.length}i.addGroup(N,s.length/3-N,1)}function Be(N,_e){let ie=N.length;for(;--ie>=0;){let me=ie,ne=ie-1;ne<0&&(ne=N.length-1);for(let ke=0,Ce=f+m*2;ke<Ce;ke++){let T=G*ke,E=G*(ke+1),V=_e+me+T,pe=_e+ne+T,fe=_e+ne+E,ue=_e+me+E;Qe(V,pe,fe,ue)}}}function Ie(N,_e,ie){l.push(N),l.push(_e),l.push(ie)}function Ye(N,_e,ie){ze(N),ze(_e),ze(ie);let me=s.length/3,ne=v.generateTopUV(i,s,me-3,me-2,me-1);$e(ne[0]),$e(ne[1]),$e(ne[2])}function Qe(N,_e,ie,me){ze(N),ze(_e),ze(me),ze(_e),ze(ie),ze(me);let ne=s.length/3,ke=v.generateSideWallUV(i,s,ne-6,ne-3,ne-2,ne-1);$e(ke[0]),$e(ke[1]),$e(ke[3]),$e(ke[1]),$e(ke[2]),$e(ke[3])}function ze(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function $e(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return wv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Nh[s.type]().fromJSON(s)),new n(i,e.options)}},Tv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],h=e[s*3],f=e[s*3+1];return[new oe(r,a),new oe(o,l),new oe(h,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[i*3],f=e[i*3+1],c=e[i*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(o-f)<Math.abs(a-h)?[new oe(a,1-l),new oe(h,1-c),new oe(u,1-g),new oe(x,1-d)]:[new oe(o,1-l),new oe(f,1-c),new oe(p,1-g),new oe(m,1-d)]}};function wv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $i=class n extends Ha{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ii=class n extends Ha{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ts=class n extends Lt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],h=[],f=[],c=e,u=(t-e)/s,p=new P,g=new oe;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let d=r+m/i*a;p.x=c*Math.cos(d),p.y=c*Math.sin(d),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,f.push(g.x,g.y)}c+=u}for(let x=0;x<s;x++){let m=x*(i+1);for(let d=0;d<i;d++){let v=d+m,y=v,b=v+i+1,C=v+i+2,A=v+1;o.push(y,b,A),o.push(b,C,A)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Xt=class n extends Lt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,f=[],c=new P,u=new P,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],y=d/i,b=0;d===0&&a===0?b=.5/t:d===i&&l===Math.PI&&(b=-.5/t);for(let C=0;C<=t;C++){let A=C/t;c.x=-e*Math.cos(s+A*r)*Math.sin(a+y*o),c.y=e*Math.cos(a+y*o),c.z=e*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(c.x,c.y,c.z),u.copy(c).normalize(),x.push(u.x,u.y,u.z),m.push(A+b,1-y),v.push(h++)}f.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){let y=f[d][v+1],b=f[d][v],C=f[d+1][v],A=f[d+1][v+1];(d!==0||a>0)&&p.push(y,b,A),(d!==i-1||l<Math.PI)&&p.push(b,C,A)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Al=class n extends Ha{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},un=class n extends Lt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],h=[],f=new P,c=new P,u=new P;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/i*Math.PI*2;c.x=(e+t*Math.cos(m))*Math.cos(x),c.y=(e+t*Math.cos(m))*Math.sin(x),c.z=t*Math.sin(m),o.push(c.x,c.y,c.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),u.subVectors(c,f).normalize(),l.push(u.x,u.y,u.z),h.push(g/s),h.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,v=(s+1)*p+g;a.push(x,m,v),a.push(m,d,v)}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Rl=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ut=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zd,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xi=class extends ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function $o(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Av(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bh=class extends Qr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:If,endingEnd:If}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lf:r=e,o=2*t-i;break;case Df:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lf:a=e,l=2*i-t;break;case Df:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,d=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let C=0;C!==o;++C)r[C]=d*a[f+C]+v*a[h+C]+y*a[l+C]+b*a[c+C];return r}},zh=class extends Qr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=(i-t)/(s-t),c=1-f;for(let u=0;u!==o;++u)r[u]=a[h+u]*c+a[l+u]*f;return r}},Hh=class extends Qr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qo:t=this.InterpolantFactoryMethodDiscrete;break;case jo:t=this.InterpolantFactoryMethodLinear;break;case Rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Av(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(s)l=!0;else{let c=o*i,u=c-i,p=c+i;for(let g=0;g!==i;++g){let x=t[c+g];if(x!==t[u+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[c+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=jo;var rr=class extends yi{};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Qo;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends yi{};kh.prototype.ValueTypeName="color";var Gh=class extends yi{};Gh.prototype.ValueTypeName="number";var Vh=class extends Qr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),h=e*o;for(let f=h+o;h!==f;h+=4)Ms.slerpFlat(r,0,a,h-o,a,h,l);return r}},Wa=class extends yi{InterpolantFactoryMethodLinear(e){return new Vh(this.times,this.values,this.getValueSize(),e)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.DefaultInterpolation=jo;Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends yi{};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Qo;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Wh=class extends yi{};Wh.prototype.ValueTypeName="vector";var Xh=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,c){return h.push(f,c),this},this.removeHandler=function(f){let c=h.indexOf(f);return c!==-1&&h.splice(c,2),this},this.getHandler=function(f){for(let c=0,u=h.length;c<u;c+=2){let p=h[c],g=h[c+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null}}},Rv=new Xh,qh=class{constructor(e){this.manager=e!==void 0?e:Rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};qh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xa=class extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Cl=class extends Xa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nh=new kt,Dd=new P,Nd=new P,Pl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new La,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ud=new kt,Ma=new P,ih=new P,Yh=class extends Pl{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ma.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ma),ih.copy(i.position),ih.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ih),i.updateMatrixWorld(),s.makeTranslation(-Ma.x,-Ma.y,-Ma.z),Ud.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ud)}},or=class extends Xa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Zh=class extends Pl{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Il=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Od(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Od();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Od(){return(typeof performance=="undefined"?Date:performance).now()}var au="\\[\\]\\.:\\/",Cv=new RegExp("["+au+"]","g"),ou="[^"+au+"]",Pv="[^"+au.replace("\\.","")+"]",Iv=/((?:WC+[\/:])*)/.source.replace("WC",ou),Lv=/(WCOD+)?/.source.replace("WCOD",Pv),Dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),Nv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),Uv=new RegExp("^"+Iv+Lv+Dv+Nv+"$"),Ov=["material","materials","bones","map"],Jh=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cv,"")}static parseTrackName(e){let t=Uv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ov.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Jh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f1=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$h}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$h);var Fl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Bv=new Zr(-1,1,1,-1,0,1),lu=class extends Lt{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},zv=new lu,As=class{constructor(e){this._mesh=new te(zv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Bv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Bl=class extends Gn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ws.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new As(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Za=class extends Gn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},zl=class extends Gn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Hl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new oe);this._width=i.width,this._height=i.height,t=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bl(Fl),this.copyPass.material.blending=Pi,this.clock=new Il}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Za!==void 0&&(a instanceof Za?i=!0:a instanceof zl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var kl=class extends Gn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new De}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var cp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ta=class n extends Gn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new De(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,a,{type:gi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new Rn(r,a,{type:gi});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new Rn(r,a,{type:gi});p.texture.name="UnrealBloomPass.v"+c,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=cp;this.highPassUniforms=ws.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new oe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=Fl;this.copyUniforms=ws.clone(f.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:Nn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new De,this.oldClearAlpha=1,this.basic=new ht,this.fsQuad=new As(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new oe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new $t({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new $t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ta.BlurDirectionX=new oe(1,0);ta.BlurDirectionY=new oe(0,1);var hp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Gl=class extends Gn{constructor(){super();let e=hp;this.uniforms=ws.clone(e.uniforms),this.material=new Rl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new As(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Et.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Kh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===eu&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Vl=class extends $r{constructor(e=null){super();let t=new Cn;t.deleteAttribute("uv");let i=new ut({side:sn}),s=new ut,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new or(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new te(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new te(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let h=new te(t,s);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let f=new te(t,s);f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),this.add(f);let c=new te(t,s);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new te(t,s);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let p=new te(t,s);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let g=new te(t,na(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new te(t,na(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new te(t,na(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let d=new te(t,na(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let v=new te(t,na(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let y=new te(t,na(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function na(n){let e=new ht;return e.color.setScalar(n),e}function cu(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,a=0,o=Object.keys(n.attributes),l={},h={},f=[],c=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let v=0,y=o.length;v<y;v++){let b=o[v],C=n.attributes[b];l[b]=new Pt(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let A=n.morphAttributes[b];A&&(h[b]=new Pt(new A.array.constructor(A.count*A.itemSize),A.itemSize,A.normalized))}let p=e*.5,g=Math.log10(1/e),x=Math.pow(10,g),m=p*x;for(let v=0;v<r;v++){let y=i?i.getX(v):v,b="";for(let C=0,A=o.length;C<A;C++){let R=o[C],z=n.getAttribute(R),M=z.itemSize;for(let S=0;S<M;S++)b+=`${~~(z[c[S]](y)*x+m)},`}if(b in t)f.push(t[b]);else{for(let C=0,A=o.length;C<A;C++){let R=o[C],z=n.getAttribute(R),M=n.morphAttributes[R],S=z.itemSize,U=l[R],H=h[R];for(let Z=0;Z<S;Z++){let I=c[Z],B=u[Z];if(U[B](a,z[I](y)),M)for(let G=0,K=M.length;G<K;G++)H[G][B](a,M[G][I](y))}}t[b]=a,f.push(a),a++}}let d=n.clone();for(let v in n.attributes){let y=l[v];if(d.setAttribute(v,new Pt(y.array.slice(0,a*y.itemSize),y.itemSize,y.normalized)),v in h)for(let b=0;b<h[v].length;b++){let C=h[v][b];d.morphAttributes[v][b]=new Pt(C.array.slice(0,a*C.itemSize),C.itemSize,C.normalized)}}return d.setIndex(f),d}var Bs={get(n,e){try{let t=localStorage.getItem("esq_"+n);return t===null?e:JSON.parse(t)}catch{return e}},set(n,e){try{localStorage.setItem("esq_"+n,JSON.stringify(e))}catch{}}},ss=Bs.get("lang",0);ss>=0&&ss<=2||(ss=0);document.documentElement.lang=["es","en","zh"][ss];var up={"te alcanz\xF3: {0}":["hit by: {0}","\u88AB\u51FB\u4E2D\uFF1A{0}"],"\xA1EXPLOSI\xD3N EN CADENA!":["CHAIN EXPLOSION!","\u8FDE\u9501\u7206\u70B8\uFF01"],"una compuerta":["a gate","\u95F8\u95E8"],"una mina":["a mine","\u5730\u96F7"],"un caza enemigo":["an enemy fighter","\u654C\u65B9\u6218\u673A"],"un cometa":["a comet","\u5F57\u661F"],"un asteroide":["an asteroid","\u5C0F\u884C\u661F"],"un misil":["a missile","\u5BFC\u5F39"],"un l\xE1ser":["a laser","\u6FC0\u5149"],"un rayo":["a beam","\u5149\u675F"],"un disco de plasma":["a plasma disc","\u7B49\u79BB\u5B50\u76D8"],"una espora del Tit\xE1n":["a Titan's spore","\u6CF0\u5766\u5B62\u5B50"],"un cristal del Tit\xE1n":["a Titan's crystal","\u6CF0\u5766\u6C34\u6676"],"un disparo del Tit\xE1n":["a Titan's shot","\u6CF0\u5766\u5C04\u51FB"],"un tent\xE1culo":["a tentacle","\u89E6\u624B"],"OLEADA {0}/3":["WAVE {0}/3","\u7B2C {0}/3 \u6CE2"],"\xA1Respira! Premios a la vista":["Breathe! Rewards incoming","\u5598\u53E3\u6C14\uFF01\u5956\u52B1\u6765\u4E86"],MEJORAR:["UPGRADE","\u5347\u7EA7"],EVOLUCIONAR:["EVOLVE","\u8FDB\u5316"],USAR:["USE","\u4F7F\u7528"],"EN USO":["IN USE","\u4F7F\u7528\u4E2D"]," \xB7 +{0} fragmentos":[" \xB7 +{0} fragments"," \xB7 +{0} \u788E\u7247"]," \xB7 +{0} n\xFAcleos":[" \xB7 +{0} cores"," \xB7 +{0} \u6838\u5FC3"],"+1 carga de energ\xEDa":["+1 energy charge","+1 \u80FD\u91CF"],"+1 de da\xF1o en cada disparo":["+1 damage per shot","\u6BCF\u6B21\u5C04\u51FB\u4F24\u5BB3 +1"],"+1 escudo por nivel en cada partida":["+1 shield per level each game","\u6BCF\u7EA7\u6BCF\u5C40 +1 \u62A4\u76FE"],"+{0} cr\xE9ditos":["+{0} credits","+{0} \u4FE1\u7528\u70B9"],"ABISMO DE CASIOPEA":["CASSIOPEIA ABYSS","\u4ED9\u540E\u5EA7\u6DF1\u6E0A"],"ABRIR C\xC1PSULA":["OPEN CAPSULE","\u6253\u5F00\u80F6\u56CA"],"ABRIR OTRO":["OPEN ANOTHER","\u518D\u5F00\u4E00\u4E2A"],ACORAZADO:["DREADNOUGHT","\u65E0\u754F\u8230"],AGUIJ\u00D3N:["STINGER","\u6BD2\u523A"],ALAS:["WINGS","\u673A\u7FFC"],"ARTEFACTO ALIEN\xCDGENA":["ALIEN ARTIFACT","\u5916\u661F\u795E\u5668"],Almirante:["Admiral","\u4E0A\u5C06"],"Aparecen m\xE1s power-ups":["More power-ups appear","\u51FA\u73B0\u66F4\u591A\u9053\u5177"],Ataque:["Attack","\u653B\u51FB"],"Ataque devastador \xB7 doble ca\xF1\xF3n":["Devastating attack \xB7 twin cannon","\u6BC1\u706D\u653B\u51FB \xB7 \u53CC\u70AE"],"Atrae power-ups y chatarra":["Attracts power-ups and credits","\u5438\u5F15\u9053\u5177\u548C\u4FE1\u7528\u70B9"],BLINDAJE:["ARMOR","\u88C5\u7532"],"BOMBA RECARGABLE":["RECHARGEABLE BOMB","\u53EF\u5145\u80FD\u70B8\u5F39"],Blanco:["White","\u767D\u8272"],"Bloquea 1 golpe; recarga 40 / 30 / 20 s":["Blocks 1 hit; recharges in 40 / 30 / 20 s","\u62B5\u6321 1 \u6B21\u653B\u51FB\uFF1B40 / 30 / 20 \u79D2\u5145\u80FD"],"Bolsa de cristales":["Bag of crystals","\u4E00\u888B\u6C34\u6676"],"Bot\xF3n de bomba: recarga 90 / 70 / 50 s":["Bomb button: recharges in 90 / 70 / 50 s","\u70B8\u5F39\u6309\u94AE\uFF1A90 / 70 / 50 \u79D2\u5145\u80FD"],CADENCIA:["FIRE RATE","\u5C04\u901F"],CA\u00D1ONES:["CANNONS","\u70AE\u7BA1"],CELESTIAL:["CELESTIAL","\u5929\u7A79"],CENTELLA:["SPARK","\u95EA\u5149"],"CINTUR\xD3N DE ORI\xD3N":["ORION BELT","\u730E\u6237\u5E26"],COM\u00DAN:["COMMON","\u666E\u901A"],"CORAZ\xD3N DE LA V\xCDA L\xC1CTEA":["HEART OF THE MILKY WAY","\u94F6\u6CB3\u4E4B\u5FC3"],CORSARIO:["CORSAIR","\u6D77\u76D7"],CU\u00C1DRUPLE:["QUAD","\u56DB\u8054"],Cadete:["Cadet","\u5B66\u5458"],Capit\u00E1n:["Captain","\u8230\u957F"],Casco:["Hull","\u8239\u4F53"],"Ca\xF1ones extra (nivel 2: en cada r\xE1faga)":["Extra cannons (level 2: every burst)","\u989D\u5916\u70AE\u7BA1\uFF082 \u7EA7\uFF1A\u6BCF\u8F6E\u9F50\u5C04\uFF09"],Cian:["Cyan","\u9752\u8272"],"Cofre de cristales":["Chest of crystals","\u4E00\u7BB1\u6C34\u6676"],Comandante:["Commander","\u6307\u6325\u5B98"],"Conquistador estelar":["Stellar Conqueror","\u661F\u9645\u5F81\u670D\u8005"],"Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas":["Get more parts by ranking up or from capsules","\u63D0\u5347\u519B\u8854\u6216\u5F00\u80F6\u56CA\u83B7\u5F97\u66F4\u591A\u90E8\u4EF6"],"Coste de mejora":["Upgrade cost","\u5347\u7EA7\u8D39\u7528"],"Cristales c\xF3smicos":["Cosmic crystals","\u5B87\u5B99\u6C34\u6676"],"Cr\xE9ditos gal\xE1cticos":["Galactic credits","\u94F6\u6CB3\u4FE1\u7528\u70B9"],C\u00C1PSULAS:["CAPSULES","\u80F6\u56CA"],"C\xC1PSULAS ESPACIALES":["SPACE CAPSULES","\u592A\u7A7A\u80F6\u56CA"],"C\xE1psulas espaciales":["Space capsules","\u592A\u7A7A\u80F6\u56CA"],DELTA:["DELTA","\u4E09\u89D2\u7FFC"],DESBLOQUEAR:["UNLOCK","\u89E3\u9501"],DIAMANTE:["DIAMOND","\u94BB\u77F3"],"DISPARO DOBLE":["DOUBLE SHOT","\u53CC\u53D1"],DOBLES:["DOUBLE","\u53CC\u8054"],DRON:["DRONE","\u65E0\u4EBA\u673A"],DURACI\u00D3N:["DURATION","\u6301\u7EED\u65F6\u95F4"],"Dispara un 10 % m\xE1s r\xE1pido por nivel":["Fires 10% faster per level","\u6BCF\u7EA7\u5C04\u901F\u63D0\u5347 10%"],"ESCUDO ABSORBENTE":["ABSORB SHIELD","\u5438\u6536\u62A4\u76FE"],"ESCUDOS EXTRA":["EXTRA SHIELDS","\u989D\u5916\u62A4\u76FE"],"ESQUIVA R\xC1PIDA":["QUICK DODGE","\u5FEB\u901F\u95EA\u907F"],"ESTELA DE LOS MOTORES":["ENGINE TRAIL","\u5F15\u64CE\u5C3E\u7130"],EST\u00C1NDAR:["STANDARD","\u6807\u51C6"],"Empiezas con escudo (4/7/10 s)":["Start with a shield (4/7/10 s)","\u5F00\u5C40\u5E26\u62A4\u76FE\uFF084/7/10 \u79D2\uFF09"],"Equilibrada y fiable":["Balanced and reliable","\u5747\u8861\u53EF\u9760"],Escudo:["Shield","\u62A4\u76FE"],"Escudo y casco enormes \xB7 abanico":["Huge shield and hull \xB7 spread shot","\u8D85\u5F3A\u62A4\u76FE\u548C\u8239\u4F53 \xB7 \u6247\u5F62\u5C04\u51FB"],"Evoluciona a {0}":["Evolves into {0}","\u8FDB\u5316\u4E3A {0}"],FLECHA:["ARROW","\u7BAD"],"FORJA DE VEGA":["FORGE OF VEGA","\u7EC7\u5973\u661F\u7194\u7089"],"FRONTERA DE ANDR\xD3MEDA":["ANDROMEDA FRONTIER","\u4ED9\u5973\u5EA7\u8FB9\u5883"],Fantasma:["Ghost","\u5E7D\u7075"],Forma:["Form","\u5F62\u6001"],"Fragmentos tecnol\xF3gicos":["Tech fragments","\u79D1\u6280\u788E\u7247"],Fuego:["Fire","\u706B\u7130"],GEMELOS:["TWIN","\u53CC\u5B50"],GUADA\u00D1A:["SCYTHE","\u9570\u5200"],"Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves.":["You earn experience by completing levels, defeating enemies, opening artifacts and upgrading ships.","\u5B8C\u6210\u5173\u5361\u3001\u51FB\u8D25\u654C\u4EBA\u3001\u6253\u5F00\u795E\u5668\u548C\u5347\u7EA7\u98DE\u8239\u90FD\u80FD\u83B7\u5F97\u7ECF\u9A8C\u3002"],"Gratis: personaliza tu nave como quieras":["Free: customize your ship as you like","\u514D\u8D39\uFF1A\u968F\u610F\u5B9A\u5236\u4F60\u7684\u98DE\u8239"],"Guardi\xE1n gal\xE1ctico":["Galactic Guardian","\u94F6\u6CB3\u5B88\u62A4\u8005"],IM\u00C1N:["MAGNET","\u78C1\u94C1"],I\u00D3NICO:["ION","\u79BB\u5B50"],LANZA:["LANCE","\u957F\u77DB"],LEGENDARIA:["LEGENDARY","\u4F20\u8BF4"],LEVIAT\u00C1N:["LEVIATHAN","\u5229\u7EF4\u5766"],"La m\xE1s r\xE1pida \xB7 r\xE1fagas":["The fastest \xB7 bursts","\u6700\u5FEB \xB7 \u8FDE\u5C04"],"Las piezas se desbloquean con tu rango o en c\xE1psulas.":["Parts unlock with your rank or from capsules.","\u90E8\u4EF6\u968F\u519B\u8854\u6216\u80F6\u56CA\u89E3\u9501\u3002"],"Leyenda gal\xE1ctica":["Galactic Legend","\u94F6\u6CB3\u4F20\u5947"],"Los disparos atraviesan 1/2 objetivos":["Shots pierce 1/2 targets","\u5B50\u5F39\u7A7F\u900F 1/2 \u4E2A\u76EE\u6807"],"Los power-ups duran +25 % por nivel":["Power-ups last +25% per level","\u9053\u5177\u6BCF\u7EA7\u6301\u7EED\u65F6\u95F4 +25%"],L\u00C1SER:["LASER","\u6FC0\u5149"],"L\xC1SER PERFORANTE":["PIERCING LASER","\u7A7F\u900F\u6FC0\u5149"],"MAR DE SIRIO":["SEA OF SIRIUS","\u5929\u72FC\u661F\u4E4B\u6D77"],MARTILLO:["HAMMER","\u6218\u9524"],MEJORAS:["UPGRADES","\u5347\u7EA7"],MISILES:["MISSILES","\u5BFC\u5F39"],"MODO 3D":["3D MODE","3D \u6A21\u5F0F"],MORRO:["NOSE","\u673A\u5934"],MOTOR:["ENGINE","\u5F15\u64CE"],MOTORES:["ENGINES","\u5F15\u64CE"],Magenta:["Magenta","\u54C1\u7EA2"],"Mariscal espacial":["Space Marshal","\u592A\u7A7A\u5143\u5E05"],"Mejoras generales para todas las naves":["General upgrades for all ships","\u6240\u6709\u98DE\u8239\u901A\u7528\u5347\u7EA7"],"Misil teledirigido cada 6 / 4,5 / 3 s":["Homing missile every 6 / 4.5 / 3 s","\u6BCF 6 / 4.5 / 3 \u79D2\u53D1\u5C04\u8FFD\u8E2A\u5BFC\u5F39"],M\u00C1X:["MAX","\u6EE1\u7EA7"],M\u00CDTICA:["MYTHIC","\u795E\u8BDD"],NAVES:["SHIPS","\u98DE\u8239"],"NEBULOSA CARMES\xCD":["CRIMSON NEBULA","\u6DF1\u7EA2\u661F\u4E91"],Naranja:["Orange","\u6A59\u8272"],"Nave insignia \xB7 evoluciona en combate":["Flagship \xB7 evolves in combat","\u65D7\u8230 \xB7 \u6218\u6597\u4E2D\u8FDB\u5316"],"Nave m\xE1s \xE1gil: +12 % por nivel":["More agile ship: +12% per level","\u98DE\u8239\u66F4\u7075\u6D3B\uFF1A\u6BCF\u7EA7 +12%"],"Nave {0}":["Ship {0}","\u98DE\u8239 {0}"],Negro:["Black","\u9ED1\u8272"],"Nivel {0}":["Level {0}","\u7B2C {0} \u7EA7"],"Nivel {0} / 50":["Level {0} / 50","\u7B49\u7EA7 {0} / 50"],"N\xFAcleos de energ\xEDa":["Energy cores","\u80FD\u91CF\u6838\u5FC3"],Original:["Original","\u539F\u8272"],Oro:["Gold","\u91D1\u8272"],"PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY":["CRYSTAL PACKS \xB7 COMING SOON TO GOOGLE PLAY","\u6C34\u6676\u793C\u5305 \xB7 \u5373\u5C06\u767B\u9646 GOOGLE PLAY"],PESADOS:["HEAVY","\u91CD\u578B"],PIEZAS:["PARTS","\u90E8\u4EF6"],PINTURA:["PAINT","\u6D82\u88C5"],"PINTURA Y ESTELA":["PAINT AND TRAIL","\u6D82\u88C5\u4E0E\u5C3E\u7130"],PLASMA:["PLASMA","\u7B49\u79BB\u5B50"],"POCO COM\xDAN":["UNCOMMON","\u4F18\u79C0"],POTENCIA:["POWER","\u5A01\u529B"],"PROBABILIDADES SEG\xDAN TU RANGO":["ODDS BY YOUR RANK","\u6309\u519B\u8854\u7684\u6982\u7387"],"PR\xD3XIMOS DESBLOQUEOS":["NEXT UNLOCKS","\u5373\u5C06\u89E3\u9501"],"Piezas de la nave que est\xE1s usando":["Parts of the ship you're flying","\u5F53\u524D\u98DE\u8239\u7684\u90E8\u4EF6"],"Pilotas la {0}":["You fly the {0}","\u4F60\u9A7E\u9A76 {0}"],"Pilotas: {0} \xB7 nivel {1}":["Flying: {0} \xB7 level {1}","\u9A7E\u9A76\uFF1A{0} \xB7 \u7B49\u7EA7 {1}"],Piloto:["Pilot","\u98DE\u884C\u5458"],Plasma:["Plasma","\u7B49\u79BB\u5B50"],"Pu\xF1ado de cristales":["Handful of crystals","\u4E00\u628A\u6C34\u6676"],"RANGO GAL\xC1CTICO":["GALACTIC RANK","\u94F6\u6CB3\u519B\u8854"],RARA:["RARE","\u7A00\u6709"],REGENERACI\u00D3N:["REGENERATION","\u518D\u751F"],"RUINAS DE ALTAIR":["RUINS OF ALTAIR","\u725B\u90CE\u661F\u9057\u8FF9"],Rango:["Rank","\u519B\u8854"],"Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas.":["Random reward: credits, cores, fragments, crystals or a new part for your ship. Found in alien artifacts.","\u968F\u673A\u5956\u52B1\uFF1A\u4FE1\u7528\u70B9\u3001\u6838\u5FC3\u3001\u788E\u7247\u3001\u6C34\u6676\u6216\u98DE\u8239\u65B0\u90E8\u4EF6\u3002\u53EF\u4ECE\u5916\u661F\u795E\u5668\u4E2D\u83B7\u5F97\u3002"],"Recupera 1 escudo cada 60 / 45 / 30 s":["Restores 1 shield every 60 / 45 / 30 s","\u6BCF 60 / 45 / 30 \u79D2\u6062\u590D 1 \u4E2A\u62A4\u76FE"],Rojo:["Red","\u7EA2\u8272"],"SECTOR {0} \xB7 {1}":["SECTOR {0} \xB7 {1}","\u7B2C {0} \u533A \xB7 {1}"],SUERTE:["LUCK","\u5E78\u8FD0"],"Siguiente: {0} (rango {1})":["Next: {0} (rank {1})","\u4E0B\u4E00\u4E2A\uFF1A{0}\uFF08\u519B\u8854 {1}\uFF09"],"Sin bonificaci\xF3n":["No bonus","\u65E0\u52A0\u6210"],"Soberano del cosmos":["Sovereign of the Cosmos","\u5B87\u5B99\u4E3B\u5BB0"],Solar:["Solar","\u592A\u9633"],TECNOLOG\u00CDAS:["TECHNOLOGIES","\u79D1\u6280"],TIENDA:["SHOP","\u5546\u5E97"],"TIENDA DE CRISTALES":["CRYSTAL SHOP","\u6C34\u6676\u5546\u5E97"],TRIPLE:["TRIPLE","\u4E09\u8054"],"Tienes {0}":["You have {0}","\u4F60\u6709 {0} \u4E2A"],"Tienes {0} para abrir":["You have {0} to open","\u6709 {0} \u4E2A\u5F85\u6253\u5F00"],"Toca 2 veces: impulso invulnerable (8/6/4 s)":["Double tap: invulnerable dash (8/6/4 s)","\u53CC\u51FB\uFF1A\u65E0\u654C\u51B2\u523A\uFF088/6/4 \u79D2\uFF09"],"Toca el artefacto para abrirlo":["Tap the artifact to open it","\u70B9\u51FB\u795E\u5668\u6253\u5F00"],"Todo se puede ganar jugando: los cristales solo aceleran":["Everything can be earned by playing: crystals only speed things up","\u4E00\u5207\u90FD\u80FD\u9760\u6E38\u620F\u83B7\u5F97\uFF1A\u6C34\u6676\u53EA\u662F\u52A0\u901F"],T\u00F3xica:["Toxic","\u5267\u6BD2"],"Un dron dispara contigo":["A drone fires alongside you","\u65E0\u4EBA\u673A\u4E0E\u4F60\u4E00\u8D77\u5C04\u51FB"],VANGUARDIA:["VANGUARD","\u5148\u950B"],Velocidad:["Speed","\u901F\u5EA6"],"Verde ne\xF3n":["Neon green","\u9713\u8679\u7EFF"],"Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s":["Come back tomorrow or rank up to get more","\u660E\u5929\u518D\u6765\u6216\u63D0\u5347\u519B\u8854\u83B7\u5F97\u66F4\u591A"],"{0} / {1} EXP":["{0} / {1} XP","{0} / {1} \u7ECF\u9A8C"],"{0} colosal":["Colossal {0}","\u5DE8\u578B {0}"],"{0} nivel {1}":["{0} level {1}","{0} \u7B49\u7EA7 {1}"],"{0} sube al nivel {1}":["{0} reaches level {1}","{0} \u5347\u81F3 {1} \u7EA7"],"\xA1Nivel m\xE1ximo!":["Max level!","\u5DF2\u6EE1\u7EA7\uFF01"],"\xA1Pieza nueva: {0} ({1})!":["New part: {0} ({1})!","\u65B0\u90E8\u4EF6\uFF1A{0}\uFF08{1}\uFF09\uFF01"],"\xA1RANGO {0}! \xB7 {1}":["RANK {0}! \xB7 {1}","\u519B\u8854 {0}\uFF01\xB7 {1}"],"\xA1Rango m\xE1ximo!":["Max rank!","\u5DF2\u8FBE\u6700\u9AD8\u519B\u8854\uFF01"],"\xA1{0} desbloqueada!":["{0} unlocked!","{0} \u5DF2\u89E3\u9501\uFF01"],"\xA1{0} evoluciona a {1}!":["{0} evolves into {1}!","{0} \u8FDB\u5316\u4E3A {1}\uFF01"],\u00C9GIDA:["AEGIS","\u795E\u76FE"],\u00C9PICA:["EPIC","\u53F2\u8BD7"],"\xC9lite c\xF3smica":["Cosmic Elite","\u5B87\u5B99\u7CBE\u82F1"],cr\u00E9ditos:["credits","\u4FE1\u7528\u70B9"],n\u00FAcleos:["cores","\u6838\u5FC3"],fragmentos:["fragments","\u788E\u7247"],cristales:["crystals","\u6C34\u6676"],c\u00E1psulas:["capsules","\u80F6\u56CA"],"Llegar\xE1n en futuras versiones, con un coste asociado":["Coming in future versions, at a cost","\u5C06\u5728\u672A\u6765\u7248\u672C\u4E2D\u63A8\u51FA\uFF08\u9700\u4ED8\u8D39\uFF09"],"Habr\xE1 m\xE1s niveles en futuras versiones, con un coste asociado":["More levels will come in future versions, at a cost","\u672A\u6765\u7248\u672C\u5C06\u63A8\u51FA\u66F4\u591A\u5173\u5361\uFF08\u9700\u4ED8\u8D39\uFF09"],"Campo de minas":["Minefield","\u96F7\u533A"],"Cruza el campo minado: {0} s":["Cross the minefield: {0} s","\u7A7F\u8D8A\u96F7\u533A\uFF1A{0} \u79D2"],"Lluvia de cometas":["Comet shower","\u5F57\u661F\u96E8"],"Recoge {0} celdas de energ\xEDa":["Collect {0} energy cells","\u6536\u96C6 {0} \u4E2A\u80FD\u91CF\u6676\u4F53"],"Caza del interceptor":["Interceptor hunt","\u8FFD\u730E\u62E6\u622A\u673A"],"Derriba {0} interceptores en {1} s":["Shoot down {0} interceptors in {1} s","\u5728 {1} \u79D2\u5185\u51FB\u843D {0} \u67B6\u62E6\u622A\u673A"],"Nebulosa oscura":["Dark nebula","\u6697\u661F\u4E91"],"Sobrevive a ciegas: {0} s":["Survive blind: {0} s","\u76F2\u98DE\u6C42\u751F\uFF1A{0} \u79D2"],"Derrota al Tit\xE1n de cristal":["Defeat the crystal Titan","\u51FB\u8D25\u6C34\u6676\u6CF0\u5766"],"\xA1CADENA!":["CHAIN!","\u8FDE\u9501\uFF01"],"+1 ENERG\xCDA":["+1 ENERGY","+1 \u80FD\u91CF"],"CELDAS {0}/{1}":["CELLS {0}/{1}","\u6676\u4F53 {0}/{1}"],"INTERCEPTORES {0}/{1}":["INTERCEPTORS {0}/{1}","\u62E6\u622A\u673A {0}/{1}"],"INTERCEPTORES {0}/{1} \xB7 {2} s":["INTERCEPTORS {0}/{1} \xB7 {2} s","\u62E6\u622A\u673A {0}/{1} \xB7 {2} \u79D2"],"Licencias de vuelo":["Flight licenses","\u98DE\u884C\u6267\u7167"],licencias:["licenses","\u6267\u7167"],"Requiere rango {0} ({1}) y {2} licencias de vuelo":["Requires rank {0} ({1}) and {2} flight licenses","\u9700\u8981\u519B\u8854 {0}\uFF08{1}\uFF09\u548C {2} \u5F20\u98DE\u884C\u6267\u7167"]," \xB7 +{0} licencia de vuelo":[" \xB7 +{0} flight license"," \xB7 +{0} \u5F20\u98DE\u884C\u6267\u7167"],"PACK COMPLETO \xB7 NIVELES 11-100":["FULL PACK \xB7 LEVELS 11-100","\u5B8C\u6574\u5305 \xB7 \u7B2C 11-100 \u5173"],PR\u00D3XIMAMENTE:["COMING SOON","\u5373\u5C06\u63A8\u51FA"],"90 niveles nuevos, m\xE1s complejos":["90 new, more complex levels","90 \u4E2A\u66F4\u590D\u6742\u7684\u65B0\u5173\u5361"],"Escenarios, enemigos y jefes distintos":["New scenery, enemies and bosses","\u5168\u65B0\u573A\u666F\u3001\u654C\u4EBA\u548C\u9996\u9886"],"Nuevas armas y mec\xE1nicas 3D":["New weapons and 3D mechanics","\u65B0\u6B66\u5668\u548C 3D \u73A9\u6CD5"],"\xA1Has superado los 10 niveles gratuitos!":["You beat the 10 free levels!","\u4F60\u5DF2\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361\uFF01"],"Supera los 10 niveles gratuitos":["Beat the 10 free levels","\u901A\u5173 10 \u4E2A\u514D\u8D39\u5173\u5361"],HORIZONTE:["HORIZON","\u5730\u5E73\u7EBF"],"MODO AVANZADO 3D \xB7 DEMO":["ADVANCED 3D MODE \xB7 DEMO","\u8FDB\u9636 3D \u6A21\u5F0F \xB7 \u8BD5\u73A9"],"SECTOR 1 \xB7 CINTUR\xD3N DE ORI\xD3N":["SECTOR 1 \xB7 ORION BELT","\u7B2C 1 \u533A \xB7 \u730E\u6237\u5E26"],"Campo de asteroides":["Asteroid field","\u5C0F\u884C\u661F\u5E26"],"Anillos de salto":["Jump rings","\u8DC3\u8FC1\u5149\u73AF"],"Escuadr\xF3n en picado":["Diving squadron","\u4FEF\u51B2\u4E2D\u961F"],"La trinchera":["The trench","\u6218\u58D5"],"GLORBAX colosal":["Colossal GLORBAX","\u5DE8\u578B GLORBAX"],"Llega a la baliza: {0} s":["Reach the beacon: {0} s","\u5230\u8FBE\u4FE1\u6807\uFF1A{0} \u79D2"],"Cruza {0} anillos por el centro":["Fly through {0} rings","\u7A7F\u8FC7 {0} \u4E2A\u5149\u73AF"],"Derriba {0} cazas":["Shoot down {0} fighters","\u51FB\u843D {0} \u67B6\u6218\u673A"],"Cruza la trinchera sin chocar":["Cross the trench without crashing","\u7A7F\u8D8A\u6218\u58D5\u4E0D\u8981\u649E\u5899"],"Derrota al Tit\xE1n":["Defeat the Titan","\u51FB\u8D25\u6CF0\u5766"],JUGAR:["PLAY","\u5F00\u59CB"],VOLVER:["BACK","\u8FD4\u56DE"],"VOLVER AL JUEGO":["BACK TO THE GAME","\u8FD4\u56DE\u6E38\u620F"],"NIVEL {0}":["LEVEL {0}","\u7B2C {0} \u5173"],"NIVEL SUPERADO":["LEVEL CLEARED","\u5173\u5361\u901A\u8FC7"],"NIVEL FALLIDO":["LEVEL FAILED","\u5173\u5361\u5931\u8D25"],SIGUIENTE:["NEXT","\u4E0B\u4E00\u5173"],REINTENTAR:["RETRY","\u91CD\u8BD5"],MEN\u00DA:["MENU","\u83DC\u5355"],PAUSA:["PAUSED","\u6682\u505C"],CONTINUAR:["CONTINUE","\u7EE7\u7EED"],"Toca para empezar":["Tap to start","\u70B9\u51FB\u5F00\u59CB"],"Arrastra: lados y altura \xB7 Barra derecha: adelante/atr\xE1s \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel":["Drag: sides and height \xB7 Right bar: forward/back \xB7 Hold still: lock on \xB7 Double tap: roll","\u62D6\u52A8\uFF1A\u5DE6\u53F3\u548C\u9AD8\u5EA6 \xB7 \u53F3\u4FA7\u6ED1\u6761\uFF1A\u524D\u8FDB/\u540E\u9000 \xB7 \u6309\u4F4F\u4E0D\u52A8\uFF1A\u9501\u5B9A \xB7 \u53CC\u51FB\uFF1A\u7FFB\u6EDA"],"Ordenador: flechas (lados y altura) \xB7 W/S: adelante/atr\xE1s \xB7 Espacio: fijar \xB7 May\xFAs: tonel":["Computer: arrows (sides and height) \xB7 W/S: forward/back \xB7 Space: lock on \xB7 Shift: roll","\u7535\u8111\uFF1A\u65B9\u5411\u952E\uFF08\u5DE6\u53F3\u548C\u9AD8\u5EA6\uFF09\xB7 W/S\uFF1A\u524D\u8FDB/\u540E\u9000 \xB7 \u7A7A\u683C\uFF1A\u9501\u5B9A \xB7 Shift\uFF1A\u7FFB\u6EDA"],"\xA1FIJADOS x{0}!":["LOCKED x{0}!","\u9501\u5B9A x{0}\uFF01"],"\xA1TONEL!":["BARREL ROLL!","\u7FFB\u6EDA\uFF01"],"\xA1DESVIADO!":["DEFLECTED!","\u53CD\u5F39\uFF01"],"\xA1ANILLO!":["RING!","\u5149\u73AF\uFF01"],"\xA1IMPACTO!":["HIT!","\u88AB\u51FB\u4E2D\uFF01"],"FASE 2: \xA1destruye sus n\xFAcleos!":["PHASE 2: destroy its cores!","\u7B2C 2 \u9636\u6BB5\uFF1A\u6467\u6BC1\u6838\u5FC3\uFF01"],"FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!":["PHASE 3: the heart is exposed!","\u7B2C 3 \u9636\u6BB5\uFF1A\u6838\u5FC3\u66B4\u9732\uFF01"],"R\xC9CORD {0}":["BEST {0}","\u7EAA\u5F55 {0}"],"Fin de la demo \xB7 Modo Avanzado 3D completo: 2,99 \u20AC (pr\xF3ximamente en Google Play)":["End of demo \xB7 Full Advanced 3D mode: \u20AC2.99 (coming soon on Google Play)","\u8BD5\u73A9\u7ED3\u675F \xB7 \u5B8C\u6574\u8FDB\u9636 3D \u6A21\u5F0F\uFF1A2.99 \u20AC\uFF08\u5373\u5C06\u767B\u9646 Google Play\uFF09"],"Prototipo: la versi\xF3n final tendr\xE1 m\xE1s sectores, Titanes colosales, rutas ramificadas, escuadrilla y reto diario.":["Prototype: the final version will have more sectors, colossal Titans, branching routes, wingmen and a daily challenge.","\u539F\u578B\uFF1A\u6B63\u5F0F\u7248\u5C06\u6709\u66F4\u591A\u661F\u533A\u3001\u5DE8\u578B\u5B88\u62A4\u8005\u3001\u5206\u652F\u8DEF\u7EBF\u3001\u50DA\u673A\u548C\u6BCF\u65E5\u6311\u6218\u3002"],"ANILLOS {0}/{1}":["RINGS {0}/{1}","\u5149\u73AF {0}/{1}"],"CAZAS {0}/{1}":["FIGHTERS {0}/{1}","\u6218\u673A {0}/{1}"],"TRINCHERA {0} %":["TRENCH {0} %","\u6218\u58D5 {0} %"],"BALIZA {0} s":["BEACON {0} s","\u4FE1\u6807 {0} \u79D2"],"\xA1Se acab\xF3 el tiempo!":["Time's up!","\u65F6\u95F4\u5230\uFF01"],"\xA1Sin escudos!":["No shields left!","\u62A4\u76FE\u8017\u5C3D\uFF01"],"Comodidad (c\xE1mara fija): {0}":["Comfort (steady camera): {0}","\u8212\u9002\u6A21\u5F0F\uFF08\u56FA\u5B9A\u955C\u5934\uFF09\uFF1A{0}"],S\u00CD:["ON","\u5F00"],NO:["OFF","\u5173"],puntos:["points","\u5206"],"Cargando\u2026":["Loading\u2026","\u52A0\u8F7D\u4E2D\u2026"],"Tu dispositivo no admite gr\xE1ficos 3D (WebGL).":["Your device does not support 3D graphics (WebGL).","\u4F60\u7684\u8BBE\u5907\u4E0D\u652F\u6301 3D \u56FE\u5F62 (WebGL)\u3002"],TALLER:["WORKSHOP","\u5DE5\u574A"],"+{0} chatarra":["+{0} scrap","+{0} \u5E9F\u6599"],"\xA1ABSORBIDO!":["ABSORBED!","\u5DF2\u5438\u6536\uFF01"],"Las mejoras del TALLER tambi\xE9n funcionan en 3D.":["WORKSHOP upgrades also work in 3D.","\u5DE5\u574A\u5347\u7EA7\u5728 3D \u4E2D\u540C\u6837\u6709\u6548\u3002"],"\xA1MISIL!":["MISSILE!","\u5BFC\u5F39\uFF01"],"+1 ESCUDO":["+1 SHIELD","+1 \u62A4\u76FE"]},re=n=>ss&&up[n]?up[n][ss-1]:n,Ve=(n,...e)=>re(n).replace(/\{(\d)\}/g,(t,i)=>e[+i]),yu="ui-monospace,Menlo,Consolas,monospace",on=null;function Tp(){if(!on)try{on=new(window.AudioContext||window.webkitAudioContext)}catch{}on&&on.state==="suspended"&&on.resume()}function It(n,e,t,i,s){if(!on)return;let r=on.currentTime,a=on.createOscillator(),o=on.createGain();a.type=t||"square",a.frequency.setValueAtTime(n,r),s&&a.frequency.exponentialRampToValueAtTime(s,r+e),o.gain.setValueAtTime(i||.05,r),o.gain.exponentialRampToValueAtTime(1e-4,r+e),a.connect(o),o.connect(on.destination),a.start(r),a.stop(r+e)}function ts(n){if(!on)return;let e=on.currentTime,t=on.sampleRate*.35|0,i=on.createBuffer(1,t,on.sampleRate),s=i.getChannelData(0);for(let o=0;o<t;o++)s[o]=(Math.random()*2-1)*Math.pow(1-o/t,2);let r=on.createBufferSource(),a=on.createGain();r.buffer=i,a.gain.value=n||.18,r.connect(a),a.connect(on.destination),r.start(e)}var Xl=1,_t=()=>(Xl=Xl*16807%2147483647,(Xl-1)/2147483646),q=(n,e)=>n+(e-n)*_t(),et=(n,e,t)=>n<e?e:n>t?t:n,W={cyan:"#22F0FF",mag:"#FF2BD6",yel:"#FFE14A",grn:"#39FF88",red:"#FF4D5E",org:"#FF9A2E",pur:"#A66BFF",wht:"#EAF2FF",gry:"#C3CBDD"},Ae=11,Mn=12,cr=22,gt=150,pr=-3,no=40,ja=-2.6,vt=-19,Mt=2.1,Cs=0,fp=0,_u=0,fr=Bs.get("h3d_comfort",!1),Ka=1,ic=document.getElementById("g"),Ki,pt,In,hr,sc,Ti,wp,hu,ft=new P;function Rs(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function eo(n,e,t){let i=Math.floor(n),s=Math.floor(e),r=Math.floor(t),a=n-i,o=e-s,l=t-r,h=a*a*(3-2*a),f=o*o*(3-2*o),c=l*l*(3-2*l),u=(p,g,x)=>p+(g-p)*x;return u(u(u(Rs(i,s,r),Rs(i+1,s,r),h),u(Rs(i,s+1,r),Rs(i+1,s+1,r),h),f),u(u(Rs(i,s,r+1),Rs(i+1,s,r+1),h),u(Rs(i,s+1,r+1),Rs(i+1,s+1,r+1),h),f),c)}function mr(n,e,t,i){let s=0,r=.5,a=1;for(let o=0;o<(i||4);o++)s+=r*eo(n*a,e*a,t*a),a*=2.03,r*=.5;return s}function os(n,e,t,i){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new vl(s);return i!==!1&&(r.colorSpace=Jt),r.anisotropy=4,r}function Hv(){return os(128,128,(n,e)=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(.6,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function kv(){return os(64,64,(n,e)=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}function Ap(n){let e=n||io[0],t=e.seed||0;return os(1024,512,(i,s,r)=>{let a=i.createImageData(s,r),o=a.data;for(let l=0;l<r;l++){let h=l/r*Math.PI,f=Math.cos(h),c=Math.sin(h);for(let u=0;u<s;u++){let p=u/s*Math.PI*2,g=c*Math.cos(p)*2.2,x=c*Math.sin(p)*2.2,m=f*2.2,d=mr(g+3+t,m,x,4),v=mr(g*1.7-5,m*1.7+2+t,x*1.7,3),y=Math.exp(-Math.pow(f*2.4+(d-.5)*1.6,2)),b=Math.max(0,d-.42)*2.4*(.35+y),C=Math.max(0,v-.5)*2*y,A=(l*s+u)*4;for(let R=0;R<3;R++)o[A+R]=Math.min(255,e.bg[R]+e.ca[R]*b+e.cb[R]*C+e.bg[R]*y*1.5);o[A+3]=255}}i.putImageData(a,0,0);for(let l=0;l<1600;l++){let h=Math.random()*s,f=Math.random()*r,c=Math.random()<.03?1.4:.6;i.globalAlpha=.4+Math.random()*.6,i.fillStyle=Math.random()<.2?"#ffd9b0":Math.random()<.3?"#b9d4ff":"#fff",i.beginPath(),i.arc(h,f,c,0,7),i.fill()}})}function uu(n,e){return os(512,512,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i);for(let s=0;s<900;s++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.05})`,t.fillRect(Math.random()*i,Math.random()*i,30+Math.random()*90,8+Math.random()*40);t.strokeStyle=e,t.lineWidth=2;for(let s=0;s<26;s++){let r=Math.floor(Math.random()*8)*64,a=Math.floor(Math.random()*8)*64,o=64*(1+Math.floor(Math.random()*3)),l=64*(1+Math.floor(Math.random()*2));t.strokeRect(r+1,a+1,o-2,l-2)}t.fillStyle=e;for(let s=0;s<160;s++)t.beginPath(),t.arc(Math.random()*i,Math.random()*i,1.4,0,7),t.fill()})}function Rp(n){let e=n||io[0],t=e.p0,i=e.p1;return os(512,256,(s,r,a)=>{let o=s.createImageData(r,a),l=o.data;for(let h=0;h<a;h++)for(let f=0;f<r;f++){let c=f/r*8,u=h/a*4,p=mr(c,u*3.2+mr(c*.5,u,1,3)*2.5,1.7,5),g=(h*r+f)*4;for(let x=0;x<3;x++)l[g+x]=t[x]+(i[x]-t[x])*Math.min(1,p*1.25);l[g+3]=255}s.putImageData(o,0,0)})}function Gv(){return os(512,256,(n,e,t)=>{let i=n.createImageData(e,t),s=i.data;for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=mr(a/40,r/40,3,4),l=Math.max(0,1-Math.abs(o-.5)*14),h=(r*e+a)*4;s[h]=30+200*l,s[h+1]=120+135*l,s[h+2]=40+80*l,s[h+3]=255}n.putImageData(i,0,0)})}var io=[{name:"violeta",seed:0,bg:[6,8,24],ca:[150,40,210],cb:[115,18,120],fog:658210,p0:[110,70,140],p1:[255,190,150],atm:4892927,sun:16769712,sunSize:420,hemi:9087231,planetPos:[-420,-320,-1050],planetR:1,extra:""},{name:"\xE1mbar",seed:11,bg:[16,9,6],ca:[235,140,40],cb:[210,70,30],fog:1707784,p0:[150,85,40],p1:[255,228,175],atm:16756832,sun:16760944,sunSize:520,hemi:16763024,planetPos:[520,160,-1150],planetR:1.3,extra:"rings"},{name:"carmes\xED",seed:23,bg:[18,4,10],ca:[225,35,70],cb:[130,20,170],fog:1705488,p0:[38,28,34],p1:[150,115,112],atm:16728160,sun:16732224,sunSize:760,hemi:16747162,planetPos:[-360,260,-900],planetR:.7,extra:""},{name:"turquesa",seed:37,bg:[4,14,18],ca:[30,190,170],cb:[40,90,215],fog:398360,p0:[60,110,140],p1:[225,245,255],atm:10479871,sun:12576511,sunSize:380,hemi:10479871,planetPos:[-480,-260,-1100],planetR:1.1,extra:"station"},{name:"abismo",seed:51,bg:[3,3,10],ca:[60,40,150],cb:[190,90,35],fog:328975,p0:[20,40,25],p1:[120,200,120],atm:3800968,sun:16763024,sunSize:0,hemi:12628223,planetPos:[0,0,0],planetR:0,extra:"blackhole"}],rc={},so=-1,vu,ql,Mu,Cp,ln={};function Vv(){let n=os(512,8,(g,x,m)=>{for(let d=0;d<x;d++){let v=eo(d/9,1,1)*.7+eo(d/40,2,2)*.5,y=d<30||d>x-20?0:v*.85;g.fillStyle=`rgba(255,${200+v*40|0},${150+v*60|0},${y})`,g.fillRect(d,0,1,m)}}),e=new Ts(330,620,128,1),t=e.attributes.uv,i=e.attributes.position;for(let g=0;g<t.count;g++){let x=Math.hypot(i.getX(g),i.getY(g));t.setXY(g,(x-330)/290,.5)}let s=new te(e,new ht({map:n,transparent:!0,side:_n,depthWrite:!1,fog:!1,opacity:.9}));s.rotation.set(-1.15,.25,.3),ln.rings=s;let r=new bt,a=new ut({color:10135229,metalness:.85,roughness:.35,fog:!1});r.add(new te(new un(120,14,16,64),a));for(let g=0;g<4;g++){let x=new te(new Di(5,5,240,10),a);x.rotation.z=g*Math.PI/4,r.add(x)}r.add(new te(new Xt(34,32,16),a));for(let g=0;g<24;g++){let x=g/24*Math.PI*2,m=new te(new Xt(3.5,8,6),new ht({color:xt(g%3?10479871:16765562,3),toneMapped:!1,fog:!1}));m.position.set(Math.cos(x)*134,Math.sin(x)*134,0),r.add(m)}r.position.set(420,300,-1100),r.rotation.set(.9,.4,0),ln.station=r;let o=new bt;o.add(new te(new Xt(110,48,24),new ht({color:0,fog:!1})));let l=os(512,8,(g,x,m)=>{for(let d=0;d<x;d++){let v=d/x,y=.6+.4*eo(d/7,3,3),b=Math.pow(1-v,1.6)*y*(v<.03?v/.03:1);g.fillStyle=`rgba(255,${170+85*(1-v)|0},${90+140*(1-v)|0},${b})`,g.fillRect(d,0,1,m)}}),h=new Ts(125,420,160,1),f=h.attributes.uv,c=h.attributes.position;for(let g=0;g<f.count;g++){let x=Math.hypot(c.getX(g),c.getY(g));f.setXY(g,(x-125)/295,.5)}let u=new te(h,new ht({map:l,color:xt(16777215,1.6),transparent:!0,side:_n,blending:Nn,depthWrite:!1,fog:!1,toneMapped:!1}));u.rotation.set(-1.3,0,.2),o.add(u),o.userData.disk=u;let p=hn(16756848,700,.35);p.material.fog=!1,o.add(p),o.position.set(-260,210,-1150),ln.blackhole=o;for(let g in ln)ln[g].visible=!1,pt.add(ln[g])}function dp(n){if(!Nu||n===so)return;so=n;let e=io[n],t=rc[n]||(rc[n]={sky:Ap(e),planet:e.planetR?Rp(e):null});Ns.material.map=t.sky,Ns.material.needsUpdate=!0,pt.fog.color.set(e.fog),vu.color.set(e.hemi),ql.color.set(e.sun),Us.visible=e.sunSize>0,Us.material.color=xt(e.sun,2),Us.scale.set(e.sunSize,e.sunSize,1),ai.visible=e.planetR>0,e.planetR&&(Mu.material.map=t.planet,Mu.material.needsUpdate=!0,ai.scale.setScalar(e.planetR),ai.position.set(...e.planetPos),Cp.material.color=xt(e.atm,2));for(let i in ln)ln[i].visible=e.extra===i;e.extra==="rings"&&(ln.rings.position.copy(ai.position),ln.rings.scale.setScalar(e.planetR))}var ee={},xt=(n,e)=>new De(n).multiplyScalar(e);function Wv(){let n=uu("#c9d2de","rgba(40,50,70,.55)"),e=uu("#3a4152","rgba(0,0,0,.6)"),t=uu("#5b2735","rgba(0,0,0,.6)");n.wrapS=n.wrapT=e.wrapS=e.wrapT=t.wrapS=t.wrapT=er,ee.hull=new ut({color:16777215,map:n,metalness:.78,roughness:.3}),ee.hullDark=new ut({color:16777215,map:e,metalness:.85,roughness:.38}),ee.wing=new ut({color:15265526,map:n,metalness:.75,roughness:.32,side:_n}),ee.glass=new xi({color:862805,metalness:.2,roughness:.05,clearcoat:1,clearcoatRoughness:.05,emissive:670310,emissiveIntensity:.6}),ee.enemy=new ut({color:16777215,map:t,metalness:.8,roughness:.35}),ee.elite=new ut({color:14076159,map:t,metalness:.9,roughness:.25,emissive:3807872,emissiveIntensity:.8}),ee.raptor=new ut({color:13818084,map:n,metalness:.75,roughness:.3}),ee.raptorDark=new ut({color:5923444,map:e,metalness:.85,roughness:.35}),ee.raptorRed=new ut({color:16777215,map:t,metalness:.7,roughness:.3,emissive:3801096,emissiveIntensity:.6}),ee.redGlass=new xi({color:4194312,metalness:.1,roughness:.05,clearcoat:1,emissive:16719920,emissiveIntensity:.9}),ee.eliteGlass=new xi({color:1706048,metalness:.1,roughness:.05,clearcoat:1,emissive:10510591,emissiveIntensity:1}),ee.purpleGlow=new ht({color:xt(11824127,3),toneMapped:!1}),ee.engineGlow=new ht({color:xt(16747066,2),toneMapped:!1}),ee.enemyWing=new ut({color:9081510,map:e,metalness:.85,roughness:.4,side:_n}),ee.cyan=new ht({color:xt(2289919,3),toneMapped:!1}),ee.mag=new ht({color:xt(16722902,3),toneMapped:!1}),ee.nozzle=new ht({color:xt(16734936,1.1),toneMapped:!1}),ee.red=new ht({color:xt(16724804,4),toneMapped:!1}),ee.orange=new ht({color:xt(16747050,3.5),toneMapped:!1}),ee.green=new ht({color:xt(3800968,3),toneMapped:!1}),ee.yellow=new ht({color:xt(16769354,3),toneMapped:!1}),ee.white=new ht({color:xt(16777215,3),toneMapped:!1}),ee.gold=new ut({color:16763210,metalness:1,roughness:.22,emissive:3810304,emissiveIntensity:.6}),ee.rock=new ut({vertexColors:!0,roughness:.95,metalness:.02,envMapIntensity:.35}),ee.lava=new ut({vertexColors:!0,roughness:.9,metalness:.02,envMapIntensity:.35,emissive:4198400,emissiveIntensity:1}),ee.gate=new ut({color:9411509,map:e,metalness:.85,roughness:.4,transparent:!0,opacity:.78,depthWrite:!1}),ee.wall=new ut({color:5857914,map:e.clone(),metalness:.7,roughness:.5,side:_n}),ee.wall.map.wrapS=ee.wall.map.wrapT=er,ee.wall.map.repeat.set(1,18),ee.wall.map.needsUpdate=!0,ee.blob=new xi({envMapIntensity:.35,color:3123290,roughness:.42,metalness:.05,clearcoat:.8,clearcoatRoughness:.2,emissive:16777215,emissiveMap:Gv(),emissiveIntensity:.55,sheen:.5,sheenColor:new De(10158020)}),ee.tentacle=new xi({envMapIntensity:.35,color:2787916,roughness:.35,clearcoat:.9,clearcoatRoughness:.15,emissive:667672,emissiveIntensity:.6}),ee.tentacleHot=new xi({color:12595242,roughness:.3,clearcoat:.9,emissive:16724e3,emissiveIntensity:1.4}),ee.eye=new ut({color:16774064,emissive:16765498,emissiveIntensity:.45,roughness:.3}),ee.pupil=new ut({color:328965,roughness:.1,metalness:.3}),ee.core=new ut({color:16769674,emissive:16758810,emissiveIntensity:2.5,metalness:.3,roughness:.25}),ee.ringFx=new ht({color:xt(16777215,1.5),transparent:!0,opacity:.5,blending:Nn,depthWrite:!1,toneMapped:!1,side:_n})}function hn(n,e,t){let i=new yl(new Ua({map:wp,color:xt(n,2),transparent:!0,opacity:t==null?1:t,blending:Nn,depthWrite:!1,toneMapped:!1}));return i.scale.set(e,e,1),i}var Wn={};function Xv(){if(Wn.hull)return Wn;let n=new bs;n.moveTo(0,2.9),n.lineTo(.32,1.9),n.lineTo(.5,.7),n.lineTo(2.75,-.65),n.lineTo(2.85,-1.15),n.lineTo(1.05,-.95),n.lineTo(.8,-1.75),n.lineTo(.3,-1.5),n.lineTo(-.3,-1.5),n.lineTo(-.8,-1.75),n.lineTo(-1.05,-.95),n.lineTo(-2.85,-1.15),n.lineTo(-2.75,-.65),n.lineTo(-.5,.7),n.lineTo(-.32,1.9),n.closePath(),Wn.hull=new sr(n,{depth:.18,bevelEnabled:!0,bevelThickness:.14,bevelSize:.12,bevelSegments:3,curveSegments:4});let e=new bs;e.moveTo(0,2.3),e.quadraticCurveTo(.42,1.2,.38,-.9),e.lineTo(-.38,-.9),e.quadraticCurveTo(-.42,1.2,0,2.3),Wn.spine=new sr(e,{depth:.3,bevelEnabled:!0,bevelThickness:.16,bevelSize:.1,bevelSegments:3});let t=new bs;return t.moveTo(0,0),t.lineTo(.95,0),t.lineTo(.55,.85),t.lineTo(.3,.85),t.closePath(),Wn.fin=new sr(t,{depth:.05,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1}),Wn.canopy=new Xt(.3,20,12),Wn.engine=new Di(.22,.27,1.1,16),Wn.nozzle=new Di(.19,.19,.05,16),Wn.gun=new Di(.05,.06,1,8),Wn.edge=new Cn(1,.035,.06),Wn.halo=new un(2.1,.06,8,64),Wn}var Eu=[{hull:null,acc:16724804},{hull:2046506,acc:3800968,wing:[1.25,.7]},{hull:2303546,acc:3907839,x:1},{hull:2894900,acc:2289919,ring:1},{hull:3810322,acc:16751150,fwd:1},{hull:3420186,acc:16769354,twin:1},{hull:1847096,acc:8388576,saucer:1},{hull:2758208,acc:11824127,arrow:1},{hull:3806256,acc:16722902,wing:[1.1,1.3],droop:1},{hull:3816772,acc:16053503,heavy:1}];function qv(n){let e="fm"+n;if(ee[e])return ee[e];let t=Eu[n];return ee[e]={hull:t.hull?new ut({color:t.hull,roughness:.45,metalness:.7}):ee.raptor,acc:t.hull?new ht({color:xt(t.acc,2),toneMapped:!1}):ee.red}}function Yv(n,e){e=n?0:(e|0)%Eu.length;let t=Eu[e],i=qv(e),s=Xv(),r=new bt,a=n?ee.purpleGlow:i.acc,o=n?ee.elite:i.hull,l=new te(s.hull,o);l.rotation.x=Math.PI/2,l.position.y=.12,r.add(l);let h=new te(s.spine,n?ee.raptorDark:ee.raptorRed);h.rotation.x=Math.PI/2,h.position.y=.38,r.add(h);let f=new te(s.canopy,n?ee.eliteGlass:ee.redGlass);f.scale.set(.9,.6,2.2),f.position.set(0,.52,1.05),r.add(f);for(let u of[1,-1]){let p=[.5*u,.7],g=[2.75*u,-.65],x=g[0]-p[0],m=g[1]-p[1],d=Math.hypot(x,m),v=new te(s.edge,a);v.scale.x=d,v.position.set((p[0]+g[0])/2,.14,(p[1]+g[1])/2),v.rotation.y=-Math.atan2(m,x),r.add(v);let y=new te(s.fin,ee.raptorDark);y.rotation.set(0,Math.PI/2,u*.38),y.position.set(.62*u,.3,-.6),r.add(y);let b=new te(s.engine,ee.raptorDark);b.rotation.x=Math.PI/2,b.position.set(.55*u,.05,-1.45),r.add(b);let C=new te(s.nozzle,ee.engineGlow);C.rotation.x=Math.PI/2,C.position.set(.55*u,.05,-2.01),r.add(C);let A=hn(n?11824127:16742954,1.1,.55);A.position.set(.55*u,.05,-2.3),r.add(A);let R=new te(s.gun,ee.raptorDark);R.rotation.x=Math.PI/2,R.position.set(2.78*u,.1,-.55),r.add(R);let z=new te(Wn.canopy,a);z.scale.setScalar(.22),z.position.set(2.78*u,.1,-.03),r.add(z)}if(n){let u=new te(s.halo,ee.purpleGlow);u.rotation.x=Math.PI/2,r.add(u),r.userData.halo=u}if(!n){if(t.wing&&r.scale.set(t.wing[0],1,t.wing[1]),t.x){let u=r.clone();u.rotation.z=Math.PI,u.scale.set(.85,.85,.85),r.add(u)}if(t.ring){let u=new te(Bt("fring",()=>new un(2.4,.14,8,40)),a);u.position.z=-.3,r.add(u)}if(t.fwd&&r.children.forEach(u=>{Math.abs(u.position.x)>1&&(u.position.z=-u.position.z*.6+.6)}),t.twin){let u=r.clone();u.scale.set(.7,.7,.7),u.position.x=2.2;let p=u.clone();p.position.x=-2.2,r.add(u,p)}if(t.saucer){let u=new te(Bt("fsauc",()=>new Xt(2.2,20,10)),o);u.scale.set(1,.28,1),r.add(u);let p=new te(Bt("fdome",()=>new Xt(.8,14,8)),a);p.position.y=.55,p.scale.set(1,.5,1),r.add(p)}if(t.arrow){let u=new te(Bt("farrow",()=>new Ji(1.6,4.4,4)),o);u.rotation.x=Math.PI/2,u.position.z=.6,r.add(u)}if(t.droop&&r.children.forEach(u=>{Math.abs(u.position.x)>1.2&&(u.position.y-=.45)}),t.heavy)for(let u of[1,-1]){let p=new te(Bt("fpod",()=>new Cn(.8,.8,2.6)),o);p.position.set(u*1.6,-.2,-.5),r.add(p);let g=new te(Bt("fpodl",()=>new Cn(.1,.1,2)),a);g.position.set(u*1.6,.25,-.5),r.add(g)}}let c=new bt;return c.add(r),c.userData.inner=r,c}var Su=[];function Zv(){for(let n=0;n<6;n++){let e=new $i(1,4);e.deleteAttribute("normal"),e.deleteAttribute("uv"),e=cu(e);let t=e.attributes.position,i=new Float32Array(t.count*3),s=n*17.3;for(let r=0;r<t.count;r++){ft.fromBufferAttribute(t,r).normalize();let a=mr(ft.x*1.6+s,ft.y*1.6,ft.z*1.6,4),o=eo(ft.x*5+s,ft.y*5,ft.z*5),l=Math.max(0,.62-mr(ft.x*2.4-s,ft.y*2.4,ft.z*2.4,2))*.5,h=.78+.55*a-l*.5+o*.05;t.setXYZ(r,ft.x*h*(n%2?1.15:1),ft.y*h*.9,ft.z*h);let f=Math.max(.05,.16+.2*a+.08*o-l*.25);i[r*3]=f*1.08,i[r*3+1]=f*.92,i[r*3+2]=f*.8}e.setAttribute("color",new Pt(i,3)),e.computeVertexNormals(),Su.push(e)}}function Jv(n){let e=new bt;e.add(new te(new un(n,.2,16,72),ee.gold));let t=new te(new un(n-.28,.045,8,72),ee.yellow);e.add(t);for(let s=0;s<8;s++){let r=s/8*Math.PI*2,a=new te(new Cn(.5,.5,.5),ee.hullDark);a.position.set(Math.cos(r)*n,Math.sin(r)*n,0),a.rotation.z=r,e.add(a);let o=new te(new Xt(.12,8,6),ee.cyan);o.position.set(Math.cos(r)*(n+.28),Math.sin(r)*(n+.28),0),e.add(o)}let i=hn(16767050,n*3.2,.25);return e.add(i),e}function $v(){let n=new bt,e=new te(new ii(.75,0),new ut({color:8257456,emissive:2162560,emissiveIntensity:1.6,metalness:.2,roughness:.15}));n.add(e);let t=new te(new un(1.25,.05,8,48),ee.green);return n.add(t),n.add(hn(3800968,3.5,.6)),n.userData.spin=[e,t],n}function Kv(n){let e=new bt,t=n.gap,i=-Ae-4,s=Ae+4,r=-Mn-4,a=Mn+4,o=1.2,l=[[i,r,s,t[1]],[i,t[3],s,a],[i,t[1],t[0],t[3]],[t[2],t[1],s,t[3]]];for(let g of l){let x=g[2]-g[0],m=g[3]-g[1];if(x<.1||m<.1)continue;let d=new te(new Cn(x,m,o),ee.gate);d.position.set((g[0]+g[2])/2,-(g[1]+g[3])/2,0),e.add(d)}let h=t[2]-t[0],f=t[3]-t[1],c=(t[0]+t[2])/2,u=-(t[1]+t[3])/2;for(let[g,x,m,d]of[[h,.12,c,u+f/2],[h,.12,c,u-f/2],[.12,f,c-h/2,u],[.12,f,c+h/2,u]]){let v=new te(new Cn(Math.min(g,60),Math.min(x,60),o+.1),ee.orange);v.position.set(m,d,0),e.add(v)}let p=new te(new Es(Math.min(h,40),Math.min(f,40)),new ht({color:xt(3800968,.6),transparent:!0,opacity:.06,blending:Nn,depthWrite:!1,toneMapped:!1}));return p.position.set(c,u,0),e.add(p),e}var Un=null,Mi=null,Yl=null,_i=null;function Qv(){let n=new bt,e=new xi({color:4928696,emissive:1839200,emissiveIntensity:.35,roughness:.32,metalness:.25,flatShading:!0,envMapIntensity:.25,clearcoat:.4}),t=new ut({color:9075967,emissive:2759312,emissiveIntensity:.3,roughness:.3,metalness:.3,flatShading:!0}),i=new te(new ii(5.5,0),e);i.scale.set(1,1.35,1),n.add(i);let s=new te(new $i(1.6,1),new ht({color:xt(16727968,1.2),toneMapped:!1}));s.position.z=4.6,n.add(s);let r=new bt;for(let f=0;f<6;f++){let c=f/6*Math.PI*2,u=new te(new Ji(.9,4.2,5),t);u.position.set(Math.cos(c)*3.2,6.8,Math.sin(c)*3.2),u.rotation.z=-Math.cos(c)*.35,u.rotation.x=Math.sin(c)*.35,r.add(u)}n.add(r);let a=new bt;for(let f=0;f<8;f++){let c=f/8*Math.PI*2,u=new te(new ii(1,0),t);u.scale.set(.7,2.4,.7),u.position.set(Math.cos(c)*10,Math.sin(c*2)*1.5,Math.sin(c)*10),u.rotation.z=c,a.add(u)}n.add(a);let o=new ht({color:xt(10128639,1.1),toneMapped:!1,transparent:!0,opacity:.55}),l=new te(new un(8.2,.08,6,80),o),h=l.clone();return l.rotation.x=Math.PI/2.4,h.rotation.y=Math.PI/2.6,n.add(l,h),n.userData={core:i,heart:s,crown:r,orbit:a,r1:l,r2:h},n}function jv(){let n=new bt;Mi=new $i(8.5,4),Mi.deleteAttribute("uv"),Mi.deleteAttribute("normal"),Mi=cu(Mi);let e=Mi.attributes.position,t=new Float32Array(e.count*2);for(let o=0;o<e.count;o++)ft.fromBufferAttribute(e,o).normalize(),t[o*2]=.5+Math.atan2(ft.z,ft.x)/(Math.PI*2),t[o*2+1]=.5+Math.asin(ft.y)/Math.PI;Mi.setAttribute("uv",new Pt(t,2)),Yl=Float32Array.from(e.array),Mi.computeVertexNormals();let i=new te(Mi,ee.blob);n.add(i),n.userData.body=i;for(let o of[-1,1]){let l=new te(new Xt(1.5,24,16),ee.eye);l.position.set(o*3,2,7.2),n.add(l);let h=new te(new Xt(.7,16,12),ee.pupil);h.position.set(o*3,2,8.4),h.scale.set(1,1.5,.5),n.add(h)}n.userData.pupils=n.children.filter(o=>o.material===ee.pupil);let s=new te(new un(2.2,.35,10,40,Math.PI),ee.red);s.position.set(0,-1.5,7.6),s.rotation.z=Math.PI,n.add(s);let r=new bt;pt.add(r),n.userData.tentG=r;let a=[];for(let o=0;o<6;o++){let l=[];for(let h=0;h<18;h++){let f=new te(new Xt(1.1-h*.048,16,12),ee.tentacle);r.add(f),l.push(f)}a.push(l)}return n.userData.tent=a,n}function ac(){if(!pt)return;an&&pt.remove(an);let n=xe.p.shipSel,e=xe.p.ships[n],t=mo(n);an=Wp(n,t.tier,e.parts,po[xe.p.paint][1],gc[xe.p.trail][1]),pt.add(an)}var ur,Qa,Ds,Ps,Ns,ai,Us,an,fu,ji,Is,Pp=[],aa,oc,Nu=!1,bu=2500;function eM(){Ki=new Da({canvas:ic,antialias:!0,powerPreference:"high-performance"}),Ki.toneMapping=qa,Ki.toneMappingExposure=1.05,Ki.outputColorSpace=Jt,pt=new $r,pt.fog=new gl(658210,70,gt+40),In=new yn(80,1,.1,3e3);let n=new Jr(Ki);pt.environment=n.fromScene(new Vl,.04).texture,wp=Hv(),hu=kv(),Wv(),Zv(),Ns=new te(new Xt(1500,48,24),new ht({map:(rc[0]={sky:Ap(io[0]),planet:Rp(io[0])}).sky,side:sn,fog:!1,toneMapped:!1})),pt.add(Ns);let e=new Float32Array(3e3*3),t=new Float32Array(3e3*3);for(let c=0;c<3e3;c++){ft.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(1200),e.set([ft.x,ft.y,ft.z],c*3);let u=.6+Math.random()*.4;t.set([u,u*(.85+Math.random()*.15),u],c*3)}let i=new Lt;i.setAttribute("position",new Pt(e,3)),i.setAttribute("color",new Pt(t,3)),pt.add(new Fa(i,new Kr({size:2.2,sizeAttenuation:!1,vertexColors:!0,map:hu,transparent:!0,depthWrite:!1,fog:!1,blending:Nn}))),ai=new bt;let s=Mu=new te(new Xt(260,64,32),new ut({map:rc[0].planet,roughness:.9,metalness:0,fog:!1}));ai.add(s);let r=Cp=hn(4892927,640,.55);r.material.fog=!1,ai.add(r),ai.position.set(-420,-320,-1050),pt.add(ai),Us=hn(16769712,420,.9),Us.material.fog=!1,Us.position.set(700,520,-1300),pt.add(Us),vu=new Cl(9087231,1706786,.55),pt.add(vu);let a=new jr(16773340,1.9);a.position.set(30,40,20),pt.add(a);let o=new jr(6258175,1.6);o.position.set(-30,10,-60),pt.add(o),ql=new jr(16763024,1.1),ql.position.set(700,520,-1300),pt.add(ql),aa=new or(16752704,0,60,1.6),pt.add(aa),oc=new or(16728016,3,10,2),pt.add(oc),Ti=new bt,pt.add(Ti),ac(),ur=new te(new wl(1.2,32),new ht({color:0,transparent:!0,opacity:.45,depthWrite:!1})),ur.rotation.x=-Math.PI/2,pt.add(ur),Ps=new bt;{let c=new te(new ii(.55,1),ee.hullDark);c.scale.set(1,.6,1.4),Ps.add(c);let u=new te(new Xt(.18,10,8),ee.cyan);u.position.z=-.6,Ps.add(u),Ps.add(hn(2289919,1.6,.7))}pt.add(Ps),ji=new Lt,ji.setAttribute("position",new Pt(new Float32Array(bu*3),3).setUsage(Nl)),ji.setAttribute("color",new Pt(new Float32Array(bu*3),3).setUsage(Nl)),fu=new Fa(ji,new Kr({size:.9,map:hu,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Nn,toneMapped:!1})),fu.frustumCulled=!1,pt.add(fu);let l=new Float32Array(260*6),h=new Lt;h.setAttribute("position",new Pt(l,3).setUsage(Nl)),Is=new _l(h,new Oa({color:xt(10475775,1.2),transparent:!0,opacity:.35,blending:Nn,depthWrite:!1,toneMapped:!1})),Is.frustumCulled=!1,Is.userData.p=[];for(let c=0;c<260;c++)Is.userData.p.push([q(-40,40),q(-40,40),q(0,gt)]);pt.add(Is);let f=os(256,256,(c,u)=>{c.fillStyle="#000",c.fillRect(0,0,u,u),c.strokeStyle="rgba(80,200,255,.9)",c.lineWidth=3,c.strokeRect(1,1,u-2,u-2),c.strokeStyle="rgba(80,200,255,.25)",c.lineWidth=1,c.beginPath(),c.moveTo(u/2,0),c.lineTo(u/2,u),c.moveTo(0,u/2),c.lineTo(u,u/2),c.stroke()});f.wrapS=f.wrapT=er,f.repeat.set(15,40),Qa=new te(new Es(90,240),new ut({color:725028,metalness:.9,roughness:.35,transparent:!0,opacity:.55})),Qa.rotation.x=-Math.PI/2,Qa.position.set(0,ja-.02,-90),pt.add(Qa),Ds=new te(new Es(90,240),new ht({map:f,color:xt(4245759,.55),transparent:!0,opacity:.55,blending:Nn,depthWrite:!1,toneMapped:!1})),Ds.rotation.x=-Math.PI/2,Ds.position.set(0,ja,-90),pt.add(Ds);for(let c of[-1,1]){let u=new te(new Es(gt+60,30),ee.wall);u.rotation.y=Math.PI/2,u.position.set(c*(Ae+5),10,-gt/2+20),u.visible=!1,pt.add(u),Pp.push(u)}hr=new Hl(Ki),hr.addPass(new kl(pt,In)),sc=new ta(new oe(256,256),.8,.45,.9),hr.addPass(sc),hr.addPass(new Gl),Vv(),Nu=!0,so=0,Uu()}function Uu(){if(!Ki)return;let n=parseFloat(ic.style.width),e=parseFloat(ic.style.height),t=Math.min(window.devicePixelRatio||1,1.6)*Ka;Ki.setPixelRatio(t),Ki.setSize(n,e,!1),hr.setPixelRatio(t),hr.setSize(n,e),sc.resolution.set(n*t/2,e*t/2);let i=n/e,s=et(9.5/21/i,Math.tan(Ya.degToRad(28)),Math.tan(Ya.degToRad(40)));In.aspect=i,In.fov=Ya.radToDeg(2*Math.atan(s)),In.updateProjectionMatrix()}function Ja(n,e,t){if(!In||(ft.set(n,-e,-t).project(In),ft.z>1||ft.z<-1))return null;let i=Math.max(1,t+cr),s=ye/(2*Math.tan(Ya.degToRad(In.fov/2))*i);return[(ft.x*.5+.5)*D,(-ft.y*.5+.5)*ye,s]}var Zl=0,pp={};function Bt(n,e){return pp[n]||(pp[n]=e())}function tM(){let n=new bt;ee.mineBody=ee.mineBody||new ut({color:3158845,metalness:.85,roughness:.3}),ee.mineLight=ee.mineLight||new ht({color:xt(16722490,2.4),toneMapped:!1}),n.add(new te(Bt("mineS",()=>new $i(.85,1)),ee.mineBody));let e=Bt("mineP",()=>new Ji(.16,.7,6));for(let s of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,-.7,0]]){let r=new te(e,ee.mineBody);ft.set(...s).normalize(),r.position.copy(ft).multiplyScalar(1.05),r.quaternion.setFromUnitVectors(new P(0,1,0),ft),n.add(r)}let t=new te(Bt("mineL",()=>new Xt(.28,10,8)),ee.mineLight);t.position.set(0,.7,.45),n.add(t);let i=hn(16722490,2.6,.7);return i.position.copy(t.position),n.add(i),n.userData.blink=i,n}function nM(){let n=new bt;ee.cellMat=ee.cellMat||new ht({color:xt(3800968,2.2),toneMapped:!1});let e=new te(Bt("cellO",()=>new ii(.8,0)),ee.cellMat);return e.scale.set(1,1.5,1),n.add(e),n.add(hn(3800968,3.4,.6)),n.userData.spin=e,n}function iM(n){if(n.mesh)return n.mesh;let e;if(n.type==="rock"||n.type==="core"){let t=Su[Math.abs(Math.round(n.r*977+(n.x||0)*13))%Su.length];if(e=new te(t,n.type==="core"?ee.core:n.comet?ee.ice=ee.ice||new ut({color:10475775,emissive:2780415,emissiveIntensity:.35,roughness:.25,metalness:.1,flatShading:!0}):n.big?ee.lava:ee.rock),e.scale.setScalar(n.r*(n.type==="core"?.9:1)),n.type==="core"){let i=hn(16761402,n.r*5,.8);e.add(i)}}else n.type==="fighter"?(e=Yv(n.elite,n.v|0),e.scale.setScalar(n.elite?1.75:1.5)):n.type==="ring"?e=Jv(n.r):n.type==="pow"?e=$v():n.type==="mine"?e=tM():n.type==="cell"?e=nM():n.type==="gate"&&(e=Kv(n));if(e.userData.o=n,Ti.add(e),n.mesh=e,n.type!=="core"&&n.type!=="gate"){let t=new te(Bt("ring",()=>new Ts(.92,1,64)),ee.ringFx.clone());t.material.color=xt(n.type==="ring"?16769354:n.type==="pow"||n.type==="cell"?3800968:n.type==="mine"?16722490:n.type==="fighter"?16731498:16751150,1.4),Ti.add(t),n.ringM=t}return e}function mp(n,e){if(n.mesh)return n.mesh;let t;if(e&&n.kind==="laser")t=new te(Bt("elaser",()=>new Ss(.12,2.6,4,6)),ee.orange),t.add(hn(16747050,2.2,.7)),t.userData.orient=1;else if(e&&n.kind==="beam")t=new te(Bt("ebeam",()=>new Ss(.1,3.6,4,6)),ee.purpleGlow),t.add(hn(11824127,2.2,.6)),t.userData.orient=1;else if(e&&n.kind==="missile"){t=new bt;let i=new te(Bt("emis",()=>new Di(.16,.2,1.4,10)),ee.raptorDark);t.add(i);let s=new te(Bt("emistip",()=>new Ji(.17,.5,10)),ee.red);s.position.y=.95,t.add(s);let r=hn(16752704,1.6,.9);r.position.y=-1,t.add(r),t.userData.orient=1}else if(e&&n.kind==="plasma")t=new te(Bt("eplasma",()=>new un(.55,.16,8,24)),ee.green),t.add(hn(3800968,3,.8)),t.userData.spin=1;else if(e&&n.kind==="spore"){ee.spore=ee.spore||new ut({color:10288954,emissive:3836432,emissiveIntensity:.6,roughness:.6}),t=new bt;let i=new te(Bt("spore",()=>new $i(.55,1)),ee.spore);t.add(i);for(let s=0;s<6;s++){let r=new te(Bt("sporek",()=>new Ji(.14,.5,5)),ee.spore);ft.set(Math.cos(s),Math.sin(s*2.1),Math.sin(s)).normalize(),r.position.copy(ft).multiplyScalar(.6),r.quaternion.setFromUnitVectors(new P(0,1,0),ft),t.add(r)}t.userData.tumble=1}else e&&n.kind==="shard"&&(ee.shard=ee.shard||new ut({color:13155583,emissive:6966527,emissiveIntensity:.7,roughness:.2,metalness:.3,flatShading:!0}),t=new te(Bt("shard",()=>new ii(.45,0)),ee.shard),t.scale.set(1,3,1),t.userData.orient=1);if(t){let i=new te(Bt("ring",()=>new Ts(.92,1,64)),ee.ringFx.clone());return i.material.color=xt(16747050,1.4),Ti.add(i),n.ringM=i,Ti.add(t),n.mesh=t,t}if(e){ee.orb=ee.orb||new ht({color:xt(16724821,1.15),toneMapped:!1}),t=new te(Bt("eshot",()=>new Xt(.55,14,10)),ee.orb),t.add(hn(16724821,1.9,.35));let i=new te(Bt("ring",()=>new Ts(.92,1,64)),ee.ringFx.clone());i.material.color=xt(16724821,1.4),Ti.add(i),n.ringM=i}else n.target?(t=new te(Bt("missile",()=>new Ss(.14,.9,4,8)),ee.cyan),t.add(hn(2289919,2.2,.9))):t=new te(Bt("bolt",()=>new Ss(.07,1.6,4,6)),n.mult?ee.yellow:ee.cyan);return t.rotation.x=Math.PI/2,Ti.add(t),n.mesh=t,t}function $a(n){n&&(n.userData.f=Zl)}function sM(n){if(!Nu)return;Zl++;let e=ge===Hs||ge===fa||ge===go,t=ge!==Fn&&!e;if(ge===Fn||e)Cs+=(0-Cs)*.05,_u=0,In.position.set(Cs,10.5,20),In.lookAt(0,-2,-38);else{let c=-(F.y*.5+-1),u=-F.zs;In.position.set(Cs,c+10,u+16),In.lookAt(Cs*.9,c+8,u-30),fr||In.rotateZ(_u)}lo>0&&!fr&&(In.position.x+=q(-.35,.35),In.position.y+=q(-.35,.35)),dp(ge===Fn||e?0:Dn%5),ln.blackhole&&ln.blackhole.visible&&(ln.blackhole.userData.disk.rotation.z+=n*.15),ln.station&&ln.station.visible&&(ln.station.rotation.z+=n*.03),Ns.rotation.y+=n*.004,Ns.rotation.x=.25,ai.rotation.y+=n*.01,ai.children[0].rotation.y+=n*.02;let i=ge===Fn&&ha==="3d"||ge===fo||ge===Nt||ge===Jn||ge===ua&&Ei;if(an.visible=i&&!(rs>0&&Math.floor(rs*12)%2),ge===Fn)an.position.set(0,12.6,5),an.rotation.set(.35,Ne*.6,Math.sin(Ne*.8)*.15),an.scale.setScalar(.9);else{let c=F.roll>0?(1-F.roll/.6)*Math.PI*2:0;an.scale.setScalar(.82),an.position.set(F.x,-F.y,-F.zs),an.rotation.set(-.05-(F.tz-F.zs)*.03,-F.bank*.25,-F.bank*2.2+c)}for(let c of an.userData.flames){let u=(c.material.color.r>1.5?1.05:.55)*(1+Math.sin(Ne*50+c.id)*.1+(ge===Nt?.12:0));c.scale.set(u,u,1)}{let c=an.userData.shield.material.uniforms;c.time.value=Ne,c.opacity.value=F.roll>0?.8:ao>0?.45+Math.sin(Ne*6)*.1:rs>0?.35*(1+Math.sin(Ne*30)):0}i1(n),Ps.visible=ge!==Fn&&i&&mt(14)>0,Ps.position.set(F.x+3.4,-F.y+1.4+Math.sin(Ne*3)*.3,-F.zs+.5),Ps.rotation.z=Ne*2,ur.visible=an.visible&&ge!==Fn,ur.position.set(F.x,ja+.03,-F.zs);{let c=(Mt-F.y)/(Mt-vt);ur.scale.set(1.3-c*.5,1-c*.35,1),ur.material.opacity=.5-c*.3}oc.position.set(an.position.x,an.position.y,an.position.z+2.4),oc.intensity=i?1.2:0,Ds.material.map.offset.y=(Ds.material.map.offset.y+n*(t?Zn:6)/6)%1,Ds.material.color=xt(se&&t?new De(se.col).getHex():4245759,.55),Ds.position.x=Qa.position.x=Cs*.5;{let c=t&&se&&se.kind==="nebula";if(pt.fog.near=c?4:70,pt.fog.far=c?46:gt+40,c){pt.fog.color.set(460303),Ns.material.color.setScalar(.18),ai.visible=!1,Us.visible=!1;for(let u in ln)ln[u].visible=!1;window.__nebOn=1}else if(window.__nebOn){window.__nebOn=0,Ns.material.color.setScalar(1);let u=so;so=-1,dp(u)}}for(let c of Pp)c.visible=t&&se&&se.kind==="trench",c.material.map.offset.y=Ne*Zn/18%1;for(let c of Oe){let u=iM(c);if($a(u),u.position.set(c.x,-c.y,-c.z),u.visible=c.type==="gate"?c.z>F.zs-1.5:c.z>F.zs-.8,c.type==="rock"||c.type==="core")u.rotation.set(c.ax||0,c.ay||0,0);else if(c.type==="fighter")u.userData.inner.userData.halo&&(u.userData.inner.userData.halo.rotation.z=Ne*3),ft.set(F.x+(c.arrived?0:(c.x-F.x)*.5),-F.y,-F.zs),u.lookAt(ft),u.rotateZ(-(c.bank||0)*1.2+(c.pat===1||c.dive||c.evT>0?c.spin:0));else if(c.type==="ring")u.rotation.z=c.az||0;else if(c.type==="pow")u.userData.spin[0].rotation.y=Ne*2,u.userData.spin[1].rotation.x=Ne*1.5;else if(c.type==="mine")u.rotation.set(Ne*.7+c.ph,Ne*.5,0),u.userData.blink.material.opacity=Math.sin(Ne*(c.armed?18:6)+c.ph)>0?.9:.15;else if(c.type==="cell")u.userData.spin.rotation.y=Ne*2.5;else if(c.type==="gate"&&c.slide){let p=(c.gap[0]+c.gap[2])/2;u.position.x=p-(c.gx0==null?c.gx0=p:c.gx0)}if(c.ringM){$a(c.ringM);let p=et(1-c.z/70,0,1),g=c.type==="pow"||c.type==="cell",x=Math.hypot(c.x-F.x,c.y-F.y)<(c.r||1)+2.2,m=c.z-F.zs;c.ringM.visible=c.type!=="ring"&&m>-1&&m<30&&(g||x),c.ringM.position.set(c.x,ja+.05,-c.z),c.ringM.rotation.x=-Math.PI/2;let d=(c.r||1)*1.1;c.ringM.scale.set(d,d,1),c.ringM.material.opacity=g?.55:.5+.4*Math.sin(Ne*14)}if(c.type==="ring"&&c.mesh){let p=Math.abs(c.x-F.x),g=p<c.r-.2&&c.z<40;c.mesh.children[1].material=g?ee.green:ee.yellow}}for(let c of En){let u=mp(c,!1);$a(u),u.position.set(c.x,-c.y,-c.z),c.target&&(ft.set(c.vx||0,-(c.vy||0),-c.vz).normalize(),u.quaternion.setFromUnitVectors(new P(0,1,0),ft))}for(let c of Os){let u=mp(c,!0);if($a(u),u.position.set(c.x,-c.y,-c.z),u.visible=c.z>F.zs-.8,u.userData.orient&&(ft.set(c.vx,-c.vy,-c.vz).normalize(),u.quaternion.setFromUnitVectors(new P(0,1,0),ft)),u.userData.spin&&(u.rotation.x=Math.PI/2,u.rotation.z=Ne*9),u.userData.tumble&&u.rotation.set(Ne*3,Ne*2,0),c.ringM){$a(c.ringM);let p=et(1-c.z/60,0,1);c.ringM.visible=c.z>F.zs-1&&c.z<F.zs+30&&Math.hypot(c.x-F.x,c.y-F.y)<2.5,c.ringM.position.set(c.x,ja+.05,-c.z),c.ringM.rotation.x=-Math.PI/2,c.ringM.scale.set(.8,.8,1),c.ringM.material.opacity=.6*p+.2}}if(Ee){Un||(Un=jv(),pt.add(Un)),Un.visible=!0,Un.scale.setScalar(1.05),Un.position.set(Ee.x,-Ee.y,-Ee.z),Un.rotation.set(Math.sin(Ee.t*.7)*.12,Math.sin(Ee.t*.5)*.25,Math.sin(Ee.t*.4)*.08);let c=Mi.attributes.position,u=Ee.t,p=Ee.phase===3?.16:.1,g=Ee.variant===1;for(let x=0;x<c.count;x++){let m=Yl[x*3],d=Yl[x*3+1],v=Yl[x*3+2],y=g?1+.32*Math.pow(Math.abs(Math.sin(m*1.1)*Math.sin(d*1.3)*Math.sin(v*.9+u*.6)),.6):1+p*Math.sin(m*.55+u*2.2)*Math.sin(d*.6+u*1.7)+.05*Math.sin(v*1.3+u*4);c.setXYZ(x,m*y,d*y*.9,v*y)}c.needsUpdate=!0,Zl%3===0&&Mi.computeVertexNormals(),ee.blob.color.set(Ee.variant===1?Ee.phase===2?4080214:Ee.phase===3?10103910:4927390:Ee.phase===2?7307142:Ee.phase===3?14239546:3134315),ee.blob.roughness=Ee.variant===1?.38:.5,ee.blob.metalness=Ee.variant===1?.35:.05,ee.blob.emissiveIntensity=(Ee.phase===3?.22+Math.sin(u*8)*.08:Ee.phase===2?.03:.07+Math.sin(u*2.5)*.03)*(Ee.variant?.5:1),ee.blob.envMapIntensity=Ee.variant?.12:.25,ee.blob.clearcoat=Ee.variant?.3:.6,Un.userData.tentG.visible=!Ee.variant,Ee.tent&&Un.userData.tent.forEach((x,m)=>{let d=Ee.tent[m];x.forEach((v,y)=>{let b=d.pts[y];b&&v.position.set(b[0],-b[1],-b[2]),v.material=d.state===1||d.state===2?ee.tentacleHot:ee.tentacle})});for(let x of Un.userData.pupils){let m=x.position.x>0?1:-1;x.position.set(m*3+et((F.x-Ee.x)*.05,-.6,.6),2+et((Ee.y-F.y)*.05,-.6,.6),8.4)}if(Ee.variant){Un.visible=!1,_i||(_i=Qv(),pt.add(_i));let x=_i.userData,m=Ee.t;_i.visible=!0,_i.position.set(Ee.x,-Ee.y,-Ee.z),_i.rotation.set(Math.sin(m*.5)*.15,m*.25,0),x.orbit.rotation.y=m*(Ee.phase===3?1.6:.8),x.r1.rotation.z=m*.9,x.r2.rotation.x=m*.7,x.crown.rotation.y=-m*.6,x.heart.scale.setScalar(1+Math.sin(m*(Ee.phase===3?9:4))*.15),x.heart.visible=Ee.phase!==2,x.core.material.emissiveIntensity=Ee.phase===3?.55:.3}else _i&&(_i.visible=!1)}else Un&&(Un.visible=!1,Un.userData.tentG.visible=!1),_i&&(_i.visible=!1);let s=ji.attributes.position.array,r=ji.attributes.color.array,a=0,o=new De;for(let c of Si){if(a>=bu)break;let u=1-c.t/c.life;s[a*3]=c.x,s[a*3+1]=-c.y,s[a*3+2]=-c.z,o.set(c.col).multiplyScalar(2.2*u),r[a*3]=o.r,r[a*3+1]=o.g,r[a*3+2]=o.b,a++}ji.setDrawRange(0,a),ji.attributes.position.needsUpdate=!0,ji.attributes.color.needsUpdate=!0;let l=Is.geometry.attributes.position.array,h=t&&ge!==Jn?Zn*1.4:8,f=t?2+Zn*.12:.6;Is.userData.p.forEach((c,u)=>{ge!==Jn&&(c[2]-=h*n),c[2]<-cr+1&&(c[2]+=gt+cr,c[0]=q(-40,40),c[1]=q(-40,40),Math.abs(c[0])<9&&Math.abs(c[1])<12&&(c[0]+=18*Math.sign(c[0]||1))),l.set([c[0],-c[1],-c[2],c[0],-c[1],-(c[2]+f)],u*6)}),Is.geometry.attributes.position.needsUpdate=!0,aa.intensity=Math.max(0,aa.intensity-n*160);for(let c=Ti.children.length-1;c>=0;c--){let u=Ti.children[c];u.userData.f!==Zl&&Ti.remove(u)}hr.render(n)}function rM(n,e,t,i){aa.position.set(n,-e,-t),aa.intensity=i?260:120}function ae(n,e,t,i,s,r,a,o,l){if(L.globalAlpha=o==null?1:o,L.font=`${a||"bold"} ${i}px ${yu}`,L.textAlign=r||"center",L.textBaseline="middle",l){let h=L.measureText(n).width;h>l&&(i=Math.max(i*.62,i*l/h),L.font=`${a||"bold"} ${i}px ${yu}`)}L.lineJoin="round",L.strokeStyle="rgba(0,0,0,.75)",L.lineWidth=Math.max(1.5,i*.2),L.strokeText(n,e,t,l||void 0),L.fillStyle=s,L.fillText(n,e,t,l||void 0),L.globalAlpha=1}function mc(n,e,t,i,s){L.save(),L.shadowColor=s,L.shadowBlur=i*.6,ae(n,e,t,i,s),L.restore(),ae(n,e,t,i,"#fff","center","bold",.85)}function ro(n,e,t){L.font=`${t}px ${yu}`;let i=/[　-鿿＀-￯]/.test(n),s=i?[...n]:n.split(" "),r=[],a="";for(let o of s){let l=a?i?a+o:a+" "+o:o;L.measureText(l).width>e&&a?(r.push(a),a=o):a=l}return a&&r.push(a),r}var pn=[];function ns(n,e,t,i,s,r){let a=r||_*62,o=_*11.5;L.save(),L.strokeStyle=i,L.lineWidth=2.5*Gt,L.shadowColor=i,L.shadowBlur=_*3,L.fillStyle="rgba(10,14,30,.75)",L.beginPath(),L.roundRect(e-a/2,t-o/2,a,o,o/2),L.fill(),L.stroke(),L.restore(),ae(re(n),e,t+1,_*4.6,"#fff"),pn.push({id:s,x:e-a/2,y:t-o/2,w:a,h:o})}var gp=["GLORBAX","VORMULH","KRAAZ-TUL","MOGGRATH","XILTHOR","ZUBBAROTH","NYARGH","QUOLLOTH","BRAKKUS","OOZMAR","THRAXIL","GURGANTH","VELLMOOR","SKRIVAX","MALGOTH","YTHRUZ","KORVALAX","DRAUGMOR","ZEPHRAAL","AZATHUL"],du=["CINTUR\xD3N DE ORI\xD3N","NEBULOSA CARMES\xCD","ABISMO DE CASIOPEA","FRONTERA DE ANDR\xD3MEDA","CORAZ\xD3N DE LA V\xCDA L\xC1CTEA","MAR DE SIRIO","FORJA DE VEGA","RUINAS DE ALTAIR"],aM=[""," II"," III"," IV"," V"," VI"," VII"," VIII"," IX"," X"],Ip=n=>{var e;return re(du[n%du.length])+((e=aM[Math.floor(n/du.length)])!=null?e:" +")};function Lp(n){let e=Math.floor(n/5),t=n%5;if(e===1)return t===0?{name:"Campo de minas",goal:()=>Ve("Cruza el campo minado: {0} s",90),kind:"mines",time:90,col:W.red,sec:e}:t===1?{name:"Lluvia de cometas",goal:()=>Ve("Recoge {0} celdas de energ\xEDa",28),kind:"cells",need:28,total:42,col:W.grn,sec:e}:t===2?{name:"Caza del interceptor",goal:()=>Ve("Derriba {0} interceptores en {1} s",7,150),kind:"hunt",need:7,time:150,col:W.pur,sec:e}:t===3?{name:"Nebulosa oscura",goal:()=>Ve("Sobrevive a ciegas: {0} s",90),kind:"nebula",time:90,col:W.cyan,sec:e}:{name:Ve("{0} colosal","VORMULH"),boss:"VORMULH",goal:()=>re("Derrota al Tit\xE1n de cristal"),kind:"boss",variant:1,col:W.pur,sec:e};if(t===0){let s=80+e*10;return{name:"Campo de asteroides",goal:()=>Ve("Llega a la baliza: {0} s",s),kind:"rocks",time:s,col:W.cyan,sec:e}}if(t===1){let s=30+2*e,r=42+2*e;return{name:"Anillos de salto",goal:()=>Ve("Cruza {0} anillos por el centro",s),kind:"rings",need:s,total:r,col:W.yel,sec:e}}if(t===2){let s=40+4*e;return{name:"Escuadr\xF3n en picado",goal:()=>Ve("Derriba {0} cazas",s),kind:"squad",need:s,col:W.mag,sec:e}}if(t===3){let s=75+6*e;return{name:"La trinchera",goal:()=>re("Cruza la trinchera sin chocar"),kind:"trench",len:s,col:W.grn,sec:e}}let i=gp[e%gp.length];return{name:Ve("{0} colosal",i),boss:i,goal:()=>re("Derrota al Tit\xE1n"),kind:"boss",col:W.grn,sec:e}}var Bn=Bs.get("h3d",{stars:[],best:[]});Array.isArray(Bn.stars)||(Bn.stars=[]);Array.isArray(Bn.best)||(Bn.best=[]);var gr=10,Dp=()=>{let n=0;for(;n<gr&&Bn.stars[n]>0;)n++;return n},Xn=Math.floor(Dp()/5),lc=0,Fn=0,fo=1,Nt=2,ua=3,Jn=4,ge=Fn,Dn=0,se=null,Ne=0,fn=0,ci=3,rs=0,Ei=!1,Tu="",Np=0,F={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},Oe=[],En=[],Os=[],Si=[],oM=[],dr=[],dn=[],$n=!1,to=0,pu=0,vn=0,Zn=34,Ni=()=>null;var lM=()=>null,Qi={},Jl={atk:1,spd:1},xp=0,sa=1,es=1,cc=0,oa=3,ao=0,oo=!1,hc=0,$l=0,Kl=0,Ql=0,uc=0,Yt=0,Oi=0,Dt=0,Ee=null,cM=0,lo=0,co=0;function jl(n){n>=gr&&(n=gr-1),Dn=n,se=Lp(n),Xl=1234+n*977,lc=0,an&&ac(),ge=fo,Ne=0,fn=0,window.__h3dRefresh(),cc=Vu.reduce((e,t)=>e+(t|0),0),sa=Math.pow((1+.5*mt(6))/(1-.1*mt(0))*(1+.6*Math.min(1,mt(7))+.3*(mt(7)>=2))*(1+.3*mt(8))*(1+.25*mt(9)+.25*mt(14)),.6),es=1+Math.min(.9,cc*.035);{let e=se.sec,t=mo(xe.p.shipSel);sa*=1+.15*e,es=Math.min(2.4,es*(1+.12*e)),Jl={atk:t.v[0]/1e3,spd:t.v[2]/300},oa=3+mt(10)+Math.max(0,Math.floor((t.v[3]-1500)/600)),xp=Math.max(0,(t.v[1]-800)/120)}ci=oa,ao=[0,4,7,10][mt(1)]+xp,oo=mt(12)>0,hc=0,$l=0,Kl=2,Ql=0,uc=0,rs=0,Ei=!1,F={x:0,y:-2,tx:0,ty:-2,zs:3,tz:3,roll:0,rollCd:0,bank:0},Oe=[],En=[],Os=[],Si=[],dr=[],dn=[],$n=!1,Yt=0,Oi=0,Dt=0,Ee=null,vn=.6,Zn=Math.min(58,34*(1+.05*se.sec)),lo=0,se.kind==="boss"&&(Ee={variant:se.variant||0,x:0,y:-2,z:105,hp:Math.round((se.variant?640:560)*sa),max:Math.round((se.variant?640:560)*sa),phase:1,t:0,cores:[],fireT:2})}function oi(n,e,t,i,s){dr.push({s:n,x:e,y:t,z:i,col:s,t:0})}function wi(n,e,t,i,s){rM(n,e,t,(s||22)>40);for(let r=0;r<(s||22);r++)Si.push({x:n,y:e,z:t,vx:q(-9,9),vy:q(-9,9),vz:q(-14,10),t:0,life:q(.5,1.1),col:i})}var mu="";function ec(n){if(!(rs>0||F.roll>0||ao>0)){if(n&&(mu=n),oo){oo=!1,hc=[0,40,30,20][mt(12)],rs=.6,oi(re("\xA1ABSORBIDO!"),F.x,F.y-2,0,W.cyan),It(900,.2,"sine",.05,300);return}ci--,rs=1.3,lo=.35,co=.25,ts(.22),It(140,.3,"sawtooth",.07,50),oi(re("\xA1IMPACTO!"),F.x,F.y-2,0,W.red),ci<=0&&(wi(F.x,F.y,0,W.cyan,70),wi(F.x,F.y,0,W.org,50),bi(!1,re("\xA1Sin escudos!")+(mu?" \xB7 "+Ve("te alcanz\xF3: {0}",re(mu)):"")))}}function bi(n,e){if(ge!==Nt)return;Ei=n,Tu=e||"",ge=ua,Np=0;let t=Math.min(3,Math.max(1,ci)),i=!(Bn.stars[Dn]>0);if(uc=Math.round((n?8+4*t+(i?15:0):2)*(1+.2*se.sec)*1.8),n&&se.kind==="boss"?(Fs("nuc",2+se.sec),Fs("frag",1+Math.floor(se.sec/2)),Qi={nuc:2+se.sec,frag:1+Math.floor(se.sec/2)},i&&(Fs("plan",1),Qi.lic=1),lc+=80):n&&Math.random()<.35&&(Fs("nuc",1),Qi={nuc:1}),dc="",ca((n?60+6*Dn+(i?30:0):8)+lc),Ln(),n){let s=t;fn+=ci*500,Bn.stars[Dn]=Math.max(Bn.stars[Dn]||0,s),Bn.best[Dn]=Math.max(Bn.best[Dn]||0,fn),Bs.set("h3d",Bn),It(523,.12,"square",.06),setTimeout(()=>It(659,.12,"square",.06),120),setTimeout(()=>It(784,.25,"square",.06),240)}}function hM(){if(!se)return 0;let n=se.kind;return n==="rocks"||n==="mines"||n==="nebula"?Ne/se.time:n==="rings"||n==="cells"||n==="trench"?Dt/(se.total||se.len||1):n==="squad"||n==="hunt"?Yt/se.need:n==="boss"&&Ee?1-Ee.hp/Ee.max:0}function uM(){if(!se||se.kind==="boss")return!1;let n=Math.min(2,Math.floor(hM()*3));if(n>(se.wave||0)){se.wave=n,se.calm=Ne+3,se.bannerT=Ne+2.6,It(660,.2,"square",.05,990);for(let e=0;e<2;e++)Oe.push({type:"pow",yset:1,x:q(-Ae*.6,Ae*.6),y:q(vt+2,Mt-1),z:gt+e*25,r:1.2,ax:0,ay:0})}return Ne<(se.calm||0)}function fM(n){if(vn-=n,vn>0)return;if(uM()){vn=.3;return}let e=se.kind;if(e==="rocks"){let t=_t()<.35,i=t?q(2.2,3):q(1,1.7),s=_t()<.55,r=q(-Ae,Ae),a=q(vt,Mt),o=gt/Zn,l=s?q(-14,14):0,h=s?-q(10,22):0;if(Oe.push({type:"rock",yset:1,x:r+l,y:a+h,z:gt,r:i,hp:t?3:1,big:t,hot:s&&_t()<.5,m:Ni(i),ax:q(0,6),ay:q(0,6),sx:q(-3,3),sy:q(-3,3),vx:-l/o,vy:-h/o,curve:q(-1.5,1.5)}),_t()<.2*es){let f=-q(8,16);Oe.push({type:"rock",yset:1,hot:!0,x:F.x+q(-1,1),y:F.y+f,z:gt,r:1.3,hp:1,m:Ni(1.3),ax:0,ay:0,sx:3,sy:2,vx:0,vy:-f/o})}_t()<.08*(1+.5*mt(3))&&Oe.push({type:"pow",yset:1,x:q(-Ae*.8,Ae*.8),y:q(vt+1,Mt-.5),z:gt,r:1.2,ax:0,ay:0}),vn=q(.13,.3)*(1-Math.min(.45,Ne/se.time*.5))*(se.sec===0?1.9:1.3)/es,Ne>6&&Ne-(se.lastF||0)>11&&!Oe.some(f=>f.type==="fighter")&&(se.lastF=Ne,ia(cc>=18?4:3,0,30,50))}else if(e==="rings")if(Dt<se.total){let t=Oe.filter(a=>a.type==="ring").pop(),i=t?t.x:0,s=t?t.y:0,r=t?et(s+q(-3.5,3.5),vt+1.5,Mt-1):-2;Oe.push({type:"ring",yset:1,x:et(i+q(-4.5,4.5),-Ae*.8,Ae*.8),y:r,z:gt,r:2.7,m:lM(2.7),az:0,vx:q(-1,1)*(Dt>6?1.1:0),vy:Dt>10?q(-.8,.8):0}),(Dt===2||Dt===9)&&!Oe.some(a=>a.elite)&&yp(),Dt%6===4&&Oe.filter(a=>a.type==="fighter").length<3&&ia(3,Dt%2,30,52),Dt++,vn=1.45;for(let a=0;a<2;a++)Oe.push({type:"rock",x:q(-Ae,Ae),y:q(-Mn,Mn),z:gt+q(10,40),r:1.2,hp:1,m:Ni(1.2),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0})}else Oe.some(t=>t.type==="ring")?vn=.5:bi(Oi>=se.need,Oi>=se.need?"":Ve("ANILLOS {0}/{1}",Oi,se.need));else if(e==="squad"){if(Oe.filter(t=>t.type==="fighter").length<6&&Dt<se.need+20){let i=q(-4,4),s=q(-8,2),r=Dt%3;ia(5,r),Dt+=5,vn=4.5}else vn=.5;_t()<.3&&Oe.push({type:"rock",x:q(-Ae,Ae),y:q(-Mn,Mn),z:gt,r:1,hp:1,m:Ni(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0})}else if(e==="trench")if(Dt<se.len){let t=Dt%6,i=q(-Ae*.6,Ae*.6),s=q(-Mn*.6,Mn*.6),r,a=[3.9,3.5,4.3,3.7,3.4,4.5][t],o=[3.8,3.4,4.2,3.6,3.3,4.4][(t+2)%6],l=q(vt+o,Mt+.4-o*.6);r=[i-a,l-o,i+a,l+o],Oe.push({type:"gate",x:0,y:0,z:gt,gap:r,slide:Dt>14&&t===5?q(-3,3):0,ph:q(0,6)}),Dt++,vn=Math.max(.75,1.25-Dt*.015),Dt%5===3&&!Oe.some(h=>h.type==="fighter")&&ia(Dt>15?3:2,0,30,52),Dt%4===2&&Oe.push({type:"pow",x:(r[0]+r[2])/2*.5,y:(r[1]+r[3])/2,z:gt+6,r:1.2,ax:0,ay:0})}else Oe.some(t=>t.type==="gate")?vn=.5:bi(!0);else if(e==="mines"){let t=_t()<.3,i=t?3+Math.floor(_t()*3):1,s=q(-Ae,Ae),r=q(vt+1,Mt-.5),a=_t()<.5;for(let o=0;o<i;o++)Oe.push({type:"mine",yset:1,x:et(s+(a?(o-(i-1)/2)*3:0),-Ae,Ae),y:et(r+(a?0:(o-(i-1)/2)*2.6),vt,Mt),z:gt+o*(a?0:2),r:1.1,hp:1,ph:q(0,6),hunter:_t()<.35});_t()<.06*(1+.5*mt(3))&&Oe.push({type:"pow",yset:1,x:q(-Ae*.8,Ae*.8),y:q(vt+1,Mt-.5),z:gt,r:1.2,ax:0,ay:0}),vn=q(.28,.5)*(1-Math.min(.35,Ne/90))/es}else if(e==="cells"){Dt<se.total&&Ne-(se.lastCell||0)>1.6&&(se.lastCell=Ne,Dt++,Oe.push({type:"cell",yset:1,x:q(-Ae*.85,Ae*.85),y:q(vt+1,Mt-.3),z:gt,r:1,ax:0,ay:0}));let t=_t()<.5?1:-1,i=gt/Zn,s=t*q(16,24),r=-q(6,16),a=q(-Ae,Ae),o=q(vt,Mt);Ne>5&&Ne-(se.lastF||0)>13&&!Oe.some(l=>l.type==="fighter")&&(se.lastF=Ne,ia(3,1,30,50)),Oe.push({type:"rock",comet:!0,yset:1,hot:!0,x:a+s,y:o+r,z:gt,r:q(.9,1.5),hp:1,m:Ni(1.2),ax:q(0,6),ay:q(0,6),sx:4,sy:3,vx:-s/i*1.1,vy:-r/i}),vn=q(.22,.4)/es,Dt>=se.total&&!Oe.some(l=>l.type==="cell")&&bi(Yt>=se.need,Yt>=se.need?"":Ve("CELDAS {0}/{1}",Yt,se.need))}else if(e==="hunt"){Oe.filter(t=>t.elite).length<(Ne>30?2:1)&&Yt+Oe.filter(t=>t.elite).length<se.need+2&&yp();for(let t of Oe)t.elite&&!t.dead&&t.z<gt-10&&t.z>30&&_t()<.025&&Oe.push({type:"mine",yset:1,x:t.x,y:et(t.y,vt,Mt),z:t.z,r:1.1,hp:1,ph:q(0,6),hunter:!1});_t()<.25&&Oe.push({type:"rock",x:q(-Ae,Ae),y:q(-Mn,Mn),z:gt,r:1,hp:1,m:Ni(1),ax:0,ay:0,sx:1,sy:1,vx:0,vy:0}),_t()<.04*(1+.5*mt(3))&&Oe.push({type:"pow",yset:1,x:q(-Ae*.7,Ae*.7),y:q(vt+1,Mt-.5),z:gt,r:1.2,ax:0,ay:0}),vn=q(.3,.6)}else if(e==="nebula"){let t=_t();if(t<.62){let i=q(1,2);Oe.push({type:"rock",yset:1,x:q(-Ae,Ae),y:q(vt,Mt),z:gt,r:i,hp:i>1.6?2:1,m:Ni(i),ax:q(0,6),ay:q(0,6),sx:q(-2,2),sy:q(-2,2),vx:q(-1.5,1.5),vy:0})}else if(t<.8)Oe.push({type:"mine",yset:1,x:q(-Ae,Ae),y:q(vt+1,Mt-.5),z:gt,r:1.1,hp:1,ph:q(0,6),hunter:!1});else if(t<.86&&Ne-(se.lastGate||-9)>3){se.lastGate=Ne;let i=4.2,s=4,r=q(-Ae*.5,Ae*.5),a=q(vt+s,Mt+.4-s*.6);Oe.push({type:"gate",x:0,y:0,z:gt,gap:[r-i,a-s,r+i,a+s],slide:0,ph:0})}_t()<.05*(1+.5*mt(3))&&Oe.push({type:"pow",yset:1,x:q(-Ae*.7,Ae*.7),y:q(vt+1,Mt-.5),z:gt,r:1.2,ax:0,ay:0}),vn=q(.25,.45)/es}else e==="boss"&&(Ee&&!Oe.some(t=>t.type==="fighter")&&Ne>3&&Ne-(Ee.lastAdd||0)>7&&(Ee.lastAdd=Ne,ia(Ee.phase===3?4:3,1,26,44)),_t()<.35&&Oe.push({type:"rock",x:q(-Ae,Ae),y:q(-Mn,Mn),z:gt,r:1.1,hp:1,m:Ni(1.1),ax:0,ay:0,sx:1,sy:2,vx:0,vy:0}),_t()<.05*(1+.5*mt(3))&&Oe.push({type:"pow",x:q(-Ae*.7,Ae*.7),y:q(-Mn*.7,Mn*.7),z:gt,r:1.2,ax:0,ay:0}),vn=q(.5,.9))}function ia(n,e,t,i){let s=[...Array(n).keys()].sort(()=>_t()-.5);for(let r=0;r<n;r++){let a=r-(n-1)/2,o=r%2?1:-1,l=(r+Math.floor(_t()*5))%5,h=(s[r]+.5)/n;Oe.push({type:"fighter",pat:l,x:o*(Ae+6+q(0,6)),y:-q(2,7),z:gt+r*18+q(0,12)+(e===1?Math.abs(a)*6:0),bx:et(-Ae+1+h*(2*Ae-2)+q(-1,1),-Ae+1,Ae-1),by:q(vt+1,Mt-1),r:2.4,hp:3,m:null,v:Math.floor(_t()*10),hold:q(t||30,i||55)*1.5,t:0,fireT:q(.8,2.4),dive:0,ph:r*1.3+q(0,2),diveAt:q(10,16),ax:0,ay:0,az:0,spin:0,pitch:0})}}function yp(){Oe.push({type:"fighter",elite:!0,pat:5,x:q(-3,3),y:-12,z:gt+20,bx:0,by:-3,r:2.6,hp:se&&se.kind==="hunt"?16:8,m:null,hold:60,t:0,fireT:2.5,dive:0,ph:q(0,6),diveAt:999,ax:0,ay:0,az:0,spin:0,pitch:0})}var dM=["laser","laser","laser","missile","plasma"];function qn(n,e,t,i,s,r,a){let o=Math.max(1,(t-F.zs)/r);a=a||"orb",Os.push({x:n,y:e,z:t,vx:(i-n)/o,vy:(s-e)/o,vz:-r,kind:a,r:a==="laser"||a==="beam"?.45:a==="missile"||a==="shard"?.6:.7,hp:a==="missile"?1:0,t:0})}function pM(n){Ne+=n,cM+=n,ge===fo&&Ne>2.4&&(ge=Nt,Ne=0);for(let s of oM)s[2]-=n*(ge===Nt?Zn*1.6:12),s[2]<-cr+1&&(s[2]+=gt+cr,s[0]=q(-60,60),s[1]=q(-80,80));let e=F.tx-F.x,t=F.ty-F.y,i=1-Math.exp(-n*14*(1+.12*mt(4))*Jl.spd);F.x+=e*i,F.y+=t*i,F.zs+=(F.tz-F.zs)*i,F.bank+=(-e*.12-F.bank)*i,F.x=et(F.x,-Ae,Ae),F.y=et(F.y,vt,Mt),F.zs=et(F.zs,pr,no);for(let s of Oe)s._sq||(s._sq=1,s.type!=="gate"&&s.type!=="fighter"&&!s.yset&&(s.y=vt+1+(s.y+Mn)/(2*Mn)*(Mt-vt-1.5)),s.hp&&(s.hp=Math.max(1,Math.round(s.hp*sa)))),s.type==="fighter"?s.y=et(s.y,vt-2,Mt):(s.type==="pow"||s.type==="ring")&&!s.crossed&&(s.y=et(s.y,vt,Mt));Cs+=(F.x*.9-Cs)*(1-Math.exp(-n*5)),fp+=(F.y*.3-4.5-fp)*(1-Math.exp(-n*5)),_u=fr?0:F.bank*.25,F.roll>0&&(F.roll-=n),F.rollCd>0&&(F.rollCd-=n),rs>0&&(rs-=n),lo>0&&(lo-=n),co>0&&(co-=n);for(let s of Si)s.t+=n,s.x+=s.vx*n,s.y+=s.vy*n,s.z+=(s.vz-Zn*.5)*n;Si=Si.filter(s=>s.t<s.life);for(let s of dr)s.t+=n;if(dr=dr.filter(s=>s.t<1.1),ge===Nt){if(fM(n),ao>0&&(ao-=n),!oo&&mt(12)>0&&(hc-=n,hc<=0&&(oo=!0)),mt(11)>0&&ci<oa&&($l+=n,$l>=[0,60,45,30][mt(11)]&&($l=0,ci++,oi(re("+1 ESCUDO"),F.x,F.y-2,0,W.grn))),pu-=n,pu<=0&&!$n){pu=.16*(1-.1*mt(0));let s=mt(8),r=F.x,a=F.y;En.push({x:r-.9,y:a,z:F.zs+1.5,vz:120,pierce:s},{x:r+.9,y:a,z:F.zs+1.5,vz:120,pierce:s}),mt(7)>=1&&En.push({x:r-2.3,y:a,z:F.zs+1,vz:120,vx:-3,pierce:s},{x:r+2.3,y:a,z:F.zs+1,vz:120,vx:3,pierce:s}),mt(7)>=2&&En.push({x:r,y:a-.4,z:F.zs+2,vz:125,pierce:s}),It(880,.04,"square",.012,600)}if(mt(9)>0&&(Kl-=n,Kl<=0)){Kl=[0,6,4.5,3][mt(9)];let s=null,r=1e9;for(let a of Oe)if((a.type==="fighter"||a.type==="rock"||a.type==="core")&&a.z>8&&a.z<110){let o=Math.hypot(a.x-F.x,a.y-F.y)+a.z*.1;o<r&&(r=o,s=a)}!s&&Ee&&Ee.phase!==2&&(s=Ee),s&&(En.push({x:F.x,y:F.y,z:F.zs+1,vx:q(-12,12),vy:-14,vz:25,target:s,mult:1}),It(420,.2,"sawtooth",.03,900))}if(mt(14)>0&&(Ql-=n,Ql<=0&&(Ql=.5/mt(14),En.push({x:F.x+3.4,y:F.y-1.4,z:F.zs+1,vz:115}))),mt(2)>0)for(let s of Oe)s.type==="pow"&&s.z<45&&(s.x+=(F.x-s.x)*n*.9*mt(2),s.y+=(F.y-s.y)*n*.9*mt(2));if($n&&(to-=n,to<=0&&dn.length<8)){to=.14;let s=null,r=1e9;for(let a of Oe)if((a.type==="fighter"||a.type==="rock"||a.type==="core"||a.type==="bossbody")&&a.z>F.zs+4&&a.z<110&&!dn.includes(a)){let o=Math.hypot(a.x-F.x,a.y-F.y)+a.z*.05;o<r&&(r=o,s=a)}Ee&&Ee.phase!==2&&!dn.some(a=>a===Ee)&&Ee.z<110&&Math.hypot(Ee.x-F.x,Ee.y-F.y)+Ee.z*.05<r&&(s=Ee),s&&(dn.push(s),It(1200+dn.length*90,.05,"sine",.04))}for(let s of En){if(s.target){let r=s.target;if(r.dead)s.target=null;else{let a=r.x-s.x,o=r.y-s.y,l=r.z-s.z,h=Math.hypot(a,o,l)||1;s.vx+=(a/h*90-(s.vx||0))*Math.min(1,n*6),s.vy+=(o/h*90-(s.vy||0))*Math.min(1,n*6),s.vz+=(l/h*90-s.vz)*Math.min(1,n*6)}}s.x+=(s.vx||0)*n,s.y+=(s.vy||0)*n,s.z+=s.vz*n}for(let s of Oe)if(s.type==="fighter"){s.t+=n;let r=s.x,a=s.y,o=s.z;if(!s.arrived&&!s.dive){s.z-=Zn*1.25*n;let c=Math.min(1,n*1.1);s.x+=(s.bx-s.x)*c,s.y+=(s.by-s.y)*c,s.z<=F.zs+s.hold+6&&(s.arrived=1,s.at=0,s.wa=q(4,9),s.wf=q(.9,1.7),s.wz=q(3,7))}else if(s.dive)s.z-=Zn*1.6*n,s.x+=(F.x-s.x)*n*1.2,s.y+=(F.y-s.y)*Math.min(1,n*2),s.spin+=n*6;else{s.at+=n,s.bx+=(F.x-s.bx)*n*.08,s.bx=et(s.bx,-Ae+1,Ae-1);let c=s.at,u=F.zs+s.hold,p,g,x,m;switch(s.pat){case 1:m=c*2+s.ph,p=s.bx+Math.cos(m)*5.5,g=-5+Math.sin(m)*5,x=u+Math.sin(c*.6+s.ph)*4,s.spin=m;break;case 2:m=c*1.3+s.ph,p=s.bx+Math.sin(c*.7)*5,g=-5-Math.sin(m)*5.5,x=u+Math.cos(m)*10,s.pitch=m;break;case 3:m=c*1.1+s.ph,p=et(F.x+Math.cos(m)*Ae*.85,-Ae-1,Ae+1),g=-5+Math.sin(c*1.4+s.ph)*5.5,x=u+Math.sin(m)*9;break;case 4:m=c*.9+s.ph,p=Math.sin(m)*(Ae+.5),g=-5+Math.cos(c*1.8)*5.5,x=u+Math.cos(m)*8;break;default:p=et(s.bx+Math.sin(c*s.wf+s.ph)*s.wa,-Ae-1,Ae+1),g=-5+Math.sin(c*1.3+s.ph)*5,x=u+Math.sin(c*.8+s.ph*1.7)*s.wz*1.5;case 5:m=c*.45+s.ph,p=et(F.x*.4+Math.sin(c*1.7+s.ph)*(Ae-1),-Ae,Ae),g=-5+Math.cos(c*1.3)*5.5,x=F.zs+30+(Math.sin(m)*.5+.5)*70,s.spin=Math.sin(c*2.5)*2.2;break}if(!s.evT||s.evT<=0){for(let v of En)if(!v.target&&v.z<s.z&&s.z-v.z<22&&Math.abs(v.x-s.x)<2.6&&Math.abs(v.y-s.y)<3){s.evx=(s.x>=v.x?1:-1)*q(5,8),s.evy=(s.y>=v.y?1:-1)*q(2,4),s.evT=q(.5,.9);break}}s.evT>0&&(s.evT-=n,p+=s.evx,g+=s.evy,s.spin+=n*5*Math.sign(s.evx));let d=Math.min(1,n*3.5);s.x+=(p-s.x)*d,s.y+=(et(g,vt-1,Mt)-s.y)*d,s.z+=(x-s.z)*d,s.at>s.diveAt&&(s.dive=1,qn(s.x,s.y,s.z,F.x,F.y,34)),s.elite&&s.at>26&&(s.diveAt=0)}if(!s.dive&&s.z<140&&s.z>F.zs+6&&(s.fireT-=n,s.fireT<=0&&(s.fireT=q(.85,1.6)*(s.elite?.7:1),s.burst=s.elite?4:3,s.burstT=0),s.burst>0&&(s.burstT-=n,s.burstT<=0))){s.burstT=.16,s.burst--;{let c=s.elite?"beam":dM[Dn%5]||"laser";c==="missile"?s.burst===1&&qn(s.x,s.y,s.z-1.5,F.x,F.y,20,"missile"):c==="beam"?(qn(s.x-1.2,s.y,s.z-1.5,F.x-.6,F.y,44,"beam"),qn(s.x+1.2,s.y,s.z-1.5,F.x+.6,F.y,44,"beam")):qn(s.x,s.y,s.z-1.5,F.x+q(-.6,.6),F.y+q(-.5,.5),c==="laser"?46:30,c)}Si.push({x:s.x,y:s.y,z:s.z-1.5,vx:0,vy:0,vz:-4,t:0,life:.15,col:W.red}),It(330,.06,"triangle",.02,200)}let l=(s.x-r)/n,h=(s.y-a)/n,f=(s.z-o)/n;s.bank=(s.bank||0)+(et(-l*.09,-1.2,1.2)-(s.bank||0))*Math.min(1,n*5),s.pit=(s.pit||0)+(et(h*.07+(s.pat===2&&!s.dive,0),-1,1)-(s.pit||0))*Math.min(1,n*5),s.yaw=(s.yaw||0)+(et(l*.03,-.6,.6)-(s.yaw||0))*Math.min(1,n*5)}else if(s.type==="gate"){if(s.z-=Zn*n,s.slide){let r=Math.sin(Ne*2+s.ph)*s.slide*n;s.gap[0]+=r,s.gap[2]+=r}}else s.type==="core"?(s.a+=n*1.4,s.x=Ee.x+Math.cos(s.a)*7.5,s.y=Ee.y+Math.sin(s.a*1.3)*3,s.z=Ee.z-7+Math.sin(s.a)*5):(s.z-=Zn*n,s.vx&&(s.x+=s.vx*n),s.vy&&(s.y+=s.vy*n),s.curve&&(s.vx+=s.curve*n*.4),s.ax+=(s.sx||.8)*n,s.ay+=(s.sy||.6)*n,s.hot&&s.z>2&&_t()<.7&&Si.push({x:s.x+q(-.4,.4)*s.r,y:s.y+q(-.4,.4)*s.r,z:s.z+s.r*.6,vx:-s.vx*.3,vy:-s.vy*.3,vz:10,t:0,life:q(.25,.5),col:s.comet?_t()<.5?W.cyan:"#cfefff":_t()<.5?W.org:W.yel}),s.type==="ring"&&(s.az+=n*.6,(s.x>Ae||s.x<-Ae)&&(s.vx=-s.vx),s.vy&&(s.y<vt+1||s.y>Mt-.5)&&(s.vy=-s.vy)));for(let s of Oe)if(s.type==="mine"&&!s.dead&&s.z>F.zs+2&&s.z<34&&(s.hunter||se.kind==="hunt")){let r=F.x-s.x,a=F.y-s.y,o=Math.hypot(r,a);o<7&&(s.armed=1,s.x+=r/(o||1)*n*4.5,s.y+=a/(o||1)*n*3.5)}Ee&&mM(n);for(let s of En)if(!s.dead){for(let r of Oe)if(!(r.dead||!(r.type==="rock"||r.type==="fighter"||r.type==="core"||r.type==="mine"))&&Math.abs(r.z-s.z)<3.5+(s.target?2:0)&&Math.hypot(r.x-s.x,r.y-s.y)<r.r+.6){if(s.lastHit===r)continue;if(s.pierce>0&&!s.target?(s.pierce--,s.lastHit=r):s.dead=!0,Up(r,(s.target?3:1)*(1+.5*mt(6))*Jl.atk,s.mult||1),s.dead)break}!s.dead&&Ee&&Ee.phase!==2&&Math.abs(Ee.z-s.z)<7&&Math.hypot(Ee.x-s.x,Ee.y-s.y)<9.5&&(s.dead=!0,xM((s.target?6:1)*Jl.atk)),s.z>gt+10&&(s.dead=!0)}En=En.filter(s=>!s.dead);for(let s of Oe)if(!(s.dead||s.type==="core")){if(s.z<=F.zs&&!s.crossed){s.crossed=!0;let r=Math.hypot(s.x-F.x,s.y-F.y);if(s.type==="ring")r<s.r-.5&&(Oi++,fn+=300+Math.round((s.r-r)*120),oi(re("\xA1ANILLO!"),s.x,s.y,0,W.yel),It(990,.1,"sine",.06,1500));else if(s.type==="cell")r<s.r+1.7+1.5*mt(2)&&(Yt++,fn+=200,oi(re("+1 ENERG\xCDA"),s.x,s.y,0,W.grn),It(880,.12,"sine",.06,1760));else if(s.type==="pow")r<s.r+1.3+1.5*mt(2)&&(ci<oa&&ci++,fn+=250,oi("+1",s.x,s.y,0,W.grn),It(700,.15,"sine",.06,1400));else if(s.type==="gate"){let a=s.gap;F.x>a[0]+.9&&F.x<a[2]-.9&&F.y>a[1]+.6&&F.y<a[3]-.6?(fn+=120,It(520,.05,"triangle",.03)):ec("una compuerta"),Oi++}else r<s.r+.65?F.roll>0?(s.dead=!0,wi(s.x,s.y,0,W.cyan,12)):ec(s.type==="mine"?"una mina":s.type==="fighter"?"un caza enemigo":s.comet?"un cometa":"un asteroide"):s.type==="rock"&&r<s.r+3&&(fn+=40)}s.z<-cr+2&&(s.dead=!0)}for(let s of Os){if(s.t+=n,s.kind==="missile"&&s.t<2.2&&s.z>F.zs+4){let r=Math.max(1,(s.z-F.zs)/20);s.vx+=((F.x-s.x)/r-s.vx)*Math.min(1,n*2.2),s.vy+=((F.y-s.y)/r-s.vy)*Math.min(1,n*2.2),_t()<.8&&Si.push({x:s.x,y:s.y,z:s.z+.8,vx:q(-1,1),vy:q(-1,1),vz:6,t:0,life:q(.3,.6),col:"#bbbbbb"})}s.kind==="spore"&&(s.x+=Math.sin(s.t*5+s.z)*n*2.2),s.x+=s.vx*n,s.y+=s.vy*n,s.z+=s.vz*n,s.z<=F.zs&&!s.done&&(s.done=!0,Math.hypot(s.x-F.x,s.y-F.y)<s.r+.45&&(F.roll>0?(oi(re("\xA1DESVIADO!"),F.x,F.y-2,0,W.cyan),En.push({x:s.x,y:s.y,z:F.zs+.5,vz:90,mult:2}),It(1500,.06,"square",.03)):ec({missile:"un misil",laser:"un l\xE1ser",beam:"un rayo",plasma:"un disco de plasma",spore:"una espora del Tit\xE1n",shard:"un cristal del Tit\xE1n"}[s.kind]||"un disparo del Tit\xE1n")))}for(let s of Os)if(s.kind==="missile"&&!s.dead){for(let r of En)if(!r.dead&&Math.abs(r.z-s.z)<2.5&&Math.hypot(r.x-s.x,r.y-s.y)<1.1){r.dead=!0,s.dead=!0,wi(s.x,s.y,s.z,W.org,14),fn+=60;break}}Os=Os.filter(s=>!s.dead&&s.z>-cr+1),Oe=Oe.filter(s=>!s.dead),(se.kind==="rocks"||se.kind==="mines"||se.kind==="nebula")&&Ne>=se.time&&bi(!0),se.kind==="hunt"&&Yt>=se.need&&bi(!0),se.kind==="hunt"&&Ne>=se.time&&Yt<se.need&&bi(!1,Ve("INTERCEPTORES {0}/{1}",Yt,se.need)),se.kind==="squad"&&Yt>=se.need&&bi(!0),se.kind==="squad"&&Dt>=se.need+20&&!Oe.some(s=>s.type==="fighter")&&Yt<se.need&&bi(!1,Ve("CAZAS {0}/{1}",Yt,se.need))}}function Up(n,e,t){if(n.hp-=e,n.hp>0){It(300,.04,"square",.02);return}if(n.dead=!0,dn=dn.filter(i=>i!==n),n.type==="rock"){if(fn+=(n.big?60:25)*t,wi(n.x,n.y,n.z,W.org,n.big?26:12),ts(.07),n.big)for(let i=0;i<3;i++)Oe.push({type:"rock",x:n.x+q(-1,1),y:n.y+q(-1,1),z:n.z,r:1,hp:1,m:Ni(1),ax:0,ay:0,sx:2,sy:2,vx:q(-4,4),vy:q(-4,4)})}else if(n.type==="fighter")Yt++,lc+=3,fn+=(n.dive?300:150)*t,wi(n.x,n.y,n.z,W.mag,30),ts(.1);else if(n.type==="core")fn+=500,wi(n.x,n.y,n.z,W.yel,40),ts(.15);else if(n.type==="mine"){fn+=80*t,wi(n.x,n.y,n.z,W.red,28),ts(.12);for(let i of Oe)i!==n&&i.type==="mine"&&!i.dead&&Math.abs(i.z-n.z)<6&&Math.hypot(i.x-n.x,i.y-n.y)<5&&(i.hp=0,Up(i,1,t),oi(re("\xA1EXPLOSI\xD3N EN CADENA!"),i.x,i.y,i.z,W.org))}}function mM(n){let e=Ee;if(e.t+=n,!e.inPlace)e.z-=n*14,e.z<=90&&(e.inPlace=1,e.t0=e.t,e.chargeT=5,e.cz=90);else{e.chargeT-=n;let t=92+Math.sin((e.t-e.t0)*.45)*20;e.chargeT<=0&&e.phase!==2&&(e.charging=1,e.chargeT=e.phase===3?4:7,e.ct=0,It(90,.6,"sawtooth",.06,40)),e.charging&&(e.ct+=n,t=e.ct<1.3?F.zs+36:110,e.ct>1.9&&(e.charging=0)),e.cz+=(t-e.cz)*Math.min(1,n*(e.charging&&e.ct<1.3?2.2:1)),e.z=e.cz}if(e.x=Math.sin(e.t*.55)*9+Math.sin(e.t*1.3)*2,e.y=-6.5+Math.sin(e.t*.7)*4.5+Math.sin(e.t*1.9)*1.2,e.variant||gM(n),e.fireT-=n,e.fireT<=0){if(e.variant===1&&e.phase!==2){let t=e.atk=((e.atk|0)+1)%4;if(t===0){e.fireT=2.2;let i=12,s=Math.floor(_t()*i),r=q(18,30);for(let a=0;a<i;a++)if(a!==s&&a!==(s+1)%i){let o=Math.PI*2*a/i;qn(e.x,e.y,e.z-4,F.x+Math.cos(o)*5,F.y+Math.sin(o)*4,r,"shard")}}else if(t===1){e.fireT=1.6;for(let i=0;i<6;i++)qn(e.x+q(-4,4),e.y+q(-3,3),e.z-4,F.x+q(-2.5,2.5),F.y+q(-2,2),22+i*5,"shard")}else if(t===2){e.fireT=1.9;for(let i=0;i<7;i++){let s=-Ae+i*(2*Ae/6);qn(s,vt-4,e.z-10,s+q(-1,1),et(F.y+q(-1,1),vt,Mt),q(24,34),"shard")}}else{e.fireT=e.phase===3?.9:1.3;for(let i=-2;i<=2;i++)qn(e.x,e.y,e.z-4,F.x+i*3.4+Math.sin(e.t*3)*2,F.y+i%2*2.5,36,"beam")}}else if(e.phase===1){e.fireT=1.8;let t=6,i=q(17,27);for(let s=0;s<t;s++){let r=Math.PI*2*s/t+e.t;qn(e.x,e.y,e.z-4,F.x+Math.cos(r)*4,F.y+Math.sin(r)*2,i+s,"spore")}qn(e.x,e.y,e.z-4,F.x,F.y,i+8,"spore")}else if(e.phase===2){e.fireT=1.2;for(let t of Oe)t.type==="core"&&qn(t.x,t.y,t.z,F.x,F.y,q(28,40),e.variant?"shard":"spore")}else{e.fireT=.9;for(let t=0;t<7;t++){let i=Math.PI*2*t/7+e.t*2;qn(e.x,e.y,e.z-4,F.x+Math.cos(i)*6,F.y+Math.sin(i)*2,q(20,32),"spore")}}It(180,.2,"sawtooth",.04,90)}e.phase===2&&!Oe.some(t=>t.type==="core")&&(e.phase=3,oi(re("FASE 3: \xA1el coraz\xF3n est\xE1 expuesto!"),0,-6,20,W.yel),It(400,.4,"square",.05,900))}function gM(n){let e=Ee;if(!e.tent){e.tent=[];for(let t=0;t<6;t++)e.tent.push({a0:t/6*Math.PI*2+.3,state:0,st:0,next:2+t*1.3+_t()*2,tx:0,ty:0,tz:0,pts:[]})}for(let t of e.tent){let i=t.a0+Math.sin(e.t*.9+t.a0)*.35,s=Math.cos(i),r=Math.sin(i)*.8,a=e.x+s*8,o=e.y+r*8,l=e.z-2,h=e.x+s*18,f=e.y+r*14+Math.sin(e.t*1.7+t.a0)*3,c=e.z-8-(Math.sin(e.t*1.3+t.a0*2)*.5+.5)*14;if(t.next-=n,t.state===0&&t.next<=0&&e.inPlace&&e.phase!==2&&e.z-F.zs<60&&(t.state=1,t.st=0),t.state>0){if(t.st+=n,t.state===1&&t.st>.7&&(t.state=2,t.st=0,t.tx=F.x,t.ty=F.y,t.tz=F.zs,It(120,.3,"sawtooth",.05,60)),t.state===2){let u=Math.min(1,t.st/.55),p=u*u*(3-2*u);h+=(t.tx-h)*p,f+=(t.ty-f)*p,c+=(t.tz-c)*p,t.st>.85&&(t.state=3,t.st=0)}if(t.state===3){let u=1-Math.min(1,t.st/.9);h+=(t.tx-h)*u,f+=(t.ty-f)*u,c+=(t.tz-c)*u,t.st>.9&&(t.state=0,t.next=(e.phase===3?2.2:3.6)+_t()*2.5)}}t.pts.length=0;for(let u=0;u<18;u++){let p=u/17,g=a+s*6,x=o+r*6+2,m=(l+c)/2+3,d=1-p;t.pts.push([d*d*a+2*d*p*g+p*p*h,d*d*o+2*d*p*x+p*p*f,d*d*l+2*d*p*m+p*p*c])}if(ge===Nt)for(let u=11;u<18;u++){let p=t.pts[u];if(Math.abs(p[2]-F.zs)<1.8&&Math.hypot(p[0]-F.x,p[1]-F.y)<1.1+(1.1-u*.048)){ec("un tent\xE1culo");break}}}}function xM(n){let e=Ee;if(e.phase!==2){if(e.hp-=n,fn+=10*n,_t()<.3&&wi(e.x+q(-4,4),e.y+q(-4,4),e.z-5,W.grn,5),e.phase===1&&e.hp<=e.max*.55){e.phase=2,oi(re("FASE 2: \xA1destruye sus n\xFAcleos!"),0,-6,20,W.yel),It(260,.4,"square",.05,700),dn=dn.filter(t=>t!==e);for(let t=0;t<3;t++)Oe.push({type:"core",a:Math.PI*2*t/3,x:0,y:0,z:0,r:1.8,hp:10,m:Ni(1.6),ax:0,ay:0,sx:2,sy:3})}e.hp<=0&&(wi(e.x,e.y,e.z,W.grn,90),wi(e.x,e.y,e.z,W.yel,60),ts(.3),fn+=3e3,Ee=null,bi(!0))}}function yM(){if(se&&se.bannerT&&Ne<se.bannerT&&ge===Nt){let t=Math.min(1,(se.bannerT-Ne)*2);mc(Ve("OLEADA {0}/3",(se.wave||0)+1),D/2,ye*.3,_*8,W.yel),ae(re("\xA1Respira! Premios a la vista"),D/2,ye*.3+_*8,_*3.4,W.grn,"center","bold",t)}for(let t=0;t<oa;t++){L.strokeStyle=t<ci?W.cyan:"#334",L.fillStyle=t<ci?"rgba(34,240,255,.25)":"transparent",L.lineWidth=2*Gt;let i=Math.min(_*5.6,_*26/oa),s=_*5+t*i,r=_*7;L.beginPath(),L.moveTo(s,r-_*2.4),L.lineTo(s+_*2.2,r-_*1.4),L.lineTo(s+_*1.8,r+_*1.4),L.lineTo(s,r+_*2.6),L.lineTo(s-_*1.8,r+_*1.4),L.lineTo(s-_*2.2,r-_*1.4),L.closePath(),L.fill(),L.stroke()}ae(String(fn),D-_*15,_*7,_*5,"#fff","right"),L.strokeStyle="#fff",L.lineWidth=2*Gt,L.beginPath(),L.arc(D-_*7,_*7,_*4,0,7),L.stroke(),L.fillStyle="#fff",L.fillRect(D-_*8.4,_*5.2,_*.9,_*3.6),L.fillRect(D-_*6.5,_*5.2,_*.9,_*3.6);let n="",e=0;if(se.kind==="rocks")n=Ve("BALIZA {0} s",Math.max(0,Math.ceil(se.time-Ne))),e=Ne/se.time;else if(se.kind==="rings")n=Ve("ANILLOS {0}/{1}",Oi,se.need),e=Oi/se.need;else if(se.kind==="squad")n=Ve("CAZAS {0}/{1}",Yt,se.need),e=Yt/se.need;else if(se.kind==="trench"){let t=Math.round(Oi/se.len*100);n=Ve("TRINCHERA {0} %",t),e=Oi/se.len}else se.kind==="boss"?(n=se.boss,e=Ee?Ee.hp/Ee.max:0):se.kind==="mines"||se.kind==="nebula"?(n=Ve("BALIZA {0} s",Math.max(0,Math.ceil(se.time-Ne))),e=Ne/se.time):se.kind==="cells"?(n=Ve("CELDAS {0}/{1}",Yt,se.need),e=Yt/se.need):se.kind==="hunt"&&(n=Ve("INTERCEPTORES {0}/{1} \xB7 {2} s",Yt,se.need,Math.max(0,Math.ceil(se.time-Ne))),e=Yt/se.need);ae(n,D/2,_*5,_*3.6,se.col),L.fillStyle="rgba(255,255,255,.12)",L.fillRect(D*.3,_*8,D*.4,_*1.2),L.fillStyle=se.col,L.fillRect(D*.3,_*8,D*.4*et(e,0,1),_*1.2);{let t=Xu(),i=(F.tz-pr)/(no-pr),s=t.y1-i*(t.y1-t.y0);L.globalAlpha=.35,L.fillStyle="#0a1430",L.beginPath(),L.roundRect(t.x-_*2,t.y0-_*2,_*4,t.y1-t.y0+_*4,_*2),L.fill(),L.globalAlpha=.7,L.strokeStyle=W.cyan,L.lineWidth=1.5*Gt,L.stroke(),L.globalAlpha=1,L.fillStyle=W.cyan,L.beginPath(),L.arc(t.x,s,_*2.6,0,7),L.fill(),ae("\u25B2",t.x,t.y0-_*5,_*3,W.cyan),ae("\u25BC",t.x,t.y1+_*5,_*3,W.cyan);let r=(Mt-F.y)/(Mt-vt);L.globalAlpha=.6,L.fillStyle=W.grn,L.fillRect(_*3,ye*.62-r*ye*.2,_*1.2,r*ye*.2),L.strokeStyle=W.grn,L.strokeRect(_*3,ye*.42,_*1.2,ye*.2),L.globalAlpha=1}L.globalAlpha=F.rollCd>0?.3:.9,L.strokeStyle=W.cyan,L.lineWidth=2*Gt,L.beginPath(),L.arc(_*8,ye-_*9,_*4.2,0,7),L.stroke(),ae("\u27F2",_*8,ye-_*9,_*5,W.cyan),L.globalAlpha=1}function _M(){L.save(),L.shadowColor=W.cyan,L.shadowBlur=_*4,ae(re("HORIZONTE"),D/2,ye*.075,_*11,"#E9FDFF"),L.restore(),ae("E S Q U I V A",D/2,ye*.075+_*9,_*3.6,W.yel),ae(re("MODO 3D"),D/2,ye*.075+_*15,_*3.4,W.mag),ae(`\u25C6 ${hi(zs("cr"))}`,_*5,_*6,_*3.4,"#FFD23A","left");let n=Dp(),e=2;Xn=et(Xn,0,e),ae(Xn>=2?re("PACK COMPLETO \xB7 NIVELES 11-100"):Ve("SECTOR {0} \xB7 {1}",Xn+1,Ip(Xn)),D/2,ye*.335,_*3.1,Xn>=2?W.yel:W.gry),Xn>0&&(ae("\u25C0",_*6,ye*.335,_*5,"#fff"),pn.push({id:"secprev",x:0,y:ye*.335-_*5,w:_*14,h:_*10})),Xn<e&&(ae("\u25B6",D-_*6,ye*.335,_*5,"#fff"),pn.push({id:"secnext",x:D-_*14,y:ye*.335-_*5,w:_*14,h:_*10}));let t=ye*.36,i=_*13.4,s=_*11.6;if(Xn>=2){let o=D*.08,l=D*.84,h=i*5-_*2;L.save(),L.strokeStyle=W.yel,L.lineWidth=2*Gt,L.shadowColor=W.yel,L.shadowBlur=_*2,L.fillStyle="rgba(6,10,26,.78)",L.beginPath(),L.roundRect(o,t,l,h,_*3),L.fill(),L.stroke(),L.restore(),ae("\u{1F512}",D/2,t+_*12,_*9,W.yel),ae(re("PR\xD3XIMAMENTE"),D/2,t+_*24,_*5,W.yel),[re("90 niveles nuevos, m\xE1s complejos"),re("Escenarios, enemigos y jefes distintos"),re("Nuevas armas y mec\xE1nicas 3D"),re("Llegar\xE1n en futuras versiones, con un coste asociado")].forEach((c,u)=>ae(c,D/2,t+_*(32+u*6),_*2.9,u===3?W.cyan:"#fff","center","normal")),ae(n>=gr?re("\xA1Has superado los 10 niveles gratuitos!"):re("Supera los 10 niveles gratuitos"),D/2,t+h-_*4,_*2.7,W.grn,"center","normal")}else for(let o=0;o<5;o++){let l=Xn*5+o,h=t+o*i,f=Lp(l),c=D*.08,u=D*.84,p=l>=gr;L.save(),L.globalAlpha=p?.45:1,L.strokeStyle=f.col,L.lineWidth=2*Gt,L.shadowColor=f.col,L.shadowBlur=_*1.5,L.fillStyle="rgba(6,10,26,.72)",L.beginPath(),L.roundRect(c,h,u,s,_*3),L.fill(),L.stroke(),L.restore(),ae(String(l+1),c+_*6.5,h+s/2,_*(l+1>99?4:5.5),f.col),ae(p?"\u{1F512} "+re(f.name):re(f.name),c+_*13,h+s*.36,_*3.6,"#fff","left"),ae(f.goal(),c+_*13,h+s*.7,_*2.6,W.gry,"left","normal");let g=Bn.stars[l]||0;for(let x=0;x<3;x++)ae("\u2605",c+u-_*14+x*_*4.4,h+s*.36,_*3.8,x<g?W.yel:"#333");Bn.best[l]&&ae(Ve("R\xC9CORD {0}",Bn.best[l]),c+u-_*3,h+s*.72,_*2.5,W.gry,"right","normal"),p||pn.push({id:"lv"+l,x:c,y:h,w:u,h:s})}let r=t+5*i+_*2;ae(Ve("Comodidad (c\xE1mara fija): {0}",re(fr?"S\xCD":"NO")),D/2,r,_*3,W.gry,"center","normal"),pn.push({id:"comfort",x:D*.1,y:r-_*3,w:D*.8,h:_*6}),r+=_*4.4,ae(Ve("Pilotas: {0} \xB7 nivel {1}",re(cn[xe.p.shipSel].name),xe.p.ships[xe.p.shipSel].lv),D/2,r,_*2.6,W.gry,"center","normal",.9);let a=Math.min(ye-_*9,r+_*11);ns("TALLER",D*.28,a,W.org,"taller",D*.4),ns("VOLVER",D*.72,a,W.pur,"back",D*.4)}function vM(){L.globalAlpha=.55,L.fillStyle="#000",L.fillRect(0,ye*.27,D,ye*.36),L.globalAlpha=1,mc(Ve("NIVEL {0}",Dn+1),D/2,ye*.33,_*8,se.col),ae(Ve("SECTOR {0} \xB7 {1}",se.sec+1,Ip(se.sec)),D/2,ye*.295,_*2.8,W.gry),ae(re(se.name),D/2,ye*.4,_*4.6,"#fff"),ae(se.goal(),D/2,ye*.45,_*3.6,W.yel);let n=ye*.5;for(let e of ro(re("Arrastra: lados y altura \xB7 Barra derecha: adelante/atr\xE1s \xB7 Dedo quieto: fijar \xB7 Doble toque: tonel"),D*.86,_*2.8))ae(e,D/2,n,_*2.8,W.gry,"center","normal"),n+=_*3.8;for(let e of ro(re("Ordenador: flechas (lados y altura) \xB7 W/S: adelante/atr\xE1s \xB7 Espacio: fijar \xB7 May\xFAs: tonel"),D*.86,_*2.6))ae(e,D/2,n,_*2.6,W.gry,"center","normal",.7),n+=_*3.6}function MM(){if(L.globalAlpha=.6,L.fillStyle="#000",L.fillRect(0,0,D,ye),L.globalAlpha=1,mc(re(Ei?"NIVEL SUPERADO":"NIVEL FALLIDO"),D/2,ye*.22,_*7,Ei?W.grn:W.red),!Ei&&Tu){let e=Tu.split(" \xB7 ");ae(e[0],D/2,ye*.285,_*3.8,W.yel,"center","bold",1,D*.9),e[1]&&ae(e[1],D/2,ye*.325,_*3,"#fff","center","normal",1,D*.9)}if(Ei)for(let e=0;e<3;e++)ae("\u2605",D/2+(e-1)*_*13,ye*.3,_*11,e<Math.max(1,ci)?W.yel:"#333");ae(`${fn} ${re("puntos")}`,D/2,ye*.39,_*5,"#fff"),uc&&ae(Ve("+{0} cr\xE9ditos",hi(uc*10))+(Qi.nuc?Ve(" \xB7 +{0} n\xFAcleos",Qi.nuc):"")+(Qi.frag?Ve(" \xB7 +{0} fragmentos",Qi.frag):"")+(Qi.lic?Ve(" \xB7 +{0} licencia de vuelo",Qi.lic):""),D/2,ye*.43,_*3.2,"#FFD23A"),dc&&ae(dc,D/2,ye*.465,_*3.4,W.cyan);let n=ye*.52;Ei&&Dn+1<gr?(ns("SIGUIENTE",D/2,n,W.grn,"next"),n+=_*15):Ei&&(ae(re("\xA1Has superado los 10 niveles gratuitos!"),D/2,n-_*3,_*3.2,W.yel),ae(re("Habr\xE1 m\xE1s niveles en futuras versiones, con un coste asociado"),D/2,n+_*2,_*2.6,W.gry,"center","normal"),n+=_*12),Ei||(ns("REINTENTAR",D/2,n,W.cyan,"retry"),n+=_*15),ns("TALLER",D/2,n,W.org,"taller"),n+=_*15,ns("MEN\xDA",D/2,n,W.pur,"menu")}function EM(){L.globalAlpha=.6,L.fillStyle="#000",L.fillRect(0,0,D,ye),L.globalAlpha=1,mc(re("PAUSA"),D/2,ye*.3,_*9,W.cyan),ns("CONTINUAR",D/2,ye*.45,W.grn,"resume"),ns("TALLER",D/2,ye*.45+_*15,W.org,"taller"),ns("MEN\xDA",D/2,ye*.45+_*30,W.pur,"menu")}var ls=window.EsquivaAndroid||null,Op=window.parent!==window;if(ls)try{ss=ls.getLang()|0,document.documentElement.lang=["es","en","zh"][ss]}catch{}var la=[["cr","Cr\xE9ditos gal\xE1cticos","#FFD23A","\u25C6"],["nuc","N\xFAcleos de energ\xEDa","#3BA0FF","\u25CF"],["frag","Fragmentos tecnol\xF3gicos","#B46BFF","\u25B2"],["crys","Cristales c\xF3smicos","#7FFFF0","\u25C7"],["plan","Licencias de vuelo","#5CFF9E","\u25A4"],["caps","C\xE1psulas espaciales","#FF9A3C","\u2B22"]],Ou=["Cadete","Piloto","Comandante","Capit\xE1n","Almirante","Mariscal espacial","Guardi\xE1n gal\xE1ctico","Conquistador estelar","\xC9lite c\xF3smica","Leyenda gal\xE1ctica","Soberano del cosmos"],_p=["COM\xDAN","POCO COM\xDAN","RARA","\xC9PICA","LEGENDARIA","M\xCDTICA"],fc=["#B8BEC8","#3BFF7A","#3BA0FF","#B46BFF","#FFC83A","#FF3B4E"],cn=[{name:"VANGUARDIA",desc:"Equilibrada y fiable",hull:0,base:[1e3,800,300,1500],gr:[22,18,3,30],rank:1,plans:0,prop:[1,1,1]},{name:"PHANTOM X-7",desc:"Ataque devastador \xB7 doble ca\xF1\xF3n",hull:1,base:[1150,720,310,1400],gr:[28,16,3,26],rank:10,plans:3,prop:[.92,1,1.15]},{name:"CENTELLA",desc:"La m\xE1s r\xE1pida \xB7 r\xE1fagas",hull:2,base:[1050,700,345,1300],gr:[22,15,4,24],rank:20,plans:5,prop:[.82,.92,1.12]},{name:"\xC9GIDA",desc:"Escudo y casco enormes \xB7 abanico",hull:3,base:[980,960,280,1850],gr:[20,24,2,40],rank:30,plans:7,prop:[1.25,1.12,.95]},{name:"LEVIAT\xC1N",desc:"Nave insignia \xB7 evoluciona en combate",hull:4,base:[1220,900,320,1950],gr:[30,22,3,38],rank:45,plans:10,prop:[1.15,1.1,1.22]}],Fp=["Ataque","Escudo","Velocidad","Casco"],wu=["DIAMANTE","CORSARIO","ACORAZADO","CELESTIAL"],SM=[10,20,35,50],bM=[0,6,14,30],TM=[0,2e3,6e3,15e3],Fu=["MORRO","ALAS","MOTORES","CA\xD1ONES"],is=[[{n:"EST\xC1NDAR"},{n:"LANZA",m:[.04,0,0,0],rank:8},{n:"MARTILLO",m:[0,0,0,.05],rank:18},{n:"AGUIJ\xD3N",m:[.07,0,.02,0],rank:35}],[{n:"DELTA"},{n:"FLECHA",m:[0,0,.04,0],rank:6},{n:"DOBLES",m:[0,.05,0,0],rank:15},{n:"GUADA\xD1A",m:[.03,0,.03,0],rank:28}],[{n:"GEMELOS"},{n:"TRIPLE",m:[0,0,.05,0],rank:12},{n:"CU\xC1DRUPLE",m:[0,0,.08,0],rank:25},{n:"I\xD3NICO",m:[0,.03,.06,0],rank:40}],[{n:"GEMELOS"},{n:"PESADOS",m:[.06,0,0,0],rank:10},{n:"L\xC1SER",m:[.04,0,.02,0],rank:22},{n:"PLASMA",m:[.09,0,0,0],rank:45}]],po=[["Original",null],["Cian",2289919],["Verde ne\xF3n",3932026],["Naranja",16747038],["Magenta",16722902],["Rojo",16726862],["Blanco",16053503],["Oro",16762938],["Negro",2105896]],gc=[["Fuego",16747038],["Plasma",2854143],["T\xF3xica",3932026],["Fantasma",11824127],["Solar",16769354]],Au=["CADENCIA","BLINDAJE","IM\xC1N","SUERTE","MOTOR","ESQUIVA R\xC1PIDA","POTENCIA","DISPARO DOBLE","L\xC1SER PERFORANTE","MISILES","ESCUDOS EXTRA","REGENERACI\xD3N","ESCUDO ABSORBENTE","DURACI\xD3N","DRON","BOMBA RECARGABLE"],wM=["Dispara un 10 % m\xE1s r\xE1pido por nivel","Empiezas con escudo (4/7/10 s)","Atrae power-ups y chatarra","Aparecen m\xE1s power-ups","Nave m\xE1s \xE1gil: +12 % por nivel","Toca 2 veces: impulso invulnerable (8/6/4 s)","+1 de da\xF1o en cada disparo","Ca\xF1ones extra (nivel 2: en cada r\xE1faga)","Los disparos atraviesan 1/2 objetivos","Misil teledirigido cada 6 / 4,5 / 3 s","+1 escudo por nivel en cada partida","Recupera 1 escudo cada 60 / 45 / 30 s","Bloquea 1 golpe; recarga 40 / 30 / 20 s","Los power-ups duran +25 % por nivel","Un dron dispara contigo","Bot\xF3n de bomba: recarga 90 / 70 / 50 s"],Bp=[3,3,3,3,3,3,3,2,2,3,2,3,3,3,3,3],AM=[60,70,60,80,50,100,110,150,140,170,200,150,140,80,190,160],RM=[1,2,3.2],zp=(n,e)=>Math.round(AM[n]*RM[Math.min(2,e)]/5)*5,Hp=[{c:3,give:["cr",1e3]},{c:5,give:["nuc",3]},{c:8,give:["frag",4]},{c:4,give:["caps",1]},{c:12,give:["plan",1]}],CM=[["Pu\xF1ado de cristales",30,"0,99 \u20AC"],["Bolsa de cristales",80,"1,99 \u20AC"],["Cofre de cristales",200,"3,99 \u20AC"]],xe={p:null};function PM(){return cn.map((n,e)=>({own:e===0?1:0,lv:1,evo:0,parts:[0,0,0,0]}))}function IM(n){n=n||{};for(let e of["scrap","xp","nuc","frag","crys","plan","caps","artPend","chestStreak","paint","trail","shipSel"])n[e]=+n[e]||0;for(Array.isArray(n.up)||(n.up=[]);n.up.length<16;)n.up.push(0);(!Array.isArray(n.ships)||n.ships.length!==cn.length)&&(n.ships=PM());for(let e of n.ships)e.lv=Math.max(1,e.lv|0),e.evo=e.evo|0,Array.isArray(e.parts)||(e.parts=[0,0,0,0]);return n.ships[0].own=1,(!n.partsOwned||typeof n.partsOwned!="object")&&(n.partsOwned={}),typeof n.lastChestDay!="string"&&(n.lastChestDay=""),n.econ||(n.econ=2,n.artPend+=1,n.caps+=1),n.paint=et(n.paint,0,po.length-1),n.trail=et(n.trail,0,gc.length-1),n.shipSel=et(n.shipSel,0,cn.length-1),n.ships[n.shipSel].own||(n.shipSel=0),n}function Bu(){let n=null;if(ls)try{n=JSON.parse(ls.getProg())}catch{}return n||(n=Bs.get("prog",{})),xe.p=IM(n),xe.p}function Ln(){let n=xe.p,e=mo(n.shipSel);if(n.stats={ship:n.shipSel,tier:e.tier,atk:e.v[0],shd:e.v[1],spd:e.v[2],hp:e.v[3],lv:n.ships[n.shipSel].lv,paint:po[n.paint][1]||0},n.hull=cn[n.shipSel].hull,ls)try{ls.setProg(JSON.stringify(n))}catch{}else{let t=Bs.get("prog",{});Bs.set("prog",Object.assign(t,n))}}var zs=n=>n==="cr"?xe.p.scrap*10:xe.p[n]|0;function Fs(n,e){n==="cr"?xe.p.scrap=Math.max(0,xe.p.scrap+Math.round(e/10)):xe.p[n]=Math.max(0,(xe.p[n]|0)+e)}var Ru=n=>Object.keys(n).every(e=>zs(e)>=n[e]);function xc(n){if(!Ru(n))return!1;for(let e in n)Fs(e,-n[e]);return!0}var hi=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,ss===0?".":",");function LM(n){return Object.keys(n).filter(e=>n[e]>0).map(e=>`${hi(n[e])} ${re(la.find(t=>t[0]===e)[1].split(" ")[0].toLowerCase())}`).join(" + ")}var gu=n=>Math.round(50+8*Math.pow(n,1.3));function as(n){let e=1,t=Math.max(0,n|0);for(;e<100&&t>=gu(e);)t-=gu(e),e++;return{lv:e,into:t,need:e<100?gu(e):0,name:Ou[Math.min(10,Math.floor(e/10))]}}var dc="";function ca(n){let e=as(xe.p.xp).lv;xe.p.xp+=Math.max(0,Math.round(n));let t=as(xe.p.xp).lv;return t>e&&(xe.p.artPend+=t-e,Math.floor(t/5)>Math.floor(e/5)&&(xe.p.crys+=2,xe.p.plan+=1),dc=Ve("\xA1RANGO {0}! \xB7 {1}",t,re(as(xe.p.xp).name))),t>e}function mo(n,e){let t=cn[n],i=xe.p.ships[n],s=e||i.lv,r=s<=10?0:s<=20?1:s<=35?2:3,a=t.base.map((l,h)=>l+t.gr[h]*(s-1)),o=[1,1,1,1];return i.parts.forEach((l,h)=>{let f=(is[h][l]||{}).m;f&&f.forEach((c,u)=>o[u]+=c)}),{tier:r,lv:s,v:a.map((l,h)=>Math.round(l*o[h]*(1+.08*r))),stars:Math.min(5,1+Math.floor((s-1)/10))}}function zu(n){let e=xe.p.ships[n];if(e.lv>=50)return null;if(e.lv>=SM[e.evo]){let t=e.evo+1;return{evolve:!0,cost:{cr:TM[t],frag:bM[t]}}}return{evolve:!1,cost:{cr:Math.round((150+40*Math.pow(e.lv,1.4))/10)*10,nuc:1+Math.floor(e.lv/4)}}}function DM(n){let e=zu(n);if(!e||!xc(e.cost))return!1;let t=xe.p.ships[n];return e.evolve?(t.evo++,ca(80)):(t.lv++,ca(15)),Ln(),!0}function NM(n){let e=cn[n],t=as(xe.p.xp).lv;return xe.p.ships[n].own||t<e.rank||!xc({plan:e.plans})?!1:(xe.p.ships[n].own=1,Ln(),!0)}function Cu(n,e){let t=is[n][e];return e===0||as(xe.p.xp).lv>=(t.rank||0)||(xe.p.partsOwned[n]||[]).includes(e)}var kp=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},UM=()=>{let n=new Date(Date.now()-864e5);return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},Gp=()=>xe.p.lastChestDay!==kp(),ho=()=>(Gp()?1:0)+(xe.p.artPend|0);function Vp(n,e){let t=Math.min(1,n/100),i=Math.min(6,e||0)*.02;return[Math.max(5,60-50*t-i*100),25,10+12*t,4+12*t+i*40,1+7*t+i*20,.2+3.5*t+i*5]}var vp={cr:[300,600,1200,2500,5e3,1e4],nuc:[1,2,4,7,12,20],frag:[0,1,3,5,9,16],crys:[0,0,1,2,5,10],plan:[0,0,0,1,2,3],caps:[0,1,1,2,3,4]};function OM(){if(!ho())return null;let n=xe.p.chestStreak;Gp()?(xe.p.chestStreak=xe.p.lastChestDay===UM()?xe.p.chestStreak+1:1,n=xe.p.chestStreak,xe.p.lastChestDay=kp()):xe.p.artPend--;let e=Vp(as(xe.p.xp).lv,n),t=e.reduce((a,o)=>a+o,0),i=Math.random()*t,s=0;for(let a=0;a<e.length;a++){if(i<e[a]){s=a;break}i-=e[a]}let r={};for(let a in vp){let o=vp[a][s];if(o){let l=a==="cr"?Math.round(o*(.8+Math.random()*.4)/10)*10:o;Fs(a,l),r[a]=l}}return typeof xe.p.cores=="number"&&(xe.p.cores=Math.min(9,xe.p.cores+1)),xe.p.artSeen=!0,ca(20),Ln(),{rar:s,got:r}}function FM(){if(!xc({caps:1}))return null;let n=Math.random(),e;if(n<.1){let t=[];if(is.forEach((i,s)=>i.forEach((r,a)=>{Cu(s,a)||t.push([s,a])})),t.length){let[i,s]=t[Math.floor(Math.random()*t.length)];(xe.p.partsOwned[i]=xe.p.partsOwned[i]||[]).push(s),e={part:[i,s]}}}if(!e){let t=n<.55?"cr":n<.8?"nuc":n<.93?"frag":n<.97?"plan":"crys",i=t==="plan"?1:t==="cr"?500+Math.floor(Math.random()*11)*100:t==="nuc"?2+Math.floor(Math.random()*3):t==="frag"?1+Math.floor(Math.random()*3):1+Math.floor(Math.random()*2);Fs(t,i),e={k:t,n:i}}return ca(5),Ln(),e}var BM=[{body:1776414,body2:2829104,glow:16765466,rough:.55,metal:.45},{body:4858232,body2:1907234,glow:16722902,rough:.45,metal:.6},{body:9344158,body2:3817546,glow:3123455,rough:.38,metal:.8,panel:2054732},{body:13620700,body2:1924951,glow:2610880,rough:.5,metal:.25,flat:!0}],Mp=[null,11824127,16756768,2883504,16726862],Ep=[null,2757712,9067038,2906746,3811886];function zM(n,e,t){t=t|0;let i=Object.assign({},BM[n]);Mp[t]&&(i.glow=Mp[t],i.body=new De(i.body).lerp(new De(Ep[t]),.55).getHex(),i.body2=new De(i.body2).lerp(new De(Ep[t]),.35).getHex());let s=e!=null?new De(e).lerp(new De(i.body),.35):new De(i.body);return{body:new ut({color:s,roughness:i.rough,metalness:i.metal,flatShading:!!i.flat,map:n===2?ee.hull.map:null}),body2:new ut({color:i.body2,roughness:.5,metalness:.6,flatShading:!!i.flat}),glow:new ht({color:xt(i.glow,2.6),toneMapped:!1}),dark:new ut({color:789776,roughness:.25,metalness:.3}),panel:new ut({color:i.panel||i.body2,roughness:.6,metalness:.4}),glass:ee.glass,glowHex:i.glow}}function HM(n,e,t){return new sr(n,{depth:e,bevelEnabled:!!t,bevelThickness:t||0,bevelSize:t||0,bevelSegments:2})}function kM(n){let e=new bs;e.moveTo(n[0],n[1]);for(let t=2;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);return e.closePath(),e}function Vn(n,e,t,i){let s=new te(HM(kM(n),e,i),t);return s.rotation.x=-Math.PI/2,s}var Ft=(n,e,t,i)=>new te(new Cn(n,e,t),i),si=(n,e,t,i,s)=>new te(new Di(n,e,t,i),s);function Wp(n,e,t,i,s){let r=cn[n],a=zM(e,i,n),o=new bt,l=new bt;o.add(l);let[h,f,c,u]=t||[0,0,0,0],p=[],g=[1,1.35,.85,1.5][h],x=[1,.8,1.35,.7][h],m=[1,.85,1,1.2][f],d=[1,1.5,1,1.25][f];if(e===0){let M=new te(new ii(1,0),a.body);M.scale.set(2.3*m,.42,2.5*g),l.add(M);let S=new te(new ii(1,0),a.body2);S.scale.set(.75*x,.6,1.9*g),S.position.y=.18,l.add(S);for(let H of[1,-1]){let Z=si(.52,.52,.14,8,a.body2);Z.position.set(H*1.05*m,.28,.15),l.add(Z);let I=si(.42,.42,.16,8,a.glow);I.position.set(H*1.05*m,.29,.15),l.add(I);for(let G=-2;G<=2;G++){let K=Ft(.7,.02,.05,a.dark);K.position.set(H*1.05*m,.38,.15+G*.14),l.add(K)}let B=Ft(.06,.04,.7,a.glow);B.position.set(H*.5,.22,-1.2*g),B.rotation.y=H*.35,l.add(B)}let U=Ft(.5,.05,.12,a.glow);U.position.set(0,.42,-.8*g),l.add(U)}else if(e===1){let M=Vn([0,2.6*g,.55*x,1.4,.7,-1.8,.4,-2.4,-.4,-2.4,-.7,-1.8,-.55*x,1.4],.42,a.body,.06);M.position.y=-.1,l.add(M);let S=Vn([0,1.9*g,.3,.9,.38,-1.9,-.38,-1.9,-.3,.9],.3,a.body2,.04);S.position.y=.3,l.add(S);for(let U of[1,-1]){let H=Ft(.42,.38,3.6,a.body2);H.position.set(U*.95,0,-.1),l.add(H);let Z=Vn([.2,.2,2.4*m,-.4*d,2.5*m,-1.6*d,.3,-1.2],.18,a.body,.04);Z.scale.x=U,Z.position.set(0,-.05,.3),l.add(Z);let I=Vn([0,0,.8,-.2,.7,-.9,0,-.7],.1,a.body,0);I.rotation.set(0,0,U*1.2),I.position.set(U*2.3*m,.2,-.9*d),l.add(I);for(let G=0;G<3;G++){let K=Ft(.06,.05,.5,a.glow);K.position.set(U*(1.2+G*.38)*m,.16,-.4-G*.25),l.add(K)}let B=Ft(.05,.05,1.6,a.glow);B.position.set(U*.7,.24,.2),l.add(B)}}else if(e===2){let M=new te(new Ss(.62*x,1.9*g,6,14),a.body);M.rotation.x=Math.PI/2,M.position.z=-1.5*g,l.add(M);let S=new te(new Xt(.4,16,10),a.glass);S.scale.set(1,.7,1.6),S.position.set(0,.48,-2.2*g),l.add(S);let U=Ft(1.1,.7,3.2,a.body);U.position.set(0,.05,.6),l.add(U);let H=Ft(.9,.3,1.6,a.panel);H.position.set(0,.45,.3),l.add(H);for(let I of[1,-1]){let B=Vn([.4,.8,2.9*m,1.6*d,3.1*m,1*d,.6,-1.2],.16,a.body,.05);B.scale.x=I,l.add(B);let G=Vn([.8,.55,2.4*m,1.25*d,2.45*m,.95*d,.9,-.5],.06,a.panel,0);G.scale.x=I,G.position.y=.12,l.add(G);let K=[.5*I,-.8],j=[2.95*I*m,-1.6*d],Q=j[0]-K[0],ce=j[1]-K[1],le=Ft(Math.hypot(Q,ce),.05,.08,a.glow);le.position.set((K[0]+j[0])/2,.14,(K[1]+j[1])/2),le.rotation.y=-Math.atan2(ce,Q),l.add(le);let Se=si(.34,.4,1.8,14,a.body2);Se.rotation.x=Math.PI/2,Se.position.set(I*1.25,-.3,.9),l.add(Se);let $=Vn([0,0,.7,-.1,.45,-1.1,0,-.9],.08,a.body,0);$.rotation.set(0,Math.PI/2,I*.25),$.position.set(I*.3,.4,1.6),l.add($);let he=Ft(.06,.1,.35,a.glow);he.position.set(I*.45,1.05,2.3),l.add(he)}let Z=si(.02,.02,1.6,5,a.body2);Z.rotation.x=Math.PI/2.4,Z.position.set(.6,.5,1.8),l.add(Z)}else{let M=Vn([0,2.8*g,.7*x,2.4*g,.9,-.6,.6,-2.2,-.6,-2.2,-.9,-.6,-.7*x,2.4*g],.5,a.body,.03);M.position.y=-.25,l.add(M);let S=Ft(1.9,.54,.32,a.body2);S.position.set(0,.02,-.9),S.rotation.y=.35,l.add(S);for(let U=0;U<4;U++){let H=Ft(.32,.03,.5,a.dark);H.position.set(U%2?.2:-.2,.27,.35+Math.floor(U/2)*.58),l.add(H)}for(let U of[1,-1]){let H=si(.42,.42,1.6,6,a.body);H.rotation.x=Math.PI/2,H.rotation.y=Math.PI/6,H.position.set(U*1.25,.25,.6),l.add(H);let Z=si(.44,.44,.22,6,a.body2);Z.rotation.x=Math.PI/2,Z.position.set(U*1.25,.25,.25),l.add(Z);let I=Vn([.4,-.2,2.3*m,-1*d,2.3*m,-2.1*d,.6,-1.7],.12,a.body,0);I.scale.x=U,I.position.y=-.15,l.add(I);let B=Ft(1.8*m,.05,.1,a.body2);B.position.set(U*1.4*m,-.17,-1.45*d+1.1),B.rotation.y=U*-.45,l.add(B);let G=Ft(.14,.14,1.4,a.body);G.position.set(U*2.15*m,-.08,-.2),l.add(G)}}let v=u===2?a.glow:a.body2,y=[.06,.1,.045,.08][u],b=[1,1,1.5,.9][u];for(let M of[1,-1]){let S=M*[1.6,1.2,1.55,2.15][e]*m,U=e===0?-.9:e===3?-.95:-1,H=si(y,y*1.2,b,8,v);if(H.rotation.x=Math.PI/2,H.position.set(S,0,U),l.add(H),u===3){let Z=new te(new Xt(.16,10,8),a.glow);Z.position.set(S,0,U-b/2-.1),l.add(Z)}}let C=[2,3,4,2][c],A=s!=null?s:a.glowHex,R=c===3;for(let M=0;M<C;M++){let S=C===2?M?.55:-.55:C===3?(M-1)*.6:(M-1.5)*.45,U=[2.4,2.45,2.1,2.3][e],H=si(R?.3:.2,R?.3:.22,.3,12,a.body2);H.rotation.x=Math.PI/2,H.position.set(S,0,U),l.add(H);let Z=si(R?.24:.15,R?.24:.15,.05,12,new ht({color:xt(R?6737151:A,2),toneMapped:!1}));Z.rotation.x=Math.PI/2,Z.position.set(S,0,U+.16),l.add(Z);let I=hn(R?6737151:A,R?1.2:.9,.4);I.position.set(S,0,U+.45),l.add(I),p.push(I)}if(n===1)for(let M of[1,-1]){let S=Ft(.2,.2,3,a.body2);S.position.set(M*1.75,.05,.7),l.add(S);let U=Vn([0,0,.9,-.35,.75,-1.2,0,-1],.08,a.body,0);U.rotation.set(0,Math.PI/2,M*-.2),U.position.set(M*1.75,.2,2.2),l.add(U);let H=Ft(.05,.5,.05,a.glow);H.position.set(M*1.85,.7,1.9),l.add(H);let Z=Vn([0,.45,.85,0,.7,-.25,0,-.1],.06,a.body,0);Z.scale.x=M,Z.position.set(M*.55,.05,-1.9),l.add(Z);let I=si(.06,.07,2.4,8,a.body2);I.rotation.x=Math.PI/2,I.position.set(M*.9,-.15,-1.9),l.add(I);let B=Ft(.08,.08,.12,a.glow);B.position.set(M*.9,-.15,-3.15),l.add(B)}else if(n===2){let M=new te(new Ji(.2,2.4,10),a.body2);M.rotation.x=-Math.PI/2,M.position.set(0,.1,-3.3),l.add(M);let S=Ft(.06,.06,.5,a.glow);S.position.set(0,.15,-2.6),l.add(S);for(let Z of[1,-1]){let I=[[.45,-1.6],[.95,-.9],[.7,-.6],[1.3,.3]];for(let G=0;G<3;G++){let K=I[G],j=I[G+1],Q=(j[0]-K[0])*Z,ce=j[1]-K[1],le=Ft(Math.hypot(Q,ce),.06,.09,a.glow);le.position.set((K[0]+j[0])/2*Z,.32,(K[1]+j[1])/2),le.rotation.y=-Math.atan2(ce,Q),l.add(le)}let B=Vn([0,0,.9,-.8,.2,-.8],.08,a.body,0);B.scale.x=Z,B.position.set(Z*.35,.05,2),l.add(B)}let U=new te(new un(.62,.1,8,28),a.body2);U.position.set(0,.1,2.35),l.add(U);let H=new te(new un(.62,.035,6,28),a.glow);H.position.set(0,.1,2.42),l.add(H)}else if(n===3){let M=new te(new un(2.55,.09,8,48),a.body2);M.rotation.x=Math.PI/2,M.position.y=.05,l.add(M);let S=new te(new un(2.55,.035,6,48),a.glow);S.rotation.x=Math.PI/2,S.position.y=.14,l.add(S);for(let U=0;U<4;U++){let H=U*Math.PI/2+Math.PI/4,Z=new te(new Xt(.2,10,8),a.glow);Z.position.set(Math.cos(H)*2.55,.1,Math.sin(H)*2.55),l.add(Z)}for(let U of[1,-1]){let H=Ft(.3,.55,2.2,a.body);H.position.set(U*1.85,.05,.1),l.add(H);let Z=Ft(.05,.06,1.8,a.glow);Z.position.set(U*2.02,.2,.1),l.add(Z)}}else if(n===4){let M=Ft(.8,.55,1.3,a.body2);M.position.set(0,.6,.8),l.add(M);let S=Ft(.62,.12,.05,a.glow);S.position.set(0,.72,.14),l.add(S);let U=Vn([0,0,.5,-.3,.3,-1.6,0,-1.2],.08,a.body2,0);U.rotation.set(0,Math.PI/2,0),U.position.set(-.04,.85,1.6),l.add(U);for(let H of[1,-1]){let Z=si(.28,.32,.25,12,a.body2);Z.position.set(H*1.35,.42,-.3),l.add(Z);for(let B of[-.09,.09]){let G=si(.045,.05,1.1,6,a.body);G.rotation.x=Math.PI/2,G.position.set(H*1.35+B,.5,-.85),l.add(G)}let I=Ft(.16,.16,3.4,a.body2);I.position.set(H*.75,-.25,.2),l.add(I)}}l.scale.set(r.prop[0],r.prop[1],r.prop[2]);let z=new te(new Xt(2.6,32,16),new $t({uniforms:{c:{value:new De(6744831)},opacity:{value:0},time:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 c; uniform float opacity; uniform float time; varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 4.5); float hex = 0.5 + 0.5 * sin(vP.x * 6.0 + time * 3.0) * sin(vP.z * 6.0 - time * 2.0); gl_FragColor = vec4(c * 1.8, (f * 0.9 + f * hex * 0.3) * opacity); }",transparent:!0,blending:Nn,depthWrite:!1}));return z.scale.set(.85,.5,.95),o.add(z),o.userData={flames:p,shield:z,body:l},o}var Hs=5,fa=6,go=7,ha=new URLSearchParams(location.search).get("mode")||"3d",ri=0,Ls=0,ra=0,Pu=0,Xp="",tc=0,vi=null,Sp="",On=null,li=null,xr=0,uo=null,GM=["NAVES","PIEZAS","MEJORAS","PINTURA","C\xC1PSULAS","TIENDA"];function lr(n){Xp=n,tc=2.4}function Hu(n){Bu(),Wu(),ra=0,uo=null,li=null,n==="hangar"?(ge=Hs,Ls=xe.p.shipSel):n==="artifact"?(ge=fa,xr=0):n==="rank"?ge=go:ge=Fn}window.__openMode=n=>{ha=n||"3d",Hu(ha)};function ku(){ha!=="3d"?qp():ge=Fn}function VM(n,e){e=e||["cr","nuc","frag","crys","plan","caps"];let t=D/e.length;e.forEach((i,s)=>{let r=la.find(o=>o[0]===i),a=t*s+t/2;ae(r[3],a-_*4.2,n,_*3.4,r[2]),ae(hi(zs(i)),a+_*.8,n,_*2.9,"#fff","center")})}function Gu(){L.strokeStyle="#fff",L.lineWidth=2.5*Gt,L.beginPath(),L.moveTo(_*9,_*5),L.lineTo(_*5,_*9),L.lineTo(_*9,_*13),L.stroke(),pn.push({id:"hback",x:0,y:0,w:_*16,h:_*18})}function cs(n,e,t,i,s,r){L.save(),L.fillStyle=`rgba(6,10,26,${r==null?.78:r})`,L.strokeStyle=s||"rgba(120,160,255,.35)",L.lineWidth=1.5*Gt,L.beginPath(),L.roundRect(n,e,t,i,_*2.5),L.fill(),L.stroke(),L.restore()}function Fi(n,e,t,i,s,r,a,o){L.save(),L.globalAlpha=o?.4:1,L.strokeStyle=r,L.lineWidth=2*Gt,L.fillStyle="rgba(10,14,30,.85)",L.beginPath(),L.roundRect(e-i/2,t-s/2,i,s,s/2),L.fill(),L.stroke(),L.restore(),ae(re(n),e,t+1,Math.min(_*3.6,s*.42),o?"#889":"#fff"),o||pn.push({id:a,x:e-i/2,y:t-s/2,w:i,h:s})}var WM=n=>"\u2605".repeat(n)+"\u2606".repeat(5-n);function XM(n){Gu(),ae(re("TALLER"),D/2,_*9,_*6,W.org),VM(_*17),GM.forEach((t,i)=>{let s=D*(.18+i%3*.32),r=ye*.43+Math.floor(i/3)*_*9;Fi(t,s,r,D*.29,_*7.2,i===ri?W.org:"rgba(150,170,220,.5)","tab"+i),i===ri&&(L.fillStyle=W.org,L.fillRect(s-D*.1,r+_*3.4,D*.2,_*.5))});let e=ye*.43+_*19;if(ri===0?qM(e):ri===1?YM(e):ri===2?ZM(e):ri===3?JM(e):ri===4?$M(e):KM(e),tc>0){tc-=n;let t=Math.min(1,tc*2);cs(D*.08,ye*.36-_*5,D*.84,_*9,W.yel,.9*t),ae(Xp,D/2,ye*.36,_*3.2,W.yel,"center","bold",t)}}function qM(n){let e=Ls,t=cn[e],i=xe.p.ships[e],s=mo(e),r=as(xe.p.xp).lv;ae("\u25C0",_*8,ye*.25,_*7,"#fff"),pn.push({id:"sprev",x:0,y:ye*.16,w:_*16,h:ye*.18}),ae("\u25B6",D-_*8,ye*.25,_*7,"#fff"),pn.push({id:"snext",x:D-_*16,y:ye*.16,w:_*16,h:ye*.18}),ae(re(t.name),D/2,_*24,_*5,"#fff"),ae(Ve("Nivel {0} / 50",i.lv)+"  "+WM(s.stars),D/2,_*29.5,_*3.4,W.yel),cs(D*.06,ye*.37-_*3,D*.88,_*6,null,.6),ae(re("Forma")+": "+re(wu[s.tier])+" \xB7 "+re(t.desc),D/2,ye*.37,_*2.7,"#fff","center","normal",1,D*.84);let a=[2600,2100,520,3800],o=n;if(cs(D*.04,o-_*4,D*.92,_*5.4*4+_*2.4,null,.72),Fp.forEach((h,f)=>{ae(re(h),D*.08,o,_*3,"#fff","left","bold",1,D*.25),L.fillStyle="rgba(255,255,255,.1)",L.fillRect(D*.34,o-_*1,D*.42,_*2),L.fillStyle=[W.red,W.cyan,W.grn,W.org][f],L.fillRect(D*.34,o-_*1,D*.42*et(s.v[f]/a[f],0,1),_*2),ae(hi(s.v[f]),D*.92,o,_*3.2,"#fff","right"),o+=_*5.4}),o+=_*2,!i.own){let h=r>=t.rank;ae(Ve("Requiere rango {0} ({1}) y {2} licencias de vuelo",t.rank,re(Ou[Math.min(10,Math.floor(t.rank/10))]),t.plans),D/2,o,_*2.8,h?W.grn:W.red,"center","bold",1,D*.9),Fi("DESBLOQUEAR",D/2,o+_*9,D*.6,_*9,W.grn,"sunlock",!h||zs("plan")<t.plans);return}let l=zu(e);l?(ae(re("Coste de mejora")+": "+LM(l.cost),D/2,o,_*2.8,Ru(l.cost)?"#fff":W.red,"center","bold",1,D*.9),Fi(l.evolve?"EVOLUCIONAR":"MEJORAR",D*.3,o+_*9,D*.4,_*9,l.evolve?W.pur:W.org,"sup",!Ru(l.cost))):ae(re("\xA1Nivel m\xE1ximo!"),D*.3,o+_*9,_*3.4,W.yel),l&&l.evolve&&ae(Ve("Evoluciona a {0}",re(wu[i.evo+1])),D/2,o+_*4.2,_*2.6,W.pur,"center","normal"),Fi(xe.p.shipSel===e?"EN USO":"USAR",D*.73,o+_*9,D*.36,_*9,W.cyan,"suse",xe.p.shipSel===e)}function YM(n){let e=xe.p.shipSel,t=xe.p.ships[e];ae(re(cn[e].name),D/2,_*24,_*5,"#fff"),ae(re("Piezas de la nave que est\xE1s usando"),D/2,_*29.5,_*2.8,W.gry,"center","normal",1,D*.94);let i=n;Fu.forEach((s,r)=>{let a=t.parts[r],o=is[r][a];cs(D*.05,i-_*4.5,D*.9,_*11),ae(re(s),D/2,i-_*2.2,_*2.5,W.cyan,"center","bold",1,D*.55),ae(re(o.n),D/2,i+_*1.2,_*3.6,"#fff","center","bold",1,D*.55);let l=o.m?o.m.map((h,f)=>h?`+${Math.round(h*100)}% ${re(Fp[f])}`:"").filter(Boolean).join(" \xB7 "):re("Sin bonificaci\xF3n");ae(l,D/2,i+_*4.3,_*2.4,W.grn,"center","normal",1,D*.58),ae("\u25C0",D*.12,i+_*1,_*5,"#fff"),pn.push({id:"pp"+r,x:D*.05,y:i-_*4.5,w:D*.2,h:_*10.5}),ae("\u25B6",D*.88,i+_*1,_*5,"#fff"),pn.push({id:"pn"+r,x:D*.75,y:i-_*4.5,w:D*.2,h:_*10.5}),i+=_*12.5}),ae(re("Las piezas se desbloquean con tu rango o en c\xE1psulas."),D/2,i,_*2.6,W.gry,"center","normal",1,D*.9)}function ZM(n){ae(re("TECNOLOG\xCDAS"),D/2,_*24,_*4.6,"#fff"),ae(re("Mejoras generales para todas las naves"),D/2,_*29.5,_*2.8,W.gry,"center","normal",1,D*.94),L.save(),L.beginPath(),L.rect(0,n-_*5,D,ye-n+_*5),L.clip();let e=_*12.5,t=Math.max(0,Au.length*e-(ye-n));ra=et(ra,0,t),Au.forEach((i,s)=>{let r=n+s*e-ra;if(r<n-e||r>ye+e)return;let a=xe.p.up[s]|0,o=Bp[s];cs(D*.04,r-_*4.8,D*.92,_*11),ae(re(i),D*.08,r-_*1.4,_*3.1,"#fff","left","bold",1,D*.48),ae(re(wM[s]),D*.08,r+_*3,_*2.3,W.gry,"left","normal",1,D*.62);for(let l=0;l<o;l++)L.fillStyle=l<a?W.org:"rgba(255,255,255,.15)",L.fillRect(D*.58+l*_*3,r-_*2.8,_*2.3,_*1.4);if(a<o){let l=zp(s,a)*10;Fi(hi(l)+" \u25C6",D*.82,r+_*.5,D*.22,_*7,W.yel,"up"+s,zs("cr")<l)}else ae(re("M\xC1X"),D*.82,r+_*.5,_*3,W.grn)}),L.restore()}function JM(n){ae(re("PINTURA Y ESTELA"),D/2,_*24,_*4.6,"#fff"),ae(re("Gratis: personaliza tu nave como quieras"),D/2,_*29.5,_*2.8,W.gry,"center","normal",1,D*.94);let e=n;ae(re("PINTURA"),D*.08,e,_*3,W.gry,"left","normal"),e+=_*7,po.forEach((t,i)=>{let s=D*(.12+i%5*.19),r=e+Math.floor(i/5)*_*13;L.beginPath(),L.arc(s,r,_*4.2,0,7),L.fillStyle=t[1]==null?"#444a58":"#"+t[1].toString(16).padStart(6,"0"),L.fill(),L.strokeStyle="rgba(255,255,255,.45)",L.lineWidth=1.5*Gt,L.stroke(),xe.p.paint===i&&(L.strokeStyle=W.yel,L.lineWidth=3*Gt,L.stroke()),ae(re(t[0]),s,r+_*6.3,_*2.3,"#fff","center","normal",1,D*.18),pn.push({id:"paint"+i,x:s-_*5,y:r-_*5,w:_*10,h:_*12})}),e+=_*30,ae(re("ESTELA DE LOS MOTORES"),D*.08,e,_*3,W.gry,"left","normal"),e+=_*7,gc.forEach((t,i)=>{let s=D*(.12+i*.19);L.beginPath(),L.arc(s,e,_*4.2,0,7),L.fillStyle="#"+t[1].toString(16).padStart(6,"0"),L.fill(),xe.p.trail===i&&(L.strokeStyle="#fff",L.lineWidth=3*Gt,L.stroke()),ae(re(t[0]),s,e+_*6.3,_*2.3,"#fff","center","normal",1,D*.18),pn.push({id:"trail"+i,x:s-_*5,y:e-_*5,w:_*10,h:_*12})})}function $M(n){ae(re("C\xC1PSULAS ESPACIALES"),D/2,_*24,_*4.6,"#fff"),ae(Ve("Tienes {0}",zs("caps")),D/2,_*29.5,_*3.2,W.org);let e=n,t=ro(re("Recompensa aleatoria: cr\xE9ditos, n\xFAcleos, fragmentos, cristales o una pieza nueva para tu nave. Se consiguen en los artefactos alien\xEDgenas."),D*.84,_*2.8);cs(D*.05,e-_*3.5,D*.9,t.length*_*4.2+_*2.6,null,.72),t.forEach(i=>{ae(i,D/2,e,_*2.8,"#fff","center","normal"),e+=_*4.2}),Fi("ABRIR C\xC1PSULA",D/2,e+_*8,D*.62,_*10,W.org,"capopen",zs("caps")<1),uo&&(e+=_*22,cs(D*.1,e-_*6,D*.8,_*12,W.yel),ae(uo,D/2,e,_*3.6,W.yel))}function KM(n){ae(re("TIENDA DE CRISTALES"),D/2,_*24,_*4.6,"#fff"),ae(re("Todo se puede ganar jugando: los cristales solo aceleran"),D/2,_*29.5,_*2.6,W.gry,"center","normal",1,D*.94);let e=n;Hp.forEach((t,i)=>{let s=la.find(r=>r[0]===t.give[0]);cs(D*.05,e-_*4.2,D*.9,_*8.4),ae(`${s[3]} ${hi(t.give[1])} ${re(s[1])}`,D*.09,e,_*2.9,s[2],"left","bold",1,D*.6),Fi(`${t.c} \u25C7`,D*.82,e,D*.2,_*6.4,"#7FFFF0","shop"+i,zs("crys")<t.c),e+=_*9.6}),e+=_*3,ae(re("PAQUETES DE CRISTALES \xB7 PR\xD3XIMAMENTE EN GOOGLE PLAY"),D/2,e,_*2.6,W.yel,"center","bold",1,D*.9),e+=_*6,CM.forEach(t=>{ae(`\u25C7 ${t[1]} \xB7 ${re(t[0])}`,D*.09,e,_*2.7,"#7FFFF0","left","normal",1,D*.62),ae(re(t[2]),D*.91,e,_*2.7,W.gry,"right","normal"),e+=_*5})}function QM(n){let e=Ls;if(n==="hback")Ln(),ku();else if(n.startsWith("tab"))ri=+n.slice(3),ra=0,uo=null;else if(n==="sprev")Ls=(Ls+cn.length-1)%cn.length;else if(n==="snext")Ls=(Ls+1)%cn.length;else if(n==="sup"){let t=zu(e).evolve;DM(e)&&(lr(t?Ve("\xA1{0} evoluciona a {1}!",cn[e].name,re(wu[xe.p.ships[e].evo])):Ve("{0} sube al nivel {1}",cn[e].name,xe.p.ships[e].lv)),ts(.1))}else if(n==="sunlock")NM(e)&&lr(Ve("\xA1{0} desbloqueada!",cn[e].name));else if(n==="suse")xe.p.shipSel=e,Ln(),lr(Ve("Pilotas la {0}",cn[e].name));else if(n.startsWith("pp")||n.startsWith("pn")){let t=+n.slice(2),i=xe.p.ships[xe.p.shipSel],s=is[t].length,r=i.parts[t];for(let o=0;o<s&&(r=(r+(n[1]==="n"?1:s-1))%s,!Cu(t,r));o++);r===i.parts[t]?lr(re("Consigue m\xE1s piezas subiendo de rango o en c\xE1psulas")):(i.parts[t]=r,Ln());let a=is[t].map((o,l)=>l).filter(o=>!Cu(t,o));if(a.length&&r===i.parts[t]){let o=is[t][a[0]];lr(Ve("Siguiente: {0} (rango {1})",re(o.n),o.rank))}}else if(n.startsWith("up")){let t=+n.slice(2),i=zp(t,xe.p.up[t]|0);xe.p.scrap>=i&&xe.p.up[t]<Bp[t]&&(xe.p.scrap-=i,xe.p.up[t]++,ca(10),Ln(),lr(Ve("{0} nivel {1}",re(Au[t]),xe.p.up[t])))}else if(n.startsWith("paint"))xe.p.paint=+n.slice(5),Ln();else if(n.startsWith("trail"))xe.p.trail=+n.slice(5),Ln();else if(n==="capopen"){let t=FM();t&&(uo=t.part?Ve("\xA1Pieza nueva: {0} ({1})!",re(is[t.part[0]][t.part[1]].n),re(Fu[t.part[0]])):`+${hi(t.n)} ${re(la.find(i=>i[0]===t.k)[1])}`,ts(.08))}else if(n.startsWith("shop")){let t=Hp[+n.slice(4)];xc({crys:t.c})&&(Fs(t.give[0],t.give[1]),Ln(),lr(`+${hi(t.give[1])} ${re(la.find(i=>i[0]===t.give[0])[1])}`))}}function jM(n){xr+=n,Gu(),ae(re("ARTEFACTO ALIEN\xCDGENA"),D/2,_*10,_*5,"#C8F7FF");let e=ho();if(li){let t=fc[li.rar];L.save(),L.shadowColor=t,L.shadowBlur=_*4,ae(re(_p[li.rar]),D/2,_*18,_*7,t),L.restore();let i=ye*.6;for(let s in li.got){let r=la.find(a=>a[0]===s);ae(`${r[3]} +${hi(li.got[s])} ${re(r[1])}`,D/2,i,_*3.3,r[2]),i+=_*5.2}typeof xe.p.cores=="number"&&(ae(re("+1 carga de energ\xEDa"),D/2,i,_*3,W.cyan),i+=_*5.2),ho()&&Fi("ABRIR OTRO",D/2,ye-_*24,D*.6,_*10,W.grn,"artagain")}else{if(ae(e?Ve("Tienes {0} para abrir",e):re("Vuelve ma\xF1ana o sube de rango para conseguir m\xE1s"),D/2,_*17,_*3,e?W.grn:W.gry,"center","normal"),e){let r=.6+.4*Math.sin(xr*5);ae(re("Toca el artefacto para abrirlo"),D/2,ye*.55,_*3.4,"#fff","center","bold",r),pn.push({id:"artopen",x:D*.15,y:ye*.2,w:D*.7,h:ye*.4})}let t=Vp(as(xe.p.xp).lv,xe.p.chestStreak),i=t.reduce((r,a)=>r+a,0),s=ye*.7;ae(re("PROBABILIDADES SEG\xDAN TU RANGO"),D/2,s,_*2.6,W.gry),s+=_*5,_p.forEach((r,a)=>{let o=D*(.1+a%3*.3)+D*.05,l=s+Math.floor(a/3)*_*6;ae(`${re(r)} ${(t[a]/i*100).toFixed(1)}%`,o+D*.04,l,_*2.5,fc[a])})}Fi("VOLVER",D/2,ye-_*11,D*.6,_*10,W.pur,"hback")}function e1(n){if(n==="hback")ku();else if(n==="artopen"){let e=OM();if(e){li=e,xr=0;for(let t=0;t<70;t++)Si.push({x:0,y:-10.8,z:-2,vx:q(-12,12),vy:q(-12,12),vz:q(-12,12),t:0,life:q(.6,1.4),col:fc[e.rar]});ts(.2),It(523,.2,"triangle",.07,1046)}}else n==="artagain"&&(li=null,xr=0)}function t1(){Gu();let n=as(xe.p.xp);ae(re("RANGO GAL\xC1CTICO"),D/2,_*10,_*6,W.yel),ae(re(n.name),D/2,_*21,_*8,"#fff"),ae(Ve("Nivel {0}",n.lv),D/2,_*29,_*4.8,W.cyan),L.fillStyle="rgba(255,255,255,.12)",L.fillRect(D*.1,_*33.5,D*.8,_*2.6),L.fillStyle=W.cyan,L.fillRect(D*.1,_*33.5,D*.8*(n.need?n.into/n.need:1),_*2.6),ae(n.need?Ve("{0} / {1} EXP",hi(n.into),hi(n.need)):re("\xA1Rango m\xE1ximo!"),D/2,_*40,_*3.4,"#fff","center","normal");let e=_*47,t=ye-_*35,i=et((t-e-_*30)/11,_*4,_*6.2),s=Math.min(_*4,i*.7);cs(D*.05,e-i*.7,D*.9,i*11+i*.4,null,.55);let r=e;Ou.forEach((o,l)=>{let h=l===10?100:l===0?1:l*10,f=l===10?100:l*10+9,c=n.lv>=h&&n.lv<=f;ae(l===10?"100":`${h}-${f}`,D*.1,r,s,c?W.yel:W.gry,"left",c?"bold":"normal"),ae(re(o),D*.36,r,s*1.05,c?W.yel:"#dde","left",c?"bold":"normal",1,D*.56),r+=i}),r+=i*.6,ae(re("PR\xD3XIMOS DESBLOQUEOS"),D/2,r,_*3.6,W.grn),r+=_*6;let a=[];cn.forEach(o=>{o.rank>n.lv&&a.push([o.rank,Ve("Nave {0}",re(o.name))])}),is.forEach((o,l)=>o.forEach(h=>{h.rank>n.lv&&a.push([h.rank,Ve("{0}: {1}",re(Fu[l]),re(h.n))])})),a.sort((o,l)=>o[0]-l[0]).slice(0,4).forEach(o=>{ae(`${re("Rango")} ${o[0]} \xB7 ${o[1]}`,D/2,r,_*3.4,"#fff","center","normal",1,D*.9),r+=_*5.2}),ro(re("Ganas experiencia completando niveles, derrotando enemigos, abriendo artefactos y mejorando naves."),D*.88,_*3).forEach((o,l)=>ae(o,D/2,ye-_*31+l*_*4.2,_*3,W.gry,"center","normal")),Fi("VOLVER",D/2,ye-_*11,D*.6,_*10,W.pur,"hback")}function n1(){let n=new bt,e=new te(new $i(1.4,0),new xi({color:2241348,metalness:.6,roughness:.15,clearcoat:1,emissive:2779903,emissiveIntensity:.9,flatShading:!0}));n.add(e),n.userData.core=e;let t=new te(new ii(.8,0),new ht({color:xt(8965375,2.5),toneMapped:!1}));n.add(t),n.userData.inner=t;let i=[];for(let a=0;a<3;a++){let o=new te(new un(2.1+a*.45,.05,8,80),new ht({color:xt(6728447,2),toneMapped:!1,transparent:!0,opacity:.8}));o.rotation.set(Math.random()*3,Math.random()*3,0),n.add(o),i.push(o)}n.userData.rings=i;let s=hn(6728447,9,.5);n.add(s),n.userData.halo=s;let r=[];for(let a=0;a<6;a++){let o=new te(new Al(.3,0),e.material);n.add(o),r.push(o)}return n.userData.shards=r,n}function i1(n){if(ge===Hs&&ri<=1){let t=ri===1?xe.p.shipSel:Ls,i=xe.p.ships[t],s=mo(t),r=[t,s.tier,i.parts.join(""),xe.p.paint,xe.p.trail].join("|");r!==Sp&&(vi&&pt.remove(vi),vi=Wp(t,s.tier,i.parts,po[xe.p.paint][1],gc[xe.p.trail][1]),Sp=r,pt.add(vi)),vi.visible=!0,Pu+=n*.5,vi.position.set(0,11.6,6),vi.rotation.set(.45,Pu,0),vi.scale.setScalar(1.05),i.own||vi.traverse(a=>{a.material&&a.material.color&&!a.userData.dim&&(a.userData.dim=1)})}else vi&&(vi.visible=!1);if(ge===fa){On||(On=n1(),pt.add(On)),On.visible=!li||xr<.25;let t=li?fc[li.rar]:"#66aaff",i=new De(t);On.position.set(0,10.8,2),On.rotation.y+=n*(ho()?.9:.3);let s=ho()?1+Math.sin(Ne*4)*.06:1;On.scale.setScalar(s*(li?1+xr*4:1)),On.userData.core.material.emissive.copy(i),On.userData.inner.material.color.copy(i).multiplyScalar(2.5),On.userData.halo.material.color.copy(i).multiplyScalar(2),On.userData.rings.forEach((r,a)=>{r.rotation.x+=n*(.4+a*.3),r.rotation.y+=n*(.3+a*.2),r.material.color.copy(i).multiplyScalar(2)}),On.userData.shards.forEach((r,a)=>{let o=Ne*.8+a/6*Math.PI*2;r.position.set(Math.cos(o)*3.2,Math.sin(o*1.3)*1.2,Math.sin(o)*3.2),r.rotation.set(Ne*2,Ne*3,0)})}else On&&(On.visible=!1)}var s1={on:(()=>{try{let n=localStorage.getItem("esq_music");return n===null?!0:JSON.parse(n)}catch{return!0}})(),ac:null,gain:null,src:null,buf:null,busy:!1,VOL:.13,start(){if(!this.on||this.src||this.busy)return;try{this.ac=this.ac||new(window.AudioContext||window.webkitAudioContext)}catch{return}this.ac.state==="suspended"&&this.ac.resume();let n=()=>{this.gain=this.ac.createGain(),this.gain.gain.setValueAtTime(0,this.ac.currentTime),this.gain.gain.linearRampToValueAtTime(this.VOL,this.ac.currentTime+2.5),this.gain.connect(this.ac.destination),this.src=this.ac.createBufferSource(),this.src.buffer=this.buf,this.src.loop=!0,this.src.connect(this.gain),this.src.start()};if(this.buf)return n();this.busy=!0,fetch("musica.mp3").then(e=>e.arrayBuffer()).then(e=>new Promise((t,i)=>this.ac.decodeAudioData(e,t,i))).then(e=>{this.buf=e,this.busy=!1,this.on&&n()}).catch(()=>{this.busy=!1})},stop(){if(this.src){try{this.src.stop()}catch{}this.src.disconnect(),this.src=null}},toggle(){this.on=!this.on;try{localStorage.setItem("esq_music",JSON.stringify(this.on))}catch{}return this.on?this.start():this.stop(),this.on}};function qp(){if(Ln(),ls)try{ls.close()}catch{}else if(Op)try{parent.postMessage({h3d:"close"},"*")}catch{}else location.href="index.html"}function r1(){Ln(),Hu("hangar")}Bu();var Vu=xe.p.up,mt=n=>Vu[n]|0;window.__h3dState=()=>ge;window.__h3dRefresh=()=>{Bu(),Vu=xe.p.up,typeof ac=="function"&&ac()};window.__h3dBack=()=>ge===Nt?(ge=Jn,!0):ge===Jn||ge===ua||ge===fo?(ge=Fn,Wu(),!0):ge===Hs||ge===fa||ge===go?(Ln(),ha!=="3d"?!1:(ge=Fn,!0)):!1;var Bi=document.getElementById("c"),L=Bi.getContext("2d"),D=0,ye=0,_=1,Gt=1;function Iu(){Gt=Math.min(window.devicePixelRatio||1,2);let n=getComputedStyle(document.body),e=window.innerWidth,t=Math.max(200,window.innerHeight-(parseFloat(n.paddingTop)||0)-(parseFloat(n.paddingBottom)||0)),i=Math.min(e,t*.62);for(let s of[Bi,ic])s.style.width=i+"px",s.style.height=t+"px";document.getElementById("wrap").style.width=i+"px",D=Bi.width=Math.round(i*Gt),ye=Bi.height=Math.round(t*Gt),_=D/100,Uu()}window.addEventListener("resize",Iu);function a1(){for(let e of dn){let t=Ja(e.x,e.y,e.z);if(!t)continue;let i=Math.max(_*3.5,(e.r||8)*t[2]*1.15);L.strokeStyle=W.cyan,L.lineWidth=2.5*Gt,L.save(),L.translate(t[0],t[1]),L.rotate(Ne*3),L.beginPath();for(let s=0;s<4;s++)L.rotate(Math.PI/2),L.moveTo(i,i*.45),L.lineTo(i,i),L.lineTo(i*.45,i);L.stroke(),L.restore()}if($n){let e=Ja(F.x,F.y,F.zs+30);e&&(L.strokeStyle=W.cyan,L.globalAlpha=.7,L.lineWidth=1.5*Gt,L.beginPath(),L.arc(e[0],e[1],_*(11+Math.sin(Ne*10)*2),0,7),L.stroke(),L.globalAlpha=1,ae(`${dn.length}/8`,e[0],e[1]-_*15,_*3.6,W.cyan))}for(let e of dr){let t=Ja(e.x,e.y-e.t*3,e.z);t&&(L.save(),L.shadowColor=e.col,L.shadowBlur=_*2,ae(e.s,t[0],t[1],_*4.4,e.col,"center","bold",1-e.t/1.1),L.restore())}if(Ee&&Ee.phase===2){for(let e of Oe)if(e.type==="core"){let t=Ja(e.x,e.y,e.z),i=Ja(Ee.x,Ee.y,Ee.z);t&&i&&(L.strokeStyle=W.yel,L.globalAlpha=.45,L.lineWidth=2*Gt,L.beginPath(),L.moveTo(t[0],t[1]),L.lineTo(i[0],i[1]),L.stroke(),L.globalAlpha=1)}}let n=L.createRadialGradient(D/2,ye/2,ye*.3,D/2,ye/2,ye*.75);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,.45)"),L.fillStyle=n,L.fillRect(0,0,D,ye),co>0&&(L.globalAlpha=co*1.4,L.fillStyle=W.red,L.fillRect(0,0,D,ye),L.globalAlpha=1)}function Wu(){Oe=[],En=[],Os=[],Si=[],dr=[],dn=[],$n=!1,Ee=null}var Lu=performance.now(),xu=0,Wl=0;function o1(n){if(sM(n),L.clearRect(0,0,D,ye),pn.length=0,ge===Fn){_M();return}if(ge===Hs){XM(n);return}if(ge===fa){jM(n);return}if(ge===go){t1();return}a1(),(ge===Nt||ge===Jn)&&yM(),ge===fo&&vM(),ge===ua&&MM(),ge===Jn&&EM()}function Yp(n){let e=(n-Lu)/1e3,t=Math.min(.05,e);Lu=n,ge===Nt&&(xu+=e,Wl++,Wl>=90&&(Wl/xu<38&&Ka>.6&&(Ka=Math.max(.6,Ka-.2),Uu(),Ka<=.6&&(sc.enabled=!1)),xu=0,Wl=0));try{ge!==Jn&&(ge===ua&&(Np+=t),pM(t)),o1(ge===Jn?0:t)}catch(i){console.error(i)}requestAnimationFrame(Yp)}function l1(){Iu(),L.fillStyle="#05081A",L.fillRect(0,0,D,ye),ae(re("Cargando\u2026"),D/2,ye/2,_*4.5,W.cyan),setTimeout(()=>{try{eM()}catch(n){console.error(n),L.fillStyle="#05081A",L.fillRect(0,0,D,ye),ro(re("Tu dispositivo no admite gr\xE1ficos 3D (WebGL)."),D*.8,_*4).forEach((t,i)=>ae(t,D/2,ye/2+i*_*6,_*4,W.red));return}Iu(),Hu(ha),Lu=performance.now(),requestAnimationFrame(Yp)},30)}l1();var Pn=null,bp=0,pc=null,Yn=null,Xu=()=>({x:D-_*7,y0:ye*.42,y1:ye*.86});function c1(n,e){let t=Xu();return ge===Nt&&n>D-_*15&&e>t.y0-_*6&&e<t.y1+_*6}function Zp(n){let e=Xu(),t=et((e.y1-n)/(e.y1-e.y0),0,1);F.tz=pr+t*(no-pr)}var h1=()=>Ae*2.6/D;function nc(n){let e=Bi.getBoundingClientRect();return[(n.clientX-e.left)*Gt,(n.clientY-e.top)*Gt]}function u1(n,e){for(let t=pn.length-1;t>=0;t--){let i=pn[t];if(n>=i.x&&n<=i.x+i.w&&e>=i.y&&e<=i.y+i.h)return i.id}return null}function Jp(n){if(It(660,.06,"square",.04),ge===Hs){QM(n);return}if(ge===fa){e1(n);return}if(ge===go){n==="hback"&&ku();return}if(n==="secprev"){Xn--;return}if(n==="secnext"){Xn++;return}n&&n.startsWith("lv")?jl(+n.slice(2)):n==="back"?qp():n==="taller"?r1():n==="comfort"?(fr=!fr,Bs.set("h3d_comfort",fr)):n==="next"?Dn+1<gr&&jl(Dn+1):n==="retry"?jl(Dn):n==="menu"?(ge=Fn,Wu(),Xn=Math.floor(Dn/5)):n==="resume"&&(ge=Nt)}function qu(){if(dn.length){let n=dn.length;n>=2&&oi(Ve("\xA1FIJADOS x{0}!",n),F.x,F.y-3,0,W.cyan);for(let e of dn)En.push({x:F.x,y:F.y,z:F.zs+1,vx:q(-20,20),vy:q(-25,-5),vz:30,target:e,mult:n});It(500,.25,"sawtooth",.05,1600)}dn=[],$n=!1}function Du(){F.rollCd>0||ge!==Nt||(F.roll=.6,F.rollCd=2.5*(1-.2*mt(5)),oi(re("\xA1TONEL!"),F.x,F.y-2.5,0,W.wht),It(400,.3,"sine",.05,1200))}Bi.addEventListener("pointerdown",n=>{Tp(),!ls&&!Op&&s1.start();let[e,t]=nc(n);if(Bi.setPointerCapture(n.pointerId),ge===Nt&&Math.hypot(e-(D-_*7),t-_*7)<_*6){ge=Jn;return}if(ge===Nt&&Math.hypot(e-_*8,t-(ye-_*9))<_*6){Du();return}if(ge!==Nt){Yn={id:n.pointerId,x:e,y:t,lx:e,ly:t,moved:0};return}if(c1(e,t)){pc=n.pointerId,Zp(t);return}let i=performance.now();i-bp<280&&Du(),bp=i,Pn={id:n.pointerId,x:e,y:t,sx:F.tx,sy:F.ty,still:0,lx:e,ly:t,t:i}});Bi.addEventListener("pointermove",n=>{if(Yn&&n.pointerId===Yn.id){let[s,r]=nc(n),a=r-Yn.ly,o=s-Yn.lx;Yn.moved+=Math.abs(o)+Math.abs(a),ge===Hs&&ri===2&&(ra-=a),ge===Hs&&ri<=1&&Yn.y<ye*.38&&(Pu+=o*.01),Yn.lx=s,Yn.ly=r;return}if(pc===n.pointerId&&ge===Nt){Zp(nc(n)[1]);return}if(!Pn||n.pointerId!==Pn.id||ge!==Nt)return;let[e,t]=nc(n),i=h1();F.tx=et(F.tx+(e-Pn.lx)*i,-Ae,Ae),F.ty=et(F.ty+(t-Pn.ly)*i*.9,vt,Mt),Math.hypot(e-Pn.lx,t-Pn.ly)>3*Gt&&(Pn.t=performance.now(),$n&&qu()),Pn.lx=e,Pn.ly=t});var $p=n=>{if(Yn&&n.pointerId===Yn.id){let e=Yn;if(Yn=null,e.moved<12*Gt){let t=u1(e.x,e.y);t&&Jp(t)}return}pc===n.pointerId&&(pc=null),Pn&&n.pointerId===Pn.id&&(Pn=null,$n&&qu())};Bi.addEventListener("pointerup",$p);Bi.addEventListener("pointercancel",$p);setInterval(()=>{Pn&&ge===Nt&&!$n&&performance.now()-Pn.t>350&&($n=!0,to=0,It(900,.08,"sine",.04))},50);var Ui={};addEventListener("keydown",n=>{Tp(),Ui[n.key.toLowerCase()]=!0,n.key==="Escape"&&(ge===Nt?ge=Jn:ge===Jn&&(ge=Nt)),n.key==="Shift"&&Du(),n.key===" "&&ge===Nt&&!$n&&($n=!0,to=0,n.preventDefault()),n.key==="Enter"&&ge===ua&&Jp(Ei?"next":"retry")});addEventListener("keyup",n=>{Ui[n.key.toLowerCase()]=!1,n.key===" "&&$n&&qu()});setInterval(()=>{if(ge!==Nt)return;let n=.32;(Ui.arrowleft||Ui.a)&&(F.tx=et(F.tx-n,-Ae,Ae)),(Ui.arrowright||Ui.d)&&(F.tx=et(F.tx+n,-Ae,Ae)),Ui.arrowup&&(F.ty=et(F.ty-n*.8,vt,Mt)),Ui.arrowdown&&(F.ty=et(F.ty+n*.8,vt,Mt)),Ui.w&&(F.tz=et(F.tz+n,pr,no)),Ui.s&&(F.tz=et(F.tz-n,pr,no))},16);document.addEventListener("visibilitychange",()=>{document.hidden&&ge===Nt&&(ge=Jn)});window.__h3d={dbg:()=>({SUMUP:cc,DENS:es,ARMOR:sa,counter:Yt,t:Ne}),startLevel:jl,get state(){return ge},set t(n){Ne=n},finish:n=>bi(n),objs:()=>Oe,setShip:(n,e)=>{F.tx=n,F.ty=e}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
